package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for steering controls and Xiaoling voice behavior. */
final class HookSteeringVoicePlans {
    private HookSteeringVoicePlans() {
    }

    static final HookPlan HOME_BUTTON_HUAQIN = plan(
            "home_button_huaqin_hook", "system_server")
            .props("debug.lf.home_button_hook_state", "debug.lf.home_button_hook_pid",
                    "debug.lf.home_button_hook_version")
            .mode("debug.lf.home_button_hook_mode", "huaqin")
            .hotDisable("debug.lf.home_button_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan HOME_BUTTON_F520M = plan(
            "home_button_f520m_hook", "system_server")
            .props("debug.lf.home_button_f520m_hook_state",
                    "debug.lf.home_button_f520m_hook_pid",
                    "debug.lf.home_button_f520m_hook_version")
            .mode("debug.lf.home_button_f520m_hook_mode", "f520m")
            .hotDisable("debug.lf.home_button_hook_enabled", "1", "0")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=f520m")
            .forbidsOutput("fatal error=", "phone_window_manager_unavailable")
            .waiting("等待系统服务")
            .build();
    static final HookPlan HOME_BUTTON_F510S = plan(
            "home_button_f510s_hook", "system_server")
            .props("debug.lf.home_button_hook_state", "debug.lf.home_button_hook_pid",
                    "debug.lf.home_button_hook_version")
            .mode("debug.lf.home_button_hook_mode", "f510s")
            .hotDisable("debug.lf.home_button_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan HOME_BUTTON_F410S = plan(
            "home_button_f410s_hook", "system_server")
            .props("debug.lf.home_button_hook_state", "debug.lf.home_button_hook_pid",
                    "debug.lf.home_button_hook_version")
            .mode("debug.lf.home_button_hook_mode", "f410s")
            .profile("debug.lf.home_button_hook_profile", "F410S")
            .hotDisable("debug.lf.home_button_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=f410s profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "hook_target_unavailable",
                    "fatal error=")
            .build();
    static final HookPlan HOME_BUTTON_F510C = plan(
            "home_button_f510c_hook", "system_server")
            .props("debug.lf.home_button_hook_state", "debug.lf.home_button_hook_pid",
                    "debug.lf.home_button_hook_version")
            .mode("debug.lf.home_button_hook_mode", "f510c")
            .hotDisable("debug.lf.home_button_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .build();
    static final HookPlan STEERING_F510S = plan(
            "steering_key_f510s_hook", "system_server")
            .props("debug.lf.steering_hook_state", "debug.lf.steering_hook_pid",
                    "debug.lf.steering_hook_version")
            .hotDisable("debug.lf.steering_hook_enabled", "1", "0")
            .waiting("等待系统服务")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ target=system_server")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "hook_target_unavailable",
                    "fatal error=")
            .build();
    static final HookPlan STEERING_F510C = steeringKeyPlan(
            "steering_key_f510c_hook", "F510C");
    static final HookPlan STEERING_F410S = steeringKeyPlan(
            "steering_key_f410s_hook", "F410S");
    static final HookPlan STEERING_EQ100 = steeringKeyPlan(
            "steering_key_eq100_hook", "EQ100");
    static final HookPlan STEERING_EQ100L = steeringKeyPlan(
            "steering_key_eq100l_hook", "EQ100L");
    static final HookPlan STEERING_BINGO = steeringKeyPlan(
            "steering_key_bingo_hook", "BINGO_SERIES");
    static final HookPlan STEERING_E260S = steeringKeyPlan(
            "steering_key_e260s_hook", "E260S");

    static final HookPlan STEERING_HUAQIN_HARDKEY = plan(
            "steering_wheel_hardkey_hook", "com.sgmw.daemon")
            .props("debug.lf.steering_hook_state", "debug.lf.steering_hook_pid",
                    "debug.lf.steering_hook_version")
            .runtimeContractMode("steering-hardkey-v17-upstream-state-machine")
            .hotDisable("debug.lf.steering_hook_enabled", "1", "0")
            .waiting("等待原车按键服务")
            .build();
    static final HookPlan STEERING_HUAQIN_VOICE = plan(
            "steering_voice_key_carinput_hook", "com.android.car")
            .props("debug.lf.steering_voice_hook_state", "debug.lf.steering_voice_hook_pid",
                    "debug.lf.steering_voice_hook_version")
            .runtimeContractMode("steering-hardkey-v14-sequence-cache")
            .waiting("等待方向盘语音服务")
            .optional()
            .build();
    static final HookPlan VOICE_CAMP_HUAQIN = plan(
            "voice_camp_page_block_hook", "com.sgmw.voice_engine",
            "com.sgmw.vehiclesettings", "com.sgmw.scene")
            .props("debug.lf.voice_camp_hook_state", "debug.lf.voice_camp_hook_pid",
                    "debug.lf.voice_camp_hook_version")
            .hotDisable("debug.lf.voice_camp_block", "1", "0")
            .allRunningTargets()
            .waiting("等待小菱语音")
            .build();
    static final HookPlan VOICE_NAVI_REDIRECT_F410S = plan(
            "voice_navi_redirect_f410s_hook", "com.sgmw.voice_engine")
            .observedProcesses("com.autonavi.amapauto")
            .props("debug.lf.voice_navi_f410s_state", "debug.lf.voice_navi_f410s_pid",
                    "debug.lf.voice_navi_f410s_version")
            .hotDisable("debug.lf.voice_navi_f410s_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_NAVI_REDIRECT_F510S = plan(
            "voice_navi_redirect_f510s_hook", "com.sgmw.voice_engine")
            .observedProcesses("com.autonavi.amapauto")
            .props("debug.lf.voice_navi_state", "debug.lf.voice_navi_pid",
                    "debug.lf.voice_navi_version")
            .hotDisable("debug.lf.voice_navi_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_NAVI_REDIRECT_F510C = plan(
            "voice_navi_redirect_f510c_hook", "com.desay_svautomotive.voice_engine")
            .observedProcesses("com.autonavi.amapauto")
            .props("debug.lf.voice_navi_f510c_state", "debug.lf.voice_navi_f510c_pid",
                    "debug.lf.voice_navi_f510c_version")
            .hotDisable("debug.lf.voice_navi_f510c_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_NAVI_REDIRECT_EQ100 = plan(
            "voice_navi_redirect_eq100_hook", "com.desay_svautomotive.voice_engine")
            .observedProcesses("com.autonavi.amapauto")
            .props("debug.lf.voice_navi_eq100_state", "debug.lf.voice_navi_eq100_pid",
                    "debug.lf.voice_navi_eq100_version")
            .runtimeContractMode("eq100")
            .hotDisable("debug.lf.voice_navi_eq100_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_NAVI_REDIRECT_EQ100L = plan(
            "voice_navi_redirect_eq100l_hook", "com.desay_svautomotive.voice_engine")
            .observedProcesses("com.autonavi.amapauto")
            .props("debug.lf.voice_navi_eq100_state", "debug.lf.voice_navi_eq100_pid",
                    "debug.lf.voice_navi_eq100_version")
            .runtimeContractMode("eq100l")
            .hotDisable("debug.lf.voice_navi_eq100_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();

    static final HookPlan VOICE_NAVI_REDIRECT_HUAQIN = plan(
            "voice_navi_redirect_huaqin_hook", "com.sgmw.voice_engine")
            .observedProcesses("com.autonavi.amapauto")
            .props("debug.lf.voice_navi_huaqin_state", "debug.lf.voice_navi_huaqin_pid",
                    "debug.lf.voice_navi_huaqin_version")
            .hotDisable("debug.lf.voice_navi_huaqin_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=13",
                    "installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan LYRA_TIPS_HUAQIN = plan(
            "lyra_tips_huaqin_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "huaqin")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_F520M = plan(
            "lyra_tips_f520m_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_f520m_hook_state",
                    "debug.lf.lyra_tips_f520m_hook_pid",
                    "debug.lf.lyra_tips_f520m_hook_version")
            .mode("debug.lf.lyra_tips_f520m_hook_mode", "f520m")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=f520m")
            .forbidsOutput("fatal error=", "java_bridge_loaded_but_vm_unavailable")
            .build();
    static final HookPlan LYRA_TIPS_F510S = plan(
            "lyra_tips_f510s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "f510s")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_F410S = plan(
            "lyra_tips_f410s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "f410s")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_BINGO = plan(
            "lyra_tips_bingo_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "bingo")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_E260S = plan(
            "lyra_tips_e260s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "e260s")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_LEGACY_F510S = plan(
            "lyra_tips_legacy_f510s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "legacy_f510s")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_LEGACY_F410S = plan(
            "lyra_tips_legacy_f410s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "legacy_f410s")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_LEGACY_BINGO = plan(
            "lyra_tips_legacy_bingo_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "legacy_bingo")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_LEGACY_E260S = plan(
            "lyra_tips_legacy_e260s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "legacy_e260s")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan VOICE_THIRD_PARTY_APP_F510C = plan(
            "voice_third_party_app_launch_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.voice_app_hook_state", "debug.lf.voice_app_hook_pid",
                    "debug.lf.voice_app_hook_version")
            .hotDisable("debug.lf.voice_app_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_THIRD_PARTY_APP_F510S = plan(
            "voice_third_party_app_launch_f510s_hook", "com.sgmw.voice_engine")
            .props("debug.lf.voice_app_hook_state", "debug.lf.voice_app_hook_pid",
                    "debug.lf.voice_app_hook_version")
            .hotDisable("debug.lf.voice_app_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_THIRD_PARTY_APP_EQ100 = plan(
            "voice_third_party_app_launch_eq100_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.voice_app_eq100_hook_state", "debug.lf.voice_app_eq100_hook_pid",
                    "debug.lf.voice_app_eq100_hook_version")
            .hotDisable("debug.lf.voice_app_eq100_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=9",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan VOICE_THIRD_PARTY_APP_HUAQIN = plan(
            "voice_third_party_app_launch_huaqin_hook", "com.sgmw.voice_engine")
            .props("debug.lf.voice_app_huaqin_hook_state", "debug.lf.voice_app_huaqin_hook_pid",
                    "debug.lf.voice_app_huaqin_hook_version")
            .hotDisable("debug.lf.voice_app_huaqin_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal")
            .build();
    static final HookPlan LYRA_TIPS_F510C = plan(
            "lyra_tips_f510c_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "f510c")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_EQ100 = plan(
            "lyra_tips_eq100_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "eq100")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_TIPS_EQ100L = plan(
            "lyra_tips_eq100l_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.lyra_tips_hook_state", "debug.lf.lyra_tips_hook_pid",
                    "debug.lf.lyra_tips_hook_version")
            .mode("debug.lf.lyra_tips_hook_mode", "eq100l")
            .hotDisable("debug.lf.lyra_tips_hook_enabled", "1", "0")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_SUPPRESS_F510S = plan(
            "lyra_suppress_f510s_hook", "com.aispeech.lyra.daemon")
            .props("debug.lf.lyra_suppress_state", "debug.lf.lyra_suppress_pid",
                    "debug.lf.lyra_suppress_version")
            .mode("debug.lf.lyra_suppress_mode", "f510s")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_SUPPRESS_HUAQIN = plan(
            "lyra_suppress_huaqin_hook", "com.aispeech.lyra.daemon")
            .props("debug.lf.lyra_suppress_state", "debug.lf.lyra_suppress_pid",
                    "debug.lf.lyra_suppress_version")
            .mode("debug.lf.lyra_suppress_mode", "huaqin")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_SUPPRESS_F520M = plan(
            "lyra_suppress_f520m_hook", "com.aispeech.lyra.daemon")
            .props("debug.lf.lyra_suppress_f520m_state",
                    "debug.lf.lyra_suppress_f520m_pid",
                    "debug.lf.lyra_suppress_f520m_version")
            .mode("debug.lf.lyra_suppress_f520m_mode", "f520m")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .adoptableRuntime()
            .waiting("等待小菱语音")
            .requiresOutput("hooks_installed version=__LINGFANS_RUNTIME_VERSION__")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .build();
    static final HookPlan LYRA_SUPPRESS_F410S = plan(
            "lyra_suppress_f410s_hook", "com.aispeech.lyra.daemon")
            .props("debug.lf.lyra_suppress_state", "debug.lf.lyra_suppress_pid",
                    "debug.lf.lyra_suppress_version")
            .profile("debug.lf.lyra_suppress_profile", "F410S")
            .mode("debug.lf.lyra_suppress_mode", "f410s")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .requiresOutput(
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F410S")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_SUPPRESS_F510C = plan(
            "lyra_suppress_f510c_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.lyra_suppress_state", "debug.lf.lyra_suppress_pid",
                    "debug.lf.lyra_suppress_version")
            .mode("debug.lf.lyra_suppress_mode", "f510c")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_SUPPRESS_EQ100 = plan(
            "lyra_suppress_eq100_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.lyra_suppress_state", "debug.lf.lyra_suppress_pid",
                    "debug.lf.lyra_suppress_version")
            .mode("debug.lf.lyra_suppress_mode", "eq100")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .waiting("等待小菱语音")
            .build();
    static final HookPlan LYRA_SUPPRESS_EQ100L = plan(
            "lyra_suppress_eq100l_hook", "com.desay_svautomotive.voice_engine")
            .props("debug.lf.lyra_suppress_state", "debug.lf.lyra_suppress_pid",
                    "debug.lf.lyra_suppress_version")
            .mode("debug.lf.lyra_suppress_mode", "eq100l")
            .hotDisable("debug.lf.lyra_suppress_action", "enable", "disable")
            .healthyStates("suppressed", "suppressed_after_background",
                    "foreground_restored", "resuppress_pending", "installed")
            .waiting("等待小菱语音")
            .build();

    static final HookPlan VOICE_NAVI_REDIRECT_BINGO = plan(
            "voice_navi_redirect_bingo_hook", "com.sgmw.voice_engine")
            .props("debug.lf.voice_navi_bingo_state", "debug.lf.voice_navi_bingo_pid",
                    "debug.lf.voice_navi_bingo_version")
            .mode("debug.lf.voice_navi_bingo_mode", "bingo")
            .hotDisable("debug.lf.voice_navi_bingo_enabled", "1", "0")
            .diagnosticTag("LF_VOICE_NAVI_BINGO")
            .waiting("等待小菱语音")
            .requiresOutput("java_available android=",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=bingo")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal error=")
            .build();
    static final HookPlan PSMAP_SUPPRESS_BINGO = plan(
            "psmap_suppress_bingo_hook", "com.sgmw.psmap", "com.desaysv.psmap")
            // targetProcesses 变了会让计算出的 contract id 变化，而 local_hooks.json 里的
            // runtimeContractId 是静态的，必须显式覆盖成同一个，否则整组脚本解析不到（plans=0）
            .contractIds("plan.psmap_suppress", "runtime.psmap_suppress.ee6f5baa0baddeff")
            .props("debug.lf.psmap_suppress_state", "debug.lf.psmap_suppress_pid",
                    "debug.lf.psmap_suppress_version")
            .mode("debug.lf.psmap_suppress_mode", "bingo")
            .hotDisable("debug.lf.psmap_suppress_enabled", "1", "0")
            .diagnosticTag("LF_PSMAP_SUPPRESS_BINGO")
            .optional()
            .waiting("等待原车地图")
            .requiresOutput("java_available android=",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=bingo")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal error=")
            .build();

    /**
     * Android 9 通用方向盘按键：脚本实现与挂点完全一致，只有车型 profile 不同。
     * 运行时写 profile 属性，回读时用它核对注入的确实是当前车型的脚本。
     */
    @NonNull
    private static HookPlan steeringKeyPlan(@NonNull String scriptId,
                                            @NonNull String profile) {
        return plan(scriptId, "system_server")
                .props("debug.lf.steering_hook_state", "debug.lf.steering_hook_pid",
                        "debug.lf.steering_hook_version")
                .profile("debug.lf.steering_hook_profile", profile)
                .hotDisable("debug.lf.steering_hook_enabled", "1", "0")
                .waiting("等待系统服务")
                .requiresOutput("java_available android=9",
                        "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ target=system_server")
                .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "hook_target_unavailable",
                        "fatal error=")
                .build();
    }
}
