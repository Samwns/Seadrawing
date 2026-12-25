package com.samwns.seadrawing;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.os.Build;
import android.provider.Settings;
import android.widget.Toast;

public final class StudioActivity extends NativeActivity {
    @Override protected void onResume() {
        super.onResume();
        try {
            setupNotifications();
        } catch (SecurityException | IllegalStateException e) {
            android.util.Log.w("Seadrawing", "Notificações indisponíveis", e);
        }
    }

    private void setupNotifications() {
        UpdateJob.createChannel(this);
        SharedPreferences prefs = UpdateJob.prefs(this);
        if (Build.VERSION.SDK_INT >= 33 && !prefs.getBoolean("asked", false)
                && !getSystemService(NotificationManager.class).areNotificationsEnabled()) {
            prefs.edit().putBoolean("asked", true).apply();
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 42);
            return;
        }
        UpdateJob.schedule(this);
    }

    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code == 42) UpdateJob.schedule(this);
    }

    // Called by the OFS settings page through JNI.
    public void updateSettings() {
        NotificationManager nm = getSystemService(NotificationManager.class);
        Intent settings = new Intent(nm.areNotificationsEnabled()
                ? Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS : Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())
                .putExtra(Settings.EXTRA_CHANNEL_ID, UpdateJob.CHANNEL);
        try { startActivity(settings); }
        catch (ActivityNotFoundException e) {
            startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    android.net.Uri.parse("package:" + getPackageName())));
        }
    }

    public void checkNow() {
        if (!UpdateJob.enabled(this)) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, android.net.Uri.parse(UpdateJob.RELEASES + "latest")));
            } catch (ActivityNotFoundException e) {
                Toast.makeText(this, UpdateJob.RELEASES + "latest", Toast.LENGTH_LONG).show();
            }
            return;
        }
        Toast.makeText(this, "Consultando o GitHub…", Toast.LENGTH_SHORT).show();
        UpdateJob.manual(this);
    }
}
