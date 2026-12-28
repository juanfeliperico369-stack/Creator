package com.onezero.existence;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.KeyEvent;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

/** Muestra el juego, que va entero en un solo archivo, y le presta lo que un navegador no da. */
public class MainActivity extends Activity {
    // Dirección propia y fija: de ella depende que la partida guardada se vuelva a encontrar.
    private static final String ORIGEN = "https://existence.onezero.app/";
    private static final int ABRE = 1, GUARDA = 2;
    private WebView web;
    private ValueCallback<Uri[]> eleccion;
    private byte[] pendiente;
    private TextToSpeech voz;
    private boolean vozLista;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        FrameLayout marco = new FrameLayout(this);
        marco.setBackgroundColor(0xFF131028);
        web = new WebView(this);
        web.setBackgroundColor(0xFF131028);
        marco.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(marco);
        marco.setOnApplyWindowInsetsListener((v, x) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets s = x.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(s.left, s.top, s.right, s.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(x.getSystemWindowInsetLeft(), x.getSystemWindowInsetTop(), x.getSystemWindowInsetRight(), x.getSystemWindowInsetBottom());
            return x.consumeSystemWindowInsets();
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Puente(), "Puente");
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new Cromo());
        try {
            web.loadDataWithBaseURL(ORIGEN, leer(getAssets().open("index.html")), "text/html", "utf-8", ORIGEN);
        } catch (IOException e) {
            throw new IllegalStateException(e);
        }
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::atras);
    }

    private static String leer(InputStream e) throws IOException {
        try (InputStream x = e; ByteArrayOutputStream s = new ByteArrayOutputStream()) {
            byte[] b = new byte[65536];
            for (int n; (n = x.read(b)) > 0; ) s.write(b, 0, n);
            return new String(s.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    /** Primero cierra lo abierto en el juego; si no hay nada, la app pasa al fondo. */
    private void atras() {
        web.evaluateJavascript("!!(window.atras&&window.atras())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    @Override public boolean onKeyDown(int k, KeyEvent e) {
        if (k == KeyEvent.KEYCODE_BACK && Build.VERSION.SDK_INT < 33) { atras(); return true; }
        return super.onKeyDown(k, e);
    }

    @Override protected void onPause() { web.onPause(); if (voz != null) voz.stop(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() {
        if (voz != null) voz.shutdown();
        ((ViewGroup) web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }

    @Override protected void onActivityResult(int q, int r, Intent d) {
        Uri u = r == RESULT_OK && d != null ? d.getData() : null;
        if (q == ABRE && eleccion != null) {
            eleccion.onReceiveValue(u == null ? null : new Uri[]{u});
            eleccion = null;
        } else if (q == GUARDA) {
            byte[] b = pendiente;
            pendiente = null;
            if (u == null || b == null) return;
            try (OutputStream s = getContentResolver().openOutputStream(u)) {
                if (s == null) throw new IOException();
                s.write(b);
            } catch (IOException | SecurityException e) {
                android.widget.Toast.makeText(this, "✕", android.widget.Toast.LENGTH_LONG).show();
            }
        }
    }

    private class Cliente extends WebViewClient {
        // Todo enlace sale al navegador del equipo: aquí adentro solo vive el juego.
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if ("https".equals(r.getUrl().getScheme()) && r.hasGesture())
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (ActivityNotFoundException ignorado) { }
            return true;
        }
        @android.annotation.TargetApi(26) @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    }

    private class Cromo extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
            if (eleccion != null) eleccion.onReceiveValue(null);
            eleccion = c;
            try {
                startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), ABRE);
                return true;
            } catch (ActivityNotFoundException e) { eleccion = null; return false; }
        }
    }

    /** Lo que el juego llama como window.Puente. */
    private class Puente {
        @JavascriptInterface public void guardar(String nombre, String tipo, String b64) {
            byte[] b = Base64.decode(b64, Base64.DEFAULT);
            runOnUiThread(() -> {
                pendiente = b;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(tipo).putExtra(Intent.EXTRA_TITLE, nombre);
                try { startActivityForResult(i, GUARDA); } catch (ActivityNotFoundException e) { pendiente = null; }
            });
        }
        @SuppressWarnings("deprecation") @JavascriptInterface public void vibrar(int ms) {
            Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            if (v == null || !v.hasVibrator()) return;
            int t = Math.max(1, Math.min(200, ms));
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(t, VibrationEffect.DEFAULT_AMPLITUDE)); else v.vibrate(t);
        }
        @JavascriptInterface public void hablar(String texto, String idioma) {
            runOnUiThread(() -> {
                if (voz == null) { voz = new TextToSpeech(MainActivity.this, r -> { vozLista = r == TextToSpeech.SUCCESS; if (vozLista) decir(texto, idioma); }); }
                else if (vozLista) decir(texto, idioma);
            });
        }
        private void decir(String t, String i) {
            if (voz.setLanguage(Locale.forLanguageTag(i)) >= TextToSpeech.LANG_AVAILABLE) voz.speak(t, TextToSpeech.QUEUE_ADD, null, "c");
        }
    }
}
