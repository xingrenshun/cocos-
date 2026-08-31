
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/ks/KSAPI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '55e95d95kpIPLK3VAIyH9Pb', 'KSAPI');
// scripts/engines/services/miniGameContent/ks/KSAPI.ts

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
var gameEngine_1 = require("../../../gameEngine");
var ks = window["ks"];
var ksApi = /** @class */ (function (_super) {
    __extends(ksApi, _super);
    function ksApi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_appId = 'ks675821421613799990';
        _this.m_secret = '820c32c3a9fff4c7b2db1720e30192132e5e2f07';
        _this.m_adUnitId = '2300003608_01';
        //录屏管理器
        _this.m_gameRecorderManager = null;
        //录屏文件保存完地址
        _this.m_gameRecordVideoUrl = null;
        //视频广告组件
        _this.m_videoAd = null;
        _this.canShare = true;
        _this.m_gameRecordTimeNow = 0;
        return _this;
    }
    ksApi.prototype.getSystemInfoSync = function () {
        throw new Error("Method not implemented.");
    };
    ksApi.prototype.WidgetfullScreen = function () {
        return;
    };
    ksApi.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        console.error("#501025 未实现跳转方法");
    };
    ksApi.prototype.commitRank = function (rankId, score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    ksApi.prototype.showRank = function (rankId) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    ksApi.prototype.showModal = function (params) {
    };
    ksApi.prototype.LocalInBlockCityList = function () {
        return false;
    };
    ksApi.prototype.vibrate = function (type) {
    };
    ksApi.prototype.Init = function () {
        console.log("Init   start");
        // ks.init({ "appId": this.m_appId });
        // this.m_gameRecorderManager = ks.createMediaRecorder(); //-old
        this.m_gameRecorderManager = ks.getGameRecorder();
        if (this.m_gameRecorderManager === null) {
            console.log("当前版本 App 不支持录屏");
        }
        console.log("Init   over");
    };
    ksApi.prototype.Read = function () {
        // ks.readyGo();
        console.log("Read   over");
    };
    ksApi.prototype.LoadSubPackageLoadSubPack = function (packName, onComplete) {
        //let launchScene = "subRes"; //您的子包名称
        // var subpackageSupport = ks.isSupport(ks.Support.features.Subpackage);
        // if (!subpackageSupport) {
        //     //旧版本APP不支持，加载子包路径中的main.js即可，该路径与开发时设置的子包路径一致，如子包为sence2，路径为sence2/main.js
        //     window["require"]("subRes/main.js");
        //     onComplete && onComplete(false, "subRes");
        //     //执行你需要的逻辑，如加载场景
        //     return;
        // }
        var loadTask = ks.loadSubpackage({
            name: packName,
            success: function (res) {
                onComplete(false, res);
                console.log("分包加载成功");
                //执行你需要的逻辑，如加载场景
            }, fail: function (err) {
                onComplete(err, null);
                console.log(JSON.stringify(err));
            }
        });
        loadTask.onProgressUpdate(function (res) {
            console.log(res);
        });
    };
    ksApi.prototype.getUserInfo = function (params) {
        //ks.getUserInfo(params);
    };
    ksApi.prototype.showToast = function (params) {
        ///ks.showToast(params);
    };
    ksApi.prototype.showLoading = function (params) {
        //ks.showLoading(params);
    };
    ksApi.prototype.hideLoading = function () {
        //ks.hideLoading();
    };
    ksApi.prototype.preCreateUnits = function () {
        this.Init();
        this.Read();
        this.createRewardedVideoAd({ adUnitId: this.m_adUnitId });
        this.m_gameRecorderManager = ks.getGameRecorder();
    };
    ksApi.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback) {
        var _this = this;
        if (this.m_videoAd == null) {
            console.error('快手广告视频组件不存在');
            errorCallback(null);
            return;
        }
        this.m_videoAd.show()
            .then(function () {
            console.log("激励视频播放成功");
        });
        var onError = function (err) {
            errorCallback && errorCallback(err);
            console.log("激励视频播放失败: " + JSON.stringify(err));
        };
        this.m_videoAd.onError(onError);
        var onClose = function (res) {
            if (res && res.isEnded || res === undefined) {
                // 正常播放结束，可以下发游戏奖励
                successCallback && successCallback();
                console.log("激励视频奖励回调: " + JSON.stringify(res));
            }
            else {
                // 播放中途退出，不下发游戏奖励
                console.log("激励视频关闭回调: " + JSON.stringify(res));
            }
            _this.m_videoAd.offClose(onClose);
            _this.m_videoAd.offError(onError);
            completeCallback && completeCallback();
        };
        this.m_videoAd.onClose(onClose);
        //-old
        // //
        // this.m_videoAd.show({
        //     success: () => {
        //         console.log("激励视频播放成功");
        //     },
        //     fail: (result) => {
        //         errorCallback && errorCallback(result);
        //         console.log("激励视频播放失败: " + JSON.stringify(result));
        //     }
        // });
        // this.m_videoAd.onClose((result) => {
        //     completeCallback && completeCallback();
        //     //console.log("激励视频关闭回调: " + JSON.stringify(result));
        // });
        // this.m_videoAd.onReward((result) => {
        //     successCallback && successCallback();
        //     console.log("激励视频奖励回调: " + JSON.stringify(result));
        // });
    };
    ksApi.prototype.login = function (params) {
        ks.login(params);
    };
    ksApi.prototype.authorize = function (params) {
        params.success && params.success();
    };
    ksApi.prototype.gameRecordStart = function (params, onStart) {
        var _this = this;
        //if (!this.isHaveShareVideo()) return;
        this.m_gameRecordTimeNow = Date.now();
        this.m_gameRecordVideoUrl = null;
        this.m_gameRecorderManager.on("start", function (res) {
            console.log('ks 录屏开始', res);
            onStart && onStart(res);
        });
        this.m_gameRecorderManager.on("stop", function (res) {
            console.log('ks 录屏结束', res.videoID);
            _this.m_gameRecordVideoUrl = res.videoID;
        });
        this.m_gameRecorderManager.on("error", function (res) {
            console.log('ks 录屏错误 :', res.code, "-", res.msg);
        });
        this.m_gameRecorderManager.start();
    };
    ksApi.prototype.gameRecordStop = function () {
        //if (!this.isHaveShareVideo()) return;
        // if (Date.now() - this.m_gameRecordTimeNow < 3500) {
        //     return;
        // }
        this.canShare = true;
        this.m_gameRecorderManager.stop();
        return true;
    };
    ksApi.prototype.shareGameRecordVideo = function (successCb, failCb) {
        var _this = this;
        if (!this.isHaveShareVideo()) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("不能重复分享");
            return;
        }
        /****注意：没有videoID时不可展示分享录屏按钮，审核会过此case****/
        /****测试方法：点击右上角"..."按钮打开设置页面，关闭录屏开关，录屏不会产生videoID****/
        if (this.m_gameRecordVideoUrl == null) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("录屏失败，不能分享");
            return;
        }
        this.m_gameRecorderManager.publishVideo({
            video: this.m_gameRecordVideoUrl,
            callback: function (error) {
                if (error != null && error != undefined) {
                    console.log("分享录屏失败: " + JSON.stringify(error), error.code);
                    switch (error.code) {
                        case 0:
                        case -10018:
                            gameEngine_1.default.getModules().uiControlModule.showMessageBox("用户取消录屏");
                            break;
                        default:
                            failCb && failCb();
                            break;
                    }
                    return;
                }
                _this.canShare = false;
                console.log("分享录屏成功");
                successCb && successCb();
            }
        });
        // -old
        // this.m_gameRecorderManager.publishVideo({
        //     callback: (error) => {
        //         if (error != null && error != undefined) {
        //             console.log("分享录屏失败: " + JSON.stringify(error), error.code);
        //             switch (error.code) {
        //                 case 0:
        //                 case -10018:
        //                     O1HD.getModules().uiControlModule.showMessageBox("用户取消录屏");
        //                     break;
        //                 default:
        //                     failCb && failCb();
        //                     break;
        //             }
        //             return;
        //         }
        //         this.canShare = false;
        //         console.log("分享录屏成功");
        //         successCb && successCb();
        //     }
        // });
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    ksApi.prototype.isProduction = function () {
        return ks.env.VERSION == 'production';
    };
    ksApi.prototype.isHaveShareVideo = function () {
        return this.canShare;
    };
    //判断是否合法APP-ID
    ksApi.prototype.validAppId = function () {
        // ks.onShow((res: { query, refererInfo: { appId: string, extraData: {} } }) => {
        //     if (res.refererInfo.appId != this.m_appId) {
        //         cc.game.end();
        //         throw '非法盗用此程序将受到法律制裁';
        //     } else {
        //         console.log('ks APP-ID 授权成功');
        //     }
        // });
    };
    ksApi.prototype.reportAnalytics = function (EventKey, data) {
        return;
        console.log("ks 发送埋点", EventKey, JSON.stringify(data));
        ks.reportAnalytics(EventKey, data);
        // console.log('ks 发送埋点', analytics.getKey(), analytics.getObj());
        // ks.reportAnalytics(analytics.getKey(), analytics.getObj());
        // ks.reportAnalytics('lookVideo', {
        //     src: 'set_value',
        // });
    };
    ksApi.prototype.clearMemory = function () {
    };
    ksApi.prototype.shareAppMessage = function (args) {
    };
    ksApi.prototype.createRewardedVideoAd = function (param) {
        this.m_videoAd = ks.createRewardedVideoAd(param);
    };
    ksApi.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
    };
    ksApi.prototype.StartRecordSound = function () {
    };
    ksApi.prototype.StopRecordSound = function (successCallback) {
    };
    ksApi.prototype.addShortcut = function () {
        return Promise.resolve(undefined);
    };
    ksApi.prototype.createMoreGameBtn = function () {
    };
    ksApi.prototype.drawUrlImage = function (url, overCb) {
    };
    ksApi.prototype.getShareVideoRank = function (sortType, successCb) {
    };
    ksApi.prototype.hideBanner = function () {
    };
    ksApi.prototype.operateGameLive = function () {
    };
    ksApi.prototype.reportAdClickNativeAd = function () {
    };
    ksApi.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
    };
    ksApi.prototype.showBannerAD = function (node, successCallback, errorCallback, onCloseCallBack, setBannerPosition) {
    };
    ksApi.prototype.showInterstitialAd = function (onAdClose, onFailed) {
    };
    ksApi.prototype.showNativeAd = function (successCallback, errorCallback, completeCallback) {
    };
    ksApi.prototype.showVideo = function (videoUrl) {
    };
    ksApi.prototype.subscribeMessage = function (successCallback, failCallback, completeCallback) {
    };
    ksApi.prototype.drawHead = function (headUrl) {
        return Promise.resolve(undefined);
    };
    ksApi.prototype.fullScreenVideo = function () {
        return Promise.resolve(undefined);
    };
    return ksApi;
}(miniApp_1.default));
exports.default = ksApi;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxca3NcXEtTQVBJLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNBLHNDQVFvQjtBQUNwQixrREFBdUM7QUFtQ3ZDLElBQU0sRUFBRSxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQztBQUV4QjtJQUFtQyx5QkFBTztJQUExQztRQUFBLHFFQThXQztRQWhWYSxhQUFPLEdBQVcsc0JBQXNCLENBQUM7UUFDekMsY0FBUSxHQUFXLDBDQUEwQyxDQUFDO1FBQzlELGdCQUFVLEdBQVcsZUFBZSxDQUFDO1FBRS9DLE9BQU87UUFDQywyQkFBcUIsR0FBUSxJQUFJLENBQUM7UUFDMUMsV0FBVztRQUNILDBCQUFvQixHQUFzQixJQUFJLENBQUM7UUFDdkQsUUFBUTtRQUNBLGVBQVMsR0FBYyxJQUFJLENBQUM7UUFFNUIsY0FBUSxHQUFZLElBQUksQ0FBQztRQXlJekIseUJBQW1CLEdBQVcsQ0FBQyxDQUFDOztJQTRMNUMsQ0FBQztJQTdXRyxpQ0FBaUIsR0FBakI7UUFDSSxNQUFNLElBQUksS0FBSyxDQUFDLHlCQUF5QixDQUFDLENBQUM7SUFDL0MsQ0FBQztJQUNELGdDQUFnQixHQUFoQjtRQUNJLE9BQU87SUFDWCxDQUFDO0lBQ0Qsa0NBQWtCLEdBQWxCLFVBQW1CLEtBQWEsRUFBRSxlQUE0QixFQUFFLFlBQXlCO1FBQ3JGLE9BQU8sQ0FBQyxLQUFLLENBQUMsaUJBQWlCLENBQUMsQ0FBQztJQUNyQyxDQUFDO0lBRUssMEJBQVUsR0FBaEIsVUFBaUIsTUFBeUIsRUFBRSxLQUFhO3VDQUFHLE9BQU87O2dCQUMvRCxzQkFBTyxPQUFPLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxFQUFDOzs7S0FDakM7SUFFSyx3QkFBUSxHQUFkLFVBQWUsTUFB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QTZCO0lBQzNHLENBQUM7SUFFRCw0QkFBWSxHQUFaLFVBQWEsSUFBYSxFQUFFLGVBQTRCLEVBQUUsYUFBb0MsRUFBRSxlQUE0QixFQUFFLGlCQUF1RztJQUNyTyxDQUFDO0lBRUQsa0NBQWtCLEdBQWxCLFVBQW1CLFNBQXFCLEVBQUUsUUFBb0I7SUFDOUQsQ0FBQztJQUVELDRCQUFZLEdBQVosVUFBYSxlQUF3QyxFQUFFLGFBQW1DLEVBQUUsZ0JBQTZCO0lBQ3pILENBQUM7SUFFRCx5QkFBUyxHQUFULFVBQVUsUUFBZ0I7SUFDMUIsQ0FBQztJQUVELGdDQUFnQixHQUFoQixVQUFpQixlQUE0QixFQUFFLFlBQXlCLEVBQUUsZ0JBQTZCO0lBQ3ZHLENBQUM7SUFFRCx3QkFBUSxHQUFSLFVBQVMsT0FBZTtRQUNwQixPQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLENBQUM7SUFDdEMsQ0FBQztJQUVELCtCQUFlLEdBQWY7UUFDSSxPQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLENBQUM7SUFDdEMsQ0FBQztJQUNMLFlBQUM7QUFBRCxDQTlXQSxBQThXQyxDQTlXa0MsaUJBQU8sR0E4V3pDIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uLy4uL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IG1pbmlBcHAsIHtcbiAgICBhbmFseXRpY3NCYXNlLFxuICAgIGF1dGhvcml6ZVBhcmFtcyxcbiAgICBnYW1lUmVjb3JkZXJTdGFydFBhcmFtcyxcbiAgICBnZXRVc2VySW5mb1BhcmFtcyxcbiAgICBsb2FkUGFyYW1zLFxuICAgIGxvZ2luUGFyYW1zLCBTSEFSRV9WSURFT19TT1JUX1RZUEUsIFNoYXJlVmlkZW9SYW5rRGV0YWlsLFxuICAgIHRvYXN0UGFyYW1zXG59IGZyb20gXCIuLi9taW5pQXBwXCI7XG5pbXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vLi4vZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgZGF0YUZpZWxkIH0gZnJvbSBcIi4uL2RhdGFGaWVsZFwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIGtzUmV3YXJkZWRWaWRlb0FkUGFyYW0ge1xuICAgIC8vIOWQjeensFx05pWw5o2u57G75Z6LXHTlsZ7mgKdcdOm7mOiupOWAvFx05o+P6L+wXG4gICAgYWRVbml0SWQ6IHN0cmluZztcdFx0Ly9yZXF1aXJlZFx05bm/5ZGK5L2NIGlkXG59XG5cbmV4cG9ydCBpbnRlcmZhY2Uga3NWaWRlb0FkIHtcbiAgICAvLyDpgJrov4cgbG9hZCDmlrnms5XkuLvliqjpooTliqDovb3lub/lkYrlhoXlrrnjgIJcbiAgICAvLyDmraTlpJbvvIzlnKjmmL7npLrlub/lkYrlh7rnjrDpl67popjml7bkuZ/lj6/ku6XlsJ3or5XkuLvliqggbG9hZCDkuIDmrKHjgIJcbiAgICAvLyDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZe+8jOWmguaenOW5v+WRiuW3sue7j+iHquWKqOaLieWPluaIkOWKn++8jOiwg+eUqOivpeaWueazlei/lOWbnuS4gOS4qiByZXNvbHZlZCBQcm9taXNl77ybXG4gICAgbG9hZDogKCkgPT4gUHJvbWlzZTxhbnk+O1xuICAgIC8vIOW5v+WRiuWIm+W7uuWQjum7mOiupOaYr+makOiXj+eahO+8jOWPr+S7pemAmui/h+ivpeaWueazleaYvuekuuW5v+WRiuOAgiDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZSDlr7nosaHjgILlvZPlub/lkYrnu4Tku7bmraPluLjojrflj5bntKDmnZDml7bvvIzor6UgUHJvbWlzZSDlr7nosaHkvJrmmK/kuIDkuKogcmVzb2x2ZWQgUHJvbWlzZeOAguW9k+W5v+WRiue7hOS7tuWPkeeUn+mUmeivr+aXtu+8jOS8muaYr+S4gOS4qiByZWplY3RlZCBQcm9taXNl77yM5Y+C5pWw5LiOZXJyb3Lkuovku7bnm5HlkKzlmajojrflvpfnmoTlj4LmlbDnm7jlkIzjgIJcbiAgICBzaG93OiAoKSA9PiBQcm9taXNlPGFueT47XG4gICAgLy/nu5HlrpogbG9hZCDkuovku7bnmoTnm5HlkKzlmajvvIznlKjmiLflnKjmiYvliqjosIPnlKggbG9hZCDmlrnms5XlkI7vvIzlub/lkYrnu4Tku7bkvJrpooTlhYjliqDovb3jgIIg5bm/5ZGK57uE5Lu25oiQ5Yqf5ouJ5Y+W5bm/5ZGK57Sg5p2Q5pe25Lya6Kem5Y+RbG9hZOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIC8v56Gu5L+d55uR5ZCs5q2k5LqL5Lu25pe277yM5byA5Y+R6ICF5Li75Yqo6LCD55So6L+HIGxvYWQg5pa55rOV44CCXG4gICAgb25Mb2FkOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vIOino+mZpOe7keWumiBsb2FkIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkxvYWQ6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG4gICAgLy/nu5HlrpogZXJyb3Ig5LqL5Lu255qE55uR5ZCs5Zmo44CCIOW5v+WRiue7hOS7tuaLieWPluW5v+WRiue0oOadkOWSjOWFtuS7luaDheWGteS4i+WmguaenOWPkeeUn+mUmeivr++8jOS8muinpuWPkWVycm9y5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCrZXJyQ29kZeWSjGVyck1zZ+WxnuaAp+eahOWvueixoeWPguaVsOOAglxuICAgIC8vICAgICBlcnJDb2RlIOivpuaDhVxuICAgIG9uRXJyb3I6IChsaXN0ZW5lcjogKGVycm9yOiBhbnkpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy8gICAg6Kej6Zmk57uR5a6aIGVycm9yIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkVycm9yOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vICAgIOe7keWumiBjbG9zZSDkuovku7bnmoTnm5HlkKzlmajjgIIg5b2T55So5oi354K55Ye75LqGIFZpZGVvIOW5v+WRiuS4iueahOWFs+mXreaMiemSruaXtu+8jOS8muinpuWPkWNsb3Nl5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCraXNFbmRlZOWxnuaAp+eahOWvueixoeWPguaVsO+8jOihqOW+geeUqOaIt+aYr+WQpuWujOaVtOingueci+S6huinhumikeOAglxuICAgIG9uQ2xvc2U6IChsaXN0ZW5lcjogKHJlczogeyBpc0VuZGVkOiBib29sZWFuIH0pID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/op6PpmaTnu5HlrpogY2xvc2Ug5LqL5Lu255qE55uR5ZCs5Zmo44CCXG4gICAgb2ZmQ2xvc2U6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG4gICAgb25SZXdhcmQ6IChsaXN0ZW50ZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuXG4gICAgLy9cbiAgICBkZXN0cm95KCk7XG59XG5cbmNvbnN0IGtzID0gd2luZG93W1wia3NcIl07XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGtzQXBpIGV4dGVuZHMgbWluaUFwcCB7XG4gICAgZ2V0U3lzdGVtSW5mb1N5bmMoKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cbiAgICBXaWRnZXRmdWxsU2NyZWVuKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIG5hdmlnYXRlVG9NaW5pR2FtZShhcHBJZDogc3RyaW5nLCBzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBmYWlsQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoXCIjNTAxMDI1IOacquWunueOsOi3s+i9rOaWueazlVwiKTtcbiAgICB9XG5cbiAgICBhc3luYyBjb21taXRSYW5rKHJhbmtJZDogZGF0YUZpZWxkLlJBTktfSUQsIHNjb3JlOiBudW1iZXIpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmYWxzZSk7XG4gICAgfVxuXG4gICAgYXN5bmMgc2hvd1JhbmsocmFua0lkOiBkYXRhRmllbGQuUkFOS19JRCk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGZhbHNlKTtcbiAgICB9XG5cbiAgICBzaG93TW9kYWwocGFyYW1zKTogdm9pZCB7XG4gICAgfVxuXG4gICAgTG9jYWxJbkJsb2NrQ2l0eUxpc3QoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB2aWJyYXRlKHR5cGUpOiB2b2lkIHtcbiAgICB9XG5cblxuICAgIHByb3RlY3RlZCBtX2FwcElkOiBzdHJpbmcgPSAna3M2NzU4MjE0MjE2MTM3OTk5OTAnO1xuICAgIHByb3RlY3RlZCBtX3NlY3JldDogc3RyaW5nID0gJzgyMGMzMmMzYTlmZmY0YzdiMmRiMTcyMGUzMDE5MjEzMmU1ZTJmMDcnO1xuICAgIHByb3RlY3RlZCBtX2FkVW5pdElkOiBzdHJpbmcgPSAnMjMwMDAwMzYwOF8wMSc7XG5cbiAgICAvL+W9leWxj+euoeeQhuWZqFxuICAgIHByaXZhdGUgbV9nYW1lUmVjb3JkZXJNYW5hZ2VyOiBhbnkgPSBudWxsO1xuICAgIC8v5b2V5bGP5paH5Lu25L+d5a2Y5a6M5Zyw5Z2AXG4gICAgcHJpdmF0ZSBtX2dhbWVSZWNvcmRWaWRlb1VybDogbnVtYmVyIHwgbnVtYmVyW10gPSBudWxsO1xuICAgIC8v6KeG6aKR5bm/5ZGK57uE5Lu2XG4gICAgcHJpdmF0ZSBtX3ZpZGVvQWQ6IGtzVmlkZW9BZCA9IG51bGw7XG5cbiAgICBwcml2YXRlIGNhblNoYXJlOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIHByaXZhdGUgSW5pdCgpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJJbml0ICAgc3RhcnRcIik7XG4gICAgICAgIC8vIGtzLmluaXQoeyBcImFwcElkXCI6IHRoaXMubV9hcHBJZCB9KTtcblxuICAgICAgICAvLyB0aGlzLm1fZ2FtZVJlY29yZGVyTWFuYWdlciA9IGtzLmNyZWF0ZU1lZGlhUmVjb3JkZXIoKTsgLy8tb2xkXG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyID0ga3MuZ2V0R2FtZVJlY29yZGVyKCk7XG4gICAgICAgIGlmICh0aGlzLm1fZ2FtZVJlY29yZGVyTWFuYWdlciA9PT0gbnVsbCkge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXCLlvZPliY3niYjmnKwgQXBwIOS4jeaUr+aMgeW9leWxj1wiKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zb2xlLmxvZyhcIkluaXQgICBvdmVyXCIpO1xuICAgIH1cblxuICAgIHByaXZhdGUgUmVhZCgpIHtcbiAgICAgICAgLy8ga3MucmVhZHlHbygpO1xuICAgICAgICBjb25zb2xlLmxvZyhcIlJlYWQgICBvdmVyXCIpO1xuICAgIH1cblxuICAgIExvYWRTdWJQYWNrYWdlTG9hZFN1YlBhY2socGFja05hbWU6IHN0cmluZywgb25Db21wbGV0ZTogKC4uLnByYW06IGFueSkgPT4gdm9pZCkge1xuICAgICAgICAvL2xldCBsYXVuY2hTY2VuZSA9IFwic3ViUmVzXCI7IC8v5oKo55qE5a2Q5YyF5ZCN56ewXG4gICAgICAgIC8vIHZhciBzdWJwYWNrYWdlU3VwcG9ydCA9IGtzLmlzU3VwcG9ydChrcy5TdXBwb3J0LmZlYXR1cmVzLlN1YnBhY2thZ2UpO1xuICAgICAgICAvLyBpZiAoIXN1YnBhY2thZ2VTdXBwb3J0KSB7XG4gICAgICAgIC8vICAgICAvL+aXp+eJiOacrEFQUOS4jeaUr+aMge+8jOWKoOi9veWtkOWMhei3r+W+hOS4reeahG1haW4uanPljbPlj6/vvIzor6Xot6/lvoTkuI7lvIDlj5Hml7borr7nva7nmoTlrZDljIXot6/lvoTkuIDoh7TvvIzlpoLlrZDljIXkuLpzZW5jZTLvvIzot6/lvoTkuLpzZW5jZTIvbWFpbi5qc1xuICAgICAgICAvLyAgICAgd2luZG93W1wicmVxdWlyZVwiXShcInN1YlJlcy9tYWluLmpzXCIpO1xuICAgICAgICAvLyAgICAgb25Db21wbGV0ZSAmJiBvbkNvbXBsZXRlKGZhbHNlLCBcInN1YlJlc1wiKTtcbiAgICAgICAgLy8gICAgIC8v5omn6KGM5L2g6ZyA6KaB55qE6YC76L6R77yM5aaC5Yqg6L295Zy65pmvXG4gICAgICAgIC8vICAgICByZXR1cm47XG4gICAgICAgIC8vIH1cblxuICAgICAgICBsZXQgbG9hZFRhc2sgPSBrcy5sb2FkU3VicGFja2FnZSh7XG4gICAgICAgICAgICBuYW1lOiBwYWNrTmFtZSxcbiAgICAgICAgICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICBvbkNvbXBsZXRlKGZhbHNlLCByZXMpXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLliIbljIXliqDovb3miJDlip9cIik7XG4gICAgICAgICAgICAgICAgLy/miafooYzkvaDpnIDopoHnmoTpgLvovpHvvIzlpoLliqDovb3lnLrmma9cbiAgICAgICAgICAgIH0sIGZhaWw6IGZ1bmN0aW9uIChlcnIpIHtcbiAgICAgICAgICAgICAgICBvbkNvbXBsZXRlKGVyciwgbnVsbCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coSlNPTi5zdHJpbmdpZnkoZXJyKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGxvYWRUYXNrLm9uUHJvZ3Jlc3NVcGRhdGUocmVzID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKHJlcyk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGdldFVzZXJJbmZvKHBhcmFtczogZ2V0VXNlckluZm9QYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgLy9rcy5nZXRVc2VySW5mbyhwYXJhbXMpO1xuICAgIH1cblxuICAgIHNob3dUb2FzdChwYXJhbXM6IHRvYXN0UGFyYW1zKTogdm9pZCB7XG4gICAgICAgIC8vL2tzLnNob3dUb2FzdChwYXJhbXMpO1xuICAgIH1cblxuICAgIHNob3dMb2FkaW5nKHBhcmFtczogbG9hZFBhcmFtcyk6IHZvaWQge1xuICAgICAgICAvL2tzLnNob3dMb2FkaW5nKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgaGlkZUxvYWRpbmcoKTogdm9pZCB7XG4gICAgICAgIC8va3MuaGlkZUxvYWRpbmcoKTtcbiAgICB9XG5cbiAgICBwcmVDcmVhdGVVbml0cygpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5Jbml0KCk7XG4gICAgICAgIHRoaXMuUmVhZCgpO1xuICAgICAgICB0aGlzLmNyZWF0ZVJld2FyZGVkVmlkZW9BZCh7IGFkVW5pdElkOiB0aGlzLm1fYWRVbml0SWQgfSk7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyID0ga3MuZ2V0R2FtZVJlY29yZGVyKCk7XG4gICAgfVxuXG4gICAgbG9hZEFuZFNob3dWaWRlb0FkKHN1Y2Nlc3NDYWxsYmFjazogKCkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGlmICh0aGlzLm1fdmlkZW9BZCA9PSBudWxsKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCflv6vmiYvlub/lkYrop4bpopHnu4Tku7bkuI3lrZjlnKgnKTtcbiAgICAgICAgICAgIGVycm9yQ2FsbGJhY2sobnVsbCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLm1fdmlkZW9BZC5zaG93KClcbiAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIua/gOWKseinhumikeaSreaUvuaIkOWKn1wiKTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIGxldCBvbkVycm9yID0gKGVycikgPT4ge1xuICAgICAgICAgICAgZXJyb3JDYWxsYmFjayAmJiBlcnJvckNhbGxiYWNrKGVycik7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIua/gOWKseinhumikeaSreaUvuWksei0pTogXCIgKyBKU09OLnN0cmluZ2lmeShlcnIpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMubV92aWRlb0FkLm9uRXJyb3Iob25FcnJvcik7XG5cbiAgICAgICAgbGV0IG9uQ2xvc2UgPSAocmVzKSA9PiB7XG4gICAgICAgICAgICBpZiAocmVzICYmIHJlcy5pc0VuZGVkIHx8IHJlcyA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgLy8g5q2j5bi45pKt5pS+57uT5p2f77yM5Y+v5Lul5LiL5Y+R5ri45oiP5aWW5YqxXG4gICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5r+A5Yqx6KeG6aKR5aWW5Yqx5Zue6LCDOiBcIiArIEpTT04uc3RyaW5naWZ5KHJlcykpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8g5pKt5pS+5Lit6YCU6YCA5Ye677yM5LiN5LiL5Y+R5ri45oiP5aWW5YqxXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLmv4DlirHop4bpopHlhbPpl63lm57osIM6IFwiICsgSlNPTi5zdHJpbmdpZnkocmVzKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm1fdmlkZW9BZC5vZmZDbG9zZShvbkNsb3NlKTtcbiAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLm9mZkVycm9yKG9uRXJyb3IpO1xuICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLm1fdmlkZW9BZC5vbkNsb3NlKG9uQ2xvc2UpO1xuXG4gICAgICAgIC8vLW9sZFxuXG4gICAgICAgIC8vIC8vXG4gICAgICAgIC8vIHRoaXMubV92aWRlb0FkLnNob3coe1xuICAgICAgICAvLyAgICAgc3VjY2VzczogKCkgPT4ge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKFwi5r+A5Yqx6KeG6aKR5pKt5pS+5oiQ5YqfXCIpO1xuICAgICAgICAvLyAgICAgfSxcbiAgICAgICAgLy8gICAgIGZhaWw6IChyZXN1bHQpID0+IHtcbiAgICAgICAgLy8gICAgICAgICBlcnJvckNhbGxiYWNrICYmIGVycm9yQ2FsbGJhY2socmVzdWx0KTtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmxvZyhcIua/gOWKseinhumikeaSreaUvuWksei0pTogXCIgKyBKU09OLnN0cmluZ2lmeShyZXN1bHQpKTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfSk7XG4gICAgICAgIC8vIHRoaXMubV92aWRlb0FkLm9uQ2xvc2UoKHJlc3VsdCkgPT4ge1xuICAgICAgICAvLyAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgIC8vICAgICAvL2NvbnNvbGUubG9nKFwi5r+A5Yqx6KeG6aKR5YWz6Zet5Zue6LCDOiBcIiArIEpTT04uc3RyaW5naWZ5KHJlc3VsdCkpO1xuICAgICAgICAvLyB9KTtcbiAgICAgICAgLy8gdGhpcy5tX3ZpZGVvQWQub25SZXdhcmQoKHJlc3VsdCkgPT4ge1xuICAgICAgICAvLyAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coXCLmv4DlirHop4bpopHlpZblirHlm57osIM6IFwiICsgSlNPTi5zdHJpbmdpZnkocmVzdWx0KSk7XG4gICAgICAgIC8vIH0pO1xuICAgIH1cblxuICAgIGxvZ2luKHBhcmFtczogbG9naW5QYXJhbXMpOiB2b2lkIHtcbiAgICAgICAga3MubG9naW4ocGFyYW1zKTtcbiAgICB9XG5cbiAgICBhdXRob3JpemUocGFyYW1zOiBhdXRob3JpemVQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgcGFyYW1zLnN1Y2Nlc3MgJiYgcGFyYW1zLnN1Y2Nlc3MoKTtcbiAgICB9XG5cblxuICAgIHByaXZhdGUgbV9nYW1lUmVjb3JkVGltZU5vdzogbnVtYmVyID0gMDtcblxuICAgIGdhbWVSZWNvcmRTdGFydChwYXJhbXM6IGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLCBvblN0YXJ0PzogKHJlcykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICAvL2lmICghdGhpcy5pc0hhdmVTaGFyZVZpZGVvKCkpIHJldHVybjtcbiAgICAgICAgdGhpcy5tX2dhbWVSZWNvcmRUaW1lTm93ID0gRGF0ZS5ub3coKTtcbiAgICAgICAgdGhpcy5tX2dhbWVSZWNvcmRWaWRlb1VybCA9IG51bGw7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLm9uKFwic3RhcnRcIiwgKHJlcykgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ2tzIOW9leWxj+W8gOWniycsIHJlcyk7XG4gICAgICAgICAgICBvblN0YXJ0ICYmIG9uU3RhcnQocmVzKTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLm9uKFwic3RvcFwiLCAocmVzOiBhbnkpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdrcyDlvZXlsY/nu5PmnZ8nLCByZXMudmlkZW9JRCk7XG4gICAgICAgICAgICB0aGlzLm1fZ2FtZVJlY29yZFZpZGVvVXJsID0gcmVzLnZpZGVvSUQ7XG5cbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLm9uKFwiZXJyb3JcIiwgKHJlczogYW55KSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygna3Mg5b2V5bGP6ZSZ6K+vIDonLCByZXMuY29kZSwgXCItXCIsIHJlcy5tc2cpO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5tX2dhbWVSZWNvcmRlck1hbmFnZXIuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBnYW1lUmVjb3JkU3RvcCgpOiBib29sZWFuIHtcbiAgICAgICAgLy9pZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSByZXR1cm47XG4gICAgICAgIC8vIGlmIChEYXRlLm5vdygpIC0gdGhpcy5tX2dhbWVSZWNvcmRUaW1lTm93IDwgMzUwMCkge1xuICAgICAgICAvLyAgICAgcmV0dXJuO1xuICAgICAgICAvLyB9XG4gICAgICAgIHRoaXMuY2FuU2hhcmUgPSB0cnVlO1xuICAgICAgICB0aGlzLm1fZ2FtZVJlY29yZGVyTWFuYWdlci5zdG9wKCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHNoYXJlR2FtZVJlY29yZFZpZGVvKHN1Y2Nlc3NDYj86ICgpID0+IHZvaWQsIGZhaWxDYj86IChlPykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSB7XG4gICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLkuI3og73ph43lpI3liIbkuqtcIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLyoqKirms6jmhI/vvJrmsqHmnIl2aWRlb0lE5pe25LiN5Y+v5bGV56S65YiG5Lqr5b2V5bGP5oyJ6ZKu77yM5a6h5qC45Lya6L+H5q2kY2FzZSoqKiovXG4gICAgICAgIC8qKioq5rWL6K+V5pa55rOV77ya54K55Ye75Y+z5LiK6KeSXCIuLi5cIuaMiemSruaJk+W8gOiuvue9rumhtemdou+8jOWFs+mXreW9leWxj+W8gOWFs++8jOW9leWxj+S4jeS8muS6p+eUn3ZpZGVvSUQqKioqL1xuICAgICAgICBpZiAodGhpcy5tX2dhbWVSZWNvcmRWaWRlb1VybCA9PSBudWxsKSB7XG4gICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLlvZXlsY/lpLHotKXvvIzkuI3og73liIbkuqtcIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tX2dhbWVSZWNvcmRlck1hbmFnZXIucHVibGlzaFZpZGVvKHtcbiAgICAgICAgICAgIHZpZGVvOiB0aGlzLm1fZ2FtZVJlY29yZFZpZGVvVXJsLFxuICAgICAgICAgICAgY2FsbGJhY2s6IChlcnJvcikgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChlcnJvciAhPSBudWxsICYmIGVycm9yICE9IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWIhuS6q+W9leWxj+Wksei0pTogXCIgKyBKU09OLnN0cmluZ2lmeShlcnJvciksIGVycm9yLmNvZGUpO1xuICAgICAgICAgICAgICAgICAgICBzd2l0Y2ggKGVycm9yLmNvZGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhc2UgMDpcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhc2UgLTEwMDE4OlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIueUqOaIt+WPlua2iOW9leWxj1wiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZmFpbENiICYmIGZhaWxDYigpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5jYW5TaGFyZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5YiG5Lqr5b2V5bGP5oiQ5YqfXCIpO1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYiAmJiBzdWNjZXNzQ2IoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIC8vIC1vbGRcbiAgICAgICAgLy8gdGhpcy5tX2dhbWVSZWNvcmRlck1hbmFnZXIucHVibGlzaFZpZGVvKHtcbiAgICAgICAgLy8gICAgIGNhbGxiYWNrOiAoZXJyb3IpID0+IHtcbiAgICAgICAgLy8gICAgICAgICBpZiAoZXJyb3IgIT0gbnVsbCAmJiBlcnJvciAhPSB1bmRlZmluZWQpIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgY29uc29sZS5sb2coXCLliIbkuqvlvZXlsY/lpLHotKU6IFwiICsgSlNPTi5zdHJpbmdpZnkoZXJyb3IpLCBlcnJvci5jb2RlKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgc3dpdGNoIChlcnJvci5jb2RlKSB7XG4gICAgICAgIC8vICAgICAgICAgICAgICAgICBjYXNlIDA6XG4gICAgICAgIC8vICAgICAgICAgICAgICAgICBjYXNlIC0xMDAxODpcbiAgICAgICAgLy8gICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLnlKjmiLflj5bmtojlvZXlsY9cIik7XG4gICAgICAgIC8vICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIC8vICAgICAgICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAvLyAgICAgICAgICAgICAgICAgICAgIGZhaWxDYiAmJiBmYWlsQ2IoKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgLy8gICAgICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgIC8vICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgIHRoaXMuY2FuU2hhcmUgPSBmYWxzZTtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmxvZyhcIuWIhuS6q+W9leWxj+aIkOWKn1wiKTtcbiAgICAgICAgLy8gICAgICAgICBzdWNjZXNzQ2IgJiYgc3VjY2Vzc0NiKCk7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vIH0pO1xuICAgIH1cblxuICAgIC8qKnByb2R1Y3Rpb24gICAg57q/5LiK54mIXG4gICAgIGRldmVsb3BtZW50ICAgIOa1i+ivleeJiFxuICAgICBwcmV2aWV3ICAgIOmihOiniOeJiFxuICAgICAqICovXG4gICAgaXNQcm9kdWN0aW9uKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4ga3MuZW52LlZFUlNJT04gPT0gJ3Byb2R1Y3Rpb24nO1xuICAgIH1cblxuICAgIGlzSGF2ZVNoYXJlVmlkZW8oKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiB0aGlzLmNhblNoYXJlO1xuICAgIH1cblxuICAgIC8v5Yik5pat5piv5ZCm5ZCI5rOVQVBQLUlEXG4gICAgdmFsaWRBcHBJZCgpOiB2b2lkIHtcbiAgICAgICAgLy8ga3Mub25TaG93KChyZXM6IHsgcXVlcnksIHJlZmVyZXJJbmZvOiB7IGFwcElkOiBzdHJpbmcsIGV4dHJhRGF0YToge30gfSB9KSA9PiB7XG4gICAgICAgIC8vICAgICBpZiAocmVzLnJlZmVyZXJJbmZvLmFwcElkICE9IHRoaXMubV9hcHBJZCkge1xuICAgICAgICAvLyAgICAgICAgIGNjLmdhbWUuZW5kKCk7XG4gICAgICAgIC8vICAgICAgICAgdGhyb3cgJ+mdnuazleebl+eUqOatpOeoi+W6j+WwhuWPl+WIsOazleW+i+WItuijgSc7XG4gICAgICAgIC8vICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKCdrcyBBUFAtSUQg5o6I5p2D5oiQ5YqfJyk7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vIH0pO1xuICAgIH1cblxuICAgIHJlcG9ydEFuYWx5dGljcyhFdmVudEtleTogc3RyaW5nLCBkYXRhOiBhbnkpOiB2b2lkIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgICBjb25zb2xlLmxvZyhcImtzIOWPkemAgeWfi+eCuVwiLCBFdmVudEtleSwgSlNPTi5zdHJpbmdpZnkoZGF0YSkpXG4gICAgICAgIGtzLnJlcG9ydEFuYWx5dGljcyhFdmVudEtleSwgZGF0YSk7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCdrcyDlj5HpgIHln4vngrknLCBhbmFseXRpY3MuZ2V0S2V5KCksIGFuYWx5dGljcy5nZXRPYmooKSk7XG4gICAgICAgIC8vIGtzLnJlcG9ydEFuYWx5dGljcyhhbmFseXRpY3MuZ2V0S2V5KCksIGFuYWx5dGljcy5nZXRPYmooKSk7XG4gICAgICAgIC8vIGtzLnJlcG9ydEFuYWx5dGljcygnbG9va1ZpZGVvJywge1xuICAgICAgICAvLyAgICAgc3JjOiAnc2V0X3ZhbHVlJyxcbiAgICAgICAgLy8gfSk7XG4gICAgfVxuXG4gICAgY2xlYXJNZW1vcnkoKTogdm9pZCB7XG5cbiAgICB9XG5cbiAgICBzaGFyZUFwcE1lc3NhZ2UoYXJnczogYW55KTogdm9pZCB7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGNyZWF0ZVJld2FyZGVkVmlkZW9BZChwYXJhbToga3NSZXdhcmRlZFZpZGVvQWRQYXJhbSkge1xuICAgICAgICB0aGlzLm1fdmlkZW9BZCA9IGtzLmNyZWF0ZVJld2FyZGVkVmlkZW9BZChwYXJhbSk7XG4gICAgfVxuXG4gICAgUGxheUxhc3RSZWNvcmRTb3VuZChzY2FsZT86IG51bWJlciwgc3VjY2Vzc0NiPzogKCkgPT4gdm9pZCwgZXJyb3JDYj86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBTdGFydFJlY29yZFNvdW5kKCk6IHZvaWQge1xuICAgIH1cblxuICAgIFN0b3BSZWNvcmRTb3VuZChzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgYWRkU2hvcnRjdXQoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUodW5kZWZpbmVkKTtcbiAgICB9XG5cbiAgICBjcmVhdGVNb3JlR2FtZUJ0bigpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBkcmF3VXJsSW1hZ2UodXJsOiBzdHJpbmcsIG92ZXJDYjogKHNwZjogY2MuU3ByaXRlRnJhbWUpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBnZXRTaGFyZVZpZGVvUmFuayhzb3J0VHlwZTogU0hBUkVfVklERU9fU09SVF9UWVBFLCBzdWNjZXNzQ2I6IChkYXRhOiBTaGFyZVZpZGVvUmFua0RldGFpbFtdKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgaGlkZUJhbm5lcigpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBvcGVyYXRlR2FtZUxpdmUoKTogdm9pZCB7XG4gICAgfVxuXG4gICAgcmVwb3J0QWRDbGlja05hdGl2ZUFkKCk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dBZGRGYXZvcml0ZUd1aWRlKHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQsIGZhaWxDYWxsYmFjaz86ICgpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc2hvd0Jhbm5lckFEKG5vZGU6IGNjLk5vZGUsIHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQsIGVycm9yQ2FsbGJhY2s/OiAoZXJyb3I6IGFueSkgPT4gdm9pZCwgb25DbG9zZUNhbGxCYWNrPzogKCkgPT4gdm9pZCwgc2V0QmFubmVyUG9zaXRpb24/OiAoeyBzY3JlZW5XaWR0aCwgc2NyZWVuSGVpZ2h0IH06IHsgc2NyZWVuV2lkdGg6IGFueTsgc2NyZWVuSGVpZ2h0OiBhbnkgfSkgPT4gY2MuVmVjMik6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dJbnRlcnN0aXRpYWxBZChvbkFkQ2xvc2U6ICgpID0+IHZvaWQsIG9uRmFpbGVkOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc2hvd05hdGl2ZUFkKHN1Y2Nlc3NDYWxsYmFjazogKGE6IEFycmF5PGFueT4pID0+IHZvaWQsIGVycm9yQ2FsbGJhY2s6IChlcnJvcjogYW55KSA9PiB2b2lkLCBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dWaWRlbyh2aWRlb1VybDogc3RyaW5nKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc3Vic2NyaWJlTWVzc2FnZShzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBmYWlsQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIGRyYXdIZWFkKGhlYWRVcmw6IHN0cmluZyk6IFByb21pc2U8Y2MuU3ByaXRlRnJhbWU+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSh1bmRlZmluZWQpO1xuICAgIH1cblxuICAgIGZ1bGxTY3JlZW5WaWRlbygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSh1bmRlZmluZWQpO1xuICAgIH1cbn0iXX0=