package com.samwns.seadrawing;

import android.app.Activity;
import android.content.Intent;
import android.content.ActivityNotFoundException;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import android.widget.Toast;
import java.io.File;
import java.io.IOException;

/** The editor reads the private copy on resume. No persistent URI access is needed. */
public final class LayerPicker extends Activity {
    private static final int PICK = 1;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.addView(new ProgressBar(this), new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.CENTER));
        setContentView(root);
        if (state != null) return;
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType("image/*")
                .putExtra(Intent.EXTRA_MIME_TYPES, new String[]{
                        "image/png", "image/jpeg", "image/webp", "image/bmp", "image/gif"});
        try {
            startActivityForResult(intent, PICK);
        } catch (ActivityNotFoundException | SecurityException error) {
            Toast.makeText(this, "Seletor de imagens indisponível", Toast.LENGTH_SHORT).show();
            finish();
        }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != PICK || result != RESULT_OK || data == null) { finish(); return; }
        Uri uri = data.getData();
        File dest = new File(getCacheDir(), "layer-in");
        new Thread(() -> {
            File temp;
            try {
                temp = File.createTempFile("layer-", ".part", getCacheDir());
            } catch (IOException error) {
                runOnUiThread(this::finish);
                return;
            }
            boolean ok = ImageClipboard.stageImage(this, uri, temp) == 1;
            runOnUiThread(() -> {
                if (isFinishing() || isDestroyed()) { temp.delete(); return; }
                if (!ok || !temp.renameTo(dest)) {
                    temp.delete();
                    Toast.makeText(this, "Não foi possível ler a imagem. Use até 16 MP e 32 MB.", Toast.LENGTH_LONG).show();
                }
                finish();
            });
        }, "Seadrawing-image").start();
    }
}
