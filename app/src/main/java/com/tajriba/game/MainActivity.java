package com.tajriba.game;
import android.app.Activity; import android.os.Bundle; import android.webkit.*; import android.net.wifi.WifiManager; import android.view.*;
import androidx.webkit.WebViewAssetLoader;
public class MainActivity extends Activity {
 Relay relay;
 @Override protected void onCreate(Bundle b){super.onCreate(b);
  getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  WindowManager.LayoutParams lp=getWindow().getAttributes();Display.Mode best=getWindowManager().getDefaultDisplay().getMode();
  for(Display.Mode m:getWindowManager().getDefaultDisplay().getSupportedModes())if(m.getPhysicalWidth()==best.getPhysicalWidth()&&m.getRefreshRate()>best.getRefreshRate())best=m;
  lp.preferredDisplayModeId=best.getModeId();getWindow().setAttributes(lp);
  WebView w=new WebView(this);setContentView(w);
  w.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);
  final WebViewAssetLoader al=new WebViewAssetLoader.Builder().setHttpAllowed(true).addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
  w.setWebViewClient(new WebViewClient(){@Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){return al.shouldInterceptRequest(r.getUrl());}});
  w.setWebChromeClient(new WebChromeClient());
  w.addJavascriptInterface(new Object(){
   @JavascriptInterface public synchronized void host(){if(relay==null){relay=new Relay();relay.start();}}
   @JavascriptInterface public String gateway(){int g=((WifiManager)getApplicationContext().getSystemService(WIFI_SERVICE)).getDhcpInfo().gateway;return g==0?"":(g&255)+"."+(g>>8&255)+"."+(g>>16&255)+"."+(g>>>24);}
  },"Android");
  w.loadUrl("http://appassets.androidplatform.net/assets/index.html");}
 @Override protected void onDestroy(){super.onDestroy();try{if(relay!=null)relay.stop(500);}catch(Exception e){}}
}
