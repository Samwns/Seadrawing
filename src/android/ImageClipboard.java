package com.samwns.seadrawing;

import android.content.*;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.*;
import java.util.UUID;

/** Grants read access to a single snapshot. Never expose projects or cache paths. */
public final class ImageClipboard extends ContentProvider {
    private static final String AUTH = "com.samwns.seadrawing.clipboard";

    private File snapshot(Uri uri) throws FileNotFoundException {
        String path = uri.getPath();
        if (!AUTH.equals(uri.getAuthority()) || path == null ||
                !path.matches("/[0-9a-f-]{36}\\.png")) throw new FileNotFoundException();
        return new File(getContext().getCacheDir(), "clip-" + path.substring(1));
    }

    @Override public boolean onCreate() { return true; }
    @Override public String getType(Uri uri) { return "image/png"; }
    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (!"r".equals(mode)) throw new FileNotFoundException();
        return ParcelFileDescriptor.open(snapshot(uri), ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public Cursor query(Uri uri, String[] fields, String where, String[] args, String order) {
        if (fields == null) fields = new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor cursor = new MatrixCursor(fields);
        try {
            File file = snapshot(uri);
            if (!file.isFile()) return cursor;
            MatrixCursor.RowBuilder row = cursor.newRow();
            for (String key : fields) {
                if (OpenableColumns.DISPLAY_NAME.equals(key)) row.add("Seadrawing.png");
                else if (OpenableColumns.SIZE.equals(key)) row.add(file.length());
                else row.add(null);
            }
        } catch (FileNotFoundException ignored) {}
        return cursor;
    }
    @Override public Uri insert(Uri uri, ContentValues values) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri, ContentValues values, String where, String[] args) { return 0; }
    @Override public int delete(Uri uri, String where, String[] args) { return 0; }

    public static int copy(Context ctx) {
        File cache = ctx.getCacheDir();
        String id = UUID.randomUUID() + ".png";
        File file = new File(cache, "clip-" + id);
        try {
            if (!new File(cache, "clipboard-out.png").renameTo(file)) return 0;
            Uri uri = Uri.parse("content://" + AUTH + "/" + id);
            ClipData data = ClipData.newUri(ctx.getContentResolver(), "Seadrawing", uri);
            ctx.getSystemService(ClipboardManager.class).setPrimaryClip(data);
            File[] files = cache.listFiles();
            if (files != null) for (File old : files) {
                if (!old.equals(file) && old.getName().matches("clip-[0-9a-f-]{36}\\.png")) old.delete();
            }
            return 1;
        } catch (RuntimeException denied) {
            file.delete();
            return 0;
        }
    }

    public static int paste(Context ctx) {
        try {
            ClipboardManager clipboard = ctx.getSystemService(ClipboardManager.class);
            ClipDescription desc = clipboard.getPrimaryClipDescription();
            if (desc == null || !desc.hasMimeType("image/*")) return 0;
            ClipData clip = clipboard.getPrimaryClip();
            if (clip == null || clip.getItemCount() == 0) return 0;
            Uri uri = clip.getItemAt(0).getUri();
            return stageImage(ctx, uri, new File(ctx.getCacheDir(), "clipboard-in.png"));
        } catch (RuntimeException denied) {
            return 0;
        }
    }

    static int stageImage(Context ctx, Uri uri, File dest) {
        if (uri == null || !"content".equals(uri.getScheme())) return 0;
        boolean ready = false;
        try {
            // Stream to private cache without keeping a second decoded bitmap in Java.
            try (InputStream in = ctx.getContentResolver().openInputStream(uri);
                 OutputStream out = new FileOutputStream(dest)) {
                if (in == null) return 0;
                byte[] buf = new byte[32768];
                int n, total = 0;
                while ((n = in.read(buf)) > 0) {
                    if ((total += n) > 32 * 1024 * 1024) return 0;
                    out.write(buf, 0, n);
                }
            }
            BitmapFactory.Options bounds = new BitmapFactory.Options();
            bounds.inJustDecodeBounds = true;
            BitmapFactory.decodeFile(dest.getPath(), bounds);
            if (bounds.outWidth <= 0 || bounds.outHeight <= 0 ||
                    (long) bounds.outWidth * bounds.outHeight > 16777216L) return 0;
            ready = true;
            return 1;
        } catch (IOException | RuntimeException denied) {
            return 0;
        } finally {
            if (!ready) dest.delete();
        }
    }
}
