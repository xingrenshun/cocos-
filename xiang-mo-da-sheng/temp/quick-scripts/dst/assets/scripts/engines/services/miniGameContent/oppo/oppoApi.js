
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/oppo/oppoApi.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2a5504fMB9Ox7RlwW7Bb530', 'oppoApi');
// scripts/engines/services/miniGameContent/oppo/oppoApi.ts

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
var oppo = window['qg'];
var OppoApi = /** @class */ (function (_super) {
    __extends(OppoApi, _super);
    function OppoApi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_appId = '30490355';
        _this.m_secret = '5b004Cc3F9399878C51edf973F7af00C';
        _this.m_adUnitId = '301459';
        _this.m_PortalId = "301461";
        _this.m_nAdIdList = ["305202", "305201", "305200"];
        _this.m_BannerId = "304800";
        _this.m_BannerIdList = ["304799", "304800", "304797"];
        //protected m_adUnitIdList: string[] = ['1flm74jfpgml93lhhb', '134he4gc7igj13du0e', 'pca9a4n61d9ak41ouq'];
        // protected m_InsertId: string = "";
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
        // protected m_Bannerad: any = null
        // private bannerSuccese: boolean = true
        // //互推盒子-横幅
        // private m_bannerAd: any = null;
        //互推盒子-九宫格
        _this.m_portalAd = null;
        _this.m_Bannerad = null;
        _this.bannerSuccese = true;
        _this.m_gameRecordTimeNow = 0;
        _this.m_localInBlockCity = false;
        return _this;
    }
    OppoApi.prototype.commitRank = function (rankId, score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                console.error('#48102640 未实现');
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    OppoApi.prototype.showRank = function (rankId) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                console.error('#51102648 未实现');
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    OppoApi.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        console.error('#54102651 未实现跳转');
    };
    OppoApi.prototype.vibrate = function (type) {
    };
    OppoApi.prototype.addShortcut = function () {
        // throw new Error("Method not implemented.");
        return null;
    };
    OppoApi.prototype.getShareVideoRank = function (sortType, successCb) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.drawUrlImage = function (url, overCb) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.showVideo = function (videoUrl) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.subscribeMessage = function (successCallback, failCallback, completeCallback) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.StartRecordSound = function () {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.StopRecordSound = function (successCallback) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.operateGameLive = function () {
        // throw new Error("Method not implemented.");
    };
    OppoApi.prototype.getUserInfo = function (params) {
        // oppo.getUserInfo(params);
    };
    OppoApi.prototype.showToast = function (params) {
        oppo.showToast(params);
    };
    OppoApi.prototype.showLoading = function (params) {
        oppo.showLoading(params);
    };
    OppoApi.prototype.hideLoading = function () {
        oppo.hideLoading();
    };
    OppoApi.prototype.preCreateUnits = function () {
        this.CheckLocalToBlockCityList();
        // this.createRewardedVideovalidAppIdAd({ adUnitId: this.m_adUnitId });
        // this.m_gameRecorderManager = oppo.getGameRecorderManager();
    };
    OppoApi.prototype.onShareAppMessageGetReward = function (successCallback, errorCallback, completeCallback, isNeedModal) {
        //
        // let shareAppRewardFunction = () => {
        //     oppo.shareAppMessage({
        //         templateId: "2w1ji856pahdij2f29", // 替换成通过审核的分享ID
        //         query: "",
        //         success: () => {
        //             console.log("oppo 分享成功");
        //             successCallback();
        //             completeCallback && completeCallback();
        //         },
        //         fail: (e) => {
        //             console.log("oppo 分享失败");
        //             errorCallback(e);
        //             completeCallback && completeCallback();
        //         },
        //     })
        // }
        // //
        // if (isNeedModal) {
        //     oppo.showModal({
        //         title: '游戏奖励',
        //         content: '视频拉取失败,分享游戏也可领取视频奖励',
        //         confirmText: '分享',
        //         showCancel: true,
        //         success: (info: { errMsg: string, confirm: boolean, cancel: boolean }) => {
        //             console.log('oppo 分享success');
        //             if (info.confirm) {
        //                 shareAppRewardFunction();
        //             } else {
        //                 errorCallback(null);
        //                 completeCallback();
        //             }
        //         },
        //     })
        // } else {
        //     shareAppRewardFunction();
        // }
    };
    OppoApi.prototype.createMoreGameBtn = function () {
        // const buttonWithText = oppo.createMoreGamesButton({
        //     type: "text",
        //     style: {
        //         left: 120,
        //         top: 400,
        //         width: 120,
        //         height: 100,
        //         backgroundColor: "#ffffff",
        //         borderColor: "#ffff00",
        //         borderWidth: 10,
        //         borderRadius: 10,
        //         textAlign: "left",
        //         fontSize: 13,
        //         lineHeight: 50,
        //         textColor: "#000000",
        //     },
        //     text: "text的button",
        //     actionType: "box",
        //     appLaunchOptions: [
        //         {
        //             appId: this.m_appId,
        //             query: oppo.getLaunchOptionsSync().query,
        //             extraData: {},
        //         },
        //         // {...}
        //     ],
        //     onNavigateToMiniGameBox(res) {
        //         console.log("跳转到小游戏盒子", res);
        //     },
        // });
    };
    OppoApi.prototype.showInterstitialAd = function (onAdClose, onFailed) {
        // if (oppo) {
        //     console.log("加抖音 插屏 广告");
        //     var interstitialAd = oppo.createInterstitialAd({
        //         adUnitId: this.m_InsertId,
        //     })
        //     interstitialAd.load()
        //     interstitialAd.onLoad(() => {
        //         console.warn('插屏广告 加载完成');
        //         interstitialAd.show().catch((err) => {
        //             console.warn('插屏广告 显示失败 ：' + JSON.stringify(err))
        //             interstitialAd.destroy();
        //             interstitialAd = null;
        //             if (onFailed) {
        //                 onFailed();
        //             }
        //         })
        //     })
        //     interstitialAd.onError((err) => {
        //         console.warn('插屏广告 加载失败' + JSON.stringify(err));
        //         interstitialAd.destroy();
        //         interstitialAd = null;
        //         if (onFailed) {
        //             onFailed();
        //         }
        //     })
        //     interstitialAd.onClose(() => {
        //         console.warn('插屏广告 关闭');
        //         if (interstitialAd != null) {
        //             interstitialAd.destroy();
        //             interstitialAd = null;
        //         }
        //         if (onAdClose) {
        //             onAdClose();
        //         }
        //     })
        // } else {
        //     onAdClose();
        // }
    };
    /** 加载原生广告 */
    OppoApi.prototype.showNativeAd = function (successCallback, errorCallback, completeCallback) {
        var _this = this;
        console.log("----------原生广告判断前----------");
        if (oppo) {
            console.log("----------原生广告判断后----------");
            if (this.m_nativeAd) {
                this.m_nativeAd.destroy();
                this.m_nativeAd = null;
            }
            this.m_nativeAd = oppo.createNativeAd({ posId: this.m_nAdIdList[this.nowNAdId] });
            this.m_nativeAd.load().then(function (res) {
                console.log(res.adList[0].creativeType, "creativeType======");
                console.log("原生广告加载成功..." + res);
                console.log(JSON.stringify(res), "this.m_nativeAd=======");
                console.log("------------  res.adList : " + res.adList);
                // console.log("------------  res.adList.adId : " + res.adList.adId);  //错误使用方法
                console.log("------------  res.adList[0].adId : " + res.adList[0].adId);
                console.log("------------  res.adList[0].imgUrlList[0] : " + res.adList[0].imgUrlList[0]);
                console.log("------------  this.m_nAdlist.imgUrlList[0] : " + JSON.stringify(_this.m_nAdlist.imgUrlList));
                _this.nowNAdId++;
                if (_this.nowNAdId == _this.m_nAdIdList.length) {
                    _this.nowNAdId = 0;
                }
                completeCallback && completeCallback();
            }).catch(function (res) {
                console.log("原生广告加载失败..." + JSON.stringify(res));
                errorCallback(res);
                completeCallback && completeCallback();
            });
            this.m_nativeAd.onLoad(function (res) {
                _this.m_nAdlist = res.adList[0];
                _this.m_nativeAd.reportAdShow({ adId: _this.m_nAdlist.adId }); //原生广告曝光上报
                successCallback(_this.m_nAdlist);
                console.log(JSON.stringify(_this.m_nativeAd), "this.m_nativeAd=======");
                console.log("------------  res.adList : " + res.adList);
                // console.log("------------  res.adList.adId : " + res.adList.adId);  //错误使用方法
                console.log("------------  res.adList[0].adId : " + res.adList[0].adId);
                console.log("------------  res.adList[0].imgUrlList[0] : " + res.adList[0].imgUrlList[0]);
                console.log("------------  this.m_nAdlist.imgUrlList[0] : " + JSON.stringify(_this.m_nAdlist.imgUrlList));
            });
        }
    };
    /** 原生广告点击上报 */
    OppoApi.prototype.reportAdClickNativeAd = function () {
        if (!this.m_nativeAd) {
            return;
        }
        this.m_nativeAd.reportAdClick({ adId: this.m_nAdlist.adId });
    };
    OppoApi.prototype.showBannerAD = function (node, successCallback, errorCallback, onCloseCallBack, setBannerPosition) {
        var _this = this;
        // const { screenWidth, screenHeight } = oppo.getSystemInfoSync();
        var _a = oppo.getSystemInfoSync(), screenWidth = _a.screenWidth, screenHeight = _a.screenHeight;
        var pos = setBannerPosition && setBannerPosition({ screenWidth: screenWidth, screenHeight: screenHeight }) || cc.v2(0, 0);
        var targetBannerAdWidth = 200;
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
            this.m_Bannerad = oppo.createBannerAd({
                adUnitId: this.m_BannerIdList[this.mowBanner],
                adIntervals: 30,
                style: {
                    // width: targetBannerAdWidth,
                    // top: screenHeight - (targetBannerAdWidth / 16) * 9, // 根据系统约定尺寸计算出广告高度
                    left: pos.x,
                    top: pos.y,
                }
            }); //创建
        }
        this.m_Bannerad.onResize(function (size) {
            console.log(size.width, size.height, "banner长宽");
            //     this.m_Bannerad.style.top = size.height;//screenHeight - size.height;
            //     this.m_Bannerad.style.left = size.width;//(screenWidth - size.width) / 2;
            //     setBannerPosition && setBannerPosition({ x: this.m_Bannerad.style.left, y: this.m_Bannerad.style.top },
            //         { width: size.width, height: size.height });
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
                console.log("---------------------Banner广告显示成功");
                _this.m_Bannerad.onHide(function () {
                    console.log('oppo-banner 广告隐藏');
                    onCloseCallBack && onCloseCallBack();
                });
            })
                .catch(function (err) {
                console.log("---------------------Banner广告组件显示出现问题", JSON.stringify(err));
            });
        });
        this.m_Bannerad.onError(function (e) {
            _this.bannerSuccese = false;
            console.log("---------------------Banner广告加载错误,错误原因：", JSON.stringify(e));
        });
    };
    OppoApi.prototype.hideBanner = function () {
        if (null != this.m_Bannerad) {
            this.m_Bannerad.hide();
            console.log('banner广告隐藏完成');
        }
    };
    /** OPPO九宫格互推盒子 */
    OppoApi.prototype.loadAndShowPortalAd = function (successCallback, errorCallback, completeCallback) {
        var _this = this;
        if (cc.sys.platform != cc.sys.OPPO_GAME)
            return;
        if (oppo.getSystemInfoSync().platformVersionCode >= 1076) {
        }
        else {
            console.log('快应用平台版本号低于1076，暂不支持互推盒子相关 API');
            return;
        }
        // if(this.m_portalAd)
        // {
        //     this.m_portalAd.destroy();
        //     this.m_portalAd=null;
        // }
        if (this.m_portalAd == null) {
            this.m_portalAd = oppo.createGamePortalAd({ adUnitId: this.m_PortalId });
        }
        else {
            this.m_portalAd.show().then(function () {
                successCallback();
                completeCallback && completeCallback();
                console.log('互推盒子九宫格广告显示成功');
            }).catch(function () {
                errorCallback('互推盒子九宫格广告显示失败');
                completeCallback && completeCallback();
                console.log('互推盒子九宫格广告显示失败');
                _this.m_portalAd.destroy();
                _this.m_portalAd = null;
            });
        }
        this.m_portalAd.load().then(function () {
            console.log('互推盒子九宫格广告加载成功');
            _this.m_portalAd.show().then(function () {
                successCallback();
                completeCallback && completeCallback();
                console.log('互推盒子九宫格广告显示成功');
            }).catch(function (err) {
                gameEngine_1.default.getModules().uiControlModule.showMessageBox("互推盒子显示失败~请稍后重试");
                errorCallback('互推盒子九宫格广告显示失败');
                completeCallback && completeCallback();
                console.log('互推盒子九宫格广告显示失败', JSON.stringify(err));
                _this.m_portalAd.destroy();
                _this.m_portalAd = null;
            });
        }).catch(function (err) {
            switch (err.errCode) {
                case 1001:
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox("拉取次数过多暂时无法显示");
                    break;
                default:
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox("更多好玩加载失败~请稍后重试~");
                    break;
            }
            completeCallback && completeCallback();
            console.log('互推盒子九宫格广告加载失败,error', JSON.stringify(err));
            _this.m_portalAd.destroy();
            _this.m_portalAd = null;
        });
        // this.m_nativeAd.onError(function(err) {
        //     console.log(JSON.stringify(err),"互推盒子加载失败")
        //   })
        // this.m_portalAd.onClose(function()
        // {
        //     this.m_portalAd.offClose();
        //     this.m_portalAd.destroy();
        //     this.m_portalAd=null;
        // });
    };
    OppoApi.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback, reportAnalyticsExplain, videoIdPos) {
        var _this = this;
        if (videoIdPos === void 0) { videoIdPos = 0; }
        console.log('ad show');
        if (this.m_videoAd == null) {
            this.m_videoAd = oppo.createRewardedVideoAd({ adUnitId: this.m_adUnitId });
        }
        // O1HD.getManagers().soundMgr.setSoundEnabled(false);
        // if (this.m_videoAd == null) {
        //     console.error('头条广告视频组件不存在');
        //     O1HD.getManagers().soundMgr.setSoundEnabled(true);
        //     errorCallback(null);
        //     return;
        // }
        var onError = function (err) {
            console.log('\
        视频Error');
        };
        this.m_videoAd.offError(onError);
        this.m_videoAd.onError(onError);
        //
        var onClose = function (res) {
            console.log('2\
                视频退出');
            if (res && res.isEnded) {
                // 给予奖励
                successCallback();
                // O1HD.getManagers().soundMgr.setSoundEnabled(true);
            }
            else {
                //
                gameEngine_1.default.getModules().uiControlModule.showMessageBox("完整观看视频才能获得奖励哦~");
                errorCallback('视频中途退出');
                // O1HD.getManagers().soundMgr.setSoundEnabled(true);
            }
            _this.m_videoAd.offClose(onClose);
            completeCallback && completeCallback();
            gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(true);
        };
        //
        this.m_videoAd.load().then(function () {
            _this.m_videoAd.onClose(onClose);
            _this.m_videoAd.show().then(function () {
            }).catch(function () {
                console.log('1\
            视频显示错误');
                if (_this.m_videoAd) {
                    _this.m_videoAd.destroy();
                    _this.m_videoAd = null;
                }
                gameEngine_1.default.getModules().uiControlModule.showMessageBox("视频显示错误~请稍后重试");
                errorCallback('视频显示错误');
                _this.m_videoAd.offClose(onClose);
                completeCallback && completeCallback();
                gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(true);
            });
        }).catch(function () {
            console.log('3\
        视频加载错误');
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("视频加载失败~请稍后重试");
            errorCallback('视频加载错误');
            _this.m_videoAd.offClose(onClose);
            completeCallback && completeCallback();
            gameEngine_1.default.getManagers().soundMgr.setSoundEnabled(true);
            if (_this.m_videoAd) {
                _this.m_videoAd.destroy();
                _this.m_videoAd = null;
            }
        });
        this.m_videoAd.onError(function (err) {
            if (_this.m_videoAd) {
                _this.m_videoAd.destroy();
                _this.m_videoAd = null;
            }
            console.log(JSON.stringify(err), "视频加载错误原因");
        });
        //
        // const adUnitId = this.m_adUnitId;
        // console.log('oppo 视频广告', adUnitId);
        // //
        // const videoAd = oppo.createRewardedVideoAd({
        //     adUnitId: adUnitId,
        // });
        // let onError = (e: any) => {
        //     console.error('oppo 视频广告错误', e);
        //     videoAd.offError(onError);
        //     switch (Number(e.errCode)) {
        //         //没有合适的广告 可能该用户无合适的广告
        //         case 1004: {
        //             this.onShareAppMessageGetReward(successCallback, errorCallback, completeCallback, true);
        //             break;
        //         }
        //         //广告发送的次数已达当日上限
        //         // case 120002: {
        //         //     if (videoIdPos + 1 >= this.m_adUnitIdList.length) {
        //         //         this.onShareAppMessageGetReward(successCallback, errorCallback, completeCallback, true);
        //         //     } else {
        //         //         this.loadAndShowVideoAd(successCallback, errorCallback, completeCallback, videoIdPos + 1);
        //         //         return;
        //         //     }
        //         //     break;
        //         // }
        //         default: {
        //             this.showToast({ title: 'err' + e.errCode });
        //             break;
        //         }
        //     }
        // };
        // videoAd.offError(onError);
        // videoAd.onError(onError);
        // //
        // this.showLoading({ title: '请求中' });
        // let onClose = (res) => {
        //     console.log('oppo 视频广告关闭', res);
        //     if (res && res.isEnded) {
        //         // 给予奖励
        //         successCallback();
        //     } else {
        //         //
        //         errorCallback('视频中途退出');
        //     }
        //     completeCallback && completeCallback();
        //     //
        //     videoAd.offClose(onClose);
        // };
        // videoAd.load().then(() => {
        //     videoAd.show().then(() => {
        //         videoAd.onClose(onClose);
        //         this.hideLoading();
        //     }).catch(() => {
        //         errorCallback('视频显示错误');
        //         this.hideLoading();
        //         //
        //         completeCallback && completeCallback();
        //     })
        // }).catch(() => {
        //     errorCallback('视频加载错误');
        //     this.hideLoading();
        //     //
        //     completeCallback && completeCallback();
        // });
        //new
        // console.log("oppo 广告");
        // if (!this.m_videoAd) {
        //     console.warn("oppo 广告创建");
        //     this.m_videoAd = oppo.createRewardedVideoAd({
        //         adUnitId: this.m_adUnitId,
        //     });
        // }
        // const videoAd = oppo.createRewardedVideoAd({
        //     adUnitId: this.m_adUnitId,
        // });
        //
        // let onError = (e: any) => {
        //     switch (Number(e.errCode)) {
        //         case 1004: {
        //             this.onShareAppMessageGetReward(successCallback, errorCallback, completeCallback, true);
        //             break;
        //         }
        //         default: {
        //             this.showToast({title: 'err' + e.errCode});
        //             break;
        //         }
        //     }
        // };
        // videoAd.offError(onError);
        // videoAd.onError(onError);
        //
        // let onshow = () => {
        //     this.hideLoading();
        //     console.log("oppo 广告显示成功");
        //     //
        //     let listener = (res) => {
        //         console.log("oppo 关闭广告", res.isEnded);
        //         if (res.isEnded) {
        //             successCallback();
        //         } else {
        //             console.log("oppo 广告未播放完");
        //             errorCallback('广告未播放完');
        //         }
        //         completeCallback && completeCallback();
        //         //不需要的时候
        //         videoAd.offClose(listener);
        //     }
        //
        //     videoAd.onClose(listener); //这里监听广告的close 事件
        // };
        //
        // let onLoad = () => {
        //     console.log("oppo 广告加载完成");
        //     videoAd
        //         .show()
        //         .then(onshow)
        //         .catch();
        //     // console.log('55');
        // }
        //
        // let tryAgain = (err) => {
        //     console.log("广告组件出现问题 重试一次", err);
        //     // 可以手动加载一次
        //     videoAd.load().then(() => {
        //         console.log("手动加载成功");
        //         // 加载成功后需要再显示广告
        //         videoAd.show().then(onshow).catch((err) => {
        //             this.hideLoading();
        //             console.log("oppo 广告加载???", err);
        //             errorCallback('广告加载异常');
        //             completeCallback && completeCallback();
        //         });
        //     });
        // }
        //
        // this.showLoading({title: '请求中'});
        // videoAd.load().then(onLoad).catch((err) => {
        //     tryAgain(err);
        // });
    };
    OppoApi.prototype.login = function (params) {
        oppo.login(params);
    };
    OppoApi.prototype.authorize = function (params) {
        params.success && params.success();
    };
    OppoApi.prototype.gameRecordStart = function (params, onStart) {
        // if (!this.isHaveShareVideo()) return;
        // this.m_gameRecordTimeNow = Date.now();
        // this.m_gameRecordVideoUrl = null;
        // this.m_gameRecorderManager.onStart((res) => {
        //     console.log('oppo 录屏开始', res);
        //     onStart && onStart(res);
        // });
        // this.m_gameRecorderManager.onStop((res: any) => {
        //     console.log('oppo 录屏结束', res.videoPath);
        //     this.m_gameRecordVideoUrl = res.videoPath;
        // });
        // this.m_gameRecorderManager.start(params);
    };
    OppoApi.prototype.gameRecordStop = function () {
        return true;
        // if (!this.isHaveShareVideo()) return;
        // if (Date.now() - this.m_gameRecordTimeNow < 3500) {
        //     return;
        // }
        // this.m_gameRecorderManager.stop();
    };
    OppoApi.prototype.isGameRecordOver = function () {
        return this.m_gameRecordVideoUrl != null;
    };
    OppoApi.prototype.shareGameRecordVideo = function (successCb, failCb) {
        // if (!this.isHaveShareVideo()) return;
        // if (this.m_gameRecordVideoUrl) {
        //     oppo.shareAppMessage({
        //         channel: "video",
        //         title: gameConfig.GAME_NAME,
        //         desc: gameConfig.GAME_VIDEO_SHARE_DESC,
        //         extra: {
        //             hashtag_list: [gameConfig.GAME_NAME],
        //             videoPath: this.m_gameRecordVideoUrl, // 可替换成录屏得到的视频地址
        //             videoTopics: [gameConfig.GAME_NAME],
        //             video_title: gameConfig.GAME_VIDEO_SHARE_TITLE
        //         },
        //         success() {
        //             console.log("oppo 分享视频成功");
        //             successCb && successCb();
        //         },
        //         fail(e) {
        //             console.log("oppo 分享视频失败", e);
        //             failCb && failCb(e)
        //         }
        //     });
        // } else {
        //     failCb && failCb(null);
        //     console.log("oppo 分享视频为空");
        // }
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    OppoApi.prototype.isProduction = function () {
        return OppoApi.isProduction();
    };
    OppoApi.prototype.isHaveShareVideo = function () {
        return true;
    };
    //判断是否合法APP-ID
    OppoApi.prototype.validAppId = function () {
        // oppo.onShow((res: { query, refererInfo: { appId: string, extraData: {} } }) => {
        //     console.log(res.refererInfo.appId,this.m_appId,"appid对比")
        //     if (res.refererInfo.appId != this.m_appId) {
        //         cc.game.end();
        //         throw '非法盗用此程序将受到法律制裁';
        //     } else {
        //         console.log('oppo APP-ID 授权成功');
        //     }
        // });
    };
    OppoApi.prototype.reportAnalytics = function (EventKey, data) {
        console.log("oppo 发送埋点", EventKey, JSON.stringify(data));
        // oppo.reportAnalytics(EventKey, data);
        // console.log('oppo 发送埋点', analytics.getKey(), analytics.getObj());
        // oppo.reportAnalytics(analytics.getKey(), analytics.getObj());
        // oppo.reportAnalytics('lookVideo', {
        //     src: 'set_value',
        // });
    };
    OppoApi.prototype.clearMemory = function () {
    };
    OppoApi.prototype.shareAppMessage = function (args) {
    };
    OppoApi.prototype.createRewardedVideoAd = function (param) {
        // this.m_videoAd = oppo.createRewardedVideoAd(param);
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    OppoApi.isProduction = function () {
        return true;
    };
    OppoApi.prototype.CheckLocalToBlockCityList = function () {
        var _this = this;
        gameEngine_1.default.getModules().gameHttpModule.getLocalPropertyInfo(function (res) {
            _this.m_localInBlockCity = gameConfig_1.default.IP_BLOCK_CITY.includes(res.city);
        }, function (err) {
            console.debug("-------获取区域信息错误", err);
        });
    };
    OppoApi.prototype.LocalInBlockCityList = function () {
        return this.m_localInBlockCity;
    };
    OppoApi.prototype.showModal = function (params) {
    };
    return OppoApi;
}(miniApp_1.default));
exports.default = OppoApi;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcb3Bwb1xcb3Bwb0FwaS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxzQ0FRb0I7QUFDcEIsMERBQXFEO0FBQ3JELGtEQUF1QztBQW1DdkMsSUFBTSxJQUFJLEdBQVEsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDO0FBQy9CO0lBQXFDLDJCQUFPO0lBQTVDO1FBQUEscUVBeTFCQztRQTd4QmEsYUFBTyxHQUFXLFVBQVUsQ0FBQztRQUM3QixjQUFRLEdBQVcsa0NBQWtDLENBQUM7UUFDdEQsZ0JBQVUsR0FBVyxRQUFRLENBQUM7UUFDOUIsZ0JBQVUsR0FBVyxRQUFRLENBQUM7UUFDOUIsaUJBQVcsR0FBYSxDQUFDLFFBQVEsRUFBRSxRQUFRLEVBQUUsUUFBUSxDQUFDLENBQUM7UUFFdkQsZ0JBQVUsR0FBVyxRQUFRLENBQUM7UUFDOUIsb0JBQWMsR0FBYSxDQUFDLFFBQVEsRUFBRSxRQUFRLEVBQUUsUUFBUSxDQUFDLENBQUM7UUFFcEUsMEdBQTBHO1FBRTFHLHFDQUFxQztRQUVyQyxPQUFPO1FBQ0MsMkJBQXFCLEdBQVEsSUFBSSxDQUFDO1FBQzFDLFdBQVc7UUFDSCwwQkFBb0IsR0FBVyxJQUFJLENBQUM7UUFDNUMsUUFBUTtRQUNBLGVBQVMsR0FBZ0IsSUFBSSxDQUFDO1FBbUp0QyxNQUFNO1FBQ0UsZ0JBQVUsR0FBRyxJQUFJLENBQUM7UUFDbEIsY0FBUSxHQUFXLENBQUMsQ0FBQztRQUU3QixVQUFVO1FBQ0YsZUFBUyxHQUFXLENBQUMsQ0FBQztRQWlFOUIsbUNBQW1DO1FBQ25DLHdDQUF3QztRQUV4QyxZQUFZO1FBQ1osa0NBQWtDO1FBQ2xDLFVBQVU7UUFDRixnQkFBVSxHQUFRLElBQUksQ0FBQztRQUVyQixnQkFBVSxHQUFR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QUVELDZCQUFXLEdBQVg7SUFFQSxDQUFDO0lBRUQsaUNBQWUsR0FBZixVQUFnQixJQUFTO0lBQ3pCLENBQUM7SUFFUyx1Q0FBcUIsR0FBL0IsVUFBZ0MsS0FBNkI7UUFDekQsc0RBQXNEO0lBQzFELENBQUM7SUFFRDs7O1NBR0s7SUFDRSxvQkFBWSxHQUFuQjtRQUNJLE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFJTywyQ0FBeUIsR0FBakM7UUFBQSxpQkFNQztRQUxHLG9CQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsY0FBYyxDQUFDLG9CQUFvQixDQUFDLFVBQUMsR0FBRztZQUN0RCxLQUFJLENBQUMsa0JBQWtCLEdBQUcsb0JBQVUsQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUMxRSxDQUFDLEVBQUUsVUFBQyxHQUFHO1lBQ0gsT0FBTyxDQUFDLEtBQUssQ0FBQyxpQkFBaUIsRUFBRSxHQUFHLENBQUMsQ0FBQztRQUMxQyxDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFRCxzQ0FBb0IsR0FBcEI7UUFDSSxPQUFPLElBQUksQ0FBQyxrQkFBa0IsQ0FBQztJQUNuQyxDQUFDO0lBRUQsMkJBQVMsR0FBVCxVQUFVLE1BQW1CO0lBQzdCLENBQUM7SUFDTCxjQUFDO0FBQUQsQ0F6MUJBLEFBeTFCQyxDQXoxQm9DLGlCQUFPLEdBeTFCM0MiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbWluaUFwcCwge1xuICAgIGFuYWx5dGljc0Jhc2UsXG4gICAgYXV0aG9yaXplUGFyYW1zLFxuICAgIGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLFxuICAgIGdldFVzZXJJbmZvUGFyYW1zLFxuICAgIGxvYWRQYXJhbXMsXG4gICAgbG9naW5QYXJhbXMsIE1vZGFsUGFyYW1zLCBTSEFSRV9WSURFT19TT1JUX1RZUEUsIFNoYXJlVmlkZW9SYW5rRGV0YWlsLFxuICAgIHRvYXN0UGFyYW1zXG59IGZyb20gXCIuLi9taW5pQXBwXCI7XG5pbXBvcnQgZ2FtZUNvbmZpZyBmcm9tIFwiLi4vLi4vLi4vY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vLi4vZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHtPbmxvYWRDQn0gZnJvbSBcIi4uL3Zpdm8vdml2b0FwaVwiO1xuaW1wb3J0IHtkYXRhRmllbGR9IGZyb20gXCIuLi9kYXRhRmllbGRcIjtcblxuZXhwb3J0IGludGVyZmFjZSBUdFJld2FyZGVkVmlkZW9BZFBhcmFtIHtcbiAgICAvLyDlkI3np7BcdOaVsOaNruexu+Wei1x05bGe5oCnXHTpu5jorqTlgLxcdOaPj+i/sFxuICAgIGFkVW5pdElkOiBzdHJpbmc7XHRcdC8vcmVxdWlyZWRcdOW5v+WRiuS9jSBpZFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIE9wcG9WaWRlb0FkIHtcbiAgICAvLyDpgJrov4cgbG9hZCDmlrnms5XkuLvliqjpooTliqDovb3lub/lkYrlhoXlrrnjgIJcbiAgICAvLyDmraTlpJbvvIzlnKjmmL7npLrlub/lkYrlh7rnjrDpl67popjml7bkuZ/lj6/ku6XlsJ3or5XkuLvliqggbG9hZCDkuIDmrKHjgIJcbiAgICAvLyDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZe+8jOWmguaenOW5v+WRiuW3sue7j+iHquWKqOaLieWPluaIkOWKn++8jOiwg+eUqOivpeaWueazlei/lOWbnuS4gOS4qiByZXNvbHZlZCBQcm9taXNl77ybXG4gICAgbG9hZDogKCkgPT4gUHJvbWlzZTxhbnk+O1xuICAgIC8vIOW5v+WRiuWIm+W7uuWQjum7mOiupOaYr+makOiXj+eahO+8jOWPr+S7pemAmui/h+ivpeaWueazleaYvuekuuW5v+WRiuOAgiDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZSDlr7nosaHjgILlvZPlub/lkYrnu4Tku7bmraPluLjojrflj5bntKDmnZDml7bvvIzor6UgUHJvbWlzZSDlr7nosaHkvJrmmK/kuIDkuKogcmVzb2x2ZWQgUHJvbWlzZeOAguW9k+W5v+WRiue7hOS7tuWPkeeUn+mUmeivr+aXtu+8jOS8muaYr+S4gOS4qiByZWplY3RlZCBQcm9taXNl77yM5Y+C5pWw5LiOZXJyb3Lkuovku7bnm5HlkKzlmajojrflvpfnmoTlj4LmlbDnm7jlkIzjgIJcbiAgICBzaG93OiAoKSA9PiBQcm9taXNlPGFueT47XG4gICAgLy/nu5HlrpogbG9hZCDkuovku7bnmoTnm5HlkKzlmajvvIznlKjmiLflnKjmiYvliqjosIPnlKggbG9hZCDmlrnms5XlkI7vvIzlub/lkYrnu4Tku7bkvJrpooTlhYjliqDovb3jgIIg5bm/5ZGK57uE5Lu25oiQ5Yqf5ouJ5Y+W5bm/5ZGK57Sg5p2Q5pe25Lya6Kem5Y+RbG9hZOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIC8v56Gu5L+d55uR5ZCs5q2k5LqL5Lu25pe277yM5byA5Y+R6ICF5Li75Yqo6LCD55So6L+HIGxvYWQg5pa55rOV44CCXG4gICAgb25Mb2FkOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vIOino+mZpOe7keWumiBsb2FkIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkxvYWQ6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG4gICAgLy/nu5HlrpogZXJyb3Ig5LqL5Lu255qE55uR5ZCs5Zmo44CCIOW5v+WRiue7hOS7tuaLieWPluW5v+WRiue0oOadkOWSjOWFtuS7luaDheWGteS4i+WmguaenOWPkeeUn+mUmeivr++8jOS8muinpuWPkWVycm9y5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCrZXJyQ29kZeWSjGVyck1zZ+WxnuaAp+eahOWvueixoeWPguaVsOOAglxuICAgIC8vICAgICBlcnJDb2RlIOivpuaDhVxuICAgIG9uRXJyb3I6IChsaXN0ZW5lcjogKGVycm9yOiBhbnkpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy8gICAg6Kej6Zmk57uR5a6aIGVycm9yIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkVycm9yOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vICAgIOe7keWumiBjbG9zZSDkuovku7bnmoTnm5HlkKzlmajjgIIg5b2T55So5oi354K55Ye75LqGIFZpZGVvIOW5v+WRiuS4iueahOWFs+mXreaMiemSruaXtu+8jOS8muinpuWPkWNsb3Nl5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCraXNFbmRlZOWxnuaAp+eahOWvueixoeWPguaVsO+8jOihqOW+geeUqOaIt+aYr+WQpuWujOaVtOingueci+S6huinhumikeOAglxuICAgIG9uQ2xvc2U6IChsaXN0ZW5lcjogKHJlczogeyBpc0VuZGVkOiBib29sZWFuIH0pID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/op6PpmaTnu5HlrpogY2xvc2Ug5LqL5Lu255qE55uR5ZCs5Zmo44CCXG4gICAgb2ZmQ2xvc2U6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG5cbiAgICAvL1xuICAgIGRlc3Ryb3koKTtcbn1cblxuY29uc3Qgb3BwbzogYW55ID0gd2luZG93WydxZyddO1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgT3Bwb0FwaSBleHRlbmRzIG1pbmlBcHAge1xuICAgIGFzeW5jIGNvbW1pdFJhbmsocmFua0lkOiBkYXRhRmllbGQuUkFOS19JRCwgc2NvcmU6IG51bWJlcik6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgICAgICBjb25zb2xlLmVycm9yKCcjNDgxMDI2NDAg5pyq5a6e546wJyk7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgIH1cblxuICAgIGFzeW5jIHNob3dSYW5rKHJhbmtJZDogZGF0YUZpZWxkLlJBTktfSUQpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgY29uc29sZS5lcnJvcignIzUxMTAyNjQ4IOacquWunueOsCcpO1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGZhbHNlKTtcbiAgICB9XG5cbiAgICBuYXZpZ2F0ZVRvTWluaUdhbWUoYXBwSWQ6IHN0cmluZywgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmVycm9yKCcjNTQxMDI2NTEg5pyq5a6e546w6Lez6L2sJyk7XG4gICAgfVxuXG4gICAgdmlicmF0ZSh0eXBlKTogdm9pZCB7XG5cbiAgICB9XG5cbiAgICBhZGRTaG9ydGN1dCgpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIGdldFNoYXJlVmlkZW9SYW5rKHNvcnRUeXBlOiBTSEFSRV9WSURFT19TT1JUX1RZUEUsIHN1Y2Nlc3NDYjogKGRhdGE6IFNoYXJlVmlkZW9SYW5rRGV0YWlsW10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgZHJhd1VybEltYWdlKHVybDogc3RyaW5nLCBvdmVyQ2I6IChzcGY6IGNjLlNwcml0ZUZyYW1lKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIC8vIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHNob3dWaWRlbyh2aWRlb1VybDogc3RyaW5nKTogdm9pZCB7XG4gICAgICAgIC8vIHRocm93IG5ldyBFcnJvcihcIk1ldGhvZCBub3QgaW1wbGVtZW50ZWQuXCIpO1xuICAgIH1cblxuICAgIHN1YnNjcmliZU1lc3NhZ2Uoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgc2hvd0FkZEZhdm9yaXRlR3VpZGUoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgU3RhcnRSZWNvcmRTb3VuZCgpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgU3RvcFJlY29yZFNvdW5kKHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgUGxheUxhc3RSZWNvcmRTb3VuZChzY2FsZT86IG51bWJlciwgc3VjY2Vzc0NiPzogKCkgPT4gdm9pZCwgZXJyb3JDYj86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgLy8gdGhyb3cgbmV3IEVycm9yKFwiTWV0aG9kIG5vdCBpbXBsZW1lbnRlZC5cIik7XG4gICAgfVxuXG4gICAgb3BlcmF0ZUdhbWVMaXZlKCk6IHZvaWQge1xuICAgICAgICAvLyB0aHJvdyBuZXcgRXJyb3IoXCJNZXRob2Qgbm90IGltcGxlbWVudGVkLlwiKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgbV9hcHBJZDogc3RyaW5nID0gJzMwNDkwMzU1JztcbiAgICBwcm90ZWN0ZWQgbV9zZWNyZXQ6IHN0cmluZyA9ICc1YjAwNENjM0Y5Mzk5ODc4QzUxZWRmOTczRjdhZjAwQyc7XG4gICAgcHJvdGVjdGVkIG1fYWRVbml0SWQ6IHN0cmluZyA9ICczMDE0NTknO1xuICAgIHByb3RlY3RlZCBtX1BvcnRhbElkOiBzdHJpbmcgPSBcIjMwMTQ2MVwiO1xuICAgIHByb3RlY3RlZCBtX25BZElkTGlzdDogc3RyaW5nW10gPSBbXCIzMDUyMDJcIiwgXCIzMDUyMDFcIiwgXCIzMDUyMDBcIl07XG5cbiAgICBwcm90ZWN0ZWQgbV9CYW5uZXJJZDogc3RyaW5nID0gXCIzMDQ4MDBcIjtcbiAgICBwcm90ZWN0ZWQgbV9CYW5uZXJJZExpc3Q6IHN0cmluZ1tdID0gW1wiMzA0Nzk5XCIsIFwiMzA0ODAwXCIsIFwiMzA0Nzk3XCJdO1xuXG4gICAgLy9wcm90ZWN0ZWQgbV9hZFVuaXRJZExpc3Q6IHN0cmluZ1tdID0gWycxZmxtNzRqZnBnbWw5M2xoaGInLCAnMTM0aGU0Z2M3aWdqMTNkdTBlJywgJ3BjYTlhNG42MWQ5YWs0MW91cSddO1xuXG4gICAgLy8gcHJvdGVjdGVkIG1fSW5zZXJ0SWQ6IHN0cmluZyA9IFwiXCI7XG5cbiAgICAvL+W9leWxj+euoeeQhuWZqFxuICAgIHByaXZhdGUgbV9nYW1lUmVjb3JkZXJNYW5hZ2VyOiBhbnkgPSBudWxsO1xuICAgIC8v5b2V5bGP5paH5Lu25L+d5a2Y5a6M5Zyw5Z2AXG4gICAgcHJpdmF0ZSBtX2dhbWVSZWNvcmRWaWRlb1VybDogc3RyaW5nID0gbnVsbDtcbiAgICAvL+inhumikeW5v+WRiue7hOS7tlxuICAgIHByaXZhdGUgbV92aWRlb0FkOiBPcHBvVmlkZW9BZCA9IG51bGw7XG5cbiAgICBnZXRVc2VySW5mbyhwYXJhbXM6IGdldFVzZXJJbmZvUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIC8vIG9wcG8uZ2V0VXNlckluZm8ocGFyYW1zKTtcbiAgICB9XG5cbiAgICBzaG93VG9hc3QocGFyYW1zOiB0b2FzdFBhcmFtcyk6IHZvaWQge1xuICAgICAgICBvcHBvLnNob3dUb2FzdChwYXJhbXMpO1xuICAgIH1cblxuICAgIHNob3dMb2FkaW5nKHBhcmFtczogbG9hZFBhcmFtcyk6IHZvaWQge1xuICAgICAgICBvcHBvLnNob3dMb2FkaW5nKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgaGlkZUxvYWRpbmcoKTogdm9pZCB7XG4gICAgICAgIG9wcG8uaGlkZUxvYWRpbmcoKVxuICAgIH1cblxuICAgIHByZUNyZWF0ZVVuaXRzKCk6IHZvaWQge1xuICAgICAgICB0aGlzLkNoZWNrTG9jYWxUb0Jsb2NrQ2l0eUxpc3QoKTtcbiAgICAgICAgLy8gdGhpcy5jcmVhdGVSZXdhcmRlZFZpZGVvdmFsaWRBcHBJZEFkKHsgYWRVbml0SWQ6IHRoaXMubV9hZFVuaXRJZCB9KTtcbiAgICAgICAgLy8gdGhpcy5tX2dhbWVSZWNvcmRlck1hbmFnZXIgPSBvcHBvLmdldEdhbWVSZWNvcmRlck1hbmFnZXIoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uU2hhcmVBcHBNZXNzYWdlR2V0UmV3YXJkKHN1Y2Nlc3NDYWxsYmFjazogKCkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2s6IChlcnJvcjogYW55KSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjazogKCkgPT4gdm9pZCwgaXNOZWVkTW9kYWw/OiBib29sZWFuKSB7XG4gICAgICAgIC8vXG4gICAgICAgIC8vIGxldCBzaGFyZUFwcFJld2FyZEZ1bmN0aW9uID0gKCkgPT4ge1xuICAgICAgICAvLyAgICAgb3Bwby5zaGFyZUFwcE1lc3NhZ2Uoe1xuICAgICAgICAvLyAgICAgICAgIHRlbXBsYXRlSWQ6IFwiMncxamk4NTZwYWhkaWoyZjI5XCIsIC8vIOabv+aNouaIkOmAmui/h+WuoeaguOeahOWIhuS6q0lEXG4gICAgICAgIC8vICAgICAgICAgcXVlcnk6IFwiXCIsXG4gICAgICAgIC8vICAgICAgICAgc3VjY2VzczogKCkgPT4ge1xuICAgICAgICAvLyAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9wcG8g5YiG5Lqr5oiQ5YqfXCIpO1xuICAgICAgICAvLyAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgIC8vICAgICAgICAgfSxcbiAgICAgICAgLy8gICAgICAgICBmYWlsOiAoZSkgPT4ge1xuICAgICAgICAvLyAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9wcG8g5YiG5Lqr5aSx6LSlXCIpO1xuICAgICAgICAvLyAgICAgICAgICAgICBlcnJvckNhbGxiYWNrKGUpO1xuICAgICAgICAvLyAgICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gICAgICAgICB9LFxuXG4gICAgICAgIC8vICAgICB9KVxuICAgICAgICAvLyB9XG4gICAgICAgIC8vIC8vXG4gICAgICAgIC8vIGlmIChpc05lZWRNb2RhbCkge1xuICAgICAgICAvLyAgICAgb3Bwby5zaG93TW9kYWwoe1xuICAgICAgICAvLyAgICAgICAgIHRpdGxlOiAn5ri45oiP5aWW5YqxJyxcbiAgICAgICAgLy8gICAgICAgICBjb250ZW50OiAn6KeG6aKR5ouJ5Y+W5aSx6LSlLOWIhuS6q+a4uOaIj+S5n+WPr+mihuWPluinhumikeWlluWKsScsXG4gICAgICAgIC8vICAgICAgICAgY29uZmlybVRleHQ6ICfliIbkuqsnLFxuICAgICAgICAvLyAgICAgICAgIHNob3dDYW5jZWw6IHRydWUsXG4gICAgICAgIC8vICAgICAgICAgc3VjY2VzczogKGluZm86IHsgZXJyTXNnOiBzdHJpbmcsIGNvbmZpcm06IGJvb2xlYW4sIGNhbmNlbDogYm9vbGVhbiB9KSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdvcHBvIOWIhuS6q3N1Y2Nlc3MnKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgaWYgKGluZm8uY29uZmlybSkge1xuICAgICAgICAvLyAgICAgICAgICAgICAgICAgc2hhcmVBcHBSZXdhcmRGdW5jdGlvbigpO1xuICAgICAgICAvLyAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhudWxsKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgIH0sXG4gICAgICAgIC8vICAgICB9KVxuICAgICAgICAvLyB9IGVsc2Uge1xuICAgICAgICAvLyAgICAgc2hhcmVBcHBSZXdhcmRGdW5jdGlvbigpO1xuICAgICAgICAvLyB9XG4gICAgfVxuXG4gICAgY3JlYXRlTW9yZUdhbWVCdG4oKS8v5Yib5bu6IDzmm7TlpJrmuLjmiI8+IOaMiemSrlxuICAgIHtcbiAgICAgICAgLy8gY29uc3QgYnV0dG9uV2l0aFRleHQgPSBvcHBvLmNyZWF0ZU1vcmVHYW1lc0J1dHRvbih7XG4gICAgICAgIC8vICAgICB0eXBlOiBcInRleHRcIixcbiAgICAgICAgLy8gICAgIHN0eWxlOiB7XG4gICAgICAgIC8vICAgICAgICAgbGVmdDogMTIwLFxuICAgICAgICAvLyAgICAgICAgIHRvcDogNDAwLFxuICAgICAgICAvLyAgICAgICAgIHdpZHRoOiAxMjAsXG4gICAgICAgIC8vICAgICAgICAgaGVpZ2h0OiAxMDAsXG4gICAgICAgIC8vICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmZmZmZmZcIixcbiAgICAgICAgLy8gICAgICAgICBib3JkZXJDb2xvcjogXCIjZmZmZjAwXCIsXG4gICAgICAgIC8vICAgICAgICAgYm9yZGVyV2lkdGg6IDEwLFxuICAgICAgICAvLyAgICAgICAgIGJvcmRlclJhZGl1czogMTAsXG4gICAgICAgIC8vICAgICAgICAgdGV4dEFsaWduOiBcImxlZnRcIixcbiAgICAgICAgLy8gICAgICAgICBmb250U2l6ZTogMTMsXG4gICAgICAgIC8vICAgICAgICAgbGluZUhlaWdodDogNTAsXG4gICAgICAgIC8vICAgICAgICAgdGV4dENvbG9yOiBcIiMwMDAwMDBcIixcbiAgICAgICAgLy8gICAgIH0sXG4gICAgICAgIC8vICAgICB0ZXh0OiBcInRleHTnmoRidXR0b25cIixcbiAgICAgICAgLy8gICAgIGFjdGlvblR5cGU6IFwiYm94XCIsXG4gICAgICAgIC8vICAgICBhcHBMYXVuY2hPcHRpb25zOiBbXG4gICAgICAgIC8vICAgICAgICAge1xuICAgICAgICAvLyAgICAgICAgICAgICBhcHBJZDogdGhpcy5tX2FwcElkLFxuICAgICAgICAvLyAgICAgICAgICAgICBxdWVyeTogb3Bwby5nZXRMYXVuY2hPcHRpb25zU3luYygpLnF1ZXJ5LFxuICAgICAgICAvLyAgICAgICAgICAgICBleHRyYURhdGE6IHt9LFxuICAgICAgICAvLyAgICAgICAgIH0sXG4gICAgICAgIC8vICAgICAgICAgLy8gey4uLn1cbiAgICAgICAgLy8gICAgIF0sXG4gICAgICAgIC8vICAgICBvbk5hdmlnYXRlVG9NaW5pR2FtZUJveChyZXMpIHtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmxvZyhcIui3s+i9rOWIsOWwj+a4uOaIj+ebkuWtkFwiLCByZXMpO1xuICAgICAgICAvLyAgICAgfSxcbiAgICAgICAgLy8gfSk7XG4gICAgfVxuXG4gICAgc2hvd0ludGVyc3RpdGlhbEFkKG9uQWRDbG9zZTogRnVuY3Rpb24sIG9uRmFpbGVkOiBGdW5jdGlvbikgey8v5bGV56S65o+S5bGP5bm/5ZGK77yB77yB77yB77yBXG4gICAgICAgIC8vIGlmIChvcHBvKSB7XG5cbiAgICAgICAgLy8gICAgIGNvbnNvbGUubG9nKFwi5Yqg5oqW6Z+zIOaPkuWxjyDlub/lkYpcIik7XG4gICAgICAgIC8vICAgICB2YXIgaW50ZXJzdGl0aWFsQWQgPSBvcHBvLmNyZWF0ZUludGVyc3RpdGlhbEFkKHtcbiAgICAgICAgLy8gICAgICAgICBhZFVuaXRJZDogdGhpcy5tX0luc2VydElkLFxuICAgICAgICAvLyAgICAgfSlcbiAgICAgICAgLy8gICAgIGludGVyc3RpdGlhbEFkLmxvYWQoKVxuICAgICAgICAvLyAgICAgaW50ZXJzdGl0aWFsQWQub25Mb2FkKCgpID0+IHtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLndhcm4oJ+aPkuWxj+W5v+WRiiDliqDovb3lrozmiJAnKTtcblxuICAgICAgICAvLyAgICAgICAgIGludGVyc3RpdGlhbEFkLnNob3coKS5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgICAgIGNvbnNvbGUud2Fybign5o+S5bGP5bm/5ZGKIOaYvuekuuWksei0pSDvvJonICsgSlNPTi5zdHJpbmdpZnkoZXJyKSlcbiAgICAgICAgLy8gICAgICAgICAgICAgaW50ZXJzdGl0aWFsQWQuZGVzdHJveSgpO1xuICAgICAgICAvLyAgICAgICAgICAgICBpbnRlcnN0aXRpYWxBZCA9IG51bGw7XG4gICAgICAgIC8vICAgICAgICAgICAgIGlmIChvbkZhaWxlZCkge1xuICAgICAgICAvLyAgICAgICAgICAgICAgICAgb25GYWlsZWQoKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgIH0pXG5cbiAgICAgICAgLy8gICAgIH0pXG5cbiAgICAgICAgLy8gICAgIGludGVyc3RpdGlhbEFkLm9uRXJyb3IoKGVycikgPT4ge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUud2Fybign5o+S5bGP5bm/5ZGKIOWKoOi9veWksei0pScgKyBKU09OLnN0cmluZ2lmeShlcnIpKTtcbiAgICAgICAgLy8gICAgICAgICBpbnRlcnN0aXRpYWxBZC5kZXN0cm95KCk7XG4gICAgICAgIC8vICAgICAgICAgaW50ZXJzdGl0aWFsQWQgPSBudWxsO1xuICAgICAgICAvLyAgICAgICAgIGlmIChvbkZhaWxlZCkge1xuICAgICAgICAvLyAgICAgICAgICAgICBvbkZhaWxlZCgpO1xuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgIH0pXG5cbiAgICAgICAgLy8gICAgIGludGVyc3RpdGlhbEFkLm9uQ2xvc2UoKCkgPT4ge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUud2Fybign5o+S5bGP5bm/5ZGKIOWFs+mXrScpO1xuICAgICAgICAvLyAgICAgICAgIGlmIChpbnRlcnN0aXRpYWxBZCAhPSBudWxsKSB7XG4gICAgICAgIC8vICAgICAgICAgICAgIGludGVyc3RpdGlhbEFkLmRlc3Ryb3koKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgaW50ZXJzdGl0aWFsQWQgPSBudWxsO1xuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgICAgICBpZiAob25BZENsb3NlKSB7XG4gICAgICAgIC8vICAgICAgICAgICAgIG9uQWRDbG9zZSgpO1xuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgIH0pXG4gICAgICAgIC8vIH0gZWxzZSB7XG4gICAgICAgIC8vICAgICBvbkFkQ2xvc2UoKTtcbiAgICAgICAgLy8gfVxuICAgIH1cblxuICAgIC8v5Y6f55Sf5bm/5ZGKXG4gICAgcHJpdmF0ZSBtX25hdGl2ZUFkID0gbnVsbDtcbiAgICBwcml2YXRlIG5vd05BZElkOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgbV9uQWRsaXN0OiBPbmxvYWRDQjtcbiAgICAvL2Jhbm5lcuW5v+WRilxuICAgIHByaXZhdGUgbW93QmFubmVyOiBudW1iZXIgPSAwO1xuXG4gICAgLyoqIOWKoOi9veWOn+eUn+W5v+WRiiAqL1xuICAgIHNob3dOYXRpdmVBZChzdWNjZXNzQ2FsbGJhY2s6IChhPzogYW55KSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrOiAoZXJyb3I6IGFueSkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpIHsgLy/ljp/nlJ/lub/lkYpcbiAgICAgICAgY29uc29sZS5sb2coXCItLS0tLS0tLS0t5Y6f55Sf5bm/5ZGK5Yik5pat5YmNLS0tLS0tLS0tLVwiKTtcbiAgICAgICAgaWYgKG9wcG8pIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLeWOn+eUn+W5v+WRiuWIpOaWreWQji0tLS0tLS0tLS1cIik7XG4gICAgICAgICAgICBpZiAodGhpcy5tX25hdGl2ZUFkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5tX25hdGl2ZUFkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgICB0aGlzLm1fbmF0aXZlQWQgPSBudWxsO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB0aGlzLm1fbmF0aXZlQWQgPSBvcHBvLmNyZWF0ZU5hdGl2ZUFkKHtwb3NJZDogdGhpcy5tX25BZElkTGlzdFt0aGlzLm5vd05BZElkXX0pO1xuXG4gICAgICAgICAgICB0aGlzLm1fbmF0aXZlQWQubG9hZCgpLnRoZW4oKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKHJlcy5hZExpc3RbMF0uY3JlYXRpdmVUeXBlLCBcImNyZWF0aXZlVHlwZT09PT09PVwiKVxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5Y6f55Sf5bm/5ZGK5Yqg6L295oiQ5YqfLi4uXCIgKyByZXMpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKEpTT04uc3RyaW5naWZ5KHJlcyksIFwidGhpcy5tX25hdGl2ZUFkPT09PT09PVwiKTtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdCA6IFwiICsgcmVzLmFkTGlzdCk7XG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCItLS0tLS0tLS0tLS0gIHJlcy5hZExpc3QuYWRJZCA6IFwiICsgcmVzLmFkTGlzdC5hZElkKTsgIC8v6ZSZ6K+v5L2/55So5pa55rOVXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCItLS0tLS0tLS0tLS0gIHJlcy5hZExpc3RbMF0uYWRJZCA6IFwiICsgcmVzLmFkTGlzdFswXS5hZElkKTtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdFswXS5pbWdVcmxMaXN0WzBdIDogXCIgKyByZXMuYWRMaXN0WzBdLmltZ1VybExpc3RbMF0pO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tICB0aGlzLm1fbkFkbGlzdC5pbWdVcmxMaXN0WzBdIDogXCIgKyBKU09OLnN0cmluZ2lmeSh0aGlzLm1fbkFkbGlzdC5pbWdVcmxMaXN0KSk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLm5vd05BZElkKys7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMubm93TkFkSWQgPT0gdGhpcy5tX25BZElkTGlzdC5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5ub3dOQWRJZCA9IDA7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICB9KS5jYXRjaCgocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLljp/nlJ/lub/lkYrliqDovb3lpLHotKUuLi5cIiArIEpTT04uc3RyaW5naWZ5KHJlcykpO1xuXG4gICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhyZXMpO1xuICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHRoaXMubV9uYXRpdmVBZC5vbkxvYWQoKHJlcykgPT4ge1xuXG4gICAgICAgICAgICAgICAgdGhpcy5tX25BZGxpc3QgPSByZXMuYWRMaXN0WzBdO1xuICAgICAgICAgICAgICAgIHRoaXMubV9uYXRpdmVBZC5yZXBvcnRBZFNob3coe2FkSWQ6IHRoaXMubV9uQWRsaXN0LmFkSWR9KTsgIC8v5Y6f55Sf5bm/5ZGK5pud5YWJ5LiK5oqlXG5cbiAgICAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2sodGhpcy5tX25BZGxpc3QpO1xuXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coSlNPTi5zdHJpbmdpZnkodGhpcy5tX25hdGl2ZUFkKSwgXCJ0aGlzLm1fbmF0aXZlQWQ9PT09PT09XCIpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tICByZXMuYWRMaXN0IDogXCIgKyByZXMuYWRMaXN0KTtcbiAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdC5hZElkIDogXCIgKyByZXMuYWRMaXN0LmFkSWQpOyAgLy/plJnor6/kvb/nlKjmlrnms5VcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLSAgcmVzLmFkTGlzdFswXS5hZElkIDogXCIgKyByZXMuYWRMaXN0WzBdLmFkSWQpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tICByZXMuYWRMaXN0WzBdLmltZ1VybExpc3RbMF0gOiBcIiArIHJlcy5hZExpc3RbMF0uaW1nVXJsTGlzdFswXSk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCItLS0tLS0tLS0tLS0gIHRoaXMubV9uQWRsaXN0LmltZ1VybExpc3RbMF0gOiBcIiArIEpTT04uc3RyaW5naWZ5KHRoaXMubV9uQWRsaXN0LmltZ1VybExpc3QpKTtcblxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKiog5Y6f55Sf5bm/5ZGK54K55Ye75LiK5oqlICovXG4gICAgcmVwb3J0QWRDbGlja05hdGl2ZUFkKCkge1xuICAgICAgICBpZiAoIXRoaXMubV9uYXRpdmVBZCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9uYXRpdmVBZC5yZXBvcnRBZENsaWNrKHthZElkOiB0aGlzLm1fbkFkbGlzdC5hZElkfSk7XG4gICAgfVxuXG4gICAgLy8gcHJvdGVjdGVkIG1fQmFubmVyYWQ6IGFueSA9IG51bGxcbiAgICAvLyBwcml2YXRlIGJhbm5lclN1Y2Nlc2U6IGJvb2xlYW4gPSB0cnVlXG5cbiAgICAvLyAvL+S6kuaOqOebkuWtkC3mqKrluYVcbiAgICAvLyBwcml2YXRlIG1fYmFubmVyQWQ6IGFueSA9IG51bGw7XG4gICAgLy/kupLmjqjnm5LlrZAt5Lmd5a6r5qC8XG4gICAgcHJpdmF0ZSBtX3BvcnRhbEFkOiBhbnkgPSBudWxsO1xuXG4gICAgcHJvdGVjdGVkIG1fQmFubmVyYWQ6IGFueSA9IG51bGxcbiAgICBwcml2YXRlIGJhbm5lclN1Y2Nlc2U6IGJvb2xlYW4gPSB0cnVlXG5cbiAgICBzaG93QmFubmVyQUQobm9kZTogY2MuTm9kZSxcbiAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaz86IChlcnJvcjogYW55KSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICBvbkNsb3NlQ2FsbEJhY2s/OiAoKSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICBzZXRCYW5uZXJQb3NpdGlvbj86ICh7c2NyZWVuV2lkdGgsIHNjcmVlbkhlaWdodH0pID0+IGNjLlZlYzIpLy/lsZXnpLpiYW5uZXLlub/lkYpcbiAgICB7XG5cbiAgICAgICAgLy8gY29uc3QgeyBzY3JlZW5XaWR0aCwgc2NyZWVuSGVpZ2h0IH0gPSBvcHBvLmdldFN5c3RlbUluZm9TeW5jKCk7XG4gICAgICAgIGNvbnN0IHtzY3JlZW5XaWR0aCwgc2NyZWVuSGVpZ2h0fSA9IG9wcG8uZ2V0U3lzdGVtSW5mb1N5bmMoKTtcbiAgICAgICAgbGV0IHBvczogY2MuVmVjMiA9IHNldEJhbm5lclBvc2l0aW9uICYmIHNldEJhbm5lclBvc2l0aW9uKHtzY3JlZW5XaWR0aCwgc2NyZWVuSGVpZ2h0fSkgfHwgY2MudjIoMCwgMCk7XG5cbiAgICAgICAgdmFyIHRhcmdldEJhbm5lckFkV2lkdGggPSAyMDA7XG4gICAgICAgIGlmICh0aGlzLm1fQmFubmVyYWQgJiYgIXRoaXMuYmFubmVyU3VjY2VzZSkge1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkLmRlc3Ryb3koKVxuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkID0gbnVsbFxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRoaXMubV9CYW5uZXJhZCkge1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkLnNob3coKVxuICAgICAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiuebtOaOpeaYvuekuuaIkOWKn1wiKTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2sgJiYgZXJyb3JDYWxsYmFjayhlcnIpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiuebtOaOpeaYvuekuue7hOS7tuWHuueOsOmXrumimFwiLCBKU09OLnN0cmluZ2lmeShlcnIpKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5iYW5uZXJTdWNjZXNlID0gdHJ1ZVxuICAgICAgICBpZiAodGhpcy5tX0Jhbm5lcmFkID09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMubV9CYW5uZXJhZCA9IG9wcG8uY3JlYXRlQmFubmVyQWQoe1xuICAgICAgICAgICAgICAgIGFkVW5pdElkOiB0aGlzLm1fQmFubmVySWRMaXN0W3RoaXMubW93QmFubmVyXSxcbiAgICAgICAgICAgICAgICBhZEludGVydmFsczogMzAsXG4gICAgICAgICAgICAgICAgc3R5bGU6IHtcbiAgICAgICAgICAgICAgICAgICAgLy8gd2lkdGg6IHRhcmdldEJhbm5lckFkV2lkdGgsXG4gICAgICAgICAgICAgICAgICAgIC8vIHRvcDogc2NyZWVuSGVpZ2h0IC0gKHRhcmdldEJhbm5lckFkV2lkdGggLyAxNikgKiA5LCAvLyDmoLnmja7ns7vnu5/nuqblrprlsLrlr7jorqHnrpflh7rlub/lkYrpq5jluqZcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogcG9zLngsXG4gICAgICAgICAgICAgICAgICAgIHRvcDogcG9zLnksXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7Ly/liJvlu7pcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMubV9CYW5uZXJhZC5vblJlc2l6ZShzaXplID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKHNpemUud2lkdGgsIHNpemUuaGVpZ2h0LCBcImJhbm5lcumVv+WuvVwiKTtcbiAgICAgICAgICAgIC8vICAgICB0aGlzLm1fQmFubmVyYWQuc3R5bGUudG9wID0gc2l6ZS5oZWlnaHQ7Ly9zY3JlZW5IZWlnaHQgLSBzaXplLmhlaWdodDtcbiAgICAgICAgICAgIC8vICAgICB0aGlzLm1fQmFubmVyYWQuc3R5bGUubGVmdCA9IHNpemUud2lkdGg7Ly8oc2NyZWVuV2lkdGggLSBzaXplLndpZHRoKSAvIDI7XG4gICAgICAgICAgICAvLyAgICAgc2V0QmFubmVyUG9zaXRpb24gJiYgc2V0QmFubmVyUG9zaXRpb24oeyB4OiB0aGlzLm1fQmFubmVyYWQuc3R5bGUubGVmdCwgeTogdGhpcy5tX0Jhbm5lcmFkLnN0eWxlLnRvcCB9LFxuICAgICAgICAgICAgLy8gICAgICAgICB7IHdpZHRoOiBzaXplLndpZHRoLCBoZWlnaHQ6IHNpemUuaGVpZ2h0IH0pO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLm1fQmFubmVyYWQub25Mb2FkKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChub2RlID09IG51bGwgfHwgIW5vZGUuYWN0aXZlIHx8ICFub2RlLmlzVmFsaWQpIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVwiKTtcbiAgICAgICAgICAgICAgICByZXR1cm5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMubW93QmFubmVyKys7XG4gICAgICAgICAgICBpZiAodGhpcy5tb3dCYW5uZXIgPT0gdGhpcy5tX0Jhbm5lcklkTGlzdC5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICB0aGlzLm1vd0Jhbm5lciA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmJhbm5lclN1Y2Nlc2UgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMubV9CYW5uZXJhZFxuICAgICAgICAgICAgICAgIC5zaG93KClcbiAgICAgICAgICAgICAgICAudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tLS0tLS0tLS0tLS0tLS0tLS0tQmFubmVy5bm/5ZGK5pi+56S65oiQ5YqfXCIpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fQmFubmVyYWQub25IaWRlKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdvcHBvLWJhbm5lciDlub/lkYrpmpDol48nKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xvc2VDYWxsQmFjayAmJiBvbkNsb3NlQ2FsbEJhY2soKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiue7hOS7tuaYvuekuuWHuueOsOmXrumimFwiLCBKU09OLnN0cmluZ2lmeShlcnIpKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy5tX0Jhbm5lcmFkLm9uRXJyb3IoKGUpID0+IHtcbiAgICAgICAgICAgIHRoaXMuYmFubmVyU3VjY2VzZSA9IGZhbHNlXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLS0tLS0tLS0tLS0tLS0tLS0tLUJhbm5lcuW5v+WRiuWKoOi9vemUmeivryzplJnor6/ljp/lm6DvvJpcIiwgSlNPTi5zdHJpbmdpZnkoZSkpXG4gICAgICAgIH0pO1xuXG4gICAgfVxuXG4gICAgaGlkZUJhbm5lcigpLy/pmpDpsrliYW5uZXLlub/lkYpcbiAgICB7XG4gICAgICAgIGlmIChudWxsICE9IHRoaXMubV9CYW5uZXJhZCkge1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lcmFkLmhpZGUoKTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdiYW5uZXLlub/lkYrpmpDol4/lrozmiJAnKTtcbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgLyoqIE9QUE/kuZ3lrqvmoLzkupLmjqjnm5LlrZAgKi9cbiAgICBsb2FkQW5kU2hvd1BvcnRhbEFkKHN1Y2Nlc3NDYWxsYmFjazogKCkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKSB7IC8vIG9wcG/kupLmjqjnm5LlrZAg5Lmd5a6r5qC85bm/5ZGKXG5cbiAgICAgICAgaWYgKGNjLnN5cy5wbGF0Zm9ybSAhPSBjYy5zeXMuT1BQT19HQU1FKSByZXR1cm47XG4gICAgICAgIGlmIChvcHBvLmdldFN5c3RlbUluZm9TeW5jKCkucGxhdGZvcm1WZXJzaW9uQ29kZSA+PSAxMDc2KSB7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygn5b+r5bqU55So5bmz5Y+w54mI5pys5Y+35L2O5LqOMTA3Nu+8jOaaguS4jeaUr+aMgeS6kuaOqOebkuWtkOebuOWFsyBBUEknKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvLyBpZih0aGlzLm1fcG9ydGFsQWQpXG4gICAgICAgIC8vIHtcbiAgICAgICAgLy8gICAgIHRoaXMubV9wb3J0YWxBZC5kZXN0cm95KCk7XG4gICAgICAgIC8vICAgICB0aGlzLm1fcG9ydGFsQWQ9bnVsbDtcbiAgICAgICAgLy8gfVxuICAgICAgICBpZiAodGhpcy5tX3BvcnRhbEFkID09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMubV9wb3J0YWxBZCA9IG9wcG8uY3JlYXRlR2FtZVBvcnRhbEFkKHthZFVuaXRJZDogdGhpcy5tX1BvcnRhbElkfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLm1fcG9ydGFsQWQuc2hvdygpLnRoZW4oKCkgPT4ge1xuXG4gICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ+S6kuaOqOebkuWtkOS5neWuq+agvOW5v+WRiuaYvuekuuaIkOWKnycpO1xuXG4gICAgICAgICAgICB9KS5jYXRjaCgoKSA9PiB7XG5cbiAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrKCfkupLmjqjnm5LlrZDkuZ3lrqvmoLzlub/lkYrmmL7npLrlpLHotKUnKTtcbiAgICAgICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygn5LqS5o6o55uS5a2Q5Lmd5a6r5qC85bm/5ZGK5pi+56S65aSx6LSlJyk7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3BvcnRhbEFkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgICB0aGlzLm1fcG9ydGFsQWQgPSBudWxsO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLm1fcG9ydGFsQWQubG9hZCgpLnRoZW4oKCkgPT4ge1xuXG4gICAgICAgICAgICBjb25zb2xlLmxvZygn5LqS5o6o55uS5a2Q5Lmd5a6r5qC85bm/5ZGK5Yqg6L295oiQ5YqfJyk7XG4gICAgICAgICAgICB0aGlzLm1fcG9ydGFsQWQuc2hvdygpLnRoZW4oKCkgPT4ge1xuXG4gICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ+S6kuaOqOebkuWtkOS5neWuq+agvOW5v+WRiuaYvuekuuaIkOWKnycpO1xuXG4gICAgICAgICAgICB9KS5jYXRjaCgoZXJyKSA9PiB7XG5cbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLkupLmjqjnm5LlrZDmmL7npLrlpLHotKV+6K+356iN5ZCO6YeN6K+VXCIpXG4gICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaygn5LqS5o6o55uS5a2Q5Lmd5a6r5qC85bm/5ZGK5pi+56S65aSx6LSlJyk7XG4gICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ+S6kuaOqOebkuWtkOS5neWuq+agvOW5v+WRiuaYvuekuuWksei0pScsIEpTT04uc3RyaW5naWZ5KGVycikpO1xuICAgICAgICAgICAgICAgIHRoaXMubV9wb3J0YWxBZC5kZXN0cm95KCk7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3BvcnRhbEFkID0gbnVsbDtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIH0pLmNhdGNoKChlcnIpID0+IHtcblxuICAgICAgICAgICAgc3dpdGNoIChlcnIuZXJyQ29kZSkge1xuICAgICAgICAgICAgICAgIGNhc2UgMTAwMTpcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5ouJ5Y+W5qyh5pWw6L+H5aSa5pqC5pe25peg5rOV5pi+56S6XCIpO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLmm7TlpJrlpb3njqnliqDovb3lpLHotKV+6K+356iN5ZCO6YeN6K+VflwiKTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ+S6kuaOqOebkuWtkOS5neWuq+agvOW5v+WRiuWKoOi9veWksei0pSxlcnJvcicsIEpTT04uc3RyaW5naWZ5KGVycikpO1xuICAgICAgICAgICAgdGhpcy5tX3BvcnRhbEFkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIHRoaXMubV9wb3J0YWxBZCA9IG51bGw7XG4gICAgICAgIH0pO1xuICAgICAgICAvLyB0aGlzLm1fbmF0aXZlQWQub25FcnJvcihmdW5jdGlvbihlcnIpIHtcbiAgICAgICAgLy8gICAgIGNvbnNvbGUubG9nKEpTT04uc3RyaW5naWZ5KGVyciksXCLkupLmjqjnm5LlrZDliqDovb3lpLHotKVcIilcbiAgICAgICAgLy8gICB9KVxuICAgICAgICAvLyB0aGlzLm1fcG9ydGFsQWQub25DbG9zZShmdW5jdGlvbigpXG4gICAgICAgIC8vIHtcbiAgICAgICAgLy8gICAgIHRoaXMubV9wb3J0YWxBZC5vZmZDbG9zZSgpO1xuICAgICAgICAvLyAgICAgdGhpcy5tX3BvcnRhbEFkLmRlc3Ryb3koKTtcbiAgICAgICAgLy8gICAgIHRoaXMubV9wb3J0YWxBZD1udWxsO1xuICAgICAgICAvLyB9KTtcblxuICAgIH1cblxuICAgIGxvYWRBbmRTaG93VmlkZW9BZChzdWNjZXNzQ2FsbGJhY2s6ICgpID0+IHZvaWQsXG4gICAgICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2s6IChlcnJvcjogYW55KSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrPzogKCkgPT4gdm9pZCxcbiAgICAgICAgICAgICAgICAgICAgICAgcmVwb3J0QW5hbHl0aWNzRXhwbGFpbj86IHN0cmluZyxcbiAgICAgICAgICAgICAgICAgICAgICAgdmlkZW9JZFBvczogbnVtYmVyID0gMCk6IHZvaWQgey8vIOaYvuekuuW5v+WRilxuICAgICAgICBjb25zb2xlLmxvZygnYWQgc2hvdycpO1xuXG4gICAgICAgIGlmICh0aGlzLm1fdmlkZW9BZCA9PSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLm1fdmlkZW9BZCA9IG9wcG8uY3JlYXRlUmV3YXJkZWRWaWRlb0FkKHthZFVuaXRJZDogdGhpcy5tX2FkVW5pdElkfSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0U291bmRFbmFibGVkKGZhbHNlKTtcbiAgICAgICAgLy8gaWYgKHRoaXMubV92aWRlb0FkID09IG51bGwpIHtcbiAgICAgICAgLy8gICAgIGNvbnNvbGUuZXJyb3IoJ+WktOadoeW5v+WRiuinhumikee7hOS7tuS4jeWtmOWcqCcpO1xuICAgICAgICAvLyAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0cnVlKTtcbiAgICAgICAgLy8gICAgIGVycm9yQ2FsbGJhY2sobnVsbCk7XG4gICAgICAgIC8vICAgICByZXR1cm47XG4gICAgICAgIC8vIH1cbiAgICAgICAgbGV0IG9uRXJyb3IgPSAoZXJyKSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygnXFxcbiAgICAgICAg6KeG6aKRRXJyb3InKTtcblxuICAgICAgICB9XG4gICAgICAgIHRoaXMubV92aWRlb0FkLm9mZkVycm9yKG9uRXJyb3IpO1xuICAgICAgICB0aGlzLm1fdmlkZW9BZC5vbkVycm9yKG9uRXJyb3IpO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgb25DbG9zZSA9IChyZXMpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCcyXFxcbiAgICAgICAgICAgICAgICDop4bpopHpgIDlh7onLCk7XG5cbiAgICAgICAgICAgIGlmIChyZXMgJiYgcmVzLmlzRW5kZWQpIHtcbiAgICAgICAgICAgICAgICAvLyDnu5nkuojlpZblirFcbiAgICAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0U291bmRFbmFibGVkKHRydWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuWujOaVtOingueci+inhumikeaJjeiDveiOt+W+l+WlluWKseWTpn5cIik7XG4gICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaygn6KeG6aKR5Lit6YCU6YCA5Ye6Jyk7XG4gICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0cnVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLm9mZkNsb3NlKG9uQ2xvc2UpO1xuICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0U291bmRFbmFibGVkKHRydWUpO1xuICAgICAgICB9O1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLm1fdmlkZW9BZC5sb2FkKCkudGhlbigoKSA9PiB7XG5cbiAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLm9uQ2xvc2Uob25DbG9zZSk7XG5cbiAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLnNob3coKS50aGVuKCgpID0+IHtcblxuICAgICAgICAgICAgfSkuY2F0Y2goKCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCcxXFxcbiAgICAgICAgICAgIOinhumikeaYvuekuumUmeivrycpO1xuXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMubV92aWRlb0FkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQWQgPSBudWxsO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuinhumikeaYvuekuumUmeivr37or7fnqI3lkI7ph43or5VcIik7XG4gICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaygn6KeG6aKR5pi+56S66ZSZ6K+vJyk7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQWQub2ZmQ2xvc2Uob25DbG9zZSk7XG4gICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0cnVlKTtcblxuICAgICAgICAgICAgfSlcblxuICAgICAgICB9KS5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygnM1xcXG4gICAgICAgIOinhumikeWKoOi9vemUmeivrycpO1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi6KeG6aKR5Yqg6L295aSx6LSlfuivt+eojeWQjumHjeivlVwiKTtcbiAgICAgICAgICAgIGVycm9yQ2FsbGJhY2soJ+inhumikeWKoOi9vemUmeivrycpO1xuICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQWQub2ZmQ2xvc2Uob25DbG9zZSk7XG4gICAgICAgICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5zZXRTb3VuZEVuYWJsZWQodHJ1ZSk7XG4gICAgICAgICAgICBpZiAodGhpcy5tX3ZpZGVvQWQpIHtcbiAgICAgICAgICAgICAgICB0aGlzLm1fdmlkZW9BZC5kZXN0cm95KCk7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQWQgPSBudWxsO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLm1fdmlkZW9BZC5vbkVycm9yKChlcnIpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLm1fdmlkZW9BZCkge1xuICAgICAgICAgICAgICAgIHRoaXMubV92aWRlb0FkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgICB0aGlzLm1fdmlkZW9BZCA9IG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhKU09OLnN0cmluZ2lmeShlcnIpLCBcIuinhumikeWKoOi9vemUmeivr+WOn+WboFwiKVxuICAgICAgICB9KVxuXG5cbiAgICAgICAgLy9cbiAgICAgICAgLy8gY29uc3QgYWRVbml0SWQgPSB0aGlzLm1fYWRVbml0SWQ7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCdvcHBvIOinhumikeW5v+WRiicsIGFkVW5pdElkKTtcbiAgICAgICAgLy8gLy9cbiAgICAgICAgLy8gY29uc3QgdmlkZW9BZCA9IG9wcG8uY3JlYXRlUmV3YXJkZWRWaWRlb0FkKHtcbiAgICAgICAgLy8gICAgIGFkVW5pdElkOiBhZFVuaXRJZCxcbiAgICAgICAgLy8gfSk7XG5cbiAgICAgICAgLy8gbGV0IG9uRXJyb3IgPSAoZTogYW55KSA9PiB7XG4gICAgICAgIC8vICAgICBjb25zb2xlLmVycm9yKCdvcHBvIOinhumikeW5v+WRiumUmeivrycsIGUpO1xuICAgICAgICAvLyAgICAgdmlkZW9BZC5vZmZFcnJvcihvbkVycm9yKTtcbiAgICAgICAgLy8gICAgIHN3aXRjaCAoTnVtYmVyKGUuZXJyQ29kZSkpIHtcbiAgICAgICAgLy8gICAgICAgICAvL+ayoeacieWQiOmAgueahOW5v+WRiiDlj6/og73or6XnlKjmiLfml6DlkIjpgILnmoTlub/lkYpcbiAgICAgICAgLy8gICAgICAgICBjYXNlIDEwMDQ6IHtcbiAgICAgICAgLy8gICAgICAgICAgICAgdGhpcy5vblNoYXJlQXBwTWVzc2FnZUdldFJld2FyZChzdWNjZXNzQ2FsbGJhY2ssIGVycm9yQ2FsbGJhY2ssIGNvbXBsZXRlQ2FsbGJhY2ssIHRydWUpO1xuICAgICAgICAvLyAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgLy8gICAgICAgICB9XG4gICAgICAgIC8vICAgICAgICAgLy/lub/lkYrlj5HpgIHnmoTmrKHmlbDlt7Lovr7lvZPml6XkuIrpmZBcbiAgICAgICAgLy8gICAgICAgICAvLyBjYXNlIDEyMDAwMjoge1xuICAgICAgICAvLyAgICAgICAgIC8vICAgICBpZiAodmlkZW9JZFBvcyArIDEgPj0gdGhpcy5tX2FkVW5pdElkTGlzdC5sZW5ndGgpIHtcbiAgICAgICAgLy8gICAgICAgICAvLyAgICAgICAgIHRoaXMub25TaGFyZUFwcE1lc3NhZ2VHZXRSZXdhcmQoc3VjY2Vzc0NhbGxiYWNrLCBlcnJvckNhbGxiYWNrLCBjb21wbGV0ZUNhbGxiYWNrLCB0cnVlKTtcbiAgICAgICAgLy8gICAgICAgICAvLyAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gICAgICAgICAvLyAgICAgICAgIHRoaXMubG9hZEFuZFNob3dWaWRlb0FkKHN1Y2Nlc3NDYWxsYmFjaywgZXJyb3JDYWxsYmFjaywgY29tcGxldGVDYWxsYmFjaywgdmlkZW9JZFBvcyArIDEpO1xuICAgICAgICAvLyAgICAgICAgIC8vICAgICAgICAgcmV0dXJuO1xuICAgICAgICAvLyAgICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vICAgICAgICAgLy8gICAgIGJyZWFrO1xuICAgICAgICAvLyAgICAgICAgIC8vIH1cbiAgICAgICAgLy8gICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgIC8vICAgICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KHsgdGl0bGU6ICdlcnInICsgZS5lcnJDb2RlIH0pO1xuICAgICAgICAvLyAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgLy8gICAgICAgICB9XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vIH07XG4gICAgICAgIC8vIHZpZGVvQWQub2ZmRXJyb3Iob25FcnJvcik7XG4gICAgICAgIC8vIHZpZGVvQWQub25FcnJvcihvbkVycm9yKTtcblxuICAgICAgICAvLyAvL1xuICAgICAgICAvLyB0aGlzLnNob3dMb2FkaW5nKHsgdGl0bGU6ICfor7fmsYLkuK0nIH0pO1xuXG4gICAgICAgIC8vIGxldCBvbkNsb3NlID0gKHJlcykgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coJ29wcG8g6KeG6aKR5bm/5ZGK5YWz6ZetJywgcmVzKTtcbiAgICAgICAgLy8gICAgIGlmIChyZXMgJiYgcmVzLmlzRW5kZWQpIHtcbiAgICAgICAgLy8gICAgICAgICAvLyDnu5nkuojlpZblirFcbiAgICAgICAgLy8gICAgICAgICBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gICAgIH0gZWxzZSB7XG4gICAgICAgIC8vICAgICAgICAgLy9cbiAgICAgICAgLy8gICAgICAgICBlcnJvckNhbGxiYWNrKCfop4bpopHkuK3pgJTpgIDlh7onKTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAvLyAgICAgLy9cbiAgICAgICAgLy8gICAgIHZpZGVvQWQub2ZmQ2xvc2Uob25DbG9zZSk7XG4gICAgICAgIC8vIH07XG5cblxuICAgICAgICAvLyB2aWRlb0FkLmxvYWQoKS50aGVuKCgpID0+IHtcblxuICAgICAgICAvLyAgICAgdmlkZW9BZC5zaG93KCkudGhlbigoKSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgdmlkZW9BZC5vbkNsb3NlKG9uQ2xvc2UpO1xuICAgICAgICAvLyAgICAgICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgLy8gICAgIH0pLmNhdGNoKCgpID0+IHtcbiAgICAgICAgLy8gICAgICAgICBlcnJvckNhbGxiYWNrKCfop4bpopHmmL7npLrplJnor68nKTtcbiAgICAgICAgLy8gICAgICAgICB0aGlzLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgIC8vICAgICAgICAgLy9cbiAgICAgICAgLy8gICAgICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gICAgIH0pXG5cblxuICAgICAgICAvLyB9KS5jYXRjaCgoKSA9PiB7XG4gICAgICAgIC8vICAgICBlcnJvckNhbGxiYWNrKCfop4bpopHliqDovb3plJnor68nKTtcbiAgICAgICAgLy8gICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgLy8gICAgIC8vXG4gICAgICAgIC8vICAgICBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gfSk7XG5cblxuICAgICAgICAvL25ld1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIm9wcG8g5bm/5ZGKXCIpO1xuICAgICAgICAvLyBpZiAoIXRoaXMubV92aWRlb0FkKSB7XG4gICAgICAgIC8vICAgICBjb25zb2xlLndhcm4oXCJvcHBvIOW5v+WRiuWIm+W7ulwiKTtcbiAgICAgICAgLy8gICAgIHRoaXMubV92aWRlb0FkID0gb3Bwby5jcmVhdGVSZXdhcmRlZFZpZGVvQWQoe1xuICAgICAgICAvLyAgICAgICAgIGFkVW5pdElkOiB0aGlzLm1fYWRVbml0SWQsXG4gICAgICAgIC8vICAgICB9KTtcbiAgICAgICAgLy8gfVxuICAgICAgICAvLyBjb25zdCB2aWRlb0FkID0gb3Bwby5jcmVhdGVSZXdhcmRlZFZpZGVvQWQoe1xuICAgICAgICAvLyAgICAgYWRVbml0SWQ6IHRoaXMubV9hZFVuaXRJZCxcbiAgICAgICAgLy8gfSk7XG4gICAgICAgIC8vXG4gICAgICAgIC8vIGxldCBvbkVycm9yID0gKGU6IGFueSkgPT4ge1xuICAgICAgICAvLyAgICAgc3dpdGNoIChOdW1iZXIoZS5lcnJDb2RlKSkge1xuICAgICAgICAvLyAgICAgICAgIGNhc2UgMTAwNDoge1xuICAgICAgICAvLyAgICAgICAgICAgICB0aGlzLm9uU2hhcmVBcHBNZXNzYWdlR2V0UmV3YXJkKHN1Y2Nlc3NDYWxsYmFjaywgZXJyb3JDYWxsYmFjaywgY29tcGxldGVDYWxsYmFjaywgdHJ1ZSk7XG4gICAgICAgIC8vICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgIC8vICAgICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KHt0aXRsZTogJ2VycicgKyBlLmVyckNvZGV9KTtcbiAgICAgICAgLy8gICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIC8vICAgICAgICAgfVxuICAgICAgICAvLyAgICAgfVxuICAgICAgICAvLyB9O1xuICAgICAgICAvLyB2aWRlb0FkLm9mZkVycm9yKG9uRXJyb3IpO1xuICAgICAgICAvLyB2aWRlb0FkLm9uRXJyb3Iob25FcnJvcik7XG4gICAgICAgIC8vXG4gICAgICAgIC8vIGxldCBvbnNob3cgPSAoKSA9PiB7XG4gICAgICAgIC8vICAgICB0aGlzLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgIC8vICAgICBjb25zb2xlLmxvZyhcIm9wcG8g5bm/5ZGK5pi+56S65oiQ5YqfXCIpO1xuICAgICAgICAvLyAgICAgLy9cbiAgICAgICAgLy8gICAgIGxldCBsaXN0ZW5lciA9IChyZXMpID0+IHtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmxvZyhcIm9wcG8g5YWz6Zet5bm/5ZGKXCIsIHJlcy5pc0VuZGVkKTtcbiAgICAgICAgLy8gICAgICAgICBpZiAocmVzLmlzRW5kZWQpIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgIC8vICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgY29uc29sZS5sb2coXCJvcHBvIOW5v+WRiuacquaSreaUvuWujFwiKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgZXJyb3JDYWxsYmFjaygn5bm/5ZGK5pyq5pKt5pS+5a6MJyk7XG4gICAgICAgIC8vICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAvLyAgICAgICAgIC8v5LiN6ZyA6KaB55qE5pe25YCZXG4gICAgICAgIC8vICAgICAgICAgdmlkZW9BZC5vZmZDbG9zZShsaXN0ZW5lcik7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIC8vICAgICB2aWRlb0FkLm9uQ2xvc2UobGlzdGVuZXIpOyAvL+i/memHjOebkeWQrOW5v+WRiueahGNsb3NlIOS6i+S7tlxuICAgICAgICAvLyB9O1xuICAgICAgICAvL1xuICAgICAgICAvLyBsZXQgb25Mb2FkID0gKCkgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coXCJvcHBvIOW5v+WRiuWKoOi9veWujOaIkFwiKTtcbiAgICAgICAgLy8gICAgIHZpZGVvQWRcbiAgICAgICAgLy8gICAgICAgICAuc2hvdygpXG4gICAgICAgIC8vICAgICAgICAgLnRoZW4ob25zaG93KVxuICAgICAgICAvLyAgICAgICAgIC5jYXRjaCgpO1xuICAgICAgICAvLyAgICAgLy8gY29uc29sZS5sb2coJzU1Jyk7XG4gICAgICAgIC8vIH1cbiAgICAgICAgLy9cbiAgICAgICAgLy8gbGV0IHRyeUFnYWluID0gKGVycikgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coXCLlub/lkYrnu4Tku7blh7rnjrDpl67popgg6YeN6K+V5LiA5qyhXCIsIGVycik7XG4gICAgICAgIC8vICAgICAvLyDlj6/ku6XmiYvliqjliqDovb3kuIDmrKFcbiAgICAgICAgLy8gICAgIHZpZGVvQWQubG9hZCgpLnRoZW4oKCkgPT4ge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKFwi5omL5Yqo5Yqg6L295oiQ5YqfXCIpO1xuICAgICAgICAvLyAgICAgICAgIC8vIOWKoOi9veaIkOWKn+WQjumcgOimgeWGjeaYvuekuuW5v+WRilxuICAgICAgICAvLyAgICAgICAgIHZpZGVvQWQuc2hvdygpLnRoZW4ob25zaG93KS5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgY29uc29sZS5sb2coXCJvcHBvIOW5v+WRiuWKoOi9vT8/P1wiLCBlcnIpO1xuICAgICAgICAvLyAgICAgICAgICAgICBlcnJvckNhbGxiYWNrKCflub/lkYrliqDovb3lvILluLgnKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgIC8vICAgICAgICAgfSk7XG4gICAgICAgIC8vICAgICB9KTtcbiAgICAgICAgLy8gfVxuICAgICAgICAvL1xuICAgICAgICAvLyB0aGlzLnNob3dMb2FkaW5nKHt0aXRsZTogJ+ivt+axguS4rSd9KTtcbiAgICAgICAgLy8gdmlkZW9BZC5sb2FkKCkudGhlbihvbkxvYWQpLmNhdGNoKChlcnIpID0+IHtcbiAgICAgICAgLy8gICAgIHRyeUFnYWluKGVycik7XG4gICAgICAgIC8vIH0pO1xuICAgIH1cblxuICAgIGxvZ2luKHBhcmFtczogbG9naW5QYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgb3Bwby5sb2dpbihwYXJhbXMpO1xuICAgIH1cblxuICAgIGF1dGhvcml6ZShwYXJhbXM6IGF1dGhvcml6ZVBhcmFtcyk6IHZvaWQge1xuICAgICAgICBwYXJhbXMuc3VjY2VzcyAmJiBwYXJhbXMuc3VjY2VzcygpO1xuICAgIH1cblxuXG4gICAgcHJpdmF0ZSBtX2dhbWVSZWNvcmRUaW1lTm93OiBudW1iZXIgPSAwO1xuXG4gICAgZ2FtZVJlY29yZFN0YXJ0KHBhcmFtczogZ2FtZVJlY29yZGVyU3RhcnRQYXJhbXMsIG9uU3RhcnQ/OiAocmVzKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIC8vIGlmICghdGhpcy5pc0hhdmVTaGFyZVZpZGVvKCkpIHJldHVybjtcbiAgICAgICAgLy8gdGhpcy5tX2dhbWVSZWNvcmRUaW1lTm93ID0gRGF0ZS5ub3coKTtcbiAgICAgICAgLy8gdGhpcy5tX2dhbWVSZWNvcmRWaWRlb1VybCA9IG51bGw7XG4gICAgICAgIC8vIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLm9uU3RhcnQoKHJlcykgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coJ29wcG8g5b2V5bGP5byA5aeLJywgcmVzKTtcbiAgICAgICAgLy8gICAgIG9uU3RhcnQgJiYgb25TdGFydChyZXMpO1xuICAgICAgICAvLyB9KTtcbiAgICAgICAgLy8gdGhpcy5tX2dhbWVSZWNvcmRlck1hbmFnZXIub25TdG9wKChyZXM6IGFueSkgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coJ29wcG8g5b2V5bGP57uT5p2fJywgcmVzLnZpZGVvUGF0aCk7XG4gICAgICAgIC8vICAgICB0aGlzLm1fZ2FtZVJlY29yZFZpZGVvVXJsID0gcmVzLnZpZGVvUGF0aDtcbiAgICAgICAgLy8gfSk7XG4gICAgICAgIC8vIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLnN0YXJ0KHBhcmFtcyk7XG4gICAgfVxuXG4gICAgZ2FtZVJlY29yZFN0b3AoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAvLyBpZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSByZXR1cm47XG4gICAgICAgIC8vIGlmIChEYXRlLm5vdygpIC0gdGhpcy5tX2dhbWVSZWNvcmRUaW1lTm93IDwgMzUwMCkge1xuICAgICAgICAvLyAgICAgcmV0dXJuO1xuICAgICAgICAvLyB9XG4gICAgICAgIC8vIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLnN0b3AoKTtcbiAgICB9XG5cbiAgICBpc0dhbWVSZWNvcmRPdmVyKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5tX2dhbWVSZWNvcmRWaWRlb1VybCAhPSBudWxsO1xuICAgIH1cblxuICAgIHNoYXJlR2FtZVJlY29yZFZpZGVvKHN1Y2Nlc3NDYj86ICgpID0+IHZvaWQsIGZhaWxDYj86IChlPykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICAvLyBpZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSByZXR1cm47XG4gICAgICAgIC8vIGlmICh0aGlzLm1fZ2FtZVJlY29yZFZpZGVvVXJsKSB7XG4gICAgICAgIC8vICAgICBvcHBvLnNoYXJlQXBwTWVzc2FnZSh7XG4gICAgICAgIC8vICAgICAgICAgY2hhbm5lbDogXCJ2aWRlb1wiLFxuICAgICAgICAvLyAgICAgICAgIHRpdGxlOiBnYW1lQ29uZmlnLkdBTUVfTkFNRSxcbiAgICAgICAgLy8gICAgICAgICBkZXNjOiBnYW1lQ29uZmlnLkdBTUVfVklERU9fU0hBUkVfREVTQyxcbiAgICAgICAgLy8gICAgICAgICBleHRyYToge1xuICAgICAgICAvLyAgICAgICAgICAgICBoYXNodGFnX2xpc3Q6IFtnYW1lQ29uZmlnLkdBTUVfTkFNRV0sXG4gICAgICAgIC8vICAgICAgICAgICAgIHZpZGVvUGF0aDogdGhpcy5tX2dhbWVSZWNvcmRWaWRlb1VybCwgLy8g5Y+v5pu/5o2i5oiQ5b2V5bGP5b6X5Yiw55qE6KeG6aKR5Zyw5Z2AXG4gICAgICAgIC8vICAgICAgICAgICAgIHZpZGVvVG9waWNzOiBbZ2FtZUNvbmZpZy5HQU1FX05BTUVdLFxuICAgICAgICAvLyAgICAgICAgICAgICB2aWRlb190aXRsZTogZ2FtZUNvbmZpZy5HQU1FX1ZJREVPX1NIQVJFX1RJVExFXG4gICAgICAgIC8vICAgICAgICAgfSxcbiAgICAgICAgLy8gICAgICAgICBzdWNjZXNzKCkge1xuICAgICAgICAvLyAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIm9wcG8g5YiG5Lqr6KeG6aKR5oiQ5YqfXCIpO1xuICAgICAgICAvLyAgICAgICAgICAgICBzdWNjZXNzQ2IgJiYgc3VjY2Vzc0NiKCk7XG4gICAgICAgIC8vICAgICAgICAgfSxcbiAgICAgICAgLy8gICAgICAgICBmYWlsKGUpIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgY29uc29sZS5sb2coXCJvcHBvIOWIhuS6q+inhumikeWksei0pVwiLCBlKTtcbiAgICAgICAgLy8gICAgICAgICAgICAgZmFpbENiICYmIGZhaWxDYihlKVxuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgIH0pO1xuICAgICAgICAvLyB9IGVsc2Uge1xuICAgICAgICAvLyAgICAgZmFpbENiICYmIGZhaWxDYihudWxsKTtcbiAgICAgICAgLy8gICAgIGNvbnNvbGUubG9nKFwib3BwbyDliIbkuqvop4bpopHkuLrnqbpcIik7XG4gICAgICAgIC8vIH1cbiAgICB9XG5cbiAgICAvKipwcm9kdWN0aW9uICAgIOe6v+S4iueJiFxuICAgICBkZXZlbG9wbWVudCAgICDmtYvor5XniYhcbiAgICAgcHJldmlldyAgICDpooTop4jniYhcbiAgICAgKiAqL1xuICAgIGlzUHJvZHVjdGlvbigpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIE9wcG9BcGkuaXNQcm9kdWN0aW9uKCk7XG4gICAgfVxuXG4gICAgaXNIYXZlU2hhcmVWaWRlbygpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy/liKTmlq3mmK/lkKblkIjms5VBUFAtSURcbiAgICB2YWxpZEFwcElkKCk6IHZvaWQge1xuICAgICAgICAvLyBvcHBvLm9uU2hvdygocmVzOiB7IHF1ZXJ5LCByZWZlcmVySW5mbzogeyBhcHBJZDogc3RyaW5nLCBleHRyYURhdGE6IHt9IH0gfSkgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2cocmVzLnJlZmVyZXJJbmZvLmFwcElkLHRoaXMubV9hcHBJZCxcImFwcGlk5a+55q+UXCIpXG4gICAgICAgIC8vICAgICBpZiAocmVzLnJlZmVyZXJJbmZvLmFwcElkICE9IHRoaXMubV9hcHBJZCkge1xuICAgICAgICAvLyAgICAgICAgIGNjLmdhbWUuZW5kKCk7XG4gICAgICAgIC8vICAgICAgICAgdGhyb3cgJ+mdnuazleebl+eUqOatpOeoi+W6j+WwhuWPl+WIsOazleW+i+WItuijgSc7XG4gICAgICAgIC8vICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKCdvcHBvIEFQUC1JRCDmjojmnYPmiJDlip8nKTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfSk7XG4gICAgfVxuXG4gICAgcmVwb3J0QW5hbHl0aWNzKEV2ZW50S2V5OiBzdHJpbmcsIGRhdGE6IGFueSk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZyhcIm9wcG8g5Y+R6YCB5Z+L54K5XCIsIEV2ZW50S2V5LCBKU09OLnN0cmluZ2lmeShkYXRhKSlcbiAgICAgICAgLy8gb3Bwby5yZXBvcnRBbmFseXRpY3MoRXZlbnRLZXksIGRhdGEpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnb3BwbyDlj5HpgIHln4vngrknLCBhbmFseXRpY3MuZ2V0S2V5KCksIGFuYWx5dGljcy5nZXRPYmooKSk7XG4gICAgICAgIC8vIG9wcG8ucmVwb3J0QW5hbHl0aWNzKGFuYWx5dGljcy5nZXRLZXkoKSwgYW5hbHl0aWNzLmdldE9iaigpKTtcbiAgICAgICAgLy8gb3Bwby5yZXBvcnRBbmFseXRpY3MoJ2xvb2tWaWRlbycsIHtcbiAgICAgICAgLy8gICAgIHNyYzogJ3NldF92YWx1ZScsXG4gICAgICAgIC8vIH0pO1xuICAgIH1cblxuICAgIGNsZWFyTWVtb3J5KCk6IHZvaWQge1xuXG4gICAgfVxuXG4gICAgc2hhcmVBcHBNZXNzYWdlKGFyZ3M6IGFueSk6IHZvaWQge1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBjcmVhdGVSZXdhcmRlZFZpZGVvQWQocGFyYW06IFR0UmV3YXJkZWRWaWRlb0FkUGFyYW0pIHtcbiAgICAgICAgLy8gdGhpcy5tX3ZpZGVvQWQgPSBvcHBvLmNyZWF0ZVJld2FyZGVkVmlkZW9BZChwYXJhbSk7XG4gICAgfVxuXG4gICAgLyoqcHJvZHVjdGlvbiAgICDnur/kuIrniYhcbiAgICAgZGV2ZWxvcG1lbnQgICAg5rWL6K+V54mIXG4gICAgIHByZXZpZXcgICAg6aKE6KeI54mIXG4gICAgICogKi9cbiAgICBzdGF0aWMgaXNQcm9kdWN0aW9uKCkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG1fbG9jYWxJbkJsb2NrQ2l0eTogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgcHJpdmF0ZSBDaGVja0xvY2FsVG9CbG9ja0NpdHlMaXN0KCk6IHZvaWQge1xuICAgICAgICBPMUhELmdldE1vZHVsZXMoKS5nYW1lSHR0cE1vZHVsZS5nZXRMb2NhbFByb3BlcnR5SW5mbygocmVzKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm1fbG9jYWxJbkJsb2NrQ2l0eSA9IGdhbWVDb25maWcuSVBfQkxPQ0tfQ0lUWS5pbmNsdWRlcyhyZXMuY2l0eSk7XG4gICAgICAgIH0sIChlcnIpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUuZGVidWcoXCItLS0tLS0t6I635Y+W5Yy65Z+f5L+h5oGv6ZSZ6K+vXCIsIGVycik7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIExvY2FsSW5CbG9ja0NpdHlMaXN0KCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5tX2xvY2FsSW5CbG9ja0NpdHk7XG4gICAgfVxuXG4gICAgc2hvd01vZGFsKHBhcmFtczogTW9kYWxQYXJhbXMpOiB2b2lkIHtcbiAgICB9XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=