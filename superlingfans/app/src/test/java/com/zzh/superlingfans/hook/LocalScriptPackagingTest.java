package com.zzh.superlingfans.hook;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.security.MessageDigest;
import java.util.stream.Stream;

public final class LocalScriptPackagingTest {
    @Test
    public void apkBundlesEveryLocalScriptWithoutSl1Ciphertext() throws Exception {
        Path moduleRoot = Paths.get(System.getProperty("user.dir"));
        Path assetRoot = moduleRoot.resolve("src/main/assets/frida");
        assertTrue(Files.isDirectory(assetRoot));
        Path localManifest = assetRoot.resolve("local_hooks.json");
        assertTrue(Files.isRegularFile(localManifest));
        JSONObject payload = new JSONObject(new String(
                Files.readAllBytes(localManifest), StandardCharsets.UTF_8));
        JSONArray scripts = payload.getJSONArray("scripts");
        assertEquals(173, scripts.length());
        for (int index = 0; index < scripts.length(); index++) {
            JSONObject script = scripts.getJSONObject(index);
            String runtimeVersion = script.getString("runtimeVersion");
            assertTrue(runtimeVersion.startsWith("opensource-"));
            Path scriptPath = assetRoot.resolve(script.getString("assetPath")
                    .substring("frida/".length()));
            String text = new String(Files.readAllBytes(scriptPath), StandardCharsets.UTF_8);
            assertTrue(script.getString("scriptId"),
                    text.contains("\"" + runtimeVersion + "\""));
        }
        try (Stream<Path> paths = Files.list(assetRoot)) {
            assertEquals(173L, paths.filter(path -> path.toString().endsWith(".js")).count());
        }
        try (Stream<Path> paths = Files.walk(moduleRoot.resolve("src/main/assets"))) {
            assertFalse(paths.anyMatch(path -> path.toString().endsWith(".sl")));
        }
        assertTrue(Files.isRegularFile(moduleRoot.resolve(
                "src/main/assets/frida-inject-17.30.0.gz")));
    }

    @Test
    public void localManifestBindsEveryPlanAndAsset() throws Exception {
        Path path = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/assets/frida/local_hooks.json");
        JSONObject payload = new JSONObject(new String(
                Files.readAllBytes(path), StandardCharsets.UTF_8));
        assertEquals(1, payload.getInt("schemaVersion"));
        assertEquals(1, payload.getLong("releaseSequence"));
        assertTrue(payload.getString("buildId").startsWith("local-"));
        LocalHookManifest manifest = LocalHookManifest.parse(Files.readAllBytes(path));
        assertEquals(173, manifest.scriptCount());
        assertEquals(159, manifest.contractCount());
        JSONArray contracts = payload.getJSONArray("contracts");
        for (int index = 0; index < contracts.length(); index++) {
            JSONArray plans = contracts.getJSONObject(index).getJSONArray("plans");
            for (int planIndex = 0; planIndex < plans.length(); planIndex++) {
                JSONObject plan = plans.getJSONObject(planIndex);
                JSONObject script = plan.getJSONObject("script");
                String binding = plan.getString("planId") + "|"
                        + plan.getString("runtimeContractId");
                JSONArray bindings = script.getJSONArray("planBindings");
                boolean found = false;
                for (int bindingIndex = 0; bindingIndex < bindings.length(); bindingIndex++) {
                    if (binding.equals(bindings.getString(bindingIndex))) found = true;
                }
                assertTrue(binding, found);
            }
        }
    }

    @Test
    public void compatibilityIgnoresSystemVersionWithinModelAndSdk() throws Exception {
        Path path = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/assets/frida/local_hooks.json");
        LocalHookManifest manifest = LocalHookManifest.parse(Files.readAllBytes(path));
        LocalHookManifest.Contract huaqin = manifest.findContract("hvac_popup_hook", "huaqin");
        assertNotNull(huaqin);
        assertTrue(huaqin.compatibility.matches("HUAQIN", 33, "TKQ1.250228.001 test-keys", "999"));
        assertFalse(huaqin.compatibility.matches("HUAQIN", 32, "TKQ1.231110.001 test-keys", ""));
        assertFalse(huaqin.compatibility.matches("F510C", 33, "TKQ1.231110.001 test-keys", ""));

        LocalHookManifest.Contract f510c = manifest.findContract("usb_grant_hook", "f510c");
        assertNotNull(f510c);
        assertTrue(f510c.compatibility.matches("F510C", 28, "V4.1.36", "136"));
        assertTrue(f510c.compatibility.matches("F510C", 28, "V4.1.39", "139"));
        assertTrue(f510c.compatibility.matches("F510C", 28, "V9.9.9", "999"));
        assertFalse(f510c.compatibility.matches("F510C", 33, "V4.1.39", "139"));
        assertFalse(f510c.compatibility.matches("F510S", 28, "V4.1.39", "139"));
    }

    @Test
    public void previewAnyCompatibilityMatchesLocalRuntime() throws Exception {
        Path path = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/assets/frida/local_hooks.json");
        LocalHookManifest manifest = LocalHookManifest.parse(Files.readAllBytes(path));
        LocalHookManifest.Contract contract = manifest.findContract("usb_grant_hook", "eq100");
        assertNotNull(contract);
        assertTrue(contract.compatibility.matches("EQ100", 28, "V4.8.22", "822"));
        assertFalse(contract.compatibility.matches("F510C", 28, "V4.8.22", "822"));
        assertFalse(contract.compatibility.matches("EQ100", 33, "V4.8.22", "822"));
    }

    /**
     * 运行期 LocalHookArtifactStore 会按索引里的 bytes/sha256 逐字节校验 assets 里的脚本，
     * 索引与文件只要有一个字节不同，所有注入型功能都会停在 SCRIPT_UNAVAILABLE。
     * 最常见的诱因是 Windows 工作区把 *.js 转成 CRLF，所以这里连行尾一起断言。
     */
    @Test
    public void everyLocalScriptMatchesManifestBytesAndSha256() throws Exception {
        Path assetRoot = Paths.get(System.getProperty("user.dir"))
                .resolve("src/main/assets/frida");
        JSONObject payload = new JSONObject(new String(Files.readAllBytes(
                assetRoot.resolve("local_hooks.json")), StandardCharsets.UTF_8));
        JSONArray scripts = payload.getJSONArray("scripts");
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        for (int index = 0; index < scripts.length(); index++) {
            JSONObject script = scripts.getJSONObject(index);
            String name = script.getString("assetPath").substring("frida/".length());
            byte[] bytes = Files.readAllBytes(assetRoot.resolve(name));
            assertEquals(name + " 字节数必须与 local_hooks.json 一致"
                    + "（Windows 行尾转换会让它变大）",
                    script.getLong("bytes"), bytes.length);
            assertEquals(name + " sha256 必须与 local_hooks.json 一致",
                    script.getString("sha256"), hex(digest.digest(bytes)));
            assertFalse(name + " 不能含 CR 行尾",
                    new String(bytes, StandardCharsets.UTF_8).contains("\r"));
        }
    }

    private static String hex(byte[] data) {
        StringBuilder builder = new StringBuilder(data.length * 2);
        for (byte value : data) {
            builder.append(String.format("%02x", value));
        }
        return builder.toString();
    }
}
