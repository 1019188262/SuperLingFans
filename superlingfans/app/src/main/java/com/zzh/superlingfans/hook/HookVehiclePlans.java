package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookPlanFactory.plan;

import com.zzh.superlingfans.hook.HookCatalog.HookPlan;

/** Hook plans for vehicle functions and status. */
final class HookVehiclePlans {
    private HookVehiclePlans() {
    }

    static final HookPlan ADVANCED_AUDIO_HUAQIN = plan(
            "f511s_advanced_audio_mode", "com.sgmw.systemsettings")
            .props("debug.lf.advanced_audio_state", "debug.lf.advanced_audio_pid",
                    "debug.lf.advanced_audio_version")
            .mode("debug.lf.advanced_audio_mode", null)
            .healthyStates("running")
            .waiting("等待原车设置服务")
            .requiresOutput("java_available android=13", "advanced_audio_result success")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "advanced_audio_result failed")
            .build();
    static final HookPlan ADVANCED_AUDIO_F520M0 = plan(
            "f520m0_advanced_audio_mode", "com.sgmw.systemsettings")
            .props("debug.lf.advanced_audio_f520m0_state",
                    "debug.lf.advanced_audio_f520m0_pid",
                    "debug.lf.advanced_audio_f520m0_version")
            .mode("debug.lf.advanced_audio_f520m0_mode", null)
            .healthyStates("running")
            .waiting("等待原车设置服务")
            .adoptableRuntime()
            .requiresOutput("java_available android=13", "advanced_audio_result success")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "advanced_audio_result failed")
            .build();
    static final HookPlan ADVANCED_AUDIO_F510S = plan(
            "f510s_advanced_audio_mode", "com.sgmw.lingos.setting")
            .props("debug.lf.f510s_advanced_audio_state", "debug.lf.f510s_advanced_audio_pid",
                    "debug.lf.f510s_advanced_audio_version")
            .mode("debug.lf.f510s_advanced_audio_mode", null)
            .waiting("等待原车设置")
            .requiresOutput("java_available android=9", "f510s_advanced_audio_result success",
                    "final_readback=matched")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable",
                    "f510s_advanced_audio_result failed")
            .build();
    static final HookPlan AVM_SPEED_UNLOCK_F510S = plan(
            "sgmw_launcher_avm_speed_unlock_f510s_hook", "com.sgmw.lingos.launcher")
            .props("debug.lf.avm_speed_unlock_state", "debug.lf.avm_speed_unlock_pid",
                    "debug.lf.avm_speed_unlock_version")
            .mode("debug.lf.avm_speed_unlock_mode", "f510s")
            .waiting("等待原车桌面")
            .build();
    static final HookPlan AVM_SPEED_UNLOCK_F510C = plan(
            "sgmw_inneravm_speed_unlock_f510c_hook", "com.desaysv.inneravmservice")
            .props("debug.lf.avm_speed_unlock_state", "debug.lf.avm_speed_unlock_pid",
                    "debug.lf.avm_speed_unlock_version")
            .mode("debug.lf.avm_speed_unlock_mode", "f510c_inneravm")
            .profile("debug.lf.avm_speed_unlock_profile", "F510C")
            .requiresOutput("java_available android=9",
                    "self_test_pass speed=99 callbacks=false,false",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=F510C")
            .forbidsOutput("target_mismatch", "java_bridge_loaded_but_vm_unavailable",
                    "install_failed")
            .waiting("等待全景原生服务")
            .build();
    static final HookPlan AVM_SPEED_UNLOCK_EQ100 = plan(
            "sgmw_inneravm_speed_unlock_eq100_hook", "com.desaysv.inneravmservice")
            .props("debug.lf.avm_speed_unlock_state", "debug.lf.avm_speed_unlock_pid",
                    "debug.lf.avm_speed_unlock_version")
            .mode("debug.lf.avm_speed_unlock_mode", "eq100_inneravm")
            .profile("debug.lf.avm_speed_unlock_profile", "EQ100")
            .requiresOutput("java_available android=9",
                    "self_test_pass speed=99 callbacks=false,false",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100")
            .forbidsOutput("target_mismatch", "java_bridge_loaded_but_vm_unavailable",
                    "install_failed")
            .waiting("等待全景原生服务")
            .build();
    static final HookPlan AVM_SPEED_UNLOCK_EQ100L = plan(
            "sgmw_inneravm_speed_unlock_eq100l_hook", "com.desaysv.inneravmservice")
            .props("debug.lf.avm_speed_unlock_state", "debug.lf.avm_speed_unlock_pid",
                    "debug.lf.avm_speed_unlock_version")
            .mode("debug.lf.avm_speed_unlock_mode", "eq100l_inneravm")
            .profile("debug.lf.avm_speed_unlock_profile", "EQ100L")
            .requiresOutput("java_available android=9",
                    "self_test_pass speed=99 callbacks=false,false",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=EQ100L")
            .forbidsOutput("target_mismatch", "java_bridge_loaded_but_vm_unavailable",
                    "install_failed")
            .waiting("等待全景原生服务")
            .build();

    static final HookPlan AVM_SPEED_UNLOCK_HUAQIN = plan(
            "sgmw_launcher_avm_speed_unlock_huaqin_hook", "dls_reverse_svr")
            .props("debug.lf.avm_speed_unlock_state", "debug.lf.avm_speed_unlock_pid",
                    "debug.lf.avm_speed_unlock_version")
            .mode("debug.lf.avm_speed_unlock_mode", "huaqin_dls")
            .profile("debug.lf.avm_speed_unlock_profile", "HUAQIN")
            .requiresOutput("hooks_installed version=__LINGFANS_RUNTIME_VERSION__ profile=HUAQIN")
            .forbidsOutput("target_mismatch", "signature_check_failed", "install_failed")
            .waiting("等待全景原生服务")
            .build();

    static final HookPlan REVERSE_LINE_BINGO = plan(
            "reverse_line_bingo_hook", "dls_reverse_svr")
            .contractIds("plan.reverse_line_bingo", "runtime.reverse_line_bingo.5f0c2e8a1b7d3c94")
            .props("debug.lf.reverse_line_hook_state", "debug.lf.reverse_line_hook_pid",
                    "debug.lf.reverse_line_hook_version")
            .mode("debug.lf.reverse_line_hook_mode", "bingo")
            .healthyStates("installed", "skipped")
            .diagnosticTag("LF_REVERSE_LINE_BINGO")
            .waiting("等待倒车影像服务")
            .build();

    static final HookPlan APA_MULTI_VIEW_F410S = plan(
            "apa_multi_view_f410s_hook", "com.dji.autoivi")
            .props("debug.lf.apa_multi_view_state", "debug.lf.apa_multi_view_pid",
                    "debug.lf.apa_multi_view_version")
            .mode("debug.lf.apa_multi_view_mode", "f410s")
            .profile("debug.lf.apa_multi_view_profile", "F410S")
            .requiresOutput("hooks_installed version=__LINGFANS_RUNTIME_VERSION__",
                    "hook_installed class=android.app.Activity")
            .forbidsOutput("java_bridge_loaded_but_vm_unavailable", "fatal error=")
            .waiting("等待智能泊车")
            .build();
    static final HookPlan HVAC_HUAQIN = plan(
            "hvac_popup_huaqin_hook", "com.car.sgmw.hvac")
            .props("debug.lf.hvac_popup_hook_state", "debug.lf.hvac_popup_hook_pid",
                    "debug.lf.hvac_popup_hook_version")
            .mode("debug.lf.hvac_popup_hook_mode", "huaqin")
            .waiting("等待原厂空调")
            .build();
    static final HookPlan HVAC_F520M = plan(
            "hvac_popup_f520m_hook", "com.car.sgmw.hvac")
            .props("debug.lf.hvac_popup_f520m_hook_state",
                    "debug.lf.hvac_popup_f520m_hook_pid",
                    "debug.lf.hvac_popup_f520m_hook_version")
            .mode("debug.lf.hvac_popup_f520m_hook_mode", "f520m")
            .waiting("等待原厂空调")
            .build();
    static final HookPlan HVAC_F510S = plan(
            "hvac_popup_f510s_hook", "com.sgmw.lingos.hvac")
            .props("debug.lf.hvac_popup_hook_state", "debug.lf.hvac_popup_hook_pid",
                    "debug.lf.hvac_popup_hook_version")
            .mode("debug.lf.hvac_popup_hook_mode", "f510s")
            .waiting("等待原厂空调")
            .build();
    static final HookPlan HVAC_F410S = plan(
            "hvac_popup_f410s_hook", "com.sgmw.lingos.hvac")
            .props("debug.lf.hvac_popup_hook_state", "debug.lf.hvac_popup_hook_pid",
                    "debug.lf.hvac_popup_hook_version")
            .mode("debug.lf.hvac_popup_hook_mode", "f410s")
            .waiting("等待原厂空调")
            .build();
    static final HookPlan HVAC_BINGO = plan(
            "hvac_popup_bingo_hook", "com.sgmw.lingos.hvac")
            .props("debug.lf.hvac_popup_hook_state", "debug.lf.hvac_popup_hook_pid",
                    "debug.lf.hvac_popup_hook_version")
            .mode("debug.lf.hvac_popup_hook_mode", "bingo")
            .waiting("等待原厂空调")
            .build();
    static final HookPlan HVAC_E260S = plan(
            "hvac_popup_e260s_hook", "com.sgmw.lingos.hvac")
            .props("debug.lf.hvac_popup_hook_state", "debug.lf.hvac_popup_hook_pid",
                    "debug.lf.hvac_popup_hook_version")
            .mode("debug.lf.hvac_popup_hook_mode", "e260s")
            .waiting("等待原厂空调")
            .build();
    static final HookPlan POWEROFF_HUAQIN = plan(
            "poweroff_block_huaqin_hook", "com.android.systemui")
            .props("debug.lf.poweroff_block_hook_state", "debug.lf.poweroff_block_hook_pid",
                    "debug.lf.poweroff_block_hook_version")
            .mode("debug.lf.poweroff_block_hook_mode", "huaqin")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan POWEROFF_F520M = plan(
            "poweroff_block_f520m_hook", "com.android.systemui")
            .props("debug.lf.poweroff_block_f520m_hook_state",
                    "debug.lf.poweroff_block_f520m_hook_pid",
                    "debug.lf.poweroff_block_f520m_hook_version")
            .mode("debug.lf.poweroff_block_f520m_hook_mode", "f520m")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .adoptableRuntime()
            .waiting("等待系统界面")
            .requiresOutput("java_available android=13",
                    "hooks_installed version=__LINGFANS_RUNTIME_VERSION__ mode=f520m")
            .forbidsOutput("fatal error=", "java_bridge_loaded_but_vm_unavailable")
            .build();
    static final HookPlan POWEROFF_EQ100 = plan(
            "poweroff_block_eq100_hook", "com.android.systemui")
            .props("debug.lf.poweroff_block_hook_state", "debug.lf.poweroff_block_hook_pid",
                    "debug.lf.poweroff_block_hook_version")
            .mode("debug.lf.poweroff_block_hook_mode", "eq100")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .waiting("等待系统界面")
            .build();
    static final HookPlan POWEROFF_EQ100L = plan(
            "poweroff_block_eq100l_hook", "com.sgmw.lingos.setting")
            .props("debug.lf.poweroff_block_hook_state", "debug.lf.poweroff_block_hook_pid",
                    "debug.lf.poweroff_block_hook_version")
            .mode("debug.lf.poweroff_block_hook_mode", "eq100l")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .waiting("等待原厂车辆设置")
            .build();
    static final HookPlan POWEROFF_F510S = plan(
            "poweroff_block_f510s_hook", "com.sgmw.lingos.vehiclesetting")
            .props("debug.lf.poweroff_block_hook_state", "debug.lf.poweroff_block_hook_pid",
                    "debug.lf.poweroff_block_hook_version")
            .mode("debug.lf.poweroff_block_hook_mode", "f510s")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .waiting("等待原厂车辆设置")
            .build();
    static final HookPlan POWEROFF_BINGO = plan(
            "poweroff_block_bingo_hook", "com.sgmw.lingos.vehiclesetting")
            .props("debug.lf.poweroff_block_hook_state", "debug.lf.poweroff_block_hook_pid",
                    "debug.lf.poweroff_block_hook_version")
            .mode("debug.lf.poweroff_block_hook_mode", "bingo")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .waiting("等待原厂车辆设置")
            .build();
    static final HookPlan POWEROFF_E260S = plan(
            "poweroff_block_e260s_hook", "com.sgmw.lingos.vehiclesetting")
            .props("debug.lf.poweroff_block_hook_state", "debug.lf.poweroff_block_hook_pid",
                    "debug.lf.poweroff_block_hook_version")
            .mode("debug.lf.poweroff_block_hook_mode", "e260s")
            .hotDisable("debug.lf.poweroff_block_hook_enabled", "1", "0")
            .waiting("等待原厂车辆设置")
            .build();
    static final HookPlan DOOR_STATE_HUAQIN = plan(
            "f511s_door_state_hook", "com.sgmw.vehiclesettings")
            .props("debug.lf.f511s_door_hook_state", "debug.lf.f511s_door_hook_pid",
                    "debug.lf.f511s_door_hook_version")
            .mode("debug.lf.f511s_door_hook_mode", "f511s_kind_reminder")
            .hotDisable("debug.lf.f511s_door_hook_enabled", "1", "0")
            .waiting("等待原厂车辆设置")
            .build();
}
