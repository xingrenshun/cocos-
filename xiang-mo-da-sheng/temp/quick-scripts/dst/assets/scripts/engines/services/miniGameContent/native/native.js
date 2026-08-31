
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/native/native.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8bc0erOHapBNL45QQzX39t9', 'native');
// scripts/engines/services/miniGameContent/native/native.ts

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
//
// window['lookOverF'] = null;
// export function androidCallVideoOver(){
//     window['lookOverF']  && window['lookOverF'] ();
// }
var NativeApi = /** @class */ (function (_super) {
    __extends(NativeApi, _super);
    function NativeApi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_appId = '205615';
        _this.m_secret = '';
        _this.m_adUnitId = '945669906';
        return _this;
    }
    NativeApi.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        console.error('#23102559 未实现跳转');
    };
    NativeApi.prototype.drawHead = function (headUrl) {
        return Promise.resolve(undefined);
    };
    NativeApi.prototype.fullScreenVideo = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                //
                switch (cc.sys.os) {
                    case cc.sys.OS_ANDROID: {
                        return [2 /*return*/, Promise.resolve()];
                    }
                    case cc.sys.OS_IOS: {
                        console.log('cocos SDK 调用苹果 全屏视频');
                        //苹果代码并没有使用此ID
                        return [2 /*return*/, new Promise(function (resolve) {
                                //@ts-ignore
                                jsb.reflection.callStaticMethod('RootViewController', 'loadFullScreenVideo');
                                resolve();
                            })];
                    }
                    default: {
                        return [2 /*return*/, Promise.resolve()];
                    }
                }
                return [2 /*return*/];
            });
        });
    };
    NativeApi.prototype.commitRank = function (rankId, score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    NativeApi.prototype.showRank = function (rankId) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    NativeApi.prototype.LocalInBlockCityList = function () {
        return false;
    };
    NativeApi.prototype.vibrate = function (type) {
    };
    NativeApi.prototype.showBannerAD = function (node, successCallback, errorCallback, onCloseCallBack, setBannerPosition) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.hideBanner = function () {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.showInterstitialAd = function (onAdClose, onFailed) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.showNativeAd = function (successCallback, errorCallback, completeCallback) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.reportAdClickNativeAd = function () {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.createMoreGameBtn = function () {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.addShortcut = function () {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.operateGameLive = function () {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.getShareVideoRank = function (sortType, successCb) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.drawUrlImage = function (url, overCb) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.showVideo = function (videoUrl) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.subscribeMessage = function (successCallback, failCallback, completeCallback) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.StartRecordSound = function () {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.StopRecordSound = function (successCallback) {
        throw new Error("Method not implemented.");
    };
    NativeApi.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
        throw new Error("Method not implemented.");
    };
    NativeApi.getRandNameAndUrl = function () {
        var user = {
            nickName: "\u96F6\u4E00\u4FA0",
            avatarUrl: null,
            language: 'ch',
            gender: 0,
            country: '中国',
            province: '',
            city: '',
        };
        return user;
    };
    ;
    NativeApi.prototype.validAppId = function () {
    };
    NativeApi.prototype.getUserInfo = function (params) {
        params.success && params.success({ userInfo: NativeApi.getRandNameAndUrl() });
    };
    NativeApi.prototype.showToast = function (params) {
        // O1HD.getManagers().uiMgr.showMessageBox(params.title);
    };
    NativeApi.prototype.showLoading = function (params) {
        console.log('h5 显示进度', params);
    };
    NativeApi.prototype.hideLoading = function () {
        console.log('h5 隐藏进度');
    };
    NativeApi.prototype.preCreateUnits = function () {
        // console.log(DEEP_NEXT_SPLIT, 'h5 预先创建');
    };
    NativeApi.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback) {
        //
        switch (cc.sys.os) {
            case cc.sys.OS_ANDROID: {
                // 调用 hello 方法
                // completeCallback && completeCallback();
                // window['lookOverF'] = completeCallback;
                jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "loadRewardingAd", "(Ljava/lang/String;)V", "native.androidCallVideoOver()");
                // cc.game.pause();
                // O1HD.getManagers().uiMgr.showLoading('正在加载视频');
                var dr_1 = setInterval(function () {
                    //@ts-ignore
                    var okNumber = jsb.reflection.callStaticMethod('org/cocos2dx/javascript/AppActivity', 'getAdWatchFlag', "(Ljava/lang/String;)I", "test");
                    console.log('cocos SDK 广告结果', okNumber);
                    if (okNumber == 1) {
                        clearInterval(dr_1);
                        // O1HD.getManagers().uiMgr.hideLoading();
                        // cc.game.resume();
                        //
                        successCallback && successCallback();
                        completeCallback && completeCallback();
                    }
                }, 100);
                break;
            }
            case cc.sys.OS_IOS: {
                console.log('cocos SDK 调用苹果激励视频', this.m_adUnitId);
                //苹果代码并没有使用此ID
                jsb.reflection.callStaticMethod('RootViewController', 'loadRewardVideo:', this.m_adUnitId);
                // cc.game.pause();
                // O1HD.getManagers().uiMgr.showLoading('正在加载视频');
                var dr_2 = setInterval(function () {
                    //@ts-ignore
                    var okNumber = jsb.reflection.callStaticMethod('RootViewController', 'getRewardLookOver');
                    console.log('cocos SDK 广告结果', okNumber);
                    if (okNumber) {
                        clearInterval(dr_2);
                        // O1HD.getManagers().uiMgr.hideLoading();
                        // cc.game.resume();
                        //
                        successCallback && successCallback();
                        completeCallback && completeCallback();
                    }
                }, 100);
                break;
            }
            default: {
                successCallback && successCallback();
                completeCallback && completeCallback();
                break;
            }
        }
    };
    NativeApi.prototype.authorize = function (params) {
        params.success && params.success();
    };
    NativeApi.prototype.login = function (params) {
        params.success && params.success({ code: null });
    };
    NativeApi.prototype.gameRecordStart = function (params, onStart) {
        console.log('h5 录屏start');
        onStart && onStart(null);
    };
    NativeApi.prototype.gameRecordStop = function () {
        console.log('h5 录屏stop');
        return true;
    };
    NativeApi.prototype.shareGameRecordVideo = function (successCb, failCb) {
        console.log('h5 分享录屏');
    };
    NativeApi.prototype.isProduction = function () {
        if (cc.sys.isMobile) {
            return true;
        }
        return false;
    };
    NativeApi.prototype.isHaveShareVideo = function () {
        return false;
    };
    NativeApi.prototype.reportAnalytics = function (EventKey, data) {
        // console.log('native 发送埋', analytics.getKey(), analytics.getObj());
        switch (cc.sys.os) {
            case cc.sys.OS_ANDROID: {
                // jsb.reflection.callStaticMethod("org/cocos2dx/javascript/AppActivity", "eventListener", "(Ljava/lang/String;Ljava/lang/String;)V", analytics.getKey(), analytics.getObj().src);
                // jsb.reflection.callStaticMethod('RootViewController', 'reportAnalytics:valueString:', analytics.getKey(), analytics.getObj().src);
                break;
            }
            case cc.sys.OS_IOS: {
                // console.log('cocos SDK 调用苹果', analytics.getKey(), analytics.getObj().src);
                // jsb.reflection.callStaticMethod('RootViewController', 'reportAnalytics:valueString:', analytics.getKey(), analytics.getObj().src);
                break;
            }
            default: {
                break;
            }
        }
        return;
    };
    NativeApi.prototype.clearMemory = function () {
    };
    NativeApi.prototype.shareAppMessage = function (args) {
        // O1HD.getManagers().uiMgr.showMessageBox('分享请从微信小游戏进入');
    };
    NativeApi.prototype.showModal = function (params) {
    };
    return NativeApi;
}(miniApp_1.default));
exports.default = NativeApi;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcbmF0aXZlXFxuYXRpdmUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsc0NBU29CO0FBS3BCLEVBQUU7QUFDRiw4QkFBOEI7QUFDOUIsMENBQTBDO0FBQzFDLHNEQUFzRDtBQUN0RCxJQUFJO0FBRUo7SUFBdUMsNkJBQU87SUFBOUM7UUFBQSxxRUEyUUM7UUEvSmEsYUFBTyxHQUFXLFFBQVEsQ0FBQztRQUMzQixjQUFRLEdBQVcsRUFBRSxDQUFDO1FBQ3RCLGdCQUFVLEdBQVcsV0FBVyxDQUFDOztJQTZKL0MsQ0FBQztJQTFRRyxzQ0FBa0IsR0FBbEIsVUFBbUIsS0FBYSxFQUFFLGVBQTRCLEVBQUUsWUFBeUI7UUFDckYsT0FBTyxDQUFDLEtBQUssQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO0lBQ3JDLENBQUM7SUFFRCw0QkFBUSxHQUFSLFVBQVMsT0FBZTtRQUNwQixPQUFPLE9BQU8sQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLENBQUM7SUFDdEMsQ0FBQztJQUNLLG1DQUFlLEdBQXJCO3VDQUF5QixPQUFPOztnQkFDNUIsRUFBRTtnQkFDRixRQUFRLEVBQUUsQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFO29CQUNmLEtBQUssRUFBRSxDQUFDLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQzt3QkFDcEIsc0JBQU8sT0FBTyxDQUFDLE9BQU8sRUFBRSxFQUFDO3FCQUM1QjtvQkFDRCxLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsTUFBTSxDQUFDLENBQUM7d0JBQ2hCLE9BQU8sQ0FBQyxHQUFHLENBQUMscUJBQXFCLENBQUMsQ0FBQzt3QkFDbkMsY0FBYzt3QkFDZCxzQkFBTyxJQUFJLE9BQU8sQ0FBQyxVQUFBLE9BQU87Z0NBQ3RCLFlBQVk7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LEdBQUcsQ0FBQyxTQUFTLENBQUMsQ0FBQztJQUMzQixDQUFDO0lBRUQsZ0NBQVksR0FBWjtRQUNJLElBQUksRUFBRSxDQUFDLEdBQUcsQ0FBQyxRQUFRLEVBQUU7WUFDakIsT0FBTyxJQUFJLENBQUM7U0FDZjtRQUNELE9BQU8sS0FBSyxDQUFDO0lBQ2pCLENBQUM7SUFFRCxvQ0FBZ0IsR0FBaEI7UUFDSSxPQUFPLEtBQUssQ0FBQztJQUNqQixDQUFDO0lBRUQsbUNBQWUsR0FBZixVQUFnQixRQUFnQixFQUFFLElBQVM7UUFDdkMscUVBQXFFO1FBQ3JFLFFBQVEsRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEVBQUU7WUFDZixLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDLENBQUM7Z0JBQ3BCLGtMQUFrTDtnQkFDbEwscUlBQXFJO2dCQUNySSxNQUFNO2FBQ1Q7WUFDRCxLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsTUFBTSxDQUFDLENBQUM7Z0JBQ2hCLDZFQUE2RTtnQkFDN0UscUlBQXFJO2dCQUNySSxNQUFNO2FBQ1Q7WUFDRCxPQUFPLENBQUMsQ0FBQztnQkFDTCxNQUFNO2FBQ1Q7U0FDSjtRQUNELE9BQU87SUFDWCxDQUFDO0lBRUQsK0JBQVcsR0FBWDtJQUVBLENBQUM7SUFFRCxtQ0FBZSxHQUFmLFVBQWdCLElBQVM7UUFDckIsMERBQTBEO0lBQzlELENBQUM7SUFFRCw2QkFBUyxHQUFULFVBQVUsTUFBbUI7SUFDN0IsQ0FBQztJQUNMLGdCQUFDO0FBQUQsQ0EzUUEsQUEyUUMsQ0EzUXNDLGlCQUFPLEdBMlE3QyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtaW5pQXBwLCB7XG4gICAgYW5hbHl0aWNzQmFzZSxcbiAgICBhdXRob3JpemVQYXJhbXMsXG4gICAgZ2FtZVJlY29yZGVyU3RhcnRQYXJhbXMsXG4gICAgZ2V0VXNlckluZm9QYXJhbXMsXG4gICAgbG9hZFBhcmFtcyxcbiAgICBsb2dpblBhcmFtcywgTW9kYWxQYXJhbXMsIFNIQVJFX1ZJREVPX1NPUlRfVFlQRSwgU2hhcmVWaWRlb1JhbmtEZXRhaWwsXG4gICAgdG9hc3RQYXJhbXMsXG4gICAgVXNlckluZm9cbn0gZnJvbSBcIi4uL21pbmlBcHBcIjtcbmltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi8uLi9nYW1lRW5naW5lXCI7XG5pbXBvcnQgeyBERUVQX05FWFRfU1BMSVQgfSBmcm9tIFwiLi4vLi4vLi4vY29uZmlncy9sb2dDb25maWdcIjtcbmltcG9ydCB7IGRhdGFGaWVsZCB9IGZyb20gXCIuLi9kYXRhRmllbGRcIjtcblxuLy9cbi8vIHdpbmRvd1snbG9va092ZXJGJ10gPSBudWxsO1xuLy8gZXhwb3J0IGZ1bmN0aW9uIGFuZHJvaWRDYWxsVmlkZW9PdmVyKCl7XG4vLyAgICAgd2luZG93Wydsb29rT3ZlckYnXSAgJiYgd2luZG93Wydsb29rT3ZlckYnXSAoKTtcbi8vIH1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTmF0aXZlQXBpIGV4dGVuZHMgbWluaUFwcCB7XG4gICAgbmF2aWdhdGVUb01pbmlHYW1lKGFwcElkOiBzdHJpbmcsIHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQsIGZhaWxDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5lcnJvcignIzIzMTAyNTU5IOacquWunueOsOi3s+i9rCcpO1xuICAgIH1cblxuICAgIGRyYXdIZWFkKGhlYWRVcmw6IHN0cmluZyk6IFByb21pc2U8Y2MuU3ByaXRlRnJhbWU+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSh1bmRlZmluZWQpO1xuICAgIH1cbiAgICBhc3luYyBmdWxsU2NyZWVuVmlkZW8oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIC8vXG4gICAgICAgIHN3aXRjaCAoY2Muc3lzLm9zKSB7XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5PU19BTkRST0lEOiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuT1NfSU9TOiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ2NvY29zIFNESyDosIPnlKjoi7nmnpwg5YWo5bGP6KeG6aKRJyk7XG4gICAgICAgICAgICAgICAgLy/oi7nmnpzku6PnoIHlubbmsqHmnInkvb/nlKjmraRJRFxuICAgICAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShyZXNvbHZlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgLy9AdHMtaWdub3JlXG4gICAgICAgICAgICAgICAgICAgIGpzYi5yZWZsZWN0aW9uLmNhbGxTdGF0aWNNZXRob2QoJ1Jvb3RWaWV3Q29udHJvbGxlcicsICdsb2FkRnVsbFNjcmVlblZpZGVvJyk7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgYXN5bmMgY29tbWl0UmFuayhyYW5rSWQ6IGRhdGFGaWVsZC5SQU5LX0lELCBzY29yZTogbnVtYmVyKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgIH1cblxuICAgIGFzeW5jIHNob3dSYW5rKHJhbmtJZDogZGF0YUZpZWxkLlJBTktfSUQpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmYWxzZSk7XG4gICAgfVxuXG4gICAgTG9jYWxJbkJsb2NrQ2l0eUxpc3QoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB2aWJyYXRlKHR5cGUpOiB2b2lkIHtcblxuICAgIH1cblxuICAgIHNob3dCYW5uZXJBRChub2RlOiBjYy5Ob2RlLCBzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBlcnJvckNhbGxiYWNrPzogKGVycm9yOiBhbnkpID0+IHZvaWQsIG9uQ2xvc2VDYWxsQmFjaz86ICgpID0+IHZvaWQsIHNldEJhbm5lclBvc2l0aW9uPzogKHsgc2NyZWVuV2lkdGgsIHNjcmVlbkhlaWdodCB9OiB7IHNjcmVlbldpZHRoOiBhbnk7IHNjcmVlbkhlaWdodDogYW55OyB9KSA9PiBjYy5WZWMyKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIGhpZGVCYW5uZXIoKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHNob3dJbnRlcnN0aXRpYWxBZChvbkFkQ2xvc2U6ICgpID0+IHZvaWQsIG9uRmFpbGVkOiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHNob3dOYXRpdmVBZChzdWNjZXNzQ2FsbGJhY2s6IChhOiBhbnlbXSkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHJlcG9ydEFkQ2xpY2tOYXRpdmVBZCgpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgY3JlYXRlTW9yZUdhbWVCdG4oKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIGFkZFNob3J0Y3V0KCk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJNZXRob2Qgbm90IGltcGxlbWVudGVkLlwiKTtcbiAgICB9XG5cbiAgICBvcGVyYXRlR2FtZUxpdmUoKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIGdldFNoYXJlVmlkZW9SYW5rKHNvcnRUeXBlOiBTSEFSRV9WSURFT19TT1JUX1RZUEUsIHN1Y2Nlc3NDYjogKGRhdGE6IFNoYXJlVmlkZW9SYW5rRGV0YWlsW10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgZHJhd1VybEltYWdlKHVybDogc3RyaW5nLCBvdmVyQ2I6IChzcGY6IGNjLlNwcml0ZUZyYW1lKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHNob3dWaWRlbyh2aWRlb1VybDogc3RyaW5nKTogdm9pZCB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHN1YnNjcmliZU1lc3NhZ2Uoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgc2hvd0FkZEZhdm9yaXRlR3VpZGUoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgU3RhcnRSZWNvcmRTb3VuZCgpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgU3RvcFJlY29yZFNvdW5kKHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgUGxheUxhc3RSZWNvcmRTb3VuZChzY2FsZT86IG51bWJlciwgc3VjY2Vzc0NiPzogKCkgPT4gdm9pZCwgZXJyb3JDYj86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG1fYXBwSWQ6IHN0cmluZyA9ICcyMDU2MTUnO1xuICAgIHByb3RlY3RlZCBtX3NlY3JldDogc3RyaW5nID0gJyc7XG4gICAgcHJvdGVjdGVkIG1fYWRVbml0SWQ6IHN0cmluZyA9ICc5NDU2Njk5MDYnO1xuXG4gICAgc3RhdGljIGdldFJhbmROYW1lQW5kVXJsKCk6IFVzZXJJbmZvIHtcbiAgICAgICAgbGV0IHVzZXI6IFVzZXJJbmZvID0ge1xuICAgICAgICAgICAgbmlja05hbWU6IGDpm7bkuIDkvqBgLC8v5L6g5a6iJHtkYXRhX2NvbnRyb2wuZ2V0UmFuZElkKDYpfVxuICAgICAgICAgICAgYXZhdGFyVXJsOiBudWxsLFxuICAgICAgICAgICAgbGFuZ3VhZ2U6ICdjaCcsXG4gICAgICAgICAgICBnZW5kZXI6IDAsXG4gICAgICAgICAgICBjb3VudHJ5OiAn5Lit5Zu9JywgICAgICAgIC8v55So5oi35omA5Zyo5Zu95a62XG4gICAgICAgICAgICBwcm92aW5jZTogJycsICAgICAgICAvL+eUqOaIt+aJgOWcqOecgeS7vVxuICAgICAgICAgICAgY2l0eTogJycsICAgICAgICAgICAgLy/nlKjmiLfmiYDlnKjln47luIJcbiAgICAgICAgfTtcblxuICAgICAgICByZXR1cm4gdXNlcjtcbiAgICB9O1xuXG4gICAgdmFsaWRBcHBJZCgpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBnZXRVc2VySW5mbyhwYXJhbXM6IGdldFVzZXJJbmZvUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHBhcmFtcy5zdWNjZXNzICYmIHBhcmFtcy5zdWNjZXNzKHsgdXNlckluZm86IE5hdGl2ZUFwaS5nZXRSYW5kTmFtZUFuZFVybCgpIH0pO1xuICAgIH1cblxuICAgIHNob3dUb2FzdChwYXJhbXM6IHRvYXN0UGFyYW1zKTogdm9pZCB7XG4gICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS51aU1nci5zaG93TWVzc2FnZUJveChwYXJhbXMudGl0bGUpO1xuICAgIH1cblxuICAgIHNob3dMb2FkaW5nKHBhcmFtczogbG9hZFBhcmFtcyk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5pi+56S66L+b5bqmJywgcGFyYW1zKTtcbiAgICB9XG5cbiAgICBoaWRlTG9hZGluZygpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5sb2coJ2g1IOmakOiXj+i/m+W6picpO1xuICAgIH1cblxuICAgIHByZUNyZWF0ZVVuaXRzKCk6IHZvaWQge1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhERUVQX05FWFRfU1BMSVQsICdoNSDpooTlhYjliJvlu7onKTtcbiAgICB9XG5cbiAgICBsb2FkQW5kU2hvd1ZpZGVvQWQoc3VjY2Vzc0NhbGxiYWNrOiAoKSA9PiB2b2lkLCBlcnJvckNhbGxiYWNrOiAoZXJyb3I6IGFueSkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgLy9cbiAgICAgICAgc3dpdGNoIChjYy5zeXMub3MpIHtcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLk9TX0FORFJPSUQ6IHtcbiAgICAgICAgICAgICAgICAvLyDosIPnlKggaGVsbG8g5pa55rOVXG4gICAgICAgICAgICAgICAgLy8gY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgLy8gd2luZG93Wydsb29rT3ZlckYnXSA9IGNvbXBsZXRlQ2FsbGJhY2s7XG4gICAgICAgICAgICAgICAganNiLnJlZmxlY3Rpb24uY2FsbFN0YXRpY01ldGhvZChcIm9yZy9jb2NvczJkeC9qYXZhc2NyaXB0L0FwcEFjdGl2aXR5XCIsIFwibG9hZFJld2FyZGluZ0FkXCIsIFwiKExqYXZhL2xhbmcvU3RyaW5nOylWXCIsIFwibmF0aXZlLmFuZHJvaWRDYWxsVmlkZW9PdmVyKClcIik7XG4gICAgICAgICAgICAgICAgLy8gY2MuZ2FtZS5wYXVzZSgpO1xuICAgICAgICAgICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS51aU1nci5zaG93TG9hZGluZygn5q2j5Zyo5Yqg6L296KeG6aKRJyk7XG4gICAgICAgICAgICAgICAgbGV0IGRyID0gc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAvL0B0cy1pZ25vcmVcbiAgICAgICAgICAgICAgICAgICAgbGV0IG9rTnVtYmVyID0ganNiLnJlZmxlY3Rpb24uY2FsbFN0YXRpY01ldGhvZCgnb3JnL2NvY29zMmR4L2phdmFzY3JpcHQvQXBwQWN0aXZpdHknLCAnZ2V0QWRXYXRjaEZsYWcnLCBcIihMamF2YS9sYW5nL1N0cmluZzspSVwiLCBcInRlc3RcIik7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdjb2NvcyBTREsg5bm/5ZGK57uT5p6cJywgb2tOdW1iZXIpO1xuICAgICAgICAgICAgICAgICAgICBpZiAob2tOdW1iZXIgPT0gMSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChkcik7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkudWlNZ3IuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIGNjLmdhbWUucmVzdW1lKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9LCAxMDApO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuT1NfSU9TOiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ2NvY29zIFNESyDosIPnlKjoi7nmnpzmv4DlirHop4bpopEnLCB0aGlzLm1fYWRVbml0SWQpO1xuICAgICAgICAgICAgICAgIC8v6Iu55p6c5Luj56CB5bm25rKh5pyJ5L2/55So5q2kSURcbiAgICAgICAgICAgICAgICBqc2IucmVmbGVjdGlvbi5jYWxsU3RhdGljTWV0aG9kKCdSb290Vmlld0NvbnRyb2xsZXInLCAnbG9hZFJld2FyZFZpZGVvOicsIHRoaXMubV9hZFVuaXRJZCk7XG4gICAgICAgICAgICAgICAgLy8gY2MuZ2FtZS5wYXVzZSgpO1xuICAgICAgICAgICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS51aU1nci5zaG93TG9hZGluZygn5q2j5Zyo5Yqg6L296KeG6aKRJyk7XG4gICAgICAgICAgICAgICAgbGV0IGRyID0gc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAvL0B0cy1pZ25vcmVcbiAgICAgICAgICAgICAgICAgICAgbGV0IG9rTnVtYmVyID0ganNiLnJlZmxlY3Rpb24uY2FsbFN0YXRpY01ldGhvZCgnUm9vdFZpZXdDb250cm9sbGVyJywgJ2dldFJld2FyZExvb2tPdmVyJyk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdjb2NvcyBTREsg5bm/5ZGK57uT5p6cJywgb2tOdW1iZXIpO1xuICAgICAgICAgICAgICAgICAgICBpZiAob2tOdW1iZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsZWFySW50ZXJ2YWwoZHIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNYW5hZ2VycygpLnVpTWdyLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBjYy5nYW1lLnJlc3VtZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjayAmJiBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSwgMTAwKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2sgJiYgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhdXRob3JpemUocGFyYW1zOiBhdXRob3JpemVQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgcGFyYW1zLnN1Y2Nlc3MgJiYgcGFyYW1zLnN1Y2Nlc3MoKTtcbiAgICB9XG5cbiAgICBsb2dpbihwYXJhbXM6IGxvZ2luUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHBhcmFtcy5zdWNjZXNzICYmIHBhcmFtcy5zdWNjZXNzKHsgY29kZTogbnVsbCB9KTtcbiAgICB9XG5cblxuICAgIGdhbWVSZWNvcmRTdGFydChwYXJhbXM6IGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLCBvblN0YXJ0PzogKHJlcykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5b2V5bGPc3RhcnQnKTtcbiAgICAgICAgb25TdGFydCAmJiBvblN0YXJ0KG51bGwpO1xuICAgIH1cblxuICAgIGdhbWVSZWNvcmRTdG9wKCk6IGJvb2xlYW4ge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5b2V5bGPc3RvcCcpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBzaGFyZUdhbWVSZWNvcmRWaWRlbyhzdWNjZXNzQ2I/OiAoKSA9PiB2b2lkLCBmYWlsQ2I/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGNvbnNvbGUubG9nKCdoNSDliIbkuqvlvZXlsY8nKTtcbiAgICB9XG5cbiAgICBpc1Byb2R1Y3Rpb24oKTogYm9vbGVhbiB7XG4gICAgICAgIGlmIChjYy5zeXMuaXNNb2JpbGUpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBpc0hhdmVTaGFyZVZpZGVvKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgcmVwb3J0QW5hbHl0aWNzKEV2ZW50S2V5OiBzdHJpbmcsIGRhdGE6IGFueSk6IHZvaWQge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnbmF0aXZlIOWPkemAgeWfiycsIGFuYWx5dGljcy5nZXRLZXkoKSwgYW5hbHl0aWNzLmdldE9iaigpKTtcbiAgICAgICAgc3dpdGNoIChjYy5zeXMub3MpIHtcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLk9TX0FORFJPSUQ6IHtcbiAgICAgICAgICAgICAgICAvLyBqc2IucmVmbGVjdGlvbi5jYWxsU3RhdGljTWV0aG9kKFwib3JnL2NvY29zMmR4L2phdmFzY3JpcHQvQXBwQWN0aXZpdHlcIiwgXCJldmVudExpc3RlbmVyXCIsIFwiKExqYXZhL2xhbmcvU3RyaW5nO0xqYXZhL2xhbmcvU3RyaW5nOylWXCIsIGFuYWx5dGljcy5nZXRLZXkoKSwgYW5hbHl0aWNzLmdldE9iaigpLnNyYyk7XG4gICAgICAgICAgICAgICAgLy8ganNiLnJlZmxlY3Rpb24uY2FsbFN0YXRpY01ldGhvZCgnUm9vdFZpZXdDb250cm9sbGVyJywgJ3JlcG9ydEFuYWx5dGljczp2YWx1ZVN0cmluZzonLCBhbmFseXRpY3MuZ2V0S2V5KCksIGFuYWx5dGljcy5nZXRPYmooKS5zcmMpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuT1NfSU9TOiB7XG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coJ2NvY29zIFNESyDosIPnlKjoi7nmnpwnLCBhbmFseXRpY3MuZ2V0S2V5KCksIGFuYWx5dGljcy5nZXRPYmooKS5zcmMpO1xuICAgICAgICAgICAgICAgIC8vIGpzYi5yZWZsZWN0aW9uLmNhbGxTdGF0aWNNZXRob2QoJ1Jvb3RWaWV3Q29udHJvbGxlcicsICdyZXBvcnRBbmFseXRpY3M6dmFsdWVTdHJpbmc6JywgYW5hbHl0aWNzLmdldEtleSgpLCBhbmFseXRpY3MuZ2V0T2JqKCkuc3JjKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY2xlYXJNZW1vcnkoKTogdm9pZCB7XG5cbiAgICB9XG5cbiAgICBzaGFyZUFwcE1lc3NhZ2UoYXJnczogYW55KTogdm9pZCB7XG4gICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS51aU1nci5zaG93TWVzc2FnZUJveCgn5YiG5Lqr6K+35LuO5b6u5L+h5bCP5ri45oiP6L+b5YWlJyk7XG4gICAgfVxuXG4gICAgc2hvd01vZGFsKHBhcmFtczogTW9kYWxQYXJhbXMpOiB2b2lkIHtcbiAgICB9XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=