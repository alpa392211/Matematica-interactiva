package com.alpastudio.matetic;

import android.app.Activity;
import android.app.ActivityManager;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.StatFs;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.util.Base64;

import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

import net.ladenthin.llama.LlamaIterable;
import net.ladenthin.llama.LlamaModel;
import net.ladenthin.llama.parameters.ChatRequest;
import net.ladenthin.llama.parameters.InferenceParameters;
import net.ladenthin.llama.parameters.ModelParameters;
import net.ladenthin.llama.value.ChatMessage;
import net.ladenthin.llama.value.ChatResponse;
import net.ladenthin.llama.value.LlamaOutput;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

@CapacitorPlugin(name = "MateTicLLM")
public class MateTicLLMPlugin extends Plugin {

    private static final class ModelSpec {
        final String id;
        final String name;
        final String tier;
        final String tierLabel;
        final double minRamGb;
        final long expectedBytes;
        final String url;
        final boolean devOnly;

        ModelSpec(String id, String name, String tier, String tierLabel, double minRamGb, long expectedBytes, String url, boolean devOnly) {
            this.id = id;
            this.name = name;
            this.tier = tier;
            this.tierLabel = tierLabel;
            this.minRamGb = minRamGb;
            this.expectedBytes = expectedBytes;
            this.url = url;
            this.devOnly = devOnly;
        }
    }

    private static final Map<String, ModelSpec> CATALOG;
    static {
        Map<String, ModelSpec> m = new LinkedHashMap<>();
        m.put("qwen2.5-0.5b-instruct-q4_k_m", new ModelSpec(
                "qwen2.5-0.5b-instruct-q4_k_m",
                "MateTic IA Ligera",
                "bajo",
                "Bajo rendimiento · Ultra rápida",
                2.0,
                491400032L,
                "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf",
                false
        ));
        m.put("qwen2.5-1.5b-instruct-q4_k_m", new ModelSpec(
                "qwen2.5-1.5b-instruct-q4_k_m",
                "MateTic IA Media",
                "equilibrado",
                "Equilibrada · Español claro y teoría",
                4.0,
                1117320736L,
                "https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf",
                false
        ));
        m.put("qwen2.5-math-1.5b-instruct-q4_k_m", new ModelSpec(
                "qwen2.5-math-1.5b-instruct-q4_k_m",
                "MateTic IA Cálculo y Álgebra",
                "especialista",
                "Especialista · Álgebra y Cálculo",
                4.0,
                1117320736L,
                "https://huggingface.co/bartowski/Qwen2.5-Math-1.5B-Instruct-GGUF/resolve/main/Qwen2.5-Math-1.5B-Instruct-Q4_K_M.gguf",
                false
        ));
        m.put("deepseek-r1-distill-qwen-1.5b-q4_k_m", new ModelSpec(
                "deepseek-r1-distill-qwen-1.5b-q4_k_m",
                "MateTic IA Razonamiento",
                "razonamiento",
                "Razonamiento profundo · Lógica paso a paso",
                4.0,
                1117320736L,
                "https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF/resolve/main/DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf",
                false
        ));
        m.put("qwen2.5-3b-instruct-q4_k_m", new ModelSpec(
                "qwen2.5-3b-instruct-q4_k_m",
                "MateTic IA Avanzada",
                "alto",
                "Alto rendimiento · Máxima calidad en español",
                7.0,
                2104932768L,
                "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/main/qwen2.5-3b-instruct-q4_k_m.gguf",
                false
        ));
        m.put("dolphin3.0-llama3.2-3b-q4_k_m", new ModelSpec(
                "dolphin3.0-llama3.2-3b-q4_k_m",
                "MateTic IA Sin Censura · Dolphin 3.0",
                "libre",
                "Exclusivo desarrollador · Sin censura total",
                6.0,
                2019382400L,
                "https://huggingface.co/bartowski/Dolphin3.0-Llama3.2-3B-GGUF/resolve/main/Dolphin3.0-Llama3.2-3B-Q4_K_M.gguf",
                true
        ));
        m.put("qwen2.5-3b-abliterated-q4_k_m", new ModelSpec(
                "qwen2.5-3b-abliterated-q4_k_m",
                "MateTic IA Sin Censura · Español",
                "libre",
                "Exclusivo desarrollador · Sin restricciones",
                6.0,
                2104935584L,
                "https://huggingface.co/mradermacher/Josiefied-Qwen2.5-3B-Instruct-abliterated-v1-i1-GGUF/resolve/main/Josiefied-Qwen2.5-3B-Instruct-abliterated-v1.i1-Q4_K_M.gguf",
                true
        ));
        CATALOG = Collections.unmodifiableMap(m);
    }

    private final ExecutorService inferenceExecutor = Executors.newSingleThreadExecutor();
    private final ExecutorService downloadExecutor = Executors.newSingleThreadExecutor();
    private final Object modelLock = new Object();
    private final AtomicBoolean downloadCancelRequested = new AtomicBoolean(false);
    private final AtomicBoolean stopGenerationRequested = new AtomicBoolean(false);

    private volatile LlamaModel loadedModel = null;
    private volatile String loadedModelId = null;
    private volatile String downloadingModelId = null;
    private volatile File pendingCameraPhotoFile = null;

    private File getModelsDir() {
        File dir = new File(getContext().getFilesDir(), "matetic_models");
        if (!dir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            dir.mkdirs();
        }
        return dir;
    }

    private File getModelFile(String modelId) {
        return new File(getModelsDir(), modelId + ".gguf");
    }

    private File getPartFile(String modelId) {
        return new File(getModelsDir(), modelId + ".gguf.part");
    }

    private double getDeviceRamGb() {
        try {
            ActivityManager am = (ActivityManager) getContext().getSystemService(Context.ACTIVITY_SERVICE);
            if (am != null) {
                ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
                am.getMemoryInfo(mi);
                return Math.round((mi.totalMem / (1024.0 * 1024.0 * 1024.0)) * 10.0) / 10.0;
            }
        } catch (Throwable ignored) {}
        return 4.0;
    }

    private long getFreeStorageBytes() {
        try {
            StatFs stat = new StatFs(getModelsDir().getAbsolutePath());
            return stat.getAvailableBytes();
        } catch (Throwable ignored) {
            return 0L;
        }
    }

    private String getRecommendedModelId(double ramGb) {
        if (ramGb >= 7.5) return "qwen2.5-3b-instruct-q4_k_m";
        if (ramGb >= 3.8) return "qwen2.5-1.5b-instruct-q4_k_m";
        return "qwen2.5-0.5b-instruct-q4_k_m";
    }

    private boolean isValidGgufFile(File file) {
        if (file == null || !file.exists() || file.length() < 10_000_000L) return false;
        try (FileInputStream fis = new FileInputStream(file)) {
            byte[] magic = new byte[4];
            if (fis.read(magic) != 4) return false;
            return magic[0] == 'G' && magic[1] == 'G' && magic[2] == 'U' && magic[3] == 'F';
        } catch (Throwable ignored) {
            return false;
        }
    }

    private JSObject buildCapabilitiesObject() {
        double ramGb = getDeviceRamGb();
        int cores = Math.max(1, Runtime.getRuntime().availableProcessors());
        String recommendedId = getRecommendedModelId(ramGb);

        JSArray modelsArr = new JSArray();
        for (ModelSpec spec : CATALOG.values()) {
            File f = getModelFile(spec.id);
            File part = getPartFile(spec.id);
            boolean installed = isValidGgufFile(f);
            JSObject item = new JSObject();
            item.put("id", spec.id);
            item.put("name", spec.name);
            item.put("tier", spec.tier);
            item.put("tierLabel", spec.tierLabel);
            item.put("minRamGb", spec.minRamGb);
            item.put("expectedBytes", spec.expectedBytes);
            item.put("installed", installed);
            item.put("loaded", installed && spec.id.equals(loadedModelId));
            item.put("downloading", spec.id.equals(downloadingModelId));
            item.put("sizeBytes", installed ? f.length() : 0L);
            item.put("partialBytes", (!installed && part.exists()) ? part.length() : 0L);
            item.put("recommended", spec.id.equals(recommendedId));
            item.put("devOnly", spec.devOnly);
            item.put("custom", false);
            modelsArr.put(item);
        }

        File[] customFiles = getModelsDir().listFiles((d, name) -> name.startsWith("custom-") && name.endsWith(".gguf"));
        if (customFiles != null) {
            for (File cf : customFiles) {
                if (!isValidGgufFile(cf)) continue;
                String id = cf.getName().substring(0, cf.getName().length() - 5);
                String displayName = id.substring("custom-".length()).replace('-', ' ');
                JSObject item = new JSObject();
                item.put("id", id);
                item.put("name", "Local: " + displayName);
                item.put("tier", "personalizado");
                item.put("tierLabel", "Importado desde tu dispositivo");
                item.put("minRamGb", 2.0);
                item.put("expectedBytes", cf.length());
                item.put("installed", true);
                item.put("loaded", id.equals(loadedModelId));
                item.put("downloading", false);
                item.put("sizeBytes", cf.length());
                item.put("partialBytes", 0L);
                item.put("recommended", false);
                item.put("custom", true);
                modelsArr.put(item);
            }
        }

        JSObject out = new JSObject();
        out.put("available", true);
        out.put("engine", "llama.cpp");
        out.put("backend", "capacitor-llama");
        out.put("hardwareAccel", "ggml-cpu (ARM64 optimizado)");
        out.put("platform", "android");
        out.put("ramGb", ramGb);
        out.put("cpuCores", cores);
        out.put("freeStorageBytes", getFreeStorageBytes());
        out.put("loadedModelId", loadedModelId);
        out.put("downloadingModelId", downloadingModelId);
        out.put("recommendedModelId", recommendedId);
        out.put("visionOcrAvailable", true);
        out.put("models", modelsArr);
        return out;
    }

    @PluginMethod
    public void getCapabilities(PluginCall call) {
        call.resolve(buildCapabilitiesObject());
    }

    @PluginMethod
    public void analyzeImage(PluginCall call) {
        String rawBase64 = call.getString("base64", "");
        if (rawBase64 == null || rawBase64.trim().isEmpty()) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "empty-image");
            call.resolve(err);
            return;
        }
        String cleanBase64 = rawBase64.trim();
        int commaIdx = cleanBase64.indexOf(',');
        if (commaIdx >= 0 && cleanBase64.substring(0, commaIdx).contains("base64")) {
            cleanBase64 = cleanBase64.substring(commaIdx + 1);
        }

        final byte[] decoded;
        try {
            decoded = Base64.decode(cleanBase64, Base64.DEFAULT);
        } catch (Throwable t) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "invalid-base64");
            call.resolve(err);
            return;
        }

        Bitmap decodedBitmap = null;
        try {
            BitmapFactory.Options boundsOpts = new BitmapFactory.Options();
            boundsOpts.inJustDecodeBounds = true;
            BitmapFactory.decodeByteArray(decoded, 0, decoded.length, boundsOpts);
            int maxDim = Math.max(boundsOpts.outWidth, boundsOpts.outHeight);
            int sampleSize = 1;
            while (maxDim / sampleSize > 2048) {
                sampleSize *= 2;
            }
            BitmapFactory.Options decodeOpts = new BitmapFactory.Options();
            decodeOpts.inSampleSize = sampleSize;
            decodedBitmap = BitmapFactory.decodeByteArray(decoded, 0, decoded.length, decodeOpts);
        } catch (Throwable t) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "bitmap-decode-failed");
            call.resolve(err);
            return;
        }

        if (decodedBitmap == null) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "unsupported-image");
            call.resolve(err);
            return;
        }

        final Bitmap bitmapRef = decodedBitmap;
        final int imgW = bitmapRef.getWidth();
        final int imgH = bitmapRef.getHeight();
        final InputImage inputImage = InputImage.fromBitmap(bitmapRef, 0);
        final TextRecognizer recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);

        recognizer.process(inputImage)
                .addOnSuccessListener(visionText -> {
                    String rawText = visionText != null && visionText.getText() != null
                            ? visionText.getText().trim()
                            : "";
                    String normalized = rawText
                            .replace("×", "*")
                            .replace("÷", "/")
                            .replace("−", "-")
                            .replace("–", "-")
                            .replace("²", "^2")
                            .replace("³", "^3")
                            .replace("√", "sqrt")
                            .replace("≤", "<=")
                            .replace("≥", ">=")
                            .replace("≠", "!=")
                            .trim();
                    int lineCount = rawText.isEmpty() ? 0 : rawText.split("\\r?\\n").length;
                    JSObject ok = new JSObject();
                    ok.put("ok", true);
                    ok.put("extractedText", normalized);
                    ok.put("rawText", rawText);
                    ok.put("lineCount", lineCount);
                    ok.put("width", imgW);
                    ok.put("height", imgH);
                    ok.put("engine", "mlkit-ocr-offline");
                    call.resolve(ok);
                    try { bitmapRef.recycle(); } catch (Throwable ignored) {}
                    try { recognizer.close(); } catch (Throwable ignored) {}
                })
                .addOnFailureListener(e -> {
                    JSObject err = new JSObject();
                    err.put("ok", false);
                    err.put("reason", String.valueOf(e.getMessage()));
                    call.resolve(err);
                    try { bitmapRef.recycle(); } catch (Throwable ignored) {}
                    try { recognizer.close(); } catch (Throwable ignored) {}
                });
    }

    @PluginMethod
    public void captureCameraPhoto(PluginCall call) {
        try {
            File photoFile = File.createTempFile("matetic_cam_", ".jpg", getContext().getCacheDir());
            pendingCameraPhotoFile = photoFile;
            Uri photoUri = FileProvider.getUriForFile(
                    getContext(),
                    getContext().getPackageName() + ".fileprovider",
                    photoFile
            );
            Intent intent = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            intent.putExtra(MediaStore.EXTRA_OUTPUT, photoUri);
            intent.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivityForResult(call, intent, "handleCameraPhotoResult");
        } catch (Throwable t) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", String.valueOf(t.getMessage()));
            call.resolve(err);
        }
    }

    @ActivityCallback
    private void handleCameraPhotoResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        File photoFile = pendingCameraPhotoFile;
        pendingCameraPhotoFile = null;
        if (result.getResultCode() != Activity.RESULT_OK || photoFile == null || !photoFile.exists() || photoFile.length() == 0) {
            if (photoFile != null) {
                //noinspection ResultOfMethodCallIgnored
                photoFile.delete();
            }
            JSObject res = new JSObject();
            res.put("ok", false);
            res.put("reason", "cancelled");
            call.resolve(res);
            return;
        }
        downloadExecutor.execute(() -> {
            Bitmap bmp = null;
            Bitmap rotatedBmp = null;
            try {
                int rotationDeg = 0;
                try {
                    ExifInterface exif = new ExifInterface(photoFile.getAbsolutePath());
                    int orient = exif.getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);
                    if (orient == ExifInterface.ORIENTATION_ROTATE_90) rotationDeg = 90;
                    else if (orient == ExifInterface.ORIENTATION_ROTATE_180) rotationDeg = 180;
                    else if (orient == ExifInterface.ORIENTATION_ROTATE_270) rotationDeg = 270;
                } catch (Throwable ignored) {}

                BitmapFactory.Options bounds = new BitmapFactory.Options();
                bounds.inJustDecodeBounds = true;
                BitmapFactory.decodeFile(photoFile.getAbsolutePath(), bounds);
                int maxDim = Math.max(bounds.outWidth, bounds.outHeight);
                int sample = 1;
                while (maxDim / sample > 2048) {
                    sample *= 2;
                }
                BitmapFactory.Options opts = new BitmapFactory.Options();
                opts.inSampleSize = sample;
                bmp = BitmapFactory.decodeFile(photoFile.getAbsolutePath(), opts);
                if (bmp == null) throw new IllegalStateException("camera-decode-failed");

                Bitmap finalBmp = bmp;
                int curMax = Math.max(bmp.getWidth(), bmp.getHeight());
                if (curMax > 2048 || rotationDeg != 0) {
                    Matrix matrix = new Matrix();
                    if (rotationDeg != 0) matrix.postRotate(rotationDeg);
                    if (curMax > 2048) {
                        float scale = 2048f / (float) curMax;
                        matrix.postScale(scale, scale);
                    }
                    rotatedBmp = Bitmap.createBitmap(bmp, 0, 0, bmp.getWidth(), bmp.getHeight(), matrix, true);
                    finalBmp = rotatedBmp;
                }

                ByteArrayOutputStream baos = new ByteArrayOutputStream();
                finalBmp.compress(Bitmap.CompressFormat.JPEG, 88, baos);
                byte[] jpegBytes = baos.toByteArray();
                String b64 = Base64.encodeToString(jpegBytes, Base64.NO_WRAP);

                JSObject ok = new JSObject();
                ok.put("ok", true);
                ok.put("dataUrl", "data:image/jpeg;base64," + b64);
                ok.put("width", finalBmp.getWidth());
                ok.put("height", finalBmp.getHeight());
                call.resolve(ok);
            } catch (Throwable t) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("reason", String.valueOf(t.getMessage()));
                call.resolve(err);
            } finally {
                if (rotatedBmp != null && rotatedBmp != bmp) {
                    try { rotatedBmp.recycle(); } catch (Throwable ignored) {}
                }
                if (bmp != null) {
                    try { bmp.recycle(); } catch (Throwable ignored) {}
                }
                //noinspection ResultOfMethodCallIgnored
                photoFile.delete();
            }
        });
    }

    @PluginMethod
    public void cancelDownload(PluginCall call) {
        downloadCancelRequested.set(true);
        JSObject res = new JSObject();
        res.put("ok", true);
        call.resolve(res);
    }

    @PluginMethod
    public void importLocalModel(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        startActivityForResult(call, intent, "handleImportResult");
    }

    @ActivityCallback
    private void handleImportResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) {
            JSObject res = new JSObject();
            res.put("ok", false);
            res.put("reason", "cancelled");
            call.resolve(res);
            return;
        }
        final Uri uri = result.getData().getData();
        downloadExecutor.execute(() -> {
            String rawName = "modelo-gguf";
            try (Cursor cursor = getContext().getContentResolver().query(uri, null, null, null, null)) {
                if (cursor != null && cursor.moveToFirst()) {
                    int idx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                    if (idx >= 0) rawName = cursor.getString(idx);
                }
            } catch (Throwable ignored) {}

            String cleanSlug = rawName.replaceAll("(?i)\\.gguf$", "")
                    .replaceAll("[^a-zA-Z0-9_-]+", "-")
                    .replaceAll("^-+|-+$", "");
            if (cleanSlug.isEmpty()) cleanSlug = "modelo";
            final String modelId = "custom-" + cleanSlug;
            final File destFile = getModelFile(modelId);
            final File tmpFile = getPartFile(modelId);

            try (InputStream rawIn = getContext().getContentResolver().openInputStream(uri)) {
                if (rawIn == null) throw new IllegalStateException("open-stream-failed");
                try (InputStream in = new BufferedInputStream(rawIn, 65536);
                     FileOutputStream out = new FileOutputStream(tmpFile, false)) {
                    byte[] buf = new byte[65536];
                    int read;
                    while ((read = in.read(buf)) != -1) {
                        out.write(buf, 0, read);
                    }
                    out.flush();
                }
                if (!isValidGgufFile(tmpFile)) {
                    //noinspection ResultOfMethodCallIgnored
                    tmpFile.delete();
                    throw new IllegalStateException("El archivo seleccionado no es un modelo GGUF válido.");
                }
                if (destFile.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    destFile.delete();
                }
                if (!tmpFile.renameTo(destFile)) {
                    throw new IllegalStateException("No se pudo guardar el modelo.");
                }
                JSObject ok = new JSObject();
                ok.put("ok", true);
                ok.put("modelId", modelId);
                ok.put("sizeBytes", destFile.length());
                call.resolve(ok);
            } catch (Throwable t) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("reason", String.valueOf(t.getMessage()));
                call.resolve(err);
            }
        });
    }

    @PluginMethod
    public void downloadModel(PluginCall call) {
        final String requestedId = call.getString("modelId", "qwen2.5-1.5b-instruct-q4_k_m");
        final ModelSpec spec = CATALOG.get(requestedId);
        if (spec == null) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "unknown-model-id");
            call.resolve(err);
            return;
        }
        if (downloadingModelId != null) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "download-in-progress");
            err.put("downloadingModelId", downloadingModelId);
            call.resolve(err);
            return;
        }

        final File finalFile = getModelFile(spec.id);
        if (isValidGgufFile(finalFile)) {
            JSObject ok = new JSObject();
            ok.put("ok", true);
            ok.put("modelId", spec.id);
            ok.put("alreadyInstalled", true);
            ok.put("sizeBytes", finalFile.length());
            call.resolve(ok);
            return;
        }

        downloadCancelRequested.set(false);
        downloadingModelId = spec.id;

        downloadExecutor.execute(() -> {
            HttpURLConnection conn = null;
            File partFile = getPartFile(spec.id);
            try {
                long existingBytes = partFile.exists() ? partFile.length() : 0L;
                URL url = new URL(spec.url);
                conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(true);
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(30000);
                conn.setRequestProperty("User-Agent", "MateTic-Android");
                if (existingBytes > 0L) {
                    conn.setRequestProperty("Range", "bytes=" + existingBytes + "-");
                }

                int code = conn.getResponseCode();
                if (code == 416 && existingBytes > 0L) {
                    conn.disconnect();
                    //noinspection ResultOfMethodCallIgnored
                    partFile.delete();
                    existingBytes = 0L;
                    conn = (HttpURLConnection) url.openConnection();
                    conn.setInstanceFollowRedirects(true);
                    conn.setConnectTimeout(20000);
                    conn.setReadTimeout(30000);
                    conn.setRequestProperty("User-Agent", "MateTic-Android");
                    code = conn.getResponseCode();
                }
                boolean append = (code == HttpURLConnection.HTTP_PARTIAL && existingBytes > 0L);
                if (!append && existingBytes > 0L && code == HttpURLConnection.HTTP_OK) {
                    existingBytes = 0L;
                }
                if (code < 200 || code >= 400) {
                    throw new IllegalStateException("HTTP " + code);
                }

                long contentLen = conn.getContentLengthLong();
                long totalBytes = (contentLen > 0L) ? (existingBytes + contentLen) : spec.expectedBytes;
                long downloaded = existingBytes;
                long lastNotifyTime = 0L;
                int lastPct = -1;

                byte[] buffer = new byte[65536];
                try (InputStream in = new BufferedInputStream(conn.getInputStream(), 65536);
                     FileOutputStream out = new FileOutputStream(partFile, append)) {
                    int read;
                    while ((read = in.read(buffer)) != -1) {
                        if (downloadCancelRequested.get()) {
                            throw new InterruptedException("cancelled");
                        }
                        out.write(buffer, 0, read);
                        downloaded += read;

                        int pct = totalBytes > 0L ? (int) Math.min(99, (downloaded * 100L) / totalBytes) : 0;
                        long now = System.currentTimeMillis();
                        if (pct != lastPct || now - lastNotifyTime >= 350L) {
                            lastPct = pct;
                            lastNotifyTime = now;
                            JSObject ev = new JSObject();
                            ev.put("modelId", spec.id);
                            ev.put("downloadedBytes", downloaded);
                            ev.put("totalBytes", totalBytes);
                            ev.put("percent", pct);
                            ev.put("status", "downloading");
                            notifyListeners("downloadProgress", ev);
                        }
                    }
                    out.flush();
                }

                if (contentLen > 0L && downloaded < totalBytes) {
                    throw new IllegalStateException("Descarga incompleta (" + downloaded + "/" + totalBytes + ")");
                }

                if (!isValidGgufFile(partFile)) {
                    //noinspection ResultOfMethodCallIgnored
                    partFile.delete();
                    throw new IllegalStateException("invalid-gguf-header");
                }

                if (finalFile.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    finalFile.delete();
                }
                if (!partFile.renameTo(finalFile)) {
                    throw new IllegalStateException("rename-failed");
                }

                JSObject doneEv = new JSObject();
                doneEv.put("modelId", spec.id);
                doneEv.put("downloadedBytes", finalFile.length());
                doneEv.put("totalBytes", finalFile.length());
                doneEv.put("percent", 100);
                doneEv.put("status", "completed");
                notifyListeners("downloadProgress", doneEv);

                JSObject res = new JSObject();
                res.put("ok", true);
                res.put("modelId", spec.id);
                res.put("sizeBytes", finalFile.length());
                call.resolve(res);
            } catch (InterruptedException cancelled) {
                JSObject ev = new JSObject();
                ev.put("modelId", spec.id);
                ev.put("status", "cancelled");
                notifyListeners("downloadProgress", ev);

                JSObject res = new JSObject();
                res.put("ok", false);
                res.put("reason", "cancelled");
                call.resolve(res);
            } catch (Throwable t) {
                JSObject ev = new JSObject();
                ev.put("modelId", spec.id);
                ev.put("status", "error");
                ev.put("reason", String.valueOf(t.getMessage()));
                notifyListeners("downloadProgress", ev);

                JSObject res = new JSObject();
                res.put("ok", false);
                res.put("reason", String.valueOf(t.getMessage()));
                call.resolve(res);
            } finally {
                downloadingModelId = null;
                if (conn != null) conn.disconnect();
            }
        });
    }

    @PluginMethod
    public void loadModel(PluginCall call) {
        final String modelId = call.getString("modelId", "qwen2.5-1.5b-instruct-q4_k_m");
        final int requestedCtx = call.getInt("ctxSize", 2048);
        final int requestedThreads = call.getInt("threads", 4);

        final File modelFile = getModelFile(modelId);
        if (!isValidGgufFile(modelFile)) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "model-not-installed");
            call.resolve(err);
            return;
        }

        inferenceExecutor.execute(() -> {
            synchronized (modelLock) {
                try {
                    if (loadedModel != null) {
                        if (modelId.equals(loadedModelId)) {
                            JSObject ok = new JSObject();
                            ok.put("ok", true);
                            ok.put("modelId", loadedModelId);
                            ok.put("alreadyLoaded", true);
                            call.resolve(ok);
                            return;
                        }
                        try { loadedModel.close(); } catch (Throwable ignored) {}
                        loadedModel = null;
                        loadedModelId = null;
                    }

                    int cores = Math.max(2, Runtime.getRuntime().availableProcessors());
                    int optimalThreads = cores >= 6 ? Math.min(6, cores - 2) : Math.max(2, cores);
                    int threads = Math.max(2, Math.min(optimalThreads, Math.max(requestedThreads, optimalThreads)));
                    int ctxSize = Math.max(1024, Math.min(4096, requestedCtx));

                    ModelParameters params = new ModelParameters()
                            .setModel(modelFile.getAbsolutePath())
                            .setCtxSize(ctxSize)
                            .setThreads(threads)
                            .setThreadsBatch(threads);

                    loadedModel = new LlamaModel(params);
                    loadedModelId = modelId;

                    JSObject ok = new JSObject();
                    ok.put("ok", true);
                    ok.put("modelId", loadedModelId);
                    ok.put("ctxSize", ctxSize);
                    ok.put("threads", threads);
                    call.resolve(ok);
                } catch (Throwable t) {
                    loadedModel = null;
                    loadedModelId = null;
                    JSObject err = new JSObject();
                    err.put("ok", false);
                    err.put("reason", String.valueOf(t.getMessage()));
                    call.resolve(err);
                }
            }
        });
    }

    @PluginMethod
    public void generateStructured(PluginCall call) {
        runChat(call, false);
    }

    @PluginMethod
    public void generateConceptual(PluginCall call) {
        runChat(call, true);
    }

    @PluginMethod
    public void stopGeneration(PluginCall call) {
        stopGenerationRequested.set(true);
        JSObject ok = new JSObject();
        ok.put("ok", true);
        call.resolve(ok);
    }

    private void runChat(PluginCall call, boolean conceptual) {
        stopGenerationRequested.set(false);
        final String requestId = call.getString("requestId", "");
        final String systemPrompt = call.getString("systemPrompt",
                "Eres MateTic AI, tutor matemático en español. Explica paso a paso con claridad usando LaTeX ($...$).");
        final String userMessage = call.getString("userMessage", "");
        final JSArray historyArr = call.getArray("history");
        final int maxTokens = Math.max(120, Math.min(1800, call.getInt("maxTokens", conceptual ? 580 : 480)));
        final float temp = call.getFloat("temperature", conceptual ? 0.28f : 0.2f);
        final float topP = call.getFloat("topP", 0.9f);
        final int timeoutMs = Math.max(15000, Math.min(180000, call.getInt("timeoutMs", 60000)));
        final String effort = call.getString("effort", "equilibrado");

        if (userMessage == null || userMessage.trim().isEmpty()) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "empty-prompt");
            call.resolve(err);
            return;
        }

        inferenceExecutor.execute(() -> {
            if (stopGenerationRequested.get()) {
                JSObject earlyStop = new JSObject();
                earlyStop.put("ok", true);
                earlyStop.put("stopped", true);
                earlyStop.put("answerText", "");
                earlyStop.put("modelId", loadedModelId);
                earlyStop.put("effort", effort);
                earlyStop.put("backendUsed", "capacitor-llama");
                call.resolve(earlyStop);
                return;
            }
            synchronized (modelLock) {
                if (stopGenerationRequested.get()) {
                    JSObject lockStop = new JSObject();
                    lockStop.put("ok", true);
                    lockStop.put("stopped", true);
                    lockStop.put("answerText", "");
                    lockStop.put("modelId", loadedModelId);
                    lockStop.put("effort", effort);
                    lockStop.put("backendUsed", "capacitor-llama");
                    call.resolve(lockStop);
                    return;
                }
                if (loadedModel == null) {
                    JSObject err = new JSObject();
                    err.put("ok", false);
                    err.put("reason", "model-not-loaded");
                    call.resolve(err);
                    return;
                }
                try {
                    List<ChatMessage> msgList = new ArrayList<>();
                    msgList.add(new ChatMessage("system", systemPrompt));
                    if (historyArr != null) {
                        for (int i = 0; i < historyArr.length(); i++) {
                            try {
                                org.json.JSONObject turn = historyArr.getJSONObject(i);
                                String role = turn.optString("role", "user");
                                String content = turn.optString("content", "");
                                if (!content.trim().isEmpty()) {
                                    msgList.add(new ChatMessage(role, content));
                                }
                            } catch (Throwable ignored) {}
                        }
                    }
                    msgList.add(new ChatMessage("user", userMessage));

                    StringBuilder fullText = new StringBuilder();
                    try {
                        InferenceParameters infParams = InferenceParameters.empty()
                                .withMessages(msgList)
                                .withNPredict(maxTokens)
                                .withTemperature(temp)
                                .withTopP(topP)
                                .withRepeatPenalty(1.12f)
                                .withTMaxPredictMs(timeoutMs);

                        long lastEmit = 0L;
                        try (LlamaIterable stream = loadedModel.generateChat(infParams)) {
                            for (LlamaOutput chunk : stream) {
                                if (stopGenerationRequested.get()) {
                                    break;
                                }
                                if (chunk != null && chunk.text != null && !chunk.text.isEmpty()) {
                                    fullText.append(chunk.text);
                                    long now = System.currentTimeMillis();
                                    if (now - lastEmit >= 45L) {
                                        lastEmit = now;
                                        JSObject ev = new JSObject();
                                        ev.put("requestId", requestId);
                                        ev.put("token", chunk.text);
                                        ev.put("fullText", fullText.toString());
                                        notifyListeners("chatStreamChunk", ev);
                                    }
                                }
                            }
                        }
                    } catch (Throwable ignoredStream) {
                        fullText.setLength(0);
                    }

                    String content = fullText.toString().trim();
                    boolean wasStopped = stopGenerationRequested.get();
                    if (content.isEmpty() && !wasStopped) {
                        ChatRequest req = ChatRequest.empty();
                        for (ChatMessage m : msgList) {
                            req = req.appendMessage(m);
                        }
                        req = req.withInferenceCustomizer(inf -> inf
                                .withNPredict(maxTokens)
                                .withTemperature(temp)
                                .withTopP(topP)
                                .withRepeatPenalty(1.12f)
                                .withTMaxPredictMs(timeoutMs));
                        ChatResponse response = loadedModel.chat(req);
                        content = response != null && response.getFirstContent() != null
                                ? response.getFirstContent().trim()
                                : "";
                    }

                    if (content.isEmpty() && !wasStopped) {
                        JSObject err = new JSObject();
                        err.put("ok", false);
                        err.put("reason", "empty-response");
                        call.resolve(err);
                        return;
                    }

                    if (!requestId.isEmpty()) {
                        JSObject endEv = new JSObject();
                        endEv.put("requestId", requestId);
                        endEv.put("token", "");
                        endEv.put("fullText", content);
                        endEv.put("done", true);
                        endEv.put("stopped", wasStopped);
                        notifyListeners("chatStreamChunk", endEv);
                    }

                    JSObject ok = new JSObject();
                    ok.put("ok", true);
                    ok.put("stopped", wasStopped);
                    ok.put("answerText", content);
                    ok.put("modelId", loadedModelId);
                    ok.put("effort", effort);
                    ok.put("backendUsed", "capacitor-llama");
                    call.resolve(ok);
                } catch (Throwable t) {
                    JSObject err = new JSObject();
                    err.put("ok", false);
                    err.put("reason", String.valueOf(t.getMessage()));
                    call.resolve(err);
                }
            }
        });
    }

    @PluginMethod
    public void unloadModel(PluginCall call) {
        inferenceExecutor.execute(() -> {
            synchronized (modelLock) {
                if (loadedModel != null) {
                    try { loadedModel.close(); } catch (Throwable ignored) {}
                    loadedModel = null;
                }
                loadedModelId = null;
                JSObject ok = new JSObject();
                ok.put("ok", true);
                call.resolve(ok);
            }
        });
    }

    @PluginMethod
    public void deleteModel(PluginCall call) {
        final String modelId = call.getString("modelId", "");
        if (modelId == null || (!CATALOG.containsKey(modelId) && !modelId.startsWith("custom-"))) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "unknown-model-id");
            call.resolve(err);
            return;
        }
        inferenceExecutor.execute(() -> {
            synchronized (modelLock) {
                if (modelId.equals(loadedModelId) && loadedModel != null) {
                    try { loadedModel.close(); } catch (Throwable ignored) {}
                    loadedModel = null;
                    loadedModelId = null;
                }
                File f = getModelFile(modelId);
                File p = getPartFile(modelId);
                boolean deleted = (!f.exists() || f.delete()) && (!p.exists() || p.delete());
                JSObject res = new JSObject();
                res.put("ok", deleted);
                res.put("modelId", modelId);
                call.resolve(res);
            }
        });
    }

    @Override
    protected void handleOnDestroy() {
        downloadCancelRequested.set(true);
        synchronized (modelLock) {
            if (loadedModel != null) {
                try { loadedModel.close(); } catch (Throwable ignored) {}
                loadedModel = null;
                loadedModelId = null;
            }
        }
        inferenceExecutor.shutdownNow();
        downloadExecutor.shutdownNow();
        super.handleOnDestroy();
    }
}
