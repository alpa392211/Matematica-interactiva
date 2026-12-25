package com.alpastudio.matetic;

import android.graphics.Color;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.Window;
import androidx.activity.EdgeToEdge;
import androidx.core.graphics.Insets;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private volatile boolean keepSplashOnScreen = true;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen splashScreen = SplashScreen.installSplashScreen(this);
        splashScreen.setKeepOnScreenCondition(() -> keepSplashOnScreen);

        registerPlugin(MateTicLLMPlugin.class);
        registerPlugin(MateTicUpdaterPlugin.class);
        registerPlugin(MateTicPrintPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        final int splashBgColor = Color.parseColor("#15284E");

        Window window = getWindow();
        if (window != null) {
            window.setStatusBarColor(splashBgColor);
            window.setNavigationBarColor(splashBgColor);
            WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, window.getDecorView());
            if (controller != null) {
                controller.setAppearanceLightStatusBars(false);
                controller.setAppearanceLightNavigationBars(false);
            }
        }

        try { if (getBridge() != null && getBridge().getWebView() != null) getBridge().getWebView().setBackgroundColor(Color.TRANSPARENT); } catch (Exception ignored) {}

        View rootView = findViewById(android.R.id.content);
        if (rootView != null) {
            rootView.setBackgroundColor(splashBgColor);
            ViewCompat.setOnApplyWindowInsetsListener(rootView, (v, windowInsets) -> {
                Insets sysBars = windowInsets.getInsets(
                        WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
                boolean imeVisible = windowInsets.isVisible(WindowInsetsCompat.Type.ime());
                int bottomInset = sysBars.bottom;
                if (imeVisible && ime.bottom > 0) {
                    int[] loc = new int[2];
                    v.getLocationOnScreen(loc);
                    int decorH = window != null && window.getDecorView() != null ? window.getDecorView().getHeight() : 0;
                    int viewBottom = loc[1] + v.getHeight();
                    int alreadyShrunk = (decorH > 0 && viewBottom > 0) ? Math.max(0, decorH - viewBottom) : 0;
                    int remainingIme = Math.max(0, ime.bottom - alreadyShrunk);
                    bottomInset = remainingIme > 0 ? Math.max(sysBars.bottom, remainingIme) : 0;
                }
                v.setPadding(sysBars.left, sysBars.top, sysBars.right, bottomInset);
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(rootView);
        }

        final Handler splashHandler = new Handler(Looper.getMainLooper());
        final Runnable releaseSplash = () -> keepSplashOnScreen = false;
        splashHandler.postDelayed(releaseSplash, 120);
        if (window != null && window.getDecorView() != null) {
            final View decorView = window.getDecorView();
            decorView.getViewTreeObserver().addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
                @Override
                public boolean onPreDraw() {
                    ViewTreeObserver vto = decorView.getViewTreeObserver();
                    if (vto.isAlive()) {
                        vto.removeOnPreDrawListener(this);
                    }
                    keepSplashOnScreen = false;
                    splashHandler.removeCallbacks(releaseSplash);
                    return true;
                }
            });
        }
    }
}
