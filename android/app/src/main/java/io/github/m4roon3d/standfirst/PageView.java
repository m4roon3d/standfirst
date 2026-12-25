package io.github.m4roon3d.standfirst;

import android.annotation.SuppressLint;
import android.content.Context;
import android.view.MotionEvent;
import android.webkit.WebSettings;
import android.webkit.WebView;

/**
 * A web page that can be pulled down. The pull only starts once the page itself has been dragged past its own top,
 * so dragging inside a scrolling part of an article, or on a map, is left alone.
 */
@SuppressLint("ViewConstructor")
final class PageView extends WebView {
  interface Pull { void by(float px); void end(boolean letGo); }
  Pull pull;
  private boolean past, pulling;
  private float from;

  PageView(Context c) {
    super(c);
    WebSettings s = getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setUseWideViewPort(true);
    s.setLoadWithOverviewMode(true);
    setOverScrollMode(OVER_SCROLL_NEVER);
  }

  @Override protected void onOverScrolled(int x, int y, boolean cx, boolean cy) {
    super.onOverScrolled(x, y, cx, cy);
    if (cy && getScrollY() <= 0) past = true;
  }

  @SuppressLint("ClickableViewAccessibility")
  @Override public boolean onTouchEvent(MotionEvent e) {
    if (pull == null) return super.onTouchEvent(e);
    int a = e.getActionMasked();
    if (a == MotionEvent.ACTION_DOWN) { past = pulling = false; from = e.getRawY(); }
    if (pulling) {
      if (a == MotionEvent.ACTION_MOVE) pull.by(e.getRawY() - from);
      else if (a == MotionEvent.ACTION_UP || a == MotionEvent.ACTION_CANCEL) { pulling = false; pull.end(a == MotionEvent.ACTION_UP); }
      return true;
    }
    if (a == MotionEvent.ACTION_MOVE && e.getPointerCount() == 1) {
      if (!past) from = e.getRawY();
      else if (e.getRawY() > from) {
        pulling = true;
        MotionEvent off = MotionEvent.obtain(e);
        off.setAction(MotionEvent.ACTION_CANCEL);
        super.onTouchEvent(off);
        off.recycle();
        return true;
      }
    }
    return super.onTouchEvent(e);
  }
}
