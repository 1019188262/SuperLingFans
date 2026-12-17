import Java from "frida-java-bridge";

/**
 * BINGO/E260MCE 小菱语音导航 -> 第三方高德车机版（v2）。
 *
 * 关键链路（2026-12-08 实测）：
 *   云端 NLU 返回 naviPoi 列表
 *   -> AiSpeechDispatchNavi 调 VrNaviManager.voiceNaviUiConnect("MSG_NAVI_POI_AMAP", 列表JSON)
 *   -> 原车 psmap 弹出 POI 选择页
 *   -> 用户选择后 voiceNaviUiConnect("MSG_NAVI_POI_AMAP_SELECT", 单个POI)
 *   -> startNaviRoute(name, slon, slat, dlon, dlat) -> 原车地图导航
 *
 * v2 直接在 POI 列表/选中 POI 阶段拿经纬度，发高德广播，不再打开原车地图。
 */

const TAG = "LF_VOICE_NAVI_BINGO";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__lf_voice_navi_redirect_bingo_installed__";
const PROP_PREFIX = "debug.lf.voice_navi_bingo_";
const PROP_ENABLED = PROP_PREFIX + "enabled";
const PROP_STATE = PROP_PREFIX + "state";
const PROP_PID = PROP_PREFIX + "pid";
const PROP_VERSION = PROP_PREFIX + "version";
const PROP_MODE = PROP_PREFIX + "mode";
// 多 ROM（4.1.52 legacy / 4.2.49 Lyra4）能力位与导航模式。
// 这三个键不挂在 bingo_ 前缀下，App 状态页与 UI 直接读。
const PROP_CAPS = "debug.lf.voice_navi_caps";
const PROP_PROFILE = "debug.lf.voice_navi_profile";
const PROP_NAVI_MODE = "debug.lf.voice_navi_mode";
const PROP_COUNT = PROP_PREFIX + "redirect_count";
const PROP_LAST = PROP_PREFIX + "last_dest";
const PROP_ERROR = PROP_PREFIX + "last_error";
const PROP_SUPPRESS_UNTIL = PROP_PREFIX + "suppress_until";
const SUPPRESS_WINDOW_MS = 12000;
const PROP_MAX_UTF8_BYTES = 90;

// 默认官方高德车机版；可在插件里选择其他已安装的魔改包名。
const AMAP_PACKAGE = "com.autonavi.amapauto";
const PROP_AMAP_PACKAGE = PROP_PREFIX + "amap_package";
const PACKAGE_PATTERN = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+$/;
const AMAP_ACTION = "AUTONAVI_STANDARD_BROADCAST_RECV";
const AMAP_KEY_START_NAVI = 10038;
const FLAG_ACTIVITY_NEW_TASK = 0x10000000;

// 能力探测目标类（两代 ROM 的差异点，见 设计-多ROM适配.md）
const CLS_FRONT_DISPLAY = "com.sgmw.voice_engine.scenehandle.FrontDisplayManager";
const CLS_DISPATCH = "com.sgmw.voice_engine.msg.DispatchManager";
const CLS_NLU_NAVI = "com.sgmw.voice_engine.scenehandle.aispeech.AiSpeechDispatchNavi";
const CLS_VR_NAVI = "com.sgmw.voice_engine.vradapter.VrNaviManager";
const CLS_DESAY_PROXY = "com.aispeech.lyra.adapter.navi.DeSayNaviProxy";
const CLS_VOICE_ENGINE = "com.sgmw.voice_engine.impl.VoiceEngineImpl";
const CLS_TTS = "com.sgmw.voice_engine.impl.TtsEngineImpl";

const NAV_TYPES = new Set<string>([
  "dsv.focus.navi.start.route",
  "dsv.focus.navi.start.dest",
  "dsv.focus.navi.start.dest.strategy",
  "dsv.focus.navi.start.destpass.search.latlon",
  "sgmw.focus.navi.start.route",
  "sgmw.focus.navi.start.dest",
  "sgmw.focus.navi.start.dest.strategy",
  "sgmw.focus.navi.start.destpass.search.latlon",
]);
let lastPoiAt = 0;

const OPEN_TYPES = new Set<string>([
  "dsv.focus.navi.open",
  "sgmw.focus.navi.open",
]);

const QUERY_TYPES = new Set<string>([
  "dsv.focus.navi.query.dest",
  "sgmw.focus.navi.query.dest",
  // 4.2.49 实测补充：附近/沿途搜索也走同一层，不拦就会拉起原车地图
  "dsv.focus.navi.query.near.cur",
  "dsv.focus.navi.query.near.location",
  "dsv.focus.navi.query.search.along",
]);

type Dest = { name: string; lat: number; lon: number };

type Caps = {
  vr_navi: boolean;
  desay_proxy: boolean;
  front_display: boolean;
  dispatch_hmi: boolean;
  nlu_json: boolean;
  voice_engine_impl: boolean;
  tts_impl: boolean;
};

let detectedCaps: Caps = {
  vr_navi: false,
  desay_proxy: false,
  front_display: false,
  dispatch_hmi: false,
  nlu_json: false,
  voice_engine_impl: false,
  tts_impl: false,
};

let gsonInstance: any = null;
let lastRedirectAt = 0;
let lastDestKey = "";
let redirectCount = 0;
let suppressChoicePromptUntil = 0;

function log(message: string): void {
  console.log(TAG + " " + message);
  try {
    (Java.use("android.util.Log") as any).i(TAG, message);
  } catch (e) {
    // console only
  }
}

function prop(name: string, fallback: string): string {
  try {
    return String((Java.use("android.os.SystemProperties") as any).get(name, fallback));
  } catch (e) {
    return fallback;
  }
}

function truncateUtf8(value: string, maxBytes = PROP_MAX_UTF8_BYTES): string {
  let bytes = 0;
  let result = "";
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    let charBytes = 1;
    let step = 1;
    if (code >= 0xd800 && code <= 0xdbff && i + 1 < value.length) {
      const next = value.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        charBytes = 4;
        step = 2;
      } else {
        charBytes = 3;
      }
    } else if (code > 0x7ff) {
      charBytes = 3;
    } else if (code > 0x7f) {
      charBytes = 2;
    }
    if (bytes + charBytes > maxBytes) break;
    bytes += charBytes;
    result += step === 2 ? value.slice(i, i + 2) : value.charAt(i);
    if (step === 2) i += 1;
  }
  return result;
}

function setProp(name: string, value: string): void {
  const safeValue = truncateUtf8(String(value === null || value === undefined ? "" : value));
  try {
    (Java.use("android.os.SystemProperties") as any).set(name, safeValue);
  } catch (e) {
    log("property_write_failed key=" + name + " error=" + short(e));
  }
}

function short(value: unknown, max = 120): string {
  return String(value === null || value === undefined ? "" : value)
    .replace(/[\r\n]+/g, " ").slice(0, max);
}

function fail(message: unknown): void {
  const text = short(message);
  setProp(PROP_ERROR, text);
  log("error: " + text);
}

// ---- 能力探测（capability probe）----
// 逐项 try/catch，任何失败都不能抛；装 hook 之前先跑一遍，结果写系统属性供 UI 判成降级。

function hasClass(className: string): boolean {
  try {
    Java.use(className);
    return true;
  } catch (e) {
    return false;
  }
}

function hasMethodOverload(className: string, method: string, signature: string[]): boolean {
  try {
    const Cls: any = Java.use(className);
    const target: any = Cls[method];
    target.overload.apply(target, signature);
    return true;
  } catch (e) {
    return false;
  }
}

function probeCaps(): Caps {
  const caps: Caps = {
    vr_navi: false,
    desay_proxy: false,
    front_display: false,
    dispatch_hmi: false,
    nlu_json: false,
    voice_engine_impl: false,
    tts_impl: false,
  };
  try {
    caps.front_display = hasClass(CLS_FRONT_DISPLAY);
  } catch (e) { /* probe must never throw */ }
  try {
    caps.dispatch_hmi = hasClass(CLS_DISPATCH);
  } catch (e) { /* probe must never throw */ }
  try {
    caps.nlu_json = hasClass(CLS_NLU_NAVI);
  } catch (e) { /* probe must never throw */ }
  try {
    // 两个 overload 都在才算 1：只装一半说明类被改过，不能当主路径。
    caps.vr_navi = hasClass(CLS_VR_NAVI)
      && hasMethodOverload(CLS_VR_NAVI, "voiceNaviUiConnect", ["java.lang.String", "java.lang.String"])
      && hasMethodOverload(CLS_VR_NAVI, "startNaviRoute",
        ["java.lang.String", "double", "double", "double", "double"]);
  } catch (e) { /* probe must never throw */ }
  try {
    caps.desay_proxy = hasClass(CLS_DESAY_PROXY)
      && hasMethodOverload(CLS_DESAY_PROXY, "startNavigation", ["java.lang.String"]);
  } catch (e) { /* probe must never throw */ }
  try {
    caps.voice_engine_impl = hasClass(CLS_VOICE_ENGINE);
  } catch (e) { /* probe must never throw */ }
  try {
    caps.tts_impl = hasClass(CLS_TTS);
  } catch (e) { /* probe must never throw */ }
  return caps;
}

function capsToString(caps: Caps): string {
  return "vr_navi=" + (caps.vr_navi ? "1" : "0")
    + ",desay_proxy=" + (caps.desay_proxy ? "1" : "0")
    + ",front_display=" + (caps.front_display ? "1" : "0")
    + ",dispatch_hmi=" + (caps.dispatch_hmi ? "1" : "0")
    + ",nlu_json=" + (caps.nlu_json ? "1" : "0")
    + ",voice_engine_impl=" + (caps.voice_engine_impl ? "1" : "0")
    + ",tts_impl=" + (caps.tts_impl ? "1" : "0");
}

function resolveProfile(caps: Caps): string {
  // 不用版本号字符串（以后还会变），只按类结构判代。
  if (caps.desay_proxy) return "lyra4";
  if (caps.nlu_json || caps.dispatch_hmi) return "legacy";
  return "unknown";
}

// ---- 导航模式 ----
// direct（缺省）：直接发高德导航广播算路；list：只发关键词让高德自己出候选列表。

function naviMode(): string {
  const raw = prop(PROP_NAVI_MODE, "direct").trim().toLowerCase();
  return raw === "list" ? "list" : "direct";
}

function isEnabled(): boolean {
  return prop(PROP_ENABLED, "1") !== "0";
}

function mark(): void {
  setProp(PROP_STATE, "installed");
  setProp(PROP_PID, String(Process.id));
  setProp(PROP_VERSION, HOOK_VERSION);
  setProp(PROP_MODE, "bingo");
}

function scheduleJava(delayMs: number, task: () => void): void {
  setTimeout(() => {
    Java.perform(() => {
      if (!isEnabled()) return;
      task();
    });
  }, delayMs);
}

function resolveContext(): any {
  try {
    const ActivityThread: any = Java.use("android.app.ActivityThread");
    const app = ActivityThread.currentApplication();
    if (app !== null) return app;
  } catch (e) {
    log("current_application_failed: " + e);
  }
  try {
    const ActivityThread: any = Java.use("android.app.ActivityThread");
    const at = ActivityThread.currentActivityThread();
    if (at !== null) {
      const ctx = at.getSystemContext();
      if (ctx !== null) return ctx;
    }
  } catch (e) {
    log("system_context_failed: " + e);
  }
  throw new Error("context_unavailable");
}

function speakOkay(): void {
  try {
    const Tts: any = Java.use("com.sgmw.voice_engine.impl.TtsEngineImpl");
    Tts.getInstance().playTtsForVoice("好的");
    log("tts_ok");
  } catch (e) {
    log("tts_failed: " + e);
  }
}

function resolveAmapPackage(): string {
  const value = prop(PROP_AMAP_PACKAGE, AMAP_PACKAGE).trim();
  return PACKAGE_PATTERN.test(value) ? value : AMAP_PACKAGE;
}

function safeClose(closable: any): void {
  if (closable === null || closable === undefined) return;
  try {
    closable.close();
  } catch (e) {
    // ignore close error
  }
}

function isAmapRunning(context: any): boolean {
  const targetPkg = resolveAmapPackage();
  try {
    const ActivityManager: any = Java.use("android.app.ActivityManager");
    const RunningAppProcessInfo: any = Java.use("android.app.ActivityManager$RunningAppProcessInfo");
    const manager = Java.cast(context.getSystemService("activity"), ActivityManager);
    const processes = manager.getRunningAppProcesses();
    if (processes !== null) {
      for (let i = 0; i < processes.size(); i += 1) {
        const info = Java.cast(processes.get(i), RunningAppProcessInfo);
        const name = String(info.processName.value);
        if (name === targetPkg) return true;
      }
      return false;
    }
  } catch (e) {
    log("amap_running_api_failed: " + e);
  }
  let process: any = null;
  let reader: any = null;
  try {
    const Runtime: any = Java.use("java.lang.Runtime");
    process = Runtime.getRuntime().exec(["sh", "-c", "pidof " + targetPkg]);
    const BufferedReader: any = Java.use("java.io.BufferedReader");
    const InputStreamReader: any = Java.use("java.io.InputStreamReader");
    reader = BufferedReader.$new(InputStreamReader.$new(process.getInputStream()));
    const line = reader.readLine();
    return line !== null && String(line).trim().length > 0;
  } catch (e) {
    log("amap_running_pidof_failed: " + e);
    return false;
  } finally {
    safeClose(reader);
    if (process !== null) {
      try { safeClose(process.getInputStream()); } catch (e) { /* ignore */ }
      try { safeClose(process.getErrorStream()); } catch (e) { /* ignore */ }
      try { safeClose(process.getOutputStream()); } catch (e) { /* ignore */ }
      try { process.destroy(); } catch (e) { /* ignore */ }
    }
  }
}

// ================= 画中画选屏（移植自 v23） =================
/** 读一次 dumpsys activity activities，得到「每块屏上有哪些 App 的任务」 */
function readDisplayTasks(): { tasks: { [id: number]: string[] }; empty: boolean[] } | null {
  let stream: any = null;
  try {
    const Runtime: any = Java.use("java.lang.Runtime");
    const args: any = Java.array("java.lang.String", ["sh", "-c", "dumpsys activity activities"]);
    const process = Runtime.getRuntime().exec(args);
    stream = process.getInputStream();
    const ByteArrayOutputStream: any = Java.use("java.io.ByteArrayOutputStream");
    const out = ByteArrayOutputStream.$new();
    const buffer: any = Java.array("byte", new Array(8192).fill(0));
    let read = 0;
    while ((read = Number(stream.read(buffer))) > 0) out.write(buffer, 0, read);
    const text = String((Java.use("java.lang.String") as any).$new(out.toByteArray(), "UTF-8"));
    out.close();
    process.waitFor();
    const tasks: { [id: number]: string[] } = {};
    const empty: boolean[] = [];
    let current = -1;
    for (const line of text.split("\n")) {
      const displayMatch = /^Display #(\d+)/.exec(line);
      if (displayMatch !== null) {
        current = Number(displayMatch[1]);
        tasks[current] = [];
        empty[current] = true;
        continue;
      }
      if (current < 0) continue;
      const taskMatch = /TaskRecord\{[^}]*A=([\w.]+)/.exec(line);
      if (taskMatch !== null) {
        const pkg = taskMatch[1];
        if (tasks[current].indexOf(pkg) < 0) tasks[current].push(pkg);
        empty[current] = false;
      }
    }
    return { tasks: tasks, empty: empty };
  } catch (e) {
    log("dumpsys_failed: " + e);
    return null;
  } finally {
    try { if (stream !== null) stream.close(); } catch (e) { /* ignore */ }
  }
}

/** 选画中画屏：目标 App 在哪块卡就用哪块；没有就挑空卡；再不行用最大 id */
function pipDisplayId(pkg: string): number {
  const override = Number(prop("debug.lf.voice_navi_pip_override", "0"));
  if (isFinite(override) && override > 0) {
    log("pip_choice=override display=" + override);
    return override;
  }
  const cards: number[] = [];
  try {
    const ctx = resolveContext();
    const DisplayManager: any = Java.use("android.hardware.display.DisplayManager");
    const manager = Java.cast(ctx.getSystemService("display"), DisplayManager);
    const displays = manager.getDisplays();
    for (let i = 0; i < displays.length; i += 1) {
      const display = displays[i];
      if (String(display.getName()).indexOf("LegacyActivityView") >= 0) {
        cards.push(Number(display.getDisplayId()));
      }
    }
  } catch (e) {
    log("pip_display_probe_failed: " + e);
  }
  if (cards.length === 0) {
    log("pip_choice=none");
    return -1;
  }
  cards.sort((a, b) => a - b);
  const info = readDisplayTasks();
  if (info !== null) {
    for (const id of cards) {
      if ((info.tasks[id] || []).indexOf(pkg) >= 0) {
        log("pip_choice=app display=" + id);
        return id;
      }
    }
    for (const id of cards) {
      if (info.empty[id] === true) {
        log("pip_choice=empty display=" + id);
        return id;
      }
    }
  }
  const fallback = cards[cards.length - 1];
  log("pip_choice=fallback display=" + fallback);
  return fallback;
}

/** 带「画中画屏」启动；没有卡就普通启动 */
function startAmapIntent(context: any, intent: any): void {
  const pip = pipDisplayId(resolveAmapPackage());
  if (pip > 0) {
    try {
      const ActivityOptions: any = Java.use("android.app.ActivityOptions");
      const options = ActivityOptions.makeBasic();
      options.setLaunchDisplayId(pip);
      context.startActivity(intent, options.toBundle());
      log("start_activity_with_display display=" + pip);
      return;
    } catch (e) {
      log("start_with_options_failed: " + e + " fallback=plain");
    }
  }
  context.startActivity(intent);
  log("start_activity_plain");
}

function launchAmap(context: any): boolean {
  try {
    const launch = context.getPackageManager().getLaunchIntentForPackage(resolveAmapPackage());
    if (launch === null) {
      fail("amap_launch_intent_missing");
      return false;
    }
    launch.addFlags(FLAG_ACTIVITY_NEW_TASK);
    startAmapIntent(context, launch);
    log("amap_launch_requested");
    return true;
  } catch (e) {
    fail("amap_launch_failed: " + e);
    return false;
  }
}

function sendAmapNavigation(context: any, dest: Dest): void {
  // 实测：4.2.49 的高德不认 AUTONAVI_STANDARD_BROADCAST_RECV，但认带坐标的 navi URI
  sendAmapNaviUri(context, dest);
}

// list 模式：只把目的地名字抛给高德，由高德自己搜出候选列表；
// 不需要坐标，点选后由高德接管，不再补发导航广播。
// 协议同 f510c/f510s 的 keywordNavi。
function sendAmapKeywordList(context: any, name: string): boolean {
  try {
    const Intent: any = Java.use("android.content.Intent");
    const UriBuilder: any = Java.use("android.net.Uri$Builder");
    const uri = UriBuilder.$new()
      .scheme("androidauto")
      .authority("keywordNavi")
      .appendQueryParameter("sourceApplication", "小菱")
      .appendQueryParameter("keywords", name)
      .appendQueryParameter("style", "-1")
      .appendQueryParameter("dev", "0")
      .build();
    const intent = Intent.$new("android.intent.action.VIEW", uri);
    intent.setPackage(resolveAmapPackage());
    intent.addFlags(FLAG_ACTIVITY_NEW_TASK);
    startAmapIntent(context, intent);
    log("amap_keyword_list_sent name=" + name);
    return true;
  } catch (e) {
    fail("amap_keyword_list_failed: " + e);
    return false;
  }
}

/** key-free：androidauto://route?dname=… 由高德自己解析坐标并算路 */
function sendAmapRouteByName(context: any, name: string): boolean {
  try {
    const Intent: any = Java.use("android.content.Intent");
    const UriBuilder: any = Java.use("android.net.Uri$Builder");
    const uri = UriBuilder.$new()
      .scheme("androidauto")
      .authority("route")
      .appendQueryParameter("sourceApplication", "小菱")
      .appendQueryParameter("dname", name)
      .appendQueryParameter("dev", "0")
      .build();
    const intent = Intent.$new("android.intent.action.VIEW", uri);
    intent.setPackage(resolveAmapPackage());
    intent.addFlags(FLAG_ACTIVITY_NEW_TASK);
    context.startActivity(intent);
    log("amap_route_by_name_sent name=" + name);
    return true;
  } catch (e) {
    fail("amap_route_by_name_failed: " + e);
    return false;
  }
}

function validDest(name: string, lat: number, lon: number): boolean {
  if (name.length === 0) return false;
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) return false;
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) return false;
  return !(Math.abs(lat) < 1e-6 && Math.abs(lon) < 1e-6);
}

function closeVoiceOverlayAndStopSr(): void {
  try {
    const FrontDisplay: any = Java.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager");
    FrontDisplay.getInstance().addActionEvent(true, true);
    FrontDisplay.getInstance().sessionEndCleanUI();
    log("front_display_closed");
  } catch (e) {
    log("front_display_close_failed: " + e);
  }
  scheduleJava(1500, () => {
    try {
      const VoiceEngine: any = Java.use("com.sgmw.voice_engine.impl.VoiceEngineImpl");
      VoiceEngine.getInstance().stopSrForVoiceSkill();
      log("stop_sr_for_voice_skill");
    } catch (e) {
      log("stop_sr_failed: " + e);
    }
  });
}

function redirect(dest: Dest, source: string, speakOk: boolean = true): boolean {
  try {
    const key = dest.name + "|" + dest.lat + "|" + dest.lon;
    if (key === lastDestKey && Date.now() - lastRedirectAt < 10000) {
      log("duplicate_redirect_skipped source=" + source);
      return true;
    }
    const context = resolveContext();
    const running = isAmapRunning(context);
    // 导航方式：direct = 直接发广播算路；list = 只发关键词，高德自己出候选列表。
    let mode = naviMode();
    if (mode === "list" && dest.name.trim().length === 0) {
      // list 模式全靠名字，名字为空时不能发空关键词，退回 direct。
      log("list_mode_no_name_fallback_direct lat=" + dest.lat + " lon=" + dest.lon);
      mode = "direct";
    }
    const dispatchToAmap = (ctx: any) => {
      if (mode === "list") sendAmapKeywordList(ctx, dest.name);
      else sendAmapNavigation(ctx, dest);
    };
    log("amap_running=" + running + " mode=" + mode);
    if (running) {
      // 已在运行（包括画中画）时只发一次，绝不重复拉导航。
      dispatchToAmap(context);
    } else {
      if (!launchAmap(context)) {
        return false;
      }
      // 冷启动只补一次，3 秒足够进程就绪；多次补发会导致高德重复导航。
      scheduleJava(3000, () => {
        try {
          dispatchToAmap(resolveContext());
        } catch (e) {
          fail("delayed_broadcast_failed: " + e);
        }
      });
    }
    // psmap 侧已注入隐藏脚本，这里不再 force-stop，避免把隐藏脚本一起杀掉。
    lastDestKey = key;
    lastRedirectAt = Date.now();
    suppressChoicePromptUntil = lastRedirectAt + 8000;
    redirectCount += 1;
    setProp(PROP_COUNT, String(redirectCount));
    setProp(PROP_LAST, source + "|" + dest.name + "|" + dest.lat + "|" + dest.lon);
    setProp(PROP_ERROR, "");
    log("redirected source=" + source + " mode=" + mode + " name=" + dest.name
      + " lat=" + dest.lat + " lon=" + dest.lon);
    if (speakOk) speakOkay();
    closeVoiceOverlayAndStopSr();
    return true;
  } catch (e) {
    fail("redirect_failed: " + e);
    return false;
  }
}

function parsePoiObject(obj: any): Dest | null {
  try {
    const name = String(obj.optString("naviPoiName", "")).trim();
    const lat = Number(obj.optDouble("naviLatitude", Number.NaN));
    const lon = Number(obj.optDouble("naviLongitude", Number.NaN));
    if (!validDest(name, lat, lon)) return null;
    return { name: name, lat: lat, lon: lon };
  } catch (e) {
    fail("parse_poi_failed: " + e);
    return null;
  }
}

function parsePoiList(content: string): Dest | null {
  try {
    const JSONArray: any = Java.use("org.json.JSONArray");
    const JSONTokener: any = Java.use("org.json.JSONTokener");
    // Android 没有 JSONArray(String) 构造；用 JSONTokener.nextValue() 解析后 cast。
    const tokener = JSONTokener.$new(content);
    const value = tokener.nextValue();
    const arr = Java.cast(value, JSONArray);
    // psmap/高德返回的列表按相关度排序，第一条通常就是用户说的目的地；
    // 不要按距离挑，否则目的地可能被更近的停车场顶掉。
    for (let i = 0; i < arr.length(); i += 1) {
      const obj = arr.optJSONObject(i);
      if (obj === null) continue;
      const dest = parsePoiObject(obj);
      if (dest !== null) return dest;
    }
    return null;
  } catch (e) {
    fail("parse_poi_list_failed: " + e);
    return null;
  }
}

function parseQueryName(data: string): string {
  try {
    const JSONObject: any = Java.use("org.json.JSONObject");
    const payload = JSONObject.$new(data);
    const name = payload.optString("e_query_name", "");
    return String(name === null || name === undefined ? "" : name).trim();
  } catch (e) {
    log("parse_query_failed: " + e);
    return "";
  }
}

/** 搜索阶段的计数/末次记录（与 redirect() 用同一组属性，UI 里能一眼看到） */
function bumpRedirect(source: string, name: string, lat: number, lon: number): void {
  redirectCount += 1;
  setProp(PROP_COUNT, String(redirectCount));
  setProp(PROP_LAST, source + "|" + name + "|" + lat + "|" + lon);
  setProp(PROP_ERROR, "");
  lastDestKey = name + "|" + lat + "|" + lon;
  lastRedirectAt = Date.now();
}

function parseDestPayload(data: string): Dest | null {
  try {
    const JSONObject: any = Java.use("org.json.JSONObject");
    const payload = JSONObject.$new(data);
    const name = String(payload.optString("e_dest_name", "")).trim();
    const lat = Number(payload.optDouble("e_dest_latitude", Number.NaN));
    const lon = Number(payload.optDouble("e_dest_longitude", Number.NaN));
    return validDest(name, lat, lon) ? { name: name, lat: lat, lon: lon } : null;
  } catch (e) {
    fail("parse_dest_failed: " + e);
    return null;
  }
}

function javaToJson(obj: any): string {
  if (obj === null || obj === undefined) return "";
  try {
    if (gsonInstance === null) {
      const Gson: any = Java.use("com.google.gson.Gson");
      gsonInstance = Gson.$new();
    }
    return String(gsonInstance.toJson.overload("java.lang.Object").call(gsonInstance, obj));
  } catch (e) {
    fail("gson_failed: " + e);
    return "";
  }
}

function handlePoiPayload(json: string, source: string): boolean {
  if (!json) return false;
  const trimmed = json.trim();
  if (trimmed.startsWith("[")) {
    const dest = parsePoiList(trimmed);
    if (dest !== null) {
      log("poi_list source=" + source + " name=" + dest.name);
      return redirect(dest, source);
    }
    return false;
  }
  if (trimmed.startsWith("{")) {
    try {
      const JSONObject: any = Java.use("org.json.JSONObject");
      const dest = parsePoiObject(JSONObject.$new(trimmed));
      if (dest !== null) {
        log("poi_select source=" + source + " name=" + dest.name);
        return redirect(dest, source);
      }
    } catch (e) {
      fail("handle_poi_payload_failed: " + e);
    }
  }
  return false;
}

// 高德自己有家/公司入口：AutoWidgetReceiver 的
// AUTO_WIDGET_GO_HOME / AUTO_WIDGET_GO_COMPANY。
// 直接让高德用它自己账号同步的家/公司，不依赖原车 psmap 是否设置过。
const AMAP_GO_HOME_ACTION = "com.autonavi.amapauto.AUTO_WIDGET_GO_HOME";
const AMAP_GO_COMPANY_ACTION = "com.autonavi.amapauto.AUTO_WIDGET_GO_COMPANY";
const AMAP_WIDGET_RECEIVER = "com.autonavi.amapauto.widget.framework.AutoWidgetReceiver";

function resolveWidgetReceiverClass(context: any, amapPackage: string, action: string): string {
  try {
    const Intent: any = Java.use("android.content.Intent");
    const ResolveInfo: any = Java.use("android.content.pm.ResolveInfo");
    const query = Intent.$new(action);
    query.setPackage(amapPackage);
    const list = context.getPackageManager().queryBroadcastReceivers(query, 0);
    if (list !== null && list.size() > 0) {
      const info = Java.cast(list.get(0), ResolveInfo);
      const activityInfo = info.activityInfo.value;
      if (activityInfo !== null) {
        const className = String(activityInfo.name.value);
        if (className.length > 0) return className;
      }
    }
  } catch (e) {
    log("amap_widget_query_failed: " + e);
  }
  return AMAP_WIDGET_RECEIVER;
}

function sendAmapHomeCompany(kind: string, source: string): boolean {
  try {
    const key = "home_company|" + kind;
    if (key === lastDestKey && Date.now() - lastRedirectAt < 10000) {
      log("duplicate_home_company_skipped source=" + source + " kind=" + kind);
      return true;
    }
    const context = resolveContext();
    const amapPackage = resolveAmapPackage();
    const action = kind === "家" ? AMAP_GO_HOME_ACTION : AMAP_GO_COMPANY_ACTION;
    const receiverClass = resolveWidgetReceiverClass(context, amapPackage, action);
    const running = isAmapRunning(context);
    log("amap_home_company_action source=" + source + " kind=" + kind
      + " pkg=" + amapPackage + " receiver=" + receiverClass + " running=" + running);
    if (!running && !launchAmap(context)) {
      return false;
    }
    const send = () => {
      try {
        const ctx = resolveContext();
        const Intent: any = Java.use("android.content.Intent");
        const ComponentName: any = Java.use("android.content.ComponentName");
        const intent = Intent.$new(action);
        intent.setPackage(amapPackage);
        intent.setComponent(ComponentName.$new(amapPackage, receiverClass));
        ctx.sendBroadcast(intent);
        log("amap_home_company_sent kind=" + kind + " pkg=" + amapPackage);
      } catch (e) {
        fail("amap_home_company_send_failed: " + e);
      }
    };
    if (running) send();
    else scheduleJava(2500, send);
    lastDestKey = key;
    lastRedirectAt = Date.now();
    suppressChoicePromptUntil = lastRedirectAt + 8000;
    redirectCount += 1;
    setProp(PROP_COUNT, String(redirectCount));
    setProp(PROP_LAST, "home_company|" + kind);
    setProp(PROP_ERROR, "");
    speakOkay();
    closeVoiceOverlayAndStopSr();
    return true;
  } catch (e) {
    fail("amap_home_company_failed: " + e);
    return false;
  }
}

function installHomeCompanyHook(): boolean {
  let installed = false;
  try {
    const Dispatcher: any = Java.use("com.sgmw.voice_engine.scenehandle.aispeech.AiSpeechDispatchNavi");
    const nlu = Dispatcher.nluJson.overload("boolean", "boolean", "boolean",
      "java.lang.String", "java.lang.String");
    nlu.implementation = function (z: boolean, z2: boolean, z3: boolean,
                                   data: string, extra: string): void {
      if (isEnabled() && data && (data.indexOf("家") >= 0 || data.indexOf("公司") >= 0)) {
        try {
          const JSONObject: any = Java.use("org.json.JSONObject");
          const root: any = JSONObject.$new(data);
          const dm: any = root.optJSONObject("dm");
          if (dm !== null) {
            let kind = "";
            const command: any = dm.optJSONObject("command");
            if (command !== null) {
              const param: any = command.optJSONObject("param");
              if (param !== null) kind = String(param.optString("address_type", "")).trim();
            }
            if (kind.length === 0) {
              const param: any = dm.optJSONObject("param");
              if (param !== null) kind = String(param.optString("addr_type", "")).trim();
            }
            if ((kind === "家" || kind === "公司") && sendAmapHomeCompany(kind, "nlu")) {
              return;
            }
          }
        } catch (e) {
          log("home_company_nlu_parse_failed: " + e);
        }
      }
      return nlu.call(this, z, z2, z3, data, extra);
    };
    log("hooked AiSpeechDispatchNavi.nluJson");
    installed = true;
  } catch (e) {
    fail("home_company_hook_failed: " + e);
  }

  try {
    const Vr: any = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager");
    const home = Vr.naviToHome.overload();
    home.implementation = function (): void {
      if (isEnabled() && sendAmapHomeCompany("家", "vr_home")) return;
      return home.call(this);
    };
    const work = Vr.naviToWork.overload();
    work.implementation = function (): void {
      if (isEnabled() && sendAmapHomeCompany("公司", "vr_work")) return;
      return work.call(this);
    };
    log("hooked VrNaviManager.naviToHome/naviToWork");
    installed = true;
  } catch (e) {
    fail("home_company_vr_hook_failed: " + e);
  }
  return installed;
}

function installSessionHooks(): void {
  try {
    const VoiceEngine: any = Java.use("com.sgmw.voice_engine.impl.VoiceEngineImpl");
    const startSr = VoiceEngine.startSrForNavi.overload();
    startSr.implementation = function (): void {
      if (isEnabled() && Date.now() < suppressChoicePromptUntil) {
        log("suppress_startSrForNavi");
        return;
      }
      return startSr.call(this);
    };
    log("hooked VoiceEngineImpl.startSrForNavi");
  } catch (e) {
    fail("start_sr_hook_failed: " + e);
  }
  try {
    const SceneDispatch: any = Java.use("com.sgmw.voice_engine.scenehandle.SceneDispatch");
    const updateListening = SceneDispatch.updateUiListeningStatus.overload();
    updateListening.implementation = function (): void {
      if (isEnabled() && Date.now() < suppressChoicePromptUntil) {
        log("suppress_updateUiListeningStatus");
        return;
      }
      return updateListening.call(this);
    };
    log("hooked SceneDispatch.updateUiListeningStatus");
  } catch (e) {
    fail("listening_ui_hook_failed: " + e);
  }
}

function installTtsHook(): void {
  try {
    const Tts: any = Java.use("com.sgmw.voice_engine.impl.TtsEngineImpl");
    const play = Tts.playTtsForVoice.overload("java.lang.String");
    play.implementation = function (textValue: any): number {
      const text = String(textValue === null || textValue === undefined ? "" : textValue);
      if (isEnabled()
          && Date.now() < suppressChoicePromptUntil
          && (text.indexOf("第几个") >= 0
            || text.indexOf("第几") >= 0
            || (text.indexOf("条路线") >= 0 && text.indexOf("请选择") >= 0))) {
        log("suppress_choice_prompt text=" + text);
        return 0;
      }
      return play.call(this, textValue);
    };
    log("hooked TtsEngineImpl.playTtsForVoice");
  } catch (e) {
    fail("tts_hook_failed: " + e);
  }
}

function installFrontDisplayHook(): boolean {
  let installed = false;
  try {
    const FDM: any = Java.use("com.sgmw.voice_engine.scenehandle.FrontDisplayManager");
    const update = FDM.updateDataToUI.overload("int", "java.lang.Object");
    update.implementation = function (type: number, obj: any): void {
      if (!isEnabled()) return update.call(this, type, obj);
      if (type === 107 || type === 112) {
        const json = javaToJson(obj);
        if (handlePoiPayload(json, "fdm_" + type)) return;
      }
      return update.call(this, type, obj);
    };
    log("hooked FrontDisplayManager.updateDataToUI(int,Object)");
    installed = true;
    try {
      const updateStr = FDM.updateDataToUI.overload("int", "java.lang.String");
      updateStr.implementation = function (type: number, text: any): void {
        if (isEnabled() && (type === 107 || type === 112)) {
          const value = String(text === null || text === undefined ? "" : text);
          if (handlePoiPayload(value, "fdm_str_" + type)) return;
        }
        return updateStr.call(this, type, text);
      };
      log("hooked FrontDisplayManager.updateDataToUI(int,String)");
    } catch (e) {
      log("fdm_string_overload_missing: " + e);
    }
  } catch (e) {
    fail("fdm_hook_failed: " + e);
  }
  return installed;
}

function installDispatchHook(): boolean {
  let installed = false;
  try {
    const Dispatch: any = Java.use("com.sgmw.voice_engine.msg.DispatchManager");
    const dispatch = Dispatch.dispatchMsgToHMI.overload("int", "java.lang.Object");
    dispatch.implementation = function (msgId: number, obj: any): void {
      if (!isEnabled()) return dispatch.call(this, msgId, obj);
      if (msgId === 107 || msgId === 112) {
        const json = javaToJson(obj);
        if (handlePoiPayload(json, "dispatch_" + msgId)) return;
      }
      return dispatch.call(this, msgId, obj);
    };
    log("hooked DispatchManager.dispatchMsgToHMI(int,Object)");
    installed = true;
    // 所有重载最终都汇聚到 8 参数版本，这里兜住真正的 HMI 投递。
    const full = Dispatch.dispatchMsgToHMI.overload(
      "boolean", "int", "boolean", "int", "long", "double",
      "java.lang.String", "java.lang.Object");
    full.implementation = function (sticky: boolean, msgId: number, flag: boolean,
                                   argInt: number, argLong: number, argDouble: number,
                                   argStr: any, obj: any): void {
      if (!isEnabled()) {
        return full.call(this, sticky, msgId, flag, argInt, argLong, argDouble, argStr, obj);
      }
      if (msgId === 107 || msgId === 112) {
        let json = javaToJson(obj);
        if (!json || json === "null" || json === "\"\"") {
          json = String(argStr === null || argStr === undefined ? "" : argStr);
        }
        if (handlePoiPayload(json, "dispatch_full_" + msgId)) return;
      }
      return full.call(this, sticky, msgId, flag, argInt, argLong, argDouble, argStr, obj);
    };
    log("hooked DispatchManager.dispatchMsgToHMI(full)");
  } catch (e) {
    fail("dispatch_hook_failed: " + e);
  }
  return installed;
}

function installVoiceUiHook(): boolean {
  try {
    const Manager: any = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager");
    const ui = Manager.voiceNaviUiConnect.overload("java.lang.String", "java.lang.String");
    ui.implementation = function (msgIdValue: unknown, contentValue: unknown): void {
      if (!isEnabled()) return ui.call(this, msgIdValue, contentValue);
      const msgId = String(msgIdValue === null || msgIdValue === undefined ? "" : msgIdValue);
      const content = String(contentValue === null || contentValue === undefined ? "" : contentValue);
      if (msgId === "MSG_NAVI_POI_AMAP") {
        const dest = parsePoiList(content);
        if (dest !== null) {
          log("poi_list size_parsed=1 name=" + dest.name);
          if (redirect(dest, "poi_list")) return; // 仅在重定向成功时阻止原车 POI 选择页
        } else {
          log("poi_list_no_valid_dest");
        }
        return ui.call(this, msgIdValue, contentValue);
      }
      if (msgId === "MSG_NAVI_POI_AMAP_SELECT") {
        try {
          const JSONObject: any = Java.use("org.json.JSONObject");
          const dest = parsePoiObject(JSONObject.$new(content));
          if (dest !== null) {
            log("poi_select name=" + dest.name);
            if (redirect(dest, "poi_select")) return;
          }
        } catch (e) {
          log("poi_select_parse_failed: " + e);
        }
        return ui.call(this, msgIdValue, contentValue);
      }
      return ui.call(this, msgIdValue, contentValue);
    };
    log("hooked VrNaviManager.voiceNaviUiConnect");
    return true;
  } catch (e) {
    fail("voice_ui_hook_failed: " + e);
    return false;
  }
}

function installRouteHook(): boolean {
  try {
    const Manager: any = Java.use("com.sgmw.voice_engine.vradapter.VrNaviManager");
    const route = Manager.startNaviRoute.overload(
      "java.lang.String", "double", "double", "double", "double");
    route.implementation = function (
      nameValue: unknown, slon: number, slat: number, dlon: number, dlat: number): void {
      if (!isEnabled()) return route.call(this, nameValue, slon, slat, dlon, dlat);
      const name = String(nameValue === null || nameValue === undefined ? "" : nameValue).trim();
      if (!validDest(name, dlat, dlon)) {
        return route.call(this, nameValue, slon, slat, dlon, dlat);
      }
      if (redirect({ name: name, lat: dlat, lon: dlon }, "startNaviRoute")) {
        return; // 重定向成功时阻止原厂地图导航
      }
      return route.call(this, nameValue, slon, slat, dlon, dlat);
    };
    log("hooked VrNaviManager.startNaviRoute");
    return true;
  } catch (e) {
    fail("route_hook_failed: " + e);
    return false;
  }
}

/** 从 psmap 的 POI 搜索结果里取第一条（带经纬度） */
function parseFirstPoi(json: string): Dest | null {
  try {
    const JSONObject: any = Java.use("org.json.JSONObject");
    const root = JSONObject.$new(json);
    const list = root.optJSONArray("list");
    if (list === null || list.length() === 0) return null;
    const poi = list.getJSONObject(0);
    const name = String(poi.optString("e_navi_poiName", "")).trim();
    const lon = Number(poi.optDouble("e_navi_longitude", Number.NaN));
    const lat = Number(poi.optDouble("e_navi_latitude", Number.NaN));
    return validDest(name.length > 0 ? name : "目的地", lat, lon) ? { name: name, lat: lat, lon: lon } : null;
  } catch (e) {
    log("parse_first_poi_failed: " + e);
    return null;
  }
}

/** 带坐标起导航（这条已实测能直接进导航态） */
function sendAmapNaviUri(context: any, dest: Dest): boolean {
  try {
    const Intent: any = Java.use("android.content.Intent");
    const UriBuilder: any = Java.use("android.net.Uri$Builder");
    const uri = UriBuilder.$new()
      .scheme("androidauto")
      .authority("navi")
      .appendQueryParameter("poiname", dest.name)
      .appendQueryParameter("lat", String(dest.lat))
      .appendQueryParameter("lon", String(dest.lon))
      .appendQueryParameter("style", "2")
      .appendQueryParameter("dev", "0")
      .appendQueryParameter("sourceApplication", "小菱")
      .build();
    const intent = Intent.$new("android.intent.action.VIEW", uri);
    intent.setPackage(resolveAmapPackage());
    intent.addFlags(FLAG_ACTIVITY_NEW_TASK);
    startAmapIntent(context, intent);
    log("amap_navi_uri_sent name=" + dest.name + " lat=" + dest.lat + " lon=" + dest.lon);
    return true;
  } catch (e) {
    fail("amap_navi_uri_failed: " + e);
    return false;
  }
}

/** 小菱收到 psmap 的搜索结果后，直接转成高德导航 */
function installPoiResultHook(): boolean {
  try {
    const CB: any = Java.use("com.aispeech.lyra.adapter.navi.DeSayNaviCallBack");
    const m = CB.onDesayNaviAPIAction.overload("java.lang.String", "java.lang.String");
    m.implementation = function (actionValue: unknown, jsonValue: unknown): void {
      const action = String(actionValue === null || actionValue === undefined ? "" : actionValue);
      const json = String(jsonValue === null || jsonValue === undefined ? "" : jsonValue);
      if (isEnabled() && naviMode() === "direct" && action.indexOf("poi.search.update") >= 0) {
        const dest = parseFirstPoi(json);
        if (dest !== null && sendAmapNaviUri(resolveContext(), dest)) {
          lastPoiAt = Date.now();
          bumpRedirect("poi_first", dest.name, dest.lat, dest.lon);
          log("poi_first_navi name=" + dest.name + " lat=" + dest.lat + " lon=" + dest.lon);
          speakOkay();
          return; // 吞掉：不再走原车地图的选点/导航
        }
      }
      return m.call(this, actionValue, jsonValue);
    };
    log("hooked DeSayNaviCallBack.onDesayNaviAPIAction");
    return true;
  } catch (e) {
    log("poi_result_hook_failed: " + e);
    return false;
  }
}

function installCallbackHook(): boolean {
  try {
    const Service: any = Java.use("com.sgmw.voice_engine.StartUpService");
    const callback = Service.callBackVRFunc.overload("java.lang.String", "java.lang.String");
    callback.implementation = function (typeValue: unknown, dataValue: unknown): void {
      const type = String(typeValue === null || typeValue === undefined ? "" : typeValue);
      const data = String(dataValue === null || dataValue === undefined ? "" : dataValue);
      if (!isEnabled()) return callback.call(this, typeValue, dataValue);

      if (OPEN_TYPES.has(type)) {
        // 回家/公司前小菱会先发 OPEN 把原车地图拉前台，这一步必须吞掉
        if (launchAmap(resolveContext())) {
          log("navi_open_redirected type=" + type);
          bumpRedirect("open", "amap", 0, 0);
          return;
        }
        return callback.call(this, typeValue, dataValue);
      }

      if (QUERY_TYPES.has(type)) {
        // 4.2.49 实测链路：VrNaviManager.searchPoiDest -> callBackFunc(QUERY_DEST)
        // -> 这里 -> focus 总线 -> psmap 自己 searchPoiDest2() 并 startActivity(SplashActivity)。
        // 也就是说 psmap 是被这条 query 唤醒的，必须在**这一层**吞掉，改发给第三方地图。
        const query = parseQueryName(data);
        if (query.length > 0) {
          const ctx = resolveContext();
          const mode = naviMode();
          if (mode === "direct") {
            // 免 key 拿坐标：把 query 放行给原车地图去搜（它的搜索结果是带经纬度的），
            // 同时打开抑制窗口让 psmap 侧 agent 把地图界面按住；
            // 结果会在 DeSayNaviCallBack.onDesayNaviAPIAction 里被截获并转给高德。
            setProp(PROP_SUPPRESS_UNTIL, String(Date.now() + SUPPRESS_WINDOW_MS));
            log("query_passthrough_direct query=" + query);
            callback.call(this, typeValue, dataValue);
            // 冷启动时地图进程刚起、还没注册 focus 接收者，第一次 query 会丢；
            // 2.5 秒没等到 POI 结果就补发，最多两次。
            const savedType = typeValue;
            const savedData = dataValue;
            const self = this;
            const queryStartedAt = Date.now();
            const retry = (remaining: number) => {
              setTimeout(() => {
                Java.perform(() => {
                  if (!isEnabled() || naviMode() !== "direct") return;
                  // 已经拿到这次 query 的 POI 结果，就不再补发
                  if (lastPoiAt >= queryStartedAt) return;
                  log("query_retry_direct remaining=" + remaining);
                  try { callback.call(self, savedType, savedData); } catch (e) { log("query_retry_failed: " + e); }
                  if (remaining > 1) retry(remaining - 1);
                });
              }, 2500);
            };
            retry(2);
            return;
          }
          const running = isAmapRunning(ctx);
          if (sendAmapKeywordList(ctx, query)) {
            bumpRedirect("search", query, 0, 0);
            log("search_redirected type=" + type + " query=" + query + " amap_running=" + running);
            // 冷启动时首次 keywords 常因地图还没初始化而"未找到结果"，等它起来再补一次
            if (!running) {
              scheduleJava(4500, () => {
                try {
                  sendAmapKeywordList(resolveContext(), query);
                  log("amap_keyword_list_resent name=" + query);
                } catch (e) {
                  fail("keyword_resent_failed: " + e);
                }
              });
            }
            speakOkay();
            closeVoiceOverlayAndStopSr();
            return; // 吞掉：psmap 收不到 query，就不会起 SplashActivity
          }
        }
        // 拿不到关键词或发送失败 -> 退回旧行为（放行 + 给 psmap 一个抑制窗口）
        setProp(PROP_SUPPRESS_UNTIL, String(Date.now() + SUPPRESS_WINDOW_MS));
        log("query_passthrough type=" + type + " data=" + short(data, 160));
        return callback.call(this, typeValue, dataValue);
      }

      if (NAV_TYPES.has(type)) {
        if (Date.now() - lastRedirectAt < 3000) {
          log("callback_after_route_blocked type=" + type);
          return;
        }
        const dest = parseDestPayload(data);
        if (dest !== null && redirect(dest, "callback")) {
          return;
        }
        return callback.call(this, typeValue, dataValue);
      }

      if (type === "dsv.focus.navi.voice.ui") {
        try {
          const JSONObject: any = Java.use("org.json.JSONObject");
          const payload = JSONObject.$new(data);
          const msgId = String(payload.optString("e_ui_msg_id", ""));
          const content = String(payload.optString("e_ui_msg_content", ""));
          if (msgId === "MSG_NAVI_POI_AMAP") {
            const dest = parsePoiList(content);
            if (dest !== null && redirect(dest, "ui_list_callback")) {
              return;
            }
          }
          if (msgId === "MSG_NAVI_POI_AMAP_SELECT") {
            const dest = parsePoiObject(JSONObject.$new(content));
            if (dest !== null && redirect(dest, "ui_select_callback")) {
              return;
            }
          }
        } catch (e) {
          log("voice_ui_callback_parse_failed: " + e);
        }
      }

      return callback.call(this, typeValue, dataValue);
    };
    log("hooked StartUpService.callBackVRFunc");
    return true;
  } catch (e) {
    fail("callback_hook_failed: " + e);
    return false;
  }
}

// 4.2.49（Lyra 4.0）兜底：DeSayNaviProxy.startNavigation(String json) 是导航总入口。
// 入参是 Gson 序列化的 NaviProtocol<NaviStart>：
//   {"protocolId":11001,"data":{"destName":..,"destLon":..,"destLat":..,...}}
// 字段名依据反编译 /tmp/lyrasrc/sources/com/aispeech/integrate/contract/business/navi/NaviStart.java
// 的字段声明（destName / destLon / destLat，无 @SerializedName），
// DeSayNaviProxy 用的是 new Gson() 默认配置 → JSON key 就是字段名。
function parseDesayStartPayload(json: string): Dest | null {
  try {
    const JSONObject: any = Java.use("org.json.JSONObject");
    const root = JSONObject.$new(json);
    const data = root.optJSONObject("data");
    if (data === null) return null;
    const name = String(data.optString("destName", "")).trim();
    const lat = Number(data.optDouble("destLat", Number.NaN));
    const lon = Number(data.optDouble("destLon", Number.NaN));
    if (!validDest(name, lat, lon)) return null;
    return { name: name, lat: lat, lon: lon };
  } catch (e) {
    log("desay_parse_failed: " + short(e));
    return null;
  }
}

function installDeSayProxyHook(caps: Caps): boolean {
  if (!caps.desay_proxy) {
    log("desay_proxy_hook_skipped cap=0");
    return false;
  }
  try {
    const Proxy: any = Java.use(CLS_DESAY_PROXY);
    const start = Proxy.startNavigation.overload("java.lang.String");
    start.implementation = function (jsonValue: any): void {
      if (!isEnabled()) return start.call(this, jsonValue);
      const json = String(jsonValue === null || jsonValue === undefined ? "" : jsonValue);
      // 兜底路径：vrNavi 的 hook 若已重定向，redirect() 的 10 秒同目的去重会直接返回 true，
      // 这里就不再重发（也不会把原车链路放回去）。
      const dest = parseDesayStartPayload(json);
      if (dest !== null) {
        log("desay_start_navigation name=" + dest.name);
        if (redirect(dest, "desay_proxy")) return;
      }
      return start.call(this, jsonValue);
    };
    log("hooked DeSayNaviProxy.startNavigation");
    return true;
  } catch (e) {
    fail("desay_proxy_hook_failed: " + e);
    return false;
  }
}

Java.perform(() => {
  log("java_available android=" + Java.androidVersion
    + " version=" + HOOK_VERSION + " pid=" + Process.id);
  if (prop(PROP_ENABLED, "") === "") setProp(PROP_ENABLED, "1");
  // 装 hook 之前先探测能力（不能抛），结果写属性供 UI 判降级。
  detectedCaps = probeCaps();
  const profile = resolveProfile(detectedCaps);
  setProp(PROP_CAPS, capsToString(detectedCaps));
  setProp(PROP_PROFILE, profile);
  log("caps " + capsToString(detectedCaps) + " profile=" + profile
    + " navi_mode=" + naviMode());
  if ((globalThis as any)[INSTALL_MARK] === true) {
    mark();
    log("hooks_installed version=" + HOOK_VERSION + " mode=bingo enabled=" + isEnabled()
      + " reused=true profile=" + profile);
    return;
  }
  installSessionHooks();
  installHomeCompanyHook();
  installTtsHook();
  let coreHooks = 0;
  if (installFrontDisplayHook()) coreHooks += 1;
  if (installDispatchHook()) coreHooks += 1;
  if (installVoiceUiHook()) coreHooks += 1;
  if (installRouteHook()) coreHooks += 1;
  installPoiResultHook();
  if (installCallbackHook()) coreHooks += 1;
  // 新版总入口，仅当类存在时安装；不计入 coreHooks（保底路径）。
  installDeSayProxyHook(detectedCaps);
  if (coreHooks === 0) {
    log("fatal error=no_core_hook_installed");
    throw new Error("no_core_hook_installed");
  }
  (globalThis as any)[INSTALL_MARK] = true;
  setProp(PROP_SUPPRESS_UNTIL, "0");
  setProp(PROP_ERROR, "");
  mark();
  log("hooks_installed version=" + HOOK_VERSION + " mode=bingo enabled=" + isEnabled()
    + " profile=" + profile + " core_hooks=" + coreHooks);
});
