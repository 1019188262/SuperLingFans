<div align="center">

# 超级菱粉 · SuperLingFans `v1.0.6`

**面向五菱 / 宝骏系车机的纯本地离线、零外部桌面依赖的 Android 原生开源增强基座**

[![完全免费](https://img.shields.io/badge/%E5%AE%8C%E5%85%A8%E5%85%8D%E8%B4%B9-%E7%A6%81%E6%AD%A2%E4%BA%8C%E6%AC%A1%E6%89%93%E5%8C%85%E6%94%B6%E8%B4%B9%20%C2%B7%20%E6%8B%92%E8%A3%85%E6%9C%AA%E7%9F%A5%E4%BA%8C%E5%BC%80%E7%89%88-16a34a?style=for-the-badge&labelColor=1e293b)](#使用前必读)
[![高危警告](https://img.shields.io/badge/%E9%AB%98%E5%8D%B1%E8%AD%A6%E5%91%8A-%E4%BF%AE%E6%94%B9%E8%BD%A6%E6%9C%BA%E8%BF%90%E8%A1%8C%E6%97%B6%20%C2%B7%20%E4%BD%BF%E7%94%A8%E5%90%8E%E6%9E%9C%E8%87%AA%E8%B4%9F-dc2626?style=for-the-badge&labelColor=1e293b)](#使用前必读)
[![开源基座](https://img.shields.io/badge/%E5%BC%80%E6%BA%90%E5%9F%BA%E5%BA%A7-%E6%AC%A2%E8%BF%8E%E5%AE%9E%E8%BD%A6%20PR%20%C2%B7%20%E9%BC%93%E5%8A%B1%E9%85%8D%E5%90%88%20AI%20%E8%87%AA%E8%A1%8C%E4%BF%AE%E5%A4%8D-4f46e5?style=for-the-badge&labelColor=1e293b)](#参与贡献推荐配合-ai-协作修复)

![Version](https://img.shields.io/badge/Version-v1.0.6-2563eb?style=flat)
![License](https://img.shields.io/badge/License-GPL--3.0-0d9488?style=flat)
![Android](https://img.shields.io/badge/Android-9%20~%2013%20(API%2028%2B)-15803d?style=flat)
![运行模式](https://img.shields.io/badge/%E8%BF%90%E8%A1%8C%E6%A8%A1%E5%BC%8F-%E7%BA%AF%E6%9C%AC%E5%9C%B0%E7%A6%BB%E7%BA%BF-0284c7?style=flat)
![内置插件](https://img.shields.io/badge/%E5%86%85%E7%BD%AE%E6%8F%92%E4%BB%B6-36%20%E5%8A%9F%E8%83%BD%20%2F%20174%20%E8%84%9A%E6%9C%AC-7c3aed?style=flat)

[版本更新](#版本更新速览) · [使用前必读](#使用前必读) · [实机界面](#实机界面预览) · [核心特性](#核心特性) · [支持车型](#支持车型与适配基线) · [功能清单](#内置功能清单8-大分类--共-36-项逻辑功能) · [工作原理](#工作原理与权限说明) · [从源码构建](#从源码构建) · [社区共建与 AI 修复](#参与贡献推荐配合-ai-协作修复) · [协议与声明](#开源协议与商标声明)

</div>

---

## 版本更新速览

> 查看安装包下载与校验信息请前往 [Releases 页面](https://github.com/Fromnowon/SuperLingFans/releases)

| 版本 | 更新重点（车主速览） |
| --- | --- |
| **[`v1.0.6`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.6)**（最新） | **缤果 Plus 语音导航与换屏倒车辅助线适配**（感谢 `@Hnajol`）：优化**小菱高德导航**，兼容多系统版本，支持可选“直接开始导航”或“先展示候选地点列表”，后台静默搜路不闪出原车地图且画中画小窗不被顶成全屏；新增**倒车辅助线适配**，修复换装 1920×1080 大屏后倒车辅助线偏小偏左的问题（原厂 720P 屏自动跳过）。 |
| **[`v1.0.5`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.5)** | 新增**宝骏云海智驾版（F410S）泊车多视角显示**（感谢 `@dploop`）：在智能泊车界面双击屏幕即可切换打开多视角全景画面（含后轮侧视角），再次双击恢复默认画面，弥补原车 360 全景无后轮侧画面的不足。 |
| **[`v1.0.4`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.4)** | **云朵 EQ100 深度实车适配**（感谢 `@jingfan2646`）：修复**保持不下电**（拦截下电提醒）、**高德地图沉浸全屏**、**改造主页键**底栏显示异常、**侧栏自定义**、**原厂地图全屏**去白边及**语音导航/打开第三方应用**，下线 EQ100 不支持的 360 车速解锁；**通用优化**：界面仅显示本车支持的插件，悬浮窗按钮支持拖拽位置记忆。 |

<details>
<summary>展开查看更早版本更新记录（v1.0.3(fix) ~ v1.0.0）</summary>

| 版本 | 更新重点（车主速览） |
| --- | --- |
| **[`v1.0.3(fix)`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.3%28fix%29)** | 紧急修复 `v1.0.3` 打包异常导致全部插件无法开启（提示脚本不可用）的问题（感谢 `@Hnajol`）。 |
| **[`v1.0.3`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.3)** | 新增**开机 5 秒防卡死倒计时弹窗**（重启后可一键强制关闭，防止异常插件影响进系统）；新增**缤果 Plus** 小菱语音导航跳转高德车机版（感谢 `@Hnajol`）。 |
| **[`v1.0.1`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.1)** | 放宽系统版本限制，修复华勤车机与星光系列（F510C）因系统小版本差异导致插件报“不兼容”无法开启的问题，修复星光主页键状态误报。 |
| **[`v1.0.0`](https://github.com/Fromnowon/SuperLingFans/releases/tag/v1.0.0)** | 首个纯本地离线开源正式版发布，无需联网和外部桌面即可使用，内置 34 项车机增强功能，覆盖华勤 Android 13 与多款 Android 9 车型。 |

</details>

---

## 使用前必读

> [!IMPORTANT]
> **完全免费 · 禁止二次打包收费 · 谨防来源不明的二开版本**
>
> 本应用**完全免费开源**，遵循 **GPL-3.0** 协议，**坚决反对并禁止任何形式的倒卖、付费代装、去版权或闭源二次打包收费行为**；任何向你收费出售“超级菱粉”的行为均与作者无关。
>
> 由于本应用具备车机高权限注入与系统级运行时修改能力，**强烈建议切勿安装任何来源不明、未经源码核验的第三方二次开发版本或“魔改包”**，以免遭遇恶意代码植入、隐私泄露或系统损坏。请仅从本仓库官方 Release 获取，或直接拉取源码自行审计并编译安装。

> [!CAUTION]
> **高风险提示 · 修改车机运行时功能 · 使用后果自负**
>
> 本应用会在运行时对车机系统进程（包括但不限于 `SystemUI`、原车服务与导航进程等）进行动态 Hook 修改。在不同车型、系统版本或官方 OTA 升级后，**极有可能造成系统运行不稳定、界面异常、功能失效、进程重启甚至车机卡死**。
>
> - 安装与启用任何功能前请**充分评估风险、慎重考虑**；**严禁在行车过程中操作、调试或切换插件**，务必确保行车安全。
> - **仅改运行时 · 卸载可无痕恢复**：超级菱粉仅修改车机系统**运行时**内存行为，不篡改系统分区文件；如需还原，**卸载本应用并重启车机后即可无痕恢复原样**。
> - 本项目按“现状（AS IS）”提供，不作任何稳定性或适配性担保。**因使用本应用导致的一切车机故障、数据丢失、质保争议或安全事故，均由使用者自行承担全部后果，作者不承担任何责任。**

> [!TIP]
> **开源基座定位 · 欢迎社区 PR · 鼓励配合 AI 自行排查与修复**
>
> 本项目定位为车机增强的**开源基础底座**，已完整开源原生客户端框架、本地回环 ADB 自初始化、双架构注入器调度、声明式车型契约引擎、安全模式与全部明文 TypeScript 插件源码。
>
> 鉴于车机硬件分支与系统 OTA 版本繁多，**每项功能与修复均需实车测试验证，作者个人精力和实车条件有限，实在无力独立长期维护全部车型与问题**。热切欢迎各位开发者与车主踊跃参与开发、提交 **Pull Request（PR）**；若在使用中遇到 Bug、系统更新失效或有定制需求，**强烈建议直接将本仓库源码与车机诊断日志交由 AI 编程助手协作定位与修复，并在实车验证后回馈社区**。

---

## 实机界面预览

以下截图采自实车机运行画面（涵盖华勤 Android 13 状态总览、功能详情、全屏手势可视化参数配置及 Android 9 星光系列侧栏避让与顶栏改造效果）：

![超级菱粉实机界面预览](docs/images/superlingfans-showcase.png)

---

## 核心特性

- **全本地离线 · 零外部依赖**：全部 174 个明文 JS 插件脚本与双架构注入器（`arm64-v8a` / `armeabi-v7a`）均随 APK 打包，不依赖外部桌面或云端下发，核心增强能力可完全断网运行。
- **纯 Android 原生轻量界面**：采用原生 Android View 构建（无 WebView、无跨端桥接负担），强制横屏并内置 `VehicleWindowInsetsPolicy` 自动避让原车侧栏。
- **免 Shizuku 回环 ADB 自初始化**：基于 `libadb-android` 与 `AndroidKeyStore` 直连本机 `127.0.0.1:5557`，车机重启后自动拉起守护服务并按需恢复已启用的插件。
- **无痕可逆 · 安全模式兜底**：仅修改系统运行时、不改动车机系统分区，**卸载并重启车机即可无痕恢复原样**；内置 `SafetyModePolicy`，当检测到 `system_server` / `SystemUI` 异常崩溃或异常 `bootreason` 连续达到阈值（3 次）时自动进入安全模式，保障车机基础可用性。
- **声明式车型契约与共存避让**：按车型自动解析唯一 `Variant` 并校验插件 SHA-256；当目标进程已有同脚本合法运行时实例时自动避让复用，关闭或重启仅影响本应用实例。
- **对 AI 辅助二开极度友好**：插件全部以 TypeScript 编写并由 `hooks.manifest.json` 统一声明，附带打包校验、契约单测与车机端一键诊断日志导出，便于结合 AI 快速定位与扩展。

---

## 支持车型与适配基线

客户端采用两步车型识别机制（最低要求 `Android 9 / API 28`，APK 架构为 `arm64-v8a`）：**Android 13 车机统一归入华勤车机（`HUAQIN`）**，**Android 9 车机按车型代码细分**。未识别的未知车型默认不会执行任何车机专用 Hook。

### Android 13（华勤车机）

| Variant ID | 车型 / 分组说明 | 系统基线 | 已配置功能数 | 适配状态 |
| --- | --- | --- | --- | --- |
| `huaqin` | 华勤车机通用（星光 S 25 款 / F511S、F610S 等） | Android 13（`TKQ1.231110.001` 等） | **28 项** | 实测基线 |
| `huaqin_f520m0` | 华勤车机 `F520M0`（星光 730） | Android 13（`TQ3A.230805.001.S1`） | **16 项** | 实测基线 |

### Android 9（按车型代码细分）

| Variant ID | 车型说明 | 系统基线 | 已配置功能数 | 适配状态 |
| --- | --- | --- | --- | --- |
| `f510s` | 星光 S 24 款（`F510S`） | `V4.02.63`（263） | **28 项** | 实测基线 |
| `f510c` | 星光系列（`F510C`） | `V4.1.39`（139） | **16 项** | 实测基线 |
| `f410s` | 宝骏云海（`F410S`） | 通用预览（`PREVIEW_ANY`） | 20 项 | 部分社区实车适配（PR #4） |
| `eq100` | 云朵系列 `EQ100` | 通用预览（`PREVIEW_ANY`） | 16 项 | 社区实车适配（PR #3） |
| `eq100l` | 云朵系列 `EQ100L` | 通用预览（`PREVIEW_ANY`） | 16 项 | 预览适配（欢迎实车 PR） |
| `bingo_series` | 缤果系列（`BINGO_SERIES`） | 通用预览（`PREVIEW_ANY`） | 13 项 | 部分社区实车适配（PR #1 / #5） |
| `e260s` | `E260S` | 通用预览（`PREVIEW_ANY`） | 7 项 | 预览适配（欢迎实车 PR） |

> [!TIP]
> **未适配车型与跨品牌扩展说明**
>
> - **暂未适配车型**：**星光 L、缤果 Pro** 等未列入上表的车型目前尚未适配（未识别机型默认不执行任何车机专用 Hook），**热切期待拥有实车条件的开发者与车友加入适配并提交 PR**。
> - **其他品牌车型扩展参考**：本项目的核心架构（本机回环 ADB 通信、双架构注入器调度、声明式契约引擎与安全模式）并不局限于五菱 / 宝骏车机。**其他非五菱 / 宝骏车型，若能够获取到 `adb root` 权限，同样可以参照本项目的机制实现车机运行时功能修改**，欢迎基于本开源基座进行扩展或提交 PR。

---

## 内置功能清单（8 大分类 · 共 36 项逻辑功能）

当前仓库已收录 **36 项逻辑功能、160 条车型契约、174 个明文插件脚本**（实际可用项以对应车型 Variant 契约为准）：

<details open>
<summary><strong>1. 界面与弹窗（12 项）</strong></summary>

- **空调弹窗**（`hvac_popup_hook`）：调节空调时不自动弹出原车空调全屏页。
- **隐藏充电弹窗**（`systemui_charge_popup_block_hook`）：屏蔽充电状态弹窗干扰。
- **4G 信号修正**（`systemui_traffic_signal_f511s_hook`）：修正华勤车机顶栏信号显示异常。
- **降低系统界面负载**（`systemui_idle_load_opt_hook`）：停止屏外无用动画以降低 SystemUI 负载。
- **底栏三方音乐**（`systemui_third_party_music_hook`）：原车底栏显示与控制第三方音乐播放。
- **改造主页键**（`systemui_home_button_rework_hook`）：将独立主页键移至底栏左侧（F510C / 云朵）。
- **改造原车顶栏**（`systemui_topbar_config_hook`）：自定义顶栏显示数据、自动关闭与隐藏项。
- **全屏手势**（`fullscreen_gesture_hook`）：支持多指滑动执行自定义快捷操作。
- **侧栏定制**（`systemui_sidebar_config_hook`）：自定义原车侧栏顺序、图标与点击功能。
- **隐藏侧栏**（`systemui_left_sidebar_remove_hook`）：隐藏原车左侧栏释放更多显示空间。
- **底栏主题**（`systemui_navbar_white_hook`）：跟随昼夜模式自动切换底栏明暗主题。
- **智驾版-泊车多视角显示**（`apa_multi_view_hook`）：在宝骏云海智驾版智能泊车界面双击屏幕切换多视角全景画面（含后轮侧画面）。

</details>

<details>
<summary><strong>2. 地图与导航（4 项）</strong></summary>

- **定位优化**（`location_stability_hook`）：等红灯/驻车防漂移、起步防跳变，内置定位跳变对比图表。
- **原厂地图全屏**（`sgmw_navi_fullscreen_hook`）：隐藏冗余栏位让原厂地图铺满卡片。
- **原厂地图优化**（`sgmw_navi_optimization_hook`）：华勤车机首页与巡航状态下保留红绿灯倒计时。
- **高德地图沉浸**（`amapauto_immersive_hook`）：铺满屏幕并自动避让原车系统栏位。

</details>

<details>
<summary><strong>3. 语音与小菱（5 项）</strong></summary>

- **小菱高德导航**（`voice_navi_redirect_hook`）：将原车语音发起的导航重定向至高德地图。
- **小菱控制三方应用**（`voice_third_party_app_hook`）：扩展语音助手对第三方应用的控制支持。
- **隐藏小菱**（`lyra_tips_hook`）：语音交互时隐藏小菱悬浮提示框（全车型）。
- **压制小菱**（`lyra_suppress_hook`）：后台静默不监听不录音，按键或手动唤醒时恢复。
- **露营模式跳转阻挡**（`voice_camp_page_block_hook`）：拦截华勤车机非预期的露营模式跳转。

</details>

<details>
<summary><strong>4. 车辆功能与状态（5 项）</strong></summary>

- **高级音效**（`advanced_audio`）：切换原车高级音效模式并支持开机状态恢复。
- **优化全景弹窗**（`avm_speed_unlock_hook`）：解除车速限制，行驶中亦可按需打开 360° 全景。
- **倒车辅助线适配**（`reverse_line_hook`）：换装 1920×1080 屏幕后校正倒车辅助线显示比例，使其重新贴合倒车影像（原厂 720P 屏自动跳过）。
- **下电提醒处理**（`poweroff_block_hook`）：自动取消关机倒计时并隐藏下电提醒弹窗。
- **车门状态接入**（`f511s_door_state_hook`）：华勤车机接入五门开关实时状态。

</details>

<details>
<summary><strong>5. 应用与多窗口 / 方向盘与按键（4 项）</strong></summary>

- **悬浮画中画**（`floating_activityview_hook`）：通过悬浮球以画中画小窗方式运行第三方应用。
- **原桌面三方应用**（`original_launcher_hook`）：在原车桌面直接展示第三方应用图标。
- **星号键定义**（`home_button_hook`）：自定义按下方向盘星号键时启动的目标应用。
- **方向盘按键**（`steering_key_hook`）：内置按键捕获录制工具，自由映射方向盘各按键功能。

</details>

<details>
<summary><strong>6. 网络外设与权限维护（6 项）</strong></summary>

- **Wi-Fi 自动恢复**（`wifi_auto_recovery_hook`）：异常断网时自动恢复无线连接。
- **无线网延迟修复**（`wifi_latency_fix_hook`）：针对 F510S 优化无线网络高延迟问题。
- **蓝牙 BLE 修复**（`bluetooth_ble_repair_hook`）：改善蓝牙低功耗设备连接稳定性。
- **USB 授权辅助**（`usb_grant_hook`）：自动完成 USB 外设接入的授权确认（全车型）。
- **安装授权辅助**（`install_confirm_assist_hook`）：辅助处理车机应用安装确认弹窗。
- **日志访问授权**（`log_access_hook`）：华勤车机自动完成系统日志访问授权，便于排查问题。

</details>

---

## 工作原理与权限说明

```text
VehicleProfileResolver (车型解析与 Variant 匹配)
        │
        ▼
AdbLoopbackEnabler (直连本机 127.0.0.1:5557 回环 ADB)
        │
        ▼
LingFansInjectorManager (SHA-256 校验并解压 64/32 位注入器)
        │
        ▼
HookEngine (校验 local_hooks.json 并向目标进程动态注入)
        │
        ▼
SuperLingFansGuardianService + SafetyModePolicy (开机恢复与连续崩溃安全兜底)
```

> [!NOTE]
> **网络与系统行为透明披露**
>
> - **离线优先与可选网络**：所有插件脚本、注入器与控制逻辑均为纯本地运行，**不含任何云端下发、远程控车或数据统计上报**。APK 声明的 `INTERNET` 权限仅用于“底栏三方音乐”的可选专辑封面与歌词拉取（酷狗封面 CDN、网易云音乐公开歌词接口 `music.163.com` 及公共 HTTP DNS），断网不影响任何核心功能。
> - **回环 ADB 重启提示**：当本机 `5557` 端口不可达或非 root 会话时，应用会写入车机 ADB 属性并单次重启 `adbd`，期间可能导致外部无线 ADB 连接短暂断开，属预期行为。

### 项目目录结构

```text
.
├── LICENSE                          # GPL-3.0 开源协议
├── README.md                        # 项目说明（本文件）
├── docs/images/                     # 实机界面预览图
├── superlingfans/                   # Android 原生客户端工程（Java 11 + Gradle 8.13）
│   ├── THIRD_PARTY_NOTICES.md       # 第三方组件与许可证声明
│   ├── version.properties           # 版本号定义
│   └── app/src/
│       ├── main/
│       │   ├── assets/
│       │   │   ├── frida-inject-17.30.0*.gz       # arm64 / armv7 双架构注入器
│       │   │   └── frida/
│       │   │       ├── local_hooks.json           # 160 条车型契约索引
│       │   │       └── *.js                       # 174 个编译后明文插件脚本
│       │   └── java/com/zzh/superlingfans/
│       │       ├── adb/             # 本机回环 ADB 自初始化与 Shell
│       │       ├── injector/        # 注入器 SHA-256 校验与部署
│       │       ├── hook/            # 功能目录、车型解析与 HookEngine
│       │       ├── runtime/         # 运行时协调与本地诊断导出
│       │       ├── startup/         # 开机广播与前台守护服务
│       │       ├── safemode/        # 崩溃归因与安全模式保护
│       │       ├── ui/              # 原生 View 界面、参数编辑器与避让策略
│       │       └── steering/ location/ floating/ audio/ artwork/
│       └── test/                    # 目录、打包完整性与契约单元测试
└── tools/
    └── frida-agent/                 # 插件 TypeScript 源码与编译工具链
        ├── hooks.manifest.json      # 声明式插件构建清单
        ├── scripts/build-hooks.mjs  # 本地编译与契约校验脚本
        └── src/                     # 全部明文插件 .ts 源码与公共模块
```

---

## 从源码构建

**环境要求**：`JDK 17`、`Android SDK 37`、`Node.js 22`。

```bash
# 1. 首次安装插件编译依赖
cd tools/frida-agent && npm ci && cd ../..

# 2. 编译全部 174 个本地插件脚本并生成 local_hooks.json
node tools/frida-agent/scripts/build-hooks.mjs bundle

# 3. 运行单元测试（校验目录、契约与资源打包完整性）
# Windows 使用 gradlew.bat，Linux/macOS 使用 ./gradlew
superlingfans/gradlew.bat -p superlingfans :app:testDebugUnitTest

# 4. 构建 Release APK
superlingfans/gradlew.bat -p superlingfans :app:assembleRelease
```

构建产物路径：`superlingfans/app/build/outputs/apk/release/app-release.apk`

**签名配置**：如需对 Release 包签名，可通过环境变量或未提交至 Git 的 `superlingfans/signing.properties` 提供以下配置（切勿将签名文件与密码提交至仓库）：

```properties
SUPERLINGFANS_KEYSTORE=/path/to/release.jks
SUPERLINGFANS_KEYSTORE_PASSWORD=...
SUPERLINGFANS_KEY_ALIAS=...
SUPERLINGFANS_KEY_PASSWORD=...
```

---

## 参与贡献（推荐配合 AI 协作修复）

本仓库作为**开源基座**，最稀缺的资源是**各车型与不同系统版本的实车测试反馈及修复 PR**。无论你是资深 Android / 逆向开发者，还是愿意借助 AI 工具动手解决问题的车友，都非常欢迎加入共建：

1. **采集现场信息**：在车机端通过内置功能导出本地诊断日志，记录车型代码与系统版本号（例如 `ro.build.display.id` 或 `ro.software.code`）。
2. **配合 AI 分析与修改**：在 `tools/frida-agent/src/` 中找到对应插件的 TypeScript 源码，结合诊断日志交由 AI 编程助手（Claude / Gemini / Codex / Cursor 等）定位目标类或方法签名变更并生成修复补丁。
3. **本地编译与单测校验**：执行 `node tools/frida-agent/scripts/build-hooks.mjs bundle` 与 `:app:testDebugUnitTest`，确保插件编译、SHA-256 校验与单元测试全部通过。
4. **驻车实车验证**：在车辆安全驻停状态下安装测试 APK，确认目标功能生效且系统运行稳定、无高频崩溃。
5. **提交 Pull Request**：在 PR 描述中写明**适用车型 / 系统版本 / 改动摘要 / 实车测试结果**，帮助更多同车型车友受益。

---

## 开源协议与商标声明

- **开源许可证**：本项目基于 [GNU General Public License v3.0（GPL-3.0）](LICENSE) 开源，任何基于本项目的二次分发与衍生作品必须同样以 GPL-3.0 开放完整源代码并保留原始版权声明。
- **第三方开源组件**：本项目集成或依赖 Frida（`frida-inject` / `frida-java-bridge`）、`libadb-android` 等优秀开源组件，详见 [THIRD_PARTY_NOTICES.md](superlingfans/THIRD_PARTY_NOTICES.md)。
- **商标与归属声明**：“五菱”“宝骏”“小菱”及相关原车系统名称与商标均归各自合法权利人所有。本项目为社区个人发起的独立开源技术项目，与相关车企及原厂软件团队无任何官方关联、背书或授权关系。
