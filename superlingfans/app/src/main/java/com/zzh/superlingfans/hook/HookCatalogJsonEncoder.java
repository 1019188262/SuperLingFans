package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.Collections;
import java.util.List;
import java.util.Map;

/** Serializes the stable feature catalog protocol consumed by the native interface. */
final class HookCatalogJsonEncoder {
    private HookCatalogJsonEncoder() {
    }

    @NonNull
    static String encode(@NonNull List<HookCatalog.Feature> features,
                         @NonNull Map<String, HookCatalog.FeatureStatus> states,
                         @Nullable VehicleProfileResolver.Profile profile,
                         @Nullable Map<String, List<HookCatalog.Option>> resolvedOptions,
                         @Nullable Map<String, String> optionsResolveStates,
                         @Nullable Map<String, String> optionsResolveMessages) {
        StringBuilder json = new StringBuilder("[");
        for (int index = 0; index < features.size(); index++) {
            if (index > 0) {
                json.append(',');
            }
            HookCatalog.Feature feature = features.get(index);
            HookCatalog.Variant variant = profile == null ? null : feature.resolve(profile);
            boolean supported = variant != null;
            String controlType = supported && variant.controlType != null
                    ? variant.controlType : feature.controlType;
            String behaviorKey = supported && variant.behaviorKey != null
                    ? variant.behaviorKey : feature.behaviorKey;
            String description = supported && variant.description != null
                    ? variant.description : feature.description;
            // 同一功能在不同车型上行为不同时，详情文案按变体的注入计划覆盖
            HookFeaturePresentation presentation = HookFeaturePresentations.forPlan(
                    feature.id, supported ? variant.primaryPlan.planId : null);
            String defaultValue = supported && variant.defaultValue != null
                    ? variant.defaultValue : feature.defaultValue;
            String initialValue = supported && variant.initialValue != null
                    ? variant.initialValue : defaultValue;
            String rangeLabel = supported && variant.rangeLabel != null
                    ? variant.rangeLabel : feature.rangeLabel;
            String rangeUnit = supported && variant.rangeUnit != null
                    ? variant.rangeUnit : feature.rangeUnit;
            List<HookCatalog.Option> options = supported && variant.options != null
                    ? variant.options : feature.options;
            boolean optionsResolved = true;
            if (resolvedOptions != null && ("multi_select_dialog".equals(controlType)
                    || "topbar_config_dialog".equals(controlType)
                    || "app_select_dialog".equals(controlType)
                    || "navi_options_dialog".equals(controlType)
                    || "gesture_config_dialog".equals(controlType)
                    || "ordered_items_dialog".equals(controlType))) {
                optionsResolved = resolvedOptions.containsKey(feature.id);
                options = optionsResolved
                        ? resolvedOptions.get(feature.id) : Collections.emptyList();
            }
            String optionsResolveState = optionsResolved ? "ready" : "unresolved";
            String optionsResolveMessage = "";
            if (optionsResolveStates != null && optionsResolveStates.containsKey(feature.id)) {
                optionsResolveState = optionsResolveStates.get(feature.id);
            }
            if (optionsResolveMessages != null && optionsResolveMessages.containsKey(feature.id)) {
                optionsResolveMessage = optionsResolveMessages.get(feature.id);
            }
            HookCatalog.FeatureStatus status = states.get(feature.id);
            if (status == null) {
                status = new HookCatalog.FeatureStatus("READY", "", false, defaultValue,
                        "", false, false);
            }
            String state = supported ? status.state : "UNSUPPORTED";
            String message = supported ? status.message : supportReason(profile);
            boolean hotDisableSupported = supported && variant.hasHotDisable();
            String lifecycleScope = supported ? variant.lifecycleScope().jsonValue : "";
            String runtimeTransitionKey = supported
                    && variant.primaryPlan.runtimeTransitionKey != null
                    ? variant.primaryPlan.runtimeTransitionKey : "";
            json.append("{\"id\":\"").append(escape(feature.id))
                    .append("\",\"group\":\"").append(escape(feature.group))
                    .append("\",\"title\":\"").append(escape(feature.title))
                    .append("\",\"description\":\"").append(escape(description))
                    .append("\",\"intro\":\"").append(escape(presentation.intro))
                    .append("\",\"highlights\":[");
            for (int highlightIndex = 0;
                 highlightIndex < presentation.highlights.size(); highlightIndex++) {
                if (highlightIndex > 0) json.append(',');
                json.append('"').append(escape(presentation.highlights.get(highlightIndex)))
                        .append('"');
            }
            json.append(']')
                    .append(",\"bestFor\":\"").append(escape(presentation.bestFor))
                    .append("\",\"notice\":\"").append(escape(presentation.notice))
                    .append("\",\"strongDependency\":").append(feature.strongDependency)
                    .append(",\"supported\":").append(supported)
                    .append(",\"supportReason\":\"")
                    .append(escape(supported ? "" : supportReason(profile)))
                    .append("\",\"state\":\"").append(escape(state))
                    .append("\",\"message\":\"").append(escape(message))
                    .append("\",\"desiredEnabled\":")
                    .append(supported && status.desiredEnabled)
                    .append(",\"controlType\":\"").append(escape(controlType))
                    .append("\",\"behaviorKey\":\"").append(escape(behaviorKey))
                    .append("\",\"defaultValue\":\"").append(escape(defaultValue))
                    .append("\",\"initialValue\":\"").append(escape(initialValue))
                    .append("\",\"rangeLabel\":\"")
                    .append(escape(rangeLabel == null ? "" : rangeLabel))
                    .append("\",\"rangeUnit\":\"")
                    .append(escape(rangeUnit == null ? "" : rangeUnit))
                    .append("\",\"selectedValue\":\"").append(escape(status.selectedValue))
                    .append("\",\"actualValue\":\"").append(escape(status.actualValue))
                    .append("\",\"actualLabel\":\"").append(escape(status.actualLabel))
                    .append("\",\"stateLabel\":\"").append(escape(status.stateLabel))
                    .append("\",\"applying\":").append(status.applying)
                    .append(",\"restoreAvailable\":").append(status.restoreAvailable)
                    .append(",\"optionsResolved\":").append(optionsResolved)
                    .append(",\"optionsResolveState\":\"")
                    .append(escape(optionsResolveState)).append("\"")
                    .append(",\"optionsResolveMessage\":\"")
                    .append(escape(optionsResolveMessage)).append("\"")
                    .append(",\"options\":[");
            for (int optionIndex = 0; optionIndex < options.size(); optionIndex++) {
                if (optionIndex > 0) json.append(',');
                HookCatalog.Option option = options.get(optionIndex);
                json.append("{\"value\":\"").append(escape(option.value))
                        .append("\",\"label\":\"").append(escape(option.label))
                        .append("\",\"group\":\"").append(escape(option.group)).append("\"}");
            }
            json.append(']')
                    .append(",\"hotDisableSupported\":").append(hotDisableSupported)
                    .append(",\"lifecycleScope\":\"").append(lifecycleScope).append("\"")
                    .append(",\"runtimeTransitionKey\":\"")
                    .append(escape(runtimeTransitionKey)).append("\"")
                    .append('}');
        }
        return json.append(']').toString();
    }

    @NonNull
    private static String supportReason(@Nullable VehicleProfileResolver.Profile profile) {
        if (profile == null) {
            return "等待车型信息";
        }
        return profile.known ? "当前车机或系统不适用" : profile.supportReason();
    }

    @NonNull
    private static String escape(@NonNull String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}
