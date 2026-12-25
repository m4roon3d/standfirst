package io.github.m4roon3d.standfirst;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.util.AttributeSet;
import android.view.View;

/** The yellow band behind an article that is being pulled down. It prints the mark line by line, the same way the page does. */
public final class Band extends View {
  private static final float[][] BARS = {{0, 11}, {16, 20.5f}, {23.5f, 28}};
  private final Paint ink = new Paint(Paint.ANTI_ALIAS_FLAG), words = new Paint(Paint.ANTI_ALIAS_FLAG);
  private final float dp = getResources().getDisplayMetrics().density;
  private String text = "";
  private float height, printed;
  private ValueAnimator busy;

  public Band(Context c, AttributeSet a) {
    super(c, a);
    words.setTextSize(16 * getResources().getDisplayMetrics().scaledDensity);
    words.setTypeface(getResources().getFont(R.font.schibsted));
    words.setFontVariationSettings("'wght' 700");
  }

  void show(float px, float part, String say) { height = px; if (busy == null) printed = part * 3; text = say; invalidate(); }

  void busy(boolean on) {
    if (on == (busy != null)) return;
    if (on) {
      busy = ValueAnimator.ofFloat(0, 4.2f).setDuration(1200);
      busy.setRepeatCount(ValueAnimator.INFINITE);
      busy.addUpdateListener(v -> { printed = (float) v.getAnimatedValue(); invalidate(); });
      busy.start();
    } else { busy.cancel(); busy = null; }
  }

  boolean isBusy() { return busy != null; }

  @Override protected void onDetachedFromWindow() { busy(false); super.onDetachedFromWindow(); }

  @Override protected void onDraw(Canvas c) {
    if (height <= 0) return;
    c.save();
    c.clipRect(0, 0, getWidth(), height);
    c.drawColor(getContext().getColor(R.color.yellow));
    float w = 32 * dp, gap = 13 * dp, x = (getWidth() - w - gap - words.measureText(text)) / 2, y = height / 2 - 14 * dp;
    for (int i = 0; i < 3; i++) {
      ink.setColor(i == 0 ? 0xFF000000 : getContext().getColor(R.color.red));
      c.drawRect(x, y + BARS[i][0] * dp, x + w * Math.max(0, Math.min(1, printed - i)), y + BARS[i][1] * dp, ink);
    }
    c.drawText(text, x + w + gap, height / 2 - (words.ascent() + words.descent()) / 2, words);
    c.restore();
  }
}
