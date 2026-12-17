package com.zzh.superlingfans.hook;

import org.junit.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class HookCatalogGlobalInvariantTest {
    @Test
    public void featureOrderIdsGroupsAndDescriptionsRemainStable() {
        List<String> expectedOrder = Arrays.asList(
                "advanced_audio", "location_stability_hook", "floating_activityview_hook",
                "home_button_hook", "original_launcher_hook", "avm_speed_unlock_hook",
                "reverse_line_hook", "apa_multi_view_hook",
                "install_confirm_assist_hook", "hvac_popup_hook", "poweroff_block_hook",
                "log_access_hook", "wifi_auto_recovery_hook", "wifi_latency_fix_hook",
                "bluetooth_ble_repair_hook", "f511s_door_state_hook",
                "systemui_charge_popup_block_hook", "systemui_traffic_signal_f511s_hook",
                "systemui_idle_load_opt_hook", "usb_grant_hook", "steering_key_hook",
                "voice_camp_page_block_hook", "voice_navi_redirect_hook",
                "voice_third_party_app_hook", "lyra_tips_hook",
                "lyra_suppress_hook", "sgmw_navi_fullscreen_hook",
                "sgmw_navi_optimization_hook", "amapauto_immersive_hook",
                "systemui_third_party_music_hook", "systemui_home_button_rework_hook",
                "systemui_topbar_config_hook", "fullscreen_gesture_hook",
                "systemui_sidebar_config_hook", "systemui_left_sidebar_remove_hook",
                "systemui_navbar_white_hook");
        Map<String, String> expectedGroups = expectedGroups();
        Map<String, String> expectedDescriptions = expectedDescriptions();

        assertEquals(36, HookCatalog.all().size());
        Set<String> uniqueIds = new HashSet<>();
        for (int index = 0; index < HookCatalog.all().size(); index++) {
            HookCatalog.Feature feature = HookCatalog.all().get(index);
            assertEquals(expectedOrder.get(index), feature.id);
            assertTrue("重复插件 ID: " + feature.id, uniqueIds.add(feature.id));
            assertEquals(feature.id, expectedGroups.get(feature.id), feature.group);
            assertEquals(feature.id, expectedDescriptions.get(feature.id), feature.description);
            assertNotNull(HookCatalog.find(feature.id));
        }
        assertEquals(expectedOrder.size(), uniqueIds.size());

        String json = HookCatalog.toJson(
                Collections.<String, HookCatalog.FeatureStatus>emptyMap(), null);
        assertFalse(json.contains("\"group\":\"桌面与应用\""));
        assertFalse(json.contains("\"group\":\"画中画与系统\""));
        assertFalse(json.contains("\"group\":\"系统界面\""));
        assertFalse(json.contains("\"group\":\"车辆与车门\""));
        assertFalse(json.contains("\"group\":\"网络与连接\""));
    }

    @Test
    public void unsupportedCardsAndLifecycleScopesRemainPreciseAcrossProfiles() {
        List<VehicleProfileResolver.Profile> profiles = new ArrayList<>();
        profiles.add(profile("F510S", 28));
        profiles.add(profile("F510C", 28));
        profiles.add(profile("EQ100", 28));
        profiles.add(profile("EQ100L", 28));
        profiles.add(profile("F410S", 28));
        profiles.add(profile("E260S", 28));
        profiles.add(profile("BINGO_SERIES", 28));
        profiles.add(profile("ignored", 33));

        for (VehicleProfileResolver.Profile profile : profiles) {
            String catalogJson = HookCatalog.toJson(
                    Collections.<String, HookCatalog.FeatureStatus>emptyMap(), profile);
            assertFalse(catalogJson.contains("SYSTEM_" + "REBOOT"));
            for (HookCatalog.Feature feature : HookCatalog.all()) {
                HookCatalog.Variant variant = feature.resolve(profile);
                if (variant == null) continue;
                String featureJson = featureJson(catalogJson, feature.id);
                assertTrue(feature.id, featureJson.contains("\"supported\":true"));
                assertTrue(feature.id, featureJson.contains("\"lifecycleScope\":\""
                        + variant.lifecycleScope().jsonValue + "\""));
                if (targetsSystemServer(variant)) {
                    assertEquals(feature.id, HookCatalog.LifecycleScope.SYSTEM_SERVER_RESTART,
                            variant.lifecycleScope());
                }
                String controlType = variant.controlType != null
                        ? variant.controlType : feature.controlType;
                if ("toggle".equals(controlType)) {
                    assertTrue(feature.id, featureJson.contains("\"controlType\":\"toggle\""));
                }
            }
        }

        VehicleProfileResolver.Profile f510s = profile("F510S", 28);
        String f510sJson = HookCatalog.toJson(
                Collections.<String, HookCatalog.FeatureStatus>emptyMap(), f510s);
        assertFalse(featureJson(f510sJson, "f511s_door_state_hook")
                .contains("\"supported\":true"));
    }

    private static Map<String, String> expectedGroups() {
        Map<String, String> expected = new LinkedHashMap<>();
        putAll(expected, "车辆功能与状态", "advanced_audio", "avm_speed_unlock_hook",
                "reverse_line_hook", "poweroff_block_hook", "f511s_door_state_hook");
        putAll(expected, "地图与导航", "location_stability_hook");
        putAll(expected, "应用与多窗口", "floating_activityview_hook",
                "original_launcher_hook");
        putAll(expected, "方向盘与按键", "home_button_hook", "steering_key_hook");
        putAll(expected, "权限与维护", "install_confirm_assist_hook", "log_access_hook");
        putAll(expected, "网络与外设", "wifi_auto_recovery_hook", "wifi_latency_fix_hook",
                "bluetooth_ble_repair_hook", "usb_grant_hook");
        putAll(expected, "语音与小菱", "voice_camp_page_block_hook",
                "voice_navi_redirect_hook", "voice_third_party_app_hook",
                "lyra_tips_hook", "lyra_suppress_hook");
        putAll(expected, "地图与导航", "sgmw_navi_fullscreen_hook",
                "sgmw_navi_optimization_hook", "amapauto_immersive_hook");
        putAll(expected, "界面与弹窗", "hvac_popup_hook", "apa_multi_view_hook",
                "systemui_charge_popup_block_hook", "systemui_traffic_signal_f511s_hook",
                "systemui_idle_load_opt_hook", "systemui_third_party_music_hook",
                "systemui_home_button_rework_hook", "systemui_topbar_config_hook",
                "fullscreen_gesture_hook", "systemui_sidebar_config_hook",
                "systemui_left_sidebar_remove_hook", "systemui_navbar_white_hook");
        return expected;
    }

    private static Map<String, String> expectedDescriptions() {
        Map<String, String> expected = new LinkedHashMap<>();
        expected.put("advanced_audio", "切换原车高级音效");
        expected.put("location_stability_hook", "等红灯、临时停车时车标不漂走，起步不跳");
        expected.put("floating_activityview_hook", "从悬浮按钮打开应用小窗");
        expected.put("home_button_hook", "选择按下星号键后立即打开的应用");
        expected.put("original_launcher_hook", "让原车桌面正确显示已安装的第三方应用图标");
        expected.put("avm_speed_unlock_hook", "让 360° 全景影像在行驶中也能正常打开");
        expected.put("reverse_line_hook", "换装 1920×1080 屏幕后，校正倒车辅助线的显示比例，让辅助线与倒车影像对齐");
        expected.put("apa_multi_view_hook", "在泊车界面双击屏幕，快速显示或隐藏多视角泊车画面");
        expected.put("install_confirm_assist_hook", "安装应用或授予系统权限时，页面开关和确认按钮都能正常点击");
        expected.put("hvac_popup_hook", "调节空调时不再自动跳出原车空调页面");
        expected.put("poweroff_block_hook", "车辆准备下电时，自动取消关机并隐藏提醒弹窗");
        expected.put("log_access_hook", "需要读取运行日志时自动完成确认，不再反复弹出授权提醒");
        expected.put("wifi_auto_recovery_hook", "Wi-Fi 断开后，自动连接附近已保存的可用网络");
        expected.put("wifi_latency_fix_hook", "减少无线网络周期性的延迟波动，让连接更平稳");
        expected.put("bluetooth_ble_repair_hook", "恢复附近低功耗蓝牙设备的扫描与连接能力");
        expected.put("f511s_door_state_hook", "让车机系统识别五个车门的开关状态，用于开关门提醒");
        expected.put("systemui_charge_popup_block_hook", "充电时不再弹出原车充电提示窗口");
        expected.put("systemui_traffic_signal_f511s_hook", "让原车顶栏正确显示当前 4G 信号强度");
        expected.put("systemui_idle_load_opt_hook", "停止屏幕外仍在运行的无用动画，减轻车机负担");
        expected.put("usb_grant_hook", "连接 USB 设备时自动完成授权，不再反复弹出确认窗口");
        expected.put("steering_key_hook", "让车机系统识别方向盘按键，并支持自定义每个按键的功能");
        expected.put("voice_camp_page_block_hook", "说“打开露营模式”时留在当前页面，不再跳转原车界面");
        expected.put("voice_navi_redirect_hook", "使用小菱导航时改由高德地图开始导航，不再打开原车地图");
        expected.put("voice_third_party_app_hook", "说“打开某某”时直接启动车机上对应的应用，不再局限于原厂应用库");
        expected.put("lyra_tips_hook", "使用语音时隐藏小菱提示，避免遮挡当前画面");
        expected.put("lyra_suppress_hook", "开启后小菱完全静默，不监听不录音以减轻车机负担；按键或手动唤醒时恢复，结束后自动静默");
        expected.put("sgmw_navi_fullscreen_hook", "在原车桌面打开原厂地图时，隐藏多余栏位，让地图铺满画中画卡片");
        expected.put("sgmw_navi_optimization_hook", "在地图首页和巡航时继续显示附近红绿灯倒计时");
        expected.put("amapauto_immersive_hook", "让高德地图铺满屏幕，同时避开原车顶栏、侧栏和底栏");
        expected.put("systemui_third_party_music_hook", "让原车底栏显示并控制正在播放的第三方音乐");
        expected.put("systemui_home_button_rework_hook", "把原本独立显示的主页键移到原车底栏左侧");
        expected.put("systemui_topbar_config_hook", "选择顶栏显示的数据、详情自动关闭时间和需要隐藏的元素");
        expected.put("fullscreen_gesture_hook", "使用全屏多指滑动执行常用操作");
        expected.put("systemui_sidebar_config_hook", "调整原车侧栏的顺序、图标和点击功能");
        expected.put("systemui_left_sidebar_remove_hook", "隐藏原车左侧栏，把占用的屏幕空间还给应用");
        expected.put("systemui_navbar_white_hook", "让原车底栏跟随昼夜模式自动切换明暗，按钮始终清晰可见");
        return expected;
    }

    private static void putAll(Map<String, String> target,
                               String value,
                               String... keys) {
        for (String key : keys) target.put(key, value);
    }

    private static boolean targetsSystemServer(HookCatalog.Variant variant) {
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            for (String process : plan.targetProcesses) {
                if ("system_server".equals(process)) return true;
            }
        }
        return false;
    }

    @Test
    public void f520M0OnlyExposesFeaturesWithF520mSpecificScripts() {
        VehicleProfileResolver.Profile profile = VehicleProfileResolver.Profile.releaseContract(
                "HUAQIN", "F520M0", "TQ3A.230805.001.S1", "230805001", 33);

        String json = HookCatalog.toJson(
                Collections.<String, HookCatalog.FeatureStatus>emptyMap(), profile);

        assertEquals("huaqin_f520m0", HookCatalog.variantId(profile));
        assertTrue(featureJson(json, "hvac_popup_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "home_button_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "floating_activityview_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "original_launcher_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "systemui_sidebar_config_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "systemui_traffic_signal_f511s_hook")
                .contains("\"supported\":true"));
        assertTrue(featureJson(json, "log_access_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "usb_grant_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "lyra_tips_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "lyra_suppress_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "poweroff_block_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "advanced_audio").contains("\"supported\":true"));
        assertTrue(featureJson(json, "systemui_third_party_music_hook")
                .contains("\"supported\":true"));
        assertTrue(featureJson(json, "systemui_navbar_white_hook")
                .contains("\"supported\":true"));
        assertTrue(featureJson(json, "systemui_charge_popup_block_hook")
                .contains("\"supported\":true"));
        assertTrue(featureJson(json, "fullscreen_gesture_hook").contains("\"supported\":true"));
        assertTrue(featureJson(json, "location_stability_hook").contains("\"supported\":false"));
        assertTrue(featureJson(json, "f511s_door_state_hook").contains("\"supported\":false"));
    }

    private static VehicleProfileResolver.Profile profile(String model, int sdk) {
        return new VehicleProfileResolver(command -> {
            if ("getprop ro.build.version.sdk".equals(command)) return String.valueOf(sdk);
            if ("settings get global tice_car_model".equals(command)) return model;
            return "";
        }).resolve();
    }

    private static String featureJson(String catalogJson, String featureId) {
        String markerValue = "\"id\":\"" + featureId + "\"";
        int marker = catalogJson.indexOf(markerValue);
        int featureStart = catalogJson.lastIndexOf('{', marker);
        assertTrue(featureStart >= 0);
        int depth = 0;
        for (int index = featureStart; index < catalogJson.length(); index++) {
            char value = catalogJson.charAt(index);
            if (value == '{') depth++;
            if (value == '}' && --depth == 0) {
                return catalogJson.substring(featureStart, index + 1);
            }
        }
        throw new AssertionError("功能 JSON 未闭合: " + featureId);
    }
}
