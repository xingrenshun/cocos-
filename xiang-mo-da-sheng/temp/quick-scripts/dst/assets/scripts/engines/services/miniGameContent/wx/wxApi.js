
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/wx/wxApi.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '108d3NpbclLSZuXABlsHH9C', 'wxApi');
// scripts/engines/services/miniGameContent/wx/wxApi.ts

"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var miniApp_1 = require("../miniApp");
var umaConfig_1 = require("../../../../sdk/uma/src/umaConfig");
var wx = window['wx'];
var WxApi = /** @class */ (function (_super) {
    __extends(WxApi, _super);
    function WxApi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_appId = 'wx2edf2ac52464dcae';
        _this.m_secret = '1c7ea66258fe921c8f8a2dd229756e5c';
        _this.m_adUnitId = 'adunit-3f5c64c3e81acb30';
        //微信视频广告组件
        _this.m_rewardedVideoAd = null;
        return _this;
    }
    WxApi.prototype.drawHead = function (headUrl) {
        throw new Error("Method not implemented.");
    };
    WxApi.prototype.fullScreenVideo = function () {
        throw new Error("Method not implemented.");
    };
    WxApi.prototype.LocalInBlockCityList = function () {
        return false;
    };
    WxApi.prototype.vibrate = function (type) {
    };
    WxApi.prototype.getUserInfo = function (params) {
        wx.getUserInfo(params);
    };
    WxApi.prototype.showToast = function (params) {
        wx.showToast(params);
    };
    WxApi.prototype.showLoading = function (params) {
        wx.showLoading(params);
    };
    WxApi.prototype.hideLoading = function () {
        wx.hideLoading();
    };
    WxApi.prototype.preCreateUnits = function () {
        wx.showShareMenu({
        // withShareTicket: true,
        });
        this.createRewardedVideoAd({ adUnitId: this.m_adUnitId });
        //
        console.log('wx 初始化友盟参数', typeof uma);
        uma.init({
            appKey: umaConfig_1.UMA_SDK.APP_KEY,
            useOpenid: false,
            autoGetOpenid: true,
            debug: true,
            uploadUserInfo: true // 上传用户信息，上传后可以看到有用户头像和昵称的分享信息
        });
    };
    WxApi.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback) {
        var _this = this;
        if (this.m_rewardedVideoAd == null) {
            console.error('微信广告视频组件不存在');
            errorCallback(null);
            return;
        }
        this.m_rewardedVideoAd.load().then(function () {
            _this.m_rewardedVideoAd.show().then(function () {
                _this.m_rewardedVideoAd.onClose(function (res) {
                    if (res && res.isEnded) {
                        successCallback();
                    }
                    else {
                        errorCallback('视频未播放完');
                    }
                    completeCallback && completeCallback();
                });
            }).catch(function () {
                /**
                 // 用户触发广告后，显示激励视频广告
                 videoAd.show().catch(() => {
                    // 失败重试
                    videoAd.load()
                        .then(() => videoAd.show())
                        .catch(err => {
                            console.log('激励视频 广告显示失败')
                        })
                })
                 */
                errorCallback('视频显示错误');
                completeCallback && completeCallback();
            });
        }).catch(function () {
            errorCallback('视频加载错误');
            completeCallback && completeCallback();
        });
    };
    WxApi.prototype.login = function (params) {
        wx.login(params);
    };
    WxApi.prototype.authorize = function (params) {
        params.scope = params.scope || 'scope.userInfo';
        wx.authorize(params);
    };
    WxApi.prototype.validAppId = function () {
        if (wx.getAccountInfoSync().miniProgram.appId != this.m_appId) {
            console.error('非法盗用游戏资源将受到法律制裁');
            cc.game.end();
            throw '非法盗用游戏资源将受到法律制裁';
        }
    };
    WxApi.prototype.isHaveShareVideo = function () {
        return false;
    };
    WxApi.prototype.gameRecordStart = function (params, onStart) {
        if (!this.isHaveShareVideo())
            return;
        throw new Error("#112 微信录屏功能.");
    };
    WxApi.prototype.gameRecordStop = function () {
        if (!this.isHaveShareVideo())
            return false;
        return true;
    };
    WxApi.prototype.shareGameRecordVideo = function (successCb, failCb) {
        if (!this.isHaveShareVideo())
            return;
        throw new Error("#120 微信分享录屏功能.");
    };
    WxApi.prototype.isProduction = function () {
        return true;
    };
    WxApi.prototype.reportAnalytics = function (eventKey, data) {
        console.log('wx 发送埋点', eventKey, data);
        // wx.reportMonitor(eventKey, data);
        console.log('wx 上报友盟事件 trackEvent', eventKey, data);
        uma.trackEvent(eventKey, data);
    };
    WxApi.prototype.clearMemory = function () {
        wx.triggerGC();
    };
    WxApi.prototype.shareAppMessage = function (args) {
        var title = '';
        if (args) {
            title = args.title;
        }
        wx.shareAppMessage({
            title: title,
        });
    };
    WxApi.prototype.createRewardedVideoAd = function (param) {
        this.m_rewardedVideoAd = wx.createRewardedVideoAd(param);
    };
    WxApi.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
    };
    WxApi.prototype.StartRecordSound = function () {
    };
    WxApi.prototype.StopRecordSound = function (successCallback) {
    };
    WxApi.prototype.addShortcut = function () {
        return Promise.resolve(false);
    };
    WxApi.prototype.createMoreGameBtn = function () {
    };
    WxApi.prototype.drawUrlImage = function (url, overCb) {
        var image = wx.createImage();
        image.onload = function () {
            var texture = new cc.Texture2D();
            texture.initWithElement(image);
            texture.handleLoadedTexture();
            overCb(new cc.SpriteFrame(texture));
        };
        image.src = url;
    };
    WxApi.prototype.getShareVideoRank = function (sortType, successCb) {
    };
    WxApi.prototype.hideBanner = function () {
    };
    WxApi.prototype.operateGameLive = function () {
    };
    WxApi.prototype.reportAdClickNativeAd = function () {
    };
    WxApi.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
    };
    WxApi.prototype.showBannerAD = function (node, successCallback, errorCallback, onCloseCallBack, setBannerPosition) {
    };
    WxApi.prototype.showInterstitialAd = function (onAdClose, onFailed) {
    };
    WxApi.prototype.showNativeAd = function (successCallback, errorCallback, completeCallback) {
    };
    WxApi.prototype.showVideo = function (videoUrl) {
    };
    WxApi.prototype.subscribeMessage = function (successCallback, failCallback, completeCallback) {
    };
    WxApi.prototype.showModal = function (params) {
    };
    WxApi.prototype.commitRank = function (rankId, score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    WxApi.prototype.showRank = function (rankId) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    //
    WxApi.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        //
        wx.navigateToMiniProgram({
            appId: appId,
            success: function (res) {
                successCallback && successCallback();
            },
            fail: function (res) {
                failCallback && failCallback();
            }
        });
    };
    return WxApi;
}(miniApp_1.default));
exports.default = WxApi;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcd3hcXHd4QXBpLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHNDQVFvQjtBQUVwQiwrREFBMEQ7QUE2QjFELElBQU0sRUFBRSxHQUFRLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQztBQUM3QjtJQUFtQyx5QkFBTztJQUExQztRQUFBLHFFQTZPQztRQTlOYSxhQUFPLEdBQVcsb0JBQW9CLENBQUM7UUFDdkMsY0FBUSxHQUFXLGtDQUFrQyxDQUFDO1FBQ3RELGdCQUFVLEdBQVcseUJBQXlCLENBQUM7UUFFekQsVUFBVTtRQUNGLHVCQUFpQixHQUFzQixJQUFJLENBQUM7O0lBeU54RCxDQUFDO0lBNU9HLHdCQUFRLEdBQVIsVUFBUyxPQUFlO1FBQ3BCLE1BQU0sSUFBSSxLQUFLLENBQUMseUJBQXlCLENBQUMsQ0FBQztJQUMvQyxDQUFDO0lBQ0QsK0JBQWUsR0FBZjtRQUNJLE1BQU0sSUFBSSxLQUFLLENBQUMseUJBQXlCLENBQUMsQ0FBQztJQUMvQyxDQUFDO0lBQ0Qsb0NBQW9CLEdBQXBCO1FBQ0ksT0FBTyxLQUFLLENBQUM7SUFDakIsQ0FBQztJQUVELHVCQUFPLEdBQVAsVUFBUSxJQUFJO0lBRVosQ0FBQztJQVNELDJCQUFXLEdBQVgsVUFBWSxNQUF5QjtRQUNqQyxFQUFFLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQzNCLENBQUM7SUFFRCx5QkFBUyxHQUFULFVBQVUsTUFBbUI7UUFDekIsRUFBRSxDQUFDLFNBQVMsQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUN6QixDQUFDO0lBRUQsMkJBQVcsR0FBWCxVQUFZLE1BQWtCO1FBQzFCLEVBQUUsQ0FBQyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUM7SUFDM0IsQ0FBQztJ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QixHQUFsQixVQUFtQixTQUFxQixFQUFFLFFBQW9CO0lBQzlELENBQUM7SUFFRCw0QkFBWSxHQUFaLFVBQWEsZUFBd0MsRUFBRSxhQUFtQyxFQUFFLGdCQUE2QjtJQUN6SCxDQUFDO0lBRUQseUJBQVMsR0FBVCxVQUFVLFFBQWdCO0lBQzFCLENBQUM7SUFFRCxnQ0FBZ0IsR0FBaEIsVUFBaUIsZUFBNEIsRUFBRSxZQUF5QixFQUFFLGdCQUE2QjtJQUN2RyxDQUFDO0lBRUQseUJBQVMsR0FBVCxVQUFVLE1BQW1CO0lBQzdCLENBQUM7SUFFSywwQkFBVSxHQUFoQixVQUFpQixNQUF5QixFQUFFLEtBQWE7dUNBQUcsT0FBTzs7Z0JBQy9ELHNCQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMsS0FBSyxDQUFDLEVBQUM7OztLQUNqQztJQUVLLHdCQUFRLEdBQWQsVUFBZSxNQUF5Qjt1Q0FBRyxPQUFPOztnQkFDOUMsc0JBQU8sT0FBTyxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsRUFBQzs7O0tBQ2pDO0lBRUQsRUFBRTtJQUNGLGtDQUFrQixHQUFsQixVQUFtQixLQUFhLEVBQUUsZUFBNEIsRUFBRSxZQUF5QjtRQUNyRixFQUFFO1FBQ0YsRUFBRSxDQUFDLHFCQUFxQixDQUFDO1lBQ3JCLEtBQUssRUFBRSxLQUFLO1lBQ1osT0FBTyxFQUFFLFVBQUMsR0FBRztnQkFDVCxlQUFlLElBQUksZUFBZSxFQUFFLENBQUM7WUFDekMsQ0FBQztZQUNELElBQUksRUFBRSxVQUFDLEdBQUc7Z0JBQ04sWUFBWSxJQUFJLFlBQVksRUFBRSxDQUFDO1lBQ25DLENBQUM7U0FDSixDQUFDLENBQUM7SUFDUCxDQUFDO0lBQ0wsWUFBQztBQUFELENBN09BLEFBNk9DLENBN09rQyxpQkFBTyxHQTZPekMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbWluaUFwcCwge1xuICAgIGFuYWx5dGljc0Jhc2UsXG4gICAgYXV0aG9yaXplUGFyYW1zLFxuICAgIGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLFxuICAgIGdldFVzZXJJbmZvUGFyYW1zLFxuICAgIGxvYWRQYXJhbXMsXG4gICAgbG9naW5QYXJhbXMsIE1vZGFsUGFyYW1zLCBTSEFSRV9WSURFT19TT1JUX1RZUEUsIFNoYXJlVmlkZW9SYW5rRGV0YWlsLFxuICAgIHRvYXN0UGFyYW1zXG59IGZyb20gXCIuLi9taW5pQXBwXCI7XG5pbXBvcnQge2RhdGFGaWVsZH0gZnJvbSBcIi4uL2RhdGFGaWVsZFwiO1xuaW1wb3J0IHtVTUFfU0RLfSBmcm9tIFwiLi4vLi4vLi4vLi4vc2RrL3VtYS9zcmMvdW1hQ29uZmlnXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgV3hSZXdhcmRlZFZpZGVvQWRQYXJhbSB7XG4gICAgLy8g5bGe5oCnXHTnsbvlnotcdOm7mOiupOWAvFx05b+F5aGrXHTor7TmmI5cdOacgOS9jueJiOacrFxuICAgIGFkVW5pdElkOiBzdHJpbmc7XHRcdC8v5pivXHTlub/lkYrljZXlhYMgaWRcbiAgICBtdWx0aXRvbj86IGJvb2xlYW47XHQvL1x05ZCmXHTmmK/lkKblkK/nlKjlpJrkvovmqKHlvI/vvIzpu5jorqTkuLpmYWxzZVx0Mi44LjBcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXeFJld2FyZGVkVmlkZW9BZCB7XG4gICAgLy/liqDovb3mv4DlirHop4bpopHlub/lkYrjgIJcbiAgICBsb2FkOiAoKSA9PiBQcm9taXNlPGFueT47XG4gICAgLy/mmL7npLrmv4DlirHop4bpopHlub/lkYrjgILmv4DlirHop4bpopHlub/lkYrlsIbku47lsY/luZXkuIvmlrnmjqjlhaXjgIJcbiAgICBzaG93OiAoKSA9PiBQcm9taXNlPGFueT47XG4gICAgLy/plIDmr4Hmv4DlirHop4bpopHlub/lkYrlrp7kvovjgIJcbiAgICBkZXN0cm95OiAoKSA9PiB2b2lkO1xuICAgIC8v55uR5ZCs5r+A5Yqx6KeG6aKR5bm/5ZGK5Yqg6L295LqL5Lu244CCXG4gICAgb25Mb2FkOiAoY2FsbGJhY2s6ICgpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/lj5bmtojnm5HlkKzmv4DlirHop4bpopHlub/lkYrliqDovb3kuovku7ZcbiAgICBvZmZMb2FkOiAoY2FsbGJhY2s6ICgpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/nm5HlkKzmv4DlirHop4bpopHplJnor6/kuovku7bjgIJcbiAgICBvbkVycm9yOiAoY2FsbGJhY2s6ICgpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/lj5bmtojnm5HlkKzmv4DlirHop4bpopHplJnor6/kuovku7ZcbiAgICBvZmZFcnJvcjogKGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PiB2b2lkO1xuICAgIC8v55uR5ZCs55So5oi354K55Ye7IOWFs+mXreW5v+WRiiDmjInpkq7nmoTkuovku7bjgIJcbiAgICBvbkNsb3NlOiAoY2FsbGJhY2s6IChyZXM6IHsgaXNFbmRlZDogYm9vbGVhbiB9KSA9PiB2b2lkKSA9PiB2b2lkO1xuICAgIC8v5Y+W5raI55uR5ZCs55So5oi354K55Ye7IOWFs+mXreW5v+WRiiDmjInpkq7nmoTkuovku7ZcbiAgICBvZmZDbG9zZTogKGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PiB2b2lkO1xufVxuXG5jb25zdCB3eDogYW55ID0gd2luZG93Wyd3eCddO1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgV3hBcGkgZXh0ZW5kcyBtaW5pQXBwIHtcbiAgICBkcmF3SGVhZChoZWFkVXJsOiBzdHJpbmcpOiBQcm9taXNlPGNjLlNwcml0ZUZyYW1lPiB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cbiAgICBmdWxsU2NyZWVuVmlkZW8oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cbiAgICBMb2NhbEluQmxvY2tDaXR5TGlzdCgpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHZpYnJhdGUodHlwZSk6IHZvaWQge1xuXG4gICAgfVxuIFxuICAgIHByb3RlY3RlZCBtX2FwcElkOiBzdHJpbmcgPSAnd3gyZWRmMmFjNTI0NjRkY2FlJztcbiAgICBwcm90ZWN0ZWQgbV9zZWNyZXQ6IHN0cmluZyA9ICcxYzdlYTY2MjU4ZmU5MjFjOGY4YTJkZDIyOTc1NmU1Yyc7XG4gICAgcHJvdGVjdGVkIG1fYWRVbml0SWQ6IHN0cmluZyA9ICdhZHVuaXQtM2Y1YzY0YzNlODFhY2IzMCc7XG5cbiAgICAvL+W+ruS/oeinhumikeW5v+WRiue7hOS7tlxuICAgIHByaXZhdGUgbV9yZXdhcmRlZFZpZGVvQWQ6IFd4UmV3YXJkZWRWaWRlb0FkID0gbnVsbDtcblxuICAgIGdldFVzZXJJbmZvKHBhcmFtczogZ2V0VXNlckluZm9QYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgd3guZ2V0VXNlckluZm8ocGFyYW1zKTtcbiAgICB9XG5cbiAgICBzaG93VG9hc3QocGFyYW1zOiB0b2FzdFBhcmFtcyk6IHZvaWQge1xuICAgICAgICB3eC5zaG93VG9hc3QocGFyYW1zKTtcbiAgICB9XG5cbiAgICBzaG93TG9hZGluZyhwYXJhbXM6IGxvYWRQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgd3guc2hvd0xvYWRpbmcocGFyYW1zKTtcbiAgICB9XG5cbiAgICBoaWRlTG9hZGluZygpOiB2b2lkIHtcbiAgICAgICAgd3guaGlkZUxvYWRpbmcoKVxuICAgIH1cblxuICAgIHByZUNyZWF0ZVVuaXRzKCk6IHZvaWQge1xuICAgICAgICB3eC5zaG93U2hhcmVNZW51KHtcbiAgICAgICAgICAgIC8vIHdpdGhTaGFyZVRpY2tldDogdHJ1ZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuY3JlYXRlUmV3YXJkZWRWaWRlb0FkKHthZFVuaXRJZDogdGhpcy5tX2FkVW5pdElkfSk7XG4gICAgICAgIC8vXG4gICAgICAgIGNvbnNvbGUubG9nKCd3eCDliJ3lp4vljJblj4vnm5/lj4LmlbAnLCB0eXBlb2YgdW1hKTtcbiAgICAgICAgdW1hLmluaXQoe1xuICAgICAgICAgICAgYXBwS2V5OiBVTUFfU0RLLkFQUF9LRVksXG4gICAgICAgICAgICB1c2VPcGVuaWQ6IGZhbHNlLC8vIGRlZmF1bHQgdHJ1ZVxuICAgICAgICAgICAgYXV0b0dldE9wZW5pZDogdHJ1ZSxcbiAgICAgICAgICAgIGRlYnVnOiB0cnVlLFxuICAgICAgICAgICAgdXBsb2FkVXNlckluZm86IHRydWUvLyDkuIrkvKDnlKjmiLfkv6Hmga/vvIzkuIrkvKDlkI7lj6/ku6XnnIvliLDmnInnlKjmiLflpLTlg4/lkozmmLXnp7DnmoTliIbkuqvkv6Hmga9cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgbG9hZEFuZFNob3dWaWRlb0FkKHN1Y2Nlc3NDYWxsYmFjazogKCkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGlmICh0aGlzLm1fcmV3YXJkZWRWaWRlb0FkID09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ+W+ruS/oeW5v+WRiuinhumikee7hOS7tuS4jeWtmOWcqCcpO1xuICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhudWxsKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1fcmV3YXJkZWRWaWRlb0FkLmxvYWQoKS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubV9yZXdhcmRlZFZpZGVvQWQuc2hvdygpLnRoZW4oKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMubV9yZXdhcmRlZFZpZGVvQWQub25DbG9zZSgocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXMgJiYgcmVzLmlzRW5kZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaygn6KeG6aKR5pyq5pKt5pS+5a6MJyk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH0pLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAgICAgICAvKipcbiAgICAgICAgICAgICAgICAgLy8g55So5oi36Kem5Y+R5bm/5ZGK5ZCO77yM5pi+56S65r+A5Yqx6KeG6aKR5bm/5ZGKXG4gICAgICAgICAgICAgICAgIHZpZGVvQWQuc2hvdygpLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgLy8g5aSx6LSl6YeN6K+VXG4gICAgICAgICAgICAgICAgICAgIHZpZGVvQWQubG9hZCgpXG4gICAgICAgICAgICAgICAgICAgICAgICAudGhlbigoKSA9PiB2aWRlb0FkLnNob3coKSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC5jYXRjaChlcnIgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCfmv4DlirHop4bpopEg5bm/5ZGK5pi+56S65aSx6LSlJylcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrKCfop4bpopHmmL7npLrplJnor68nKTtcbiAgICAgICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAgIGVycm9yQ2FsbGJhY2soJ+inhumikeWKoOi9vemUmeivrycpO1xuICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGxvZ2luKHBhcmFtczogbG9naW5QYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgd3gubG9naW4ocGFyYW1zKTtcbiAgICB9XG5cbiAgICBhdXRob3JpemUocGFyYW1zOiBhdXRob3JpemVQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgcGFyYW1zLnNjb3BlID0gcGFyYW1zLnNjb3BlIHx8ICdzY29wZS51c2VySW5mbyc7XG4gICAgICAgIHd4LmF1dGhvcml6ZShwYXJhbXMpO1xuICAgIH1cblxuICAgIHZhbGlkQXBwSWQoKTogdm9pZCB7XG4gICAgICAgIGlmICh3eC5nZXRBY2NvdW50SW5mb1N5bmMoKS5taW5pUHJvZ3JhbS5hcHBJZCAhPSB0aGlzLm1fYXBwSWQpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ+mdnuazleebl+eUqOa4uOaIj+i1hOa6kOWwhuWPl+WIsOazleW+i+WItuijgScpO1xuICAgICAgICAgICAgY2MuZ2FtZS5lbmQoKTtcbiAgICAgICAgICAgIHRocm93ICfpnZ7ms5Xnm5fnlKjmuLjmiI/otYTmupDlsIblj5fliLDms5XlvovliLboo4EnO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaXNIYXZlU2hhcmVWaWRlbygpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGdhbWVSZWNvcmRTdGFydChwYXJhbXM6IGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLCBvblN0YXJ0PzogKHJlczogYW55KSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGlmICghdGhpcy5pc0hhdmVTaGFyZVZpZGVvKCkpIHJldHVybjtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiIzExMiDlvq7kv6HlvZXlsY/lip/og70uXCIpO1xuICAgIH1cblxuICAgIGdhbWVSZWNvcmRTdG9wKCk6IGJvb2xlYW4ge1xuICAgICAgICBpZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHNoYXJlR2FtZVJlY29yZFZpZGVvKHN1Y2Nlc3NDYj86ICgpID0+IHZvaWQsIGZhaWxDYj86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgaWYgKCF0aGlzLmlzSGF2ZVNoYXJlVmlkZW8oKSkgcmV0dXJuO1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCIjMTIwIOW+ruS/oeWIhuS6q+W9leWxj+WKn+iDvS5cIik7XG4gICAgfVxuXG4gICAgaXNQcm9kdWN0aW9uKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICByZXBvcnRBbmFseXRpY3MoZXZlbnRLZXk6IHN0cmluZywgZGF0YTogYW55KTogdm9pZCB7XG4gICAgICAgIGNvbnNvbGUubG9nKCd3eCDlj5HpgIHln4vngrknLCBldmVudEtleSwgZGF0YSk7XG4gICAgICAgIC8vIHd4LnJlcG9ydE1vbml0b3IoZXZlbnRLZXksIGRhdGEpO1xuICAgICAgICBjb25zb2xlLmxvZygnd3gg5LiK5oql5Y+L55uf5LqL5Lu2IHRyYWNrRXZlbnQnLCBldmVudEtleSwgZGF0YSk7XG4gICAgICAgIHVtYS50cmFja0V2ZW50KGV2ZW50S2V5LCBkYXRhKTtcbiAgICB9XG5cbiAgICBjbGVhck1lbW9yeSgpOiB2b2lkIHtcbiAgICAgICAgd3gudHJpZ2dlckdDKCk7XG4gICAgfVxuXG4gICAgc2hhcmVBcHBNZXNzYWdlKGFyZ3M6IGFueSkge1xuICAgICAgICBsZXQgdGl0bGUgPSAnJztcbiAgICAgICAgaWYgKGFyZ3MpIHtcbiAgICAgICAgICAgIHRpdGxlID0gYXJncy50aXRsZTtcbiAgICAgICAgfVxuICAgICAgICB3eC5zaGFyZUFwcE1lc3NhZ2Uoe1xuICAgICAgICAgICAgdGl0bGUsXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGNyZWF0ZVJld2FyZGVkVmlkZW9BZChwYXJhbTogV3hSZXdhcmRlZFZpZGVvQWRQYXJhbSk6IHZvaWQge1xuICAgICAgICB0aGlzLm1fcmV3YXJkZWRWaWRlb0FkID0gd3guY3JlYXRlUmV3YXJkZWRWaWRlb0FkKHBhcmFtKTtcbiAgICB9XG5cbiAgICBQbGF5TGFzdFJlY29yZFNvdW5kKHNjYWxlPzogbnVtYmVyLCBzdWNjZXNzQ2I/OiAoKSA9PiB2b2lkLCBlcnJvckNiPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIFN0YXJ0UmVjb3JkU291bmQoKTogdm9pZCB7XG4gICAgfVxuXG4gICAgU3RvcFJlY29yZFNvdW5kKHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBhZGRTaG9ydGN1dCgpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmYWxzZSk7XG4gICAgfVxuXG4gICAgY3JlYXRlTW9yZUdhbWVCdG4oKTogdm9pZCB7XG4gICAgfVxuXG4gICAgZHJhd1VybEltYWdlKHVybDogc3RyaW5nLCBvdmVyQ2I6IChzcGY6IGNjLlNwcml0ZUZyYW1lKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGxldCBpbWFnZSA9IHd4LmNyZWF0ZUltYWdlKCk7XG4gICAgICAgIGltYWdlLm9ubG9hZCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGxldCB0ZXh0dXJlID0gbmV3IGNjLlRleHR1cmUyRCgpO1xuICAgICAgICAgICAgdGV4dHVyZS5pbml0V2l0aEVsZW1lbnQoaW1hZ2UpO1xuICAgICAgICAgICAgdGV4dHVyZS5oYW5kbGVMb2FkZWRUZXh0dXJlKCk7XG4gICAgICAgICAgICBvdmVyQ2IobmV3IGNjLlNwcml0ZUZyYW1lKHRleHR1cmUpKTtcbiAgICAgICAgfTtcbiAgICAgICAgaW1hZ2Uuc3JjID0gdXJsO1xuICAgIH1cblxuICAgIGdldFNoYXJlVmlkZW9SYW5rKHNvcnRUeXBlOiBTSEFSRV9WSURFT19TT1JUX1RZUEUsIHN1Y2Nlc3NDYjogKGRhdGE6IFNoYXJlVmlkZW9SYW5rRGV0YWlsW10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBoaWRlQmFubmVyKCk6IHZvaWQge1xuICAgIH1cblxuICAgIG9wZXJhdGVHYW1lTGl2ZSgpOiB2b2lkIHtcbiAgICB9XG5cbiAgICByZXBvcnRBZENsaWNrTmF0aXZlQWQoKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc2hvd0FkZEZhdm9yaXRlR3VpZGUoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBzaG93QmFubmVyQUQobm9kZTogY2MuTm9kZSwgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjaz86IChlcnJvcjogYW55KSA9PiB2b2lkLCBvbkNsb3NlQ2FsbEJhY2s/OiAoKSA9PiB2b2lkLCBzZXRCYW5uZXJQb3NpdGlvbj86ICh7c2NyZWVuV2lkdGgsIHNjcmVlbkhlaWdodH06IHsgc2NyZWVuV2lkdGg6IGFueTsgc2NyZWVuSGVpZ2h0OiBhbnkgfSkgPT4gY2MuVmVjMik6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dJbnRlcnN0aXRpYWxBZChvbkFkQ2xvc2U6ICgpID0+IHZvaWQsIG9uRmFpbGVkOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc2hvd05hdGl2ZUFkKHN1Y2Nlc3NDYWxsYmFjazogKGE6IEFycmF5PGFueT4pID0+IHZvaWQsIGVycm9yQ2FsbGJhY2s6IChlcnJvcjogYW55KSA9PiB2b2lkLCBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dWaWRlbyh2aWRlb1VybDogc3RyaW5nKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc3Vic2NyaWJlTWVzc2FnZShzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBmYWlsQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dNb2RhbChwYXJhbXM6IE1vZGFsUGFyYW1zKTogdm9pZCB7XG4gICAgfVxuXG4gICAgYXN5bmMgY29tbWl0UmFuayhyYW5rSWQ6IGRhdGFGaWVsZC5SQU5LX0lELCBzY29yZTogbnVtYmVyKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgIH1cblxuICAgIGFzeW5jIHNob3dSYW5rKHJhbmtJZDogZGF0YUZpZWxkLlJBTktfSUQpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy9cbiAgICBuYXZpZ2F0ZVRvTWluaUdhbWUoYXBwSWQ6IHN0cmluZywgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICAvL1xuICAgICAgICB3eC5uYXZpZ2F0ZVRvTWluaVByb2dyYW0oe1xuICAgICAgICAgICAgYXBwSWQ6IGFwcElkLFxuICAgICAgICAgICAgc3VjY2VzczogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjayAmJiBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBmYWlsOiAocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgZmFpbENhbGxiYWNrICYmIGZhaWxDYWxsYmFjaygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==