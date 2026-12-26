package garten.krautundrueben;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.Rect;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Collections;

/** Zeigt das Spiel aus den mitgelieferten Dateien in einer WebView im Vollbild. */
public class Spiel extends Activity {
    // Von Google für App-Inhalte reservierte Adresse, sie führt nie ins Netz.
    // Nicht ändern: am Ursprung hängt der gespeicherte Spielstand.
    static final String HOST = "appassets.androidplatform.net";
    static final String START = "https://" + HOST + "/index.html";
    static final int OEFFNEN = 1, SPEICHERN = 2;

    FrameLayout rahmen;
    WebView web;
    ValueCallback<Uri[]> dateiAntwort;
    byte[] zuSpeichern;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        rahmen = new FrameLayout(this);
        rahmen.setBackgroundColor(Color.rgb(0x2a, 0x1a, 0x30));
        // Platz für Kameraloch und Bildschirmtastatur lassen
        rahmen.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                if (Build.VERSION.SDK_INT >= 30) {
                    Insets i = in.getInsets(WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                    v.setPadding(i.left, i.top, i.right, i.bottom);
                } else if (Build.VERSION.SDK_INT >= 28 && in.getDisplayCutout() != null) {
                    v.setPadding(in.getDisplayCutout().getSafeInsetLeft(), in.getDisplayCutout().getSafeInsetTop(),
                            in.getDisplayCutout().getSafeInsetRight(), in.getDisplayCutout().getSafeInsetBottom());
                }
                return in;
            }
        });
        // Die Steuerkreuz-Ecken gehören dem Spiel, nicht der Zurück-Wischgeste
        rahmen.addOnLayoutChangeListener(new View.OnLayoutChangeListener() {
            @Override
            public void onLayoutChange(View v, int l, int t, int r, int b, int ol, int ot, int or, int ob) {
                if (Build.VERSION.SDK_INT < 29) return;
                int h = Math.round(200 * getResources().getDisplayMetrics().density);
                v.setSystemGestureExclusionRects(Collections.singletonList(new Rect(0, Math.max(0, b - t - h), r - l, b - t)));
            }
        });
        setContentView(rahmen);
        oeffneSpiel();
        vollbild();
    }

    void oeffneSpiel() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(0x2a, 0x1a, 0x30));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new Auslieferung());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> antwort, FileChooserParams p) {
                if (dateiAntwort != null) dateiAntwort.onReceiveValue(null);
                dateiAntwort = antwort;
                // Bewusst alle Dateien: Leveldateien haben je nach Dateimanager verschiedene Typen
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                return starte(i, OEFFNEN);
            }
        });
        web.addJavascriptInterface(new Geraet(), "Geraet");
        rahmen.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(START);
        web.requestFocus();
    }

    boolean starte(Intent i, int nummer) {
        try {
            startActivityForResult(i, nummer);
            return true;
        } catch (android.content.ActivityNotFoundException e) {
            melde("Auf diesem Gerät fehlt eine App für Dateien.");
            if (nummer == OEFFNEN) dateiAntwort = null;
            else zuSpeichern = null;
            return false;
        }
    }

    void melde(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    @Override
    protected void onActivityResult(int nummer, int ergebnis, Intent daten) {
        if (nummer == OEFFNEN && dateiAntwort != null) {
            Uri[] wahl = null;
            if (ergebnis == RESULT_OK && daten != null) {
                ClipData c = daten.getClipData();
                if (c != null) {
                    wahl = new Uri[c.getItemCount()];
                    for (int i = 0; i < wahl.length; i++) wahl[i] = c.getItemAt(i).getUri();
                } else if (daten.getData() != null) wahl = new Uri[]{daten.getData()};
            }
            dateiAntwort.onReceiveValue(wahl);
            dateiAntwort = null;
        } else if (nummer == SPEICHERN) {
            byte[] inhalt = zuSpeichern;
            zuSpeichern = null;
            if (ergebnis != RESULT_OK || daten == null || daten.getData() == null) return;
            if (inhalt == null) {
                melde("Speichern hat nicht geklappt, bitte noch einmal versuchen.");
                return;
            }
            try (OutputStream o = getContentResolver().openOutputStream(daten.getData(), "wt")) {
                o.write(inhalt);
                melde("Gespeichert");
            } catch (IOException | RuntimeException e) {
                melde("Speichern hat nicht geklappt, bitte noch einmal versuchen.");
            }
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.zurueck?zurueck():false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String erledigt) {
                if (!"true".equals(erledigt)) moveTaskToBack(true);
            }
        });
    }

    void vollbild() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean da) {
        super.onWindowFocusChanged(da);
        if (da) vollbild();
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        rahmen.removeAllViews();
        web.destroy();
        super.onDestroy();
    }

    /** Vom Spiel aus erreichbar, siehe app.js. Die Aufrufe kommen nicht im Hauptthread an. */
    class Geraet {
        @JavascriptInterface
        public void kopieren(final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Kraut und Rüben", text));
                }
            });
        }

        @JavascriptInterface
        public void teilen(final String titel, final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain");
                    i.putExtra(Intent.EXTRA_SUBJECT, titel).putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, null));
                }
            });
        }

        @JavascriptInterface
        public void speichern(final String name, final String typ, final String base64) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    zuSpeichern = Base64.decode(base64, Base64.DEFAULT);
                    starte(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                            .setType(typ).putExtra(Intent.EXTRA_TITLE, name), SPEICHERN);
                }
            });
        }
    }

    /** Beantwortet jede Anfrage aus den Dateien der App, alles andere mit 404. */
    class Auslieferung extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            String scheme = u.getScheme();
            if ("blob".equals(scheme) || "data".equals(scheme)) return null;
            String pfad = u.getPath();
            if (HOST.equals(u.getHost()) && pfad != null && pfad.length() > 1) {
                try {
                    String typ = typ(pfad);
                    InputStream in = getAssets().open("web" + pfad);
                    boolean text = typ.startsWith("text/");
                    return new WebResourceResponse(typ, text ? "utf-8" : null, 200, "OK",
                            Collections.singletonMap("Cache-Control", "no-cache"), in);
                } catch (IOException e) {
                    // fehlt: unten 404
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        String typ(String pfad) {
            String e = pfad.substring(pfad.lastIndexOf('.') + 1);
            switch (e) {
                case "html": return "text/html";
                case "css": return "text/css";
                case "js": return "text/javascript";
                case "txt": return "text/plain";
                case "json": return "application/json";
                case "jpg": return "image/jpeg";
                case "png": return "image/png";
                case "webp": return "image/webp";
                case "svg": return "image/svg+xml";
                case "woff2": return "font/woff2";
                default: return "application/octet-stream";
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return !HOST.equals(r.getUrl().getHost());
        }

        // Android darf die WebView bei Speichermangel beenden: dann neu öffnen statt abzustürzen
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v == web) {
                rahmen.removeView(v);
                v.destroy();
                oeffneSpiel();
            }
            return true;
        }
    }
}
