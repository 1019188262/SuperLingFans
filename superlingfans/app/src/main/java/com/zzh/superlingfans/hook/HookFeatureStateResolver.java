package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import java.util.function.BooleanSupplier;

/** Resolves desired values, behavior implementations and user-facing feature state. */
final class HookFeatureStateResolver {
    interface ProfileProvider {
        VehicleProfileResolver.Profile currentProfile();
    }

    private static final String FULLSCREEN_GESTURE_ID = "fullscreen_gesture_hook";

    private final HookEnginePreferenceStore preferenceStore;
    private final HookFeatureBehaviorRegistry behaviorRegistry;
    private final HookRuntimeTransport transport;
    private final ProfileProvider profileProvider;
    private final BooleanSupplier desiredStateGate;

    HookFeatureStateResolver(@NonNull HookEnginePreferenceStore preferenceStore,
                             @NonNull HookFeatureBehaviorRegistry behaviorRegistry,
                             @NonNull HookRuntimeTransport transport,
                             @NonNull ProfileProvider profileProvider,
                             @NonNull BooleanSupplier desiredStateGate) {
        this.preferenceStore = preferenceStore;
        this.behaviorRegistry = behaviorRegistry;
        this.transport = transport;
        this.profileProvider = profileProvider;
        this.desiredStateGate = desiredStateGate;
    }

    boolean isDesiredEnabled(@NonNull String featureId) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        return feature != null && desiredEnabled(feature, desiredValue(feature));
    }

    boolean desiredEnabled(@NonNull HookCatalog.Feature feature,
                           @NonNull String selected) {
        return desiredStateGate.getAsBoolean() && desiredIntentEnabled(feature, selected);
    }

    boolean desiredIntentEnabled(@NonNull HookCatalog.Feature feature,
                                 @NonNull String selected) {
        return hasIndependentConfigToggle(feature)
                ? preferenceStore.isEnabled(feature.id)
                : behavior(feature).desiredEnabled(selected);
    }

    boolean requiresFeatureReconciliation(@NonNull HookCatalog.Feature feature,
                                          @NonNull String selected) {
        if (!desiredStateGate.getAsBoolean()) return false;
        return hasIndependentConfigToggle(feature)
                ? desiredEnabled(feature, selected)
                : behavior(feature).requiresReconciliation(selected);
    }

    boolean isManagedDesired(@NonNull HookCatalog.Feature feature) {
        return requiresFeatureReconciliation(feature, desiredValue(feature));
    }

    @NonNull
    HookFeatureBehavior behavior(@NonNull HookCatalog.Feature feature) {
        return behaviorRegistry.get(effectiveBehaviorKey(feature));
    }

    @NonNull
    String effectiveBehaviorKey(@NonNull HookCatalog.Feature feature) {
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        HookCatalog.Variant variant = profile == null ? null : feature.resolve(profile);
        return variant != null && variant.behaviorKey != null
                ? variant.behaviorKey : feature.behaviorKey;
    }

    @NonNull
    String desiredValue(@NonNull HookCatalog.Feature feature) {
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        HookCatalog.Variant variant = profile == null ? null : feature.resolve(profile);
        String defaultValue = variant != null && variant.defaultValue != null
                ? variant.defaultValue : feature.defaultValue;
        return preferenceStore.resolveDesiredValue(
                feature, effectiveBehaviorKey(feature), defaultValue, behavior(feature));
    }

    boolean hasIndependentConfigToggle(@NonNull HookCatalog.Feature feature) {
        String controlType = effectiveControlType(feature);
        return "gesture_config_dialog".equals(controlType)
                || "ordered_items_dialog".equals(controlType)
                || "toggle_options_dialog".equals(controlType)
                || "toggle_mode_selector".equals(controlType);
    }

    static boolean primaryHotDisableCoversAuxiliaryPlans(@NonNull HookCatalog.Feature feature) {
        String featureId = feature.id;
        return isSidebarConfig(feature)
                || "wifi_auto_recovery_hook".equals(featureId)
                || "steering_key_hook".equals(featureId)
                || "fullscreen_gesture_hook".equals(featureId);
    }

    @NonNull
    String effectiveControlType(@NonNull HookCatalog.Feature feature) {
        VehicleProfileResolver.Profile profile = profileProvider.currentProfile();
        HookCatalog.Variant variant = profile == null ? null : feature.resolve(profile);
        return variant != null && variant.controlType != null
                ? variant.controlType : feature.controlType;
    }

    boolean isConfigurable(@NonNull HookCatalog.Feature feature) {
        String controlType = effectiveControlType(feature);
        return "mode_selector".equals(controlType)
                || "toggle_mode_selector".equals(controlType)
                || "multi_select_dialog".equals(controlType)
                || "topbar_config_dialog".equals(controlType)
                || "app_select_dialog".equals(controlType)
                || "navi_options_dialog".equals(controlType)
                || "gesture_config_dialog".equals(controlType)
                || "ordered_items_dialog".equals(controlType)
                || "toggle_options_dialog".equals(controlType)
                || "range_slider".equals(controlType);
    }

    @NonNull
    HookFeatureReadback currentActual(@NonNull HookCatalog.Feature feature) {
        return isConfigurable(feature) ? behavior(feature).readActual(transport)
                : HookFeatureReadback.empty();
    }

    @NonNull
    String appliedMessage(@NonNull HookCatalog.Feature feature,
                          @NonNull String value) {
        if (isWifiAutoRecovery(feature)) return "扫描间隔已设为 " + value + " 秒";
        if (isFullscreenGesture(feature)) return "全屏手势设置已应用";
        if (isSidebarConfig(feature)) return "侧栏设置已应用";
        if (isFloatingActivityView(feature)) {
            return "嵌入小窗已启用";
        }
        if (isTopbarConfig(feature)) return "顶栏设置已应用";
        if (!isAdvancedAudio(feature)) return "设置已应用";
        if ("dts".equals(value)) return "DTS 已应用";
        if ("akm_3d".equals(value)) return "AKM 3D 已应用";
        if ("arkamys".equals(value)) return "Arkamys 已应用";
        return "advanced_audio_f511s".equals(effectiveBehaviorKey(feature))
                ? "已关闭" : "已恢复原车状态";
    }

    @NonNull
    HookCatalog.FeatureStatus configuredStatus(
            @NonNull HookCatalog.Feature feature,
            @NonNull String state,
            @NonNull String message,
            @NonNull String selected,
            @NonNull HookFeatureReadback actual,
            @NonNull HookFeatureBehavior behavior) {
        return new HookCatalog.FeatureStatus(state, message, desiredEnabled(feature, selected),
                selected, actual.value, "APPLYING".equals(state), behavior.restoreAvailable(),
                actual.label, stateLabel(state, message));
    }

    @NonNull
    static String disabledMessage(@NonNull HookCatalog.Feature feature) {
        return isAdvancedAudio(feature) ? "已恢复原车状态" : "已关闭";
    }

    @NonNull
    static String readbackUnavailableMessage(@NonNull HookCatalog.Feature feature) {
        if (isWifiAutoRecovery(feature)) return "无法读取扫描间隔";
        if (isFullscreenGesture(feature)) return "无法读取全屏手势设置";
        if (isSidebarConfig(feature)) return "无法读取侧栏设置";
        if (isFloatingActivityView(feature)) return "无法读取当前运行方式";
        if (isAdvancedAudio(feature)) return "无法读取原车音效";
        return isTopbarConfig(feature) ? "无法读取当前顶栏设置" : "无法读取当前设置";
    }

    @NonNull
    static String updateFailurePrefix(@NonNull HookCatalog.Feature feature) {
        if (isWifiAutoRecovery(feature)) return "未能更新扫描间隔：";
        if (isFullscreenGesture(feature)) return "未能更新全屏手势设置：";
        if (isSidebarConfig(feature)) return "未能更新侧栏设置：";
        if (isFloatingActivityView(feature)) return "未能更新运行方式：";
        if (isAdvancedAudio(feature)) return "未能更新音效参数：";
        return isTopbarConfig(feature) ? "未能更新顶栏设置：" : "未能更新设置：";
    }

    @NonNull
    static String readbackMismatchMessage(@NonNull HookCatalog.Feature feature) {
        if (isWifiAutoRecovery(feature)) return "扫描间隔回读不一致";
        if (isFullscreenGesture(feature)) return "全屏手势设置回读不一致";
        if (isSidebarConfig(feature)) return "侧栏设置回读不一致";
        if (isFloatingActivityView(feature)) return "运行方式回读不一致";
        if (isAdvancedAudio(feature)) return "原车音效回读不一致";
        return isTopbarConfig(feature) ? "顶栏设置回读不一致" : "设置回读不一致";
    }

    @NonNull
    static String stateLabel(@NonNull String state, @NonNull String message) {
        if ("RUNNING".equals(state)) return "已启用";
        if ("DISABLED".equals(state)) return "已关闭".equals(message) ? "已关闭" : "原车状态";
        if ("APPLYING".equals(state)) return "正在应用";
        if ("RESTARTING".equals(state)) return "正在重启原车功能";
        if ("CLEARING".equals(state)) return "正在清除";
        if ("RESTART_FAILED".equals(state)) return "重启失败";
        if ("CLEAR_FAILED".equals(state)) return "清除失败";
        if ("REAPPLY_REQUIRED".equals(state)) return "需要重新应用";
        if ("VERIFICATION_FAILED".equals(state)) return "状态未确认";
        if ("FAILED".equals(state)) return "未能应用";
        return message;
    }

    static boolean isAdvancedAudio(@NonNull HookCatalog.Feature feature) {
        return "advanced_audio".equals(feature.id);
    }

    private static boolean isFullscreenGesture(@NonNull HookCatalog.Feature feature) {
        return FULLSCREEN_GESTURE_ID.equals(feature.id);
    }

    private static boolean isFloatingActivityView(@NonNull HookCatalog.Feature feature) {
        return "floating_activityview_hook".equals(feature.id);
    }

    private static boolean isSidebarConfig(@NonNull HookCatalog.Feature feature) {
        return "systemui_sidebar_config_hook".equals(feature.id);
    }

    private static boolean isTopbarConfig(@NonNull HookCatalog.Feature feature) {
        return "systemui_topbar_config_hook".equals(feature.id);
    }

    private static boolean isWifiAutoRecovery(@NonNull HookCatalog.Feature feature) {
        return "wifi_auto_recovery_hook".equals(feature.id);
    }

}
