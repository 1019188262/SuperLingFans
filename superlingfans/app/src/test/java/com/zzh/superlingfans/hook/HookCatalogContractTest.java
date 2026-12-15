package com.zzh.superlingfans.hook;

import com.zzh.superlingfans.BuildConfig;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

public final class HookCatalogContractTest {
    @Test
    public void contractsHaveUniqueVariantAndPlanIdentities() throws Exception {
        String source = HookCatalog.contractsJson();
        JSONObject root = new JSONObject(source);
        assertTrue(root.getInt("schemaVersion") == 1);
        JSONArray contracts = root.getJSONArray("contracts");
        Set<String> variants = new HashSet<>();
        Set<String> planIds = new HashSet<>();
        Set<String> assets = new HashSet<>();
        Set<String> forbiddenSharedRuntimeScripts = new HashSet<>(Arrays.asList(
                "activityview_permission_a9_xg_variant_hook",
                "home_button_25_hook",
                "home_button_non25_hook",
                "hvac_popup_android13_hook",
                "hvac_popup_pateo_hook",
                "lyra_suppress_hook",
                "lyra_suppress_xg_hook",
                "lyra_suppress_yunhai_hook",
                "lyra_tips_25_hook",
                "lyra_tips_non25_hook",
                "lyra_tips_xg_hook",
                "lyra_tips_yunhai_hook",
                "lyra_tips_legacy_non2xx_hook",
                "poweroff_block_25_hook",
                "poweroff_block_cloud_hook",
                "poweroff_block_non25_hook",
                "systemui_home_button_cloud_hook",
                "systemui_idle_load_opt_hook",
                "usb_grant_25_hook",
                "usb_grant_non25_hook"
        ));
        for (int index = 0; index < contracts.length(); index++) {
            JSONObject contract = contracts.getJSONObject(index);
            assertTrue(contract.get("highRisk") instanceof Boolean);
            assertTrue(variants.add(contract.getString("featureId") + "\n"
                    + contract.getString("variantId")));
            JSONObject compatibility = contract.getJSONObject("compatibility");
            JSONArray displays = compatibility.getJSONArray("displayIds");
            JSONArray versions = compatibility.getJSONArray("systemVersionCodes");
            boolean previewDisplay = displays.length() == 1
                    && "PREVIEW_ANY".equals(displays.getString(0));
            boolean previewSystemVersion = versions.length() == 1
                    && "PREVIEW_ANY".equals(versions.getString(0));
            assertTrue(previewDisplay == previewSystemVersion);
            Set<String> plans = new HashSet<>();
            JSONArray planValues = contract.getJSONArray("plans");
            for (int planIndex = 0; planIndex < planValues.length(); planIndex++) {
                JSONObject plan = planValues.getJSONObject(planIndex);
                assertFalse(plan.getString("scriptId"),
                        forbiddenSharedRuntimeScripts.contains(plan.getString("scriptId")));
                assertTrue(plans.add(plan.getString("planId")));
                planIds.add(plan.getString("planId"));
                assets.add(plan.getString("scriptId"));
            }
        }
        // Debug 变体会额外开放 F510S 的 avm_speed_unlock，契约、变体与脚本资产各多一条。
        // EQ100 的 avm_speed_unlock 已下线（该车型退出由 com.dji.autoivi 独立控制，无法拦截）。
        int debugExtra = BuildConfig.DEBUG ? 1 : 0;
        assertEquals(158 + debugExtra, contracts.length());
        assertEquals(158 + debugExtra, variants.size());
        assertEquals(82, planIds.size());
        assertEquals(172 + debugExtra, assets.size());

        boolean foundF520M0Hvac = false;
        boolean foundF520M0AdvancedAudio = false;
        boolean foundF520M0ThirdPartyMusic = false;
        boolean foundF520M0Navbar = false;
        boolean foundF520M0ChargePopup = false;
        boolean foundF520M0Gesture = false;
        boolean foundF520M0OriginalLauncher = false;
        boolean foundF520M0Sidebar = false;
        boolean foundF520M0Home = false;
        boolean foundF520M0Floating = false;
        boolean foundF520M0Traffic = false;
        boolean foundF520M0LogAccess = false;
        boolean foundF520M0Usb = false;
        boolean foundF520M0LyraTips = false;
        boolean foundF520M0LyraSuppress = false;
        boolean foundF520M0PowerOff = false;
        for (int index = 0; index < contracts.length(); index++) {
            JSONObject contract = contracts.getJSONObject(index);
            if (!"huaqin_f520m0".equals(contract.getString("variantId"))) continue;
            String featureId = contract.getString("featureId");
            JSONObject compatibility = contract.getJSONObject("compatibility");
            assertEquals("HUAQIN", compatibility.getJSONArray("models").getString(0));
            assertEquals(33, compatibility.getJSONArray("sdkInts").getInt(0));
            assertEquals("TQ3A.230805.001.S1",
                    compatibility.getJSONArray("displayIds").getString(0));
            assertEquals("230805001",
                    compatibility.getJSONArray("systemVersionCodes").getString(0));
            if ("advanced_audio".equals(featureId)) {
                foundF520M0AdvancedAudio = true;
                assertEquals("f520m0_advanced_audio_mode",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("hvac_popup_hook".equals(featureId)) {
                foundF520M0Hvac = true;
                assertEquals("hvac_popup_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("home_button_hook".equals(featureId)) {
                foundF520M0Home = true;
                assertEquals("home_button_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("floating_activityview_hook".equals(featureId)) {
                foundF520M0Floating = true;
                JSONArray plans = contract.getJSONArray("plans");
                assertEquals("activityview_permission_f520m_hook",
                        plans.getJSONObject(0).getString("scriptId"));
                assertEquals("system_alert_activityview_huaqin_hook",
                        plans.getJSONObject(1).getString("scriptId"));
            } else if ("original_launcher_hook".equals(featureId)) {
                foundF520M0OriginalLauncher = true;
                assertEquals("original_launcher_f520m0_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("systemui_sidebar_config_hook".equals(featureId)) {
                foundF520M0Sidebar = true;
                assertEquals("systemui_sidebar_f520m0_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("systemui_traffic_signal_f511s_hook".equals(featureId)) {
                foundF520M0Traffic = true;
                assertEquals("systemui_traffic_signal_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("log_access_hook".equals(featureId)) {
                foundF520M0LogAccess = true;
                assertEquals("log_access_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("usb_grant_hook".equals(featureId)) {
                foundF520M0Usb = true;
                assertEquals("usb_grant_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("lyra_tips_hook".equals(featureId)) {
                foundF520M0LyraTips = true;
                assertEquals("lyra_tips_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("lyra_suppress_hook".equals(featureId)) {
                foundF520M0LyraSuppress = true;
                assertEquals("lyra_suppress_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("poweroff_block_hook".equals(featureId)) {
                foundF520M0PowerOff = true;
                assertEquals("poweroff_block_f520m_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("systemui_third_party_music_hook".equals(featureId)) {
                foundF520M0ThirdPartyMusic = true;
                assertEquals("systemui_third_party_music_f520m0_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("systemui_navbar_white_hook".equals(featureId)) {
                foundF520M0Navbar = true;
                assertEquals("systemui_navbar_white_f520m0_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("systemui_charge_popup_block_hook".equals(featureId)) {
                foundF520M0ChargePopup = true;
                assertEquals("systemui_charge_popup_block_f520m0_hook",
                        contract.getJSONArray("plans").getJSONObject(0).getString("scriptId"));
            } else if ("fullscreen_gesture_hook".equals(featureId)) {
                foundF520M0Gesture = true;
                JSONArray plans = contract.getJSONArray("plans");
                assertEquals("systemui_fullscreen_gesture_f520m0_hook",
                        plans.getJSONObject(0).getString("scriptId"));
                assertEquals(1, plans.length());
            }
        }
        assertTrue("缺少 F520M0 高级音效契约", foundF520M0AdvancedAudio);
        assertTrue("缺少 F520M0 空调弹窗契约", foundF520M0Hvac);
        assertTrue("缺少 F520M0 主页键契约", foundF520M0Home);
        assertTrue("缺少 F520M0 悬浮画中画契约", foundF520M0Floating);
        assertTrue("缺少 F520M0 原桌面三方应用契约", foundF520M0OriginalLauncher);
        assertTrue("缺少 F520M0 侧栏定制契约", foundF520M0Sidebar);
        assertTrue("缺少 F520M0 4G 信号契约", foundF520M0Traffic);
        assertTrue("缺少 F520M0 日志访问契约", foundF520M0LogAccess);
        assertTrue("缺少 F520M0 USB 授权契约", foundF520M0Usb);
        assertTrue("缺少 F520M0 小菱提示契约", foundF520M0LyraTips);
        assertTrue("缺少 F520M0 压制小菱契约", foundF520M0LyraSuppress);
        assertTrue("缺少 F520M0 下电提醒契约", foundF520M0PowerOff);
        assertTrue("缺少 F520M0 三方音乐契约", foundF520M0ThirdPartyMusic);
        assertTrue("缺少 F520M0 底栏主题契约", foundF520M0Navbar);
        assertTrue("缺少 F520M0 充电弹窗契约", foundF520M0ChargePopup);
        assertTrue("缺少 F520M0 全屏手势契约", foundF520M0Gesture);

        // 契约引用的脚本必须都来自构建清单，防止目录与 manifest 漂移。
        Path manifestPath = Paths.get(System.getProperty("user.dir"))
                .resolve("../../tools/frida-agent/hooks.manifest.json").normalize();
        JSONObject manifest = new JSONObject(new String(
                Files.readAllBytes(manifestPath), StandardCharsets.UTF_8));
        JSONArray hooks = manifest.getJSONArray("hooks");
        Set<String> manifestHooks = new HashSet<>();
        for (int index = 0; index < hooks.length(); index++) {
            manifestHooks.add(hooks.getJSONObject(index).getString("id"));
        }
        for (String script : assets) {
            assertTrue("manifest 缺少脚本: " + script, manifestHooks.contains(script));
        }

        String output = System.getenv("SUPERLINGFANS_CONTRACT_OUTPUT");
        if (output != null && !output.trim().isEmpty()) {
            Path path = Paths.get(output);
            Files.createDirectories(path.getParent());
            Files.write(path, (source + "\n").getBytes(StandardCharsets.UTF_8));
        }
    }
}
