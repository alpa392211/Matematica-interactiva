package com.alpastudio.matetic;

import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.webkit.WebView;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Printer")
public class MateTicPrintPlugin extends Plugin {

    @PluginMethod
    public void print(PluginCall call) {
        final String jobName = call.getString("name", "MateTic - Documento");
        final String pageSize = call.getString("pageSize", "letter");

        Activity activity = getActivity();
        if (activity == null || activity.isFinishing()) {
            JSObject err = new JSObject();
            err.put("ok", false);
            err.put("reason", "activity-unavailable");
            call.resolve(err);
            return;
        }

        activity.runOnUiThread(() -> {
            try {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                if (webView == null) {
                    JSObject err = new JSObject();
                    err.put("ok", false);
                    err.put("reason", "webview-unavailable");
                    call.resolve(err);
                    return;
                }

                PrintManager printManager = (PrintManager) activity.getSystemService(Context.PRINT_SERVICE);
                if (printManager == null) {
                    JSObject err = new JSObject();
                    err.put("ok", false);
                    err.put("reason", "print-service-unavailable");
                    call.resolve(err);
                    return;
                }

                PrintAttributes.MediaSize mediaSize = PrintAttributes.MediaSize.NA_LETTER;
                if ("a4".equalsIgnoreCase(pageSize)) {
                    mediaSize = PrintAttributes.MediaSize.ISO_A4;
                } else if ("oficio".equalsIgnoreCase(pageSize) || "legal".equalsIgnoreCase(pageSize)) {
                    mediaSize = PrintAttributes.MediaSize.NA_LEGAL;
                }

                PrintAttributes attrs = new PrintAttributes.Builder()
                        .setMediaSize(mediaSize)
                        .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
                        .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                        .build();

                final PrintDocumentAdapter baseAdapter = webView.createPrintDocumentAdapter(jobName);
                PrintDocumentAdapter lightAdapter = new PrintDocumentAdapter() {
                    @Override
                    public void onStart() {
                        activity.runOnUiThread(() -> webView.setBackgroundColor(Color.WHITE));
                        baseAdapter.onStart();
                    }

                    @Override
                    public void onLayout(PrintAttributes oldAttributes, PrintAttributes newAttributes,
                                         CancellationSignal cancellationSignal, LayoutResultCallback callback, Bundle extras) {
                        baseAdapter.onLayout(oldAttributes, newAttributes, cancellationSignal, callback, extras);
                    }

                    @Override
                    public void onWrite(PageRange[] pages, ParcelFileDescriptor destination,
                                        CancellationSignal cancellationSignal, WriteResultCallback callback) {
                        baseAdapter.onWrite(pages, destination, cancellationSignal, callback);
                    }

                    @Override
                    public void onFinish() {
                        try {
                            baseAdapter.onFinish();
                        } finally {
                            activity.runOnUiThread(() -> webView.setBackgroundColor(Color.TRANSPARENT));
                        }
                    }
                };
                printManager.print(jobName, lightAdapter, attrs);

                JSObject ok = new JSObject();
                ok.put("ok", true);
                ok.put("printed", true);
                call.resolve(ok);
            } catch (Throwable t) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("reason", String.valueOf(t.getMessage()));
                call.resolve(err);
            }
        });
    }
}
