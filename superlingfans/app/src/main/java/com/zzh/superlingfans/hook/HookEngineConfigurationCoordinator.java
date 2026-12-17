package com.zzh.superlingfans.hook;

import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.adb.AdbShellClient;

import java.util.List;

/** Coordinates feature option resolution and top-bar boot cache validation. */
final class HookEngineConfigurationCoordinator {
    interface ProfileProvider {
        @NonNull VehicleProfileResolver.Profile current();
    }

    interface RuntimeVersionProvider {
        @NonNull String expectedVersion(@NonNull HookCatalog.Feature feature,
                                        @NonNull HookCatalog.HookPlan plan);
    }

    private static final String TAG = "SuperLingFansHook";
    private static final String TOPBAR_FEATURE_ID = "systemui_topbar_config_hook";
    private static final String TOPBAR_SNAPSHOT_COMMAND =
            "printf 'target_pids='; pidof com.android.systemui 2>/dev/null; "
                    + "printf '\nboot='; cat /proc/sys/kernel/random/boot_id 2>/dev/null; "
                    + "printf '\nstate='; getprop debug.lf.systemui_topbar_state; "
                    + "printf '\nversion='; getprop debug.lf.systemui_topbar_version; "
                    + "printf '\nprofile='; getprop debug.lf.systemui_topbar_profile; "
                    + "printf '\nmarker_pid='; getprop debug.lf.systemui_topbar_pid; "
                    + "printf '\nelements='; getprop debug.lf.systemui_topbar_elements; "
                    + "printf '\nconfig_hash='; getprop debug.lf.systemui_topbar_config_hash; "
                    + "printf '\nconfig_mask='; getprop debug.lf.systemui_topbar_config; "
                    + "printf '\nconfig='; head -n 1 " + TopbarFeatureBehavior.CONFIG_PATH
                    + " 2>/dev/null";

    private final AdbShellClient adbClient;
    private final HookRuntimeTransport transport;
    private final HookFeatureBehaviorRegistry behaviorRegistry;
    private final HookEngineCatalogState catalogState;
    private final TopbarResolvedOptionsCache topbarCache;
    private final ProfileProvider profileProvider;
    private final RuntimeVersionProvider runtimeVersionProvider;
    private final Runnable stateNotifier;

    HookEngineConfigurationCoordinator(
            @NonNull AdbShellClient adbClient,
            @NonNull HookRuntimeTransport transport,
            @NonNull HookFeatureBehaviorRegistry behaviorRegistry,
            @NonNull HookEngineCatalogState catalogState,
            @NonNull TopbarResolvedOptionsCache topbarCache,
            @NonNull ProfileProvider profileProvider,
            @NonNull RuntimeVersionProvider runtimeVersionProvider,
            @NonNull Runnable stateNotifier) {
        this.adbClient = adbClient;
        this.transport = transport;
        this.behaviorRegistry = behaviorRegistry;
        this.catalogState = catalogState;
        this.topbarCache = topbarCache;
        this.profileProvider = profileProvider;
        this.runtimeVersionProvider = runtimeVersionProvider;
        this.stateNotifier = stateNotifier;
    }

    @NonNull
    HookEngine.ConfigurationPreflightResult preflight(
            @NonNull String featureId,
            @NonNull VehicleProfileResolver.Profile profile,
            @NonNull String confirmedBootId) {
        HookCatalog.Feature feature = HookCatalog.find(featureId);
        if (feature == null || !TOPBAR_FEATURE_ID.equals(featureId)
                || !("multi_select_dialog".equals(effectiveControlType(feature, profile))
                || "topbar_config_dialog".equals(effectiveControlType(feature, profile)))) {
            return result(HookEngine.ConfigurationPreflightState.FAILED,
                    "reconciliation", "该功能没有可读取的设置");
        }
        String resolvedSource = catalogState.resolvedSource(featureId);
        if (resolvedSource != null) {
            catalogState.markOptionResolution(featureId, "ready", "");
            return result(HookEngine.ConfigurationPreflightState.READY, resolvedSource, "");
        }
        HookCatalog.Variant variant = feature.resolve(profile);
        if (variant == null || variant.primaryPlan.expectedProfile == null
                || !HookBootCyclePolicy.isValidBootId(confirmedBootId)) {
            return result(HookEngine.ConfigurationPreflightState.NEED_RECONCILIATION,
                    "reconciliation", "");
        }
        List<HookCatalog.Option> declared = variant.options != null
                ? variant.options : feature.options;
        TopbarResolvedOptionsCache.Identity cachedIdentity = topbarCacheIdentity(
                feature, profile, variant, confirmedBootId);
        List<HookCatalog.Option> cached = cachedIdentity == null ? null
                : topbarCache.restore(cachedIdentity, declared);
        if (cached != null) {
            catalogState.putResolvedOptions(featureId, cached, "boot_cache");
            stateNotifier.run();
            return result(HookEngine.ConfigurationPreflightState.READY, "boot_cache", "");
        }
        String runtimeVersion = runtimeVersionProvider.expectedVersion(
                feature, variant.primaryPlan);
        if (runtimeVersion.isEmpty()) {
            return result(HookEngine.ConfigurationPreflightState.NEED_RECONCILIATION,
                    "reconciliation", "");
        }
        TopbarRuntimeSnapshotPolicy.Expected expected = new TopbarRuntimeSnapshotPolicy.Expected(
                confirmedBootId, runtimeVersion, variant.primaryPlan.expectedProfile);
        TopbarRuntimeSnapshotPolicy.Snapshot snapshot = TopbarRuntimeSnapshotPolicy.parse(
                adbClient.execute(TOPBAR_SNAPSHOT_COMMAND), expected);
        List<HookCatalog.Option> resolved = snapshot == null ? null
                : TopbarFeatureBehavior.resolveOptionsFromMask(
                        declared, expected.profile, snapshot.elementsMask);
        VehicleProfileResolver.Profile currentProfile = profileProvider.current();
        HookCatalog.Variant currentVariant = feature.resolve(currentProfile);
        if (resolved == null || currentVariant == null
                || !currentProfile.model.equals(profile.model)
                || currentProfile.sdkInt != profile.sdkInt
                || !currentVariant.primaryPlan.scriptId.equals(variant.primaryPlan.scriptId)
                || !currentVariant.primaryPlan.runtimeContractId.equals(
                        variant.primaryPlan.runtimeContractId)
                || !snapshot.bootId.equalsIgnoreCase(confirmedBootId)) {
            return result(HookEngine.ConfigurationPreflightState.NEED_RECONCILIATION,
                    "reconciliation", "");
        }
        TopbarResolvedOptionsCache.Identity identity = topbarCacheIdentity(
                feature, currentProfile, currentVariant, snapshot.bootId);
        if (identity == null || !topbarCache.save(identity, resolved, declared)) {
            return result(HookEngine.ConfigurationPreflightState.NEED_RECONCILIATION,
                    "reconciliation", "");
        }
        catalogState.putResolvedOptions(featureId, resolved, "runtime_snapshot");
        stateNotifier.run();
        return result(HookEngine.ConfigurationPreflightState.READY, "runtime_snapshot", "");
    }

    boolean ensureResolvedOptions(@NonNull HookCatalog.Feature feature,
                                  @NonNull HookCatalog.Variant variant,
                                  @NonNull VehicleProfileResolver.Profile profile,
                                  @NonNull String confirmedBootId) {
        return catalogState.hasResolvedOptions(feature.id)
                || refreshResolvedOptions(feature, variant, profile, confirmedBootId);
    }

    boolean refreshResolvedOptions(@NonNull HookCatalog.Feature feature,
                                   @NonNull HookCatalog.Variant variant,
                                   @NonNull VehicleProfileResolver.Profile profile,
                                   @NonNull String confirmedBootId) {
        List<HookCatalog.Option> declared = variant.options != null
                ? variant.options : feature.options;
        List<HookCatalog.Option> resolved = behavior(feature, profile)
                .resolveOptions(declared, transport);
        if (resolved == null) {
            catalogState.removeResolvedOptions(feature.id);
            return false;
        }
        String source = null;
        if (TOPBAR_FEATURE_ID.equals(feature.id)) {
            TopbarResolvedOptionsCache.Identity identity = topbarCacheIdentity(
                    feature, profile, variant, confirmedBootId);
            if (identity == null) {
                catalogState.removeResolvedOptions(feature.id);
                return false;
            }
            boolean persisted = topbarCache.save(identity, resolved, declared);
            if (!persisted) Log.w(TAG, "顶栏项目缓存保存失败");
            Log.i(TAG, "顶栏项目来源=runtime count=" + resolved.size()
                    + " persisted=" + persisted);
            source = "reconciliation";
        }
        catalogState.putResolvedOptions(feature.id, resolved, source);
        return true;
    }

    boolean refreshLocalResolvedOptions(@NonNull VehicleProfileResolver.Profile profile) {
        boolean allReady = true;
        for (HookCatalog.Feature feature : HookCatalog.all()) {
            String controlType = effectiveControlType(feature, profile);
            if (!("app_select_dialog".equals(controlType)
                    || "navi_options_dialog".equals(controlType)
                    || "gesture_config_dialog".equals(controlType)
                    || "ordered_items_dialog".equals(controlType))) continue;
            HookCatalog.Variant variant = feature.resolve(profile);
            if (variant == null) {
                catalogState.clearResolvedOptions(feature.id, false, "unresolved", "");
                continue;
            }
            List<HookCatalog.Option> declared = variant.options != null
                    ? variant.options : feature.options;
            List<HookCatalog.Option> resolved = behavior(feature, profile)
                    .resolveOptions(declared, transport);
            if (resolved == null || resolved.isEmpty()) {
                catalogState.clearResolvedOptions(
                        feature.id, false, "error", "未找到可启动的应用");
                allReady = false;
            } else {
                catalogState.putResolvedOptions(feature.id, resolved, "local_apps");
            }
        }
        return allReady;
    }

    void restoreCachedResolvedOptions(@NonNull VehicleProfileResolver.Profile profile,
                                      @NonNull String bootId) {
        HookCatalog.Feature feature = HookCatalog.find(TOPBAR_FEATURE_ID);
        HookCatalog.Variant variant = feature == null ? null : feature.resolve(profile);
        TopbarResolvedOptionsCache.Identity identity = variant == null ? null
                : topbarCacheIdentity(feature, profile, variant, bootId);
        List<HookCatalog.Option> restored = null;
        if (feature != null && variant != null && identity != null) {
            List<HookCatalog.Option> declared = variant.options != null
                    ? variant.options : feature.options;
            restored = topbarCache.restore(identity, declared);
        }
        boolean alreadyResolved = catalogState.hasResolvedOptions(TOPBAR_FEATURE_ID);
        if (restored == null) {
            catalogState.clearResolvedOptions(
                    TOPBAR_FEATURE_ID, true, "unresolved", "");
        } else {
            catalogState.putResolvedOptions(TOPBAR_FEATURE_ID, restored,
                    alreadyResolved ? "memory" : "boot_cache");
            if (!alreadyResolved) {
                Log.i(TAG, "顶栏项目来源=cache count=" + restored.size());
            }
        }
    }

    void clearTopbarState() {
        topbarCache.clear();
        catalogState.clearResolvedOptions(TOPBAR_FEATURE_ID, true, "unresolved", "");
    }

    private HookFeatureBehavior behavior(@NonNull HookCatalog.Feature feature,
                                         @NonNull VehicleProfileResolver.Profile profile) {
        HookCatalog.Variant variant = feature.resolve(profile);
        String behaviorKey = variant != null && variant.behaviorKey != null
                ? variant.behaviorKey : feature.behaviorKey;
        return behaviorRegistry.get(behaviorKey);
    }

    @NonNull
    private static String effectiveControlType(@NonNull HookCatalog.Feature feature,
                                               @NonNull VehicleProfileResolver.Profile profile) {
        HookCatalog.Variant variant = feature.resolve(profile);
        return variant != null && variant.controlType != null
                ? variant.controlType : feature.controlType;
    }

    @Nullable
    private TopbarResolvedOptionsCache.Identity topbarCacheIdentity(
            @NonNull HookCatalog.Feature feature,
            @NonNull VehicleProfileResolver.Profile profile,
            @NonNull HookCatalog.Variant variant,
            @NonNull String bootId) {
        HookCatalog.HookPlan plan = variant.primaryPlan;
        if (!HookBootCyclePolicy.isValidBootId(bootId) || plan.expectedProfile == null) return null;
        String runtimeVersion = runtimeVersionProvider.expectedVersion(feature, plan);
        if (runtimeVersion.isEmpty()) return null;
        return new TopbarResolvedOptionsCache.Identity(bootId, profile.model, profile.sdkInt,
                plan.expectedProfile, plan.scriptId, runtimeVersion);
    }

    @NonNull
    private static HookEngine.ConfigurationPreflightResult result(
            @NonNull HookEngine.ConfigurationPreflightState state,
            @NonNull String source,
            @NonNull String message) {
        return new HookEngine.ConfigurationPreflightResult(state, source, message);
    }
}
