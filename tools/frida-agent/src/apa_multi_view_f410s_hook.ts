import Java from "frida-java-bridge";

/*
 * SGMW F410S 泊车多视角：泊车界面双击切换右侧多路相机窗口
 *
 * 触发：在「泊车准备」界面（AutoActivity + LayoutType.AUTO_PARKING_IN）
 *       双击空白区域，400ms / 80px 内。
 * 动作：切换状态层 AvmParkingViewSwitch（SWITCH_BV <-> SWITCH_ALL），
 *       再 post 应用自己的窗口重建 Runnable，窗口几何随之变化。
 *
 * 界面门控：
 *   该应用把智能泊车 / 智能行车 / 360 环视 / 行车记录仪集成在同一进程，
 *   智能行车同样使用 AutoActivity，因此不能只按进程或 Activity 判断。
 *   这里读取 AutoActivity 的 LayoutType 字段，仅允许泊车相关页面响应；
 *   其他页面、其他 Activity 一律不计数、不切换。
 *
 * 说明：
 *   - 只计数不吞事件，第二次点击仍会执行原本的界面动作，建议点空白区域；
 *   - 不维护本地布尔状态，每次读状态层实际值决定方向，避免状态漂移。
 */

const TAG = "[LINGFANS_APA_MULTI_VIEW_F410S_HOOK]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "f410s";
const HOOK_PROFILE = "F410S";
const GLOBAL_INSTALLED_FLAG = "__LINGFANS_APA_MULTI_VIEW_F410S_HOOK_INSTALLED_VERSION__";

const PROP_STATE = "debug.lf.apa_multi_view_state";
const PROP_PID = "debug.lf.apa_multi_view_pid";
const PROP_VERSION = "debug.lf.apa_multi_view_version";
const PROP_MODE = "debug.lf.apa_multi_view_mode";
const PROP_PROFILE = "debug.lf.apa_multi_view_profile";
// const PROP_ENABLED = "debug.lf.apa_multi_view_enabled";
// const PROP_DRY_RUN = "debug.lf.apa_multi_view_dry_run";
// const PROP_DRY_RUN_LEGACY = "debug.lf.apa_mv_mode";
const PROP_STATE_INSTALLED = "installed";

const TARGET_ACTIVITY = "com.dji.autoivi.ui.AutoActivity";
const LAYOUT_TYPE_CLASS = "com.dji.autoivi.data.LayoutType";
// 仅泊入/泊出泊车页响应；行车、360 环视、行车记录仪、地图管理/训练/倒车等一律无效
const ALLOWED_LAYOUT_TYPES: ReadonlySet<string> = new Set<string>([
  "AUTO_PARKING_IN",
  "AUTO_PARKING_OUT",
]);

const STORE_LAYER_CLASS = "n7.a";
const STORE_LAYER_FIELD = "b";
const STORE_MAP_FIELD = "b";
const KEY_ID = "AvmParkingViewSwitch";
const VIEW_SWITCH_ENUM = "com.dji.midware.model.avm.AvmViewSwitch";
const WINDOW_RUNNABLE_CLASS = "y4.e";
const WINDOW_RUNNABLE_FIELD = "a";

const ACTION_DOWN = 0;
const TAP_WINDOW_MS = 400;
const MAX_DISTANCE_PX = 80;
const TOGGLE_COOLDOWN_MS = 1500;
// const GATE_LOG_INTERVAL_MS = 5000;

let lastTapAt = 0;
let lastTapX = 0;
let lastTapY = 0;
let lastToggleAt = 0;
// let lastGateLogAt = 0;

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function safe<T>(action: () => T, fallback: T): T {
  try {
    return action();
  } catch (error) {
    return fallback;
  }
}

// function readProperty(name: string, fallback: string): string {
//   return safe(() => String(Java.use("android.os.SystemProperties").get(name, fallback)), fallback);
// }

function isHookMarkedInstalled(SystemProperties: any): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[GLOBAL_INSTALLED_FLAG] === HOOK_VERSION) return true;
  try {
    return String(SystemProperties.get(PROP_STATE, "")) === PROP_STATE_INSTALLED
      && String(SystemProperties.get(PROP_PID, "")) === String(Process.id)
      && String(SystemProperties.get(PROP_VERSION, "")) === HOOK_VERSION
      && String(SystemProperties.get(PROP_MODE, "")) === HOOK_MODE
      && String(SystemProperties.get(PROP_PROFILE, "")) === HOOK_PROFILE;
  } catch (error) {
    // log(`hook_mark_read_failed error=${error}`);
    return false;
  }
}

function markHookInstalled(SystemProperties: any): void {
  (globalThis as Record<string, unknown>)[GLOBAL_INSTALLED_FLAG] = HOOK_VERSION;
  try {
    SystemProperties.set(PROP_STATE, PROP_STATE_INSTALLED);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_MODE, HOOK_MODE);
    SystemProperties.set(PROP_PROFILE, HOOK_PROFILE);
  } catch (error) {
    // log(`hook_mark_write_failed error=${error}`);
  }
}

// function isEnabled(): boolean {
//   return readProperty(PROP_ENABLED, "1") === "1";
// }

// function isDryRun(): boolean {
//   return readProperty(PROP_DRY_RUN, "0") === "1"
//     || readProperty(PROP_DRY_RUN_LEGACY, "live") === "log";
// }

/**
 * 读取 AutoActivity 当前的 LayoutType。
 * 优先直读实测字段 N；失败时扫描声明字段中类型为 LayoutType 的字段，
 * 以降低字段名随版本变化的失效风险。读不到时返回 null（fail-closed）。
 */
function readLayoutType(activity: any): string | null {
  try {
    const clazz = activity.getClass();
    const direct = safe(() => {
      const field = clazz.getDeclaredField("N");
      field.setAccessible(true);
      const value = field.get(activity);
      if (value === null || value === undefined) return null;
      if (String(value.getClass().getName()) !== LAYOUT_TYPE_CLASS) return null;
      return String(value.toString());
    }, null);
    if (direct !== null) return direct;

    const fields = clazz.getDeclaredFields();
    for (let index = 0; index < fields.length; index += 1) {
      const field = fields[index];
      if (String(field.getType().getName()) !== LAYOUT_TYPE_CLASS) continue;
      field.setAccessible(true);
      const value = field.get(activity);
      if (value === null || value === undefined) continue;
      return String(value.toString());
    }
  } catch (error) {
    // log(`layout_type_read_failed error=${error}`);
  }
  return null;
}

function readStaticField(className: string, fieldName: string): any | null {
  try {
    const clazz = Java.use(className);
    const field = clazz.class.getDeclaredField(fieldName);
    field.setAccessible(true);
    return field.get(null);
  } catch (error) {
    // log(`static_field_read_failed class=${className} field=${fieldName} error=${error}`);
    return null;
  }
}

function readStoreMap(): any | null {
  const layer = readStaticField(STORE_LAYER_CLASS, STORE_LAYER_FIELD);
  if (layer === null || layer === undefined) return null;
  return safe(() => {
    const field = layer.getClass().getDeclaredField(STORE_MAP_FIELD);
    field.setAccessible(true);
    return Java.cast(field.get(layer), Java.use("java.util.Map"));
  }, null);
}

function findKey(map: any, identifier: string): any | null {
  const needle = `identifier=${identifier})`;
  return safe(() => {
    const iterator = map.keySet().iterator();
    while (iterator.hasNext()) {
      const key = iterator.next();
      if (String(key.toString()).indexOf(needle) >= 0) return Java.retain(key);
    }
    return null;
  }, null);
}

function readEnumConstant(className: string, name: string): any | null {
  return safe(() => (Java.use(className) as any)[name].value, null);
}

function postWindowRebuild(): void {
  const runnable = readStaticField(WINDOW_RUNNABLE_CLASS, WINDOW_RUNNABLE_FIELD);
  if (runnable === null || runnable === undefined) {
    // log("window_rebuild_failed reason=runnable_unavailable");
    return;
  }
  try {
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const target = Java.cast(runnable, Java.use("java.lang.Runnable"));
    Handler.$new(Looper.getMainLooper()).post(target);
    // log("window_rebuild_posted");
  } catch (error) {
    // log(`window_rebuild_failed error=${error}`);
  }
}

function toggleMultiView(): void {
  const now = Date.now();
  if (now - lastToggleAt < TOGGLE_COOLDOWN_MS) {
    // log("toggle_skipped reason=cooldown");
    return;
  }
  lastToggleAt = now;

  const map = readStoreMap();
  if (map === null) {
    // log("toggle_failed reason=store_unavailable");
    return;
  }
  const key = findKey(map, KEY_ID);
  if (key === null) {
    // log(`toggle_failed reason=key_missing key=${KEY_ID}`);
    return;
  }

  const current = safe(() => map.get(key), null);
  const text = current === null || current === undefined ? "null" : String(current);
  let targetName: string;
  if (text.indexOf("SWITCH_ALL") >= 0) {
    targetName = "SWITCH_BV";
  } else if (text.indexOf("SWITCH_BV") >= 0) {
    targetName = "SWITCH_ALL";
  } else {
    // log(`toggle_failed reason=unexpected_value value=${text}`);
    return;
  }

  // if (isDryRun()) {
  //   log(`dry_run current=${text} target=${targetName}`);
  //   return;
  // }

  const target = readEnumConstant(VIEW_SWITCH_ENUM, targetName);
  if (target === null || target === undefined) {
    // log("toggle_failed reason=enum_unavailable");
    return;
  }

  try {
    map.put(key, target);
  } catch (error) {
    // log(`toggle_failed reason=store_write_error error=${error}`);
    return;
  }
  // log(`toggle_applied ${text} -> ${targetName}`);
  postWindowRebuild();
}

function resetTap(): void {
  lastTapAt = 0;
  lastTapX = 0;
  lastTapY = 0;
}

function handleTap(activity: any, event: any): void {
  // if (!isEnabled()) {
  //   resetTap();
  //   return;
  // }

  const layoutType = readLayoutType(activity);
  if (layoutType === null || !ALLOWED_LAYOUT_TYPES.has(layoutType)) {
    // 非泊车界面：不计数，避免行车界面的点击被误判为双击
    // const now = Date.now();
    // if (layoutType !== null && now - lastGateLogAt >= GATE_LOG_INTERVAL_MS) {
    //   lastGateLogAt = now;
    //   log(`gate_blocked layout=${layoutType}`);
    // }
    resetTap();
    return;
  }

  const now = Date.now();
  const x = Number(event.getRawX());
  const y = Number(event.getRawY());
  const isDoubleTap = lastTapAt !== 0
    && now - lastTapAt <= TAP_WINDOW_MS
    && Math.abs(x - lastTapX) <= MAX_DISTANCE_PX
    && Math.abs(y - lastTapY) <= MAX_DISTANCE_PX;

  if (!isDoubleTap) {
    lastTapAt = now;
    lastTapX = x;
    lastTapY = y;
    return;
  }

  resetTap();
  // log(`double_tap layout=${layoutType} x=${Math.round(x)} y=${Math.round(y)}`);
  toggleMultiView();
}

function installHooks(): void {
  const SystemProperties = Java.use("android.os.SystemProperties");
  // log(`java_available android=${Java.androidVersion}`);
  if (isHookMarkedInstalled(SystemProperties)) {
    markHookInstalled(SystemProperties);
    // log("hooks_already_installed");
    return;
  }

  const Activity = Java.use("android.app.Activity");
  const dispatchTouchEvent = Activity.dispatchTouchEvent.overload("android.view.MotionEvent");
  dispatchTouchEvent.implementation = function (this: any, event: any): boolean {
    try {
      if (event !== null && event !== undefined
        && Number(event.getActionMasked()) === ACTION_DOWN
        && String(this.getClass().getName()) === TARGET_ACTIVITY) {
        handleTap(this, event);
      }
    } catch (error) {
      // log(`tap_handler_failed error=${error}`);
    }
    return Boolean(dispatchTouchEvent.call(this, event));
  };
  log(`hook_installed class=android.app.Activity method=dispatchTouchEvent target=${TARGET_ACTIVITY}`);

  markHookInstalled(SystemProperties);
  log(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE} profile=${HOOK_PROFILE}`);
}

if (!Java.available) {
  log("java_bridge_loaded_but_vm_unavailable");
} else {
  Java.perform(() => {
    try {
      installHooks();
    } catch (error) {
      log(`fatal error=${error}`);
      throw error;
    }
  });
}
