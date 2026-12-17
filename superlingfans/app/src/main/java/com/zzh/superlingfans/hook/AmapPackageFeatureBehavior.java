package com.zzh.superlingfans.hook;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.text.TextUtils;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.text.Collator;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;

/**
 * 小菱高德导航的可选高德包名（官方/魔改版）与导航方式，通过系统属性传给 Frida 脚本。
 *
 * <p>设置值兼容两种形态：{@code <pkg>}（等价 direct）与 {@code <pkg>|list}；模式由 agent 侧消费
 * （{@code debug.lf.voice_navi_mode = direct|list}），App 只负责下发，不决定实际唤起方式。
 */
public final class AmapPackageFeatureBehavior implements HookFeatureBehavior {
    static final String ENABLED_PROP = "debug.lf.voice_navi_bingo_enabled";
    static final String PACKAGE_PROP = "debug.lf.voice_navi_bingo_amap_package";
    static final String MODE_PROP = "debug.lf.voice_navi_mode";
    static final String MODE_DIRECT = "direct";
    static final String MODE_LIST = "list";
    static final String AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
    private static final String PACKAGE_PATTERN = "[A-Za-z0-9_]+(?:\\.[A-Za-z0-9_]+)+";

    @Nullable private final PackageManager packageManager;

    public AmapPackageFeatureBehavior(@NonNull Context context) {
        this(context.getApplicationContext().getPackageManager());
    }

    AmapPackageFeatureBehavior(@Nullable PackageManager packageManager) {
        this.packageManager = packageManager;
    }

    @Override public boolean accepts(@Nullable String value) {
        if ("off".equals(value)) return true;
        String packageName = packagePart(value);
        String mode = modePart(value);
        return isSelectablePackage(packageName)
                && (mode.isEmpty() || MODE_DIRECT.equals(mode) || MODE_LIST.equals(mode));
    }

    @Override public boolean desiredEnabled(@NonNull String value) {
        return !"off".equals(value);
    }

    @NonNull @Override public RuntimeSupport checkRuntimeSupport(
            @NonNull HookRuntimeTransport transport) {
        if (!transport.connect()) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        String sdk = firstLine(transport.shell("getprop ro.build.version.sdk"));
        if (sdk.startsWith("ADB_")) return RuntimeSupport.CONNECTION_UNAVAILABLE;
        return "28".equals(sdk) ? RuntimeSupport.SUPPORTED : RuntimeSupport.UNSUPPORTED;
    }

    @NonNull @Override public PreparedHookRequest prepare(
            @NonNull String value, @NonNull HookRuntimeTransport transport) {
        String normalized = normalize(value);
        String packageName = packagePart(normalized);
        String mode = modePart(normalized);
        if (!isSelectablePackage(packageName)) {
            throw new IllegalArgumentException("请选择当前可启动的高德应用");
        }
        // 两条属性分开发：老 agent 只认包名，新 agent 再读模式，互不阻塞。
        String packageOutput = transport.shell(
                "setprop " + PACKAGE_PROP + " '" + packageName + "'");
        if (packageOutput.startsWith("ADB_")) throw new IllegalStateException("ADB_NOT_CONNECTED");
        String modeOutput = transport.shell(
                "setprop " + MODE_PROP + " '" + (mode.isEmpty() ? MODE_DIRECT : mode) + "'");
        if (modeOutput.startsWith("ADB_")) throw new IllegalStateException("ADB_NOT_CONNECTED");
        return new PreparedHookRequest(Collections.emptyMap(), normalized);
    }

    @NonNull @Override public HookFeatureReadback readActual(
            @NonNull HookRuntimeTransport transport) {
        return readActual(transport::shell);
    }

    @NonNull HookFeatureReadback readActual(@NonNull Function<String, String> shell) {
        String enabled = firstLine(shell.apply("getprop " + ENABLED_PROP));
        if (enabled.startsWith("ADB_")) {
            return HookFeatureReadback.unknown("无法读取高德导航开关状态");
        }
        if (!"1".equals(enabled)) {
            return new HookFeatureReadback("off", "关闭", true, Collections.emptyMap());
        }
        String value = firstLine(shell.apply("getprop " + PACKAGE_PROP));
        if (value.startsWith("ADB_")) {
            return HookFeatureReadback.unknown("无法读取已选高德应用");
        }
        if (value.isEmpty() || "off".equals(value)) {
            return new HookFeatureReadback("off", "关闭", true, Collections.emptyMap());
        }
        if (!isSelectablePackage(value)) {
            return HookFeatureReadback.unknown("无法读取已选高德应用");
        }
        // 模式属性缺失或非法（老配置/老 agent 写的）一律按直接导航算，不把状态做成未知。
        String mode = firstLine(shell.apply("getprop " + MODE_PROP));
        if (mode.startsWith("ADB_") || !MODE_LIST.equals(mode)) mode = MODE_DIRECT;
        String combined = MODE_LIST.equals(mode) ? value + "|" + MODE_LIST : value;
        return new HookFeatureReadback(combined, applicationLabel(value) + " · " + modeLabel(mode),
                true, Collections.emptyMap());
    }

    @Override public boolean actualMatches(@NonNull String value,
                                           @NonNull HookFeatureReadback actual) {
        return actual.valid && normalize(value).equals(normalize(actual.value));
    }

    @Override public boolean restoreAvailable() { return false; }
    @Override public void commitSuccess(@NonNull String value) { }

    @Nullable @Override public List<HookCatalog.Option> resolveOptions(
            @NonNull List<HookCatalog.Option> declaredOptions,
            @NonNull HookRuntimeTransport transport) {
        Map<String, HookCatalog.Option> unique = new LinkedHashMap<>();
        unique.put("off", new HookCatalog.Option("off", "关闭（使用原车地图）", "选项"));
        Intent receiver = new Intent(AMAP_ACTION);
        for (ResolveInfo resolveInfo : packageManager.queryBroadcastReceivers(receiver, 0)) {
            if (resolveInfo.activityInfo == null
                    || resolveInfo.activityInfo.applicationInfo == null) continue;
            ApplicationInfo info = resolveInfo.activityInfo.applicationInfo;
            String packageName = info.packageName;
            if (!isSelectablePackage(packageName)) continue;
            String label = applicationLabel(packageName);
            if (!isAmapLike(packageName, label)) continue;
            unique.put(packageName, new HookCatalog.Option(packageName,
                    label + "（" + packageName + "）", "高德应用"));
        }
        List<HookCatalog.Option> options = new ArrayList<>(unique.values());
        List<HookCatalog.Option> apps = new ArrayList<>(options);
        apps.remove(0);
        Collator collator = Collator.getInstance(Locale.CHINA);
        apps.sort((left, right) -> collator.compare(left.label, right.label));
        List<HookCatalog.Option> result = new ArrayList<>();
        result.add(options.get(0));
        result.addAll(apps);
        return Collections.unmodifiableList(result);
    }

    /** 规范化：`off` | `pkg` | `pkg|list`；`pkg|direct` 收敛成 `pkg`，与老配置等价。 */
    @NonNull @Override public String normalize(@NonNull String value) {
        if (value.isEmpty() || "off".equals(value)) return "off";
        String packageName = packagePart(value);
        if (packageName.isEmpty()) return "off";
        return MODE_LIST.equals(modePart(value)) ? packageName + "|" + MODE_LIST : packageName;
    }

    /** 包名部分；包名里不会出现 `|`，直接按第一个分隔符切。 */
    @NonNull static String packagePart(@Nullable String value) {
        if (value == null) return "";
        int separator = value.indexOf('|');
        return (separator < 0 ? value : value.substring(0, separator)).trim();
    }

    /** 模式部分；没有分隔符时返回空串（按 direct 处理）。 */
    @NonNull static String modePart(@Nullable String value) {
        if (value == null) return "";
        int separator = value.indexOf('|');
        return separator < 0 ? "" : value.substring(separator + 1).trim();
    }

    @NonNull private static String modeLabel(@NonNull String mode) {
        return MODE_LIST.equals(mode) ? "先出候选列表" : "直接导航";
    }

    private boolean isSelectablePackage(@Nullable String packageName) {
        if (packageManager == null || packageName == null || packageName.isEmpty()
                || !packageName.matches(PACKAGE_PATTERN)) {
            return false;
        }
        try {
            packageManager.getApplicationInfo(packageName, 0);
            return packageManager.getLaunchIntentForPackage(packageName) != null;
        } catch (PackageManager.NameNotFoundException ignored) {
            return false;
        }
    }

    private static boolean isAmapLike(@NonNull String packageName, @NonNull String label) {
        String lowerPackage = packageName.toLowerCase(Locale.ROOT);
        String lowerLabel = label.toLowerCase(Locale.ROOT);
        return lowerPackage.startsWith("com.autonavi")
                || lowerPackage.contains("amap")
                || lowerLabel.contains("高德")
                || lowerLabel.contains("amap");
    }

    @NonNull private String applicationLabel(@NonNull String packageName) {
        try {
            ApplicationInfo info = packageManager.getApplicationInfo(packageName, 0);
            CharSequence label = info.loadLabel(packageManager);
            return TextUtils.isEmpty(label) ? packageName : label.toString().trim();
        } catch (PackageManager.NameNotFoundException ignored) {
            return packageName;
        }
    }

    @NonNull private static String firstLine(@NonNull String value) {
        int newline = value.indexOf('\n');
        return (newline < 0 ? value : value.substring(0, newline)).trim();
    }
}
