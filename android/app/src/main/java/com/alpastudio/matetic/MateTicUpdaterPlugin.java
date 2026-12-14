package com.alpastudio.matetic;

import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@CapacitorPlugin(name = "MateTicUpdater")
public class MateTicUpdaterPlugin extends Plugin {

    private static final String LATEST_RELEASE_API =
            "https://api.github.com/repos/alpa392211/Matematica-interactiva/releases/latest";

    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    private String getInstalledVersionName() {
        try {
            PackageInfo pi = getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0);
            if (pi != null && pi.versionName != null && !pi.versionName.trim().isEmpty()) {
                return pi.versionName.trim();
            }
        } catch (Throwable ignored) {}
        return "3.0.2";
    }

    private static int compareSemVer(String a, String b) {
        String[] pa = String.valueOf(a == null ? "0.0.0" : a).replaceAll("^v", "").split("[^0-9]+");
        String[] pb = String.valueOf(b == null ? "0.0.0" : b).replaceAll("^v", "").split("[^0-9]+");
        int max = Math.max(pa.length, pb.length);
        for (int i = 0; i < max; i++) {
            int va = (i < pa.length && !pa[i].isEmpty()) ? Integer.parseInt(pa[i]) : 0;
            int vb = (i < pb.length && !pb[i].isEmpty()) ? Integer.parseInt(pb[i]) : 0;
            if (va != vb) return Integer.compare(va, vb);
        }
        return 0;
    }

    private File getDownloadedApkFile() {
        File dir = new File(getContext().getCacheDir(), "updates");
        if (!dir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            dir.mkdirs();
        }
        return new File(dir, "MateTic-update.apk");
    }

    private boolean launchInstaller(File apkFile) {
        if (apkFile == null || !apkFile.exists() || apkFile.length() < 100_000L) return false;
        Uri apkUri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                apkFile
        );
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(intent);
        return true;
    }

    @PluginMethod
    public void checkForUpdate(PluginCall call) {
        final String currentVer = call.getString("currentVersion", getInstalledVersionName());
        executor.execute(() -> {
            HttpURLConnection conn = null;
            try {
                URL url = new URL(LATEST_RELEASE_API);
                conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("GET");
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(20000);
                conn.setRequestProperty("User-Agent", "MateTic-Android/" + currentVer);
                conn.setRequestProperty("Accept", "application/vnd.github+json");

                int code = conn.getResponseCode();
                if (code == 404) {
                    JSObject ok = new JSObject();
                    ok.put("ok", true);
                    ok.put("hasUpdate", false);
                    ok.put("currentVersion", currentVer);
                    ok.put("latestVersion", currentVer);
                    call.resolve(ok);
                    return;
                }
                if (code < 200 || code >= 300) {
                    throw new IllegalStateException("HTTP " + code);
                }

                StringBuilder sb = new StringBuilder();
                try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                    String line;
                    while ((line = br.readLine()) != null) {
                        sb.append(line).append('\n');
                    }
                }
                JSONObject json = new JSONObject(sb.toString());
                String tagName = json.optString("tag_name", "").trim();
                String latestVer = tagName.replaceFirst("^[vV]", "").trim();
                if (latestVer.isEmpty()) latestVer = currentVer;
                String releaseNotes = json.optString("body", "");
                String releaseUrl = json.optString("html_url", "");

                String apkUrl = "";
                String apkName = "";
                long apkSize = 0L;
                JSONArray assets = json.optJSONArray("assets");
                if (assets != null) {
                    for (int i = 0; i < assets.length(); i++) {
                        JSONObject asset = assets.optJSONObject(i);
                        if (asset == null) continue;
                        String name = asset.optString("name", "");
                        if (name.toLowerCase().endsWith(".apk")) {
                            apkUrl = asset.optString("browser_download_url", "");
                            apkName = name;
                            apkSize = asset.optLong("size", 0L);
                            break;
                        }
                    }
                }

                boolean hasUpdate = compareSemVer(latestVer, currentVer) > 0 && !apkUrl.isEmpty();
                JSObject ok = new JSObject();
                ok.put("ok", true);
                ok.put("hasUpdate", hasUpdate);
                ok.put("currentVersion", currentVer);
                ok.put("latestVersion", latestVer);
                ok.put("releaseNotes", releaseNotes);
                ok.put("releaseUrl", releaseUrl);
                ok.put("apkUrl", apkUrl);
                ok.put("apkName", apkName);
                ok.put("apkSize", apkSize);
                call.resolve(ok);
            } catch (Throwable t) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("reason", String.valueOf(t.getMessage()));
                call.resolve(err);
            } finally {
                if (conn != null) conn.disconnect();
            }
        });
    }

    @PluginMethod
    public void downloadAndInstallUpdate(PluginCall call) {
        final String apkUrl = call.getString("apkUrl", "");
        if (apkUrl == null || !apkUrl.startsWith("https://")) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "invalid-apk-url");
            call.resolve(err);
            return;
        }
        executor.execute(() -> {
            HttpURLConnection conn = null;
            File outFile = getDownloadedApkFile();
            try {
                URL url = new URL(apkUrl);
                conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(true);
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(30000);
                conn.setRequestProperty("User-Agent", "MateTic-Android");

                int code = conn.getResponseCode();
                if (code < 200 || code >= 400) {
                    throw new IllegalStateException("HTTP " + code);
                }

                long totalBytes = conn.getContentLengthLong();
                long downloaded = 0L;
                int lastPct = -1;
                long lastEmit = 0L;
                byte[] buf = new byte[65536];

                try (InputStream in = new BufferedInputStream(conn.getInputStream(), 65536);
                     FileOutputStream out = new FileOutputStream(outFile, false)) {
                    int read;
                    while ((read = in.read(buf)) != -1) {
                        out.write(buf, 0, read);
                        downloaded += read;
                        int pct = totalBytes > 0 ? (int) Math.min(99, (downloaded * 100L) / totalBytes) : 0;
                        long now = System.currentTimeMillis();
                        if (pct != lastPct || now - lastEmit >= 300L) {
                            lastPct = pct;
                            lastEmit = now;
                            JSObject ev = new JSObject();
                            ev.put("percent", pct);
                            ev.put("downloadedBytes", downloaded);
                            ev.put("totalBytes", totalBytes);
                            notifyListeners("updateDownloadProgress", ev);
                        }
                    }
                    out.flush();
                }

                JSObject doneEv = new JSObject();
                doneEv.put("percent", 100);
                doneEv.put("downloadedBytes", outFile.length());
                doneEv.put("totalBytes", outFile.length());
                notifyListeners("updateDownloadProgress", doneEv);

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                        && !getContext().getPackageManager().canRequestPackageInstalls()) {
                    Intent permIntent = new Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + getContext().getPackageName())
                    );
                    permIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    getContext().startActivity(permIntent);
                    JSObject needPerm = new JSObject();
                    needPerm.put("ok", true);
                    needPerm.put("downloaded", true);
                    needPerm.put("needsInstallPermission", true);
                    call.resolve(needPerm);
                    return;
                }

                boolean launched = launchInstaller(outFile);
                JSObject ok = new JSObject();
                ok.put("ok", launched);
                ok.put("downloaded", true);
                ok.put("installerLaunched", launched);
                call.resolve(ok);
            } catch (Throwable t) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("reason", String.valueOf(t.getMessage()));
                call.resolve(err);
            } finally {
                if (conn != null) conn.disconnect();
            }
        });
    }

    @PluginMethod
    public void installDownloadedUpdate(PluginCall call) {
        try {
            File outFile = getDownloadedApkFile();
            if (!outFile.exists() || outFile.length() < 100_000L) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("reason", "no-downloaded-apk");
                call.resolve(err);
                return;
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    && !getContext().getPackageManager().canRequestPackageInstalls()) {
                Intent permIntent = new Intent(
                        Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + getContext().getPackageName())
                );
                permIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(permIntent);
                JSObject needPerm = new JSObject();
                needPerm.put("ok", true);
                needPerm.put("needsInstallPermission", true);
                call.resolve(needPerm);
                return;
            }
            boolean launched = launchInstaller(outFile);
            JSObject ok = new JSObject();
            ok.put("ok", launched);
            ok.put("installerLaunched", launched);
            call.resolve(ok);
        } catch (Throwable t) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", String.valueOf(t.getMessage()));
            call.resolve(err);
        }
    }

    @Override
    protected void handleOnDestroy() {
        executor.shutdownNow();
        super.handleOnDestroy();
    }
}
