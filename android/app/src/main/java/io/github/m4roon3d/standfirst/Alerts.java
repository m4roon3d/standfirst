package io.github.m4roon3d.standfirst;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

/**
 * Breaking news alerts. About every fifteen minutes, as often as Android allows, this reads standfirst's own data/breaking.json
 * and shows what is new in the topics the reader asked for. Nothing is sent anywhere: the app only reads the same file the site does.
 */
public final class Alerts extends JobService {
  private static final int JOB = 1;
  private static final String CHANNEL = "breaking", FILE = "https://m4roon3d.github.io/standfirst/data/breaking.json";

  static SharedPreferences prefs(Context c) { return c.getSharedPreferences("alerts", MODE_PRIVATE); }

  /** What the page asked for: "off", "mine" (the topics given) or "all". */
  static void set(Context c, String mode, String topics) {
    boolean on = "mine".equals(mode) || "all".equals(mode);
    prefs(c).edit().putString("mode", on ? mode : "off").putString("topics", topics == null ? "" : topics)
        .putLong("seen", Math.max(prefs(c).getLong("seen", 0), System.currentTimeMillis() - 60 * 60_000L)).apply();
    JobScheduler js = c.getSystemService(JobScheduler.class);
    if (!on) { js.cancel(JOB); return; }
    channel(c);
    js.schedule(new JobInfo.Builder(JOB, new ComponentName(c, Alerts.class))
        .setPeriodic(15 * 60_000L).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).build());
  }
  static boolean on(Context c) { return !"off".equals(prefs(c).getString("mode", "off")); }

  private static void channel(Context c) {
    NotificationChannel ch = new NotificationChannel(CHANNEL, c.getString(R.string.alerts), NotificationManager.IMPORTANCE_HIGH);
    ch.setDescription(c.getString(R.string.alerts_more));
    c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
  }

  @Override public boolean onStartJob(JobParameters p) {
    new Thread(() -> { try { look(this); } catch (Exception ignored) { } jobFinished(p, false); }).start();
    return true;
  }
  @Override public boolean onStopJob(JobParameters p) { return true; }

  static void look(Context c) throws Exception {
    SharedPreferences s = prefs(c);
    String mode = s.getString("mode", "off");
    if ("off".equals(mode)) return;
    Set<String> want = new HashSet<>(Arrays.asList(s.getString("topics", "").split(",")));
    long seen = s.getLong("seen", 0), newest = seen, now = System.currentTimeMillis();
    JSONArray items = new JSONObject(read(FILE)).optJSONArray("items");
    if (items == null) return;
    NotificationManager nm = c.getSystemService(NotificationManager.class);
    int shown = 0;
    for (int i = 0; i < items.length() && shown < 3; i++) {
      JSONObject b = items.getJSONObject(i);
      long at = b.optLong("at");
      String id = b.optString("id");
      if (at <= seen || now - at > 6 * 3_600_000L || !id.matches("[a-z0-9]{3,24}")) continue;
      newest = Math.max(newest, at);
      if (!"all".equals(mode) && !wanted(b, want)) continue;
      Intent open = new Intent(Intent.ACTION_VIEW, Uri.parse("standfirst://open/story/" + id), c, MainActivity.class);
      PendingIntent tap = PendingIntent.getActivity(c, id.hashCode(), open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
      int n = b.optInt("n"), q = b.optInt("q");
      Notification note = new Notification.Builder(c, CHANNEL)
          .setSmallIcon(R.drawable.notify).setColor(c.getColor(R.color.yellow))
          .setContentTitle(b.optString("h")).setContentText(c.getString(R.string.alert_line, n, q))
          .setStyle(new Notification.BigTextStyle().bigText(b.optString("h")))
          .setWhen(at).setShowWhen(true).setAutoCancel(true).setContentIntent(tap).build();
      nm.notify(id, 1, note);
      shown++;
    }
    s.edit().putLong("seen", newest).apply();
  }
  private static boolean wanted(JSONObject b, Set<String> want) {
    if (want.contains(b.optString("t"))) return true;
    JSONArray also = b.optJSONArray("also");
    for (int i = 0; also != null && i < also.length(); i++) if (want.contains(also.optString(i))) return true;
    return false;
  }
  private static String read(String u) throws Exception {
    HttpURLConnection h = (HttpURLConnection) new URL(u).openConnection();
    h.setConnectTimeout(15_000); h.setReadTimeout(15_000); h.setUseCaches(false);
    h.setRequestProperty("user-agent", "standfirst-android/" + BuildConfig.VERSION_CODE);
    try (InputStream in = h.getInputStream()) {
      ByteArrayOutputStream out = new ByteArrayOutputStream();
      byte[] buf = new byte[16384];
      for (int r; (r = in.read(buf)) > 0 && out.size() < 2_000_000; ) out.write(buf, 0, r);
      return out.toString("UTF-8");
    } finally { h.disconnect(); }
  }
}
