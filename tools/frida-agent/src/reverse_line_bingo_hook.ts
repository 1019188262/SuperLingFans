// 倒车辅助线适配（缤果 Plus / E260MCE 换 1920×1080 屏）
//
// 注入目标：dls_reverse_svr（root 原生进程，无 Java VM）。
// 原理：原厂 1280×720 预设下，辅助线 sprite 被固定画成 773×553，位置在相机区
// 左上角 (690,125)；1920×1080 屏上相机区是 1160×830，正好差 1.5 倍。
// 这里 hook libGLESv1_CM.so 的 glDrawTexiOES，把 w/h = 773/553 的绘制尺寸改成
// 1160/830，辅助线就能铺满相机区。
//
// 只对 1920×1080 的屏幕生效（读 /sys/class/graphics/fb0/modes 判定），
// 720 屏上自动跳过，避免把本来正常的显示改坏。
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_MODE = "bingo";
const SCREEN_MODES_PATH = "/sys/class/graphics/fb0/modes";
const SCREEN_EXPECT = "1920x1080";
const LINE_SRC_W = 773;
const LINE_SRC_H = 553;
const LINE_DST_W = 1160;
const LINE_DST_H = 830;

const STATE_PROP = "debug.lf.reverse_line_hook_state";
const PID_PROP = "debug.lf.reverse_line_hook_pid";
const VERSION_PROP = "debug.lf.reverse_line_hook_version";
const MODE_PROP = "debug.lf.reverse_line_hook_mode";
const SCREEN_PROP = "debug.lf.reverse_line_hook_screen";
const INSTALLED_FLAG = "__LINGFANS_REVERSE_LINE_BINGO_HOOK_INSTALLED_VERSION__";

const libc = Process.getModuleByName("libc.so");
const liblog = Process.getModuleByName("liblog.so");
const propertySet = new NativeFunction(libc.getExportByName("__system_property_set"),
  "int", ["pointer", "pointer"]);
const propertyGet = new NativeFunction(libc.getExportByName("__system_property_get"),
  "int", ["pointer", "pointer"]);
const logTag = Memory.allocUtf8String("REVERSE_LINE_BINGO_HOOK");

function emit(message: string): void {
  console.log(message);
  try {
    const logWrite = new NativeFunction(liblog.getExportByName("__android_log_write"),
      "int", ["int", "pointer", "pointer"]);
    logWrite(4, logTag, Memory.allocUtf8String(message));
  } catch (error) {
    // stdout 仍然是最可靠的输出
  }
}

function writeProperty(name: string, value: string): boolean {
  try {
    return propertySet(Memory.allocUtf8String(name), Memory.allocUtf8String(value)) === 0;
  } catch (error) {
    return false;
  }
}

function readProperty(name: string): string {
  try {
    const buffer = Memory.alloc(256);
    propertyGet(Memory.allocUtf8String(name), buffer);
    return buffer.readUtf8String() ?? "";
  } catch (error) {
    return "";
  }
}

function readTextFile(path: string): string {
  try {
    const file = new File(path, "rb");
    const bytes = new Uint8Array(file.readBytes());
    file.close();
    let text = "";
    for (let index = 0; index < bytes.length; index += 1) {
      text += String.fromCharCode(bytes[index]);
    }
    return text;
  } catch (error) {
    return "";
  }
}

function markState(state: string): void {
  writeProperty(STATE_PROP, state);
  writeProperty(PID_PROP, String(Process.id));
  writeProperty(VERSION_PROP, HOOK_VERSION);
  writeProperty(MODE_PROP, HOOK_MODE);
}

function alreadyInstalled(): boolean {
  const globals = globalThis as Record<string, unknown>;
  if (globals[INSTALLED_FLAG] === HOOK_VERSION) return true;
  return readProperty(STATE_PROP) === "installed"
    && readProperty(PID_PROP) === String(Process.id)
    && readProperty(VERSION_PROP) === HOOK_VERSION
    && readProperty(MODE_PROP) === HOOK_MODE;
}

function installLineSizeHook(): boolean {
  const gles = Process.findModuleByName("libGLESv1_CM.so");
  if (gles === null) {
    emit("target_mismatch module_absent libGLESv1_CM.so");
    return false;
  }
  let drawTex: NativePointer | null = null;
  try {
    drawTex = gles.getExportByName("glDrawTexiOES");
  } catch (error) {
    emit(`export_lookup_failed error=${error}`);
  }
  if (drawTex === null) {
    try {
      const exports = gles.enumerateExports();
      for (let index = 0; index < exports.length; index += 1) {
        if (exports[index].name === "glDrawTexiOES") {
          drawTex = exports[index].address;
          break;
        }
      }
    } catch (error) {
      emit(`export_enumerate_failed error=${error}`);
    }
  }
  if (drawTex === null) {
    emit("target_mismatch export_absent glDrawTexiOES");
    return false;
  }

  let hits = 0;
  Interceptor.attach(drawTex, {
    onEnter(args): void {
      const width = args[3].toInt32();
      const height = args[4].toInt32();
      if (width === LINE_SRC_W && height === LINE_SRC_H) {
        args[3] = ptr(LINE_DST_W);
        args[4] = ptr(LINE_DST_H);
        if (hits < 3) {
          hits += 1;
          emit(`line_size_patched ${width}x${height} -> ${LINE_DST_W}x${LINE_DST_H}`);
        }
      }
    },
  });
  emit(`hook_installed module=libGLESv1_CM.so export=glDrawTexiOES at=${drawTex}`);
  return true;
}

const screenModes = readTextFile(SCREEN_MODES_PATH).trim();
writeProperty(SCREEN_PROP, screenModes.length > 0 ? screenModes : "unknown");

if (screenModes.indexOf(SCREEN_EXPECT) < 0) {
  // 不是 1920×1080 屏：原厂 773×553 是对的，什么都不做。
  markState("skipped");
  emit(`skipped screen=${screenModes.length > 0 ? screenModes : "unknown"}`);
} else if (alreadyInstalled()) {
  markState("installed");
  emit("hooks_already_installed");
} else if (!installLineSizeHook()) {
  markState("fatal");
  emit("install_failed");
} else {
  (globalThis as Record<string, unknown>)[INSTALLED_FLAG] = HOOK_VERSION;
  markState("installed");
  emit(`hooks_installed version=${HOOK_VERSION} mode=${HOOK_MODE}`);
}
