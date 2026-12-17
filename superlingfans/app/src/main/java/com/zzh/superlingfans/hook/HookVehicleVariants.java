package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookVariantSupport.*;
import static com.zzh.superlingfans.hook.HookVehiclePlans.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.BuildConfig;
import com.zzh.superlingfans.hook.HookCatalog.Variant;

import java.util.Arrays;

/** Resolves vehicle function and status plans for the selected vehicle. */
final class HookVehicleVariants {
    private HookVehicleVariants() {
    }

    @Nullable
    static Variant resolveAdvancedAudio(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(ADVANCED_AUDIO_F520M0, "advanced_audio_f511s",
                    "切换原车音响的 DTS 或 Arkamys 音效", "off",
                    Arrays.asList(option("off", "关闭"), option("dts", "DTS"),
                            option("arkamys", "Arkamys")));
        }
        if (isModel(profile, "F510S") && profile.sdkInt == 28) {
            return new Variant(ADVANCED_AUDIO_F510S, "advanced_audio_f510s",
                    "启用原车 AKM 3D 音效链路", "off",
                    Arrays.asList(option("off", "恢复原车"), option("akm_3d", "AKM 3D")));
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(ADVANCED_AUDIO_HUAQIN, "advanced_audio_f511s",
                "切换原车音响的 DTS 或 Arkamys 音效", "off",
                Arrays.asList(option("off", "关闭"), option("dts", "DTS"),
                        option("arkamys", "Arkamys"))) : null;
    }

    @Nullable
    static Variant resolveAvmSpeedUnlock(@NonNull VehicleProfileResolver.Profile profile) {
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return new Variant(AVM_SPEED_UNLOCK_HUAQIN);
        }
        if (profile.sdkInt == 28 && isModel(profile, "F510C")) {
            return new Variant(AVM_SPEED_UNLOCK_F510C);
        }
        // EQ100：实测该车型 360 全景的退出由 com.dji.autoivi 的 AvmServiceManager
        // 独立控制，注入 inneravmservice 无法拦截（车速 30km/h 仍会提示并关闭），
        // 因此本车型不提供该功能，避免用户开启后无效。
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(AVM_SPEED_UNLOCK_EQ100L);
        }
        return BuildConfig.DEBUG && isModel(profile, "F510S")
                ? new Variant(AVM_SPEED_UNLOCK_F510S) : null;
    }

    @Nullable
    static Variant resolveReverseLine(@NonNull VehicleProfileResolver.Profile profile) {
        // 缤果系列里只给 E260MCE（缤果 Plus）：它的原厂预设是 1280×720，
        // 换 1920×1080 屏后辅助线会按 773×553 画进 1160×830 的相机区。
        if (profile.sdkInt == 28 && isModel(profile, "BINGO_SERIES")
                && profile.project.startsWith("E260MCE")) {
            return new Variant(REVERSE_LINE_BINGO);
        }
        return null;
    }

    @Nullable
    static Variant resolveApaMultiView(@NonNull VehicleProfileResolver.Profile profile) {
        return isModel(profile, "F410S") ? new Variant(APA_MULTI_VIEW_F410S) : null;
    }

    @Nullable
    static Variant resolveHvacPopup(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(HVAC_F520M);
        }
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return new Variant(HVAC_HUAQIN);
        }
        if (isModel(profile, "F510S")) return new Variant(HVAC_F510S);
        if (isModel(profile, "F410S")) return new Variant(HVAC_F410S);
        if (isModel(profile, "BINGO_SERIES")) return new Variant(HVAC_BINGO);
        return isModel(profile, "E260S") ? new Variant(HVAC_E260S) : null;
    }

    @Nullable
    static Variant resolvePowerOff(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(POWEROFF_F520M);
        }
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return new Variant(POWEROFF_HUAQIN);
        }
        if (isModel(profile, "EQ100")) return new Variant(POWEROFF_EQ100);
        if (isModel(profile, "EQ100L")) return new Variant(POWEROFF_EQ100L);
        if (isModel(profile, "F510S")) return new Variant(POWEROFF_F510S);
        if (isModel(profile, "BINGO_SERIES")) return new Variant(POWEROFF_BINGO);
        return isModel(profile, "E260S") ? new Variant(POWEROFF_E260S) : null;
    }

    @Nullable
    static Variant resolveDoorState(@NonNull VehicleProfileResolver.Profile profile) {
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(DOOR_STATE_HUAQIN) : null;
    }
}
