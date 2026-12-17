package com.zzh.superlingfans.hook;

import static com.zzh.superlingfans.hook.HookSteeringVoicePlans.*;
import static com.zzh.superlingfans.hook.HookVariantSupport.*;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.zzh.superlingfans.hook.HookCatalog.Variant;

import java.util.Collections;

/** Resolves steering controls and Xiaoling voice plans for the selected vehicle. */
final class HookSteeringVoiceVariants {
    private HookSteeringVoiceVariants() {
    }

    @Nullable
    static Variant resolveHomeButton(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return starKeyVariant(HOME_BUTTON_F520M);
        }
        if (usesHuaqinHookFamily(profile) && profile.sdkInt == 33) {
            return starKeyVariant(HOME_BUTTON_HUAQIN);
        }
        if (isModel(profile, "F510S")) return starKeyVariant(HOME_BUTTON_F510S);
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return starKeyVariant(HOME_BUTTON_F410S);
        }
        return isModel(profile, "F510C") && profile.sdkInt == 28
                ? starKeyVariant(HOME_BUTTON_F510C) : null;
    }

    @NonNull
    private static Variant starKeyVariant(@NonNull HookCatalog.HookPlan plan) {
        return new Variant(plan, "app_select_dialog", "star_key_app",
                "选择按下星号键后立即打开的应用", "off", "off",
                Collections.emptyList());
    }

    @Nullable
    static Variant resolveSteeringKey(@NonNull VehicleProfileResolver.Profile profile) {
        if (!profile.known) return null;
        if (profile.sdkInt == 28) {
            if (isModel(profile, "F510S")) return new Variant(STEERING_F510S);
            if (isModel(profile, "F510C")) return new Variant(STEERING_F510C);
            if (isModel(profile, "F410S")) return new Variant(STEERING_F410S);
            if (isModel(profile, "EQ100")) return new Variant(STEERING_EQ100);
            if (isModel(profile, "EQ100L")) return new Variant(STEERING_EQ100L);
            if (isModel(profile, "BINGO_SERIES")) return new Variant(STEERING_BINGO);
            if (isModel(profile, "E260S")) return new Variant(STEERING_E260S);
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(STEERING_HUAQIN_HARDKEY, STEERING_HUAQIN_VOICE) : null;
    }

    @Nullable
    static Variant resolveVoiceCamp(@NonNull VehicleProfileResolver.Profile profile) {
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(VOICE_CAMP_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveVoiceNaviRedirect(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F510C") && profile.sdkInt == 28) {
            return new Variant(VOICE_NAVI_REDIRECT_F510C);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100")) {
            return new Variant(VOICE_NAVI_REDIRECT_EQ100);
        }
        if (profile.sdkInt == 28 && isModel(profile, "EQ100L")) {
            return new Variant(VOICE_NAVI_REDIRECT_EQ100L);
        }
        if (isModel(profile, "F510S") && profile.sdkInt == 28) {
            return new Variant(VOICE_NAVI_REDIRECT_F510S);
        }
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(VOICE_NAVI_REDIRECT_F410S);
        }
        // BINGO_SERIES 还包含其他缤果车型；只对 E260MCE（缤果 Plus）开放，
        // 避免在未验证的车型上改走第三方导航。
        if (isModel(profile, "BINGO_SERIES")
                && profile.sdkInt == 28
                && profile.project.startsWith("E260MCE")) {
            // 辅助计划负责把原车地图的界面按住（进程可后台跑，界面不出现），
            // 直接导航模式下还要靠它拿到 psmap 搜索回来的经纬度。
            return new Variant(VOICE_NAVI_REDIRECT_BINGO,
                    "navi_options_dialog", "amap_package",
                    "选择用于导航的高德应用，以及直接导航或先出候选列表；"
                            + "两种方式都只调第三方地图，原车地图界面不会出现",
                    "off", "off", Collections.emptyList(),
                    PSMAP_SUPPRESS_BINGO);
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(VOICE_NAVI_REDIRECT_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveVoiceThirdPartyApp(@NonNull VehicleProfileResolver.Profile profile) {
        if (isModel(profile, "F510C") && profile.sdkInt == 28) {
            return new Variant(VOICE_THIRD_PARTY_APP_F510C);
        }
        if (isModel(profile, "F510S") && profile.sdkInt == 28) {
            return new Variant(VOICE_THIRD_PARTY_APP_F510S);
        }
        if (isModel(profile, "EQ100") && profile.sdkInt == 28) {
            return new Variant(VOICE_THIRD_PARTY_APP_EQ100);
        }
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(VOICE_THIRD_PARTY_APP_HUAQIN) : null;
    }

    @Nullable
    static Variant resolveLyraTips(@NonNull VehicleProfileResolver.Profile profile) {
        if (!profile.known || isModel(profile, "LITE_GENERIC")) return null;
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(LYRA_TIPS_F520M);
        }
        if (usesHuaqinHookFamily(profile)) {
            return profile.sdkInt == 33 ? new Variant(LYRA_TIPS_HUAQIN) : null;
        }
        if (isLegacyPateo(profile) && isKnownNon2xx(profile)) {
            if (isModel(profile, "F510S")) return new Variant(LYRA_TIPS_LEGACY_F510S);
            if (isModel(profile, "F410S")) return new Variant(LYRA_TIPS_LEGACY_F410S);
            if (isModel(profile, "BINGO_SERIES")) return new Variant(LYRA_TIPS_LEGACY_BINGO);
            if (isModel(profile, "E260S")) return new Variant(LYRA_TIPS_LEGACY_E260S);
        }
        if (isModel(profile, "F510S")) return new Variant(LYRA_TIPS_F510S);
        if (isModel(profile, "F410S")) return new Variant(LYRA_TIPS_F410S);
        if (isModel(profile, "BINGO_SERIES")) return new Variant(LYRA_TIPS_BINGO);
        if (isModel(profile, "E260S")) return new Variant(LYRA_TIPS_E260S);
        if (isModel(profile, "F510C")) return new Variant(LYRA_TIPS_F510C);
        if (isModel(profile, "EQ100")) return new Variant(LYRA_TIPS_EQ100);
        return isModel(profile, "EQ100L") ? new Variant(LYRA_TIPS_EQ100L) : null;
    }

    @Nullable
    static Variant resolveLyraSuppress(@NonNull VehicleProfileResolver.Profile profile) {
        if (isF520M0(profile) && profile.sdkInt == 33) {
            return new Variant(LYRA_SUPPRESS_F520M);
        }
        if (isModel(profile, "F410S") && profile.sdkInt == 28) {
            return new Variant(LYRA_SUPPRESS_F410S);
        }
        if (isModel(profile, "F510C")) return new Variant(LYRA_SUPPRESS_F510C);
        if (isModel(profile, "EQ100")) return new Variant(LYRA_SUPPRESS_EQ100);
        if (isModel(profile, "EQ100L")) return new Variant(LYRA_SUPPRESS_EQ100L);
        if (isModel(profile, "F510S")) return new Variant(LYRA_SUPPRESS_F510S);
        return usesHuaqinHookFamily(profile) && profile.sdkInt == 33
                ? new Variant(LYRA_SUPPRESS_HUAQIN) : null;
    }
}
