package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;
import com.zzh.superlingfans.safemode.SafetyModeCoordinator;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** Coordinates feature enable, value, configuration, and lifecycle commands. */
final class HookEngineFeatureCommandCoordinator {
    private final SafetyModeCoordinator safetyModeCoordinator;
    private final HookEngineRuntimeState runtimeState;
    private final HookEngineProfileCoordinator profileCoordinator;
    private final HookEnginePreferenceStore preferenceStore;
    private final HookFeatureStateResolver featureStateResolver;
    private final HookRuntimeTransport transport;
    private final HookFeaturePolicyGate policyGate;
    private final HookScriptAccess scriptAccess;
    private final HookProcessIdentityRegistry identityRegistry;
    private final HookConfiguredFeatureCoordinator configuredFeatureCoordinator;
    private final HookToggleExecutionCoordinator toggleExecutionCoordinator;
    private final HookLifecycleActionCoordinator lifecycleActionCoordinator;
    private final HookEngineConfigurationCoordinator configurationCoordinator;
    private final HookEngineCatalogState catalogState;
    private final HookEngineReadModel readModel;
    private final HookEngineResultRecorder resultRecorder;
    private final AdbShellClient adbClient;
    private final HookHealthSnapshotCollector healthSnapshotCollector =
            new HookHealthSnapshotCollector();
    private final HookHealthSnapshotParser healthSnapshotParser = new HookHealthSnapshotParser();
    private final HookHealthEvaluator healthEvaluator = new HookHealthEvaluator();

    HookEngineFeatureCommandCoordinator(
            @NonNull SafetyModeCoordinator safetyModeCoordinator,
            @NonNull HookEngineRuntimeState runtimeState,
            @NonNull HookEngineProfileCoordinator profileCoordinator,
            @NonNull HookEnginePreferenceStore preferenceStore,
            @NonNull HookFeatureStateResolver featureStateResolver,
            @NonNull HookRuntimeTransport transport,
            @NonNull HookFeaturePolicyGate policyGate,
            @NonNull HookScriptAccess scriptAccess,
            @NonNull HookProcessIdentityRegistry identityRegistry,
            @NonNull HookConfiguredFeatureCoordinator configuredFeatureCoordinator,
            @NonNull HookToggleExecutionCoordinator toggleExecutionCoordinator,
            @NonNull HookLifecycleActionCoordinator lifecycleActionCoordinator,
            @NonNull HookEngineConfigurationCoordinator configurationCoordinator,
            @NonNull HookEngineCatalogState catalogState,
            @NonNull HookEngineReadModel readModel,
            @NonNull HookEngineResultRecorder resultRecorder,
            @NonNull AdbShellClient adbClient) {
        this.safetyModeCoordinator = safetyModeCoordinator;
        this.runtimeState = runtimeState;
        this.profileCoordinator = profileCoordinator;
        this.preferenceStore = preferenceStore;
        this.featureStateResolver = featureStateResolver;
        this.transport = transport;
        this.policyGate = policyGate;
        this.scriptAccess = scriptAccess;
        this.identityRegistry = identityRegistry;
        this.configuredFeatureCoordinator = configuredFeatureCoordinator;
        this.toggleExecutionCoordinator = toggleExecutionCoordinator;
        this.lifecycleActionCoordinator = lifecycleActionCoordinator;
        this.configurationCoordinator = configurationCoordinator;
        this.catalogState = catalogState;
        this.readModel = readModel;
        this.resultRecorder = resultRecorder;
        this.adbClient = adbClient;
    }

    @NonNull
    HookEngine.OperationResult setEnabled(@NonNull String featureId, boolean enabled) {
        if (safetyModeCoordinator.isActive()) {
            return HookEngine.OperationResult.fail("SAFETY_MODE_ACTIVE", "安全模式中，插件已暂停");
        }
        return withFreshScriptVerification(() -> setEnabledInternal(featureId, enabled));
    }

    @NonNull
    HookEngine.OperationResult setFeatureValue(@NonNull String featureId,
                                               @NonNull String value) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return HookEngine.OperationResult.fail("FAILED", "未找到该功能");
        if (safetyModeCoordinator.isActive()) {
            return HookEngine.OperationResult.fail("SAFETY_MODE_ACTIVE", "安全模式中，插件已暂停");
        }
        scriptAccess.clearPreparedVariant();
        try {
            VehicleProfileResolver.Profile current = profileCoordinator.prepareProfile();
            HookCatalog.Variant variant = feature.resolve(current);
            if (variant == null) {
                return resultRecorder.result(feature, false, "UNSUPPORTED",
                        supportReason(current), featureStateResolver.isDesiredEnabled(feature.id));
            }
            HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
            boolean configurable = featureStateResolver.isConfigurable(feature);
            boolean lifecycleDisable = HookFeatureMutationPolicy.isLifecycleDisableValue(
                    value, configurable);
            String normalizedValue = value;
            if (!lifecycleDisable) {
                try {
                    normalizedValue = behavior.normalize(value);
                } catch (IllegalArgumentException error) {
                    return HookEngine.OperationResult.fail("FAILED", "不支持的功能值");
                }
            }
            boolean wasDesiredEnabled = featureStateResolver.isDesiredEnabled(feature.id);
            if (!lifecycleDisable) {
                HookEngine.OperationResult blocked = policyGate.blockingResult(feature);
                if (blocked != null) {
                    return resultRecorder.result(feature, false, blocked.state, blocked.message,
                            wasDesiredEnabled);
                }
            }
            if (!lifecycleDisable && !behavior.accepts(normalizedValue)) {
                return HookEngine.OperationResult.fail("FAILED", "不支持的功能值");
            }
            if ("standard_toggle".equals(featureStateResolver.effectiveBehaviorKey(feature))) {
                return setEnabledInternal(featureId, "true".equals(value));
            }
            if (lifecycleDisable) return runLifecycleAction(feature.id, false);
            if (featureStateResolver.hasIndependentConfigToggle(feature)
                    && !featureStateResolver.isDesiredEnabled(feature.id)) {
                preferenceStore.persistDesiredValue(feature.id, normalizedValue);
                return resultRecorder.result(feature, true, "DISABLED", "设置已保存", false);
            }
            if (featureStateResolver.hasIndependentConfigToggle(feature)) {
                preferenceStore.persistDesiredValue(feature.id, normalizedValue);
            }
            HookFeatureBehavior.RuntimeSupport support = behavior.checkRuntimeSupport(transport);
            if (support == HookFeatureBehavior.RuntimeSupport.UNSUPPORTED) {
                return resultRecorder.result(feature, false, "UNSUPPORTED", "当前车机不可用",
                        featureStateResolver.isDesiredEnabled(feature.id));
            }
            if (!featureStateResolver.hasIndependentConfigToggle(feature)) {
                preferenceStore.persistDesiredValue(feature.id, normalizedValue);
            }
            if (support == HookFeatureBehavior.RuntimeSupport.CONNECTION_UNAVAILABLE) {
                return resultRecorder.result(feature, false, "WAITING_CONNECTION", "正在连接车机",
                        featureStateResolver.desiredEnabled(feature, normalizedValue));
            }
            boolean willBeDesiredEnabled =
                    featureStateResolver.desiredEnabled(feature, normalizedValue);
            if (HookFeatureMutationPolicy.shouldAuthorizeValueTransition(
                    wasDesiredEnabled, willBeDesiredEnabled)
                    && !identityRegistry.authorizeNextInstance(feature.id, variant)) {
                return resultRecorder.result(feature, false, "FAILED",
                        "运行状态未能保存，请稍后重试", willBeDesiredEnabled);
            }
            HookEngine.OperationResult result =
                    configuredFeatureCoordinator.ensureConfigured(feature, variant, false);
            if (result.success) {
                configurationCoordinator.ensureResolvedOptions(
                        feature, variant, runtimeState.profile(),
                        runtimeState.confirmedBootId());
            }
            return result;
        } finally {
            scriptAccess.clearPreparedVariant();
        }
    }

    boolean wouldEnableFeatureValue(@NonNull String featureId, @NonNull String value) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        return feature != null && featureStateResolver.desiredEnabled(feature, value);
    }

    @NonNull
    HookEngine.OperationResult prepareFeatureConfiguration(@NonNull String featureId) {
        if (safetyModeCoordinator.isActive()) {
            return HookEngine.OperationResult.fail("SAFETY_MODE_ACTIVE", "安全模式中，插件已暂停");
        }
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null || !hasReadableConfiguration(feature)) {
            return HookEngine.OperationResult.fail("FAILED", "该功能没有可读取的设置");
        }
        String controlType = featureStateResolver.effectiveControlType(feature);
        if ("app_select_dialog".equals(controlType)
                || "navi_options_dialog".equals(controlType)
                || "gesture_config_dialog".equals(controlType)
                || "ordered_items_dialog".equals(controlType)) {
            boolean ready = configurationCoordinator.refreshLocalResolvedOptions(
                    runtimeState.profile());
            return ready ? HookEngine.OperationResult.ok("READY", "")
                    : HookEngine.OperationResult.fail("FAILED", "未找到可启动的应用");
        }
        VehicleProfileResolver.Profile current = profileCoordinator.prepareProfile();
        HookCatalog.Variant variant = feature.resolve(current);
        HookEngine.OperationResult result;
        if (variant == null) {
            result = resultRecorder.result(feature, false, "UNSUPPORTED",
                    supportReason(current), featureStateResolver.isDesiredEnabled(feature.id));
        } else if (catalogState.hasResolvedOptions(feature.id)) {
            result = HookEngine.OperationResult.ok("READY", "");
        } else {
            result = configuredFeatureCoordinator.ensureConfigured(feature, variant, true);
            if (result.success && !configurationCoordinator.refreshResolvedOptions(
                    feature, variant, runtimeState.profile(),
                    runtimeState.confirmedBootId())) {
                result = resultRecorder.result(feature, false, "FAILED", "未读取到当前顶栏项目",
                        featureStateResolver.isDesiredEnabled(feature.id));
            }
        }
        if (result.success && catalogState.hasResolvedOptions(featureId)) {
            catalogState.markOptionResolution(featureId, "ready", "");
        } else if (!result.success) {
            catalogState.markOptionResolution(featureId, "error", "当前无法读取顶栏项目");
        }
        return result;
    }

    @NonNull
    HookEngine.OperationResult restartAndReapply(@NonNull String featureId) {
        if (safetyModeCoordinator.isActive()) {
            return HookEngine.OperationResult.fail("SAFETY_MODE_ACTIVE", "安全模式中，插件已暂停");
        }
        return withFreshScriptVerification(() -> runLifecycleAction(featureId, true));
    }

    @NonNull
    HookEngine.OperationResult disableAndClear(@NonNull String featureId) {
        if (safetyModeCoordinator.isActive()) {
            return HookEngine.OperationResult.fail("SAFETY_MODE_ACTIVE", "安全模式中，插件已暂停");
        }
        return withFreshScriptVerification(() -> runLifecycleAction(featureId, false));
    }

    @NonNull
    HookEngine.OperationResult executeAfterLifecycleAction(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant,
            boolean forceReconciliation,
            @NonNull List<HookPlanInspector.InjectionTargetSnapshot>
                    confirmedInjectionSnapshots) {
        return featureStateResolver.isConfigurable(feature)
                ? configuredFeatureCoordinator.ensureConfigured(
                        feature, variant, forceReconciliation)
                : toggleExecutionCoordinator.ensureEnabledAfterLifecycle(
                        feature, variant,
                        HookFeatureMutationPolicy.lifecycleRefreshesAllFixedTargets(variant),
                        confirmedInjectionSnapshots);
    }

    @NonNull
    private HookEngine.OperationResult setEnabledInternal(
            @NonNull String featureId,
            boolean enabled) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null) return HookEngine.OperationResult.fail("FAILED", "未找到该功能");
        VehicleProfileResolver.Profile current = runtimeState.profile();
        if (enabled) {
            current = current.known && !runtimeState.injectorExecutable().isEmpty()
                    ? current : profileCoordinator.prepareProfile();
            HookEngine.OperationResult blocked = policyGate.blockingResult(feature);
            if (blocked != null) {
                return resultRecorder.result(
                        feature, false, blocked.state, blocked.message, false);
            }
        }
        if (featureStateResolver.hasIndependentConfigToggle(feature)) {
            if (!enabled) return runLifecycleAction(featureId, false);
            String selected = featureStateResolver.desiredValue(feature);
            HookCatalog.Variant variant = feature.resolve(current);
            if (variant == null) {
                return resultRecorder.result(
                        feature, false, "UNSUPPORTED", supportReason(current), false);
            }
            if ("off".equals(selected) && variant.initialValue != null) {
                selected = variant.initialValue;
                preferenceStore.persistDesiredValue(feature.id, selected);
            }
            HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
            if (!behavior.accepts(selected)) {
                preferenceStore.setEnabled(feature.id, false);
                return resultRecorder.result(
                        feature, false, "FAILED", "请重新保存功能设置", false);
            }
            boolean wasDesiredEnabled = featureStateResolver.isDesiredEnabled(feature.id);
            preferenceStore.setEnabled(feature.id, true);
            if (!wasDesiredEnabled) {
                HookEngine.OperationResult resumed = tryResumeHotDisabled(feature, variant);
                if (resumed != null) return resumed;
                identityRegistry.authorizeNextInstance(feature.id, variant);
            }
            return configuredFeatureCoordinator.ensureConfigured(feature, variant, false);
        }
        if (!"standard_toggle".equals(featureStateResolver.effectiveBehaviorKey(feature))) {
            if (!"toggle".equals(featureStateResolver.effectiveControlType(feature))) {
                String selected = featureStateResolver.desiredValue(feature);
                if (enabled) {
                    HookCatalog.Variant variant = feature.resolve(runtimeState.profile());
                    selected = HookFeatureMutationPolicy.resolveInitialEnableValue(
                            feature.id, selected, variant == null ? null : variant.initialValue);
                }
                return setFeatureValue(featureId, selected);
            }
            if (!enabled) return runLifecycleAction(featureId, false);
            HookCatalog.Variant variant = feature.resolve(current);
            if (variant == null) {
                return resultRecorder.result(
                        feature, false, "UNSUPPORTED", supportReason(current), false);
            }
            HookFeatureBehavior behavior = featureStateResolver.behavior(feature);
            HookFeatureBehavior.RuntimeSupport support = behavior.checkRuntimeSupport(transport);
            if (support == HookFeatureBehavior.RuntimeSupport.UNSUPPORTED) {
                return resultRecorder.result(
                        feature, false, "UNSUPPORTED", "当前车机不可用", false);
            }
            if (support == HookFeatureBehavior.RuntimeSupport.CONNECTION_UNAVAILABLE) {
                return resultRecorder.result(
                        feature, false, "WAITING_CONNECTION", "正在连接车机", false);
            }
            boolean wasDesiredEnabled = featureStateResolver.isDesiredEnabled(feature.id);
            preferenceStore.persistDesired(feature.id, true);
            if (!wasDesiredEnabled) {
                HookEngine.OperationResult resumed = tryResumeHotDisabled(feature, variant);
                if (resumed != null) return resumed;
                identityRegistry.authorizeNextInstance(feature.id, variant);
                return toggleExecutionCoordinator.ensureEnabledForNewIntent(feature, variant);
            }
            return toggleExecutionCoordinator.ensureEnabled(feature, variant);
        }
        HookCatalog.Variant variant = feature.resolve(current);
        if (variant == null) {
            return resultRecorder.result(
                    feature, false, "UNSUPPORTED", supportReason(current), false);
        }
        boolean wasDesiredEnabled = featureStateResolver.isDesiredEnabled(feature.id);
        preferenceStore.persistDesired(feature.id, enabled);
        if (!enabled) return runLifecycleAction(feature.id, false);
        if (!wasDesiredEnabled) {
            HookEngine.OperationResult resumed = tryResumeHotDisabled(feature, variant);
            if (resumed != null) return resumed;
            identityRegistry.authorizeNextInstance(feature.id, variant);
            return toggleExecutionCoordinator.ensureEnabledForNewIntent(feature, variant);
        }
        return toggleExecutionCoordinator.ensureEnabled(feature, variant);
    }

    @Nullable
    private HookEngine.OperationResult tryResumeHotDisabled(
            @NonNull HookCatalog.Feature feature,
            @NonNull HookCatalog.Variant variant) {
        HookCatalog.FeatureStatus previous = catalogState.status(feature.id);
        if (previous == null || !"DISABLED".equals(previous.state)
                || !HookLifecycleActionCoordinator.canHotDisableWithoutLifecycle(
                variant, featureStateResolver.primaryHotDisableCoversAuxiliaryPlans(feature))) {
            return null;
        }
        int planIndex = 0;
        Map<String, Set<String>> expectedIdentities = readModel.expectedProcessIdentities();
        for (HookCatalog.HookPlan plan : variant.allPlans()) {
            if (plan.dynamicTargetProperty != null) return null;
            Set<String> identities = expectedIdentities.get(feature.id + ":" + planIndex++);
            if (identities == null || identities.isEmpty()) return null;
        }
        HookEngine.OperationResult scriptBlocked = scriptAccess.blockingResult(feature, variant);
        if (scriptBlocked != null) return scriptBlocked;
        if (runtimeState.injectorExecutable().isEmpty()) {
            return resultRecorder.result(
                    feature, false, "INJECTOR_MISSING", "插件未安装", true);
        }
        String hotEnableCommand = HookFeatureMutationPolicy.hotEnableCommand(variant);
        if (hotEnableCommand.isEmpty()) return null;
        Set<String> onlyFeature = Collections.singleton(feature.id);
        HookHealthSnapshotCollector.Request request = healthSnapshotCollector.create(
                runtimeState.profile(), onlyFeature, readModel.expectedRuntimeConfigHashes(),
                readModel.expectedScriptProtocolVersions(), expectedIdentities);
        if (request.plans.size() != variant.allPlans().size()) return null;
        HookHealthSnapshotParser.Result parsed = healthSnapshotParser.parse(
                adbClient.execute(hotEnableCommand + request.command), request);
        HookHealthEvaluator.Evaluation evaluation = healthEvaluator.evaluate(request, parsed);
        if (!parsed.valid || evaluation.states.get(feature.id)
                != HookHealthEvaluator.State.HEALTHY) {
            return null;
        }
        return resultRecorder.result(feature, true, "RUNNING", "已启用", true);
    }

    private boolean hasReadableConfiguration(@NonNull HookCatalog.Feature feature) {
        String controlType = featureStateResolver.effectiveControlType(feature);
        return "multi_select_dialog".equals(controlType)
                || "topbar_config_dialog".equals(controlType)
                || "app_select_dialog".equals(controlType)
                || "navi_options_dialog".equals(controlType)
                || "gesture_config_dialog".equals(controlType)
                || "ordered_items_dialog".equals(controlType);
    }

    @NonNull
    private HookEngine.OperationResult runLifecycleAction(
            @NonNull String featureId,
            boolean reapply) {
        return lifecycleActionCoordinator.run(featureId, reapply);
    }

    @NonNull
    private HookEngine.OperationResult withFreshScriptVerification(
            @NonNull OperationAction action) {
        scriptAccess.clearPreparedVariant();
        try {
            return action.run();
        } finally {
            scriptAccess.clearPreparedVariant();
        }
    }

    private interface OperationAction {
        @NonNull HookEngine.OperationResult run();
    }

    @NonNull
    private static String supportReason(@NonNull VehicleProfileResolver.Profile profile) {
        return profile.known ? "当前车机或系统不适用" : profile.supportReason();
    }
}
