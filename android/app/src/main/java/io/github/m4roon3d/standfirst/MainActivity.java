package io.github.m4roon3d.standfirst;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.ImageView;
import android.widget.TextView;
import android.window.OnBackInvokedDispatcher;

import java.util.Arrays;
import java.util.List;

/**
 * standfirst's own page fills the screen. Articles open in a second page on top of it, so the news underneath never moves.
 * The two never share anything: an article can't reach standfirst, and standfirst only asks for things with standfirst:// links.
 */
public final class MainActivity extends Activity {
  private static final String HOME = "https://m4roon3d.github.io/standfirst/";
  private static final List<String> TABS = Arrays.asList("local", "search", "saved");

  private PageView news, page;
  private View root, holder, sheet, reader, fail, progress, video;
  private Band band;
  private WebChromeClient.CustomViewCallback videoDone;
  private TextView name, rating;
  private ImageView badge;
  private ImageButton save;
  private String url = "", title = "", id = "";
  private boolean saved, newsFailed;
  private int hops;
  private GeolocationPermissions.Callback where;
  private String whereFrom;
  private float dp;

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
    setContentView(R.layout.main);
    getWindow().setBackgroundDrawableResource(R.color.yellow);
    WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
    reader = findViewById(R.id.reader);
    fail = findViewById(R.id.fail);
    progress = findViewById(R.id.progress);
    root = findViewById(R.id.root);
    holder = findViewById(R.id.news);
    sheet = findViewById(R.id.page);
    band = findViewById(R.id.band);
    dp = getResources().getDisplayMetrics().density;
    name = findViewById(R.id.name);
    rating = findViewById(R.id.rating);
    badge = findViewById(R.id.badge);
    save = findViewById(R.id.save);
    name.setFontVariationSettings("'wght' 750");
    ((TextView) findViewById(R.id.fail_title)).setFontVariationSettings("'wght' 850");
    ((TextView) findViewById(R.id.again)).setFontVariationSettings("'wght' 700");
    progress.setPivotX(0);
    edges(root);

    findViewById(R.id.back).setOnClickListener(v -> closeReader());
    findViewById(R.id.share).setOnClickListener(v -> share(url, title));
    findViewById(R.id.browser).setOnClickListener(v -> outside(Uri.parse(url)));
    findViewById(R.id.again).setOnClickListener(v -> again());
    save.setOnClickListener(v -> { saved = !saved; bookmark(); tellNews(); });
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);

    startNews();
    if (Alerts.on(this)) Alerts.set(this, Alerts.prefs(this).getString("mode", "off"), Alerts.prefs(this).getString("topics", ""));
    Bundle old = state == null ? null : state.getBundle("news");
    if (old == null || news.restoreState(old) == null) news.loadUrl(HOME + tab(getIntent()));
  }

  /** The system bars keep their own space, and the keyboard pushes the page up. */
  private void edges(View all) {
    all.setOnApplyWindowInsetsListener((v, w) -> {
      if (Build.VERSION.SDK_INT >= 30) {
        Insets i = w.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
        v.setPadding(i.left, i.top, i.right, i.bottom);
        return WindowInsets.CONSUMED;
      }
      return v.onApplyWindowInsets(w);
    });
    if (Build.VERSION.SDK_INT < 30) all.setFitsSystemWindows(true);
  }

  /* ---- the news ---- */

  @SuppressLint("SetJavaScriptEnabled")
  private void startNews() {
    news = new PageView(this);
    news.setBackgroundColor(getColor(R.color.yellow));
    news.setVerticalScrollBarEnabled(false);
    news.getSettings().setUserAgentString(news.getSettings().getUserAgentString() + " standfirst-android/" + BuildConfig.VERSION_CODE);
    news.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if ("standfirst".equals(u.getScheme())) { asked(u); return true; }
        if (u.toString().startsWith(HOME)) return false;
        if (web(u)) read(u.toString(), u.getHost(), "", "", u.toString(), "", false); else outside(u);
        return true;
      }
      @Override public void onPageStarted(WebView v, String u, Bitmap b) { newsFailed = false; }
      /* yellow from the launch screen until there is something to see */
      @Override public void onPageCommitVisible(WebView v, String u) { root.setBackgroundColor(getColor(R.color.page)); v.setBackgroundColor(getColor(R.color.page)); }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) { newsFailed = true; failed(R.string.no_news, R.string.no_news_more); } }
      @Override public void onPageFinished(WebView v, String u) { if (!newsFailed && page == null) fail.setVisibility(View.GONE); }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    });
    /* Local news asks the phone roughly where it is. Only standfirst's own page may ask, and the page keeps the answer to itself:
       it picks the nearest place it has news for, and the position never leaves the phone. */
    news.setWebChromeClient(new WebChromeClient() {
      @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
        Uri o = Uri.parse(origin), h = Uri.parse(HOME);
        if (!"https".equals(o.getScheme()) || !h.getHost().equals(o.getHost())) { cb.invoke(origin, false, false); return; }
        if (checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED) { cb.invoke(origin, true, false); return; }
        if (where != null) where.invoke(whereFrom, false, false);
        where = cb; whereFrom = origin;
        requestPermissions(new String[]{android.Manifest.permission.ACCESS_COARSE_LOCATION}, 2);
      }
      @Override public void onGeolocationPermissionsHidePrompt() { where = null; }
    });
    news.setDownloadListener((u, agent, disposition, type, length) -> outside(Uri.parse(u)));
    ((ViewGroup) holder).addView(news, new FrameLayout.LayoutParams(-1, -1));
  }

  /** What the page asks the app to do. */
  private void asked(Uri u) {
    if ("alerts".equals(u.getHost())) { alerts(text(u, "on"), text(u, "topics")); return; }
    String to = u.getQueryParameter("u");
    if (to == null || !web(Uri.parse(to))) return;
    if ("read".equals(u.getHost())) read(to, text(u, "n"), text(u, "q"), text(u, "r"), text(u, "t"), text(u, "id"), "1".equals(u.getQueryParameter("saved")));
    else if ("share".equals(u.getHost())) share(to, text(u, "t"));
  }
  private static String text(Uri u, String k) { String s = u.getQueryParameter(k); return s == null ? "" : s; }
  private static boolean web(Uri u) { return "https".equals(u.getScheme()) || "http".equals(u.getScheme()); }

  /** Breaking news alerts, which the page turns on and off; Android asks the reader once for permission to show them. */
  private void alerts(String mode, String topics) {
    if (!topics.matches("[a-z0-9,]{0,800}")) return;
    Alerts.set(this, mode, topics);
    if (Alerts.on(this) && Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED)
      requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, 1);
  }

  @Override public void onRequestPermissionsResult(int code, String[] asked, int[] got) {
    super.onRequestPermissionsResult(code, asked, got);
    if (code != 2 || where == null) return;
    where.invoke(whereFrom, got.length > 0 && got[0] == android.content.pm.PackageManager.PERMISSION_GRANTED, false);
    where = null;
  }

  private void tellNews() {
    if (id.matches("[a-z0-9]{3,24}")) news.evaluateJavascript("dispatchEvent(new CustomEvent('standfirst-save',{detail:{id:'" + id + "',on:" + saved + "}}))", null);
  }

  /* ---- an article ---- */

  private void read(String u, String outlet, String q, String rated, String t, String story, boolean isSaved) {
    if (page != null) return;
    url = u; title = t; id = story; saved = isSaved; hops = 0;
    name.setText(outlet);
    rating.setText(rated);
    rating.setVisibility(rated.isEmpty() ? View.GONE : View.VISIBLE);
    int b = "t".equals(q) ? R.drawable.b_t : "o".equals(q) ? R.drawable.b_o : "c".equals(q) ? R.drawable.b_c : "u".equals(q) ? R.drawable.b_u : "x".equals(q) ? R.drawable.b_x : 0;
    badge.setImageResource(b);
    badge.setVisibility(b == 0 ? View.GONE : View.VISIBLE);
    save.setVisibility(story.isEmpty() ? View.GONE : View.VISIBLE);
    bookmark();
    progress.setScaleX(.05f);
    progress.setAlpha(1);

    page = new PageView(this);
    page.getSettings().setBuiltInZoomControls(true);
    page.getSettings().setDisplayZoomControls(false);
    page.pull = new PageView.Pull() {
      @Override public void by(float px) { float m = px <= 0 ? 0 : FAR * 1.5f * (1 - (float) Math.exp(-px / dp / 136)); hold(m, getString(m >= FAR ? R.string.let_go : R.string.pull)); }
      @Override public void end(boolean letGo) {
        if (!letGo || sheet.getTranslationY() < FAR * dp) { settle(0); return; }
        band.busy(true);
        hold(sheet.getTranslationY() / dp, getString(R.string.loading));
        settle(REST);
        page.reload();
      }
    };
    page.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri to = r.getUrl();
        if (web(to)) { if (r.isForMainFrame() && r.hasGesture() && !r.isRedirect()) hops++; return false; }
        if (r.hasGesture() && Arrays.asList("mailto", "tel", "sms", "market").contains(to.getScheme())) outside(to);
        return true;
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (v == page && r.isForMainFrame()) failed(R.string.no_article, R.string.no_article_more); }
      @Override public void onPageFinished(WebView v, String u) { if (v == page) done(); }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { if (v == page) closeReader(); return true; }
    });
    page.setWebChromeClient(new WebChromeClient() {
      @Override public void onProgressChanged(WebView v, int p) { if (v != page) return; progress.animate().scaleX(Math.max(.05f, p / 100f)).setDuration(180); if (p >= 100) done(); }
      @Override public void onShowCustomView(View v, CustomViewCallback c) { showVideo(v, c); }
      @Override public void onHideCustomView() { hideVideo(); }
    });
    /* a PDF or another file goes to whatever the phone opens it with */
    page.setDownloadListener((f, agent, disposition, type, length) -> { outside(Uri.parse(f)); if (hops == 0) closeReader(); });
    settle(0);
    ((ViewGroup) sheet).addView(page, new FrameLayout.LayoutParams(-1, -1));
    page.loadUrl(u);
    /* what is behind the article can't be seen, so a screen reader shouldn't find it either */
    holder.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS);

    reader.setVisibility(View.VISIBLE);
    reader.setTranslationX(getWindow().getDecorView().getWidth());
    reader.animate().translationX(0).setDuration(230).setInterpolator(new android.view.animation.DecelerateInterpolator(1.8f)).withEndAction(null);
    findViewById(R.id.back).requestFocus();
  }

  /* pulling an article down loads it again */
  private static final float FAR = 84, REST = 66;
  private void hold(float m, String say) { sheet.animate().cancel(); sheet.setTranslationY(m * dp); band.show(m * dp, Math.min(1, m / FAR), say); }
  private void settle(float m) {
    String say = m == 0 ? "" : getString(R.string.loading);
    sheet.animate().translationY(m * dp).setDuration(240).setUpdateListener(a -> { float t = sheet.getTranslationY(); band.show(t, Math.min(1, t / dp / FAR), say); }).withEndAction(() -> { if (m == 0) { band.busy(false); band.show(0, 0, ""); } });
  }

  private void done() {
    if (band.isBusy()) settle(0);
    progress.animate().scaleX(1).setDuration(120).withEndAction(() -> progress.animate().alpha(0).setDuration(200));
  }

  private void bookmark() {
    save.setImageResource(saved ? R.drawable.i_saved : R.drawable.i_save);
    save.setContentDescription(getString(saved ? R.string.unsave : R.string.save));
  }

  private void closeReader() {
    if (page == null) return;
    hideVideo();
    WebView old = page;
    page = null;
    fail.setVisibility(newsFailed ? View.VISIBLE : View.GONE);
    holder.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_AUTO);
    band.busy(false);
    old.stopLoading();
    old.onPause();
    reader.animate().translationX(reader.getWidth()).setDuration(190).setInterpolator(new android.view.animation.AccelerateInterpolator(1.4f)).withEndAction(() -> {
      ((ViewGroup) sheet).removeView(old);
      old.destroy();
      if (page == null) reader.setVisibility(View.GONE);
    });
  }

  private void showVideo(View v, WebChromeClient.CustomViewCallback c) {
    if (video != null) { c.onCustomViewHidden(); return; }
    video = v; videoDone = c;
    v.setBackgroundColor(Color.BLACK);
    ((FrameLayout) getWindow().getDecorView()).addView(v, new FrameLayout.LayoutParams(-1, -1));
    bars(false);
  }
  private void hideVideo() {
    if (video == null) return;
    ((FrameLayout) getWindow().getDecorView()).removeView(video);
    video = null;
    videoDone.onCustomViewHidden();
    bars(true);
  }
  @SuppressWarnings("deprecation")
  private void bars(boolean on) {
    if (Build.VERSION.SDK_INT >= 30) {
      WindowInsetsController c = getWindow().getInsetsController();
      if (c == null) return;
      c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
      if (on) c.show(WindowInsets.Type.systemBars()); else c.hide(WindowInsets.Type.systemBars());
    } else {
      boolean day = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) != Configuration.UI_MODE_NIGHT_YES;
      getWindow().getDecorView().setSystemUiVisibility(on ? (day ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR : 0) : View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }
  }

  /* ---- when something doesn't load ---- */

  private void failed(int what, int more) {
    ((TextView) findViewById(R.id.fail_title)).setText(what);
    ((TextView) findViewById(R.id.fail_more)).setText(more);
    /* over an article, the bar with the way back stays in reach */
    ((FrameLayout.LayoutParams) fail.getLayoutParams()).topMargin = page == null ? 0 : (int) (57 * dp);
    fail.requestLayout();
    fail.setVisibility(View.VISIBLE);
    if (page != null) settle(0);
  }
  private void again() {
    fail.setVisibility(View.GONE);
    if (page != null) { progress.setScaleX(.05f); progress.setAlpha(1); page.reload(); } else news.loadUrl(HOME);
  }

  /* ---- other apps ---- */

  private void share(String u, String t) {
    startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_SUBJECT, t).putExtra(Intent.EXTRA_TEXT, t.isEmpty() || t.equals(u) ? u : t + "\n" + u), null));
  }
  private void outside(Uri u) {
    try { startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (ActivityNotFoundException | SecurityException ignored) { }
  }

  /* ---- back, shortcuts and coming back later ---- */

  private void back() {
    if (video != null) hideVideo();
    else if (page != null) { if (hops > 0 && page.canGoBack()) { hops--; page.goBack(); } else closeReader(); }
    else if (news.canGoBack()) news.goBack();
    else moveTaskToBack(true);
  }
  /* only up to Android 12: newer ones use the callback registered in onCreate */
  @SuppressLint("GestureBackNavigation")
  @SuppressWarnings("deprecation")
  @Override public void onBackPressed() { back(); }

  private static String tab(Intent i) {
    Uri d = i == null ? null : i.getData();
    String t = d == null ? null : d.getLastPathSegment();
    /* an alert opens its story */
    if (d != null && d.getPathSegments().size() == 2 && "story".equals(d.getPathSegments().get(0)) && t.matches("[a-z0-9]{3,24}")) return "#" + t;
    return t != null && TABS.contains(t) ? "#" + t : "";
  }
  @Override protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    String t = tab(i);
    if (t.isEmpty()) return;
    closeReader();
    news.evaluateJavascript("location.hash='" + t + "'", null);
  }
  @Override protected void onSaveInstanceState(Bundle out) {
    super.onSaveInstanceState(out);
    Bundle b = new Bundle();
    news.saveState(b);
    out.putBundle("news", b);
  }
  @Override protected void onResume() { super.onResume(); news.onResume(); if (page != null) page.onResume(); }
  @Override protected void onPause() { news.onPause(); if (page != null) page.onPause(); CookieManager.getInstance().flush(); super.onPause(); }
  @Override protected void onDestroy() { if (page != null) page.destroy(); news.destroy(); super.onDestroy(); }
}
