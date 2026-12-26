package garten.krautundrueben;
import static org.junit.Assert.*;import static org.robolectric.Shadows.shadowOf;
import android.app.Activity;import android.content.*;import android.graphics.*;import android.net.Uri;import android.os.*;import android.view.*;import android.webkit.*;import java.io.*;import java.util.*;
import org.junit.*;import org.junit.runner.RunWith;import org.robolectric.*;import org.robolectric.android.controller.ActivityController;import org.robolectric.annotation.Config;import org.robolectric.shadows.*;
@RunWith(RobolectricTestRunner.class) @Config(sdk={26,28,30,33,35})
public class SpielTest{
 WebResourceRequest q(final String u){return new WebResourceRequest(){public Uri getUrl(){return Uri.parse(u);}public boolean isForMainFrame(){return true;}public boolean isRedirect(){return false;}public boolean hasGesture(){return false;}public String getMethod(){return "GET";}public Map<String,String> getRequestHeaders(){return new HashMap<>();}};}
 @Test public void ablauf()throws Exception{
  ActivityController<Spiel> c=Robolectric.buildActivity(Spiel.class).setup();Spiel a=c.get();shadowOf(Looper.getMainLooper()).idle();
  assertEquals("Kraut und Rüben",a.getString(a.getApplicationInfo().labelRes));
  assertNotNull(a.getDrawable(a.getApplicationInfo().icon));
  assertEquals(Spiel.START,shadowOf(a.web).getLastLoadedUrl());assertTrue(a.web.getSettings().getDomStorageEnabled());
  WebViewClient w=shadowOf(a.web).getWebViewClient();
  for(String f:new String[]{"index.html","app.js","app.css","fredoka.woff2","fredoka-ext.woff2","titel.jpg","titel-quer.jpg"}){WebResourceResponse r=w.shouldInterceptRequest(a.web,q("https://"+Spiel.HOST+"/"+f));assertEquals(f,200,r.getStatusCode());assertTrue(r.getData().read()>=0);}
  assertEquals(404,w.shouldInterceptRequest(a.web,q("https://example.com/index.html")).getStatusCode());
  assertEquals(404,w.shouldInterceptRequest(a.web,q("https://"+Spiel.HOST+"/favicon.ico")).getStatusCode());
  // Speichern
  Spiel.Geraet g=a.new Geraet();g.speichern("level.txt","text/plain",android.util.Base64.encodeToString("Rübe".getBytes("UTF-8"),2));shadowOf(Looper.getMainLooper()).idle();
  Intent i=shadowOf(a).getNextStartedActivityForResult().intent;assertEquals(Intent.ACTION_CREATE_DOCUMENT,i.getAction());
  Uri u=Uri.parse("content://x/1");ByteArrayOutputStream o=new ByteArrayOutputStream();shadowOf(a.getContentResolver()).registerOutputStream(u,o);
  a.onActivityResult(Spiel.SPEICHERN,Activity.RESULT_OK,new Intent().setData(u));assertEquals("Rübe",o.toString("UTF-8"));
  a.onActivityResult(Spiel.SPEICHERN,Activity.RESULT_CANCELED,null);
  // Öffnen
  final Uri[][] got=new Uri[1][];final int[] n={0};a.dateiAntwort=new ValueCallback<Uri[]>(){public void onReceiveValue(Uri[] v){got[0]=v;n[0]++;}};
  a.onActivityResult(Spiel.OEFFNEN,Activity.RESULT_OK,new Intent().setData(u));assertEquals(u,got[0][0]);assertNull(a.dateiAntwort);
  g.kopieren("abc");g.teilen("t","x");shadowOf(Looper.getMainLooper()).idle();
  assertEquals("abc",((ClipboardManager)a.getSystemService("clipboard")).getPrimaryClip().getItemAt(0).getText().toString());
  if(Build.VERSION.SDK_INT>=30){WindowInsets in=new WindowInsets.Builder().setInsets(WindowInsets.Type.displayCutout(),Insets.of(0,90,0,0)).setInsets(WindowInsets.Type.ime(),Insets.of(0,0,0,700)).build();a.rahmen.dispatchApplyWindowInsets(in);assertEquals(90,a.rahmen.getPaddingTop());assertEquals(700,a.rahmen.getPaddingBottom());}
  a.onBackPressed();WebView alt=a.web;assertTrue(w.onRenderProcessGone(alt,null));assertNotSame(alt,a.web);
  c.windowFocusChanged(true);c.pause();c.resume();c.pause().stop().destroy();
  System.out.println("ok SDK "+Build.VERSION.SDK_INT);}
}
