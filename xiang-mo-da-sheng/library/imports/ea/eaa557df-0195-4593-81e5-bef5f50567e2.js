"use strict";
cc._RF.push(module, 'eaa55ffAZVFk4HlvvX1BWfi', 'gameConfig');
// scripts/engines/configs/gameConfig.ts

"use strict";
/**
* 以下所有数值均可在 OSS 上配置 json文件 详情见 ossService.ts
* */
Object.defineProperty(exports, "__esModule", { value: true });
var default_1 = /** @class */ (function () {
    function default_1() {
    }
    /** 数值配置 start **/
    default_1.COPY = "@长沙零一互动";
    //游戏名字
    default_1.GAME_NAME = "图文世界";
    //跳转小游戏列表 格子 目前只支持微信
    default_1.MINI_GAME_JUMP_CELL_LIST = [
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生", iconId: "wsys", appId: "wx75542a90a4f3b540" },
    ];
    //跳转小游戏列表 滚动 目前只支持微信
    default_1.MINI_GAME_JUMP_SCROLL_LIST = [
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生1", iconId: "wsys", appId: "wx75542a90a4f3b540" },
    ];
    //跳转小游戏列表 侧拉栏 目前只支持微信
    default_1.MINI_GAME_JUMP_SIDE_LIST = [
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生1", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生2", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生3", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生4", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生5", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生6", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生7", iconId: "wsys", appId: "wx75542a90a4f3b540" },
        { name: "-老乡你要啥", iconId: "lxnys", appId: "wxc7d2241fc9e870aa" },
        { name: "-我是医生8", iconId: "wsys", appId: "wx75542a90a4f3b540" },
    ];
    //分享录屏描述
    default_1.GAME_VIDEO_SHARE_DESC = "图文世界";
    //分享录屏标题
    default_1.GAME_VIDEO_SHARE_TITLE = "图文世界";
    //版本公告
    default_1.VERSION_NOTICE = "";
    //默认体力/最大体力
    default_1.MAX_POWER = 10;
    //初始化力
    default_1.NORMAL_POWER = 10;
    //初始金币
    default_1.NORMAL_COINS = 0;
    //观看视频获得体力
    default_1.ADD_ONCE_POWER = 10;
    //观看视频获得金币
    default_1.ADD_ONCE_COINS = 1;
    //体力恢复周期时间 秒
    default_1.REST_POWER_TIME = 1800;
    //体力恢复周期 恢复量
    default_1.REST_POWER_VALUE = 1;
    //第一次进入游戏弹出无限体力概率
    default_1.FIRST_PLAY_INFINITY_PROBABILITY = 0;
    //无限体力看视频次数
    default_1.INFINTY_VIDEO_TIME = 3;
    //  无限体力的持续时间
    default_1.INFINITY_POWER_VIDEO_HAND_TIME = 30;
    //点击添加体力弹出无限体力概率
    default_1.CLICK_POWER_INFINITY_PROBABILITY = 0;
    //启用日志服务
    default_1.LOG_SERVICE_OPEN = false;
    //屏幕日志开关
    default_1.SCREEN_LOG_SWITCH = false;
    //打印日志等级 [0-5 对应  debug,log,info,warn,error,empty]
    default_1.CONSOLE_LOG_LEVEL = 0;
    //废弃功能****************
    //新手保护时间
    default_1.FIRST_VIDEO_TIME = 0;
    //废弃功能***************
    //地区屏蔽 "北京","上海","深圳","广州","重庆","天津","杭州","南京","成都","长沙"
    default_1.IP_BLOCK_CITY = [];
    //抖音预埋
    default_1.DOUYIN_YUMAI = 0;
    /**
     * 游戏相关分隔
     */
    default_1.MODE_POWER = {
        0: 1,
        1: 1,
        3: 1,
        4: 1,
        5: 1,
        6: 1,
        7: 1,
        8: 1,
    };
    //TODO 新模式请看这里
    /** 各模式广告观看次数 */
    default_1.MODE_VIDEO_COUNT = {
        0: 1,
        1: 1,
        3: 1,
        4: 1,
        5: 1,
        6: 1,
        7: 1,
        8: 1,
    };
    //TODO 新模式请看这里
    default_1.MENU_SHOW_MODE = [];
    default_1.VIDIOCONTR = 1; //视频开关控制
    return default_1;
}());
exports.default = default_1;

cc._RF.pop();