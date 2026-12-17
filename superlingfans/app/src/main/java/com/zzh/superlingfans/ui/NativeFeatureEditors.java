package com.zzh.superlingfans.ui;

import android.content.res.ColorStateList;
import android.graphics.Color;
import android.os.SystemClock;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.ArrayAdapter;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.SeekBar;
import android.widget.Spinner;
import android.widget.Switch;
import android.widget.TextView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.function.Supplier;

import static com.zzh.superlingfans.ui.NativeUiHostController.*;

/** 按目录 controlType 装配原生编辑器；保存格式与既有业务契约一致。 */
final class NativeFeatureEditors {
    private final NativeUiHostController host;
    /** 准备态最长守 8 秒：再久说明车机没确认，不能让按钮一直灰着骗人。 */
    private static final long CAPTURE_PREPARE_TIMEOUT_MS = 8000L;
    private boolean captureRequested;
    private long captureSession;
    NativeFeatureEditors(NativeUiHostController host) { this.host = host; }
    private NativeViews ui() { return host.ui; }

    void open(JSONObject feature) {
        LinearLayout body = host.dialog(feature.optString("title") + " · 配置");
        if (!feature.optBoolean("optionsResolved", true)) {
            host.section(body, "正在读取可选项目", "准备完成后会自动显示，不会修改现有配置。");
            host.command("feature.configuration.prepare", obj("featureId", feature.optString("id")), result -> {
                if (!result.optBoolean("ok")) {
                    host.failure(result);
                    if (host.dialog != null && body.isAttachedToWindow()) {
                        host.dialogRefresh = null; body.removeAllViews();
                        host.section(body, "读取未能提交", result.optString("message", "请检查车机连接后重试"));
                        body.addView(ui().button("重新读取", true, () -> open(feature)));
                    }
                }
            });
            host.dialogRefresh = () -> {
                JSONObject current = host.find(feature.optString("id"));
                if (current == null) return;
                if (current.optBoolean("optionsResolved")) {
                    host.dialogRefresh = null; body.removeAllViews(); render(body, current);
                } else if (current.optString("optionsResolveState").equals("failed")) {
                    host.dialogRefresh = null; body.removeAllViews();
                    host.section(body, "读取失败", current.optString("optionsResolveMessage", "请检查车机连接后重试"));
                    body.addView(ui().button("重新读取", true, () -> open(current)));
                }
            };
        } else render(body, feature);
    }

    private void render(LinearLayout body, JSONObject feature) {
        String type = feature.optString("controlType");
        if ("location_compare_panel".equals(type)) {
            // 只读面板：一张卡 + 一张图，没有「保存并应用」
            LocationComparePanel.render(ui(), body.getContext(), body, feature);
            return;
        }
        Supplier<String> value;
        switch (type) {
            case "topbar_config_dialog": value = topbar(body, feature); break;
            case "gesture_config_dialog": value = gestures(body, feature); break;
            case "ordered_items_dialog": value = ordered(body, feature); break;
            case "navi_options_dialog": value = naviOptions(body, feature); break;
            case "toggle_options_dialog": {
                Switch debug = toggle(body, "调试信息 · 原厂地图红绿灯数据", parse(selected(feature)).optBoolean("debugOverlay"));
                value = () -> obj("debugOverlay", debug.isChecked()).toString(); break;
            }
            default: value = choices(body, feature, type.equals("app_select_dialog"));
        }
        NativeViews.ActionButton save = ui().button("保存并应用", true, () -> {
            String next = value.get();
            if (next == null) { host.toast("请检查选择内容后再保存"); return; }
            host.closeDialog(); host.saveValue(feature, next);
        });
        // 保存是弹窗唯一主操作：固定在底部，正文再长也不用滑到底才能落盘。
        LinearLayout footer = host.dialogFooter();
        if (footer != null) footer.addView(save, new LinearLayout.LayoutParams(-1, -2));
        else { ui().space(body, 24); body.addView(save); }
    }

    static String selected(JSONObject feature) {
        String value = feature.optString("selectedValue");
        if (value.isEmpty() || value.equals("off")) value = feature.optString("initialValue", feature.optString("defaultValue"));
        return value;
    }

    private Supplier<String> choices(LinearLayout body, JSONObject feature, boolean single) {
        List<JSONObject> options = options(feature);
        List<CheckBox> checks = new ArrayList<>();
        List<String> selected = Arrays.asList(selected(feature).split(","));
        EditText search = input(body, "搜索应用或项目", "", false);
        for (JSONObject option : options) {
            CheckBox check = check(body, option.optString("label"), selected.contains(option.optString("value")));
            checks.add(check);
            check.setOnCheckedChangeListener((button, checked) -> {
                if (single && checked) for (CheckBox other : checks) if (other != check) other.setChecked(false);
            });
        }
        search.addTextChangedListener(watcher(() -> {
            String query = search.getText().toString().trim().toLowerCase(java.util.Locale.ROOT);
            for (CheckBox check : checks) check.setVisibility(check.getText().toString().toLowerCase(java.util.Locale.ROOT).contains(query) ? View.VISIBLE : View.GONE);
        }));
        return () -> {
            List<String> values = new ArrayList<>();
            for (int i = 0; i < checks.size(); i++) if (checks.get(i).isChecked()) values.add(options.get(i).optString("value"));
            if (single) return values.size() == 1 ? values.get(0) : null;
            return values.isEmpty() ? "none" : String.join(",", values);
        };
    }

    private Supplier<String> topbar(LinearLayout body, JSONObject feature) {
        JSONObject current = parse(selected(feature));
        if (current.optInt("schemaVersion") != 2) current = obj("schemaVersion", 2, "residentMetrics",
                new JSONArray(Arrays.asList("metric_power", "metric_energy", "metric_voltage")), "popupAutoCloseSeconds", 5,
                "showDateWeekday", true, "hiddenElements", new JSONArray());
        List<CheckBox> metrics = new ArrayList<>(), hidden = new ArrayList<>();
        List<String> metricIds = new ArrayList<>(), hiddenIds = new ArrayList<>();
        host.section(body, "常驻数据", "请选择 1 至 3 项。");
        boolean f510c = feature.optString("behaviorKey").equals("topbar_config_f510c");
        for (JSONObject option : options(feature)) if (option.optString("group").equals("常驻数据")) {
            metricIds.add(option.optString("value"));
            CheckBox check = check(body, option.optString("label"), contains(current.optJSONArray("residentMetrics"), option.optString("value")));
            metrics.add(check);
        }
        Runnable updateLimit = () -> {
            int count = 0; for (CheckBox c : metrics) if (c.isChecked()) count++;
            for (CheckBox c : metrics) c.setEnabled(c.isChecked() || count < 3);
        };
        for (CheckBox check : metrics) check.setOnCheckedChangeListener((b, v) -> updateLimit.run()); updateLimit.run();
        // 秒数用拉条：下拉单独一行看起来和普通文字没区别，看不出可以点。
        // 线上插件目前只认 3/5/10，先按现有三档吸附，避免选出插件解析不了的值。
        final int[] timeOptions = {3, 5, 10};
        int autoCloseSeconds = current.optInt("popupAutoCloseSeconds", 5);
        int timeIndex = 1;
        for (int i = 0; i < timeOptions.length; i++) if (timeOptions[i] == autoCloseSeconds) timeIndex = i;
        ui().space(body, 20);
        LinearLayout timeHead = ui().row();
        timeHead.addView(ui().label("详情自动关闭", 22, ui().text, true), weight());
        TextView timeValue = ui().label(timeOptions[timeIndex] + " 秒", 22, ui().accent, true);
        timeHead.addView(timeValue);
        body.addView(timeHead);
        ui().space(body, 6);
        SeekBar timeBar = new SeekBar(body.getContext());
        timeBar.setMax(timeOptions.length - 1);
        timeBar.setProgress(timeIndex);
        timeBar.setContentDescription("详情自动关闭秒数");
        timeBar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar bar, int progress, boolean fromUser) {
                timeValue.setText(timeOptions[Math.max(0, Math.min(progress, timeOptions.length - 1))] + " 秒");
            }
            @Override public void onStartTrackingTouch(SeekBar bar) {}
            @Override public void onStopTrackingTouch(SeekBar bar) {}
        });
        body.addView(timeBar, new LinearLayout.LayoutParams(-1, ui().px(76)));
        LinearLayout timeScale = ui().row();
        timeScale.addView(ui().label("3 秒", 16, ui().muted, false), weight());
        timeScale.addView(ui().label("5 秒", 16, ui().muted, false), weight());
        TextView timeScaleEnd = ui().label("10 秒", 16, ui().muted, false);
        timeScale.addView(timeScaleEnd);
        body.addView(timeScale);
        Switch date = toggle(body, "日期星期", current.optBoolean("showDateWeekday", true));
        date.setVisibility(f510c ? View.GONE : View.VISIBLE);
        if (!f510c) for (JSONObject option : options(feature)) {
            String id = option.optString("value");
            if (!option.optString("group").equals("常驻数据") && !id.equals("metric_date_weekday")) {
                hiddenIds.add(id); hidden.add(check(body, option.optString("label"), contains(current.optJSONArray("hiddenElements"), id)));
            }
        }
        return () -> {
            JSONArray metricValues = new JSONArray(), hiddenValues = new JSONArray();
            for (int i = 0; i < metrics.size(); i++) if (metrics.get(i).isChecked()) metricValues.put(metricIds.get(i));
            if (metricValues.length() < 1 || metricValues.length() > 3) return null;
            for (int i = 0; i < hidden.size(); i++) if (hidden.get(i).isChecked()) hiddenValues.put(hiddenIds.get(i));
            if (f510c) hiddenValues = new JSONArray(Arrays.asList("hide_user_center", "hide_message"));
            return obj("schemaVersion", 2, "residentMetrics", metricValues, "popupAutoCloseSeconds",
                    timeOptions[timeBar.getProgress()], "showDateWeekday", f510c || date.isChecked(), "hiddenElements", hiddenValues).toString();
        };
    }

    /**
     * 导航地图 + 导航方式。值格式：`off` | `<pkg>`（直接导航）| `<pkg>|list`（先出候选列表）。
     * 模式只下发给 agent，App 不做任何实际唤起；选「关闭」时模式不参与保存。
     */
    private Supplier<String> naviOptions(LinearLayout body, JSONObject feature) {
        List<JSONObject> options = options(feature);
        String stored = selected(feature);
        // feature 处于关闭态时 selectedValue 是 "false"，要当成 off 处理，
        // 否则「关闭」会被无条件选中（曾经导致每次打开都只剩关闭）。
        if (stored == null || stored.isEmpty() || "false".equals(stored)) stored = "off";
        String storedPackage = naviPackage(stored);
        boolean storedList = naviListMode(stored);
        final boolean storedOff = "off".equals(stored) || storedPackage.isEmpty();
        String offValue = options.isEmpty() ? "off" : options.get(0).optString("value", "off");

        host.section(body, "导航地图", "只用第三方地图起导航，原车地图全程不会被唤醒；选「关闭」则恢复原车行为。");
        List<CheckBox> checks = new ArrayList<>();
        List<String> values = new ArrayList<>();
        Runnable[] syncMode = new Runnable[1];
        for (JSONObject option : options) {
            String optionValue = option.optString("value");
            values.add(optionValue);
            // 注意运算符优先级：这里必须显式括起来，否则「关闭」项永远为 true。
            boolean checked = storedOff
                    ? optionValue.equals(offValue)
                    : optionValue.equals(storedPackage);
            CheckBox check = check(body, option.optString("label"), checked);
            checks.add(check);
            check.setOnCheckedChangeListener((button, isChecked) -> {
                if (isChecked) for (CheckBox other : checks) if (other != check) other.setChecked(false);
                if (syncMode[0] != null) syncMode[0].run();
            });
        }

        ui().space(body, 18);
        host.section(body, "导航方式", "目的地明确选直接导航；想先看距离/多结果选先出候选列表。");
        CheckBox direct = check(body, "直接导航", !storedList);
        body.addView(ui().label("拿到目的地后直接在高德开始算路", 18, ui().muted, false));
        ui().space(body, 8);
        CheckBox list = check(body, "先出候选列表", storedList);
        body.addView(ui().label(
                "先在高德弹出搜索结果，手动点一条再开始导航（全程不打开原车地图）", 18, ui().muted, false));
        direct.setOnCheckedChangeListener((button, isChecked) -> {
            if (isChecked) list.setChecked(false);
        });
        list.setOnCheckedChangeListener((button, isChecked) -> {
            if (isChecked) direct.setChecked(false);
        });
        syncMode[0] = () -> {
            String current = naviSelected(checks, values);
            boolean enabled = current != null && !current.equals(offValue);
            direct.setEnabled(enabled);
            list.setEnabled(enabled);
        };
        syncMode[0].run();

        return () -> {
            String packageName = naviSelected(checks, values);
            if (packageName == null) return null;
            if (packageName.equals(offValue)) return "off";
            // 地图选了但两个模式都被取消勾选时兑底直接导航，不给用户一个无法保存的死局。
            return list.isChecked() ? packageName + "|list" : packageName;
        };
    }

    private static String naviSelected(List<CheckBox> checks, List<String> values) {
        for (int i = 0; i < checks.size(); i++) if (checks.get(i).isChecked()) return values.get(i);
        return null;
    }

    private static String naviPackage(String value) {
        if (value == null) return "";
        int separator = value.indexOf('|');
        return (separator < 0 ? value : value.substring(0, separator)).trim();
    }

    private static boolean naviListMode(String value) {
        return value != null && value.indexOf("|list") >= 0;
    }

    private Supplier<String> gestures(LinearLayout body, JSONObject feature) {
        JSONObject current = parse(selected(feature));

        // 全局项单独成卡：灵敏度与两项反馈属于整台车机，不属于任何一个手势。
        LinearLayout general = card(body);
        Spinner sensitivity = selector(general, "灵敏度", Arrays.asList("high", "standard", "low"),
                Arrays.asList("高", "标准", "低"), current.optString("sensitivity", "standard"), true);
        Switch trail = toggle(general, "显示手势轨迹", object(current, "feedback").optBoolean("trailEnabled", true));
        Switch toast = toggle(general, "显示操作提示", object(current, "feedback").optBoolean("toastEnabled", true));

        List<String> types = Arrays.asList("none", "launch_app", "force_stop_foreground", "restart_foreground",
                "back", "home", "media_play_pause", "media_previous", "media_next");
        List<String> labels = Arrays.asList("不启用", "启动应用", "结束前台第三方应用", "重启前台第三方应用",
                "返回", "回到主页", "播放 / 暂停", "上一曲", "下一曲");
        // options 里同时含灵敏度项与可启动应用项：只有应用才是有效的目标应用，
        // 按 group 过滤，否则「目标应用」里会冒出「高/标准/低」这种灵敏度条目。
        List<String> packages = new ArrayList<>(), apps = new ArrayList<>();
        for (JSONObject option : options(feature)) {
            String value = option.optString("value");
            String group = option.optString("group");
            if (value.isEmpty() || group.equals("灵敏度")) continue;
            packages.add(value); apps.add(option.optString("label"));
        }

        ui().space(body, 26);
        body.addView(ui().label("手势操作", 24, ui().text, true));
        ui().space(body, 6);
        TextView gestureHint = ui().label("结束或重启应用可能丢失未保存内容。只对前台第三方应用生效。", 20, ui().muted, false);
        body.addView(gestureHint);
        ui().space(body, 14);

        JSONObject gestures = object(current, "gestures");
        List<String> keys = new ArrayList<>(); List<Spinner> actions = new ArrayList<>(), launch = new ArrayList<>();
        List<View> launchRows = new ArrayList<>();
        String[] directions = {"up", "down", "left", "right"}, directionLabels = {"上滑", "下滑", "左滑", "右滑"};
        for (int fingers = 2; fingers <= 5; fingers++) {
            // 每个手指数一张卡，卡内四行分别是四个方向，一眼能看出方向与指尖数的归属。
            LinearLayout group = card(body);
            TextView header = ui().label(fingers + " 指手势", 22, ui().text, true);
            group.addView(header);
            for (int d = 0; d < directions.length; d++) {
                String key = fingers + "_" + directions[d]; keys.add(key);
                JSONObject action = object(gestures, key);
                if (d > 0) { ui().space(group, 14); group.addView(ui().divider()); ui().space(group, 14); }

                LinearLayout line = ui().row();
                TextView name = ui().label(directionLabels[d], 22, ui().body, true);
                name.setMinWidth(ui().px(96));
                line.addView(name);
                Spinner choice = spinner(directionLabels[d], types, labels, action.optString("type", "none"), true);
                line.addView(choice, weight());
                group.addView(line);

                // 「目标应用」整行跟着选择器一起显示/隐藏，避免只剩一个孤立标签。
                LinearLayout appRow = ui().column();
                ui().space(appRow, 10);
                appRow.addView(ui().label("目标应用", 18, ui().muted, false));
                ui().space(appRow, 6);
                Spinner app = spinner("目标应用", packages, apps, action.optString("packageName"), true);
                appRow.addView(app, new LinearLayout.LayoutParams(-1, -2));
                boolean launchNeeded = action.optString("type", "none").equals("launch_app");
                appRow.setVisibility(launchNeeded ? View.VISIBLE : View.GONE);
                group.addView(appRow);

                choice.setOnItemSelectedListener(listener(() -> appRow.setVisibility(
                        value(choice).equals("launch_app") ? View.VISIBLE : View.GONE)));
                actions.add(choice); launch.add(app); launchRows.add(appRow);
            }
        }
        return () -> {
            JSONObject values = new JSONObject();
            for (int i = 0; i < keys.size(); i++) {
                String type = value(actions.get(i));
                JSONObject action = obj("type", type);
                if (type.equals("launch_app")) { if (value(launch.get(i)).isEmpty()) return null; put(action, "packageName", value(launch.get(i))); }
                put(values, keys.get(i), action);
            }
            return obj("schemaVersion", 2, "sensitivity", value(sensitivity), "feedback", obj(
                    "trailEnabled", trail.isChecked(), "toastEnabled", toast.isChecked()), "gestures", values).toString();
        };
    }

    /** 弹窗内的一块卡片：承载一件完整的事，让组与组之间有明显边界。 */
    private LinearLayout card(LinearLayout body) {
        LinearLayout group = ui().column();
        ui().pad(group, 20, 18, 20, 18);
        // 弹窗正文用 bg 的浅灰底，卡片用 raised 浅灰底，控件再用 surface 白底，靠明度分层，不描边。
        android.graphics.drawable.GradientDrawable shape = ui().background(ui().raised, 6);
        group.setBackground(shape);
        body.addView(group, new LinearLayout.LayoutParams(-1, -2));
        ui().space(body, 16);
        return group;
    }

    private Supplier<String> ordered(LinearLayout body, JSONObject feature) {
        JSONObject current = parse(selected(feature));
        JSONArray initial = current.optJSONArray("items");
        if (initial == null || current.optInt("version") != 1) {
            host.section(body, "无法读取当前侧栏设置", "请刷新车机状态后重试，现有配置未修改。");
            return () -> null;
        }
        List<JSONObject> items = new ArrayList<>();
        for (int i = 0; i < initial.length(); i++) if (initial.optJSONObject(i) != null) items.add(initial.optJSONObject(i));
        List<String> apps = new ArrayList<>(), appLabels = new ArrayList<>(), vehicles = new ArrayList<>(), vehicleLabels = new ArrayList<>();
        java.util.Map<String, String> itemLabels = new java.util.HashMap<>();
        for (JSONObject option : options(feature)) {
            String id = option.optString("value"), title = option.optString("label");
            if (id.startsWith("app:")) { apps.add(id); appLabels.add(title); }
            if (id.startsWith("item:vehicle:")) { vehicles.add(id.substring(5)); vehicleLabels.add(title); }
            if (id.startsWith("item:")) itemLabels.put(id.substring(5), title);
        }
        LinearLayout rows = ui().column(); body.addView(rows);
        Runnable[] render = new Runnable[1];
        render[0] = () -> {
            rows.removeAllViews();
            for (int i = 0; i < items.size(); i++) {
                int index = i; JSONObject item = items.get(i); String id = item.optString("id");
                LinearLayout row = ui().column(); ui().pad(row, 0, 8, 0, 14);
                String label = itemLabels.getOrDefault(id, id);
                if (id.startsWith("custom:")) { int appIndex = apps.indexOf("app:" + id.substring(7)); if (appIndex >= 0) label = appLabels.get(appIndex); }
                CheckBox visible = check(row, label, item.optBoolean("visible"));
                visible.setOnCheckedChangeListener((b, value) -> put(item, "visible", value));
                if (!id.startsWith("vehicle:")) {
                    List<String> icons = new ArrayList<>(), iconLabels = new ArrayList<>();
                    if (!id.startsWith("custom:")) { icons.add("original"); iconLabels.add("原图标"); }
                    icons.addAll(apps); iconLabels.addAll(appLabels);
                    Spinner icon = selector(row, "图标", icons, iconLabels, item.optString("icon"));
                    List<String> actions = new ArrayList<>(), actionLabels = new ArrayList<>();
                    if (!id.startsWith("custom:")) { actions.add("original"); actionLabels.add("原功能"); }
                    actions.add("none"); actionLabels.add("无操作"); actions.addAll(apps); actionLabels.addAll(appLabels);
                    Spinner action = selector(row, "点击操作", actions, actionLabels, item.optString("action"));
                    icon.setOnItemSelectedListener(listener(() -> put(item, "icon", value(icon))));
                    action.setOnItemSelectedListener(listener(() -> put(item, "action", value(action))));
                }
                LinearLayout controls = ui().row(); row.addView(controls);
                if (item.optString("zone").equals("main")) {
                    for (int direction : new int[]{-1, 1}) {
                        NativeViews.ActionButton move = ui().button(direction < 0 ? "上移" : "下移", false, () -> {
                            java.util.Collections.swap(items, index, index + direction); render[0].run();
                        });
                        move.setEnabled(index + direction >= 0 && index + direction < items.size()
                                && items.get(index + direction).optString("zone").equals("main"));
                        controls.addView(move); ui().gap(controls, 12);
                    }
                }
                if (id.startsWith("custom:") || id.startsWith("vehicle:")) controls.addView(ui().button("删除", false, () -> { items.remove(index); render[0].run(); }));
                rows.addView(row); rows.addView(ui().divider());
            }
        };
        render[0].run();
        // EQ100（云朵系列）车机的侧栏是固定结构的系统栏，容器不接受外部应用入口，
        // 加了也无法显示/点击。该车型只保留按钮自定义，隐藏「添加应用」区域。
        LinearLayout appControls = ui().column(), unsupported = ui().column();
        body.addView(appControls); body.addView(unsupported);
        host.section(unsupported, "当前车机不支持添加应用",
                "本车侧边栏为系统固定结构，无法放入第三方应用入口。"
                        + "你仍可调整现有按钮的顺序、图标和点击操作。");
        Spinner app = selector(appControls, "添加应用入口 · 最多 4 个", apps, appLabels, "");
        appControls.addView(ui().button("添加应用", true, () -> {
            String reference = value(app); if (!reference.startsWith("app:")) return;
            int count = 0; for (JSONObject item : items) if (item.optString("id").startsWith("custom:")) count++;
            if (count >= 4) { host.toast("最多添加 4 个应用入口"); return; }
            addItem(items, "custom:" + reference.substring(4), reference); render[0].run();
        }));
        host.dialogRefresh = () -> {
            boolean supported = supportsCustomAppEntries();
            appControls.setVisibility(supported ? View.VISIBLE : View.GONE);
            unsupported.setVisibility(supported ? View.GONE : View.VISIBLE);
        };
        host.dialogRefresh.run();
        if (!vehicles.isEmpty()) {
            Spinner vehicle = selector(body, "添加车辆快捷键", vehicles, vehicleLabels, "");
            body.addView(ui().button("添加快捷键", true, () -> { addItem(items, value(vehicle), value(vehicle)); render[0].run(); }));
        }
        return () -> obj("version", 1, "items", new JSONArray(items)).toString();
    }

    /**
     * 侧边栏是否允许添加第三方应用入口。
     * EQ100 / EQ100L 的系统侧栏容器为固定结构，注入的应用入口无法挂载，返回 false。
     * 优先使用本次解析的车型；尚未解析时采用手选车型，最后才读取系统属性。
     */
    private boolean supportsCustomAppEntries() {
        JSONObject profileState = object(object(host.state, "hookRuntime"), "profile");
        String model = profileState.isNull("model") ? "" : profileState.optString("model").trim();
        if (model.isEmpty() || "UNKNOWN".equalsIgnoreCase(model)) {
            model = host.state.isNull("manualVehicleModel") ? "" : host.state.optString("manualVehicleModel").trim();
        }
        if (!model.isEmpty() && !"UNKNOWN".equalsIgnoreCase(model)) {
            return !("EQ100".equalsIgnoreCase(model) || "EQ100L".equalsIgnoreCase(model));
        }
        try {
            String profile = readSystemProperty("debug.lf.systemui_sidebar_eq100_profile");
            if ("EQ100".equalsIgnoreCase(profile) || "EQ100L".equalsIgnoreCase(profile)) {
                return false;
            }
            String upper = readSystemProperty("ro.product.model").toUpperCase(java.util.Locale.ROOT);
            return !(upper.startsWith("EQ100") || upper.startsWith("Q100"));
        } catch (Throwable error) {
            return true;
        }
    }

    /** 反射读取系统属性（android.os.SystemProperties 是隐藏 API，不能直接引用）。 */
    private static String readSystemProperty(String key) {
        try {
            Class<?> type = Class.forName("android.os.SystemProperties");
            java.lang.reflect.Method get = type.getMethod("get", String.class);
            Object value = get.invoke(null, key);
            return value == null ? "" : String.valueOf(value).trim();
        } catch (Throwable error) {
            return "";
        }
    }

    private void addItem(List<JSONObject> items, String id, String reference) {
        for (JSONObject item : items) if (item.optString("id").equals(id)) return;
        int index = items.size(); for (int i = 0; i < items.size(); i++) if (items.get(i).optString("zone").equals("bottom")) { index = i; break; }
        items.add(index, obj("id", id, "zone", "main", "visible", true, "icon", reference, "action", reference));
    }

    void range(LinearLayout parent, JSONObject feature, boolean busy) {
        List<JSONObject> options = options(feature);
        int minimum = options.isEmpty() ? 5 : Integer.parseInt(options.get(0).optString("value", "5"));
        int maximum = options.isEmpty() ? 15 : Integer.parseInt(options.get(options.size() - 1).optString("value", "15"));
        int selected; try { selected = Integer.parseInt(selected(feature)); } catch (Exception e) { selected = minimum; }
        TextView label = ui().label(feature.optString("rangeLabel", "数值") + " " + selected + feature.optString("rangeUnit"), 24, ui().text, false);
        ui().space(parent, 12); parent.addView(label);
        SeekBar seek = new SeekBar(host.activity); seek.setMax(Math.max(0, maximum - minimum)); seek.setProgress(Math.max(0, selected - minimum));
        seek.setEnabled(!busy); seek.setContentDescription(feature.optString("rangeLabel", "数值"));
        seek.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar bar, int value, boolean user) { label.setText(feature.optString("rangeLabel", "数值") + " " + (value + minimum) + feature.optString("rangeUnit")); }
            @Override public void onStartTrackingTouch(SeekBar bar) {}
            @Override public void onStopTrackingTouch(SeekBar bar) { host.saveValue(feature, String.valueOf(bar.getProgress() + minimum)); }
        });
        parent.addView(seek, new LinearLayout.LayoutParams(-1, ui().px(76)));
    }

    void vehicle() {
        LinearLayout body = host.dialog("车型设置");
        host.section(body, "车型识别", "默认自动识别；Android 13 使用华勤车机分组。手动设置仍受原有车型与安全检查约束。");
        Spinner model = selector(body, "选择车型", Arrays.asList("", "F510S", "F510C", "EQ100", "EQ100L", "BINGO_SERIES", "E260S", "F410S", "HUAQIN"),
                Arrays.asList("自动识别", "星光 S 24 款", "星光系列", "云朵系列 EQ100", "云朵系列 EQ100L", "缤果系列", "E260S", "F410S", "华勤车机"), host.state.optString("manualVehicleModel"));
        body.addView(ui().button("保存", true, () -> host.confirm("切换车型", "切换会重新核对适用插件，可能影响已开启功能。",
                () -> host.mutate("vehicle.model.set", obj("model", value(model))))));
    }

    void steering() {
        LinearLayout body = host.dialog("方向盘按键映射");
        List<JSONObject> rules = new ArrayList<>();
        Runnable[] draw = new Runnable[1], reloadRules = new Runnable[1];
        List<String> targetValues = Arrays.asList("3", "4", "24", "25", "85", "87", "88", "231", "custom");

        // 左栏：录入。状态提示紧跟按钮，避免"能点但其实在准备"的错觉。
        LinearLayout left = ui().column();
        left.addView(ui().label("录入按键", 24, ui().text, true));
        ui().space(left, 12);
        TextView keyValue = ui().label("未录入", 30, ui().text, true);
        keyValue.setTag("steering-key-value"); left.addView(keyValue);
        ui().space(left, 8);
        TextView captureHint = ui().label("点开始录入，然后按一下方向盘按键", 18, ui().muted, false);
        captureHint.setTag("steering-capture-hint"); left.addView(captureHint);
        ui().space(left, 14);
        NativeViews.ActionButton capture = ui().button("开始录入", true, () -> {});
        capture.setTag("steering-capture");
        left.addView(capture, new LinearLayout.LayoutParams(-1, -2));
        ui().space(left, 18);
        EditText raw = input(left, "手动输入按键编号", "", true);
        raw.setTag("steering-raw-code"); raw.setVisibility(View.GONE);
        TextView manual = ui().label("手动输入编号", 18, ui().control, false);
        manual.setTag("steering-manual-input");
        manual.setOnClickListener(view -> {
            boolean show = raw.getVisibility() != View.VISIBLE;
            raw.setVisibility(show ? View.VISIBLE : View.GONE);
            manual.setText(show ? "收起手动输入" : "手动输入编号");
            if (show) raw.requestFocus();
        });
        left.addView(manual);
        ui().space(left, 12);
        Spinner target = selector(left, "目标操作", targetValues,
                Arrays.asList("回到主页", "返回", "音量增加", "音量减小", "播放 / 暂停", "下一曲", "上一曲", "语音助手", "自定义按键"), "3");
        // 浅蓝底把下拉和普通文字分开，看出这里是个可选项；只用填充，不加描边。
        target.setBackground(ui().background(ui().selected, 4));
        ui().pad(target, 16, 0, 16, 0);
        EditText custom = input(left, "自定义目标按键编号", "", true); custom.setVisibility(View.GONE);
        target.setOnItemSelectedListener(listener(() -> custom.setVisibility(value(target).equals("custom") ? View.VISIBLE : View.GONE)));
        ui().space(left, 10);
        Switch keep = toggle(left, "保留原车功能", true);
        ui().space(left, 16);
        NativeViews.ActionButton save = ui().button("保存映射", true, () -> {});
        save.setOnClickListener(view -> {
            if (!save.isEnabled()) return;
            int rawCode, targetCode;
            try { rawCode = Integer.parseInt(raw.getText().toString()); targetCode = Integer.parseInt(value(target).equals("custom") ? custom.getText().toString() : value(target)); }
            catch (Exception e) { host.toast("请先录入按键编号"); return; }
            if (rawCode <= 0 || targetCode <= 0) { host.toast("按键编号必须为正整数"); return; }
            List<JSONObject> next = new ArrayList<>();
            for (JSONObject rule : rules) if (rule.optInt("rawCode") != rawCode) next.add(rule);
            next.add(obj("rawCode", rawCode, "targetKeyCode", targetCode, "interceptOriginalAction", !keep.isChecked()));
            // 保存要写规则目录再回读校验，车机上要一两秒，期间必须看得出在干活。
            save.stage("保存中…", ui().line, ui().muted, true);
            host.command("steering.rules.save", obj("rulesJson", new JSONArray(next).toString()), result -> {
                save.stage("保存映射", ui().control, Color.WHITE, false);
                if (result.optBoolean("ok")) { rules.clear(); rules.addAll(next); draw[0].run(); host.toast("映射已保存"); } else host.failure(result);
            });
        });
        left.addView(save, new LinearLayout.LayoutParams(-1, -2));

        // 右栏：已保存映射。每条一张卡片，点击载入左侧修改。
        LinearLayout right = ui().column();
        LinearLayout rightHead = ui().row();
        rightHead.addView(ui().label("已保存映射", 24, ui().text, true), weight());
        TextView reload = ui().label("重新读取", 18, ui().control, false);
        reload.setTag("steering-rules-reload");
        ui().pad(reload, 10, 6, 10, 6);
        reload.setOnClickListener(view -> reloadRules[0].run());
        rightHead.addView(reload);
        right.addView(rightHead);
        ui().space(right, 8);
        TextView rulesStatus = ui().label("正在读取车机映射…", 18, ui().muted, false); right.addView(rulesStatus);
        ui().space(right, 12);
        LinearLayout rulesView = ui().column(); right.addView(rulesView, new LinearLayout.LayoutParams(-1, -2));

        LinearLayout columns = ui().row();
        columns.setGravity(Gravity.TOP);
        columns.addView(left, weight()); ui().gap(columns, 28); columns.addView(right, weight());
        body.addView(columns, new LinearLayout.LayoutParams(-1, -2));

        Runnable[] showKey = new Runnable[1];
        showKey[0] = () -> {
            String text = raw.getText().toString().trim();
            if (text.isEmpty()) {
                keyValue.setText("未录入");
                return;
            }
            try {
                int code = Integer.parseInt(text);
                keyValue.setText(rawKeyLabel(code));
            } catch (NumberFormatException ignored) {
                keyValue.setText("未录入");
            }
        };
        raw.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) { showKey[0].run(); }
            @Override public void afterTextChanged(Editable s) {}
        });

        // 录入按钮四态：0 空闲、1 正在开始、2 正在停止。在途态只由观测到的 active 或超时解除，
        // 命令受理本身不算完成——它只是把任务投进运行时队列。
        int[] pending = {0};
        long[] pendingSince = {0L};
        Runnable[] syncCapture = new Runnable[1];
        Runnable[] poll = new Runnable[1];
        syncCapture[0] = () -> {
            JSONObject current = parse(host.runtime.getSteeringCaptureJson());
            boolean active = current.optBoolean("active");
            if (pending[0] != 0 && active == (pending[0] == 1)) {
                pending[0] = 0;
                host.main.removeCallbacks(poll[0]);
            }
            int rawCode = current.optInt("rawCode");
            if (rawCode > 0) raw.setText(String.valueOf(rawCode));
            showKey[0].run();
            if (pending[0] == 1) {
                capture.stage("正在准备…", ui().line, ui().muted, true);
                captureHint.setText("正在准备按键录入，完成后按一下方向盘按键");
            } else if (pending[0] == 2) {
                capture.stage("正在停止…", ui().line, ui().muted, true);
                captureHint.setText("正在停止按键录入");
            } else if (active) {
                capture.stage("停止录入", ui().dangerFill, Color.WHITE, false);
                captureHint.setText("现在按下要映射的方向盘按键");
            } else {
                capture.stage("开始录入", ui().control, Color.WHITE, false);
                captureHint.setText(rawCode > 0 ? "已识别按键，选好目标操作后保存" : "点开始录入，然后按一下方向盘按键");
            }
        };
        poll[0] = () -> {
            if (pending[0] == 0) return;
            if (!capture.isAttachedToWindow()) { pending[0] = 0; return; }
            if (SystemClock.elapsedRealtime() - pendingSince[0] > CAPTURE_PREPARE_TIMEOUT_MS) {
                pending[0] = 0; syncCapture[0].run();
                host.toast("按键录入准备超时，请重新点击开始录入");
                return;
            }
            // 运行时状态推送是主要刷新来源，这里再兜一层：轮询也直接读一次，
            // 免得某次渲染被合并掉时按钮一直灰着。
            syncCapture[0].run();
            if (pending[0] == 0) return;
            host.main.postDelayed(poll[0], 400L);
        };
        capture.setOnClickListener(view -> {
            if (pending[0] != 0) return;
            boolean active = parse(host.runtime.getSteeringCaptureJson()).optBoolean("active");
            boolean start = !active;
            if (start) raw.setText("");
            long session = ++captureSession;
            captureRequested = start;
            pending[0] = start ? 1 : 2;
            pendingSince[0] = SystemClock.elapsedRealtime();
            syncCapture[0].run();
            host.main.removeCallbacks(poll[0]);
            host.main.postDelayed(poll[0], 400L);
            host.command(start ? "steering.capture.start" : "steering.capture.stop", obj(), result -> {
                if (session != captureSession) {
                    if (!captureRequested) host.runtime.stopSteeringCapture();
                    return;
                }
                if (result.optBoolean("ok")) return;
                pending[0] = 0; captureRequested = false;
                host.main.removeCallbacks(poll[0]); syncCapture[0].run();
                host.failure(result);
            });
        });

        draw[0] = () -> {
            rulesView.removeAllViews();
            rulesStatus.setText(rules.isEmpty() ? "还没有保存的映射"
                    : "共 " + rules.size() + " 条 · 点卡片可载入左侧修改");
            for (JSONObject rule : new ArrayList<>(rules)) {
                int ruleKey = rule.optInt("rawCode"), ruleTarget = rule.optInt("targetKeyCode");
                boolean intercept = rule.optBoolean("interceptOriginalAction");
                LinearLayout card = ui().row(); ui().pad(card, 16, 12, 12, 12);
                LinearLayout copy = ui().column();
                copy.addView(ui().label(rawKeyLabel(ruleKey) + "  →  " + targetLabel(ruleTarget), 22, ui().text, true));
                ui().space(copy, 6);
                copy.addView(ui().label(intercept ? "拦截原车功能" : "保留原车功能", 18, ui().muted, false));
                card.addView(copy, weight());
                ui().gap(card, 10);
                NativeViews.ActionButton remove = ui().button("删除", false, () -> {});
                remove.setOnClickListener(view -> {
                    if (!remove.isEnabled()) return;
                    List<JSONObject> next = new ArrayList<>(rules); next.remove(rule);
                    remove.stage("删除中…", ui().line, ui().muted, true);
                    host.command("steering.rules.save", obj("rulesJson", new JSONArray(next).toString()), result -> {
                        if (result.optBoolean("ok")) { rules.clear(); rules.addAll(next); draw[0].run(); return; }
                        remove.stage("删除", ui().raised, ui().text, false);
                        host.failure(result);
                    });
                });
                card.addView(remove);
                ui().clickable(card, ui().raised, 4, 0, () -> {
                    raw.setText(String.valueOf(ruleKey));
                    int index = targetValues.indexOf(String.valueOf(ruleTarget));
                    if (index >= 0) { custom.setText(""); target.setSelection(index); }
                    else { target.setSelection(targetValues.indexOf("custom")); custom.setText(String.valueOf(ruleTarget)); }
                    keep.setChecked(!intercept);
                    showKey[0].run();
                });
                rulesView.addView(card, new LinearLayout.LayoutParams(-1, -2));
                ui().space(rulesView, 12);
            }
        };
        reloadRules[0] = () -> {
            if (!reload.isEnabled()) return;
            reload.setEnabled(false); reload.setText("读取中…");
            rulesStatus.setText("正在读取车机映射…");
            rulesView.removeAllViews();
            host.command("steering.rules.refresh", obj(), result -> {
                reload.setEnabled(true); reload.setText("重新读取");
                if (!result.optBoolean("ok")) {
                    rulesStatus.setText("映射读取失败，点右上角重新读取");
                    host.failure(result);
                    return;
                }
                rules.clear();
                JSONArray current = array(host.runtime.getSteeringRulesJson());
                for (int i = 0; i < current.length(); i++) if (current.optJSONObject(i) != null) rules.add(current.optJSONObject(i));
                draw[0].run();
            });
        };

        host.dialogRefresh = () -> syncCapture[0].run();
        host.dialogCleanup = () -> { host.main.removeCallbacks(poll[0]); stopCapture(); };
        syncCapture[0].run();
        reloadRules[0].run();
    }

    /**
     * 录入到的是车机上报的厂商按键编号（CarInput 的 inputCode），不是 Android 按键码；
     * 拿 KeyEvent 名字去套只会得到"上一曲显示成主页"这种假名字，所以只显示编号本身。
     */
    private String rawKeyLabel(int code) {
        return code > 0 ? "按键编号 " + code : "未录入";
    }

    private String keyLabel(int code) {
        switch (code) {
            case android.view.KeyEvent.KEYCODE_HOME: return "主页";
            case android.view.KeyEvent.KEYCODE_BACK: return "返回";
            case android.view.KeyEvent.KEYCODE_VOLUME_UP: return "音量加";
            case android.view.KeyEvent.KEYCODE_VOLUME_DOWN: return "音量减";
            case android.view.KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE: return "播放 / 暂停";
            case android.view.KeyEvent.KEYCODE_MEDIA_NEXT: return "下一曲";
            case android.view.KeyEvent.KEYCODE_MEDIA_PREVIOUS: return "上一曲";
            case android.view.KeyEvent.KEYCODE_VOICE_ASSIST: return "语音助手";
            default: return android.view.KeyEvent.keyCodeToString(code).replace("KEYCODE_", "");
        }
    }

    /** 目标动作沿用下拉里的说法，避免同一件事在列表里换个名字。 */
    private String targetLabel(int code) {
        switch (code) {
            case android.view.KeyEvent.KEYCODE_HOME: return "回到主页";
            case android.view.KeyEvent.KEYCODE_BACK: return "返回";
            case android.view.KeyEvent.KEYCODE_VOLUME_UP: return "音量增加";
            case android.view.KeyEvent.KEYCODE_VOLUME_DOWN: return "音量减小";
            case android.view.KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE: return "播放 / 暂停";
            case android.view.KeyEvent.KEYCODE_MEDIA_NEXT: return "下一曲";
            case android.view.KeyEvent.KEYCODE_MEDIA_PREVIOUS: return "上一曲";
            case android.view.KeyEvent.KEYCODE_VOICE_ASSIST: return "语音助手";
            default: return keyLabel(code) + " · " + code;
        }
    }

    void stopCapture() {
        if (!captureRequested
                && !parse(host.runtime.getSteeringCaptureJson()).optBoolean("active")) return;
        captureRequested = false; captureSession++;
        // Cleanup must also cover a queued start and Activity destruction.
        host.runtime.stopSteeringCapture();
    }

    Switch toggle(LinearLayout parent, String title, boolean value) {
        Switch toggle = ui().vehicleSwitch(title, value);
        parent.addView(toggle, new LinearLayout.LayoutParams(-1, -2)); return toggle;
    }

    CheckBox check(LinearLayout parent, String title, boolean value) {
        CheckBox check = new CheckBox(host.activity); check.setText(title); check.setChecked(value);
        check.setTextColor(ui().text); check.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 24); check.setMinHeight(ui().px(76));
        check.setButtonTintList(ColorStateList.valueOf(ui().accent)); parent.addView(check); return check;
    }

    EditText input(LinearLayout parent, String hint, String value, boolean numeric) {
        EditText edit = new EditText(host.activity); edit.setHint(hint); edit.setText(value);
        edit.setTextColor(ui().text); edit.setHintTextColor(ui().muted); edit.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 24);
        edit.setInputType(numeric ? InputType.TYPE_CLASS_NUMBER : InputType.TYPE_CLASS_TEXT);
        edit.setSingleLine(true); edit.setMinHeight(ui().px(76)); parent.addView(edit, new LinearLayout.LayoutParams(-1, -2)); return edit;
    }

    Spinner selector(LinearLayout parent, String label, List<String> values, List<String> labels, String selected) {
        return selector(parent, label, values, labels, selected, false);
    }

    /** boxed 为 true 时给下拉加上块状外观，用于卡片内；否则沿用原来的纯文字下拉。 */
    Spinner selector(LinearLayout parent, String label, List<String> values, List<String> labels, String selected, boolean boxed) {
        if (!label.isEmpty()) { ui().space(parent, 12); parent.addView(ui().label(label, 20, ui().muted, false)); }
        Spinner spinner = spinner(label, values, labels, selected, boxed);
        parent.addView(spinner, new LinearLayout.LayoutParams(-1, -2)); return spinner;
    }

    Spinner spinner(String prompt, List<String> values, List<String> labels, String selected, boolean boxed) {
        Spinner spinner = new NativeChoiceSpinner(host.activity, host::choose); spinner.setPrompt(prompt);
        List<String> actualValues = new ArrayList<>(values), actualLabels = new ArrayList<>(labels);
        if (!selected.isEmpty() && !actualValues.contains(selected)) { actualValues.add(0, selected); actualLabels.add(0, "当前选项（暂不可用）"); }
        spinner.setTag(actualValues);
        ArrayAdapter<String> adapter = new ArrayAdapter<String>(host.activity, android.R.layout.simple_spinner_item, actualLabels) {
            @Override public View getView(int position, View view, android.view.ViewGroup group) {
                return styleOption((TextView) super.getView(position, view, group));
            }
            @Override public View getDropDownView(int position, View view, android.view.ViewGroup group) {
                return styleOption((TextView) super.getDropDownView(position, view, group));
            }
            private TextView styleOption(TextView text) {
                text.setTextColor(ui().text); text.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 24);
                text.setMinHeight(ui().px(76)); text.setSingleLine(false); text.setEllipsize(null);
                ui().pad(text, 12, 12, 12, 12); return text;
            }
        };
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item); spinner.setAdapter(adapter);
        if (actualValues.contains(selected)) spinner.setSelection(actualValues.indexOf(selected));
        if (boxed) {
            // 卡片是白色 surface，控件用 raised 反色，才能看出控件在自己的卡片里。
            spinner.setBackground(ui().background(ui().raised, 4));
            ui().pad(spinner, 4, 0, 4, 0);
        }
        spinner.setMinimumHeight(ui().px(76)); return spinner;
    }
    @SuppressWarnings("unchecked") static String value(Spinner spinner) {
        List<String> values = (List<String>) spinner.getTag(); int index = spinner.getSelectedItemPosition();
        return index >= 0 && index < values.size() ? values.get(index) : "";
    }
    private static List<JSONObject> options(JSONObject feature) {
        List<JSONObject> list = new ArrayList<>(); JSONArray values = feature.optJSONArray("options");
        if (values != null) for (int i = 0; i < values.length(); i++) if (values.optJSONObject(i) != null) list.add(values.optJSONObject(i)); return list;
    }
    private static boolean contains(JSONArray values, String target) { if (values != null) for (int i = 0; i < values.length(); i++) if (values.optString(i).equals(target)) return true; return false; }
    private static void put(JSONObject value, String key, Object field) { try { value.put(key, field); } catch (Exception e) { throw new IllegalArgumentException(e); } }
    private static android.widget.AdapterView.OnItemSelectedListener listener(Runnable changed) {
        return new android.widget.AdapterView.OnItemSelectedListener() {
            @Override public void onItemSelected(android.widget.AdapterView<?> parent, View view, int position, long id) { changed.run(); }
            @Override public void onNothingSelected(android.widget.AdapterView<?> parent) {}
        };
    }
    private static TextWatcher watcher(Runnable changed) {
        return new TextWatcher() { @Override public void beforeTextChanged(CharSequence s, int a, int c, int f) {}
            @Override public void onTextChanged(CharSequence s, int a, int b, int c) { changed.run(); }
            @Override public void afterTextChanged(Editable value) {} };
    }
}
