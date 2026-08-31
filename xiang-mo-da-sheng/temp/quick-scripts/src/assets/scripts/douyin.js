"use strict";
cc._RF.push(module, 'd2c05boKipH34AgYbTji1V6', 'douyin');
// scripts/douyin.ts

"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
// import { sys } from 'cc';
var sys = cc.sys;
var env = window["tt"] || window['wx'] || null;
var adUnitId = {
    interstitialAd: '1l6moa695ma73jk0jr',
    rewardedVideoAd: 'p2qqj13j59ljdkjh1j',
    bannerAd: 'ifojmpqhimf59npbi3',
};
// 订阅消息模板ID 最多支持传入三个 tmplId。
var tmplIds = [];
var shareOption = {
    title: "\u4E00\u8D77\u6765\u73A9\u3010\u964D\u9B54\u5927\u5E08\u3011\u5427\uFF01\uFF01\uFF01",
    imageUrl: '',
};
var openDataContext = null;
var isLogin = false;
var setItem = sys.localStorage.setItem.bind(sys.localStorage);
var getItem = sys.localStorage.getItem.bind(sys.localStorage);
var removeItem = sys.localStorage.removeItem.bind(sys.localStorage);
var clear = sys.localStorage.clear.bind(sys.localStorage);
// 初始化抖音相关接口 自调用
function onLoad() {
    if (!env)
        return;
    openDataContext = env.getOpenDataContext();
    env.onShareAppMessage(function () { return (__assign({}, shareOption)); });
}
onLoad();
var createInterstitialAd = /** @class */ (function () {
    function createInterstitialAd() {
        var _this = this;
        this.Ad = null;
        this.interClose = function () { };
        if (!env)
            return;
        setItem('oneLoginAdTime', Date.now().toString());
        this.Ad = env.createInterstitialAd({
            adUnitId: adUnitId.interstitialAd,
        });
        this.Ad.onClose(function () { var _a; return (_a = _this.interClose) === null || _a === void 0 ? void 0 : _a.call(_this); });
        this.Ad.onError(function (err) {
            console.log("插屏广告加载失败", err);
        });
    }
    createInterstitialAd.prototype.setInterClose = function (callback) {
        this.interClose = callback;
    };
    createInterstitialAd.prototype.show = function (callback) {
        var _this = this;
        var _a, _b;
        if (!this.Ad)
            return;
        var lastAdTime = getItem('lastAdTime');
        var oneLoginAdTime = getItem('oneLoginAdTime');
        var now = Date.now();
        if (now - oneLoginAdTime <= 31000)
            return (_a = this.interClose) === null || _a === void 0 ? void 0 : _a.call(this);
        if (now - lastAdTime <= 61000)
            return (_b = this.interClose) === null || _b === void 0 ? void 0 : _b.call(this);
        this.Ad.load().then(function () { return _this.Ad.show().then(function () {
            setItem('lastAdTime', Date.now().toString());
            callback && callback();
        }); });
    };
    createInterstitialAd.prototype.destroy = function () {
        if (!this.Ad)
            return;
        this.Ad.destroy();
        this.Ad = null;
    };
    return createInterstitialAd;
}());
var createBannerAd = /** @class */ (function () {
    function createBannerAd(left, top, width) {
        this.Ad = null;
        if (!env)
            return;
        this.Ad = env.createBannerAd({
            adUnitId: adUnitId.bannerAd,
            style: {
                top: top || window.innerHeight + 100,
                left: left || 0,
                width: width || window.innerWidth,
            },
            adIntervals: 30,
        });
        this.Ad.onError(function (err) {
            console.log("banner广告加载失败", err);
        });
    }
    createBannerAd.prototype.show = function () {
        this.hide();
        this.Ad && this.Ad.show();
    };
    createBannerAd.prototype.hide = function () {
        this.Ad && this.Ad.hide();
    };
    createBannerAd.prototype.destroy = function () {
        this.Ad && this.Ad.destroy();
    };
    return createBannerAd;
}());
var createRewardedVideoAd = /** @class */ (function () {
    function createRewardedVideoAd() {
        var _this = this;
        this.Ad = null;
        this.num = 0;
        this.callback = null;
        if (!env)
            return;
        this.Ad = env.createRewardedVideoAd({
            adUnitId: adUnitId.rewardedVideoAd,
        });
        this.Ad.onClose(function (_a) {
            var isEnded = _a.isEnded, count = _a.count;
            console.log("\u6FC0\u52B1\u89C6\u9891\u5E7F\u544A\u5173\u95ED, isEnded\uFF08\u662F\u5426\u770B\u5B8C\uFF09: " + isEnded + ", count: " + count);
            _this.callback && _this.callback(isEnded);
        });
    }
    createRewardedVideoAd.prototype.show = function (callback) {
        var _this = this;
        this.callback = callback;
        function errFun() {
            !env && callback(true);
            console.log("激励视频广告播放失败");
        }
        if (this.Ad) {
            setItem('lastAdTime', Date.now().toString());
            if (this.num == 0) {
                this.Ad.show().catch(function () { return errFun(); });
            }
            else {
                this.Ad.load().then(function () { return _this.Ad.show().catch(function () {
                    _this.Ad.load().then(function () { return _this.Ad.show().catch(function () { return errFun(); }); }).catch(function () { return errFun(); });
                }); }).catch(function () { return errFun(); });
            }
            this.num++;
        }
        else {
            errFun();
        }
    };
    createRewardedVideoAd.prototype.destroy = function () {
        if (this.Ad) {
            this.Ad.destroy();
            this.Ad = null;
        }
    };
    return createRewardedVideoAd;
}());
function setBankData(value) {
    function setImRankData() {
        env.setImRankData({
            dataType: 0,
            value: value.toString(),
            priority: 0,
            success: function (res) { return console.log("\u6392\u884C\u699C\u8BBE\u7F6E\u6210\u529F: " + JSON.stringify(res)); },
            fail: function (res) { return console.log("\u6392\u884C\u699C\u8BBE\u7F6E\u5931\u8D25: " + res.errMsg); },
        });
    }
    checkLogin(function () { return setImRankData(); });
}
function checkLogin(callback) {
    if (!env)
        return;
    if (isLogin)
        return callback === null || callback === void 0 ? void 0 : callback(null);
    var func = function () {
        callback === null || callback === void 0 ? void 0 : callback(null);
        isLogin = true;
    };
    env.checkSession({
        success: function () { return func(); },
        fail: function () { return env.login({ success: function () { return func(); }, fail: function (err) { return console.log("登录失败", err); } }); },
    });
}
function openBank(_a) {
    var rankTitle = _a.rankTitle, suffix = _a.suffix;
    if (!env)
        return;
    checkLogin(function () {
        env.getImRankList({
            rankTitle: rankTitle || "击败总榜",
            suffix: suffix || "分",
            dataType: 0,
            relationType: "default",
            rankType: "month",
            success: function (res) { return console.log("\u6392\u884C\u699C\u83B7\u53D6\u6210\u529F: " + JSON.stringify(res)); },
            fail: function (res) { return console.log("\u6392\u884C\u699C\u83B7\u53D6\u5931\u8D25: " + res.errMsg); },
        });
    });
}
function Toast(msg) {
    if (!env)
        return;
    env.showToast({
        title: msg,
        icon: 'none',
    });
}
function Model(msg) {
    if (!env)
        return;
    env.showModal({
        title: '温馨提示',
        content: msg,
        showCancel: false,
    });
}
function postMessage(unit, value) {
    checkLogin(function () {
        openDataContext && openDataContext.postMessage({
            type: value || 'viewport',
            unit: unit || '分',
        });
    });
}
function openScene() {
    if (!env)
        return;
    env.navigateToScene({
        scene: 'sidebar'
    });
}
function shareAppMessage(callback, option) {
    if (!env)
        return;
    env.shareAppMessage(__assign(__assign({}, (option || shareOption)), { success: function (res) {
            console.log("\u5206\u4EAB\u6210\u529F: " + JSON.stringify(res));
            callback === null || callback === void 0 ? void 0 : callback(true);
        }, fail: function (res) {
            console.log("\u5206\u4EAB\u5931\u8D25: " + res.errMsg);
            callback === null || callback === void 0 ? void 0 : callback(false);
        } }));
}
function addShortcut() {
    if (!env)
        return;
    env.checkShortcut({
        success: function (res) { return (!res.status.exist || res.status.needUpdate) && env.addShortcut(); }
    });
}
function subscribeMessage(tmplIds) {
    if (!env)
        return;
    env.requestSubscribeMessage({
        tmplIds: tmplIds
    });
}
function showFavoriteGuide(type, position) {
    if (!env)
        return;
    env.showFavoriteGuide({
        content: '收藏游戏，更方便快捷',
        position: position || 'boenvom',
        type: type || 'tip'
    });
}
function showRevisitGuide() {
    if (!env)
        return;
    env.showRevisitGuide();
}
exports.default = {
    /**
     * 激励视频广告对象
     */
    rewardVideoAd: new createRewardedVideoAd(),
    /**
     * 插屏广告对象
     */
    interstitialAd: new createInterstitialAd(),
    /**
     * banner广告对象
     */
    bannerAd: new createBannerAd(),
    /**
     * 本地存储设置数据
     * @param key 键名
     * @param value 对应键名的值
     */
    setItem: setItem,
    /**
     * 从本地存储获取数据
     * @param key 键名
     * @returns 对应键名的值
     */
    getItem: getItem,
    /**
     * 从本地存储删除数据
     * @param key 键名
     */
    removeItem: removeItem,
    /**
     * 清空本地存储
     */
    clear: clear,
    /**
     * 检查登录状态
     */
    checkLogin: checkLogin,
    /**
     * 排行榜数据设置，设置单个数据（中文）进行排行
     */
    setBankData: setBankData,
    /**
     * 发送消息到子域
     * @param value 消息类型，默认是'viewport'排行榜
     */
    postMessage: postMessage,
    /**
     * 打开侧边栏
     */
    openScene: openScene,
    /**
     * 分享应用消息
     */
    shareAppMessage: shareAppMessage,
    /**
     * 添加到手机桌面快捷方式
     */
    addShortcut: addShortcut,
    /**
     * 抖音订阅消息 未完善
     */
    subscribeMessage: subscribeMessage,
    /**
     * 抖音收藏引导
     */
    showFavoriteGuide: showFavoriteGuide,
    /**
     * 调起引导用户复访的提示弹窗，目前仅抖音宿主支持。为了更好的玩家体验，建议在按钮的点击回调中使用。
     */
    showRevisitGuide: showRevisitGuide,
    /**
     * 打开排行榜
     */
    openBank: openBank,
    /**
     * 提示信息
     */
    Toast: Toast,
    /**
     * 弹窗提示
     */
    Model: Model
};

cc._RF.pop();