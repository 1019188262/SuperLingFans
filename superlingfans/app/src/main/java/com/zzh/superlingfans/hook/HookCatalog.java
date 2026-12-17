package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 超级菱粉的逻辑功能目录。
 *
 * <p>一个 {@link Feature} 对应一个用户可见功能；不同车型和系统版本只会解析出一个
 * {@link Variant}。脚本文件名、远端状态属性和目标进程均收口在变体中，界面不再把脚本
 * 变体当成独立功能展示。</p>
 */
public final class HookCatalog {
    public static final String UNKNOWN_MODEL = "UNKNOWN";
    static final String HUAQIN_MODEL = "HUAQIN";

    private interface VariantResolver {
        @Nullable
        Variant resolve(@NonNull VehicleProfileResolver.Profile profile);
    }

    /** 用户操作需要清理 Hook 时的生命周期范围。 */
    public enum LifecycleScope {
        PROCESS_RESTART("PROCESS_RESTART"),
        SYSTEM_SERVER_RESTART("SYSTEM_SERVER_RESTART"),
        BLUETOOTH_STACK_RESTART("BLUETOOTH_STACK_RESTART");

        @NonNull public final String jsonValue;

        LifecycleScope(@NonNull String jsonValue) {
            this.jsonValue = jsonValue;
        }
    }

    public static final class Feature {
        public final String id;
        public final String group;
        public final String title;
        public final String description;
        @NonNull public final HookFeaturePresentation presentation;
        public final boolean strongDependency;
        @NonNull public final String controlType;
        @NonNull public final String behaviorKey;
        @NonNull public final String defaultValue;
        @NonNull public final List<Option> options;
        @Nullable public final String rangeLabel;
        @Nullable public final String rangeUnit;
        private final VariantResolver resolver;

        private Feature(@NonNull String id,
                        @NonNull String group,
                        @NonNull String title,
                        @NonNull String description,
                        boolean strongDependency,
                        @NonNull String controlType,
                        @NonNull String behaviorKey,
                        @NonNull String defaultValue,
                        @NonNull List<Option> options,
                        @NonNull VariantResolver resolver) {
            this(id, group, title, description, strongDependency, controlType, behaviorKey,
                    defaultValue, options, null, null, resolver);
        }

        private Feature(@NonNull String id,
                        @NonNull String group,
                        @NonNull String title,
                        @NonNull String description,
                        boolean strongDependency,
                        @NonNull String controlType,
                        @NonNull String behaviorKey,
                        @NonNull String defaultValue,
                        @NonNull List<Option> options,
                        @Nullable String rangeLabel,
                        @Nullable String rangeUnit,
                        @NonNull VariantResolver resolver) {
            this.id = id;
            this.group = group;
            this.title = title;
            this.description = description;
            this.presentation = HookFeaturePresentations.require(id);
            this.strongDependency = strongDependency;
            this.controlType = controlType;
            this.behaviorKey = behaviorKey;
            this.defaultValue = defaultValue;
            this.options = Collections.unmodifiableList(options);
            this.rangeLabel = rangeLabel;
            this.rangeUnit = rangeUnit;
            this.resolver = resolver;
        }

        @Nullable
        public Variant resolve(@NonNull VehicleProfileResolver.Profile profile) {
            Variant variant = resolver.resolve(profile);
            if (variant == null) return null;
            if (HookVariantSupport.isF520M0(profile)
                    && !HookVariantSupport.hasF520mPlan(variant)) {
                return null;
            }
            return variant;
        }
    }

    public static final class Option {
        @NonNull public final String value;
        @NonNull public final String label;
        @NonNull public final String group;

        Option(@NonNull String value, @NonNull String label, @NonNull String group) {
            this.value = value;
            this.label = label;
            this.group = group;
        }
    }

    /** 当前车机选择出的唯一脚本变体，辅助计划仅用于同一功能的补充注入。 */
    public static final class Variant {
        @NonNull
        public final HookPlan primaryPlan;
        @NonNull
        public final List<HookPlan> auxiliaryPlans;
        @Nullable public final String controlType;
        @Nullable public final String behaviorKey;
        @Nullable public final String description;
        @Nullable public final String defaultValue;
        @Nullable public final String initialValue;
        @Nullable public final List<Option> options;
        @Nullable public final String rangeLabel;
        @Nullable public final String rangeUnit;

        Variant(@NonNull HookPlan primaryPlan,
                        @NonNull HookPlan... auxiliaryPlans) {
            this(primaryPlan, null, null, null, null, null, auxiliaryPlans);
        }

        Variant(@NonNull HookPlan primaryPlan,
                        @Nullable String behaviorKey,
                        @Nullable String description,
                        @Nullable String defaultValue,
                        @Nullable List<Option> options,
                        @NonNull HookPlan... auxiliaryPlans) {
            this(primaryPlan, null, behaviorKey, description, defaultValue,
                    defaultValue, options, null, null, auxiliaryPlans);
        }

        Variant(@NonNull HookPlan primaryPlan,
                        @Nullable String behaviorKey,
                        @Nullable String description,
                        @Nullable String defaultValue,
                        @Nullable String initialValue,
                        @Nullable List<Option> options,
                        @NonNull HookPlan... auxiliaryPlans) {
            this(primaryPlan, null, behaviorKey, description, defaultValue,
                    initialValue, options, null, null, auxiliaryPlans);
        }

        Variant(@NonNull HookPlan primaryPlan,
                        @Nullable String controlType,
                        @Nullable String behaviorKey,
                        @Nullable String description,
                        @Nullable String defaultValue,
                        @Nullable String initialValue,
                        @Nullable List<Option> options,
                        @NonNull HookPlan... auxiliaryPlans) {
            this(primaryPlan, controlType, behaviorKey, description, defaultValue, initialValue,
                    options, null, null, auxiliaryPlans);
        }

        Variant(@NonNull HookPlan primaryPlan,
                        @Nullable String controlType,
                        @Nullable String behaviorKey,
                        @Nullable String description,
                        @Nullable String defaultValue,
                        @Nullable String initialValue,
                        @Nullable List<Option> options,
                        @Nullable String rangeLabel,
                        @Nullable String rangeUnit,
                        @NonNull HookPlan... auxiliaryPlans) {
            this.primaryPlan = primaryPlan;
            this.auxiliaryPlans = Collections.unmodifiableList(Arrays.asList(auxiliaryPlans));
            this.controlType = controlType;
            this.behaviorKey = behaviorKey;
            this.description = description;
            this.defaultValue = defaultValue;
            this.initialValue = initialValue;
            this.options = options == null ? null : Collections.unmodifiableList(options);
            this.rangeLabel = rangeLabel;
            this.rangeUnit = rangeUnit;
        }

        public boolean hasHotDisable() {
            return primaryPlan.hasHotDisable();
        }

        @NonNull
        public LifecycleScope lifecycleScope() {
            for (HookPlan plan : allPlans()) {
                if (plan.runtimeTransitionKey != null) {
                    return LifecycleScope.BLUETOOTH_STACK_RESTART;
                }
                for (String process : plan.targetProcesses) {
                    if ("system_server".equals(process)) {
                        return LifecycleScope.SYSTEM_SERVER_RESTART;
                    }
                }
            }
            return LifecycleScope.PROCESS_RESTART;
        }

        @NonNull
        public List<HookPlan> allPlans() {
            List<HookPlan> plans = new java.util.ArrayList<>();
            plans.add(primaryPlan);
            plans.addAll(auxiliaryPlans);
            return Collections.unmodifiableList(plans);
        }

        public boolean hasApplicationHostPlan(@NonNull Set<String> planIds) {
            for (HookPlan plan : allPlans()) {
                if (planIds.contains(plan.planId) && plan.hostServiceComponent != null) {
                    return true;
                }
            }
            return false;
        }
    }

    /** 单次注入计划及其远端状态协议。 */
    public static final class HookPlan {
        @NonNull
        public final String planId;
        @NonNull
        public final String runtimeContractId;
        @NonNull
        public final String scriptId;
        @NonNull
        public final String[] targetProcesses;
        @NonNull
        public final String[] observedProcesses;
        @Nullable public final String dynamicTargetProperty;
        @Nullable public final String hostPackage;
        @Nullable public final String hostServiceComponent;
        @NonNull public final String[] hostAppOps;
        public final boolean shellManagedState;
        public final boolean injectAllRunningTargets;
        public final boolean optional;
        public final boolean adoptableRuntime;
        public final boolean completeOnVerifiedOutput;
        public final boolean verifyTargetCoverage;
        @NonNull
        public final String verifiedStateValue;
        @NonNull
        public final String stateProp;
        @NonNull
        public final String pidProp;
        @NonNull
        public final String versionProp;
        @Nullable
        public final String modeProp;
        @Nullable
        public final String expectedMode;
        @Nullable
        public final String profileProp;
        @Nullable
        public final String expectedProfile;
        @Nullable
        public final String methodsProp;
        @NonNull
        public final String[] requiredMethodGroups;
        @Nullable
        public final String enabledProp;
        @Nullable
        public final String enabledValue;
        @Nullable
        public final String disabledValue;
        @NonNull
        public final String waitingMessage;
        @NonNull
        public final String[] waitingOutputTokens;
        @NonNull
        public final String[] requiredOutputTokens;
        @NonNull
        public final String[] forbiddenOutputTokens;
        @Nullable
        public final String diagnosticTag;
        @Nullable public final String runtimeConfigAction;
        @Nullable public final String runtimeConfigTargetPackage;
        @Nullable public final String runtimeConfigHashProp;
        @Nullable public final String runtimeTransitionKey;
        @Nullable public final Set<String> healthyStates;
        private HookPlan(@NonNull HookPlanBuilder builder) {
            planId = builder.planIdOverride == null
                    ? stableContractId(builder.stateProp, builder.targetProcesses, "plan")
                    : builder.planIdOverride;
            runtimeContractId = builder.runtimeContractIdOverride == null
                    ? stableRuntimeContractId(builder) : builder.runtimeContractIdOverride;
            scriptId = builder.scriptId;
            targetProcesses = builder.targetProcesses;
            observedProcesses = builder.observedProcesses;
            dynamicTargetProperty = builder.dynamicTargetProperty;
            hostPackage = builder.hostPackage;
            hostServiceComponent = builder.hostServiceComponent;
            hostAppOps = builder.hostAppOps;
            shellManagedState = builder.shellManagedState;
            injectAllRunningTargets = builder.injectAllRunningTargets;
            optional = builder.optional;
            adoptableRuntime = builder.adoptableRuntime;
            completeOnVerifiedOutput = builder.completeOnVerifiedOutput;
            verifyTargetCoverage = builder.verifyTargetCoverage;
            verifiedStateValue = builder.verifiedStateValue;
            stateProp = builder.stateProp;
            pidProp = builder.pidProp;
            versionProp = builder.versionProp;
            modeProp = builder.modeProp;
            expectedMode = builder.expectedMode;
            profileProp = builder.profileProp;
            expectedProfile = builder.expectedProfile;
            methodsProp = builder.methodsProp;
            requiredMethodGroups = builder.requiredMethodGroups;
            enabledProp = builder.enabledProp;
            enabledValue = builder.enabledValue;
            disabledValue = builder.disabledValue;
            waitingMessage = builder.waitingMessage;
            waitingOutputTokens = builder.waitingOutputTokens;
            requiredOutputTokens = builder.requiredOutputTokens;
            forbiddenOutputTokens = builder.forbiddenOutputTokens;
            diagnosticTag = builder.diagnosticTag;
            runtimeConfigAction = builder.runtimeConfigAction;
            runtimeConfigTargetPackage = builder.runtimeConfigTargetPackage;
            runtimeConfigHashProp = builder.runtimeConfigHashProp;
            runtimeTransitionKey = builder.runtimeTransitionKey;
            healthyStates = builder.healthyStates == null ? null
                    : Collections.unmodifiableSet(
                            new LinkedHashSet<>(Arrays.asList(builder.healthyStates)));
        }

        public boolean hasHotDisable() {
            return enabledProp != null && enabledValue != null && disabledValue != null;
        }

        public boolean hasRuntimeConfigUpdate() {
            return runtimeConfigAction != null && runtimeConfigTargetPackage != null
                    && runtimeConfigHashProp != null;
        }

        public boolean hasRuntimeTransition() {
            return runtimeTransitionKey != null;
        }

    }

    /** 引擎写入目录状态的最小快照。 */
    public static final class FeatureStatus {
        @NonNull
        public final String state;
        @NonNull
        public final String message;
        public final boolean desiredEnabled;
        @NonNull public final String selectedValue;
        @NonNull public final String actualValue;
        public final boolean applying;
        public final boolean restoreAvailable;
        @NonNull public final String actualLabel;
        @NonNull public final String stateLabel;

        public FeatureStatus(@NonNull String state,
                             @NonNull String message,
                             boolean desiredEnabled) {
            this(state, message, desiredEnabled, desiredEnabled ? "true" : "false", "", false,
                    false, "", "");
        }

        public FeatureStatus(@NonNull String state,
                             @NonNull String message,
                             boolean desiredEnabled,
                             @NonNull String selectedValue,
                             @NonNull String actualValue,
                             boolean applying,
                             boolean restoreAvailable) {
            this(state, message, desiredEnabled, selectedValue, actualValue, applying,
                    restoreAvailable, "", "");
        }

        public FeatureStatus(@NonNull String state,
                             @NonNull String message,
                             boolean desiredEnabled,
                             @NonNull String selectedValue,
                             @NonNull String actualValue,
                             boolean applying,
                             boolean restoreAvailable,
                             @NonNull String actualLabel,
                             @NonNull String stateLabel) {
            this.state = state;
            this.message = message;
            this.desiredEnabled = desiredEnabled;
            this.selectedValue = selectedValue;
            this.actualValue = actualValue;
            this.applying = applying;
            this.restoreAvailable = restoreAvailable;
            this.actualLabel = actualLabel;
            this.stateLabel = stateLabel;
        }
    }
    private static final List<Feature> ALL = Collections.unmodifiableList(Arrays.asList(
            feature("advanced_audio", "车辆功能与状态", "高级音效",
                    "切换原车高级音效", false,
                    "mode_selector", "variant", "off",
                    Collections.emptyList(), HookVehicleVariants::resolveAdvancedAudio),
            feature("location_stability_hook", "地图与导航", "定位优化",
                    "等红灯、临时停车时车标不漂走，起步不跳", false,
                    "location_compare_panel", "standard_toggle", "false",
                    Collections.emptyList(), HookLocationVariants::resolveLocationStability),
            feature("floating_activityview_hook", "应用与多窗口", "悬浮画中画",
                    "从悬浮按钮打开应用小窗", false,
                    HookApplicationVariants::resolveFloatingActivityView),
            feature("home_button_hook", "方向盘与按键", "星号键定义",
                    "选择按下星号键后立即打开的应用", false,
                    "app_select_dialog", "star_key_app", "off",
                    Collections.emptyList(), HookSteeringVoiceVariants::resolveHomeButton),
            feature("original_launcher_hook", "应用与多窗口", "原桌面三方应用",
                    "让原车桌面正确显示已安装的第三方应用图标", false,
                    HookApplicationVariants::resolveOriginalLauncher),
            feature("avm_speed_unlock_hook", "车辆功能与状态", "优化全景弹窗",
                    "让 360° 全景影像在行驶中也能正常打开", false,
                    HookVehicleVariants::resolveAvmSpeedUnlock),
            feature("reverse_line_hook", "车辆功能与状态", "倒车辅助线适配",
                    "换装 1920×1080 屏幕后，校正倒车辅助线的显示比例，让辅助线与倒车影像对齐", false,
                    HookVehicleVariants::resolveReverseLine),
            feature("apa_multi_view_hook", "界面与弹窗", "智驾版-泊车多视角显示",
                    "在泊车界面双击屏幕，快速显示或隐藏多视角泊车画面", false,
                    HookVehicleVariants::resolveApaMultiView),
            feature("install_confirm_assist_hook", "权限与维护", "安装授权辅助",
                    "安装应用或授予系统权限时，页面开关和确认按钮都能正常点击", false,
                    HookMaintenanceVariants::resolveInstallConfirm),
            feature("hvac_popup_hook", "界面与弹窗", "空调弹窗",
                    "调节空调时不再自动跳出原车空调页面", false,
                    HookVehicleVariants::resolveHvacPopup),
            feature("poweroff_block_hook", "车辆功能与状态", "下电提醒处理",
                    "车辆准备下电时，自动取消关机并隐藏提醒弹窗", false,
                    HookVehicleVariants::resolvePowerOff),
            feature("log_access_hook", "权限与维护", "日志访问授权",
                    "需要读取运行日志时自动完成确认，不再反复弹出授权提醒", false,
                    HookMaintenanceVariants::resolveLogAccess),
            feature("wifi_auto_recovery_hook", "网络与外设", "Wi-Fi 自动恢复",
                    "Wi-Fi 断开后，自动连接附近已保存的可用网络", false,
                    HookConnectivityVariants::resolveWifiAutoRecovery),
            feature("wifi_latency_fix_hook", "网络与外设", "无线网延迟修复",
                    "减少无线网络周期性的延迟波动，让连接更平稳", false,
                    HookConnectivityVariants::resolveWifiLatencyFix),
            feature("bluetooth_ble_repair_hook", "网络与外设", "蓝牙 BLE 修复",
                    "恢复附近低功耗蓝牙设备的扫描与连接能力", false,
                    "toggle", "bluetooth_ble_repair", "false",
                    Collections.emptyList(), HookConnectivityVariants::resolveBluetoothBleRepair),
            feature("f511s_door_state_hook", "车辆功能与状态", "车门状态接入",
                    "让车机系统识别五个车门的开关状态，用于开关门提醒", true,
                    HookVehicleVariants::resolveDoorState),
            feature("systemui_charge_popup_block_hook", "界面与弹窗", "隐藏充电弹窗",
                    "充电时不再弹出原车充电提示窗口", false,
                    HookSystemUiVariants::resolveChargePopup),
            feature("systemui_traffic_signal_f511s_hook", "界面与弹窗", "4G 信号修正",
                    "让原车顶栏正确显示当前 4G 信号强度", false,
                    HookSystemUiVariants::resolveTrafficSignal),
            feature("systemui_idle_load_opt_hook", "界面与弹窗", "降低系统界面负载",
                    "停止屏幕外仍在运行的无用动画，减轻车机负担", false,
                    HookSystemUiVariants::resolveIdleLoad),
            feature("usb_grant_hook", "网络与外设", "USB 授权辅助",
                    "连接 USB 设备时自动完成授权，不再反复弹出确认窗口", true,
                    HookMaintenanceVariants::resolveUsbGrant),
            feature("steering_key_hook", "方向盘与按键", "方向盘按键",
                    "让车机系统识别方向盘按键，并支持自定义每个按键的功能", false,
                    HookSteeringVoiceVariants::resolveSteeringKey),
            feature("voice_camp_page_block_hook", "语音与小菱", "露营模式跳转阻挡",
                    "说“打开露营模式”时留在当前页面，不再跳转原车界面", false,
                    HookSteeringVoiceVariants::resolveVoiceCamp),
            feature("voice_navi_redirect_hook", "语音与小菱", "小菱高德导航",
                    "使用小菱导航时改由高德地图开始导航，不再打开原车地图", false,
                    HookSteeringVoiceVariants::resolveVoiceNaviRedirect),
            feature("voice_third_party_app_hook", "语音与小菱", "小菱控制三方应用",
                    "说“打开某某”时直接启动车机上对应的应用，不再局限于原厂应用库", false,
                    HookSteeringVoiceVariants::resolveVoiceThirdPartyApp),
            feature("lyra_tips_hook", "语音与小菱", "隐藏小菱",
                    "使用语音时隐藏小菱提示，避免遮挡当前画面", false,
                    HookSteeringVoiceVariants::resolveLyraTips),
            feature("lyra_suppress_hook", "语音与小菱", "压制小菱",
                    "开启后小菱完全静默，不监听不录音以减轻车机负担；按键或手动唤醒时恢复，结束后自动静默", false,
                    HookSteeringVoiceVariants::resolveLyraSuppress),
            feature("sgmw_navi_fullscreen_hook", "地图与导航", "原厂地图全屏",
                    "在原车桌面打开原厂地图时，隐藏多余栏位，让地图铺满画中画卡片", false,
                    HookNavigationVariants::resolveNaviFullscreen),
            feature("sgmw_navi_optimization_hook", "地图与导航", "原厂地图优化",
                    "在地图首页和巡航时继续显示附近红绿灯倒计时", false,
                    "toggle_options_dialog", "sgmw_navi_optimization_config",
                    SgmwNaviOptimizationFeatureBehavior.DEFAULT_CONFIG,
                    Collections.emptyList(), HookNavigationVariants::resolveSgmwNaviOptimization),
            feature("amapauto_immersive_hook", "地图与导航", "高德地图沉浸",
                    "让高德地图铺满屏幕，同时避开原车顶栏、侧栏和底栏", false,
                    HookNavigationVariants::resolveAmapautoImmersive),
            feature("systemui_third_party_music_hook", "界面与弹窗", "底栏三方音乐",
                    "让原车底栏显示并控制正在播放的第三方音乐", false,
                    HookSystemUiVariants::resolveThirdPartyMusic),
            feature("systemui_home_button_rework_hook", "界面与弹窗", "改造主页键",
                    "把原本独立显示的主页键移到原车底栏左侧", false,
                    HookSystemUiVariants::resolveHomeButtonRework),
            feature("systemui_topbar_config_hook", "界面与弹窗", "改造原车顶栏",
                    "选择顶栏显示的数据、详情自动关闭时间和需要隐藏的元素", false,
                    "topbar_config_dialog", "topbar_config_f510s",
                    TopbarConfig.defaultFor(TopbarConfig.PROFILE_F510S).toJson(),
                    Collections.emptyList(), HookSystemUiVariants::resolveTopbarConfig),
            feature("fullscreen_gesture_hook", "界面与弹窗", "全屏手势",
                    "使用全屏多指滑动执行常用操作", false,
                    "gesture_config_dialog", "fullscreen_gesture_config", "off",
                    Collections.emptyList(), HookSystemUiVariants::resolveFullscreenGesture),
            feature("systemui_sidebar_config_hook", "界面与弹窗", "侧栏定制",
                    "调整原车侧栏的顺序、图标和点击功能", false,
                    "ordered_items_dialog", "sidebar_config", "off",
                    Collections.emptyList(), HookSystemUiVariants::resolveSidebarConfig),
            feature("systemui_left_sidebar_remove_hook", "界面与弹窗", "隐藏侧栏",
                    "隐藏原车左侧栏，把占用的屏幕空间还给应用", false,
                    HookSystemUiVariants::resolveLeftSidebar),
            feature("systemui_navbar_white_hook", "界面与弹窗", "底栏主题",
                    "让原车底栏跟随昼夜模式自动切换明暗，按钮始终清晰可见",
                    false, HookSystemUiVariants::resolveNavbarWhite)
    ));

    private HookCatalog() {
    }

    @NonNull
    public static List<Feature> all() {
        return ALL;
    }

    @Nullable
    public static Feature find(@NonNull String id) {
        for (Feature feature : ALL) {
            if (feature.id.equals(id)) {
                return feature;
            }
        }
        return null;
    }

    /** 只接受明确识别出的车型；未知车型不会执行任何车机专用脚本。 */
    public static boolean isKnownModel(@Nullable String model) {
        if (model == null) {
            return false;
        }
        String normalized = model.trim().toUpperCase(java.util.Locale.ROOT);
        return "F510S".equals(normalized)
                || "F510C".equals(normalized)
                || "F410S".equals(normalized)
                || "E260S".equals(normalized)
                || "BINGO_SERIES".equals(normalized)
                || "EQ100".equals(normalized)
                || "EQ100L".equals(normalized)
                || HUAQIN_MODEL.equals(normalized)
                || "LITE_GENERIC".equals(normalized);
    }

    /** 云发布只使用稳定平台 id；历史内部车型标识不会进入新协议。 */
    @NonNull
    public static String variantId(@NonNull VehicleProfileResolver.Profile profile) {
        String model = profile.model.trim().toUpperCase(java.util.Locale.ROOT);
        if ("HUAQIN".equals(model)) {
            return HookVariantSupport.isF520M0(profile) ? "huaqin_f520m0" : "huaqin";
        }
        return model.toLowerCase(java.util.Locale.ROOT);
    }

    /** 离线发布工具使用的原生执行契约快照。 */
    @NonNull
    public static String contractsJson() {
        return HookCatalogContractEncoder.encode(ALL);
    }

    @NonNull
    public static String toJson(@NonNull Map<String, FeatureStatus> states,
                                @Nullable VehicleProfileResolver.Profile profile) {
        return toJson(states, profile, null);
    }

    @NonNull
    public static String toJson(@NonNull Map<String, FeatureStatus> states,
                                @Nullable VehicleProfileResolver.Profile profile,
                                @Nullable Map<String, List<Option>> resolvedOptions) {
        return toJson(states, profile, resolvedOptions, null, null);
    }

    @NonNull
    public static String toJson(@NonNull Map<String, FeatureStatus> states,
                                @Nullable VehicleProfileResolver.Profile profile,
                                @Nullable Map<String, List<Option>> resolvedOptions,
                                @Nullable Map<String, String> optionsResolveStates,
                                @Nullable Map<String, String> optionsResolveMessages) {
        return HookCatalogJsonEncoder.encode(ALL, states, profile, resolvedOptions,
                optionsResolveStates, optionsResolveMessages);
    }

    @NonNull
    private static Feature feature(@NonNull String id,
                                   @NonNull String group,
                                   @NonNull String title,
                                   @NonNull String description,
                                   boolean strongDependency,
                                   @NonNull VariantResolver resolver) {
        return new Feature(id, group, title, description, strongDependency,
                "toggle", "standard_toggle", "false", Collections.emptyList(), resolver);
    }

    @NonNull
    private static Feature feature(@NonNull String id, @NonNull String group,
                                   @NonNull String title, @NonNull String description,
                                   boolean strongDependency, @NonNull String controlType,
                                   @NonNull String behaviorKey, @NonNull String defaultValue,
                                   @NonNull List<Option> options,
                                   @NonNull VariantResolver resolver) {
        return new Feature(id, group, title, description, strongDependency, controlType,
                behaviorKey, defaultValue, options, resolver);
    }

    @NonNull
    private static Feature rangeFeature(@NonNull String id, @NonNull String group,
                                        @NonNull String title, @NonNull String description,
                                        boolean strongDependency, @NonNull String behaviorKey,
                                        @NonNull String defaultValue,
                                        @NonNull List<Option> options,
                                        @NonNull String rangeLabel,
                                        @NonNull String rangeUnit,
                                        @NonNull VariantResolver resolver) {
        return new Feature(id, group, title, description, strongDependency,
                "range_slider", behaviorKey, defaultValue, options, rangeLabel, rangeUnit,
                resolver);
    }

    @NonNull
    private static String stableContractId(@NonNull String stateProp,
                                           @NonNull String[] targetProcesses,
                                           @NonNull String prefix) {
        String source = stateProp.trim();
        if (source.startsWith("debug.lf.")) source = source.substring("debug.lf.".length());
        if (source.endsWith("_state")) source = source.substring(0, source.length() - 6);
        if (source.isEmpty() && targetProcesses.length > 0) source = targetProcesses[0];
        String normalized = source.toLowerCase(java.util.Locale.ROOT)
                .replaceAll("[^a-z0-9._-]", "_");
        if (normalized.isEmpty()) throw new IllegalStateException("HookPlan 缺少稳定契约标识");
        return prefix + "." + normalized;
    }

    @NonNull
    private static String stableRuntimeContractId(@NonNull HookPlanBuilder builder) {
        String base = stableContractId(builder.stateProp, builder.targetProcesses, "runtime");
        StringBuilder contract = new StringBuilder(builder.stateProp).append('|');
        for (String process : builder.targetProcesses) contract.append(process).append(',');
        contract.append('|').append(builder.expectedProfile == null ? "" : builder.expectedProfile)
                .append('|').append(builder.runtimeContractMode == null
                        ? builder.expectedMode == null ? "" : builder.expectedMode
                        : builder.runtimeContractMode)
                .append('|').append(builder.hostServiceComponent == null
                        ? "" : builder.hostServiceComponent);
        long hash = 0xcbf29ce484222325L;
        for (int index = 0; index < contract.length(); index++) {
            hash ^= contract.charAt(index);
            hash *= 0x100000001b3L;
        }
        return base + "." + Long.toUnsignedString(hash, 16);
    }

    static final class HookPlanBuilder {
        private final String scriptId;
        private final String[] targetProcesses;
        private String[] observedProcesses = new String[0];
        @Nullable private String dynamicTargetProperty;
        @Nullable private String hostPackage;
        @Nullable private String hostServiceComponent;
        private String[] hostAppOps = new String[0];
        private boolean shellManagedState;
        private boolean injectAllRunningTargets;
        private boolean optional;
        private boolean adoptableRuntime;
        private boolean completeOnVerifiedOutput;
        private boolean verifyTargetCoverage;
        private String verifiedStateValue = "installed";
        private String stateProp = "";
        private String pidProp = "";
        private String versionProp = "";
        @Nullable private String planIdOverride;
        @Nullable private String runtimeContractIdOverride;
        private String modeProp;
        private String expectedMode;
        private String runtimeContractMode;
        private String profileProp;
        private String expectedProfile;
        private String methodsProp;
        private String[] requiredMethodGroups = new String[0];
        private String enabledProp;
        private String enabledValue;
        private String disabledValue;
        private String waitingMessage = "等待目标服务";
        private String[] waitingOutputTokens = new String[0];
        private String[] requiredOutputTokens = new String[0];
        private String[] forbiddenOutputTokens = new String[0];
        private String diagnosticTag;
        private String runtimeConfigAction;
        private String runtimeConfigTargetPackage;
        private String runtimeConfigHashProp;
        private String runtimeTransitionKey;
        private String[] healthyStates;

        HookPlanBuilder(@NonNull String scriptId,
                        @NonNull String[] targetProcesses) {
            this.scriptId = scriptId;
            this.targetProcesses = targetProcesses;
        }

        @NonNull
        HookPlanBuilder applicationHost(@NonNull String packageName,
                                        @NonNull String serviceComponent) {
            hostPackage = packageName;
            hostServiceComponent = serviceComponent;
            hostAppOps = new String[]{"SYSTEM_ALERT_WINDOW"};
            shellManagedState = true;
            return this;
        }

        @NonNull
        HookPlanBuilder hostAppOps(@NonNull String... appOps) {
            hostAppOps = appOps;
            return this;
        }

        @NonNull
        HookPlanBuilder props(@NonNull String stateProp,
                              @NonNull String pidProp,
                              @NonNull String versionProp) {
            this.stateProp = stateProp;
            this.pidProp = pidProp;
            this.versionProp = versionProp;
            return this;
        }

        @NonNull
        HookPlanBuilder contractIds(@NonNull String planId, @NonNull String runtimeContractId) {
            this.planIdOverride = planId;
            this.runtimeContractIdOverride = runtimeContractId;
            return this;
        }

        @NonNull
        HookPlanBuilder mode(@NonNull String modeProp, @Nullable String expectedMode) {
            this.modeProp = modeProp;
            this.expectedMode = expectedMode;
            return this;
        }

        @NonNull
        HookPlanBuilder runtimeContractMode(@NonNull String runtimeContractMode) {
            this.runtimeContractMode = runtimeContractMode;
            return this;
        }

        @NonNull
        HookPlanBuilder profile(@NonNull String profileProp, @NonNull String expectedProfile) {
            this.profileProp = profileProp;
            this.expectedProfile = expectedProfile;
            return this;
        }

        @NonNull
        HookPlanBuilder requiredMethods(@NonNull String methodsProp,
                                        @NonNull String... requiredMethodGroups) {
            if (methodsProp.trim().isEmpty() || requiredMethodGroups.length == 0) {
                throw new IllegalArgumentException("required methods contract cannot be empty");
            }
            for (String group : requiredMethodGroups) {
                if (group == null || !group.matches(
                        "[A-Za-z0-9_.-]+(?:\\|[A-Za-z0-9_.-]+)*")) {
                    throw new IllegalArgumentException("invalid required method group");
                }
            }
            this.methodsProp = methodsProp;
            this.requiredMethodGroups = Arrays.copyOf(
                    requiredMethodGroups, requiredMethodGroups.length);
            return this;
        }

        @NonNull
        HookPlanBuilder hotDisable(@NonNull String enabledProp,
                                     @NonNull String enabledValue,
                                     @NonNull String disabledValue) {
            this.enabledProp = enabledProp;
            this.enabledValue = enabledValue;
            this.disabledValue = disabledValue;
            return this;
        }

        @NonNull
        HookPlanBuilder allRunningTargets() {
            injectAllRunningTargets = true;
            return this;
        }

        @NonNull
        HookPlanBuilder observedProcesses(@NonNull String... processes) {
            observedProcesses = processes;
            return this;
        }

        @NonNull
        HookPlanBuilder dynamicTargetProperty(@NonNull String property) {
            dynamicTargetProperty = property;
            return this;
        }

        @NonNull
        HookPlanBuilder optional() {
            optional = true;
            return this;
        }

        @NonNull
        HookPlanBuilder adoptableRuntime() {
            adoptableRuntime = true;
            return this;
        }

        @NonNull
        HookPlanBuilder completeOnVerifiedOutput() {
            completeOnVerifiedOutput = true;
            return this;
        }

        @NonNull
        HookPlanBuilder verifiedStateValue(@NonNull String value) {
            String normalized = value.trim();
            if (normalized.isEmpty()) {
                throw new IllegalArgumentException("verifiedStateValue cannot be empty");
            }
            verifiedStateValue = normalized;
            return this;
        }

        @NonNull
        HookPlanBuilder verifyTargetCoverage() {
            verifyTargetCoverage = true;
            return this;
        }

        @NonNull
        HookPlanBuilder waiting(@NonNull String waitingMessage) {
            this.waitingMessage = waitingMessage;
            return this;
        }

        @NonNull
        HookPlanBuilder waitsOnOutput(@NonNull String... tokens) {
            waitingOutputTokens = tokens;
            return this;
        }

        @NonNull
        HookPlanBuilder requiresOutput(@NonNull String... tokens) {
            requiredOutputTokens = tokens;
            return this;
        }

        @NonNull
        HookPlanBuilder forbidsOutput(@NonNull String... tokens) {
            forbiddenOutputTokens = tokens;
            return this;
        }

        @NonNull
        HookPlanBuilder diagnosticTag(@NonNull String tag) {
            diagnosticTag = tag;
            return this;
        }

        @NonNull
        HookPlanBuilder runtimeConfig(@NonNull String action,
                                      @NonNull String targetPackage,
                                      @NonNull String hashProp) {
            runtimeConfigAction = action;
            runtimeConfigTargetPackage = targetPackage;
            runtimeConfigHashProp = hashProp;
            return this;
        }

        @NonNull
        HookPlanBuilder runtimeTransition(@NonNull String key) {
            runtimeTransitionKey = key;
            return this;
        }

        @NonNull
        HookPlanBuilder healthyStates(@NonNull String... states) {
            if (states.length == 0) {
                throw new IllegalArgumentException("健康状态集合不能为空");
            }
            healthyStates = states;
            return this;
        }

        @NonNull
        HookPlan build() {
            if (completeOnVerifiedOutput && diagnosticTag == null) {
                throw new IllegalStateException("按输出完成的计划必须声明诊断标签");
            }
            return new HookPlan(this);
        }
    }
}
