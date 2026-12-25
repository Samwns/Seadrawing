package com.samwns.seadrawing;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.net.Uri;
import android.os.*;
import android.widget.Toast;
import java.io.*;
import java.net.URL;
import java.util.concurrent.*;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONObject;

public final class UpdateJob extends JobService {
    static final String CHANNEL = "releases";
    static final String RELEASES = "https://github.com/Samwns/Seadrawing/releases/";
    private static final int DAILY = 4201, FIRST = 4202, NOTICE = 42;
    private static final ExecutorService NETWORK = Executors.newSingleThreadExecutor();
    private static final Handler UI = new Handler(Looper.getMainLooper());
    private final java.util.Map<Integer, JobParameters> running = new java.util.HashMap<>();

    static SharedPreferences prefs(Context ctx) {
        return ctx.getSharedPreferences("release-notifications", MODE_PRIVATE);
    }

    static void createChannel(Context ctx) {
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Atualizações do Seadrawing",
                NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Aviso quando uma nova versão está disponível no GitHub.");
        ctx.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    static boolean enabled(Context ctx) {
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        NotificationChannel ch = nm.getNotificationChannel(CHANNEL);
        return nm.areNotificationsEnabled() && ch != null && ch.getImportance() != NotificationManager.IMPORTANCE_NONE;
    }

    private static String version(Context ctx) {
        try { return ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0).versionName; }
        catch (android.content.pm.PackageManager.NameNotFoundException e) { return ""; }
    }

    // Android 14+ checks network job permissions when schedule() is called.
    // The optional update service must never prevent opening the studio.
    static void schedule(Context ctx) {
        try {
            scheduleIfEnabled(ctx);
        } catch (SecurityException | IllegalStateException | IllegalArgumentException e) {
            android.util.Log.w("Seadrawing", "Agendamento de atualizações indisponível", e);
        }
    }

    private static void scheduleIfEnabled(Context ctx) {
        JobScheduler jobs = ctx.getSystemService(JobScheduler.class);
        if (jobs == null) return;
        if (!enabled(ctx)) {
            jobs.cancel(DAILY);
            jobs.cancel(FIRST);
            return;
        }
        if (!ReleaseVersion.newer(prefs(ctx).getString("notified", ""), version(ctx)))
            ctx.getSystemService(NotificationManager.class).cancel(NOTICE);
        ComponentName service = new ComponentName(ctx, UpdateJob.class);
        if (jobs.getPendingJob(DAILY) == null) {
            jobs.schedule(new JobInfo.Builder(DAILY, service)
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                    .setPeriodic(TimeUnit.DAYS.toMillis(1), TimeUnit.HOURS.toMillis(2))
                    .setPersisted(true).build());
        }
        if (System.currentTimeMillis() - prefs(ctx).getLong("checked", 0) >= TimeUnit.DAYS.toMillis(1)
                && jobs.getPendingJob(FIRST) == null) {
            jobs.schedule(new JobInfo.Builder(FIRST, service)
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).build());
        }
    }

    private static String latest() {
        HttpsURLConnection conn = null;
        try {
            conn = (HttpsURLConnection) new URL("https://api.github.com/repos/Samwns/Seadrawing/releases/latest").openConnection();
            conn.setConnectTimeout(8000);
            conn.setReadTimeout(8000);
            conn.setRequestProperty("User-Agent", "Seadrawing-Android");
            if (conn.getResponseCode() != 200) return null;
            try (InputStream in = conn.getInputStream(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] buf = new byte[8192];
                for (int n; (n = in.read(buf)) != -1;) {
                    if (out.size() + n > 1024 * 1024) return null;
                    out.write(buf, 0, n);
                }
                JSONObject json = new JSONObject(out.toString("UTF-8"));
                if (json.optBoolean("draft") || json.optBoolean("prerelease")) return null;
                String tag = json.getString("tag_name");
                return tag.matches("v?[0-9]{1,9}(\\.[0-9]{1,9}){2}") ? tag : null;
            }
        } catch (Exception e) { return null; }
        finally { if (conn != null) conn.disconnect(); }
    }

    static void result(Context ctx, String tag, boolean manual) {
        String msg = "Não foi possível verificar atualizações.";
        if (tag != null) {
            SharedPreferences p = prefs(ctx);
            p.edit().putLong("checked", System.currentTimeMillis()).apply();
            msg = "O Seadrawing está atualizado.";
            if (ReleaseVersion.newer(tag, version(ctx))) {
                msg = "Seadrawing " + tag + " disponível";
                if (enabled(ctx) && (manual || !tag.equals(p.getString("notified", "")))) {
                    Intent open = new Intent(Intent.ACTION_VIEW, Uri.parse(RELEASES + "tag/" + tag));
                    PendingIntent click = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_IMMUTABLE);
                    Notification notice = new Notification.Builder(ctx, CHANNEL)
                            .setSmallIcon(android.R.drawable.stat_sys_download_done)
                            .setContentTitle(msg).setContentText("Toque para ver as novidades e baixar no GitHub.")
                            .setAutoCancel(true).setOnlyAlertOnce(true).setContentIntent(click).build();
                    ctx.getSystemService(NotificationManager.class).notify(NOTICE, notice);
                    p.edit().putString("notified", tag).apply();
                }
            }
        }
        if (manual) Toast.makeText(ctx, msg, Toast.LENGTH_LONG).show();
    }

    static void manual(Context activity) {
        Context ctx = activity.getApplicationContext();
        NETWORK.execute(() -> {
            String tag = latest();
            UI.post(() -> result(ctx, tag, true));
        });
    }

    @Override public boolean onStartJob(JobParameters params) {
        if (!enabled(this)) return false;
        int id = params.getJobId();
        running.put(id, params);
        NETWORK.execute(() -> {
            String tag = latest();
            UI.post(() -> {
                if (running.get(id) != params) return;
                running.remove(id);
                try {
                    result(this, tag, false);
                } catch (SecurityException e) {
                    android.util.Log.w("Seadrawing", "Aviso de atualização indisponível", e);
                } finally {
                    jobFinished(params, false);
                }
            });
        });
        return true;
    }

    @Override public boolean onStopJob(JobParameters params) {
        running.remove(params.getJobId());
        return false;
    }
}
