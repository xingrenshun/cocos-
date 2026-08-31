
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/douyin.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZG91eWluLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSw0QkFBNEI7QUFDNUIsSUFBTSxHQUFHLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQztBQUNuQixJQUFNLEdBQUcsR0FBUSxNQUFNLENBQUMsSUFBSSxDQUFDLElBQUksTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksQ0FBQztBQUV0RCxJQUFNLFFBQVEsR0FBRztJQUNmLGNBQWMsRUFBRSxvQkFBb0I7SUFDcEMsZUFBZSxFQUFFLG9CQUFvQjtJQUNyQyxRQUFRLEVBQUUsb0JBQW9CO0NBQy9CLENBQUM7QUFFRiw0QkFBNEI7QUFDNUIsSUFBTSxPQUFPLEdBQUcsRUFBRSxDQUFBO0FBRWxCLElBQU0sV0FBVyxHQUFHO0lBQ2xCLEtBQUssRUFBRSxzRkFBZ0I7SUFDdkIsUUFBUSxFQUFFLEVBQUU7Q0FDYixDQUFBO0FBRUQsSUFBSSxlQUFlLEdBQUcsSUFBSSxDQUFDO0FBQzNCLElBQUksT0FBTyxHQUFHLEtBQUssQ0FBQztBQUVwQixJQUFNLE9BQU8sR0FBRyxHQUFHLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxDQUFDO0FBQ2hFLElBQU0sT0FBTyxHQUFHLEdBQUcsQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUFDLENBQUM7QUFDaEUsSUFBTSxVQUFVLEdBQUcsR0FBRyxDQUFDLFlBQVksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsQ0FBQztBQUN0RSxJQUFNLEtBQUssR0FBRyxHQUFHLENBQUMsWUFBWSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxDQUFDO0FBRTVELGdCQUFnQjtBQUNoQixTQUFTLE1BQU07SUFDYixJQUFJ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SUFDSCxRQUFRLEVBQUUsSUFBSSxjQUFjLEVBQUU7SUFDOUI7Ozs7T0FJRztJQUNILE9BQU8sU0FBQTtJQUNQOzs7O09BSUc7SUFDSCxPQUFPLFNBQUE7SUFDUDs7O09BR0c7SUFDSCxVQUFVLFlBQUE7SUFDVjs7T0FFRztJQUNILEtBQUssT0FBQTtJQUNMOztPQUVHO0lBQ0gsVUFBVSxZQUFBO0lBQ1Y7O09BRUc7SUFDSCxXQUFXLGFBQUE7SUFDWDs7O09BR0c7SUFDSCxXQUFXLGFBQUE7SUFDWDs7T0FFRztJQUNILFNBQVMsV0FBQTtJQUNUOztPQUVHO0lBQ0gsZUFBZSxpQkFBQTtJQUNmOztPQUVHO0lBQ0gsV0FBVyxhQUFBO0lBQ1g7O09BRUc7SUFDSCxnQkFBZ0Isa0JBQUE7SUFDaEI7O09BRUc7SUFDSCxpQkFBaUIsbUJBQUE7SUFDakI7O09BRUc7SUFDSCxnQkFBZ0Isa0JBQUE7SUFDaEI7O09BRUc7SUFDSCxRQUFRLFVBQUE7SUFDUjs7T0FFRztJQUNILEtBQUssT0FBQTtJQUNMOztPQUVHO0lBQ0gsS0FBSyxPQUFBO0NBQ04sQ0FBQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIGltcG9ydCB7IHN5cyB9IGZyb20gJ2NjJztcbmNvbnN0IHN5cyA9IGNjLnN5cztcbmNvbnN0IGVudjogYW55ID0gd2luZG93W1widHRcIl0gfHwgd2luZG93Wyd3eCddIHx8IG51bGw7XG5cbmNvbnN0IGFkVW5pdElkID0ge1xuICBpbnRlcnN0aXRpYWxBZDogJzFsNm1vYTY5NW1hNzNqazBqcicsIC8vIOaPkuWxj+W5v+WRiklEXG4gIHJld2FyZGVkVmlkZW9BZDogJ3AycXFqMTNqNTlsamRramgxaicsIC8vIOa/gOWKseinhumikeW5v+WRiklEXG4gIGJhbm5lckFkOiAnaWZvam1wcWhpbWY1OW5wYmkzJywgLy8gYmFubmVy5bm/5ZGKSURcbn07XG5cbi8vIOiuoumYhea2iOaBr+aooeadv0lEIOacgOWkmuaUr+aMgeS8oOWFpeS4ieS4qiB0bXBsSWTjgIJcbmNvbnN0IHRtcGxJZHMgPSBbXVxuXG5jb25zdCBzaGFyZU9wdGlvbiA9IHtcbiAgdGl0bGU6IGDkuIDotbfmnaXnjqnjgJDpmY3prZTlpKfluIjjgJHlkKfvvIHvvIHvvIFgLCAvLyDliIbkuqvmoIfpophcbiAgaW1hZ2VVcmw6ICcnLCAvLyDliIbkuqvlm77niYdcbn1cblxubGV0IG9wZW5EYXRhQ29udGV4dCA9IG51bGw7XG5sZXQgaXNMb2dpbiA9IGZhbHNlO1xuXG5jb25zdCBzZXRJdGVtID0gc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtLmJpbmQoc3lzLmxvY2FsU3RvcmFnZSk7XG5jb25zdCBnZXRJdGVtID0gc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtLmJpbmQoc3lzLmxvY2FsU3RvcmFnZSk7XG5jb25zdCByZW1vdmVJdGVtID0gc3lzLmxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtLmJpbmQoc3lzLmxvY2FsU3RvcmFnZSk7XG5jb25zdCBjbGVhciA9IHN5cy5sb2NhbFN0b3JhZ2UuY2xlYXIuYmluZChzeXMubG9jYWxTdG9yYWdlKTtcblxuLy8g5Yid5aeL5YyW5oqW6Z+z55u45YWz5o6l5Y+jIOiHquiwg+eUqFxuZnVuY3Rpb24gb25Mb2FkKCkge1xuICBpZiAoIWVudikgcmV0dXJuXG4gIG9wZW5EYXRhQ29udGV4dCA9IGVudi5nZXRPcGVuRGF0YUNvbnRleHQoKTtcbiAgZW52Lm9uU2hhcmVBcHBNZXNzYWdlKCgpID0+ICh7XG4gICAgLi4uc2hhcmVPcHRpb24sXG4gIH0pKVxufVxub25Mb2FkKCk7XG5cbmNsYXNzIGNyZWF0ZUludGVyc3RpdGlhbEFkIHtcbiAgQWQ6IGFueSA9IG51bGw7XG4gIGludGVyQ2xvc2U6ICgpID0+IHZvaWQgPSAoKSA9PiB7IH07XG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIGlmICghZW52KSByZXR1cm5cbiAgICBzZXRJdGVtKCdvbmVMb2dpbkFkVGltZScsIERhdGUubm93KCkudG9TdHJpbmcoKSlcbiAgICB0aGlzLkFkID0gZW52LmNyZWF0ZUludGVyc3RpdGlhbEFkKHtcbiAgICAgIGFkVW5pdElkOiBhZFVuaXRJZC5pbnRlcnN0aXRpYWxBZCxcbiAgICB9KTtcbiAgICB0aGlzLkFkLm9uQ2xvc2UoKCkgPT4gdGhpcy5pbnRlckNsb3NlPy4oKSk7XG4gICAgdGhpcy5BZC5vbkVycm9yKChlcnIpID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKFwi5o+S5bGP5bm/5ZGK5Yqg6L295aSx6LSlXCIsIGVycik7XG4gICAgfSk7XG4gIH1cbiAgc2V0SW50ZXJDbG9zZShjYWxsYmFjazogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuaW50ZXJDbG9zZSA9IGNhbGxiYWNrO1xuICB9XG4gIHNob3coY2FsbGJhY2s/OiAoKSA9PiB2b2lkKSB7XG4gICAgaWYgKCF0aGlzLkFkKSByZXR1cm5cbiAgICBjb25zdCBsYXN0QWRUaW1lID0gZ2V0SXRlbSgnbGFzdEFkVGltZScpXG4gICAgY29uc3Qgb25lTG9naW5BZFRpbWUgPSBnZXRJdGVtKCdvbmVMb2dpbkFkVGltZScpXG4gICAgY29uc3Qgbm93ID0gRGF0ZS5ub3coKVxuICAgIGlmIChub3cgLSBvbmVMb2dpbkFkVGltZSA8PSAzMTAwMCkgcmV0dXJuIHRoaXMuaW50ZXJDbG9zZT8uKClcbiAgICBpZiAobm93IC0gbGFzdEFkVGltZSA8PSA2MTAwMCkgcmV0dXJuIHRoaXMuaW50ZXJDbG9zZT8uKClcbiAgICB0aGlzLkFkLmxvYWQoKS50aGVuKCgpID0+IHRoaXMuQWQuc2hvdygpLnRoZW4oKCkgPT4ge1xuICAgICAgc2V0SXRlbSgnbGFzdEFkVGltZScsIERhdGUubm93KCkudG9TdHJpbmcoKSlcbiAgICAgIGNhbGxiYWNrICYmIGNhbGxiYWNrKCk7XG4gICAgfSkpXG4gIH1cbiAgZGVzdHJveSgpIHtcbiAgICBpZiAoIXRoaXMuQWQpIHJldHVyblxuICAgIHRoaXMuQWQuZGVzdHJveSgpO1xuICAgIHRoaXMuQWQgPSBudWxsO1xuICB9XG59XG5cbmNsYXNzIGNyZWF0ZUJhbm5lckFkIHtcbiAgQWQ6IGFueSA9IG51bGw7XG4gIGNvbnN0cnVjdG9yKGxlZnQ/OiBudW1iZXIsIHRvcD86IG51bWJlciwgd2lkdGg/OiBudW1iZXIpIHtcbiAgICBpZiAoIWVudikgcmV0dXJuXG4gICAgdGhpcy5BZCA9IGVudi5jcmVhdGVCYW5uZXJBZCh7XG4gICAgICBhZFVuaXRJZDogYWRVbml0SWQuYmFubmVyQWQsXG4gICAgICBzdHlsZToge1xuICAgICAgICB0b3A6IHRvcCB8fCB3aW5kb3cuaW5uZXJIZWlnaHQgKyAxMDAsXG4gICAgICAgIGxlZnQ6IGxlZnQgfHwgMCxcbiAgICAgICAgd2lkdGg6IHdpZHRoIHx8IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgfSxcbiAgICAgIGFkSW50ZXJ2YWxzOiAzMCxcbiAgICB9KTtcbiAgICB0aGlzLkFkLm9uRXJyb3IoKGVycikgPT4ge1xuICAgICAgY29uc29sZS5sb2coXCJiYW5uZXLlub/lkYrliqDovb3lpLHotKVcIiwgZXJyKTtcbiAgICB9KTtcbiAgfVxuICBzaG93KCkge1xuICAgIHRoaXMuaGlkZSgpXG4gICAgdGhpcy5BZCAmJiB0aGlzLkFkLnNob3coKVxuICB9XG4gIGhpZGUoKSB7XG4gICAgdGhpcy5BZCAmJiB0aGlzLkFkLmhpZGUoKTtcbiAgfVxuICBkZXN0cm95KCkge1xuICAgIHRoaXMuQWQgJiYgdGhpcy5BZC5kZXN0cm95KCk7XG4gIH1cbn1cblxuY2xhc3MgY3JlYXRlUmV3YXJkZWRWaWRlb0FkIHtcbiAgQWQ6IGFueSA9IG51bGw7XG4gIG51bTogbnVtYmVyID0gMDtcbiAgY2FsbGJhY2s6IChpc0VuZGVkOiBib29sZWFuKSA9PiB2b2lkID0gbnVsbDtcbiAgY29uc3RydWN0b3IoKSB7XG4gICAgaWYgKCFlbnYpIHJldHVyblxuICAgIHRoaXMuQWQgPSBlbnYuY3JlYXRlUmV3YXJkZWRWaWRlb0FkKHtcbiAgICAgIGFkVW5pdElkOiBhZFVuaXRJZC5yZXdhcmRlZFZpZGVvQWQsXG4gICAgfSk7XG4gICAgdGhpcy5BZC5vbkNsb3NlKCh7IGlzRW5kZWQsIGNvdW50IH0pID0+IHtcbiAgICAgIGNvbnNvbGUubG9nKGDmv4DlirHop4bpopHlub/lkYrlhbPpl60sIGlzRW5kZWTvvIjmmK/lkKbnnIvlrozvvIk6ICR7aXNFbmRlZH0sIGNvdW50OiAke2NvdW50fWApO1xuICAgICAgdGhpcy5jYWxsYmFjayAmJiB0aGlzLmNhbGxiYWNrKGlzRW5kZWQpO1xuICAgIH0pO1xuICB9XG4gIHNob3coY2FsbGJhY2s6IChpc0VuZGVkOiBib29sZWFuKSA9PiB2b2lkKSB7XG4gICAgdGhpcy5jYWxsYmFjayA9IGNhbGxiYWNrO1xuICAgIGZ1bmN0aW9uIGVyckZ1bigpIHtcbiAgICAgICFlbnYgJiYgY2FsbGJhY2sodHJ1ZSk7XG4gICAgICBjb25zb2xlLmxvZyhcIua/gOWKseinhumikeW5v+WRiuaSreaUvuWksei0pVwiKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuQWQpIHtcbiAgICAgIHNldEl0ZW0oJ2xhc3RBZFRpbWUnLCBEYXRlLm5vdygpLnRvU3RyaW5nKCkpXG4gICAgICBpZiAodGhpcy5udW0gPT0gMCkge1xuICAgICAgICB0aGlzLkFkLnNob3coKS5jYXRjaCgoKSA9PiBlcnJGdW4oKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLkFkLmxvYWQoKS50aGVuKCgpID0+IHRoaXMuQWQuc2hvdygpLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICB0aGlzLkFkLmxvYWQoKS50aGVuKCgpID0+IHRoaXMuQWQuc2hvdygpLmNhdGNoKCgpID0+IGVyckZ1bigpKSkuY2F0Y2goKCkgPT4gZXJyRnVuKCkpO1xuICAgICAgICB9KSkuY2F0Y2goKCkgPT4gZXJyRnVuKCkpO1xuICAgICAgfVxuICAgICAgdGhpcy5udW0rKztcbiAgICB9IGVsc2Uge1xuICAgICAgZXJyRnVuKClcbiAgICB9XG4gIH1cbiAgZGVzdHJveSgpIHtcbiAgICBpZiAodGhpcy5BZCkge1xuICAgICAgdGhpcy5BZC5kZXN0cm95KCk7XG4gICAgICB0aGlzLkFkID0gbnVsbDtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gc2V0QmFua0RhdGEodmFsdWU6IGFueSkge1xuICBmdW5jdGlvbiBzZXRJbVJhbmtEYXRhKCkge1xuICAgIGVudi5zZXRJbVJhbmtEYXRhKHtcbiAgICAgIGRhdGFUeXBlOiAwLCAgLy8g5pWw5o2u57G75Z6L77yMMOihqOekuuaZrumAmuaOkuihjFxuICAgICAgdmFsdWU6IHZhbHVlLnRvU3RyaW5nKCksICAvLyDliIbmlbBcbiAgICAgIHByaW9yaXR5OiAwLCAgLy8g5LyY5YWI57qnXG4gICAgICBzdWNjZXNzOiAocmVzOiBhbnkpID0+IGNvbnNvbGUubG9nKGDmjpLooYzmppzorr7nva7miJDlip86ICR7SlNPTi5zdHJpbmdpZnkocmVzKX1gKSxcbiAgICAgIGZhaWw6IChyZXM6IGFueSkgPT4gY29uc29sZS5sb2coYOaOkuihjOamnOiuvue9ruWksei0pTogJHtyZXMuZXJyTXNnfWApLFxuICAgIH0pO1xuICB9XG4gIGNoZWNrTG9naW4oKCkgPT4gc2V0SW1SYW5rRGF0YSgpKTtcbn1cblxuZnVuY3Rpb24gY2hlY2tMb2dpbihjYWxsYmFjaz86IChyZXM6IGFueSkgPT4gdm9pZCkge1xuICBpZiAoIWVudikgcmV0dXJuXG4gIGlmIChpc0xvZ2luKSByZXR1cm4gY2FsbGJhY2s/LihudWxsKVxuICBjb25zdCBmdW5jID0gKCkgPT4ge1xuICAgIGNhbGxiYWNrPy4obnVsbClcbiAgICBpc0xvZ2luID0gdHJ1ZTtcbiAgfVxuICBlbnYuY2hlY2tTZXNzaW9uKHtcbiAgICBzdWNjZXNzOiAoKSA9PiBmdW5jKCksXG4gICAgZmFpbDogKCkgPT4gZW52LmxvZ2luKHsgc3VjY2VzczogKCkgPT4gZnVuYygpLCBmYWlsOiAoZXJyKSA9PiBjb25zb2xlLmxvZyhcIueZu+W9leWksei0pVwiLCBlcnIpIH0pLFxuICB9KVxufVxuXG5cbmZ1bmN0aW9uIG9wZW5CYW5rKHsgcmFua1RpdGxlLCBzdWZmaXggfTogeyByYW5rVGl0bGU/OiBzdHJpbmcsIHN1ZmZpeD86IHN0cmluZyB9KSB7XG4gIGlmICghZW52KSByZXR1cm5cbiAgY2hlY2tMb2dpbigoKSA9PiB7XG4gICAgZW52LmdldEltUmFua0xpc3Qoe1xuICAgICAgcmFua1RpdGxlOiByYW5rVGl0bGUgfHwgXCLlh7votKXmgLvmppxcIixcbiAgICAgIHN1ZmZpeDogc3VmZml4IHx8IFwi5YiGXCIsXG4gICAgICBkYXRhVHlwZTogMCxcbiAgICAgIHJlbGF0aW9uVHlwZTogXCJkZWZhdWx0XCIsXG4gICAgICByYW5rVHlwZTogXCJtb250aFwiLFxuICAgICAgc3VjY2VzczogKHJlczogYW55KSA9PiBjb25zb2xlLmxvZyhg5o6S6KGM5qac6I635Y+W5oiQ5YqfOiAke0pTT04uc3RyaW5naWZ5KHJlcyl9YCksXG4gICAgICBmYWlsOiAocmVzOiBhbnkpID0+IGNvbnNvbGUubG9nKGDmjpLooYzmppzojrflj5blpLHotKU6ICR7cmVzLmVyck1zZ31gKSxcbiAgICB9KTtcbiAgfSlcbn1cblxuZnVuY3Rpb24gVG9hc3QobXNnOiBzdHJpbmcpIHtcbiAgaWYgKCFlbnYpIHJldHVyblxuICBlbnYuc2hvd1RvYXN0KHtcbiAgICB0aXRsZTogbXNnLFxuICAgIGljb246ICdub25lJyxcbiAgfSlcbn1cblxuZnVuY3Rpb24gTW9kZWwobXNnOiBzdHJpbmcpIHtcbiAgaWYgKCFlbnYpIHJldHVyblxuICBlbnYuc2hvd01vZGFsKHtcbiAgICB0aXRsZTogJ+a4qemmqOaPkOekuicsXG4gICAgY29udGVudDogbXNnLFxuICAgIHNob3dDYW5jZWw6IGZhbHNlLFxuICB9KVxufVxuXG5mdW5jdGlvbiBwb3N0TWVzc2FnZSh1bml0Pzogc3RyaW5nLCB2YWx1ZT86IHN0cmluZykge1xuICBjaGVja0xvZ2luKCgpID0+IHtcbiAgICBvcGVuRGF0YUNvbnRleHQgJiYgb3BlbkRhdGFDb250ZXh0LnBvc3RNZXNzYWdlKHtcbiAgICAgIHR5cGU6IHZhbHVlIHx8ICd2aWV3cG9ydCcsXG4gICAgICB1bml0OiB1bml0IHx8ICfliIYnLCAvLyDljZXkvY1cbiAgICB9KVxuICB9KTtcbn1cblxuZnVuY3Rpb24gb3BlblNjZW5lKCkge1xuICBpZiAoIWVudikgcmV0dXJuXG4gIGVudi5uYXZpZ2F0ZVRvU2NlbmUoe1xuICAgIHNjZW5lOiAnc2lkZWJhcidcbiAgfSlcbn1cblxuZnVuY3Rpb24gc2hhcmVBcHBNZXNzYWdlKGNhbGxiYWNrPzogKGlzRW5kZWQ6IGJvb2xlYW4pID0+IHZvaWQsIG9wdGlvbj86IGFueSkge1xuICBpZiAoIWVudikgcmV0dXJuXG4gIGVudi5zaGFyZUFwcE1lc3NhZ2Uoe1xuICAgIC4uLihvcHRpb24gfHwgc2hhcmVPcHRpb24pLFxuICAgIHN1Y2Nlc3M6IChyZXM6IGFueSkgPT4ge1xuICAgICAgY29uc29sZS5sb2coYOWIhuS6q+aIkOWKnzogJHtKU09OLnN0cmluZ2lmeShyZXMpfWApO1xuICAgICAgY2FsbGJhY2s/Lih0cnVlKTtcbiAgICB9LFxuICAgIGZhaWw6IChyZXM6IGFueSkgPT4ge1xuICAgICAgY29uc29sZS5sb2coYOWIhuS6q+Wksei0pTogJHtyZXMuZXJyTXNnfWApO1xuICAgICAgY2FsbGJhY2s/LihmYWxzZSk7XG4gICAgfSxcbiAgfSlcbn1cblxuZnVuY3Rpb24gYWRkU2hvcnRjdXQoKSB7XG4gIGlmICghZW52KSByZXR1cm5cbiAgZW52LmNoZWNrU2hvcnRjdXQoe1xuICAgIHN1Y2Nlc3M6IChyZXM6IGFueSkgPT4gKCFyZXMuc3RhdHVzLmV4aXN0IHx8IHJlcy5zdGF0dXMubmVlZFVwZGF0ZSkgJiYgZW52LmFkZFNob3J0Y3V0KClcbiAgfSlcbn1cblxuXG5mdW5jdGlvbiBzdWJzY3JpYmVNZXNzYWdlKHRtcGxJZHM6IHN0cmluZ1tdKSB7XG4gIGlmICghZW52KSByZXR1cm5cbiAgZW52LnJlcXVlc3RTdWJzY3JpYmVNZXNzYWdlKHtcbiAgICB0bXBsSWRzXG4gIH0pXG59XG5cbmZ1bmN0aW9uIHNob3dGYXZvcml0ZUd1aWRlKHR5cGU/OiAnYmFyJyB8ICd0aXAnIHwgJ2N1c3RvbWl6ZScsIHBvc2l0aW9uPzogJ2JvZW52b20nIHwgJ292ZXJ0YWInKSB7XG4gIGlmICghZW52KSByZXR1cm5cbiAgZW52LnNob3dGYXZvcml0ZUd1aWRlKHtcbiAgICBjb250ZW50OiAn5pS26JeP5ri45oiP77yM5pu05pa55L6/5b+r5o23JyxcbiAgICBwb3NpdGlvbjogcG9zaXRpb24gfHwgJ2JvZW52b20nLFxuICAgIHR5cGU6IHR5cGUgfHwgJ3RpcCdcbiAgfSlcbn1cblxuZnVuY3Rpb24gc2hvd1JldmlzaXRHdWlkZSgpIHtcbiAgaWYgKCFlbnYpIHJldHVyblxuICBlbnYuc2hvd1JldmlzaXRHdWlkZSgpXG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgLyoqXG4gICAqIOa/gOWKseinhumikeW5v+WRiuWvueixoVxuICAgKi9cbiAgcmV3YXJkVmlkZW9BZDogbmV3IGNyZWF0ZVJld2FyZGVkVmlkZW9BZCgpLFxuICAvKipcbiAgICog5o+S5bGP5bm/5ZGK5a+56LGhXG4gICAqL1xuICBpbnRlcnN0aXRpYWxBZDogbmV3IGNyZWF0ZUludGVyc3RpdGlhbEFkKCksXG4gIC8qKlxuICAgKiBiYW5uZXLlub/lkYrlr7nosaFcbiAgICovXG4gIGJhbm5lckFkOiBuZXcgY3JlYXRlQmFubmVyQWQoKSxcbiAgLyoqXG4gICAqIOacrOWcsOWtmOWCqOiuvue9ruaVsOaNrlxuICAgKiBAcGFyYW0ga2V5IOmUruWQjVxuICAgKiBAcGFyYW0gdmFsdWUg5a+55bqU6ZSu5ZCN55qE5YC8XG4gICAqL1xuICBzZXRJdGVtLFxuICAvKipcbiAgICog5LuO5pys5Zyw5a2Y5YKo6I635Y+W5pWw5o2uXG4gICAqIEBwYXJhbSBrZXkg6ZSu5ZCNXG4gICAqIEByZXR1cm5zIOWvueW6lOmUruWQjeeahOWAvFxuICAgKi9cbiAgZ2V0SXRlbSxcbiAgLyoqXG4gICAqIOS7juacrOWcsOWtmOWCqOWIoOmZpOaVsOaNrlxuICAgKiBAcGFyYW0ga2V5IOmUruWQjVxuICAgKi9cbiAgcmVtb3ZlSXRlbSxcbiAgLyoqXG4gICAqIOa4heepuuacrOWcsOWtmOWCqFxuICAgKi9cbiAgY2xlYXIsXG4gIC8qKlxuICAgKiDmo4Dmn6XnmbvlvZXnirbmgIFcbiAgICovXG4gIGNoZWNrTG9naW4sXG4gIC8qKlxuICAgKiDmjpLooYzmppzmlbDmja7orr7nva7vvIzorr7nva7ljZXkuKrmlbDmja7vvIjkuK3mlofvvInov5vooYzmjpLooYxcbiAgICovXG4gIHNldEJhbmtEYXRhLFxuICAvKipcbiAgICog5Y+R6YCB5raI5oGv5Yiw5a2Q5Z+fXG4gICAqIEBwYXJhbSB2YWx1ZSDmtojmga/nsbvlnovvvIzpu5jorqTmmK8ndmlld3BvcnQn5o6S6KGM5qacXG4gICAqL1xuICBwb3N0TWVzc2FnZSxcbiAgLyoqXG4gICAqIOaJk+W8gOS+p+i+ueagj1xuICAgKi9cbiAgb3BlblNjZW5lLFxuICAvKipcbiAgICog5YiG5Lqr5bqU55So5raI5oGvXG4gICAqL1xuICBzaGFyZUFwcE1lc3NhZ2UsXG4gIC8qKlxuICAgKiDmt7vliqDliLDmiYvmnLrmoYzpnaLlv6vmjbfmlrnlvI9cbiAgICovXG4gIGFkZFNob3J0Y3V0LFxuICAvKipcbiAgICog5oqW6Z+z6K6i6ZiF5raI5oGvIOacquWujOWWhFxuICAgKi9cbiAgc3Vic2NyaWJlTWVzc2FnZSxcbiAgLyoqXG4gICAqIOaKlumfs+aUtuiXj+W8leWvvFxuICAgKi9cbiAgc2hvd0Zhdm9yaXRlR3VpZGUsXG4gIC8qKlxuICAgKiDosIPotbflvJXlr7znlKjmiLflpI3orr/nmoTmj5DnpLrlvLnnqpfvvIznm67liY3ku4Xmipbpn7Plrr/kuLvmlK/mjIHjgILkuLrkuobmm7Tlpb3nmoTnjqnlrrbkvZPpqozvvIzlu7rorq7lnKjmjInpkq7nmoTngrnlh7vlm57osIPkuK3kvb/nlKjjgIJcbiAgICovXG4gIHNob3dSZXZpc2l0R3VpZGUsXG4gIC8qKlxuICAgKiDmiZPlvIDmjpLooYzmppxcbiAgICovXG4gIG9wZW5CYW5rLFxuICAvKipcbiAgICog5o+Q56S65L+h5oGvXG4gICAqL1xuICBUb2FzdCxcbiAgLyoqXG4gICAqIOW8ueeql+aPkOekulxuICAgKi9cbiAgTW9kZWxcbn07Il19