
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/vivo/vivoApi.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd94ecxxsUBBSaGP4GGcqFbG', 'vivoApi');
// scripts/engines/services/miniGameContent/vivo/vivoApi.ts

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
var gameConfig_1 = require("../../../configs/gameConfig");
var gameEngine_1 = require("../../../gameEngine");
var vivo = window['qg'];
var VivoApi = /** @class */ (function (_super) {
    __extends(VivoApi, _super);
    function VivoApi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_appId = '105471298';
        _this.m_secret = '2a509613dc1ab0acc07d3feae0e617b1';
        _this.m_adUnitId = '938d34e48800444ca708eafe485ca1f6';
        _this.m_nAdIdList = ["82a8e6c680ec4b8d9fb960df74fc9bbb",
            "7f285298d43241fda503cb68468945de",
            "3a678c0c80f14a129589175c7c3bee90"];
        _this.m_BannerId = "80ff60d8c3444dd59731a584d11b1ff2";
        _this.m_BannerIdList = ["275dd2fa87c34ed7ae70ad09726663e0",
            "6fc862feba2f42fbac6862da13388359",
            "80ff60d8c3444dd59731a584d11b1ff2"];
        // protected m_InsertId: string = "mm9mdb790h929g3waj";
        //录屏管理器
        _this.m_gameRecorderManager = null;
        //录屏文件保存完地址
        _this.m_gameRecordVideoUrl = null;
        //视频广告组件
        _this.m_videoAd = null;
        //原生广告
        _this.m_nativeAd = null;
        _this.nowNAdId = 0;
        //banner广告
        _this.mowBanner = 0;
        _this.m_Bannerad = null;
        _this.bannerSuccese = true;
        _this.m_gameRecordTimeNow = 0;
        _this.m_localInBlockCity = false;
        return _this;
    }
    VivoApi.prototype.commitRank = function (rankId, score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    VivoApi.prototype.showRank = function (rankId) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    VivoApi.prototype.operateGameLive = function () {
        // throw new Error("Method not implemented.");
    };
    VivoApi.prototype.getUserInfo = function (params) {
        vivo.getUserInfo(params);
    };
    VivoApi.prototype.showToast = function (params) {
        vivo.showToast(params);
    };
    VivoApi.prototype.showLoading = function (params) {
        vivo.showLoading(params);
    };
    VivoApi.prototype.hideLoading = function () {
        vivo.hideLoading();
    };
    /** 加载原生广告 */
    VivoApi.prototype.showNativeAd = function (successCallback, errorCallback, completeCallback) {
        var _this = this;
        this.m_nativeAd = vivo.createNativeAd({ posId: this.m_nAdIdList[this.nowNAdId] });
        this.m_nativeAd.load().then(function (res) {
            console.log("原生广告加载成功..." + res);
            _this.nowNAdId++;
            if (_this.nowNAdId == _this.m_nAdIdList.length) {
                _this.nowNAdId = 0;
            }
            completeCallback && completeCallback();
        }).catch(function (res) {
            console.log("原生广告加载失败..." + res);
            errorCallback(res);
            completeCallback && completeCallback();
        });
        this.m_nativeAd.onLoad(function (res) {
            _this.m_nAdlist = res.adList[0];
            _this.m_nativeAd.reportAdShow({ adId: _this.m_nAdlist.adId }); //原生广告曝光上报
            successCallback(_this.m_nAdlist);
            // console.log("------------  res.adList : " + res.adList);
            // // console.log("------------  res.adList.adId : " + res.adList.adId);  //错误使用方法
            // console.log("------------  res.adList[0].adId : " + res.adList[0].adId);
            // console.log("------------  res.adList[0].imgUrlList[0] : " + res.adList[0].imgUrlList[0]);
            // console.log("------------  this.m_nAdlist.imgUrlList[0] : " + this.m_nAdlist.imgUrlList[0]);
        });
    };
    /** 原生广告点击上报 */
    VivoApi.prototype.reportAdClickNativeAd = function () {
        this.m_nativeAd.reportAdClick({ adId: this.m_nAdlist.adId });
    };
    VivoApi.prototype.preCreateUnits = function () {
        this.CheckLocalToBlockCityList();
        // this.createRewardedVideovalidAppIdAd({ adUnitId: this.m_adUnitId });
        // this.m_gameRecorderManager = vivo.getGameRecorderManager();
    };
    VivoApi.prototype.loadAndShowPortalAd = function (successCallback, errorCallback, completeCallback) {
        //throw new Error("Method not implemented.");
    };
    VivoApi.prototype.onShareAppMessageGetReward = function (successCallback, errorCallback, completeCallback, isNeedModal) {
    };
    VivoApi.prototype.createMoreGameBtn = function () {
    };
    VivoApi.prototype.showInterstitialAd = function (onAdClose, onFailed) {
    };
    VivoApi.prototype.showBannerAD = function (node, successCallback, errorCallback, onCloseCallBack, setBannerPosition) {
        var _this = this;
        var _a = vivo.getSystemInfoSync(), screenWidth = _a.screenWidth, screenHeight = _a.screenHeight;
        var pos = setBannerPosition && setBannerPosition({ screenWidth: screenWidth, screenHeight: screenHeight }) || cc.v2(0, 0);
        // var targetBannerAdWidth = 200;
        if (this.m_Bannerad && !this.bannerSuccese) {
            this.m_Bannerad.destroy();
            this.m_Bannerad = null;
        }
        if (this.m_Bannerad) {
            this.m_Bannerad.show()
                .then(function () {
                successCallback && successCallback();
                console.log("---------------------Banner广告直接显示成功");
            })
                .catch(function (err) {
                errorCallback && errorCallback(err);
                console.log("---------------------Banner广告直接显示组件出现问题", JSON.stringify(err));
            });
            return;
        }
        this.bannerSuccese = true;
        if (this.m_Bannerad == null) {
            this.m_Bannerad = vivo.createBannerAd({
                posId: this.m_BannerIdList[this.mowBanner],
                adIntervals: 30,
                style: {
                    // width: targetBannerAdWidth,
                    // top: screenHeight - (targetBannerAdWidth / 16) * 9, // 根据系统约定尺寸计算出广告高度
                    left: pos.x,
                    top: pos.y,
                },
            }); //创建
        }
        this.m_Bannerad.onSize(function (size) {
            console.log(size.width, size.height, "------------banner长宽-----------");
            // this.m_Bannerad.style.top = size.height;//screenHeight - size.height;
            // this.m_Bannerad.style.left = size.width;//(screenWidth - size.width) / 2;
            // setBannerPosition && setBannerPosition({ x: this.m_Bannerad.style.left, y: this.m_Bannerad.style.top },
            //     { width: size.width, height: size.height });
        });
        this.m_Bannerad.onLoad(function () {
            if (node == null || !node.active || !node.isValid) {
                console.log("---------------------------------------------------------");
                return;
            }
            _this.mowBanner++;
            if (_this.mowBanner == _this.m_BannerIdList.length) {
                _this.mowBanner = 0;
            }
            _this.bannerSuccese = false;
            _this.m_Bannerad
                .show()
                .then(function () {
                successCallback && successCallback();
                console.log("---------------------Banner广告显示成功");
                _this.m_Bannerad.onClose(function () {
                    onCloseCallBack && onCloseCallBack();
                });
            })
                .catch(function (err) {
                errorCallback && errorCallback(err);
                console.log("---------------------Banner广告组件显示出现问题" + err.errCode + " :" + err.errMsg);
            });
        });
        this.m_Bannerad.onError(function (err) {
            _this.bannerSuccese = false;
            errorCallback && errorCallback(err);
            console.log("---------------------Banner广告加载错误,错误原因：" + err.errCode + " :" + err.errMsg);
        });
    };
    VivoApi.prototype.hideBanner = function () {
        if (null != this.m_Bannerad) {
            this.m_Bannerad.hide();
            console.log('---------------------banner广告隐藏完成');
        }
    };
    VivoApi.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback, reportAnalyticsExplain, videoIdPos) {
        var _this = this;
        if (videoIdPos === void 0) { videoIdPos = 0; }
        if (this.m_videoAd == null) {
            this.m_videoAd = vivo.createRewardedVideoAd({ adUnitId: this.m_adUnitId });
        }
        var onClose = function (res) {
            if (res && res.isEnded) {
                // 给予奖励
                successCallback();
                // O1HD.getManagers().soundMgr.setSoundEnabled(true);
            }
            else {
                //
                errorCallback('视频中途退出');
                // O1HD.getManagers().soundMgr.setSoundEnabled(true);
            }
            _this.m_videoAd.offClose(onClose);
            completeCallback && completeCallback();
            gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(true);
            gameEngine_1.default.getManagers().soundMgr.playMusic("BGM1");
        };
        //
        this.m_videoAd.load().then(function () {
            gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(false);
            _this.m_videoAd.show().then(function () {
                _this.m_videoAd.onClose(onClose);
                // O1HD.getManagers().soundMgr.setSoundEnabled(true);
                // O1HD.getManagers().soundMgr.playMusic("BGM1");
            }).catch(function (err) {
                errorCallback('视频显示错误  :' + JSON.stringify(err));
                _this.m_videoAd.offClose(onClose);
                completeCallback && completeCallback();
                gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(true);
                gameEngine_1.default.getManagers().soundMgr.playMusic("BGM1");
            });
        }).catch(function (err) {
            errorCallback('视频加载错误  :' + JSON.stringify(err));
            _this.m_videoAd.offClose(onClose);
            completeCallback && completeCallback();
            gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(true);
            gameEngine_1.default.getManagers().soundMgr.playMusic("BGM1");
        });
    };
    VivoApi.prototype.login = function (params) {
        vivo.login(params);
    };
    VivoApi.prototype.authorize = function (params) {
        params.success && params.success();
    };
    VivoApi.prototype.gameRecordStart = function (params, onStart) {
    };
    VivoApi.prototype.gameRecordStop = function () {
        return true;
    };
    VivoApi.prototype.isGameRecordOver = function () {
        return true;
    };
    VivoApi.prototype.shareGameRecordVideo = function (successCb, failCb) {
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    VivoApi.prototype.isProduction = function () {
        return VivoApi.isProduction();
    };
    VivoApi.prototype.isHaveShareVideo = function () {
        return true;
    };
    //判断是否合法APP-ID
    VivoApi.prototype.validAppId = function () {
    };
    VivoApi.prototype.reportAnalytics = function (EventKey, data) {
        console.log("vivo 发送埋点", EventKey, JSON.stringify(data));
    };
    VivoApi.prototype.clearMemory = function () {
    };
    VivoApi.prototype.shareAppMessage = function (args) {
    };
    VivoApi.prototype.createRewardedVideoAd = function (param) {
        // this.m_videoAd = vivo.createRewardedVideoAd(param);
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    VivoApi.isProduction = function () {
        return true;
    };
    VivoApi.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
    };
    VivoApi.prototype.StartRecordSound = function () {
    };
    VivoApi.prototype.StopRecordSound = function (successCallback) {
    };
    VivoApi.prototype.addShortcut = function () {
        return Promise.resolve(false);
    };
    VivoApi.prototype.drawUrlImage = function (url, overCb) {
    };
    VivoApi.prototype.getShareVideoRank = function (sortType, successCb) {
    };
    VivoApi.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
    };
    VivoApi.prototype.showVideo = function (videoUrl) {
    };
    VivoApi.prototype.subscribeMessage = function (successCallback, failCallback, completeCallback) {
    };
    VivoApi.prototype.CheckLocalToBlockCityList = function () {
        var _this = this;
        gameEngine_1.default.getModules().gameHttpModule.getLocalPropertyInfo(function (res) {
            _this.m_localInBlockCity = gameConfig_1.default.IP_BLOCK_CITY.includes(res.city);
        }, function (err) {
            console.debug("-------获取区域信息错误", err);
        });
    };
    VivoApi.prototype.LocalInBlockCityList = function () {
        return this.m_localInBlockCity;
    };
    VivoApi.prototype.vibrate = function (type) {
    };
    VivoApi.prototype.showModal = function (params) {
    };
    VivoApi.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        console.error('#451102928 未实现');
    };
    return VivoApi;
}(miniApp_1.default));
exports.default = VivoApi;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcdml2b1xcdml2b0FwaS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxzQ0FRb0I7QUFDcEIsMERBQXFEO0FBQ3JELGtEQUF1QztBQWdEdkMsSUFBTSxJQUFJLEdBQVEsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDO0FBQy9CO0lBQXFDLDJCQUFPO0lBQTVDO1FBQUEscUVBNFlDO1FBL1hhLGFBQU8sR0FBVyxXQUFXLENBQUM7UUFDOUIsY0FBUSxHQUFXLGtDQUFrQyxDQUFDO1FBQ3RELGdCQUFVLEdBQVcsa0NBQWtDLENBQUM7UUFDeEQsaUJBQVcsR0FBYSxDQUFDLGtDQUFrQztZQUNqRSxrQ0FBa0M7WUFDbEMsa0NBQWtDLENBQUMsQ0FBQztRQUU5QixnQkFBVSxHQUFXLGtDQUFrQyxDQUFDO1FBQ3hELG9CQUFjLEdBQWEsQ0FBQyxrQ0FBa0M7WUFDcEUsa0NBQWtDO1lBQ2xDLGtDQUFrQyxDQUFDLENBQUM7UUFDeEMsdURBQXVEO1FBRXZELE9BQU87UUFDQywyQkFBcUIsR0FBUSxJQUFJLENBQUM7UUFDMUMsV0FBVztRQUNILDBCQUFvQixHQUFXLElBQUksQ0FBQztRQUM1QyxRQUFRO1FBQ0EsZUFBUyxHQUFnQixJQUFJLENBQUM7UUFFdEMsTUFBTTtRQUNFLGdCQUFVLEdBQUcsSUFBSSxDQUFDO1FBQ2xCLGNBQVEsR0FBVyxDQUFDLENBQUM7UUFFN0IsVUFBVTtRQUNGLGVBQVMsR0FBVyxDQUFDLENBQUM7UUEwRnBCLGdCQUFVLEdBQVEsSUFBSSxDQUFBO1FBQ3hCLG1CQUFhLEdBQVksSUFBSSxDQUFBO1FBaUs3Qix5QkFBbUIsR0FBVyxDQUFDLENBQUM7UUFtRmhDLHdCQUFrQixHQUFZLEtBQUssQ0FBQzs7SUF1QmhELENBQUM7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aW5pQXBwLCB7XG4gICAgYW5hbHl0aWNzQmFzZSxcbiAgICBhdXRob3JpemVQYXJhbXMsXG4gICAgZ2FtZVJlY29yZGVyU3RhcnRQYXJhbXMsXG4gICAgZ2V0VXNlckluZm9QYXJhbXMsXG4gICAgbG9hZFBhcmFtcyxcbiAgICBsb2dpblBhcmFtcywgTW9kYWxQYXJhbXMsIFNIQVJFX1ZJREVPX1NPUlRfVFlQRSwgU2hhcmVWaWRlb1JhbmtEZXRhaWwsXG4gICAgdG9hc3RQYXJhbXMsIFZJQlJBVEVfVFlQRVxufSBmcm9tIFwiLi4vbWluaUFwcFwiO1xuaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uLy4uL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IE8xSEQgZnJvbSBcIi4uLy4uLy4uL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7ZGF0YUZpZWxkfSBmcm9tIFwiLi4vZGF0YUZpZWxkXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2Ugdml2b1Jld2FyZGVkVmlkZW9BZFBhcmFtIHtcbiAgICAvLyDlkI3np7BcdOaVsOaNruexu+Wei1x05bGe5oCnXHTpu5jorqTlgLxcdOaPj+i/sFxuICAgIGFkVW5pdElkOiBzdHJpbmc7XHRcdC8vcmVxdWlyZWRcdOW5v+WRiuS9jSBpZFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIE9ubG9hZENCIHtcblxuICAgIGFkSWQ6IHN0cmluZzsvL+W5v+WRiuagh+ivhu+8jOeUqOadpeS4iuaKpeabneWFieS4jueCueWHu1xuICAgIHRpdGxlOiBzdHJpbmc7Ly/lub/lkYrmoIfpophcbiAgICBkZXNjOiBzdHJpbmc7Ly/lub/lkYrmj4/ov7BcbiAgICBpY29uOiBzdHJpbmc7Ly/mjqjlub/lupTnlKjnmoRJY29u5Zu+5qCHXG4gICAgaW1nVXJsTGlzdDogYW55W107Ly/lub/lkYrlm77niYdcbiAgICBsb2dvVXJsOiBzdHJpbmc7Ly/lub/lkYrmoIfnrb7lm77niYdcbiAgICBjbGlja0J0blR4dDogc3RyaW5nOy8v54K55Ye75oyJ6ZKu5paH5pys5o+P6L+wXG4gICAgY3JlYXRpdmVUeXBlOiBudW1iZXI7Ly/ojrflj5blub/lkYrnsbvlnovvvIzlj5blgLzor7TmmI7vvJow77ya5re35ZCIXG4gICAgaW50ZXJhY3Rpb25UeXBlOiBudW1iZXI7Ly/ojrflj5blub/lkYrngrnlh7vkuYvlkI7nmoTkuqTkupLnsbvlnovvvIzlj5blgLzor7TmmI7vvJogMe+8mue9keWdgOexuyAy77ya5bqU55So5LiL6L2957G7IDjvvJrlv6vlupTnlKjnlJ/mgIHlupTnlKhcblxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFZpdm9WaWRlb0FkIHtcbiAgICAvLyDpgJrov4cgbG9hZCDmlrnms5XkuLvliqjpooTliqDovb3lub/lkYrlhoXlrrnjgIJcbiAgICAvLyDmraTlpJbvvIzlnKjmmL7npLrlub/lkYrlh7rnjrDpl67popjml7bkuZ/lj6/ku6XlsJ3or5XkuLvliqggbG9hZCDkuIDmrKHjgIJcbiAgICAvLyDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZe+8jOWmguaenOW5v+WRiuW3sue7j+iHquWKqOaLieWPluaIkOWKn++8jOiwg+eUqOivpeaWueazlei/lOWbnuS4gOS4qiByZXNvbHZlZCBQcm9taXNl77ybXG4gICAgbG9hZDogKCkgPT4gUHJvbWlzZTxhbnk+O1xuICAgIC8vIOW5v+WRiuWIm+W7uuWQjum7mOiupOaYr+makOiXj+eahO+8jOWPr+S7pemAmui/h+ivpeaWueazleaYvuekuuW5v+WRiuOAgiDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZSDlr7nosaHjgILlvZPlub/lkYrnu4Tku7bmraPluLjojrflj5bntKDmnZDml7bvvIzor6UgUHJvbWlzZSDlr7nosaHkvJrmmK/kuIDkuKogcmVzb2x2ZWQgUHJvbWlzZeOAguW9k+W5v+WRiue7hOS7tuWPkeeUn+mUmeivr+aXtu+8jOS8muaYr+S4gOS4qiByZWplY3RlZCBQcm9taXNl77yM5Y+C5pWw5LiOZXJyb3Lkuovku7bnm5HlkKzlmajojrflvpfnmoTlj4LmlbDnm7jlkIzjgIJcbiAgICBzaG93OiAoKSA9PiBQcm9taXNlPGFueT47XG4gICAgLy/nu5HlrpogbG9hZCDkuovku7bnmoTnm5HlkKzlmajvvIznlKjmiLflnKjmiYvliqjosIPnlKggbG9hZCDmlrnms5XlkI7vvIzlub/lkYrnu4Tku7bkvJrpooTlhYjliqDovb3jgIIg5bm/5ZGK57uE5Lu25oiQ5Yqf5ouJ5Y+W5bm/5ZGK57Sg5p2Q5pe25Lya6Kem5Y+RbG9hZOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIC8v56Gu5L+d55uR5ZCs5q2k5LqL5Lu25pe277yM5byA5Y+R6ICF5Li75Yqo6LCD55So6L+HIGxvYWQg5pa55rOV44CCXG4gICAgb25Mb2FkOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vIOino+mZpOe7keWumiBsb2FkIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkxvYWQ6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG4gICAgLy/nu5HlrpogZXJyb3Ig5LqL5Lu255qE55uR5ZCs5Zmo44CCIOW5v+WRiue7hOS7tuaLieWPluW5v+WRiue0oOadkOWSjOWFtuS7luaDheWGteS4i+WmguaenOWPkeeUn+mUmeivr++8jOS8muinpuWPkWVycm9y5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCrZXJyQ29kZeWSjGVyck1zZ+WxnuaAp+eahOWvueixoeWPguaVsOOAglxuICAgIC8vICAgICBlcnJDb2RlIOivpuaDhVxuICAgIG9uRXJyb3I6IChsaXN0ZW5lcjogKGVycm9yOiBhbnkpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy8gICAg6Kej6Zmk57uR5a6aIGVycm9yIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkVycm9yOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vICAgIOe7keWumiBjbG9zZSDkuovku7bnmoTnm5HlkKzlmajjgIIg5b2T55So5oi354K55Ye75LqGIFZpZGVvIOW5v+WRiuS4iueahOWFs+mXreaMiemSruaXtu+8jOS8muinpuWPkWNsb3Nl5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCraXNFbmRlZOWxnuaAp+eahOWvueixoeWPguaVsO+8jOihqOW+geeUqOaIt+aYr+WQpuWujOaVtOingueci+S6huinhumikeOAglxuICAgIG9uQ2xvc2U6IChsaXN0ZW5lcjogKHJlczogeyBpc0VuZGVkOiBib29sZWFuIH0pID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/op6PpmaTnu5HlrpogY2xvc2Ug5LqL5Lu255qE55uR5ZCs5Zmo44CCXG4gICAgb2ZmQ2xvc2U6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG5cbiAgICAvL1xuICAgIGRlc3Ryb3koKTtcbn1cblxuY29uc3Qgdml2bzogYW55ID0gd2luZG93WydxZyddO1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVml2b0FwaSBleHRlbmRzIG1pbmlBcHAge1xuICAgIGFzeW5jIGNvbW1pdFJhbmsocmFua0lkOiBkYXRhRmllbGQuUkFOS19JRCwgc2NvcmU6IG51bWJlcik6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGZhbHNlKTtcbiAgICB9XG5cbiAgICBhc3luYyBzaG93UmFuayhyYW5rSWQ6IGRhdGFGaWVsZC5SQU5LX0lEKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgIH1cblxuICAgIG9wZXJhdGVHYW1lTGl2ZSgpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG1fYXBwSWQ6IHN0cmluZyA9ICcxMDU0NzEyOTgnO1xuICAgIHByb3RlY3RlZCBtX3NlY3JldDogc3RyaW5nID0gJzJhNTA5NjEzZGMxYWIwYWNjMDdkM2ZlYWUwZTYxN2IxJztcbiAgICBwcm90ZWN0ZWQgbV9hZFVuaXRJZDogc3RyaW5nID0gJzkzOGQzNGU0ODgwMDQ0NGNhNzA4ZWFmZTQ4NWNhMWY2JztcbiAgICBwcm90ZWN0ZWQgbV9uQWRJZExpc3Q6IHN0cmluZ1tdID0gW1wiODJhOGU2YzY4MGVjNGI4ZDlmYjk2MGRmNzRmYzliYmJcIixcbiAgICAgICAgXCI3ZjI4NTI5OGQ0MzI0MWZkYTUwM2NiNjg0Njg5NDVkZVwiLFxuICAgICAgICBcIjNhNjc4YzBjODBmMTRhMTI5NTg5MTc1YzdjM2JlZTkwXCJdO1xuXG4gICAgcHJvdGVjdGVkIG1fQmFubmVySWQ6IHN0cmluZyA9IFwiODBmZjYwZDhjMzQ0NGRkNTk3MzFhNTg0ZDExYjFmZjJcIjtcbiAgICBwcm90ZWN0ZWQgbV9CYW5uZXJJZExpc3Q6IHN0cmluZ1tdID0gW1wiMjc1ZGQyZmE4N2MzNGVkN2FlNzBhZDA5NzI2NjYzZTBcIixcbiAgICAgICAgXCI2ZmM4NjJmZWJhMmY0MmZiYWM2ODYyZGExMzM4ODM1OVwiLFxuICAgICAgICBcIjgwZmY2MGQ4YzM0NDRkZDU5NzMxYTU4NGQxMWIxZmYyXCJdO1xuICAgIC8vIHByb3RlY3RlZCBtX0luc2VydElkOiBzdHJpbmcgPSBcIm1tOW1kYjc5MGg5MjlnM3dhalwiO1xuXG4gICAgLy/lvZXlsY/nrqHnkIblmahcbiAgICBwcml2YXRlIG1fZ2FtZVJlY29yZGVyTWFuYWdlcjogYW55ID0gbnVsbDtcbiAgICAvL+W9leWxj+aWh+S7tuS/neWtmOWujOWcsOWdgFxuICAgIHByaXZhdGUgbV9nYW1lUmVjb3JkVmlkZW9Vcmw6IHN0cmluZyA9IG51bGw7XG4gICAgLy/op4bpopHlub/lkYrnu4Tku7ZcbiAgICBwcml2YXRlIG1fdmlkZW9BZDogVml2b1ZpZGVvQWQgPSBudWxsO1xuXG4gICAgLy/ljp/nlJ/lub/lkYpcbiAgICBwcml2YXRlIG1fbmF0aXZlQWQgPSBudWxsO1xuICAgIHByaXZhdGUgbm93TkFkSWQ6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBtX25BZGxpc3Q6IE9ubG9hZENCO1xuICAgIC8vYmFubmVy5bm/5ZGKXG4gICAgcHJpdmF0ZSBtb3dCYW5uZXI6IG51bWJlciA9IDA7XG5cbiAgICBnZXRVc2VySW5mbyhwYXJhbXM6IGdldFVzZXJJbmZvUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHZpdm8uZ2V0VXNlckluZm8ocGFyYW1zKTtcbiAgICB9XG5cbiAgICBzaG93VG9hc3QocGFyYW1zOiB0b2FzdFBhcmFtcyk6IHZvaWQge1xuICAgICAgICB2aXZvLnNob3dUb2FzdChwYXJhbXMpO1xuICAgIH1cblxuICAgIHNob3dMb2FkaW5nKHBhcmFtczogbG9hZFBhcmFtcyk6IHZvaWQge1xuICAgICAgICB2aXZvLnNob3dMb2FkaW5nKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgaGlkZUxvYWRpbmcoKTogdm9pZCB7XG4gICAgICAgIHZpdm8uaGlkZUxvYWRpbmcoKVxuICAgIH1cblxuICAgIC8qKiDliqDovb3ljp/nlJ/lub/lkYogKi9cbiAgICBzaG93TmF0aXZlQWQoc3VjY2Vzc0NhbGxiYWNrOiAoYT86IGFueSkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsXG4gICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKSB7IC8v5Y6f55Sf5bm/5ZGKXG5cbiAgICAgICAgdGhpcy5tX25hdGl2ZUFkID0gdml2by5jcmVhdGVOYXRpdmVBZCh7cG9zSWQ6IHRoaXMubV9uQWRJZExpc3RbdGhpcy5ub3dOQWRJZF19KTtcblxuICAgICAgICB0aGlzLm1fbmF0aXZlQWQubG9hZCgpLnRoZW4oKHJlcykgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXCLljp/nlJ/lub/lkYrliqDovb3miJDlip8uLi5cIiArIHJlcyk7XG5cbiAgICAgICAgICAgIHRoaXMubm93TkFkSWQrKztcbiAgICAgICAgICAgIGlmICh0aGlzLm5vd05BZElkID09IHRoaXMubV9uQWRJZExpc3QubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5ub3dOQWRJZCA9IDA7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICB9KS5jYXRjaCgocmVzKSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWOn+eUn+W5v+WRiuWKoOi9veWksei0pS4uLlwiICsgcmVzKTtcblxuICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhyZXMpO1xuICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMubV9uYXRpdmVBZC5vbkxvYWQoKHJlcykgPT4ge1xuXG4gICAgICAgICAgICB0aGlzLm1fbkFkbGlzdCA9IHJlcy5hZExpc3RbMF07XG4gICAgICAgICAgICB0aGlzLm1fbmF0aXZlQWQucmVwb3J0QWRTaG93KHthZElkOiB0aGlzLm1fbkFkbGlzdC5hZElkfSk7ICAvL+WOn+eUn+W5v+WRiuabneWFieS4iuaKpVxuXG4gICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2sodGhpcy5tX25BZGxpc3QpO1xuXG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdCA6IFwiICsgcmVzLmFkTGlzdCk7XG4gICAgICAgICAgICAvLyAvLyBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdC5hZElkIDogXCIgKyByZXMuYWRMaXN0LmFkSWQpOyAgLy/plJnor6/kvb/nlKjmlrnms5VcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tICByZXMuYWRMaXN0WzBdLmFkSWQgOiBcIiArIHJlcy5hZExpc3RbMF0uYWRJZCk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdFswXS5pbWdVcmxMaXN0WzBdIDogXCIgKyByZXMuYWRMaXN0WzBdLmltZ1VybExpc3RbMF0pO1xuICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCItLS0tLS0tLS0tLS0gIHRoaXMubV9uQWRsaXN0LmltZ1VybExpc3RbMF0gOiBcIiArIHRoaXMubV9uQWRsaXN0LmltZ1VybExpc3RbMF0pO1xuXG4gICAgICAgIH0pO1xuXG4gICAgfVxuXG4gICAgLyoqIOWOn+eUn+W5v+WRiueCueWHu+S4iuaKpSAqL1xuICAgIHJlcG9ydEFkQ2xpY2tOYXRpdmVBZCgpIHtcbiAgICAgICAgdGhpcy5tX25hdGl2ZUFkLnJlcG9ydEFkQ2xpY2soe2FkSWQ6IHRoaXMubV9uQWRsaXN0LmFkSWR9KTtcbiAgICB9XG5cbiAgICBwcmVDcmVhdGVVbml0cygpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5DaGVja0xvY2FsVG9CbG9ja0NpdHlMaXN0KCk7XG4gICAgICAgIC8vIHRoaXMuY3JlYXRlUmV3YXJkZWRWaWRlb3ZhbGlkQXBwSWRBZCh7IGFkVW5pdElkOiB0aGlzLm1fYWRVbml0SWQgfSk7XG4gICAgICAgIC8vIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyID0gdml2by5nZXRHYW1lUmVjb3JkZXJNYW5hZ2VyKCk7XG4gICAgfVxuXG4gICAgbG9hZEFuZFNob3dQb3J0YWxBZChzdWNjZXNzQ2FsbGJhY2s6ICgpID0+IHZvaWQsXG4gICAgICAgICAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrOiAoZXJyb3I6IGFueSkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKSB7XG4gICAgICAgIC8vdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvblNoYXJlQXBwTWVzc2FnZUdldFJld2FyZChzdWNjZXNzQ2FsbGJhY2s6ICgpID0+IHZvaWQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrOiAoZXJyb3I6IGFueSkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2s6ICgpID0+IHZvaWQsIGlzTmVlZE1vZGFsPzogYm9vbGVhbikge1xuXG4gICAgfVxuXG4gICAgY3JlYXRlTW9yZUdhbWVCdG4oKS8v5Yib5bu6IDzmm7TlpJrmuLjmiI8+IOaMiemSrlxuICAgIHtcblxuICAgIH1cblxuICAgIHNob3dJbnRlcnN0aXRpYWxBZChvbkFkQ2xvc2U6IEZ1bmN0aW9uLCBvbkZhaWxlZDogRnVuY3Rpb24pIHsvL+WxleekuuaPkuWxj+W5v+WRiu+8ge+8ge+8ge+8gVxuXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG1fQmFubmVyYWQ6IGFueSA9IG51bGxcbiAgICBwcml2YXRlIGJhbm5lclN1Y2Nlc2U6IGJvb2xlYW4gPSB0cnVlXG5cbiAgICBzaG93QmFubmVyQUQobm9kZTogY2MuTm9kZSxcbiAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaz86IChlcnJvcjogYW55KSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICBvbkNsb3NlQ2FsbEJhY2s/OiAoKSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICBzZXRCYW5uZXJQb3NpdGlvbj86ICh7c2NyZWVuV2lkdGgsIHNjcmVlbkhlaWdodH0pID0+IGNjLlZlYzIpLy/lsZXnpLpiYW5uZXLlub/lkYpcbiAgICB7XG5cbiAgICAgICAgY29uc3Qge3NjcmVlbldpZHRoLCBzY3JlZW5IZWlnaHR9ID0gdml2by5nZXRTeXN0ZW1JbmZvU3luYygpO1xuICAgICAgICBsZXQgcG9zOiBjYy5WZWMyID0gc2V0QmFubmVyUG9zaXRpb24gJiYgc2V0QmFubmVyUG9zaXRpb24oe3NjcmVlbldpZHRoLCBzY3JlZW5IZWlnaHR9KSB8fCBjYy52MigwLCAwKTtcbiAgICAgICAgLy8gdmFyIHRhcmdldEJhbm5lckFkV2lkdGggPSAyMDA7XG4gICAgICAgIGlmICh0aGlzLm1fQmFubmVyYWQgJiYgIXRoaXMuYmFubmVyU3VjY2VzZSkge1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkLmRlc3Ryb3koKVxuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkID0gbnVsbFxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMubV9CYW5uZXJhZCkge1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkLnNob3coKVxuICAgICAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiuebtOaOpeaYvuekuuaIkOWKn1wiKTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2sgJiYgZXJyb3JDYWxsYmFjayhlcnIpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiuebtOaOpeaYvuekuue7hOS7tuWHuueOsOmXrumimFwiLCBKU09OLnN0cmluZ2lmeShlcnIpKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5iYW5uZXJTdWNjZXNlID0gdHJ1ZTtcblxuICAgICAgICBpZiAodGhpcy5tX0Jhbm5lcmFkID09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMubV9CYW5uZXJhZCA9IHZpdm8uY3JlYXRlQmFubmVyQWQoe1xuICAgICAgICAgICAgICAgIHBvc0lkOiB0aGlzLm1fQmFubmVySWRMaXN0W3RoaXMubW93QmFubmVyXSxcbiAgICAgICAgICAgICAgICBhZEludGVydmFsczogMzAsXG4gICAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICAgICAgLy8gd2lkdGg6IHRhcmdldEJhbm5lckFkV2lkdGgsXG4gICAgICAgICAgICAgICAgICAgIC8vIHRvcDogc2NyZWVuSGVpZ2h0IC0gKHRhcmdldEJhbm5lckFkV2lkdGggLyAxNikgKiA5LCAvLyDmoLnmja7ns7vnu5/nuqblrprlsLrlr7jorqHnrpflh7rlub/lkYrpq5jluqZcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogcG9zLngsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogcG9zLnksXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pOy8v5Yib5bu6XG4gICAgICAgIH1cblxuXG4gICAgICAgIHRoaXMubV9CYW5uZXJhZC5vblNpemUoc2l6ZSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhzaXplLndpZHRoLCBzaXplLmhlaWdodCwgXCItLS0tLS0tLS0tLS1iYW5uZXLplb/lrr0tLS0tLS0tLS0tLVwiKTtcbiAgICAgICAgICAgIC8vIHRoaXMubV9CYW5uZXJhZC5zdHlsZS50b3AgPSBzaXplLmhlaWdodDsvL3NjcmVlbkhlaWdodCAtIHNpemUuaGVpZ2h0O1xuICAgICAgICAgICAgLy8gdGhpcy5tX0Jhbm5lcmFkLnN0eWxlLmxlZnQgPSBzaXplLndpZHRoOy8vKHNjcmVlbldpZHRoIC0gc2l6ZS53aWR0aCkgLyAyO1xuICAgICAgICAgICAgLy8gc2V0QmFubmVyUG9zaXRpb24gJiYgc2V0QmFubmVyUG9zaXRpb24oeyB4OiB0aGlzLm1fQmFubmVyYWQuc3R5bGUubGVmdCwgeTogdGhpcy5tX0Jhbm5lcmFkLnN0eWxlLnRvcCB9LFxuICAgICAgICAgICAgLy8gICAgIHsgd2lkdGg6IHNpemUud2lkdGgsIGhlaWdodDogc2l6ZS5oZWlnaHQgfSk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMubV9CYW5uZXJhZC5vbkxvYWQoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKG5vZGUgPT0gbnVsbCB8fCAhbm9kZS5hY3RpdmUgfHwgIW5vZGUuaXNWYWxpZCkge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXCIpO1xuICAgICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5tb3dCYW5uZXIrKztcbiAgICAgICAgICAgIGlmICh0aGlzLm1vd0Jhbm5lciA9PSB0aGlzLm1fQmFubmVySWRMaXN0Lmxlbmd0aCkge1xuICAgICAgICAgICAgICAgIHRoaXMubW93QmFubmVyID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuYmFubmVyU3VjY2VzZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkXG4gICAgICAgICAgICAgICAgLnNob3coKVxuICAgICAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiuaYvuekuuaIkOWKn1wiKTtcblxuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fQmFubmVyYWQub25DbG9zZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNsb3NlQ2FsbEJhY2sgJiYgb25DbG9zZUNhbGxCYWNrKCk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgLmNhdGNoKChlcnIpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayAmJiBlcnJvckNhbGxiYWNrKGVycik7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tLS0tLS0tLS0tQmFubmVy5bm/5ZGK57uE5Lu25pi+56S65Ye6546w6Zeu6aKYXCIgKyBlcnIuZXJyQ29kZSArIFwiIDpcIiArIGVyci5lcnJNc2cpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLm1fQmFubmVyYWQub25FcnJvcigoZXJyKSA9PiB7XG4gICAgICAgICAgICB0aGlzLmJhbm5lclN1Y2Nlc2UgPSBmYWxzZTtcbiAgICAgICAgICAgIGVycm9yQ2FsbGJhY2sgJiYgZXJyb3JDYWxsYmFjayhlcnIpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coXCItLS0tLS0tLS0tLS0tLS0tLS0tLS1CYW5uZXLlub/lkYrliqDovb3plJnor68s6ZSZ6K+v5Y6f5Zug77yaXCIgKyBlcnIuZXJyQ29kZSArIFwiIDpcIiArIGVyci5lcnJNc2cpO1xuICAgICAgICB9KTtcblxuICAgIH1cblxuICAgIGhpZGVCYW5uZXIoKS8v6ZqQ6bK5YmFubmVy5bm/5ZGKXG4gICAge1xuICAgICAgICBpZiAobnVsbCAhPSB0aGlzLm1fQmFubmVyYWQpIHtcbiAgICAgICAgICAgIHRoaXMubV9CYW5uZXJhZC5oaWRlKCk7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygnLS0tLS0tLS0tLS0tLS0tLS0tLS0tYmFubmVy5bm/5ZGK6ZqQ6JeP5a6M5oiQJyk7XG4gICAgICAgIH1cblxuICAgIH1cblxuICAgIGxvYWRBbmRTaG93VmlkZW9BZChzdWNjZXNzQ2FsbGJhY2s6ICgpID0+IHZvaWQsXG4gICAgICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2s6IChlcnJvcjogYW55KSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgICAgICAgcmVwb3J0QW5hbHl0aWNzRXhwbGFpbj86IHN0cmluZyxcbiAgICAgICAgICAgICAgICAgICAgICAgdmlkZW9JZFBvczogbnVtYmVyID0gMCk6IHZvaWQgey8vIOaYvuekuuW5v+WRilxuICAgICAgICBpZiAodGhpcy5tX3ZpZGVvQWQgPT0gbnVsbCkge1xuICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQWQgPSB2aXZvLmNyZWF0ZVJld2FyZGVkVmlkZW9BZCh7YWRVbml0SWQ6IHRoaXMubV9hZFVuaXRJZH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IG9uQ2xvc2UgPSAocmVzKSA9PiB7XG4gICAgICAgICAgICBpZiAocmVzICYmIHJlcy5pc0VuZGVkKSB7XG4gICAgICAgICAgICAgICAgLy8g57uZ5LqI5aWW5YqxXG4gICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0cnVlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrKCfop4bpopHkuK3pgJTpgIDlh7onKTtcbiAgICAgICAgICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0U291bmRFbmFibGVkKHRydWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQWQub2ZmQ2xvc2Uob25DbG9zZSk7XG4gICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5zZXRTb3VuZEVuYWJsZWQodHJ1ZSk7XG4gICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheU11c2ljKFwiQkdNMVwiKTtcbiAgICAgICAgfTtcblxuICAgICAgICAvL1xuICAgICAgICB0aGlzLm1fdmlkZW9BZC5sb2FkKCkudGhlbigoKSA9PiB7IC8v5Yqg6L296KeG6aKR5bm/5ZGK5a6M5oiQXG4gICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0U291bmRFbmFibGVkKGZhbHNlKTtcbiAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLnNob3coKS50aGVuKCgpID0+IHsgLy/mkq3mlL7op4bpopHlub/lkYrlrozmiJBcblxuICAgICAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLm9uQ2xvc2Uob25DbG9zZSk7XG4gICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0cnVlKTtcbiAgICAgICAgICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheU11c2ljKFwiQkdNMVwiKTtcblxuICAgICAgICAgICAgfSkuY2F0Y2goKGVycikgPT4geyAvL+aSreaUvuinhumikeW5v+WRiumUmeivr1xuXG4gICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaygn6KeG6aKR5pi+56S66ZSZ6K+vICA6JyArIEpTT04uc3RyaW5naWZ5KGVycikpO1xuICAgICAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLm9mZkNsb3NlKG9uQ2xvc2UpO1xuICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5zZXRTb3VuZEVuYWJsZWQodHJ1ZSk7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlNdXNpYyhcIkJHTTFcIik7XG5cbiAgICAgICAgICAgIH0pXG5cbiAgICAgICAgfSkuY2F0Y2goKGVycikgPT4geyAvL+WKoOi9veinhumikeW5v+WRiumUmeivr1xuXG4gICAgICAgICAgICBlcnJvckNhbGxiYWNrKCfop4bpopHliqDovb3plJnor68gIDonICsgSlNPTi5zdHJpbmdpZnkoZXJyKSk7XG4gICAgICAgICAgICB0aGlzLm1fdmlkZW9BZC5vZmZDbG9zZShvbkNsb3NlKTtcbiAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0cnVlKTtcbiAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5TXVzaWMoXCJCR00xXCIpO1xuXG4gICAgICAgIH0pO1xuXG4gICAgfVxuXG4gICAgbG9naW4ocGFyYW1zOiBsb2dpblBhcmFtcyk6IHZvaWQge1xuICAgICAgICB2aXZvLmxvZ2luKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgYXV0aG9yaXplKHBhcmFtczogYXV0aG9yaXplUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHBhcmFtcy5zdWNjZXNzICYmIHBhcmFtcy5zdWNjZXNzKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX2dhbWVSZWNvcmRUaW1lTm93OiBudW1iZXIgPSAwO1xuXG4gICAgZ2FtZVJlY29yZFN0YXJ0KHBhcmFtczogZ2FtZVJlY29yZGVyU3RhcnRQYXJhbXMsIG9uU3RhcnQ/OiAocmVzKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgZ2FtZVJlY29yZFN0b3AoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlzR2FtZVJlY29yZE92ZXIoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHNoYXJlR2FtZVJlY29yZFZpZGVvKHN1Y2Nlc3NDYj86ICgpID0+IHZvaWQsIGZhaWxDYj86IChlPykgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIC8qKnByb2R1Y3Rpb24gICAg57q/5LiK54mIXG4gICAgIGRldmVsb3BtZW50ICAgIOa1i+ivleeJiFxuICAgICBwcmV2aWV3ICAgIOmihOiniOeJiFxuICAgICAqICovXG4gICAgaXNQcm9kdWN0aW9uKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gVml2b0FwaS5pc1Byb2R1Y3Rpb24oKTtcbiAgICB9XG5cbiAgICBpc0hhdmVTaGFyZVZpZGVvKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvL+WIpOaWreaYr+WQpuWQiOazlUFQUC1JRFxuICAgIHZhbGlkQXBwSWQoKTogdm9pZCB7XG4gICAgfVxuXG4gICAgcmVwb3J0QW5hbHl0aWNzKEV2ZW50S2V5OiBzdHJpbmcsIGRhdGE6IGFueSk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZyhcInZpdm8g5Y+R6YCB5Z+L54K5XCIsIEV2ZW50S2V5LCBKU09OLnN0cmluZ2lmeShkYXRhKSk7XG4gICAgfVxuXG4gICAgY2xlYXJNZW1vcnkoKTogdm9pZCB7XG5cbiAgICB9XG5cbiAgICBzaGFyZUFwcE1lc3NhZ2UoYXJnczogYW55KTogdm9pZCB7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGNyZWF0ZVJld2FyZGVkVmlkZW9BZChwYXJhbTogdml2b1Jld2FyZGVkVmlkZW9BZFBhcmFtKSB7XG4gICAgICAgIC8vIHRoaXMubV92aWRlb0FkID0gdml2by5jcmVhdGVSZXdhcmRlZFZpZGVvQWQocGFyYW0pO1xuICAgIH1cblxuICAgIC8qKnByb2R1Y3Rpb24gICAg57q/5LiK54mIXG4gICAgIGRldmVsb3BtZW50ICAgIOa1i+ivleeJiFxuICAgICBwcmV2aWV3ICAgIOmihOiniOeJiFxuICAgICAqICovXG4gICAgc3RhdGljIGlzUHJvZHVjdGlvbigpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgUGxheUxhc3RSZWNvcmRTb3VuZChzY2FsZT86IG51bWJlciwgc3VjY2Vzc0NiPzogKCkgPT4gdm9pZCwgZXJyb3JDYj86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBTdGFydFJlY29yZFNvdW5kKCk6IHZvaWQge1xuICAgIH1cblxuICAgIFN0b3BSZWNvcmRTb3VuZChzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgYWRkU2hvcnRjdXQoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgIH1cblxuICAgIGRyYXdVcmxJbWFnZSh1cmw6IHN0cmluZywgb3ZlckNiOiAoc3BmOiBjYy5TcHJpdGVGcmFtZSkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIGdldFNoYXJlVmlkZW9SYW5rKHNvcnRUeXBlOiBTSEFSRV9WSURFT19TT1JUX1RZUEUsIHN1Y2Nlc3NDYjogKGRhdGE6IFNoYXJlVmlkZW9SYW5rRGV0YWlsW10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBzaG93QWRkRmF2b3JpdGVHdWlkZShzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBmYWlsQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dWaWRlbyh2aWRlb1VybDogc3RyaW5nKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc3Vic2NyaWJlTWVzc2FnZShzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBmYWlsQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIH1cblxuICAgIHByaXZhdGUgbV9sb2NhbEluQmxvY2tDaXR5OiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBwcml2YXRlIENoZWNrTG9jYWxUb0Jsb2NrQ2l0eUxpc3QoKTogdm9pZCB7XG4gICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLmdhbWVIdHRwTW9kdWxlLmdldExvY2FsUHJvcGVydHlJbmZvKChyZXMpID0+IHtcbiAgICAgICAgICAgIHRoaXMubV9sb2NhbEluQmxvY2tDaXR5ID0gZ2FtZUNvbmZpZy5JUF9CTE9DS19DSVRZLmluY2x1ZGVzKHJlcy5jaXR5KTtcbiAgICAgICAgfSwgKGVycikgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5kZWJ1ZyhcIi0tLS0tLS3ojrflj5bljLrln5/kv6Hmga/plJnor69cIiwgZXJyKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgTG9jYWxJbkJsb2NrQ2l0eUxpc3QoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fbG9jYWxJbkJsb2NrQ2l0eTtcbiAgICB9XG5cbiAgICB2aWJyYXRlKHR5cGU6IFZJQlJBVEVfVFlQRSk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dNb2RhbChwYXJhbXM6IE1vZGFsUGFyYW1zKTogdm9pZCB7XG4gICAgfVxuXG4gICAgbmF2aWdhdGVUb01pbmlHYW1lKGFwcElkOiBzdHJpbmcsIHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQsIGZhaWxDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5lcnJvcignIzQ1MTEwMjkyOCDmnKrlrp7njrAnKTtcbiAgICB9XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=