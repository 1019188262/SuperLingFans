package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

/** 插件中心详情文案的唯一来源。 */
public final class HookFeaturePresentations {
    private static final Map<String, HookFeaturePresentation> ALL;

    static {
        Map<String, HookFeaturePresentation> items = new LinkedHashMap<>();
        add(items, "advanced_audio", "在原车音响能力之上选择更适合当前内容的听感。切换后会保留你的选择，下次使用时无需重复设置。",
                "在支持的音效模式间直接切换", "记住最近一次选择", "经常在车内听音乐、播客或有声内容。", "不同音源的实际听感会有差异，请在驻车时完成试听和选择。");
        add(items, "location_stability_hook", "开到路口等灯、堵车跟停、临时靠边时，车机报的位置会慢慢偏出去几米，车标跑离车道甚至飘到路口中间；绿灯起步时又会突然跳回真正的位置。开启后这些临时停车期间车标停住不动，起步也不跳，导航里的车标和实际位置保持一致。",
                "等红灯时车标不漂", "起步不跳、行驶不受影响", "常在市区开车、经常等红灯或跟车排队。", "只改变车机自己上报的定位结果，不修改卫星信号，也不影响原车其他功能。关闭开关立即恢复原样。");
        add(items, "floating_activityview_hook", "通过悬浮入口快速打开应用小窗，并在多个常用应用之间切换。小窗不会占满整个屏幕，临时查看信息更方便。",
                "同时保留最多三个应用小窗", "从任意页面快速打开", "需要边看当前页面边临时操作其他应用。", "小窗较多会增加车机负担，出现卡顿时请减少同时打开的数量。");
        add(items, "home_button_hook", "把方向盘星号键变成常用应用的快捷入口。设置完成后，按一下即可打开指定应用。",
                "一键打开指定应用", "可随时重新选择目标", "有固定高频应用，希望减少触屏操作。", "请避免把驾驶中不适合操作的应用设为快捷入口。");
        add(items, "original_launcher_hook", "让原车桌面能够识别并展示后来安装的应用。应用入口会融入原有列表，寻找和启动都更直接。",
                "补全第三方应用入口", "改善应用图标显示", "仍会使用原车桌面管理和启动应用。", "原车桌面刷新期间图标可能短暂消失，稍候会自动恢复。");
        add(items, "avm_speed_unlock_hook", "减少全景影像在特定车速下无法打开的限制，便于在需要时查看车辆周围环境。功能只改变打开条件，不替代驾驶观察。",
                "扩大全景影像可用场景", "保留原有影像操作方式", "低速挪车、窄路会车等需要观察周边环境的场景。", "影像仅供辅助，驾驶时仍须直接观察道路并遵守安全要求。");
        add(items, "apa_multi_view_hook", "在泊车页面双击屏幕空白区域，快速显示或隐藏多视角泊车画面，方便同时观察车辆四周，可查看后轮侧视角。再次双击隐藏该画面",
                "双击快速切换多视角", "仅智能泊车界面响应，行车等界面无法唤起", "泊车入库或低速挪车时希望同时查看车身四周，尤其是后轮侧视角。", "画面仅供辅助，泊车时仍须直接观察周围环境。");
        add(items, "install_confirm_assist_hook", "修复安装应用和授予系统权限时页面无法正常点击的问题。开启后可以按页面提示操作开关、确认或取消。",
                "恢复安装与授权页面操作", "保留系统原有确认流程", "需要在车机上安装可信应用或调整应用权限。", "只为可信应用授予必要权限，操作前请确认应用来源和授权用途。");
        add(items, "reverse_line_hook", "换装 1920×1080 屏幕后，倒车辅助线仍按旧屏幕的比例显示，会偏小、偏左。开启后辅助线按实际倒车画面比例重绘，重新贴合影像；不改动系统文件，关闭开关或重启倒车服务即恢复原样。",
                "辅助线与倒车影像对齐", "只改绘制比例，不动系统文件", "把原车 1280×720 屏幕换成 1920×1080 的车机。", "仅适用于 1920×1080 屏幕；720 屏下会自动跳过。");
        add(items, "hvac_popup_hook", "调节温度、风量或风向时不再强制跳出空调页面，当前导航或音乐画面可以保持不变。空调调节本身仍会正常执行。",
                "减少空调页面打断", "保留原有空调控制", "希望调节空调时继续查看当前应用。", "开启后请通过底栏或车辆状态确认空调调节结果。");
        add(items, "poweroff_block_hook", "车辆准备下电时拦住自动关机流程，并收起对应提醒。适合确实需要车机继续工作的短暂停留场景。",
                "避免车机立即关机", "减少下电提醒遮挡", "驻车后仍需短时间使用车机。", "持续使用会消耗车辆电量，离车前必须确认车机与车辆状态。");
        add(items, "log_access_hook", "应用需要读取本机运行日志时自动完成确认，避免重复出现授权窗口。问题排查和状态记录会更连贯。",
                "减少重复授权提示", "保持运行记录连续", "需要频繁读取本机运行日志。", "该功能会影响系统日志授权流程，关闭后部分问题信息可能无法完整获取。");
        add(items, "wifi_auto_recovery_hook", "Wi-Fi 意外断开后会寻找附近已经保存且可用的网络，并尝试恢复连接。无需频繁进入设置页手动重连。",
                "自动寻找已保存网络", "断线后主动恢复连接", "依赖手机热点或固定 Wi-Fi 联网。", "只会连接已保存网络；热点未开启或信号过弱时仍无法恢复。");
        add(items, "wifi_latency_fix_hook", "减少无线网络周期性的延迟波动，让导航、音乐和投屏等联网功能更平稳。不会改变网络连接方式，也不会自动切换网络。",
                "降低周期性网络抖动", "保持原有连接方式", "无线网络使用中感觉每隔几秒卡顿一下。", "只降低周期性波动，信号弱或带宽不足时仍可能出现延迟。");
        add(items, "bluetooth_ble_repair_hook", "恢复车机发现和连接附近低功耗蓝牙设备的能力，适合需要使用蓝牙诊断设备或其他低功耗外设的场景。",
                "恢复附近设备扫描", "支持连接和数据交互", "需要连接自己确认来源的低功耗蓝牙外设。", "仅连接来源明确的设备。星光 S 24 款启用期间，手机通话和媒体蓝牙会暂时不可用，关闭后会自动恢复。");
        add(items, "f511s_door_state_hook", "让车机系统在华勤车机上读取各车门和尾门的开关状态，用于提供直观提醒。状态变化会随车辆实际情况更新。",
                "显示五门开关状态", "支持桌面开门提醒", "希望在桌面集中查看车门状态。", "状态仅作辅助提示，锁车离开前请直接检查车门是否关好。");
        add(items, "systemui_charge_popup_block_hook", "车辆充电时不再自动弹出大面积提示窗口，正在查看的页面能够保持完整。充电本身和车辆保护逻辑不受影响。",
                "隐藏重复充电提示", "保持当前页面连续", "充电时仍需使用导航、音乐或其他页面。", "提示隐藏后请通过仪表或充电设备确认充电状态。");
        add(items, "systemui_traffic_signal_f511s_hook", "修正华勤车机顶栏的移动网络信号显示，让信号格更贴近当前实际连接情况。网络状态变化时会自动更新。",
                "修正信号强度显示", "随网络变化及时更新", "经常依赖车机移动网络并关注信号状态。", "信号格只反映连接强弱，不能保证当前网络速度。");
        add(items, "systemui_idle_load_opt_hook", "在界面不可见时暂停没有必要继续刷新的动画，降低系统界面的额外消耗。正常显示和操作时会保持原有视觉效果。",
                "减少后台无效刷新", "降低空闲时系统负担", "希望车机长时间运行时更平稳。", "优化效果会因当前页面和系统负载不同而有所差异。");
        add(items, "usb_grant_hook", "连接常用 USB 设备时自动完成使用确认，避免每次连接都重复点选授权。适合经常插拔同一类外设。",
                "减少 USB 确认窗口", "提高常用设备连接效率", "经常使用盒子、存储设备或其他 USB 外设。", "连接陌生设备前请先关闭此功能并确认设备来源。");
        add(items, "steering_key_hook", "识别方向盘按键并为每个按键设置常用操作。可以保留原车动作，也可以改成更符合个人习惯的功能。",
                "录入并识别方向盘按键", "为按键选择常用操作", "希望减少驾驶中的触屏次数。", "设置后必须在驻车状态逐项验证，避免与原车关键操作冲突。");
        add(items, "voice_camp_page_block_hook", "说出露营模式相关指令时，不再强制离开当前页面。语音反馈仍可使用，导航或音乐画面不会被突然打断。",
                "阻止露营页面跳转", "保持当前应用画面", "容易误触发露营模式页面或希望保持当前画面。", "该功能不会替你开启车辆露营相关设备，请按实际需要手动确认。");
        add(items, "voice_navi_redirect_hook", "使用小菱发起导航时，自动交给高德地图车机版规划和开始路线。语音选点后无需再手动切换地图。",
                "语音目的地交给高德地图", "减少地图间切换", "习惯使用小菱说目的地，同时使用高德地图导航。", "请先确认高德地图车机版已安装并可正常定位。");
        add(items, "voice_third_party_app_hook", "对小菱说“打开某某”时，直接启动车机上已安装的对应应用，不再局限于小菱原厂认识的应用。识别不到应用名时会交回小菱原逻辑处理。",
                "打开原厂不认识的应用", "自动匹配已安装应用", "车机上安装了小菱原厂不支持的第三方应用。", "应用叫法与实际名称差别过大时可能无法识别，请使用接近应用名称的说法。");
        add(items, "lyra_tips_hook", "使用语音时收起小菱的大面积提示，减少对导航和应用内容的遮挡。语音指令仍会照常处理。",
                "减少语音提示遮挡", "保持当前画面可见", "经常用语音控制且不需要大面积动画反馈。", "隐藏后部分语音反馈不再醒目，请留意声音提示和实际执行结果。");
        add(items, "lyra_suppress_hook", "关闭小菱持续等待唤醒词的状态，减少后台占用。方向盘语音键等主动唤醒方式仍可继续使用。",
                "停止持续语音监听", "保留按键主动唤醒", "更重视车机负载或不使用唤醒词。", "开启后唤醒词将不可用，需要通过方向盘按键等方式启动语音。");
        add(items, "sgmw_navi_fullscreen_hook", "在原车桌面中使用原厂地图时，收起多余栏位，让地图内容充分利用卡片空间。路线和地图操作保持原有方式。",
                "扩大地图可视区域", "减少卡片内多余栏位", "把原厂地图长期放在桌面卡片中使用。", "首次应用时地图页面可能短暂重载，请停车后操作。");
        add(items, "sgmw_navi_optimization_hook", "改善原厂地图首页和巡航页面的信息呈现，让附近路口倒计时在更多场景下保持可见。可按需要调整附加显示选项。",
                "保留路口倒计时信息", "支持按需调整显示选项", "经常使用原厂地图查看路况和信号灯信息。", "道路信息可能存在延迟，驾驶决策必须以现场交通信号为准。");
        add(items, "amapauto_immersive_hook", "让高德地图车机版充分利用屏幕，同时为原车栏位留出合理空间。地图信息更集中，常用按钮仍便于触达。",
                "扩大高德地图显示区域", "避开原车栏位遮挡", "长时间使用高德地图车机版导航。", "不同高德版本的页面布局可能不同，更新应用后请检查显示是否正常。");
        add(items, "systemui_third_party_music_hook", "让原车底栏识别正在播放的第三方音乐，并显示基础播放信息与控制入口。切换应用后仍能快速控制音乐。",
                "底栏显示当前音乐", "直接控制播放与切歌", "使用第三方音乐应用并希望保留原车底栏控制。", "部分音乐应用未提供完整播放信息时，歌名或控制状态可能不完整。");
        add(items, "systemui_home_button_rework_hook", "把独立的主页入口整理到原车底栏左侧，减少界面占用并保持操作位置稳定。点击后仍然返回熟悉的主页。",
                "主页入口并入底栏", "释放原有独立区域", "希望系统栏更整洁且主页键位置固定。", "应用后系统界面会短暂刷新，请停车后确认按钮位置和功能。");
        add(items, "systemui_topbar_config_hook", "按个人需要选择原车顶栏保留的信息，并隐藏不常用图标。重要状态可以集中展示，顶栏也会更清爽。",
                "自由选择顶栏信息", "隐藏不需要的图标", "希望顶栏只保留真正关心的车辆和系统状态。", "不要隐藏驾驶中必须关注的状态；保存后请逐项确认显示结果。");
        add(items, "fullscreen_gesture_hook", "通过全屏多指滑动快速执行返回、主页或打开应用等常用操作。手势数量、方向和灵敏度可以按习惯配置。",
                "支持多指快捷手势", "可调整方向和灵敏度", "希望在全屏应用中减少寻找按钮的操作。", "必须在驻车状态完成配置和练习，避免手势与应用自身操作冲突。");
        add(items, "systemui_sidebar_config_hook", "重新安排原车侧栏项目的顺序、图标和点击功能，让高频入口更顺手。无需使用的项目也可以隐藏。",
                "调整侧栏顺序与图标", "自定义点击功能", "希望按自己的使用频率整理原车侧栏。", "保存后系统界面会短暂刷新，请确认关键车辆入口仍可正常使用。");
        add(items, "systemui_left_sidebar_remove_hook", "隐藏原车左侧栏，把被占用的横向空间还给应用。适合已经通过其他方式访问常用车辆功能的用户。",
                "释放左侧显示空间", "让应用获得更宽画面", "更看重应用显示面积且已有替代操作入口。", "隐藏前必须确认空调、主页等常用功能有可靠的替代入口。");
        add(items, "systemui_navbar_white_hook", "原车底栏会随昼夜环境切换明暗外观，按钮和文字保持清晰。",
                "昼夜自动切换底栏", "按钮文字清晰可见", "经常在白天和夜间使用车机。", "主题变化后系统界面可能需要片刻更新。");
        ALL = Collections.unmodifiableMap(items);
    }

    private HookFeaturePresentations() {
    }

    /**
     * 同一功能在不同车型变体上行为不同时，详情文案要跟着变。
     *
     * <p>典型是定位优化：Android 13 华勤车机停着会漂，做停车锁位；
     * Android 9 停着本来就不漂，缺陷是行驶中瞬移，所以只拦跳点、不锁位。
     */
    private static final Map<String, HookFeaturePresentation> BY_PLAN;

    static {
        Map<String, HookFeaturePresentation> byPlan = new LinkedHashMap<>();
        byPlan.put("plan.location_stability_a9", new HookFeaturePresentation(
                "定位信息可靠且直行方向稳定时，尝试减小单帧明显横向跳点。保留原始向前位移；转弯、刚出弯、低速或定位信息不足时保持原样。",
                Arrays.asList("仅处理明显的单帧横向跳点", "转弯、低速和停车保持原样"),
                "直行时车标偶尔突然横跳，希望减少这类短暂异常。",
                "这是保守的横向修正，不保证车道级精度，也不处理持续漂移、隧道惯导或导航地图匹配。关闭开关立即恢复原样。"));
        BY_PLAN = Collections.unmodifiableMap(byPlan);
    }

    /** 按变体的注入计划取详情文案；没有变体专用文案时返回功能默认文案。 */
    @NonNull
    public static HookFeaturePresentation forPlan(@NonNull String featureId,
                                                  @Nullable String planId) {
        HookFeaturePresentation override = planId == null ? null : BY_PLAN.get(planId);
        return override != null ? override : require(featureId);
    }

    @NonNull
    public static HookFeaturePresentation require(@NonNull String featureId) {
        HookFeaturePresentation presentation = ALL.get(featureId);
        if (presentation == null) {
            throw new IllegalStateException("Missing presentation for " + featureId);
        }
        return presentation;
    }

    @NonNull
    public static Set<String> ids() {
        return ALL.keySet();
    }

    private static void add(@NonNull Map<String, HookFeaturePresentation> target,
                            @NonNull String id,
                            @NonNull String intro,
                            @NonNull String highlightOne,
                            @NonNull String highlightTwo,
                            @NonNull String bestFor,
                            @NonNull String notice) {
        HookFeaturePresentation previous = target.put(id, new HookFeaturePresentation(
                intro, Arrays.asList(highlightOne, highlightTwo), bestFor, notice));
        if (previous != null) {
            throw new IllegalStateException("Duplicate presentation for " + id);
        }
    }
}
