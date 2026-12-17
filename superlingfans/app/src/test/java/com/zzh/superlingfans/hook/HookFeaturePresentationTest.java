package com.zzh.superlingfans.hook;

import org.junit.Test;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.Set;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

public final class HookFeaturePresentationTest {
    @Test
    public void everyCatalogFeatureHasCompletePresentationWithoutOrphanIds() {
        Set<String> catalogIds = new LinkedHashSet<>();
        assertEquals(36, HookCatalog.all().size());

        for (HookCatalog.Feature feature : HookCatalog.all()) {
            catalogIds.add(feature.id);
            HookFeaturePresentation presentation = feature.presentation;
            assertNotNull(feature.id, presentation);
            assertFalse(feature.id, presentation.intro.trim().isEmpty());
            assertTrue(feature.id, presentation.highlights.size() >= 2);
            assertTrue(feature.id, presentation.highlights.size() <= 4);
            for (String highlight : presentation.highlights) {
                assertFalse(feature.id, highlight.trim().isEmpty());
            }
            assertFalse(feature.id, presentation.bestFor.trim().isEmpty());
            assertFalse(feature.id, presentation.notice.trim().isEmpty());
        }

        assertEquals(catalogIds, HookFeaturePresentations.ids());
    }

    @Test
    public void catalogJsonContainsValidPresentationWithoutRemoteAssets() throws Exception {
        String json = HookCatalog.toJson(
                Collections.<String, HookCatalog.FeatureStatus>emptyMap(), null);
        JSONArray catalog = new JSONArray(json);

        assertTrue(json.startsWith("["));
        assertTrue(json.endsWith("]"));
        assertEquals(36, catalog.length());
        assertEquals(36, occurrences(json, "\"intro\":"));
        assertEquals(36, occurrences(json, "\"highlights\":"));
        assertEquals(36, occurrences(json, "\"bestFor\":"));
        assertEquals(36, occurrences(json, "\"notice\":"));
        assertEquals(0, occurrences(json, "\"previewAsset\":"));
        for (int index = 0; index < catalog.length(); index++) {
            JSONObject feature = catalog.getJSONObject(index);
            assertFalse(feature.getString("intro").isEmpty());
            assertTrue(feature.getJSONArray("highlights").length() >= 2);
            assertFalse(feature.getString("bestFor").isEmpty());
            assertFalse(feature.getString("notice").isEmpty());
            assertFalse(feature.has("previewAsset"));
            assertTrue(feature.has("description"));
            assertTrue(feature.has("controlType"));
        }
    }

    private static int occurrences(String value, String token) {
        int count = 0;
        int offset = 0;
        while ((offset = value.indexOf(token, offset)) >= 0) {
            count++;
            offset += token.length();
        }
        return count;
    }
}
