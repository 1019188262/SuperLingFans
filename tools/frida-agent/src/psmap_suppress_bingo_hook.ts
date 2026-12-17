import Java from "frida-java-bridge";

/**
 * 原车地图（psmap）抑制 —— 配合「小菱高德导航」用。
 *
 * 4.2.49 实测：语音导航时 psmap 会被两条路径拉起
 *   1) 搜索：focus 总线 query -> SVoiceClientImpl.searchPoiDest(...) -> startMapActivity
 *   2) 回家/公司：小菱直接调监听器 SVoiceClientImpl.openNavi(type) -> openNaviApp -> SplashActivity
 * 语音侧只能吞掉 query，吞不掉 openNavi，所以在 psmap 进程里再兜一层。
 */

const TAG = "LF_PSMAP_SUPPRESS_BINGO";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const INSTALL_MARK = "__lf_psmap_suppress_bingo_installed__";
const PROP_ENABLED = "debug.lf.psmap_suppress_enabled";
const PROP_STATE = "debug.lf.psmap_suppress_state";
const PROP_PID = "debug.lf.psmap_suppress_pid";
const PROP_VERSION = "debug.lf.psmap_suppress_version";
const PROP_MODE = "debug.lf.psmap_suppress_mode";
const PROP_BLOCKED = "debug.lf.psmap_suppress_blocked";
const PROP_BLOCK_COUNT = "debug.lf.psmap_suppress_count";
const VOICE_ENABLED_PROP = "debug.lf.voice_navi_bingo_enabled";

const SPLASH_CANDIDATES = [
  "com.sgmw.psmap.ui.activity.SplashActivity",
  "com.desaysv.psmap.ui.activity.SplashActivity",
];

let blockCount = 0;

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

/** 只要「小菱高德导航」开着，就不允许原车地图因为语音而跑到前台 */
function suppressing(): boolean {
  if (prop(PROP_ENABLED, "1") === "0") return false;
  return prop(VOICE_ENABLED_PROP, "0") === "1";
}

function noteBlocked(action: string): void {
  blockCount += 1;
  try {
    const SystemProperties: any = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_BLOCKED, action);
    SystemProperties.set(PROP_BLOCK_COUNT, String(blockCount));
  } catch (e) {
    // ignore
  }
}

function mark(): void {
  try {
    const SystemProperties: any = Java.use("android.os.SystemProperties");
    if (prop(PROP_ENABLED, "") === "") SystemProperties.set(PROP_ENABLED, "1");
    SystemProperties.set(PROP_STATE, "installed");
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, "bingo");
  } catch (e) {
    log("mark_failed: " + e);
  }
}

function installSplashHook(): boolean {
  for (const name of SPLASH_CANDIDATES) {
    try {
      const Splash: any = Java.use(name);
      const onResume = Splash.onResume.overload();
      onResume.implementation = function (): any {
        const result = onResume.call(this);
        if (suppressing()) {
          noteBlocked("splash_onResume");
          try {
            const LayoutParams: any = Java.use("android.view.WindowManager$LayoutParams");
            const win = this.getWindow();
            const attrs = win.getAttributes();
            attrs.alpha.value = 0.0;
            win.setAttributes(attrs);
            win.addFlags(LayoutParams.FLAG_NOT_TOUCHABLE.value);
            this.overridePendingTransition(0, 0);
          } catch (e) { /* ignore */ }
          log("suppress_onResume alpha0 + moveTaskToBack");
          try { this.moveTaskToBack(true); } catch (e) { log("moveTaskToBack_failed: " + e); }
        }
        return result;
      };
      const onCreate = Splash.onCreate.overload("android.os.Bundle");
      onCreate.implementation = function (bundle: any): any {
        const result = onCreate.call(this, bundle);
        if (suppressing()) {
          noteBlocked("splash_onCreate");
          // 只有一个 moveTaskToBack 会先画一帧再退到后台 -> 用户看到"闪一下"。
          // 这里在首帧前把窗口设成全透明 + 去掉切换动画，视觉上就不会闪。
          try {
            const LayoutParams: any = Java.use("android.view.WindowManager$LayoutParams");
            const win = this.getWindow();
            const attrs = win.getAttributes();
            attrs.alpha.value = 0.0;
            win.setAttributes(attrs);
            win.addFlags(LayoutParams.FLAG_NOT_TOUCHABLE.value);
            this.overridePendingTransition(0, 0);
            log("suppress_onCreate alpha0");
          } catch (e) {
            log("alpha0_failed: " + e);
          }
          try { this.moveTaskToBack(true); } catch (e) { log("moveTaskToBack_failed: " + e); }
        }
        return result;
      };
      log("hooked " + name + " onCreate/onResume");
      return true;
    } catch (e) {
      log("splash_candidate_missing: " + name);
    }
  }
  return false;
}

function installVoiceClientHooks(): boolean {
  try {
    const Client: any = Java.use("com.sgmw.mapinit.voice.SVVoiceClientImpl");

    // 回家/公司：小菱会调这个把地图拉到前台。
    // 不能直接吞掉——吞掉等于地图不启动，搜索也不会跑（直接导航要靠它的结果）。
    // 正确做法：放行启动，然后把任务压到后台，靠 SplashActivity 的 onResume 挪走。
    const openNavi = Client.openNavi.overload("java.lang.String");
    openNavi.implementation = function (type: any): void {
      if (suppressing()) {
        noteBlocked("openNavi_watch:" + String(type));
        log("openNavi_watch type=" + type);
      }
      return openNavi.call(this, type);
    };

    // 注意：**不能**拦 searchPoiDest —— 直接导航模式要用它的搜索结果（带经纬度）。
    // 这里只拦「把地图拉到前台」的动作，搜索本身放行。

    log("hooked SVoiceClientImpl.openNavi");
    return true;
  } catch (e) {
    log("voice_client_hook_failed: " + e);
    return false;
  }
}

Java.perform(() => {
  log("java_available android=" + Java.androidVersion + " pid=" + Process.id + " version=" + HOOK_VERSION);
  if ((globalThis as any)[INSTALL_MARK] === true) {
    mark();
    log("hooks_installed version=" + HOOK_VERSION + " mode=bingo reused=true");
    return;
  }
  const a = installSplashHook();
  const b = installVoiceClientHooks();
  if (!a && !b) {
    log("fatal error=no_hook_installed");
    throw new Error("no_hook_installed");
  }
  (globalThis as any)[INSTALL_MARK] = true;
  mark();
  log("hooks_installed version=" + HOOK_VERSION + " mode=bingo splash=" + a + " voice=" + b);
});
