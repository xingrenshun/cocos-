
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/tt/ttApi.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a07bfnRZR1Pioq8UW2PE02V', 'ttApi');
// scripts/engines/services/miniGameContent/tt/ttApi.ts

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
var miniParam_1 = require("../miniParam");
var data_control_1 = require("../../../libs/data_control");
var gameEngine_1 = require("../../../gameEngine");
var tt = window['tt'];
var TtApi = /** @class */ (function (_super) {
    __extends(TtApi, _super);
    function TtApi() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        //神奇的方块字
        _this.m_appId = 'tt4e5838e5d1428dc902';
        _this.m_adUnitId = 'p2qqj13j59ljdkjh1j';
        _this.m_adUnitIdList = ['p2qqj13j59ljdkjh1j', 'c9fggc5ee25d4hfatc', '1jedh16csgg7kn2qaq'];
        _this.m_BannerId = "ifojmpqhimf59npbi3";
        _this.m_InsertId = "1l6moa695ma73jk0jr";
        //
        _this.m_accessToken = null;
        //录屏管理器
        _this.m_gameRecorderManager = null;
        //录屏文件保存完地址
        _this.m_gameRecordVideoUrl = null;
        //视频广告组件
        _this.m_videoAd = null;
        //录音管理器
        _this.m_soundRecordManager = null;
        //音频文件
        _this.m_lastRecordSoundPath = null;
        _this.m_BannerAd = null;
        _this.bannerSuccess = true;
        //错误回调监听
        _this.OnVideoAdErrorCallback = null;
        _this.wasVideo = false;
        _this.m_gameRecordTimeNow = 0;
        _this.m_localInBlockCity = false;
        return _this;
    }
    TtApi.prototype.drawHead = function (headUrl) {
        return;
    };
    TtApi.prototype.fullScreenVideo = function () {
        return;
    };
    TtApi.prototype.WidgetfullScreen = function () {
        return;
    };
    //
    TtApi.prototype.getUserInfo = function (params) {
        tt.getUserInfo(params);
    };
    TtApi.prototype.showToast = function (params) {
        tt.showToast(params);
    };
    TtApi.prototype.showLoading = function (params) {
        tt.showLoading(params);
    };
    TtApi.prototype.showModal = function (params) {
        tt.showModal(params);
    };
    TtApi.prototype.hideLoading = function () {
        tt.hideLoading();
    };
    TtApi.prototype.getSystemInfoSync = function () {
        return tt.getSystemInfoSync();
    };
    TtApi.prototype.preCreateUnits = function () {
        this.m_gameRecorderManager = tt.getGameRecorderManager();
        this.CheckLocalToBlockCityList();
        //
        tt.onMemoryWarning(function () {
            // this.showToast({title: '内存不足'});
            tt.triggerGC();
        });
    };
    TtApi.prototype.onShareAppMessageGetReward = function (successCallback, errorCallback, completeCallback, isNeedModal) {
        var _this = this;
        //
        var shareAppRewardFunction = function () {
            tt.shareAppMessage({
                templateId: "2w1ji856pahdij2f29",
                query: "",
                success: function () {
                    console.log("tt 分享成功");
                    var shareResult = miniParam_1.getLookVideoFailShareReportData('分享成功');
                    _this.reportAnalytics(shareResult.key, shareResult.obj);
                    successCallback();
                    completeCallback && completeCallback();
                },
                fail: function (e) {
                    console.log("tt 分享失败");
                    var shareResult = miniParam_1.getLookVideoFailShareReportData('分享失败');
                    _this.reportAnalytics(shareResult.key, shareResult.obj);
                    errorCallback(e);
                    completeCallback && completeCallback();
                },
            });
        };
        //
        if (isNeedModal) {
            console.log("tt 拉起分享");
            var shareResult = miniParam_1.getLookVideoFailShareReportData('拉起分享');
            this.reportAnalytics(shareResult.key, shareResult.obj);
            this.showModal({
                title: '游戏奖励',
                content: '视频拉取失败,分享游戏也可领取视频奖励',
                confirmText: '分享',
                showCancel: true,
                success: function (info) {
                    console.log('tt 分享success');
                    if (info.confirm) {
                        shareAppRewardFunction();
                    }
                    else {
                        errorCallback(null);
                        completeCallback();
                    }
                },
            });
        }
        else {
            shareAppRewardFunction();
        }
    };
    TtApi.prototype.createMoreGameBtn = function () {
        //  按钮类型为image
        var buttonWithImage = tt.createMoreGamesButton({
            type: "text",
            style: {
                left: 120,
                top: 400,
                width: 120,
                height: 100,
                backgroundColor: "#ffffff",
                borderColor: "#ffff00",
                borderWidth: 10,
                borderRadius: 10,
                textAlign: "left",
                fontSize: 13,
                lineHeight: 50,
                textColor: "#000000",
            },
            text: "text的button",
            actionType: "box",
            appLaunchOptions: [
                {
                    appId: this.m_appId,
                    query: tt.getLaunchOptionsSync().query,
                    extraData: {},
                },
            ],
            onNavigateToMiniGameBox: function (res) {
                console.log("跳转到小游戏盒子", res);
            },
        });
        var handler = function () {
            console.log("点击更多游戏按钮");
        };
        // 取消监听点击更多游戏按钮事件
        buttonWithImage.offTap(handler);
        // 监听点击更多游戏按钮事件
        buttonWithImage.onTap(handler);
        // 显示更多游戏按钮
        buttonWithImage.show();
        // // 隐藏更多游戏按钮
        //         buttonWithImage.hide();
        // // 销毁更多游戏按钮
        //         buttonWithImage.destroy();
        // const buttonWithText = tt.createMoreGamesButton({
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
        //             query: tt.getLaunchOptionsSync().query,
        //             extraData: {},
        //         },
        //         // {...}
        //     ],
        //     onNavigateToMiniGameBox(res) {
        //         console.log("跳转到小游戏盒子", res);
        //     },
        // });
    };
    TtApi.prototype.showInterstitialAd = function (onAdClose, onFailed) {
        if (tt) {
            console.log("加抖音 插屏 广告");
            var interstitialAd_1 = tt.createInterstitialAd({
                adUnitId: this.m_InsertId,
            });
            interstitialAd_1.load();
            interstitialAd_1.onLoad(function () {
                console.warn('插屏广告 加载完成');
                interstitialAd_1.show().catch(function (err) {
                    console.warn('插屏广告 显示失败 ：' + JSON.stringify(err));
                    interstitialAd_1.destroy();
                    interstitialAd_1 = null;
                    if (onFailed) {
                        onFailed();
                    }
                });
            });
            interstitialAd_1.onError(function (err) {
                console.warn('插屏广告 加载失败' + JSON.stringify(err));
                interstitialAd_1.destroy();
                interstitialAd_1 = null;
                if (onFailed) {
                    onFailed();
                }
            });
            interstitialAd_1.onClose(function () {
                console.warn('插屏广告 关闭');
                if (interstitialAd_1 != null) {
                    interstitialAd_1.destroy();
                    interstitialAd_1 = null;
                }
                if (onAdClose) {
                    onAdClose();
                }
            });
        }
        else {
            onAdClose();
        }
    };
    TtApi.prototype.showBannerAD = function (node) {
        var _this = this;
        var _a = tt.getSystemInfoSync(), windowWidth = _a.windowWidth, windowHeight = _a.windowHeight;
        var targetBannerAdWidth = 200;
        if (this.m_BannerAd && this.bannerSuccess == false) {
            this.m_BannerAd.destroy();
            this.m_BannerAd = null;
        }
        if (this.m_BannerAd) {
            this.m_BannerAd.show()
                .then(function () {
                console.log("广告显示成功");
            })
                .catch(function (err) {
                console.log("广告组件出现问题", err);
            });
            return;
        }
        this.bannerSuccess = true;
        this.m_BannerAd = tt.createBannerAd({
            adUnitId: this.m_BannerId,
            adIntervals: 30,
            style: {
                width: targetBannerAdWidth,
                top: windowHeight - (targetBannerAdWidth / 16) * 9,
            }
        }); //创建
        this.m_BannerAd.onResize(function (size) {
            console.log(size.width, size.height, "banner长宽");
            _this.m_BannerAd.style.top = windowHeight - size.height;
            _this.m_BannerAd.style.left = (windowWidth - size.width) / 2;
        });
        this.m_BannerAd.onLoad(function () {
            if (node == null || !node.active || !node.isValid) {
                return;
            }
            _this.m_BannerAd
                .show()
                .then(function () {
                console.log("广告显示成功");
            })
                .catch(function (err) {
                console.log("广告组件出现问题", err);
            });
        });
        this.m_BannerAd.onError(function (e) {
            _this.bannerSuccess = false;
            console.log("广告显示错误,错误原因：", e);
        });
    };
    TtApi.prototype.hideBanner = function () {
        if (null != this.m_BannerAd) {
            this.m_BannerAd.hide();
        }
    };
    TtApi.prototype.showNativeAd = function () {
    };
    //错误方法
    TtApi.prototype.OnVideoAdError = function (e) {
        console.error('tt 视频广告错误', e);
        //
        var reportData = miniParam_1.getVideoFailLoadOrShow(["" + e.errCode, e.errMsg]);
        this.reportAnalytics(reportData.key, reportData.obj);
    };
    TtApi.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback, reportAnalyticsExplain, videoIdPos) {
        //
        var _this = this;
        if (reportAnalyticsExplain === void 0) { reportAnalyticsExplain = '未定义说明'; }
        if (videoIdPos === void 0) { videoIdPos = 0; }
        if (this.wasVideo) {
            return;
        }
        this.wasVideo = true;
        cc.director.pause();
        // successCallback && successCallback();
        // completeCallback && completeCallback();
        // return;
        if (gameConfig_1.default.VIDIOCONTR == 0) {
            cc.director.resume();
            // setTimeout(successCallback,0.1);
            // successCallback && successCallback();
            completeCallback && completeCallback();
            this.wasVideo = false;
            return;
        }
        this.showLoading({ title: '请求中', mask: true });
        //错误上报
        if (this.OnVideoAdErrorCallback == null) {
            this.OnVideoAdErrorCallback = this.OnVideoAdError.bind(this);
        }
        //
        var adUnitId = data_control_1.default.getRandItemOfArray(this.m_adUnitIdList);
        console.log('tt 视频广告', adUnitId, reportAnalyticsExplain);
        //创建 视频
        var videoAd = tt.createRewardedVideoAd({
            adUnitId: adUnitId,
        });
        //监听 视频错误 防止重复监听
        videoAd.offError(this.OnVideoAdErrorCallback);
        videoAd.onError(this.OnVideoAdErrorCallback);
        //监听 视频关闭
        var onCloseVideoAd = function (res) {
            //
            videoAd.offClose(onCloseVideoAd);
            cc.director.resume();
            console.log('tt 视频广告关闭', res);
            if (res && res.isEnded) {
                //上报奖励
                var reportData = miniParam_1.getLookVideoReportData(reportAnalyticsExplain);
                _this.reportAnalytics(reportData.key, reportData.obj);
                // 给予奖励
                successCallback();
            }
            else {
                //上报提前关闭
                var reportLoad_1 = miniParam_1.getBeforeCloseVideoReportData(reportAnalyticsExplain);
                _this.reportAnalytics(reportLoad_1.key, reportLoad_1.obj);
                //
                errorCallback('视频中途退出');
            }
            completeCallback && completeCallback();
            _this.wasVideo = false;
        };
        //展示失败可以重试
        var onTryAgain = function (e) {
            //上报拉取
            var reportLoad = miniParam_1.getLoadVideoReportData(reportAnalyticsExplain);
            _this.reportAnalytics(reportLoad.key, reportLoad.obj);
            //
            videoAd.load().then(function () {
                //上报展示
                var reportLoad = miniParam_1.getShowVideoReportData(reportAnalyticsExplain);
                _this.reportAnalytics(reportLoad.key, reportLoad.obj);
                videoAd.show().then(function () {
                    _this.hideLoading();
                    videoAd.onClose(onCloseVideoAd);
                    //展示异常
                }).catch(function (e) {
                    errorCallback && errorCallback('视频展示异常');
                    cc.director.resume();
                    completeCallback && completeCallback();
                    _this.wasVideo = true;
                });
                //加载异常
            }).catch(function (e) {
                errorCallback && errorCallback('视频拉取异常02');
                cc.director.resume();
                completeCallback && completeCallback();
                _this.wasVideo = true;
            });
        };
        //加载 Promise
        //上报拉取
        // let reportLoad = getLoadVideoReportData(reportAnalyticsExplain);
        // this.reportAnalytics(reportLoad.key, reportLoad.obj);
        //
        // videoAd.load().then(() => {
        //上报展示
        var reportLoad = miniParam_1.getShowVideoReportData(reportAnalyticsExplain);
        this.reportAnalytics(reportLoad.key, reportLoad.obj);
        console.log('展示一次');
        videoAd.show().then(function () {
            _this.hideLoading();
            videoAd.onClose(onCloseVideoAd);
            //展示异常
        }).catch(function (e) {
            console.log('重试一次');
            onTryAgain(e);
        });
        //加载异常
        // }).catch((e) => {
        //     errorCallback && errorCallback('视频拉取异常01');
        //     completeCallback && completeCallback();
        // });
    };
    TtApi.prototype.login = function (params) {
        tt.login(params);
    };
    TtApi.prototype.authorize = function (params) {
        params.success && params.success();
    };
    //
    TtApi.prototype.operateGameLive = function () {
        console.log('tt operateGameLive');
        tt.operateGameLive({
            type: "start",
            success: function (res) {
                console.log("tt operateGameLive success", res);
            },
            fail: function (res) {
                console.log("tt operateGameLive fail", res);
                // ...
            }
        });
        tt.onGameLiveStatusChange(function (res) {
            console.log('tt 直播状态变化', res);
        });
    };
    TtApi.prototype.gameRecordStart = function (params, onStart) {
        var _this = this;
        if (!this.isHaveShareVideo())
            return;
        this.m_gameRecordTimeNow = Date.now();
        this.m_gameRecordVideoUrl = null;
        this.m_gameRecorderManager.onStart(function (res) {
            console.log('tt 录屏开始', res);
            onStart && onStart(res);
        });
        this.m_gameRecorderManager.onStop(function (res) {
            console.log('tt 录屏结束', res.videoPath);
            _this.m_gameRecordVideoUrl = res.videoPath;
        });
        this.m_gameRecorderManager.start(params);
    };
    TtApi.prototype.gameRecordStop = function () {
        if (!this.isHaveShareVideo())
            return false;
        if (Date.now() - this.m_gameRecordTimeNow < 3500) {
            return false;
        }
        this.m_gameRecorderManager.stop();
        return true;
    };
    TtApi.prototype.isGameRecordOver = function () {
        return this.m_gameRecordVideoUrl != null;
    };
    TtApi.prototype.shareGameRecordVideo = function (successCb, failCb) {
        var _this = this;
        if (!this.isHaveShareVideo())
            return;
        if (this.m_gameRecordVideoUrl) {
            tt.shareAppMessage({
                channel: "video",
                title: gameConfig_1.default.GAME_NAME,
                desc: gameConfig_1.default.GAME_VIDEO_SHARE_DESC,
                extra: {
                    hashtag_list: [gameConfig_1.default.GAME_NAME],
                    videoPath: this.m_gameRecordVideoUrl,
                    videoTopics: [gameConfig_1.default.GAME_NAME],
                    video_title: gameConfig_1.default.GAME_VIDEO_SHARE_TITLE,
                    withVideoId: true,
                    defaultBgm: 'https://v.douyin.com/JmcxWo8/',
                },
                success: function (res) {
                    var shareGameRecord = miniParam_1.getShareGameRecordReportData('分享成功');
                    _this.reportAnalytics(shareGameRecord.key, shareGameRecord.obj);
                    console.log("tt 分享视频成功");
                    //
                    console.log(res.videoId);
                    console.log(res.shareWithShareBgmStatus); //回调参数
                    console.log("分享视频成功 4");
                    successCb && successCb();
                },
                fail: function (e) {
                    var shareGameRecord = miniParam_1.getShareGameRecordReportData('分享失败');
                    _this.reportAnalytics(shareGameRecord.key, shareGameRecord.obj);
                    console.log("tt 分享视频失败", e);
                    // modules().uiControlModule.showMessageBox("分享视频时长不能少于3秒");
                    if (e.errMsg == 'shareAppMessage:cancel') {
                        gameEngine_1.modules().uiControlModule.showMessageBox("取消分享");
                    }
                    failCb && failCb(e);
                }
            });
        }
        else {
            failCb && failCb(null);
            gameEngine_1.modules().uiControlModule.showMessageBox("分享视频时长不能少于3秒");
            console.log("tt 分享视频为空");
        }
    };
    //添加桌面
    TtApi.prototype.addShortcut = function () {
        var _this = this;
        return new Promise(function (resolve, reject) {
            tt.addShortcut({
                success: function () {
                    var ret = miniParam_1.getAddShortcutReportData('添加成功');
                    _this.reportAnalytics(ret.key, ret.obj);
                    resolve(true);
                },
                fail: function () {
                    var ret = miniParam_1.getAddShortcutReportData('添加失败');
                    _this.reportAnalytics(ret.key, ret.obj);
                    resolve(false);
                }
            });
        });
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    TtApi.prototype.isProduction = function () {
        return TtApi.isProduction();
    };
    TtApi.prototype.isHaveShareVideo = function () {
        return true;
    };
    //判断是否合法APP-ID
    TtApi.prototype.validAppId = function () {
        // tt.onShow((res: { query, refererInfo: { appId: string, extraData: {} } }) => {
        //     console.log(res.refererInfo.appId,this.m_appId,"appid对比")
        //     if (res.refererInfo.appId != this.m_appId) {
        //         cc.game.end();
        //         throw '非法盗用此程序将受到法律制裁';
        //     } else {
        //         console.log('tt APP-ID 授权成功');
        //     }
        // });
    };
    TtApi.prototype.reportAnalytics = function (eventKey, data) {
        console.log("tt 发送埋点", eventKey, data);
        tt.reportAnalytics(eventKey, data);
    };
    TtApi.prototype.clearMemory = function () {
    };
    TtApi.prototype.shareAppMessage = function (args) {
    };
    TtApi.prototype.createRewardedVideoAd = function (param) {
        this.m_videoAd = tt.createRewardedVideoAd(param);
    };
    TtApi.prototype.getAccessToken = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        //没有就请求
                        if (_this.m_accessToken) {
                            resolve(_this.m_accessToken);
                            return;
                        }
                        //
                        var url = "https://developer.toutiao.com/api/apps/token?appid=" + _this.m_appId + "&secret=" + _this.m_secret + "&grant_type=client_credential";
                        tt.request({
                            url: url,
                            success: function (res) {
                                if (res.statusCode != 200) {
                                    console.error('#652错误 获取Access_token状态错误', res.errMsg, res);
                                    resolve(null);
                                    return;
                                }
                                _this.m_accessToken = res.data.access_token;
                                resolve(_this.m_accessToken);
                            },
                            fail: function (err) {
                                console.error('#654错误 获取access_token失败', err);
                                resolve(null);
                            }
                        });
                    })];
            });
        });
    };
    /**production    线上版
     development    测试版
     preview    预览版
     * */
    TtApi.isProduction = function () {
        return tt.env.VERSION == 'production';
    };
    TtApi.prototype.reportAdClickNativeAd = function () {
    };
    TtApi.prototype.getShareVideoRank = function (sortType, successCb) {
        var _this = this;
        this.getAccessToken().then(function (accessToken) {
            console.log('当前token', accessToken);
            var url = '';
            switch (sortType) {
                case miniApp_1.SHARE_VIDEO_SORT_TYPE.HOT: {
                    url = 'https://gate.snssdk.com/developer/api/get_top_video_ids_by_like';
                    break;
                }
                case miniApp_1.SHARE_VIDEO_SORT_TYPE.TIME: {
                    url = 'https://gate.snssdk.com/developer/api/get_top_video_ids_by_time';
                    break;
                }
                default: {
                    console.error('#661 错误获取排行排序类型错误');
                    return;
                }
            }
            //
            tt.request({
                url: url,
                method: "POST",
                data: {
                    app_id: _this.m_appId,
                    number_of_top: 20,
                    // tag: "testTag1", //分享视频时传入videoTag情况下，用于筛选指定tag视频
                    access_token: accessToken,
                },
                success: function (res) {
                    console.log("排行榜信息", res.data);
                    if (res.statusCode != 200) {
                        console.error('#725 错误的排行榜', res.statusCode, res.errMsg, res);
                        return;
                    }
                    if (res.data) {
                        successCb(res.data.data);
                    }
                    successCb([]);
                    // 从res中获取所需视频信息（videoId数组索引与返回数据数组索引一一对应）
                },
                fail: function (err) {
                    console.error('#736错误 ', err);
                    tt.showToast({ title: '请求超时' });
                    successCb([]);
                }
            });
        }).catch(function (e) {
            console.error('#706 异常', e);
            successCb([]);
        });
    };
    TtApi.prototype.drawUrlImage = function (url, overCb) {
        var image = tt.createImage();
        image.src = url;
        console.log("tt 加载图片", url);
        image.addEventListener("load", function (res) {
            console.log("tt 加载成功 RGBA8888", res);
            if (res && res.target && res.target.data) {
                var texture = new cc.Texture2D();
                texture.initWithElement(image /*res.target.data, cc.Texture2D.PixelFormat.RGBA8888, res.target.width, res.target.height*/);
                texture.handleLoadedTexture();
                var spf = new cc.SpriteFrame(texture);
                overCb(spf);
            }
        });
        image.addEventListener("error", function (res) {
            console.error("tt 图片加载失败", res);
        });
    };
    TtApi.prototype.showVideo = function (videoUrl) {
        console.log('tt 播放视频', videoUrl);
        //播放视频
        tt.navigateToVideoView({
            videoId: videoUrl,
            success: function (res) {
                /* res结构： {errMsg: string } */
                console.log("tt done", res);
            },
            fail: function (err) {
                switch (err.errCode) {
                    case 1002: {
                        tt.showToast({ title: '视频被删除' });
                        break;
                    }
                }
                console.error('#772 播放错误', err);
            },
        });
    };
    TtApi.prototype.subscribeMessage = function (successCallback, failCallback, completeCallback) {
        var _this = this;
        tt.requestSubscribeMessage({
            tmplIds: ['MSG11613335c650b014f0bcdffad5afb4c8cb0354113715'],
            success: function (res) {
                //订阅成功
                console.log("订阅成功", res);
                _this.showToast({ title: '订阅成功' });
                successCallback && successCallback();
            },
            fail: function (error) {
                //订阅失败
                console.log("订阅失败, 错误详情:", error);
                _this.showToast({
                    title: "订阅失败",
                    icon: "fail",
                });
                failCallback && failCallback();
            },
            complete: function (res) {
                //订阅完成
                console.log("tt.requestSubscribeMessage API调用完成: ", res);
                completeCallback && completeCallback();
            },
        });
    };
    TtApi.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
        tt.showFavoriteGuide({
            content: "一键添加到我的小程序",
            success: function (res) {
                console.log("引导组件展示成功");
                successCallback && successCallback();
            },
            fail: function (res) {
                console.warn("引导组件展示失败", res);
                failCallback && failCallback();
            },
            complete: function (res) {
                completeCallback && completeCallback();
            }
        });
    };
    TtApi.prototype.StartRecordSound = function () {
        if (this.m_soundRecordManager == null) {
            this.m_soundRecordManager = tt.getRecorderManager();
        }
        this.m_soundRecordManager.onError(function (e) {
            console.error('tt 录音错误', e.errMsg, e);
        });
        this.m_soundRecordManager.onStart(function () {
            console.log('tt 录音已开始');
        });
        //
        console.log('tt 开始录音');
        this.m_soundRecordManager.start({
            duration: 60000,
            sampleRate: 44100,
            numberOfChannels: 2,
            encodeBitRate: 128000,
            frameSize: 8000,
        });
    };
    TtApi.prototype.StopRecordSound = function (successCallback) {
        var _this = this;
        console.log('tt 结束录音');
        //
        this.m_soundRecordManager.onStop(function (res) {
            console.log('tt 录音已结束', res.tempFilePath);
            _this.m_lastRecordSoundPath = res.tempFilePath;
            successCallback && successCallback();
        });
        //
        this.m_soundRecordManager.stop();
    };
    TtApi.prototype.getChangeAudioBuffer = function (srcBuffer, scale) {
        var ctx = tt.getAudioContext();
        var buf = ctx.createBuffer(srcBuffer.numberOfChannels, srcBuffer.length * scale, srcBuffer.sampleRate);
        console.log('tt 变声可以在这执行 源长', srcBuffer.length, scale);
        for (var channel = 0; channel < buf.numberOfChannels; channel++) {
            var arr = buf.getChannelData(channel);
            var srcArr = srcBuffer.getChannelData(channel);
            console.log('tt 变声可以在这执行 目标长', buf.length);
            for (var i = 0; i < buf.length; i++) {
                arr[i] = srcArr[Math.floor(i / scale)];
            }
        }
        return buf;
    };
    TtApi.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
        var _this = this;
        if (!this.m_lastRecordSoundPath) {
            console.error('#918错误 未有的数据');
            errorCb && errorCb();
        }
        //
        scale = scale || 1;
        console.log('tt 播放变音 2', scale);
        //
        var fileSystemManager = tt.getFileSystemManager();
        fileSystemManager.readFile({
            filePath: this.m_lastRecordSoundPath,
            success: function (res) {
                console.log('tt 文件读取成功', res);
                // 播放
                var ctx = tt.getAudioContext();
                console.log('tt 开始解析', res.data);
                ctx.decodeAudioData(res.data).then(function (audioBuffer) {
                    var buf = _this.getChangeAudioBuffer(audioBuffer, scale);
                    console.log('tt 播放', buf);
                    var source = ctx.createBufferSource();
                    source.buffer = buf;
                    // source.playbackRate.value = 1 / scale;
                    source.connect(ctx.destination);
                    source.start();
                    source.onended = function () {
                        console.log("tt 播放结束", this);
                        successCb && successCb();
                    };
                }).catch(function (err) {
                    console.error("解码出错", err.name, err.message, err.code);
                    console.error("解码出错 JSON", JSON.stringify(err));
                    errorCb && errorCb();
                });
            },
            fail: function (e) {
                errorCb && errorCb();
                console.error('#927 文件读取错误', JSON.stringify(e));
            }
        });
    };
    TtApi.prototype.playerOnlineSound = function (tempo, pitch) {
        console.log('播放在线音频 14');
        //  创建一个 AudioContext
        var ctx = tt.getAudioContext();
        var request = new XMLHttpRequest();
        request.open("GET", 'http://hao.haolingsheng.com/ring/000/991/86ced5cdc9783286406185bc0738502e.mp3', true);
        /*"http://hao.haolingsheng.com/ring/000/992/833a6bfabfbde371ab75ed77c1960b53.mp3"*/
        /*http://hao.haolingsheng.com/ring/000/993/7bff75924dab3ade43248b3f4a132125.mp3*/
        request.responseType = "arraybuffer";
        //
        request.onload = function () {
            var audioData = request.response;
            console.log('收到了');
            console.log('解析在线数据', audioData);
            ctx
                .decodeAudioData(audioData)
                .then(function (audioBuffer) {
                console.log(audioBuffer);
                var source = ctx.createBufferSource();
                //
                source.buffer = audioBuffer;
                source.connect(ctx.destination);
                if (tempo == 0.5) {
                    //start
                    //end
                }
                source.start();
                source.onended = function () {
                    console.log("onended called", this);
                };
            })
                .catch(function (err) {
                console.error("解码出错", err);
            });
        };
        request.send();
    };
    TtApi.prototype.CheckLocalToBlockCityList = function () {
        this.m_localInBlockCity = false;
    };
    TtApi.prototype.LocalInBlockCityList = function () {
        return this.m_localInBlockCity;
    };
    TtApi.prototype.vibrate = function (type) {
        switch (type) {
            case miniApp_1.VIBRATE_TYPE.LONG: {
                tt.vibrateLong();
                break;
            }
            case miniApp_1.VIBRATE_TYPE.SHORT: {
                tt.vibrateShort();
                break;
            }
        }
    };
    TtApi.prototype.commitRank = function (score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                // console.debug('tt 提交分数 1');
                // if (!await this.isAntherUserInfo()) {
                //     console.debug('tt 尚未授权');
                //     if (!await this.goLoginSelect('提交排行榜分数')) {
                //         console.debug('tt 授权失败');
                //         this.showToast({title: '用户授权失败'});
                //         return Promise.resolve(false);
                //     }
                //     console.debug('tt 授权成功');
                // }
                // //设置分组
                // tt.setUserGroup({
                //     groupId: dataField.RANK_GROUP.TT_USER
                // });
                // //提交排行榜
                // const option = <dataField.RankInterface>{};
                // option.score = score;
                // option.rankId = rankId;
                // option.operaType = dataField.OPERA_TYPE.COMMIT_SCORE;
                // tt.getOpenDataContext().postMessage(option);
                // return Promise.resolve(true);
                return [2 /*return*/, new Promise(function (resolve) {
                        if (tt.setImRankData) {
                            tt.setImRankData({
                                dataType: 0,
                                value: score.toString(),
                                priority: 0,
                                extra: "extra",
                                success: function (res) {
                                    console.log("setImRankData success res: " + res);
                                    resolve(true);
                                },
                                fail: function (res) {
                                    console.log("setImRankData fail res: " + res.errMsg);
                                    resolve(false);
                                },
                            });
                        }
                        else {
                            console.log("设置排行榜分数错误,头条版本号过低");
                            resolve(false);
                        }
                    })];
            });
        });
    };
    TtApi.prototype.showRank = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.isAntherUserInfo()];
                    case 1:
                        if (!!(_a.sent())) return [3 /*break*/, 3];
                        console.debug('tt 尚未授权');
                        return [4 /*yield*/, this.goLoginSelect('提交排行榜分数')];
                    case 2:
                        if (!(_a.sent())) {
                            console.debug('tt 授权失败');
                            this.showToast({ title: '用户授权失败' });
                            return [2 /*return*/, Promise.resolve(false)];
                        }
                        console.debug('tt 授权成功');
                        _a.label = 3;
                    case 3: return [2 /*return*/, new Promise(function (resolve) {
                            if (tt.getImRankList) {
                                tt.getImRankList({
                                    relationType: "default",
                                    dataType: 0,
                                    rankType: "all",
                                    suffix: "关",
                                    rankTitle: "排行榜",
                                    success: function (res) {
                                        console.log("getImRankData success res: " + JSON.stringify(res));
                                        resolve(true);
                                    },
                                    fail: function (res) {
                                        console.log("getImRankData fail res: " + res.errMsg);
                                        resolve(true);
                                    },
                                });
                            }
                            else {
                                console.log("展示排行榜错误  头条基础版本库不支持API");
                                resolve(false);
                            }
                        })];
                }
            });
        });
    };
    //选择登录失败
    TtApi.prototype.goLoginSelect = function (title) {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                //
                console.debug('tt 授权弹提示框');
                return [2 /*return*/, new Promise(function (resolve) {
                        _this.showModal({
                            title: title,
                            content: '此功能需要授权登录账号才可使用',
                            confirmText: '登录',
                            cancelText: '取消',
                            showCancel: true,
                            success: function (result) {
                                console.debug('tt 授权弹提示框完毕');
                                //选择登录
                                if (result.confirm) {
                                    console.debug('tt 拉起登录');
                                    //
                                    _this.login({
                                        force: true,
                                        success: function (res) {
                                            console.debug('tt 登录完成 1');
                                            // this.m_currLoginCode = res.code;
                                            //可先调用拉起设置
                                            // tt.openSetting({
                                            //     success:(res) => {
                                            //         console.log(res);
                                            //     },
                                            //     fail:(res) => {
                                            //         console.log(`openSetting 调用失败`);
                                            //     },
                                            // });
                                            //授权
                                            _this.authorize({
                                                scope: "scope.userInfo",
                                                success: function () {
                                                    console.debug('tt 授权成功');
                                                    //信息获取
                                                    _this.getUserInfo({
                                                        success: function (res) {
                                                            console.debug('tt 获取用户信息成功');
                                                            resolve(true);
                                                        },
                                                        fail: function () {
                                                            resolve(false);
                                                        }
                                                    });
                                                },
                                                fail: function () {
                                                    resolve(false);
                                                }
                                            });
                                            // //获取唯一ID
                                            // if (this.m_UniqueId) {
                                            //     return;
                                            // }
                                            // //
                                            // gameHttp_module.getUserWxIdentifyByCode(this.m_currLoginCode, (res) => {
                                            //     console.debug('我的唯一ID', res);
                                            //     this.m_UniqueId = res;
                                            //     gameHttp_module.getUserWebInfo(this.m_UniqueId, (res) => {
                                            //         this.m_curWebUserInfo = JSON.parse(res);
                                            //         console.debug('读取到的数据', res);
                                            //         this.onWebInfoGetOnce();
                                            //     }, res1 => {
                                            //         this.m_curWebUserInfo = {
                                            //             m_coins: this.m_normalCoins,
                                            //             m_devilCurrLevel: 0,
                                            //             m_synthesisEquipmentList: [],
                                            //             m_unlockStamp: 0,
                                            //         }
                                            //     });
                                            // })
                                        },
                                        fail: function () {
                                            resolve(false);
                                        }
                                    });
                                }
                                else {
                                    resolve(false);
                                }
                            }, fail: function () {
                                resolve(false);
                            }
                        });
                    })];
            });
        });
    };
    TtApi.prototype.isAntherUserInfo = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        tt.getSetting({
                            //Function		否	接口调用成功的回调函数	1.3.0
                            success: function (res) {
                                console.debug('tt 设置结果', res);
                                resolve(res.authSetting["scope.userInfo"]);
                            },
                            //
                            fail: function () {
                                resolve(false);
                            },
                        });
                    })];
            });
        });
    };
    TtApi.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        console.error('#1000102904 未实现跳转');
    };
    return TtApi;
}(miniApp_1.default));
exports.default = TtApi;
/**
 //均衡器
 const equalizer = ctx.createEqualizer();
 // 或者ctx.createEqualizer(7.0, -8.0, 9.6, 9.6, 5.6, 1.6, -4.0, -8.0, -10.4, -11.2, -11.2)
 equalizer.setAMPs(
 7.0,
 -8.0,
 9.6,
 9.6,
 5.6,
 1.6,
 -4.0,
 -8.0,
 -10.4,
 -11.2,
 -11.2
 );
 source.connect(equalizer);
 equalizer.connect(ctx.destination);
 */
/**
 //start 混响
 const reverb = ctx.createReverb();
 //KTV 效果 一些常见参数可以参考ReverbNode节点内容
 reverb.roomSize = 1.17;
 reverb.damping = 0.89;
 reverb.stereoDepth = 0.86;
 reverb.dry = 1.6;
 reverb.wet = 0.41;
 source.connect(reverb);
 reverb.connect(ctx.destination);
 //end
 */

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcdHRcXHR0QXBpLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHNDQVFvQjtBQUNwQiwwREFBcUQ7QUFDckQsMENBUXNCO0FBQ3RCLDJEQUFzRDtBQUV0RCxrREFBb0Q7QUFzRHBELElBQU0sRUFBRSxHQUFRLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQztBQUM3QjtJQUFtQyx5QkFBTztJQUExQztRQUFBLHFFQTJtQ0M7UUFqbUNHLFFBQVE7UUFDRSxhQUFPLEdBQVcsc0JBQXNCLENBQUM7UUFFekMsZ0JBQVUsR0FBVyxvQkFBb0IsQ0FBQztRQUMxQyxvQkFBYyxHQUFhLENBQUMsb0JBQW9CLEVBQUUsb0JBQW9CLEVBQUUsb0JBQW9CLENBQUMsQ0FBQztRQUM5RixnQkFBVSxHQUFXLG9CQUFvQixDQUFBO1FBQ3pDLGdCQUFVLEdBQVcsb0JBQW9CLENBQUE7UUFFbkQsRUFBRTtRQUNNLG1CQUFhLEdBQVcsSUFBSSxDQUFDO1FBQ3JDLE9BQU87UUFDQywyQkFBcUIsR0FBUSxJQUFJLENBQUM7UUFDMUMsV0FBVztRQUNILDBCQUFvQixHQUFXLElBQUksQ0FBQztRQUM1QyxRQUFRO1FBQ0EsZUFBUyxHQUFjLElBQUksQ0FBQztRQUNwQyxPQUFPO1FBQ0MsMEJBQW9CLEdBQW9CLElBQUksQ0FBQztRQUNyRCxNQUFNO1FBQ0UsMkJBQXFCLEdBQVcsSUFBSSxDQUFDO1FBbU5uQyxnQkFBVSxHQUFRLElBQUksQ0FBQTtRQUN4QixtQkFBYSxHQUFZLElBQUksQ0FBQztRQWdFdEMsUUFBUTtRQUNBLDRCQUFzQixHQUFxRCxJQUFJLENBQUM7UUFVaEYsY0FBUSxHQUFZLEtBQUssQ0FBQTtRQWdJekIseUJBQW1CLEdBQVcsQ0FBQyxDQUFDO1FBaWRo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OzRCQUMvQyxDQUFDOzRCQUNELEVBQUU7NEJBQ0YsSUFBSSxFQUFFO2dDQUNGLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQzs0QkFDbkIsQ0FBQzt5QkFDSixDQUFDLENBQUM7b0JBQ1AsQ0FBQyxDQUFDLEVBQUE7OztLQUNMO0lBRUQsa0NBQWtCLEdBQWxCLFVBQW1CLEtBQWEsRUFBRSxlQUE0QixFQUFFLFlBQXlCO1FBQ3JGLE9BQU8sQ0FBQyxLQUFLLENBQUMsbUJBQW1CLENBQUMsQ0FBQztJQUN2QyxDQUFDO0lBQ0wsWUFBQztBQUFELENBM21DQSxBQTJtQ0MsQ0EzbUNrQyxpQkFBTyxHQTJtQ3pDOztBQUNEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBbUJHO0FBQ0g7Ozs7Ozs7Ozs7OztHQVlHIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG1pbmlBcHAsIHtcbiAgICBhbmFseXRpY3NCYXNlLFxuICAgIGF1dGhvcml6ZVBhcmFtcyxcbiAgICBnYW1lUmVjb3JkZXJTdGFydFBhcmFtcyxcbiAgICBnZXRVc2VySW5mb1BhcmFtcyxcbiAgICBsb2FkUGFyYW1zLFxuICAgIGxvZ2luUGFyYW1zLCBNb2RhbFBhcmFtcywgU0hBUkVfVklERU9fU09SVF9UWVBFLCBTaGFyZVZpZGVvUmFua0RldGFpbCxcbiAgICB0b2FzdFBhcmFtcywgVklCUkFURV9UWVBFXG59IGZyb20gXCIuLi9taW5pQXBwXCI7XG5pbXBvcnQgZ2FtZUNvbmZpZyBmcm9tIFwiLi4vLi4vLi4vY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQge1xuICAgIGdldEFkZFNob3J0Y3V0UmVwb3J0RGF0YSwgZ2V0QmVmb3JlQ2xvc2VWaWRlb1JlcG9ydERhdGEsXG4gICAgZ2V0TG9hZFZpZGVvUmVwb3J0RGF0YSxcbiAgICBnZXRMb29rVmlkZW9GYWlsU2hhcmVSZXBvcnREYXRhLFxuICAgIGdldExvb2tWaWRlb1JlcG9ydERhdGEsXG4gICAgZ2V0U2hhcmVHYW1lUmVjb3JkUmVwb3J0RGF0YSxcbiAgICBnZXRTaG93VmlkZW9SZXBvcnREYXRhLFxuICAgIGdldFZpZGVvRmFpbExvYWRPclNob3dcbn0gZnJvbSBcIi4uL21pbmlQYXJhbVwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vLi4vLi4vbGlicy9kYXRhX2NvbnRyb2xcIjtcbmltcG9ydCB7IGRhdGFGaWVsZCB9IGZyb20gXCIuLi9kYXRhRmllbGRcIjtcbmltcG9ydCBPMUhELCB7IG1vZHVsZXMgfSBmcm9tIFwiLi4vLi4vLi4vZ2FtZUVuZ2luZVwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIFR0UmV3YXJkZWRWaWRlb0FkUGFyYW0ge1xuICAgIC8vIOWQjeensFx05pWw5o2u57G75Z6LXHTlsZ7mgKdcdOm7mOiupOWAvFx05o+P6L+wXG4gICAgYWRVbml0SWQ6IHN0cmluZztcdFx0Ly9yZXF1aXJlZFx05bm/5ZGK5L2NIGlkXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVHRWaWRlb0FkIHtcbiAgICAvLyDpgJrov4cgbG9hZCDmlrnms5XkuLvliqjpooTliqDovb3lub/lkYrlhoXlrrnjgIJcbiAgICAvLyDmraTlpJbvvIzlnKjmmL7npLrlub/lkYrlh7rnjrDpl67popjml7bkuZ/lj6/ku6XlsJ3or5XkuLvliqggbG9hZCDkuIDmrKHjgIJcbiAgICAvLyDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZe+8jOWmguaenOW5v+WRiuW3sue7j+iHquWKqOaLieWPluaIkOWKn++8jOiwg+eUqOivpeaWueazlei/lOWbnuS4gOS4qiByZXNvbHZlZCBQcm9taXNl77ybXG4gICAgbG9hZDogKCkgPT4gUHJvbWlzZTxhbnk+O1xuICAgIC8vIOW5v+WRiuWIm+W7uuWQjum7mOiupOaYr+makOiXj+eahO+8jOWPr+S7pemAmui/h+ivpeaWueazleaYvuekuuW5v+WRiuOAgiDor6Xmlrnms5Xov5Tlm57kuIDkuKogUHJvbWlzZSDlr7nosaHjgILlvZPlub/lkYrnu4Tku7bmraPluLjojrflj5bntKDmnZDml7bvvIzor6UgUHJvbWlzZSDlr7nosaHkvJrmmK/kuIDkuKogcmVzb2x2ZWQgUHJvbWlzZeOAguW9k+W5v+WRiue7hOS7tuWPkeeUn+mUmeivr+aXtu+8jOS8muaYr+S4gOS4qiByZWplY3RlZCBQcm9taXNl77yM5Y+C5pWw5LiOZXJyb3Lkuovku7bnm5HlkKzlmajojrflvpfnmoTlj4LmlbDnm7jlkIzjgIJcbiAgICBzaG93OiAoKSA9PiBQcm9taXNlPGFueT47XG4gICAgLy/nu5HlrpogbG9hZCDkuovku7bnmoTnm5HlkKzlmajvvIznlKjmiLflnKjmiYvliqjosIPnlKggbG9hZCDmlrnms5XlkI7vvIzlub/lkYrnu4Tku7bkvJrpooTlhYjliqDovb3jgIIg5bm/5ZGK57uE5Lu25oiQ5Yqf5ouJ5Y+W5bm/5ZGK57Sg5p2Q5pe25Lya6Kem5Y+RbG9hZOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIC8v56Gu5L+d55uR5ZCs5q2k5LqL5Lu25pe277yM5byA5Y+R6ICF5Li75Yqo6LCD55So6L+HIGxvYWQg5pa55rOV44CCXG4gICAgb25Mb2FkOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vIOino+mZpOe7keWumiBsb2FkIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkxvYWQ6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG4gICAgLy/nu5HlrpogZXJyb3Ig5LqL5Lu255qE55uR5ZCs5Zmo44CCIOW5v+WRiue7hOS7tuaLieWPluW5v+WRiue0oOadkOWSjOWFtuS7luaDheWGteS4i+WmguaenOWPkeeUn+mUmeivr++8jOS8muinpuWPkWVycm9y5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCrZXJyQ29kZeWSjGVyck1zZ+WxnuaAp+eahOWvueixoeWPguaVsOOAglxuICAgIC8vICAgICBlcnJDb2RlIOivpuaDhVxuICAgIG9uRXJyb3I6IChsaXN0ZW5lcjogKGVycm9yOiBhbnkpID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy8gICAg6Kej6Zmk57uR5a6aIGVycm9yIOS6i+S7tueahOebkeWQrOWZqOOAglxuICAgIG9mZkVycm9yOiAobGlzdGVuZXI6IEZ1bmN0aW9uKSA9PiB2b2lkO1xuICAgIC8vICAgIOe7keWumiBjbG9zZSDkuovku7bnmoTnm5HlkKzlmajjgIIg5b2T55So5oi354K55Ye75LqGIFZpZGVvIOW5v+WRiuS4iueahOWFs+mXreaMiemSruaXtu+8jOS8muinpuWPkWNsb3Nl5LqL5Lu255qE55uR5ZCs5Zmo44CC55uR5ZCs5Zmo5Lya6I635b6X5LiA5Liq5YyF5ZCraXNFbmRlZOWxnuaAp+eahOWvueixoeWPguaVsO+8jOihqOW+geeUqOaIt+aYr+WQpuWujOaVtOingueci+S6huinhumikeOAglxuICAgIG9uQ2xvc2U6IChsaXN0ZW5lcjogKHJlczogeyBpc0VuZGVkOiBib29sZWFuIH0pID0+IHZvaWQpID0+IHZvaWQ7XG4gICAgLy/op6PpmaTnu5HlrpogY2xvc2Ug5LqL5Lu255qE55uR5ZCs5Zmo44CCXG4gICAgb2ZmQ2xvc2U6IChsaXN0ZW5lcjogRnVuY3Rpb24pID0+IHZvaWQ7XG4gICAgLy9cbiAgICBkZXN0cm95OiAoKSA9PiBQcm9taXNlPGFueT47XG59XG5cbi8v5byA5aeL5b2V6Z+z5Y+C5pWwXG5leHBvcnQgaW50ZXJmYWNlIFJlY29yZGVyTWdyU3RhcnRQYXJhbSB7XG4gICAgZHVyYXRpb24/OiBudW1iZXI7Ly9cdDYwMDAwXHTlkKZcdOW9lemfs+iHquWKqOWujOaIkOaXtumVv++8jOWNleS9jSBtc1x0MS4wLjBcbiAgICBzYW1wbGVSYXRlPzogbnVtYmVyOy8vXHQ4MDAwXHTlkKZcdOmHh+agt+eOh1x0MS4wLjBcbiAgICBudW1iZXJPZkNoYW5uZWxzPzogbnVtYmVyOy8vXHQxXHTlkKZcdOW9lemfs+mAmumBk+aVsFx0MS4wLjBcbiAgICBlbmNvZGVCaXRSYXRlPzogbnVtYmVyOy8vXHQ0ODAwMFx05ZCmXHTnoIHnjodcdDEuMC4wXG4gICAgZnJhbWVTaXplPzogbnVtYmVyOy8vXHQ4MDAwXHTlkKZcdOW4p+Wkp+Wwj++8jOWNleS9jSBLQuOAguWmguaenOiuvue9ruS6huWAvO+8jOmCo+S5iOavj+W9k+W9lemfs+WGheWuuei+vuWIsOW4p+Wkp+Wwj+aXtuS8mumAmui/hyBSZWNvcmRlck1hbmFnZXIub25GcmFtZVJlY29yZGVkIOi/lOWbnuWGheWuuVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJlY29yZGVyTWFuYWdlciB7XG4gICAgc3RhcnQ6IChvcHRpb24/OiBSZWNvcmRlck1nclN0YXJ0UGFyYW0pID0+IHZvaWQ7Ly9cdOW8gOWni+W9lemfs1xuICAgIHBhdXNlOiAoKSA9PiB2b2lkOy8vXHTmmoLlgZzlvZXpn7NcbiAgICByZXN1bWU6ICgpID0+IHZvaWQ7Ly9cdOe7p+e7reW9lemfs1xuICAgIHN0b3A6ICgpID0+IHZvaWQ7Ly9cdOWBnOatouW9lemfs1xuICAgIG9uU3RhcnQ6IChjYWxsYmFjazogKCkgPT4gdm9pZCkgPT4gdm9pZDsvL1x055uR5ZCs5b2V6Z+z5byA5aeL5LqL5Lu2XG4gICAgb25QYXVzZTogKGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PiB2b2lkOy8vXHTnm5HlkKzlvZXpn7PmmoLlgZzkuovku7ZcbiAgICBvblJlc3VtZTogKGNhbGxiYWNrOiAoKSA9PiB2b2lkKSA9PiB2b2lkOy8vXHTnm5HlkKzlvZXpn7Pnu6fnu63kuovku7ZcbiAgICBvblN0b3A6IChjYWxsYmFjazogKHJlczogeyB0ZW1wRmlsZVBhdGg6IHN0cmluZyB9KSA9PiB2b2lkKSA9PiB2b2lkOy8vXHTnm5HlkKzlvZXpn7Pnu5PmnZ/kuovku7ZcbiAgICBvbkVycm9yOiAoY2FsbGJhY2s6IChlOiB7IGVyck1zZzogc3RyaW5nIH0pID0+IHZvaWQpID0+IHZvaWQ7Ly9cdOebkeWQrOW9lemfs+mUmeivr+S6i+S7tlxuICAgIG9uRnJhbWVSZWNvcmRlZDogKGNhbGxiYWNrOiAocmVzOiB7IGZyYW1lQnVmZmVyOiBBcnJheUJ1ZmZlciwgaXNMYXN0RnJhbWU6IGJvb2xlYW4gfSkgPT4gdm9pZCkgPT4gdm9pZDsvL1x055uR5ZCs5bey5b2V5Yi25a6M5oyH5a6a5bin5aSn5bCP55qE5paH5Lu25LqL5Lu244CC5aaC5p6c6K6+572u5LqGIGZyYW1lU2l6Ze+8jOWImeS8muWbnuiwg+atpOS6i+S7tu+8jOS4jeiuvue9ruWImeS4jeS8muWbnuiwg1xufVxuXG5jb25zdCB0dDogYW55ID0gd2luZG93Wyd0dCddO1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVHRBcGkgZXh0ZW5kcyBtaW5pQXBwIHtcbiAgICBkcmF3SGVhZChoZWFkVXJsOiBzdHJpbmcpOiBQcm9taXNlPGNjLlNwcml0ZUZyYW1lPiB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZnVsbFNjcmVlblZpZGVvKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIFdpZGdldGZ1bGxTY3JlZW4oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgLy/npZ7lpYfnmoTmlrnlnZflrZdcbiAgICBwcm90ZWN0ZWQgbV9hcHBJZDogc3RyaW5nID0gJ3R0NGU1ODM4ZTVkMTQyOGRjOTAyJztcblxuICAgIHByb3RlY3RlZCBtX2FkVW5pdElkOiBzdHJpbmcgPSAncDJxcWoxM2o1OWxqZGtqaDFqJztcbiAgICBwcm90ZWN0ZWQgbV9hZFVuaXRJZExpc3Q6IHN0cmluZ1tdID0gWydwMnFxajEzajU5bGpka2poMWonLCAnYzlmZ2djNWVlMjVkNGhmYXRjJywgJzFqZWRoMTZjc2dnN2tuMnFhcSddO1xuICAgIHByb3RlY3RlZCBtX0Jhbm5lcklkOiBzdHJpbmcgPSBcImlmb2ptcHFoaW1mNTlucGJpM1wiXG4gICAgcHJvdGVjdGVkIG1fSW5zZXJ0SWQ6IHN0cmluZyA9IFwiMWw2bW9hNjk1bWE3M2prMGpyXCJcblxuICAgIC8vXG4gICAgcHJpdmF0ZSBtX2FjY2Vzc1Rva2VuOiBzdHJpbmcgPSBudWxsO1xuICAgIC8v5b2V5bGP566h55CG5ZmoXG4gICAgcHJpdmF0ZSBtX2dhbWVSZWNvcmRlck1hbmFnZXI6IGFueSA9IG51bGw7XG4gICAgLy/lvZXlsY/mlofku7bkv53lrZjlrozlnLDlnYBcbiAgICBwcml2YXRlIG1fZ2FtZVJlY29yZFZpZGVvVXJsOiBzdHJpbmcgPSBudWxsO1xuICAgIC8v6KeG6aKR5bm/5ZGK57uE5Lu2XG4gICAgcHJpdmF0ZSBtX3ZpZGVvQWQ6IFR0VmlkZW9BZCA9IG51bGw7XG4gICAgLy/lvZXpn7PnrqHnkIblmahcbiAgICBwcml2YXRlIG1fc291bmRSZWNvcmRNYW5hZ2VyOiBSZWNvcmRlck1hbmFnZXIgPSBudWxsO1xuICAgIC8v6Z+z6aKR5paH5Lu2XG4gICAgcHJpdmF0ZSBtX2xhc3RSZWNvcmRTb3VuZFBhdGg6IHN0cmluZyA9IG51bGw7XG5cbiAgICAvL1xuXG5cbiAgICBnZXRVc2VySW5mbyhwYXJhbXM6IGdldFVzZXJJbmZvUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHR0LmdldFVzZXJJbmZvKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgc2hvd1RvYXN0KHBhcmFtczogdG9hc3RQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgdHQuc2hvd1RvYXN0KHBhcmFtcyk7XG4gICAgfVxuXG4gICAgc2hvd0xvYWRpbmcocGFyYW1zOiBsb2FkUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHR0LnNob3dMb2FkaW5nKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgc2hvd01vZGFsKHBhcmFtczogTW9kYWxQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgdHQuc2hvd01vZGFsKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgaGlkZUxvYWRpbmcoKTogdm9pZCB7XG4gICAgICAgIHR0LmhpZGVMb2FkaW5nKClcbiAgICB9XG4gICAgZ2V0U3lzdGVtSW5mb1N5bmMoKSB7XG4gICAgICAgIHJldHVybiB0dC5nZXRTeXN0ZW1JbmZvU3luYygpXG4gICAgfVxuXG4gICAgcHJlQ3JlYXRlVW5pdHMoKTogdm9pZCB7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyID0gdHQuZ2V0R2FtZVJlY29yZGVyTWFuYWdlcigpO1xuICAgICAgICB0aGlzLkNoZWNrTG9jYWxUb0Jsb2NrQ2l0eUxpc3QoKTtcbiAgICAgICAgLy9cbiAgICAgICAgdHQub25NZW1vcnlXYXJuaW5nKCgpID0+IHtcbiAgICAgICAgICAgIC8vIHRoaXMuc2hvd1RvYXN0KHt0aXRsZTogJ+WGheWtmOS4jei2syd9KTtcbiAgICAgICAgICAgIHR0LnRyaWdnZXJHQygpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uU2hhcmVBcHBNZXNzYWdlR2V0UmV3YXJkKHN1Y2Nlc3NDYWxsYmFjazogKCkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s6ICgpID0+IHZvaWQsIGlzTmVlZE1vZGFsPzogYm9vbGVhbikge1xuICAgICAgICAvL1xuICAgICAgICBsZXQgc2hhcmVBcHBSZXdhcmRGdW5jdGlvbiA9ICgpID0+IHtcbiAgICAgICAgICAgIHR0LnNoYXJlQXBwTWVzc2FnZSh7XG4gICAgICAgICAgICAgICAgdGVtcGxhdGVJZDogXCIydzFqaTg1NnBhaGRpajJmMjlcIiwgLy8g5pu/5o2i5oiQ6YCa6L+H5a6h5qC455qE5YiG5LqrSURcbiAgICAgICAgICAgICAgICBxdWVyeTogXCJcIixcbiAgICAgICAgICAgICAgICBzdWNjZXNzOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidHQg5YiG5Lqr5oiQ5YqfXCIpO1xuICAgICAgICAgICAgICAgICAgICBsZXQgc2hhcmVSZXN1bHQgPSBnZXRMb29rVmlkZW9GYWlsU2hhcmVSZXBvcnREYXRhKCfliIbkuqvmiJDlip8nKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yZXBvcnRBbmFseXRpY3Moc2hhcmVSZXN1bHQua2V5LCBzaGFyZVJlc3VsdC5vYmopO1xuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBmYWlsOiAoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInR0IOWIhuS6q+Wksei0pVwiKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHNoYXJlUmVzdWx0ID0gZ2V0TG9va1ZpZGVvRmFpbFNoYXJlUmVwb3J0RGF0YSgn5YiG5Lqr5aSx6LSlJyk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVwb3J0QW5hbHl0aWNzKHNoYXJlUmVzdWx0LmtleSwgc2hhcmVSZXN1bHQub2JqKTtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhlKTtcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgfSxcblxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgICAvL1xuICAgICAgICBpZiAoaXNOZWVkTW9kYWwpIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidHQg5ouJ6LW35YiG5LqrXCIpO1xuICAgICAgICAgICAgbGV0IHNoYXJlUmVzdWx0ID0gZ2V0TG9va1ZpZGVvRmFpbFNoYXJlUmVwb3J0RGF0YSgn5ouJ6LW35YiG5LqrJyk7XG4gICAgICAgICAgICB0aGlzLnJlcG9ydEFuYWx5dGljcyhzaGFyZVJlc3VsdC5rZXksIHNoYXJlUmVzdWx0Lm9iaik7XG4gICAgICAgICAgICB0aGlzLnNob3dNb2RhbCh7XG4gICAgICAgICAgICAgICAgdGl0bGU6ICfmuLjmiI/lpZblirEnLFxuICAgICAgICAgICAgICAgIGNvbnRlbnQ6ICfop4bpopHmi4nlj5blpLHotKUs5YiG5Lqr5ri45oiP5Lmf5Y+v6aKG5Y+W6KeG6aKR5aWW5YqxJyxcbiAgICAgICAgICAgICAgICBjb25maXJtVGV4dDogJ+WIhuS6qycsXG4gICAgICAgICAgICAgICAgc2hvd0NhbmNlbDogdHJ1ZSxcbiAgICAgICAgICAgICAgICBzdWNjZXNzOiAoaW5mbykgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygndHQg5YiG5Lqrc3VjY2VzcycpO1xuICAgICAgICAgICAgICAgICAgICBpZiAoaW5mby5jb25maXJtKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzaGFyZUFwcFJld2FyZEZ1bmN0aW9uKCk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrKG51bGwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzaGFyZUFwcFJld2FyZEZ1bmN0aW9uKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjcmVhdGVNb3JlR2FtZUJ0bigpLy/liJvlu7rmm7TlpJrmuLjmiI/mjInpkq5cbiAgICB7XG4gICAgICAgIC8vICDmjInpkq7nsbvlnovkuLppbWFnZVxuICAgICAgICBjb25zdCBidXR0b25XaXRoSW1hZ2UgPSB0dC5jcmVhdGVNb3JlR2FtZXNCdXR0b24oe1xuICAgICAgICAgICAgdHlwZTogXCJ0ZXh0XCIsXG4gICAgICAgICAgICBzdHlsZToge1xuICAgICAgICAgICAgICAgIGxlZnQ6IDEyMCxcbiAgICAgICAgICAgICAgICB0b3A6IDQwMCxcbiAgICAgICAgICAgICAgICB3aWR0aDogMTIwLFxuICAgICAgICAgICAgICAgIGhlaWdodDogMTAwLFxuICAgICAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogXCIjZmZmZmZmXCIsXG4gICAgICAgICAgICAgICAgYm9yZGVyQ29sb3I6IFwiI2ZmZmYwMFwiLFxuICAgICAgICAgICAgICAgIGJvcmRlcldpZHRoOiAxMCxcbiAgICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6IDEwLFxuICAgICAgICAgICAgICAgIHRleHRBbGlnbjogXCJsZWZ0XCIsXG4gICAgICAgICAgICAgICAgZm9udFNpemU6IDEzLFxuICAgICAgICAgICAgICAgIGxpbmVIZWlnaHQ6IDUwLFxuICAgICAgICAgICAgICAgIHRleHRDb2xvcjogXCIjMDAwMDAwXCIsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgdGV4dDogXCJ0ZXh055qEYnV0dG9uXCIsXG4gICAgICAgICAgICBhY3Rpb25UeXBlOiBcImJveFwiLFxuICAgICAgICAgICAgYXBwTGF1bmNoT3B0aW9uczogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgYXBwSWQ6IHRoaXMubV9hcHBJZCxcbiAgICAgICAgICAgICAgICAgICAgcXVlcnk6IHR0LmdldExhdW5jaE9wdGlvbnNTeW5jKCkucXVlcnksXG4gICAgICAgICAgICAgICAgICAgIGV4dHJhRGF0YToge30sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAvLyB7Li4ufVxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIG9uTmF2aWdhdGVUb01pbmlHYW1lQm94KHJlcykge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi6Lez6L2s5Yiw5bCP5ri45oiP55uS5a2QXCIsIHJlcyk7XG4gICAgICAgICAgICB9LFxuICAgICAgICB9KTtcblxuICAgICAgICBsZXQgaGFuZGxlciA9ICgpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi54K55Ye75pu05aSa5ri45oiP5oyJ6ZKuXCIpO1xuICAgICAgICB9O1xuICAgICAgICAvLyDlj5bmtojnm5HlkKzngrnlh7vmm7TlpJrmuLjmiI/mjInpkq7kuovku7ZcbiAgICAgICAgYnV0dG9uV2l0aEltYWdlLm9mZlRhcChoYW5kbGVyKTtcbiAgICAgICAgLy8g55uR5ZCs54K55Ye75pu05aSa5ri45oiP5oyJ6ZKu5LqL5Lu2XG4gICAgICAgIGJ1dHRvbldpdGhJbWFnZS5vblRhcChoYW5kbGVyKTtcbiAgICAgICAgLy8g5pi+56S65pu05aSa5ri45oiP5oyJ6ZKuXG4gICAgICAgIGJ1dHRvbldpdGhJbWFnZS5zaG93KCk7XG4gICAgICAgIC8vIC8vIOmakOiXj+abtOWkmua4uOaIj+aMiemSrlxuICAgICAgICAvLyAgICAgICAgIGJ1dHRvbldpdGhJbWFnZS5oaWRlKCk7XG4gICAgICAgIC8vIC8vIOmUgOavgeabtOWkmua4uOaIj+aMiemSrlxuICAgICAgICAvLyAgICAgICAgIGJ1dHRvbldpdGhJbWFnZS5kZXN0cm95KCk7XG4gICAgICAgIC8vIGNvbnN0IGJ1dHRvbldpdGhUZXh0ID0gdHQuY3JlYXRlTW9yZUdhbWVzQnV0dG9uKHtcbiAgICAgICAgLy8gICAgIHR5cGU6IFwidGV4dFwiLFxuICAgICAgICAvLyAgICAgc3R5bGU6IHtcbiAgICAgICAgLy8gICAgICAgICBsZWZ0OiAxMjAsXG4gICAgICAgIC8vICAgICAgICAgdG9wOiA0MDAsXG4gICAgICAgIC8vICAgICAgICAgd2lkdGg6IDEyMCxcbiAgICAgICAgLy8gICAgICAgICBoZWlnaHQ6IDEwMCxcbiAgICAgICAgLy8gICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiI2ZmZmZmZlwiLFxuICAgICAgICAvLyAgICAgICAgIGJvcmRlckNvbG9yOiBcIiNmZmZmMDBcIixcbiAgICAgICAgLy8gICAgICAgICBib3JkZXJXaWR0aDogMTAsXG4gICAgICAgIC8vICAgICAgICAgYm9yZGVyUmFkaXVzOiAxMCxcbiAgICAgICAgLy8gICAgICAgICB0ZXh0QWxpZ246IFwibGVmdFwiLFxuICAgICAgICAvLyAgICAgICAgIGZvbnRTaXplOiAxMyxcbiAgICAgICAgLy8gICAgICAgICBsaW5lSGVpZ2h0OiA1MCxcbiAgICAgICAgLy8gICAgICAgICB0ZXh0Q29sb3I6IFwiIzAwMDAwMFwiLFxuICAgICAgICAvLyAgICAgfSxcbiAgICAgICAgLy8gICAgIHRleHQ6IFwidGV4dOeahGJ1dHRvblwiLFxuICAgICAgICAvLyAgICAgYWN0aW9uVHlwZTogXCJib3hcIixcbiAgICAgICAgLy8gICAgIGFwcExhdW5jaE9wdGlvbnM6IFtcbiAgICAgICAgLy8gICAgICAgICB7XG4gICAgICAgIC8vICAgICAgICAgICAgIGFwcElkOiB0aGlzLm1fYXBwSWQsXG4gICAgICAgIC8vICAgICAgICAgICAgIHF1ZXJ5OiB0dC5nZXRMYXVuY2hPcHRpb25zU3luYygpLnF1ZXJ5LFxuICAgICAgICAvLyAgICAgICAgICAgICBleHRyYURhdGE6IHt9LFxuICAgICAgICAvLyAgICAgICAgIH0sXG4gICAgICAgIC8vICAgICAgICAgLy8gey4uLn1cbiAgICAgICAgLy8gICAgIF0sXG4gICAgICAgIC8vICAgICBvbk5hdmlnYXRlVG9NaW5pR2FtZUJveChyZXMpIHtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmxvZyhcIui3s+i9rOWIsOWwj+a4uOaIj+ebkuWtkFwiLCByZXMpO1xuICAgICAgICAvLyAgICAgfSxcbiAgICAgICAgLy8gfSk7XG4gICAgfVxuXG4gICAgc2hvd0ludGVyc3RpdGlhbEFkKG9uQWRDbG9zZTogKCkgPT4gdm9pZCwgb25GYWlsZWQ6ICgpID0+IHZvaWQpIHsvL+WxleekuuaPkuWxj+W5v+WRiu+8ge+8ge+8ge+8gVxuICAgICAgICBpZiAodHQpIHtcblxuICAgICAgICAgICAgY29uc29sZS5sb2coXCLliqDmipbpn7Mg5o+S5bGPIOW5v+WRilwiKTtcbiAgICAgICAgICAgIGxldCBpbnRlcnN0aXRpYWxBZCA9IHR0LmNyZWF0ZUludGVyc3RpdGlhbEFkKHtcbiAgICAgICAgICAgICAgICBhZFVuaXRJZDogdGhpcy5tX0luc2VydElkLFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIGludGVyc3RpdGlhbEFkLmxvYWQoKVxuICAgICAgICAgICAgaW50ZXJzdGl0aWFsQWQub25Mb2FkKCgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oJ+aPkuWxj+W5v+WRiiDliqDovb3lrozmiJAnKTtcblxuICAgICAgICAgICAgICAgIGludGVyc3RpdGlhbEFkLnNob3coKS5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUud2Fybign5o+S5bGP5bm/5ZGKIOaYvuekuuWksei0pSDvvJonICsgSlNPTi5zdHJpbmdpZnkoZXJyKSlcbiAgICAgICAgICAgICAgICAgICAgaW50ZXJzdGl0aWFsQWQuZGVzdHJveSgpO1xuICAgICAgICAgICAgICAgICAgICBpbnRlcnN0aXRpYWxBZCA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIGlmIChvbkZhaWxlZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25GYWlsZWQoKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pXG5cbiAgICAgICAgICAgIH0pXG5cbiAgICAgICAgICAgIGludGVyc3RpdGlhbEFkLm9uRXJyb3IoKGVycikgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUud2Fybign5o+S5bGP5bm/5ZGKIOWKoOi9veWksei0pScgKyBKU09OLnN0cmluZ2lmeShlcnIpKTtcbiAgICAgICAgICAgICAgICBpbnRlcnN0aXRpYWxBZC5kZXN0cm95KCk7XG4gICAgICAgICAgICAgICAgaW50ZXJzdGl0aWFsQWQgPSBudWxsO1xuICAgICAgICAgICAgICAgIGlmIChvbkZhaWxlZCkge1xuICAgICAgICAgICAgICAgICAgICBvbkZhaWxlZCgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG5cbiAgICAgICAgICAgIGludGVyc3RpdGlhbEFkLm9uQ2xvc2UoKCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUud2Fybign5o+S5bGP5bm/5ZGKIOWFs+mXrScpO1xuICAgICAgICAgICAgICAgIGlmIChpbnRlcnN0aXRpYWxBZCAhPSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGludGVyc3RpdGlhbEFkLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgICAgICAgaW50ZXJzdGl0aWFsQWQgPSBudWxsO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAob25BZENsb3NlKSB7XG4gICAgICAgICAgICAgICAgICAgIG9uQWRDbG9zZSgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvbkFkQ2xvc2UoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByb3RlY3RlZCBtX0Jhbm5lckFkOiBhbnkgPSBudWxsXG4gICAgcHJpdmF0ZSBiYW5uZXJTdWNjZXNzOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIHNob3dCYW5uZXJBRChub2RlOiBjYy5Ob2RlKS8v5bGV56S6YmFubmVy5bm/5ZGKXG4gICAge1xuICAgICAgICBjb25zdCB7IHdpbmRvd1dpZHRoLCB3aW5kb3dIZWlnaHQgfSA9IHR0LmdldFN5c3RlbUluZm9TeW5jKCk7XG4gICAgICAgIGxldCB0YXJnZXRCYW5uZXJBZFdpZHRoID0gMjAwO1xuICAgICAgICBpZiAodGhpcy5tX0Jhbm5lckFkICYmIHRoaXMuYmFubmVyU3VjY2VzcyA9PSBmYWxzZSkge1xuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lckFkLmRlc3Ryb3koKVxuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lckFkID0gbnVsbFxuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLm1fQmFubmVyQWQpIHtcbiAgICAgICAgICAgIHRoaXMubV9CYW5uZXJBZC5zaG93KClcbiAgICAgICAgICAgICAgICAudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5bm/5ZGK5pi+56S65oiQ5YqfXCIpO1xuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgLmNhdGNoKChlcnIpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLlub/lkYrnu4Tku7blh7rnjrDpl67pophcIiwgZXJyKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG4gICAgICAgIHRoaXMuYmFubmVyU3VjY2VzcyA9IHRydWVcbiAgICAgICAgdGhpcy5tX0Jhbm5lckFkID0gdHQuY3JlYXRlQmFubmVyQWQoe1xuICAgICAgICAgICAgYWRVbml0SWQ6IHRoaXMubV9CYW5uZXJJZCxcbiAgICAgICAgICAgIGFkSW50ZXJ2YWxzOiAzMCxcbiAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgICAgd2lkdGg6IHRhcmdldEJhbm5lckFkV2lkdGgsXG4gICAgICAgICAgICAgICAgdG9wOiB3aW5kb3dIZWlnaHQgLSAodGFyZ2V0QmFubmVyQWRXaWR0aCAvIDE2KSAqIDksIC8vIOagueaNruezu+e7n+e6puWumuWwuuWvuOiuoeeul+WHuuW5v+WRiumrmOW6plxuICAgICAgICAgICAgfVxuICAgICAgICB9KTsvL+WIm+W7ulxuICAgICAgICB0aGlzLm1fQmFubmVyQWQub25SZXNpemUoc2l6ZSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhzaXplLndpZHRoLCBzaXplLmhlaWdodCwgXCJiYW5uZXLplb/lrr1cIik7XG4gICAgICAgICAgICB0aGlzLm1fQmFubmVyQWQuc3R5bGUudG9wID0gd2luZG93SGVpZ2h0IC0gc2l6ZS5oZWlnaHQ7XG4gICAgICAgICAgICB0aGlzLm1fQmFubmVyQWQuc3R5bGUubGVmdCA9ICh3aW5kb3dXaWR0aCAtIHNpemUud2lkdGgpIC8gMjtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMubV9CYW5uZXJBZC5vbkxvYWQoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKG5vZGUgPT0gbnVsbCB8fCAhbm9kZS5hY3RpdmUgfHwgIW5vZGUuaXNWYWxpZCkge1xuICAgICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5tX0Jhbm5lckFkXG4gICAgICAgICAgICAgICAgLnNob3coKVxuICAgICAgICAgICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLlub/lkYrmmL7npLrmiJDlip9cIik7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuW5v+WRiue7hOS7tuWHuueOsOmXrumimFwiLCBlcnIpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5tX0Jhbm5lckFkLm9uRXJyb3IoKGUpID0+IHtcbiAgICAgICAgICAgIHRoaXMuYmFubmVyU3VjY2VzcyA9IGZhbHNlXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIuW5v+WRiuaYvuekuumUmeivryzplJnor6/ljp/lm6DvvJpcIiwgZSlcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBoaWRlQmFubmVyKCkvL+makOmyuWJhbm5lcuW5v+WRilxuICAgIHtcbiAgICAgICAgaWYgKG51bGwgIT0gdGhpcy5tX0Jhbm5lckFkKSB7XG4gICAgICAgICAgICB0aGlzLm1fQmFubmVyQWQuaGlkZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc2hvd05hdGl2ZUFkKCkge1xuXG4gICAgfVxuXG4gICAgLy/plJnor6/lm57osIPnm5HlkKxcbiAgICBwcml2YXRlIE9uVmlkZW9BZEVycm9yQ2FsbGJhY2s6IChlOiB7IGVyckNvZGU6IG51bWJlciwgZXJyTXNnOiBzdHJpbmcgfSkgPT4gdm9pZCA9IG51bGw7XG5cbiAgICAvL+mUmeivr+aWueazlVxuICAgIHByaXZhdGUgT25WaWRlb0FkRXJyb3IoZTogeyBlcnJDb2RlOiBudW1iZXIsIGVyck1zZzogc3RyaW5nIH0pIHtcbiAgICAgICAgY29uc29sZS5lcnJvcigndHQg6KeG6aKR5bm/5ZGK6ZSZ6K+vJywgZSk7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCByZXBvcnREYXRhID0gZ2V0VmlkZW9GYWlsTG9hZE9yU2hvdyhbYCR7ZS5lcnJDb2RlfWAsIGUuZXJyTXNnXSk7XG4gICAgICAgIHRoaXMucmVwb3J0QW5hbHl0aWNzKHJlcG9ydERhdGEua2V5LCByZXBvcnREYXRhLm9iaik7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB3YXNWaWRlbzogYm9vbGVhbiA9IGZhbHNlXG4gICAgbG9hZEFuZFNob3dWaWRlb0FkKHN1Y2Nlc3NDYWxsYmFjazogKCkgPT4gdm9pZCxcbiAgICAgICAgZXJyb3JDYWxsYmFjazogKGVycm9yOiBhbnkpID0+IHZvaWQsXG4gICAgICAgIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLFxuICAgICAgICByZXBvcnRBbmFseXRpY3NFeHBsYWluOiBzdHJpbmcgPSAn5pyq5a6a5LmJ6K+05piOJyxcbiAgICAgICAgdmlkZW9JZFBvczogbnVtYmVyID0gMCk6IHZvaWQgey8vIOaYvuekuuW5v+WRilxuICAgICAgICAvL1xuXG4gICAgICAgIGlmICh0aGlzLndhc1ZpZGVvKSB7XG4gICAgICAgICAgICByZXR1cm5cbiAgICAgICAgfVxuICAgICAgICB0aGlzLndhc1ZpZGVvID0gdHJ1ZTtcbiAgICAgICAgY2MuZGlyZWN0b3IucGF1c2UoKTtcbiAgICAgICAgLy8gc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAvLyBjb21wbGV0ZUNhbGxiYWNrICYmIGNvbXBsZXRlQ2FsbGJhY2soKTtcbiAgICAgICAgLy8gcmV0dXJuO1xuICAgICAgICBpZiAoZ2FtZUNvbmZpZy5WSURJT0NPTlRSID09IDApIHtcbiAgICAgICAgICAgIGNjLmRpcmVjdG9yLnJlc3VtZSgpO1xuICAgICAgICAgICAgLy8gc2V0VGltZW91dChzdWNjZXNzQ2FsbGJhY2ssMC4xKTtcbiAgICAgICAgICAgIC8vIHN1Y2Nlc3NDYWxsYmFjayAmJiBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgdGhpcy53YXNWaWRlbyA9IGZhbHNlO1xuICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnNob3dMb2FkaW5nKHsgdGl0bGU6ICfor7fmsYLkuK0nLCBtYXNrOiB0cnVlIH0pO1xuICAgICAgICAvL+mUmeivr+S4iuaKpVxuICAgICAgICBpZiAodGhpcy5PblZpZGVvQWRFcnJvckNhbGxiYWNrID09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMuT25WaWRlb0FkRXJyb3JDYWxsYmFjayA9IHRoaXMuT25WaWRlb0FkRXJyb3IuYmluZCh0aGlzKTtcbiAgICAgICAgfVxuICAgICAgICAvL1xuICAgICAgICBjb25zdCBhZFVuaXRJZCA9IGRhdGFfY29udHJvbC5nZXRSYW5kSXRlbU9mQXJyYXkodGhpcy5tX2FkVW5pdElkTGlzdCk7XG4gICAgICAgIGNvbnNvbGUubG9nKCd0dCDop4bpopHlub/lkYonLCBhZFVuaXRJZCwgcmVwb3J0QW5hbHl0aWNzRXhwbGFpbik7XG5cbiAgICAgICAgLy/liJvlu7og6KeG6aKRXG4gICAgICAgIGNvbnN0IHZpZGVvQWQ6IFR0VmlkZW9BZCA9IHR0LmNyZWF0ZVJld2FyZGVkVmlkZW9BZCh7XG4gICAgICAgICAgICBhZFVuaXRJZDogYWRVbml0SWQsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8v55uR5ZCsIOinhumikemUmeivryDpmLLmraLph43lpI3nm5HlkKxcbiAgICAgICAgdmlkZW9BZC5vZmZFcnJvcih0aGlzLk9uVmlkZW9BZEVycm9yQ2FsbGJhY2spO1xuICAgICAgICB2aWRlb0FkLm9uRXJyb3IodGhpcy5PblZpZGVvQWRFcnJvckNhbGxiYWNrKTtcblxuICAgICAgICAvL+ebkeWQrCDop4bpopHlhbPpl61cbiAgICAgICAgbGV0IG9uQ2xvc2VWaWRlb0FkID0gKHJlcykgPT4ge1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHZpZGVvQWQub2ZmQ2xvc2Uob25DbG9zZVZpZGVvQWQpO1xuICAgICAgICAgICAgY2MuZGlyZWN0b3IucmVzdW1lKCk7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygndHQg6KeG6aKR5bm/5ZGK5YWz6ZetJywgcmVzKTtcbiAgICAgICAgICAgIGlmIChyZXMgJiYgcmVzLmlzRW5kZWQpIHtcbiAgICAgICAgICAgICAgICAvL+S4iuaKpeWlluWKsVxuICAgICAgICAgICAgICAgIGxldCByZXBvcnREYXRhID0gZ2V0TG9va1ZpZGVvUmVwb3J0RGF0YShyZXBvcnRBbmFseXRpY3NFeHBsYWluKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJlcG9ydEFuYWx5dGljcyhyZXBvcnREYXRhLmtleSwgcmVwb3J0RGF0YS5vYmopO1xuICAgICAgICAgICAgICAgIC8vIOe7meS6iOWlluWKsVxuICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvL+S4iuaKpeaPkOWJjeWFs+mXrVxuICAgICAgICAgICAgICAgIGxldCByZXBvcnRMb2FkID0gZ2V0QmVmb3JlQ2xvc2VWaWRlb1JlcG9ydERhdGEocmVwb3J0QW5hbHl0aWNzRXhwbGFpbik7XG4gICAgICAgICAgICAgICAgdGhpcy5yZXBvcnRBbmFseXRpY3MocmVwb3J0TG9hZC5rZXksIHJlcG9ydExvYWQub2JqKTtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2soJ+inhumikeS4remAlOmAgOWHuicpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICB0aGlzLndhc1ZpZGVvID0gZmFsc2VcbiAgICAgICAgfTtcblxuICAgICAgICAvL+WxleekuuWksei0peWPr+S7pemHjeivlVxuICAgICAgICBsZXQgb25UcnlBZ2FpbiA9IChlOiBhbnkpID0+IHtcbiAgICAgICAgICAgIC8v5LiK5oql5ouJ5Y+WXG4gICAgICAgICAgICBsZXQgcmVwb3J0TG9hZCA9IGdldExvYWRWaWRlb1JlcG9ydERhdGEocmVwb3J0QW5hbHl0aWNzRXhwbGFpbik7XG4gICAgICAgICAgICB0aGlzLnJlcG9ydEFuYWx5dGljcyhyZXBvcnRMb2FkLmtleSwgcmVwb3J0TG9hZC5vYmopO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHZpZGVvQWQubG9hZCgpLnRoZW4oKCkgPT4ge1xuICAgICAgICAgICAgICAgIC8v5LiK5oql5bGV56S6XG4gICAgICAgICAgICAgICAgbGV0IHJlcG9ydExvYWQgPSBnZXRTaG93VmlkZW9SZXBvcnREYXRhKHJlcG9ydEFuYWx5dGljc0V4cGxhaW4pO1xuICAgICAgICAgICAgICAgIHRoaXMucmVwb3J0QW5hbHl0aWNzKHJlcG9ydExvYWQua2V5LCByZXBvcnRMb2FkLm9iaik7XG4gICAgICAgICAgICAgICAgdmlkZW9BZC5zaG93KCkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgICAgICAgICAgdmlkZW9BZC5vbkNsb3NlKG9uQ2xvc2VWaWRlb0FkKTtcbiAgICAgICAgICAgICAgICAgICAgLy/lsZXnpLrlvILluLhcbiAgICAgICAgICAgICAgICB9KS5jYXRjaCgoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBlcnJvckNhbGxiYWNrICYmIGVycm9yQ2FsbGJhY2soJ+inhumikeWxleekuuW8guW4uCcpO1xuICAgICAgICAgICAgICAgICAgICBjYy5kaXJlY3Rvci5yZXN1bWUoKTtcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMud2FzVmlkZW8gPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgLy/liqDovb3lvILluLhcbiAgICAgICAgICAgIH0pLmNhdGNoKChlKSA9PiB7XG4gICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayAmJiBlcnJvckNhbGxiYWNrKCfop4bpopHmi4nlj5blvILluLgwMicpO1xuICAgICAgICAgICAgICAgIGNjLmRpcmVjdG9yLnJlc3VtZSgpO1xuICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgIHRoaXMud2FzVmlkZW8gPSB0cnVlO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICAvL+WKoOi9vSBQcm9taXNlXG4gICAgICAgIC8v5LiK5oql5ouJ5Y+WXG4gICAgICAgIC8vIGxldCByZXBvcnRMb2FkID0gZ2V0TG9hZFZpZGVvUmVwb3J0RGF0YShyZXBvcnRBbmFseXRpY3NFeHBsYWluKTtcbiAgICAgICAgLy8gdGhpcy5yZXBvcnRBbmFseXRpY3MocmVwb3J0TG9hZC5rZXksIHJlcG9ydExvYWQub2JqKTtcbiAgICAgICAgLy9cbiAgICAgICAgLy8gdmlkZW9BZC5sb2FkKCkudGhlbigoKSA9PiB7XG4gICAgICAgIC8v5LiK5oql5bGV56S6XG4gICAgICAgIGxldCByZXBvcnRMb2FkID0gZ2V0U2hvd1ZpZGVvUmVwb3J0RGF0YShyZXBvcnRBbmFseXRpY3NFeHBsYWluKTtcbiAgICAgICAgdGhpcy5yZXBvcnRBbmFseXRpY3MocmVwb3J0TG9hZC5rZXksIHJlcG9ydExvYWQub2JqKTtcbiAgICAgICAgY29uc29sZS5sb2coJ+WxleekuuS4gOasoScpO1xuICAgICAgICB2aWRlb0FkLnNob3coKS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgIHZpZGVvQWQub25DbG9zZShvbkNsb3NlVmlkZW9BZCk7XG4gICAgICAgICAgICAvL+WxleekuuW8guW4uFxuICAgICAgICB9KS5jYXRjaCgoZSkgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ+mHjeivleS4gOasoScpO1xuICAgICAgICAgICAgb25UcnlBZ2FpbihlKTtcbiAgICAgICAgfSlcbiAgICAgICAgLy/liqDovb3lvILluLhcbiAgICAgICAgLy8gfSkuY2F0Y2goKGUpID0+IHtcbiAgICAgICAgLy8gICAgIGVycm9yQ2FsbGJhY2sgJiYgZXJyb3JDYWxsYmFjaygn6KeG6aKR5ouJ5Y+W5byC5bi4MDEnKTtcbiAgICAgICAgLy8gICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAvLyB9KTtcbiAgICB9XG5cbiAgICBsb2dpbihwYXJhbXM6IGxvZ2luUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHR0LmxvZ2luKHBhcmFtcyk7XG4gICAgfVxuXG4gICAgYXV0aG9yaXplKHBhcmFtczogYXV0aG9yaXplUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHBhcmFtcy5zdWNjZXNzICYmIHBhcmFtcy5zdWNjZXNzKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX2dhbWVSZWNvcmRUaW1lTm93OiBudW1iZXIgPSAwO1xuXG4gICAgLy9cbiAgICBvcGVyYXRlR2FtZUxpdmUoKTogdm9pZCB7XG4gICAgICAgIGNvbnNvbGUubG9nKCd0dCBvcGVyYXRlR2FtZUxpdmUnKTtcbiAgICAgICAgdHQub3BlcmF0ZUdhbWVMaXZlKHtcbiAgICAgICAgICAgIHR5cGU6IFwic3RhcnRcIixcbiAgICAgICAgICAgIHN1Y2Nlc3MocmVzKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJ0dCBvcGVyYXRlR2FtZUxpdmUgc3VjY2Vzc1wiLCByZXMpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGZhaWwocmVzKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJ0dCBvcGVyYXRlR2FtZUxpdmUgZmFpbFwiLCByZXMpO1xuICAgICAgICAgICAgICAgIC8vIC4uLlxuICAgICAgICAgICAgfVxuICAgICAgICB9KVxuXG4gICAgICAgIHR0Lm9uR2FtZUxpdmVTdGF0dXNDaGFuZ2UoKHJlcykgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ3R0IOebtOaSreeKtuaAgeWPmOWMlicsIHJlcyk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGdhbWVSZWNvcmRTdGFydChwYXJhbXM6IGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLCBvblN0YXJ0PzogKHJlcykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSByZXR1cm47XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkVGltZU5vdyA9IERhdGUubm93KCk7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkVmlkZW9VcmwgPSBudWxsO1xuICAgICAgICB0aGlzLm1fZ2FtZVJlY29yZGVyTWFuYWdlci5vblN0YXJ0KChyZXMpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCd0dCDlvZXlsY/lvIDlp4snLCByZXMpO1xuICAgICAgICAgICAgb25TdGFydCAmJiBvblN0YXJ0KHJlcyk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLm1fZ2FtZVJlY29yZGVyTWFuYWdlci5vblN0b3AoKHJlczogYW55KSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygndHQg5b2V5bGP57uT5p2fJywgcmVzLnZpZGVvUGF0aCk7XG4gICAgICAgICAgICB0aGlzLm1fZ2FtZVJlY29yZFZpZGVvVXJsID0gcmVzLnZpZGVvUGF0aDtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMubV9nYW1lUmVjb3JkZXJNYW5hZ2VyLnN0YXJ0KHBhcmFtcyk7XG4gICAgfVxuXG4gICAgZ2FtZVJlY29yZFN0b3AoKTogYm9vbGVhbiB7XG4gICAgICAgIGlmICghdGhpcy5pc0hhdmVTaGFyZVZpZGVvKCkpIHJldHVybiBmYWxzZTtcbiAgICAgICAgaWYgKERhdGUubm93KCkgLSB0aGlzLm1fZ2FtZVJlY29yZFRpbWVOb3cgPCAzNTAwKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tX2dhbWVSZWNvcmRlck1hbmFnZXIuc3RvcCgpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpc0dhbWVSZWNvcmRPdmVyKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdGhpcy5tX2dhbWVSZWNvcmRWaWRlb1VybCAhPSBudWxsO1xuICAgIH1cblxuICAgIHNoYXJlR2FtZVJlY29yZFZpZGVvKHN1Y2Nlc3NDYj86ICgpID0+IHZvaWQsIGZhaWxDYj86IChlPykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMuaXNIYXZlU2hhcmVWaWRlbygpKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLm1fZ2FtZVJlY29yZFZpZGVvVXJsKSB7XG4gICAgICAgICAgICB0dC5zaGFyZUFwcE1lc3NhZ2Uoe1xuICAgICAgICAgICAgICAgIGNoYW5uZWw6IFwidmlkZW9cIixcbiAgICAgICAgICAgICAgICB0aXRsZTogZ2FtZUNvbmZpZy5HQU1FX05BTUUsXG4gICAgICAgICAgICAgICAgZGVzYzogZ2FtZUNvbmZpZy5HQU1FX1ZJREVPX1NIQVJFX0RFU0MsXG4gICAgICAgICAgICAgICAgZXh0cmE6IHtcbiAgICAgICAgICAgICAgICAgICAgaGFzaHRhZ19saXN0OiBbZ2FtZUNvbmZpZy5HQU1FX05BTUVdLFxuICAgICAgICAgICAgICAgICAgICB2aWRlb1BhdGg6IHRoaXMubV9nYW1lUmVjb3JkVmlkZW9VcmwsIC8vIOWPr+abv+aNouaIkOW9leWxj+W+l+WIsOeahOinhumikeWcsOWdgFxuICAgICAgICAgICAgICAgICAgICB2aWRlb1RvcGljczogW2dhbWVDb25maWcuR0FNRV9OQU1FXSxcbiAgICAgICAgICAgICAgICAgICAgdmlkZW9fdGl0bGU6IGdhbWVDb25maWcuR0FNRV9WSURFT19TSEFSRV9USVRMRSxcbiAgICAgICAgICAgICAgICAgICAgd2l0aFZpZGVvSWQ6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGRlZmF1bHRCZ206ICdodHRwczovL3YuZG91eWluLmNvbS9KbWN4V284LycsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBzdWNjZXNzOiAocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBzaGFyZUdhbWVSZWNvcmQgPSBnZXRTaGFyZUdhbWVSZWNvcmRSZXBvcnREYXRhKCfliIbkuqvmiJDlip8nKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yZXBvcnRBbmFseXRpY3Moc2hhcmVHYW1lUmVjb3JkLmtleSwgc2hhcmVHYW1lUmVjb3JkLm9iaik7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidHQg5YiG5Lqr6KeG6aKR5oiQ5YqfXCIpO1xuICAgICAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhyZXMudmlkZW9JZCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKHJlcy5zaGFyZVdpdGhTaGFyZUJnbVN0YXR1cyk7IC8v5Zue6LCD5Y+C5pWwXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5YiG5Lqr6KeG6aKR5oiQ5YqfIDRcIik7XG4gICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYiAmJiBzdWNjZXNzQ2IoKTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGZhaWw6IChlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBzaGFyZUdhbWVSZWNvcmQgPSBnZXRTaGFyZUdhbWVSZWNvcmRSZXBvcnREYXRhKCfliIbkuqvlpLHotKUnKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yZXBvcnRBbmFseXRpY3Moc2hhcmVHYW1lUmVjb3JkLmtleSwgc2hhcmVHYW1lUmVjb3JkLm9iaik7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidHQg5YiG5Lqr6KeG6aKR5aSx6LSlXCIsIGUpO1xuICAgICAgICAgICAgICAgICAgICAvLyBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5YiG5Lqr6KeG6aKR5pe26ZW/5LiN6IO95bCR5LqOM+enklwiKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGUuZXJyTXNnID09ICdzaGFyZUFwcE1lc3NhZ2U6Y2FuY2VsJykge1xuICAgICAgICAgICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuWPlua2iOWIhuS6q1wiKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBmYWlsQ2IgJiYgZmFpbENiKGUpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBmYWlsQ2IgJiYgZmFpbENiKG51bGwpO1xuICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuWIhuS6q+inhumikeaXtumVv+S4jeiDveWwkeS6jjPnp5JcIik7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcInR0IOWIhuS6q+inhumikeS4uuepulwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8v5re75Yqg5qGM6Z2iXG4gICAgYWRkU2hvcnRjdXQoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICB0dC5hZGRTaG9ydGN1dCh7XG4gICAgICAgICAgICAgICAgc3VjY2VzczogKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBsZXQgcmV0ID0gZ2V0QWRkU2hvcnRjdXRSZXBvcnREYXRhKCfmt7vliqDmiJDlip8nKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yZXBvcnRBbmFseXRpY3MocmV0LmtleSwgcmV0Lm9iaik7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUodHJ1ZSk7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBmYWlsOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGxldCByZXQgPSBnZXRBZGRTaG9ydGN1dFJlcG9ydERhdGEoJ+a3u+WKoOWksei0pScpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnJlcG9ydEFuYWx5dGljcyhyZXQua2V5LCByZXQub2JqKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqcHJvZHVjdGlvbiAgICDnur/kuIrniYhcbiAgICAgZGV2ZWxvcG1lbnQgICAg5rWL6K+V54mIXG4gICAgIHByZXZpZXcgICAg6aKE6KeI54mIXG4gICAgICogKi9cbiAgICBpc1Byb2R1Y3Rpb24oKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiBUdEFwaS5pc1Byb2R1Y3Rpb24oKTtcbiAgICB9XG5cbiAgICBpc0hhdmVTaGFyZVZpZGVvKCk6IGJvb2xlYW4ge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvL+WIpOaWreaYr+WQpuWQiOazlUFQUC1JRFxuICAgIHZhbGlkQXBwSWQoKTogdm9pZCB7XG4gICAgICAgIC8vIHR0Lm9uU2hvdygocmVzOiB7IHF1ZXJ5LCByZWZlcmVySW5mbzogeyBhcHBJZDogc3RyaW5nLCBleHRyYURhdGE6IHt9IH0gfSkgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5sb2cocmVzLnJlZmVyZXJJbmZvLmFwcElkLHRoaXMubV9hcHBJZCxcImFwcGlk5a+55q+UXCIpXG4gICAgICAgIC8vICAgICBpZiAocmVzLnJlZmVyZXJJbmZvLmFwcElkICE9IHRoaXMubV9hcHBJZCkge1xuICAgICAgICAvLyAgICAgICAgIGNjLmdhbWUuZW5kKCk7XG4gICAgICAgIC8vICAgICAgICAgdGhyb3cgJ+mdnuazleebl+eUqOatpOeoi+W6j+WwhuWPl+WIsOazleW+i+WItuijgSc7XG4gICAgICAgIC8vICAgICB9IGVsc2Uge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKCd0dCBBUFAtSUQg5o6I5p2D5oiQ5YqfJyk7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vIH0pO1xuICAgIH1cblxuICAgIHJlcG9ydEFuYWx5dGljcyhldmVudEtleTogc3RyaW5nLCBkYXRhOiBhbnkpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJ0dCDlj5HpgIHln4vngrlcIiwgZXZlbnRLZXksIGRhdGEpO1xuICAgICAgICB0dC5yZXBvcnRBbmFseXRpY3MoZXZlbnRLZXksIGRhdGEpO1xuICAgIH1cblxuICAgIGNsZWFyTWVtb3J5KCk6IHZvaWQge1xuXG4gICAgfVxuXG4gICAgc2hhcmVBcHBNZXNzYWdlKGFyZ3M6IGFueSk6IHZvaWQge1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBjcmVhdGVSZXdhcmRlZFZpZGVvQWQocGFyYW06IFR0UmV3YXJkZWRWaWRlb0FkUGFyYW0pIHtcbiAgICAgICAgdGhpcy5tX3ZpZGVvQWQgPSB0dC5jcmVhdGVSZXdhcmRlZFZpZGVvQWQocGFyYW0pO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgZ2V0QWNjZXNzVG9rZW4oKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgLy/msqHmnInlsLHor7fmsYJcbiAgICAgICAgICAgIGlmICh0aGlzLm1fYWNjZXNzVG9rZW4pIHtcbiAgICAgICAgICAgICAgICByZXNvbHZlKHRoaXMubV9hY2Nlc3NUb2tlbik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIGNvbnN0IHVybCA9IGBodHRwczovL2RldmVsb3Blci50b3V0aWFvLmNvbS9hcGkvYXBwcy90b2tlbj9hcHBpZD0ke3RoaXMubV9hcHBJZH0mc2VjcmV0PSR7dGhpcy5tX3NlY3JldH0mZ3JhbnRfdHlwZT1jbGllbnRfY3JlZGVudGlhbGBcbiAgICAgICAgICAgIHR0LnJlcXVlc3Qoe1xuICAgICAgICAgICAgICAgIHVybDogdXJsLFxuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXM6IHsgc3RhdHVzQ29kZTogbnVtYmVyLCBlcnJNc2c6IHN0cmluZywgaGVhZGVyOiBvYmplY3QsIGRhdGE6IHsgYWNjZXNzX3Rva2VuOiBzdHJpbmcsIGV4cGlyZXNfaW46IG51bWJlciB9IH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlcy5zdGF0dXNDb2RlICE9IDIwMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzY1MumUmeivryDojrflj5ZBY2Nlc3NfdG9rZW7nirbmgIHplJnor68nLCByZXMuZXJyTXNnLCByZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShudWxsKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fYWNjZXNzVG9rZW4gPSByZXMuZGF0YS5hY2Nlc3NfdG9rZW47XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUodGhpcy5tX2FjY2Vzc1Rva2VuKTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGZhaWw6IChlcnI6IHsgZXJyTXNnOiBzdHJpbmcgfSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNjU06ZSZ6K+vIOiOt+WPlmFjY2Vzc190b2tlbuWksei0pScsIGVycik7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUobnVsbCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICAvKipwcm9kdWN0aW9uICAgIOe6v+S4iueJiFxuICAgICBkZXZlbG9wbWVudCAgICDmtYvor5XniYhcbiAgICAgcHJldmlldyAgICDpooTop4jniYhcbiAgICAgKiAqL1xuICAgIHN0YXRpYyBpc1Byb2R1Y3Rpb24oKSB7XG4gICAgICAgIHJldHVybiB0dC5lbnYuVkVSU0lPTiA9PSAncHJvZHVjdGlvbic7XG4gICAgfVxuXG4gICAgcmVwb3J0QWRDbGlja05hdGl2ZUFkKCk6IHZvaWQge1xuICAgIH1cblxuICAgIGdldFNoYXJlVmlkZW9SYW5rKHNvcnRUeXBlOiBTSEFSRV9WSURFT19TT1JUX1RZUEUsIHN1Y2Nlc3NDYjogKGRhdGE6IFNoYXJlVmlkZW9SYW5rRGV0YWlsW10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5nZXRBY2Nlc3NUb2tlbigpLnRoZW4oKGFjY2Vzc1Rva2VuOiBzdHJpbmcpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCflvZPliY10b2tlbicsIGFjY2Vzc1Rva2VuKTtcbiAgICAgICAgICAgIGxldCB1cmw6IHN0cmluZyA9ICcnO1xuICAgICAgICAgICAgc3dpdGNoIChzb3J0VHlwZSkge1xuICAgICAgICAgICAgICAgIGNhc2UgU0hBUkVfVklERU9fU09SVF9UWVBFLkhPVDoge1xuICAgICAgICAgICAgICAgICAgICB1cmwgPSAnaHR0cHM6Ly9nYXRlLnNuc3Nkay5jb20vZGV2ZWxvcGVyL2FwaS9nZXRfdG9wX3ZpZGVvX2lkc19ieV9saWtlJztcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNhc2UgU0hBUkVfVklERU9fU09SVF9UWVBFLlRJTUU6IHtcbiAgICAgICAgICAgICAgICAgICAgdXJsID0gJ2h0dHBzOi8vZ2F0ZS5zbnNzZGsuY29tL2RldmVsb3Blci9hcGkvZ2V0X3RvcF92aWRlb19pZHNfYnlfdGltZSc7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM2NjEg6ZSZ6K+v6I635Y+W5o6S6KGM5o6S5bqP57G75Z6L6ZSZ6K+vJyk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgdHQucmVxdWVzdCh7XG4gICAgICAgICAgICAgICAgdXJsOiB1cmwsXG4gICAgICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgICAgICBkYXRhOiB7XG4gICAgICAgICAgICAgICAgICAgIGFwcF9pZDogdGhpcy5tX2FwcElkLFxuICAgICAgICAgICAgICAgICAgICBudW1iZXJfb2ZfdG9wOiAyMCxcbiAgICAgICAgICAgICAgICAgICAgLy8gdGFnOiBcInRlc3RUYWcxXCIsIC8v5YiG5Lqr6KeG6aKR5pe25Lyg5YWldmlkZW9UYWfmg4XlhrXkuIvvvIznlKjkuo7nrZvpgInmjIflrpp0YWfop4bpopFcbiAgICAgICAgICAgICAgICAgICAgYWNjZXNzX3Rva2VuOiBhY2Nlc3NUb2tlbixcbiAgICAgICAgICAgICAgICAgICAgLy8gcmFua190eXBlOiBcIm1vbnRoXCIsIC8v5Y+q5pyJICBnZXRfdG9wX3ZpZGVvX2lkc19ieV9saWtlIOaOpeWPo+aUr+aMgVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgc3VjY2VzczogKHJlczoge1xuICAgICAgICAgICAgICAgICAgICBzdGF0dXNDb2RlOiBudW1iZXIsXG4gICAgICAgICAgICAgICAgICAgIGVyck1zZzogc3RyaW5nLFxuICAgICAgICAgICAgICAgICAgICBoZWFkZXI6IG9iamVjdCxcbiAgICAgICAgICAgICAgICAgICAgZGF0YTogeyBlcnJfbm86IG51bWJlciwgbWVzc2FnZTogc3RyaW5nLCBkYXRhOiBTaGFyZVZpZGVvUmFua0RldGFpbFtdIH1cbiAgICAgICAgICAgICAgICB9KSA9PiB7Ly/nirbmgIHnoIHvvJowIOihqOekuuato+W4uOi/lOWbnu+8jOWFtuS7luS4uuWksei0pVxuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuaOkuihjOamnOS/oeaBr1wiLCByZXMuZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXMuc3RhdHVzQ29kZSAhPSAyMDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM3MjUg6ZSZ6K+v55qE5o6S6KGM5qacJywgcmVzLnN0YXR1c0NvZGUsIHJlcy5lcnJNc2csIHJlcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlcy5kYXRhKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzdWNjZXNzQ2IocmVzLmRhdGEuZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NiKFtdKTtcbiAgICAgICAgICAgICAgICAgICAgLy8g5LuOcmVz5Lit6I635Y+W5omA6ZyA6KeG6aKR5L+h5oGv77yIdmlkZW9JZOaVsOe7hOe0ouW8leS4jui/lOWbnuaVsOaNruaVsOe7hOe0ouW8leS4gOS4gOWvueW6lO+8iVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZmFpbDogKGVycjogeyBlcnJNc2c6IHN0cmluZyB9KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM3MzbplJnor68gJywgZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgdHQuc2hvd1RvYXN0KHsgdGl0bGU6ICfor7fmsYLotoXml7YnIH0pO1xuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzQ2IoW10pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KS5jYXRjaCgoZSkgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzcwNiDlvILluLgnLCBlKTtcbiAgICAgICAgICAgIHN1Y2Nlc3NDYihbXSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGRyYXdVcmxJbWFnZSh1cmw6IHN0cmluZywgb3ZlckNiOiAoc3BmOiBjYy5TcHJpdGVGcmFtZSkgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBjb25zdCBpbWFnZSA9IHR0LmNyZWF0ZUltYWdlKCk7XG4gICAgICAgIGltYWdlLnNyYyA9IHVybDtcbiAgICAgICAgY29uc29sZS5sb2coXCJ0dCDliqDovb3lm77niYdcIiwgdXJsKTtcbiAgICAgICAgaW1hZ2UuYWRkRXZlbnRMaXN0ZW5lcihcImxvYWRcIiwgKHJlcykgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5sb2coXCJ0dCDliqDovb3miJDlip8gUkdCQTg4ODhcIiwgcmVzKTtcbiAgICAgICAgICAgIGlmIChyZXMgJiYgcmVzLnRhcmdldCAmJiByZXMudGFyZ2V0LmRhdGEpIHtcbiAgICAgICAgICAgICAgICBsZXQgdGV4dHVyZSA9IG5ldyBjYy5UZXh0dXJlMkQoKTtcbiAgICAgICAgICAgICAgICB0ZXh0dXJlLmluaXRXaXRoRWxlbWVudChpbWFnZS8qcmVzLnRhcmdldC5kYXRhLCBjYy5UZXh0dXJlMkQuUGl4ZWxGb3JtYXQuUkdCQTg4ODgsIHJlcy50YXJnZXQud2lkdGgsIHJlcy50YXJnZXQuaGVpZ2h0Ki8pO1xuICAgICAgICAgICAgICAgIHRleHR1cmUuaGFuZGxlTG9hZGVkVGV4dHVyZSgpO1xuICAgICAgICAgICAgICAgIGxldCBzcGYgPSBuZXcgY2MuU3ByaXRlRnJhbWUodGV4dHVyZSk7XG4gICAgICAgICAgICAgICAgb3ZlckNiKHNwZik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICBpbWFnZS5hZGRFdmVudExpc3RlbmVyKFwiZXJyb3JcIiwgKHJlcykgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcihcInR0IOWbvueJh+WKoOi9veWksei0pVwiLCByZXMpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBzaG93VmlkZW8odmlkZW9Vcmw6IHN0cmluZyk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygndHQg5pKt5pS+6KeG6aKRJywgdmlkZW9VcmwpO1xuICAgICAgICAvL+aSreaUvuinhumikVxuICAgICAgICB0dC5uYXZpZ2F0ZVRvVmlkZW9WaWV3KHtcbiAgICAgICAgICAgIHZpZGVvSWQ6IHZpZGVvVXJsLFxuICAgICAgICAgICAgc3VjY2VzczogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIC8qIHJlc+e7k+aehO+8miB7ZXJyTXNnOiBzdHJpbmcgfSAqL1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwidHQgZG9uZVwiLCByZXMpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGZhaWw6IChlcnI6IHsgZXJyQ29kZTogbnVtYmVyLCBlcnJNc2c6IHN0cmluZyB9KSA9PiB7XG4gICAgICAgICAgICAgICAgc3dpdGNoIChlcnIuZXJyQ29kZSkge1xuICAgICAgICAgICAgICAgICAgICBjYXNlIDEwMDI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHR0LnNob3dUb2FzdCh7IHRpdGxlOiAn6KeG6aKR6KKr5Yig6ZmkJyB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM3NzIg5pKt5pS+6ZSZ6K+vJywgZXJyKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHN1YnNjcmliZU1lc3NhZ2Uoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdHQucmVxdWVzdFN1YnNjcmliZU1lc3NhZ2Uoe1xuICAgICAgICAgICAgdG1wbElkczogWydNU0cxMTYxMzMzNWM2NTBiMDE0ZjBiY2RmZmFkNWFmYjRjOGNiMDM1NDExMzcxNSddLCAvLyDpnIDopoHloavlhaXlvIDmlL7lubPlj7DnlLPor7fnmoTmqKHniYhpZO+8jOaUr+aMgeacgOWkmjPkuKrlkIznsbvlnovmqKHniYhcbiAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICAvL+iuoumYheaIkOWKn1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi6K6i6ZiF5oiQ5YqfXCIsIHJlcyk7XG4gICAgICAgICAgICAgICAgdGhpcy5zaG93VG9hc3QoeyB0aXRsZTogJ+iuoumYheaIkOWKnycgfSk7XG4gICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGZhaWw6IChlcnJvcikgPT4ge1xuICAgICAgICAgICAgICAgIC8v6K6i6ZiF5aSx6LSlXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLorqLpmIXlpLHotKUsIOmUmeivr+ivpuaDhTpcIiwgZXJyb3IpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KHtcbiAgICAgICAgICAgICAgICAgICAgdGl0bGU6IFwi6K6i6ZiF5aSx6LSlXCIsXG4gICAgICAgICAgICAgICAgICAgIGljb246IFwiZmFpbFwiLFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGZhaWxDYWxsYmFjayAmJiBmYWlsQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBjb21wbGV0ZTogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIC8v6K6i6ZiF5a6M5oiQXG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCJ0dC5yZXF1ZXN0U3Vic2NyaWJlTWVzc2FnZSBBUEnosIPnlKjlrozmiJA6IFwiLCByZXMpO1xuICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgc2hvd0FkZEZhdm9yaXRlR3VpZGUoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZmFpbENhbGxiYWNrPzogKCkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgdHQuc2hvd0Zhdm9yaXRlR3VpZGUoe1xuICAgICAgICAgICAgY29udGVudDogXCLkuIDplK7mt7vliqDliLDmiJHnmoTlsI/nqIvluo9cIixcbiAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuW8leWvvOe7hOS7tuWxleekuuaIkOWKn1wiKTtcbiAgICAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2sgJiYgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgZmFpbDogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihcIuW8leWvvOe7hOS7tuWxleekuuWksei0pVwiLCByZXMpO1xuICAgICAgICAgICAgICAgIGZhaWxDYWxsYmFjayAmJiBmYWlsQ2FsbGJhY2soKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBjb21wbGV0ZTogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIGNvbXBsZXRlQ2FsbGJhY2sgJiYgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBTdGFydFJlY29yZFNvdW5kKCk6IHZvaWQge1xuICAgICAgICBpZiAodGhpcy5tX3NvdW5kUmVjb3JkTWFuYWdlciA9PSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLm1fc291bmRSZWNvcmRNYW5hZ2VyID0gdHQuZ2V0UmVjb3JkZXJNYW5hZ2VyKCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tX3NvdW5kUmVjb3JkTWFuYWdlci5vbkVycm9yKGUgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcigndHQg5b2V6Z+z6ZSZ6K+vJywgZS5lcnJNc2csIGUpO1xuICAgICAgICB9KVxuICAgICAgICB0aGlzLm1fc291bmRSZWNvcmRNYW5hZ2VyLm9uU3RhcnQoKCkgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ3R0IOW9lemfs+W3suW8gOWniycpO1xuICAgICAgICB9KVxuICAgICAgICAvL1xuICAgICAgICBjb25zb2xlLmxvZygndHQg5byA5aeL5b2V6Z+zJyk7XG4gICAgICAgIHRoaXMubV9zb3VuZFJlY29yZE1hbmFnZXIuc3RhcnQoe1xuICAgICAgICAgICAgZHVyYXRpb246IDYwMDAwLFxuICAgICAgICAgICAgc2FtcGxlUmF0ZTogNDQxMDAsLy84MDAwLFxuICAgICAgICAgICAgbnVtYmVyT2ZDaGFubmVsczogMixcbiAgICAgICAgICAgIGVuY29kZUJpdFJhdGU6IDEyODAwMCxcbiAgICAgICAgICAgIGZyYW1lU2l6ZTogODAwMCxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgU3RvcFJlY29yZFNvdW5kKHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5sb2coJ3R0IOe7k+adn+W9lemfsycpO1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLm1fc291bmRSZWNvcmRNYW5hZ2VyLm9uU3RvcCgocmVzKSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLmxvZygndHQg5b2V6Z+z5bey57uT5p2fJywgcmVzLnRlbXBGaWxlUGF0aCk7XG4gICAgICAgICAgICB0aGlzLm1fbGFzdFJlY29yZFNvdW5kUGF0aCA9IHJlcy50ZW1wRmlsZVBhdGg7XG5cbiAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjayAmJiBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgfSk7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMubV9zb3VuZFJlY29yZE1hbmFnZXIuc3RvcCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZ2V0Q2hhbmdlQXVkaW9CdWZmZXIoc3JjQnVmZmVyOiBBdWRpb0J1ZmZlciwgc2NhbGU6IG51bWJlcik6IEF1ZGlvQnVmZmVyIHtcbiAgICAgICAgY29uc3QgY3R4ID0gdHQuZ2V0QXVkaW9Db250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGJ1ZiA9IGN0eC5jcmVhdGVCdWZmZXIoc3JjQnVmZmVyLm51bWJlck9mQ2hhbm5lbHMsIHNyY0J1ZmZlci5sZW5ndGggKiBzY2FsZSwgc3JjQnVmZmVyLnNhbXBsZVJhdGUpO1xuXG4gICAgICAgIGNvbnNvbGUubG9nKCd0dCDlj5jlo7Dlj6/ku6XlnKjov5nmiafooYwg5rqQ6ZW/Jywgc3JjQnVmZmVyLmxlbmd0aCwgc2NhbGUpO1xuICAgICAgICBmb3IgKGxldCBjaGFubmVsID0gMDsgY2hhbm5lbCA8IGJ1Zi5udW1iZXJPZkNoYW5uZWxzOyBjaGFubmVsKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGFyciA9IGJ1Zi5nZXRDaGFubmVsRGF0YShjaGFubmVsKTtcbiAgICAgICAgICAgIGNvbnN0IHNyY0FyciA9IHNyY0J1ZmZlci5nZXRDaGFubmVsRGF0YShjaGFubmVsKTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCd0dCDlj5jlo7Dlj6/ku6XlnKjov5nmiafooYwg55uu5qCH6ZW/JywgYnVmLmxlbmd0aCk7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGJ1Zi5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIGFycltpXSA9IHNyY0FycltNYXRoLmZsb29yKGkgLyBzY2FsZSldO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICB9XG5cbiAgICBQbGF5TGFzdFJlY29yZFNvdW5kKHNjYWxlPzogbnVtYmVyLCBzdWNjZXNzQ2I/OiAoKSA9PiB2b2lkLCBlcnJvckNiPzogKCkgPT4gdm9pZCkge1xuICAgICAgICBpZiAoIXRoaXMubV9sYXN0UmVjb3JkU291bmRQYXRoKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjOTE46ZSZ6K+vIOacquacieeahOaVsOaNricpO1xuICAgICAgICAgICAgZXJyb3JDYiAmJiBlcnJvckNiKCk7XG4gICAgICAgIH1cbiAgICAgICAgLy9cbiAgICAgICAgc2NhbGUgPSBzY2FsZSB8fCAxO1xuICAgICAgICBjb25zb2xlLmxvZygndHQg5pKt5pS+5Y+Y6Z+zIDInLCBzY2FsZSk7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBmaWxlU3lzdGVtTWFuYWdlciA9IHR0LmdldEZpbGVTeXN0ZW1NYW5hZ2VyKCk7XG4gICAgICAgIGZpbGVTeXN0ZW1NYW5hZ2VyLnJlYWRGaWxlKHtcbiAgICAgICAgICAgIGZpbGVQYXRoOiB0aGlzLm1fbGFzdFJlY29yZFNvdW5kUGF0aCxcbiAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXM6IHsgZGF0YTogQXJyYXlCdWZmZXIgfSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCd0dCDmlofku7bor7vlj5bmiJDlip8nLCByZXMpO1xuICAgICAgICAgICAgICAgIC8vIOaSreaUvlxuICAgICAgICAgICAgICAgIGNvbnN0IGN0eCA9IHR0LmdldEF1ZGlvQ29udGV4dCgpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCd0dCDlvIDlp4vop6PmnpAnLCByZXMuZGF0YSk7XG4gICAgICAgICAgICAgICAgY3R4LmRlY29kZUF1ZGlvRGF0YShyZXMuZGF0YSkudGhlbigoYXVkaW9CdWZmZXI6IEF1ZGlvQnVmZmVyKSA9PiB7XG5cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgYnVmID0gdGhpcy5nZXRDaGFuZ2VBdWRpb0J1ZmZlcihhdWRpb0J1ZmZlciwgc2NhbGUpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygndHQg5pKt5pS+JywgYnVmKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICAgICAgICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmO1xuICAgICAgICAgICAgICAgICAgICAvLyBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID0gMSAvIHNjYWxlO1xuICAgICAgICAgICAgICAgICAgICBzb3VyY2UuY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgICAgICAgICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgICAgICAgICAgICAgICAgc291cmNlLm9uZW5kZWQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcInR0IOaSreaUvue7k+adn1wiLCB0aGlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYiAmJiBzdWNjZXNzQ2IoKTtcbiAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICB9KS5jYXRjaCgoZXJyOiBET01FeGNlcHRpb24pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihcIuino+eggeWHuumUmVwiLCBlcnIubmFtZSwgZXJyLm1lc3NhZ2UsIGVyci5jb2RlKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihcIuino+eggeWHuumUmSBKU09OXCIsIEpTT04uc3RyaW5naWZ5KGVycikpO1xuICAgICAgICAgICAgICAgICAgICBlcnJvckNiICYmIGVycm9yQ2IoKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBmYWlsOiAoZSkgPT4ge1xuICAgICAgICAgICAgICAgIGVycm9yQ2IgJiYgZXJyb3JDYigpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM5Mjcg5paH5Lu26K+75Y+W6ZSZ6K+vJywgSlNPTi5zdHJpbmdpZnkoZSkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwbGF5ZXJPbmxpbmVTb3VuZCh0ZW1wbzogbnVtYmVyLCBwaXRjaDogbnVtYmVyKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfmkq3mlL7lnKjnur/pn7PpopEgMTQnKTtcbiAgICAgICAgLy8gIOWIm+W7uuS4gOS4qiBBdWRpb0NvbnRleHRcbiAgICAgICAgY29uc3QgY3R4ID0gdHQuZ2V0QXVkaW9Db250ZXh0KCk7XG4gICAgICAgIGxldCByZXF1ZXN0ID0gbmV3IFhNTEh0dHBSZXF1ZXN0KCk7XG4gICAgICAgIHJlcXVlc3Qub3BlbihcIkdFVFwiLCAnaHR0cDovL2hhby5oYW9saW5nc2hlbmcuY29tL3JpbmcvMDAwLzk5MS84NmNlZDVjZGM5NzgzMjg2NDA2MTg1YmMwNzM4NTAyZS5tcDMnLCB0cnVlKTtcbiAgICAgICAgLypcImh0dHA6Ly9oYW8uaGFvbGluZ3NoZW5nLmNvbS9yaW5nLzAwMC85OTIvODMzYTZiZmFiZmJkZTM3MWFiNzVlZDc3YzE5NjBiNTMubXAzXCIqL1xuICAgICAgICAvKmh0dHA6Ly9oYW8uaGFvbGluZ3NoZW5nLmNvbS9yaW5nLzAwMC85OTMvN2JmZjc1OTI0ZGFiM2FkZTQzMjQ4YjNmNGExMzIxMjUubXAzKi9cbiAgICAgICAgcmVxdWVzdC5yZXNwb25zZVR5cGUgPSBcImFycmF5YnVmZmVyXCI7XG5cbiAgICAgICAgLy9cbiAgICAgICAgcmVxdWVzdC5vbmxvYWQgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICBsZXQgYXVkaW9EYXRhID0gcmVxdWVzdC5yZXNwb25zZTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCfmlLbliLDkuoYnKTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCfop6PmnpDlnKjnur/mlbDmja4nLCBhdWRpb0RhdGEpO1xuICAgICAgICAgICAgY3R4XG4gICAgICAgICAgICAgICAgLmRlY29kZUF1ZGlvRGF0YShhdWRpb0RhdGEpXG4gICAgICAgICAgICAgICAgLnRoZW4oKGF1ZGlvQnVmZmVyOiBBdWRpb0J1ZmZlcikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhhdWRpb0J1ZmZlcik7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICAgICAgc291cmNlLmJ1ZmZlciA9IGF1ZGlvQnVmZmVyO1xuICAgICAgICAgICAgICAgICAgICBzb3VyY2UuY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgICAgICAgICAgICAgICBpZiAodGVtcG8gPT0gMC41KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL3N0YXJ0XG4gICAgICAgICAgICAgICAgICAgICAgICAvL2VuZFxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgICAgICAgICAgICAgICBzb3VyY2Uub25lbmRlZCA9IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwib25lbmRlZCBjYWxsZWRcIiwgdGhpcyk7XG4gICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKFwi6Kej56CB5Ye66ZSZXCIsIGVycik7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgIH07XG5cbiAgICAgICAgcmVxdWVzdC5zZW5kKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX2xvY2FsSW5CbG9ja0NpdHk6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHByaXZhdGUgQ2hlY2tMb2NhbFRvQmxvY2tDaXR5TGlzdCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5tX2xvY2FsSW5CbG9ja0NpdHkgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBMb2NhbEluQmxvY2tDaXR5TGlzdCgpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9sb2NhbEluQmxvY2tDaXR5O1xuICAgIH1cblxuICAgIHZpYnJhdGUodHlwZTogVklCUkFURV9UWVBFKTogdm9pZCB7XG4gICAgICAgIHN3aXRjaCAodHlwZSkge1xuICAgICAgICAgICAgY2FzZSBWSUJSQVRFX1RZUEUuTE9ORzoge1xuICAgICAgICAgICAgICAgIHR0LnZpYnJhdGVMb25nKCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFZJQlJBVEVfVFlQRS5TSE9SVDoge1xuICAgICAgICAgICAgICAgIHR0LnZpYnJhdGVTaG9ydCgpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG5cbiAgICBhc3luYyBjb21taXRSYW5rKHNjb3JlOiBudW1iZXIpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgLy8gY29uc29sZS5kZWJ1ZygndHQg5o+Q5Lqk5YiG5pWwIDEnKTtcbiAgICAgICAgLy8gaWYgKCFhd2FpdCB0aGlzLmlzQW50aGVyVXNlckluZm8oKSkge1xuICAgICAgICAvLyAgICAgY29uc29sZS5kZWJ1ZygndHQg5bCa5pyq5o6I5p2DJyk7XG4gICAgICAgIC8vICAgICBpZiAoIWF3YWl0IHRoaXMuZ29Mb2dpblNlbGVjdCgn5o+Q5Lqk5o6S6KGM5qac5YiG5pWwJykpIHtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmRlYnVnKCd0dCDmjojmnYPlpLHotKUnKTtcbiAgICAgICAgLy8gICAgICAgICB0aGlzLnNob3dUb2FzdCh7dGl0bGU6ICfnlKjmiLfmjojmnYPlpLHotKUnfSk7XG4gICAgICAgIC8vICAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShmYWxzZSk7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vICAgICBjb25zb2xlLmRlYnVnKCd0dCDmjojmnYPmiJDlip8nKTtcbiAgICAgICAgLy8gfVxuICAgICAgICAvLyAvL+iuvue9ruWIhue7hFxuICAgICAgICAvLyB0dC5zZXRVc2VyR3JvdXAoe1xuICAgICAgICAvLyAgICAgZ3JvdXBJZDogZGF0YUZpZWxkLlJBTktfR1JPVVAuVFRfVVNFUlxuICAgICAgICAvLyB9KTtcbiAgICAgICAgLy8gLy/mj5DkuqTmjpLooYzmppxcbiAgICAgICAgLy8gY29uc3Qgb3B0aW9uID0gPGRhdGFGaWVsZC5SYW5rSW50ZXJmYWNlPnt9O1xuICAgICAgICAvLyBvcHRpb24uc2NvcmUgPSBzY29yZTtcbiAgICAgICAgLy8gb3B0aW9uLnJhbmtJZCA9IHJhbmtJZDtcbiAgICAgICAgLy8gb3B0aW9uLm9wZXJhVHlwZSA9IGRhdGFGaWVsZC5PUEVSQV9UWVBFLkNPTU1JVF9TQ09SRTtcbiAgICAgICAgLy8gdHQuZ2V0T3BlbkRhdGFDb250ZXh0KCkucG9zdE1lc3NhZ2Uob3B0aW9uKTtcbiAgICAgICAgLy8gcmV0dXJuIFByb21pc2UucmVzb2x2ZSh0cnVlKTtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPGJvb2xlYW4+KHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgaWYgKHR0LnNldEltUmFua0RhdGEpIHtcbiAgICAgICAgICAgICAgICB0dC5zZXRJbVJhbmtEYXRhKHtcbiAgICAgICAgICAgICAgICAgICAgZGF0YVR5cGU6IDAsIC8v5oiQ57up5Li65pWw5a2X57G75Z6LXG4gICAgICAgICAgICAgICAgICAgIHZhbHVlOiBzY29yZS50b1N0cmluZygpLCAvL+ivpeeUqOaIt+W+l+S6hjk5OTk5OeWIhlxuICAgICAgICAgICAgICAgICAgICBwcmlvcml0eTogMCwgLy9kYXRhVHlwZeS4uuaVsOWtl+exu+Wei++8jOS4jemcgOimgeadg+mHje+8jOebtOaOpeS8oDBcbiAgICAgICAgICAgICAgICAgICAgZXh0cmE6IFwiZXh0cmFcIixcbiAgICAgICAgICAgICAgICAgICAgc3VjY2VzcyhyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGBzZXRJbVJhbmtEYXRhIHN1Y2Nlc3MgcmVzOiAke3Jlc31gKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUodHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIGZhaWwocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhgc2V0SW1SYW5rRGF0YSBmYWlsIHJlczogJHtyZXMuZXJyTXNnfWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi6K6+572u5o6S6KGM5qac5YiG5pWw6ZSZ6K+vLOWktOadoeeJiOacrOWPt+i/h+S9jlwiKTtcbiAgICAgICAgICAgICAgICByZXNvbHZlKGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYXN5bmMgc2hvd1JhbmsoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIC8vIGlmICghYXdhaXQgdGhpcy5pc0FudGhlclVzZXJJbmZvKCkpIHtcbiAgICAgICAgLy8gICAgIGlmICghYXdhaXQgdGhpcy5nb0xvZ2luU2VsZWN0KCfmn6XnnIvmjpLooYzmppzliIbmlbAnKSkge1xuICAgICAgICAvLyAgICAgICAgIHRoaXMuc2hvd1RvYXN0KHt0aXRsZTogJ+eUqOaIt+aOiOadg+Wksei0pSd9KTtcbiAgICAgICAgLy8gICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGZhbHNlKTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuICAgICAgICAvLyBjb25zdCBvcHRpb24gPSA8ZGF0YUZpZWxkLlJhbmtJbnRlcmZhY2U+e307XG4gICAgICAgIC8vIG9wdGlvbi5yYW5rSWQgPSByYW5rSWQ7XG4gICAgICAgIC8vIG9wdGlvbi5vcGVyYVR5cGUgPSBkYXRhRmllbGQuT1BFUkFfVFlQRS5TSE9XX1NDT1JFO1xuICAgICAgICAvLyB0dC5nZXRPcGVuRGF0YUNvbnRleHQoKS5wb3N0TWVzc2FnZShvcHRpb24pO1xuICAgICAgICAvLyByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKHRydWUpO1xuICAgICAgICBpZiAoIWF3YWl0IHRoaXMuaXNBbnRoZXJVc2VySW5mbygpKSB7XG4gICAgICAgICAgICBjb25zb2xlLmRlYnVnKCd0dCDlsJrmnKrmjojmnYMnKTtcbiAgICAgICAgICAgIGlmICghYXdhaXQgdGhpcy5nb0xvZ2luU2VsZWN0KCfmj5DkuqTmjpLooYzmppzliIbmlbAnKSkge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUuZGVidWcoJ3R0IOaOiOadg+Wksei0pScpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KHsgdGl0bGU6ICfnlKjmiLfmjojmnYPlpLHotKUnIH0pO1xuICAgICAgICAgICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg5o6I5p2D5oiQ5YqfJyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPGJvb2xlYW4+KHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgaWYgKHR0LmdldEltUmFua0xpc3QpIHtcbiAgICAgICAgICAgICAgICB0dC5nZXRJbVJhbmtMaXN0KHtcbiAgICAgICAgICAgICAgICAgICAgcmVsYXRpb25UeXBlOiBcImRlZmF1bHRcIiwgLy/lj6rlsZXnpLrlpb3lj4vmppxcbiAgICAgICAgICAgICAgICAgICAgZGF0YVR5cGU6IDAsIC8v5Y+q5ZyI6YCJdHlwZeS4uuaVsOWtl+exu+Wei+eahOaVsOaNrui/m+ihjOaOkuW6j1xuICAgICAgICAgICAgICAgICAgICByYW5rVHlwZTogXCJhbGxcIiwgLy/mr4/mnIgx5Y+35pu05paw77yM5Y+q5a+55b2T5pyIMeWPt+WIsOeOsOWcqOWGmeWFpeeahOaVsOaNrui/m+ihjOaOkuW6j1xuICAgICAgICAgICAgICAgICAgICBzdWZmaXg6IFwi5YWzXCIsIC8v5pWw5o2u5ZCO57yA77yM5oiQ57up5ZCO57ut6buY6K6k5bim5LiKIOKAnOWIhuKAnVxuICAgICAgICAgICAgICAgICAgICByYW5rVGl0bGU6IFwi5o6S6KGM5qacXCIsIC8v5qCH6aKYXG4gICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3MocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhgZ2V0SW1SYW5rRGF0YSBzdWNjZXNzIHJlczogJHtKU09OLnN0cmluZ2lmeShyZXMpfWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSh0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgZmFpbChyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGBnZXRJbVJhbmtEYXRhIGZhaWwgcmVzOiAke3Jlcy5lcnJNc2d9YCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKHRydWUpO1xuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWxleekuuaOkuihjOamnOmUmeivryAg5aS05p2h5Z+656GA54mI5pys5bqT5LiN5pSv5oyBQVBJXCIpO1xuICAgICAgICAgICAgICAgIHJlc29sdmUoZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cblxuICAgIC8v6YCJ5oup55m75b2V5aSx6LSlXG4gICAgcHJpdmF0ZSBhc3luYyBnb0xvZ2luU2VsZWN0KHRpdGxlOiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgICAgICAgLy9cbiAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg5o6I5p2D5by55o+Q56S65qGGJyk7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZShyZXNvbHZlID0+IHtcbiAgICAgICAgICAgIHRoaXMuc2hvd01vZGFsKHtcbiAgICAgICAgICAgICAgICB0aXRsZTogdGl0bGUsXG4gICAgICAgICAgICAgICAgY29udGVudDogJ+atpOWKn+iDvemcgOimgeaOiOadg+eZu+W9lei0puWPt+aJjeWPr+S9v+eUqCcsXG4gICAgICAgICAgICAgICAgY29uZmlybVRleHQ6ICfnmbvlvZUnLFxuICAgICAgICAgICAgICAgIGNhbmNlbFRleHQ6ICflj5bmtognLFxuICAgICAgICAgICAgICAgIHNob3dDYW5jZWw6IHRydWUsXG4gICAgICAgICAgICAgICAgc3VjY2VzczogKHJlc3VsdDogeyBlcnJNc2c6IHN0cmluZywgY29uZmlybTogYm9vbGVhbiwgY2FuY2VsOiBib29sZWFuIH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg5o6I5p2D5by55o+Q56S65qGG5a6M5q+VJyk7XG4gICAgICAgICAgICAgICAgICAgIC8v6YCJ5oup55m75b2VXG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQuY29uZmlybSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg5ouJ6LW355m75b2VJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sb2dpbih7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yY2U6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2VzczogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmRlYnVnKCd0dCDnmbvlvZXlrozmiJAgMScpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyB0aGlzLm1fY3VyckxvZ2luQ29kZSA9IHJlcy5jb2RlO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8v5Y+v5YWI6LCD55So5ouJ6LW36K6+572uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIHR0Lm9wZW5TZXR0aW5nKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gICAgIHN1Y2Nlc3M6KHJlcykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKHJlcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAgICAgZmFpbDoocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICAgICAgY29uc29sZS5sb2coYG9wZW5TZXR0aW5nIOiwg+eUqOWksei0pWApO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8v5o6I5p2DXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuYXV0aG9yaXplKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNjb3BlOiBcInNjb3BlLnVzZXJJbmZvXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdWNjZXNzOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg5o6I5p2D5oiQ5YqfJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy/kv6Hmga/ojrflj5ZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmdldFVzZXJJbmZvKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2VzczogKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg6I635Y+W55So5oi35L+h5oGv5oiQ5YqfJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKHRydWUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmYWlsOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGZhbHNlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGZhbHNlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gLy/ojrflj5bllK/kuIBJRFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBpZiAodGhpcy5tX1VuaXF1ZUlkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gLy9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gZ2FtZUh0dHBfbW9kdWxlLmdldFVzZXJXeElkZW50aWZ5QnlDb2RlKHRoaXMubV9jdXJyTG9naW5Db2RlLCAocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICBjb25zb2xlLmRlYnVnKCfmiJHnmoTllK/kuIBJRCcsIHJlcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICB0aGlzLm1fVW5pcXVlSWQgPSByZXM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICBnYW1lSHR0cF9tb2R1bGUuZ2V0VXNlcldlYkluZm8odGhpcy5tX1VuaXF1ZUlkLCAocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICAgICAgdGhpcy5tX2N1cldlYlVzZXJJbmZvID0gSlNPTi5wYXJzZShyZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUuZGVidWcoJ+ivu+WPluWIsOeahOaVsOaNricsIHJlcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICAgICAgdGhpcy5vbldlYkluZm9HZXRPbmNlKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICB9LCByZXMxID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gICAgICAgICB0aGlzLm1fY3VyV2ViVXNlckluZm8gPSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICAgICAgICAgIG1fY29pbnM6IHRoaXMubV9ub3JtYWxDb2lucyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gICAgICAgICAgICAgbV9kZXZpbEN1cnJMZXZlbDogMCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gICAgICAgICAgICAgbV9zeW50aGVzaXNFcXVpcG1lbnRMaXN0OiBbXSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gICAgICAgICAgICAgbV91bmxvY2tTdGFtcDogMCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGZhbHNlKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0sIGZhaWwoKSB7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoZmFsc2UpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhc3luYyBpc0FudGhlclVzZXJJbmZvKCk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICB0dC5nZXRTZXR0aW5nKHtcbiAgICAgICAgICAgICAgICAvL0Z1bmN0aW9uXHRcdOWQplx05o6l5Y+j6LCD55So5oiQ5Yqf55qE5Zue6LCD5Ye95pWwXHQxLjMuMFxuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXM6IHsgYXV0aFNldHRpbmc6IHsgJ3Njb3BlLnVzZXJJbmZvJzogYm9vbGVhbiB9IH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygndHQg6K6+572u57uT5p6cJywgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXMuYXV0aFNldHRpbmdbXCJzY29wZS51c2VySW5mb1wiXSk7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KVxuICAgIH1cblxuICAgIG5hdmlnYXRlVG9NaW5pR2FtZShhcHBJZDogc3RyaW5nLCBzdWNjZXNzQ2FsbGJhY2s/OiAoKSA9PiB2b2lkLCBmYWlsQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJyMxMDAwMTAyOTA0IOacquWunueOsOi3s+i9rCcpO1xuICAgIH1cbn1cbi8qKlxuIC8v5Z2H6KGh5ZmoXG4gY29uc3QgZXF1YWxpemVyID0gY3R4LmNyZWF0ZUVxdWFsaXplcigpO1xuIC8vIOaIluiAhWN0eC5jcmVhdGVFcXVhbGl6ZXIoNy4wLCAtOC4wLCA5LjYsIDkuNiwgNS42LCAxLjYsIC00LjAsIC04LjAsIC0xMC40LCAtMTEuMiwgLTExLjIpXG4gZXF1YWxpemVyLnNldEFNUHMoXG4gNy4wLFxuIC04LjAsXG4gOS42LFxuIDkuNixcbiA1LjYsXG4gMS42LFxuIC00LjAsXG4gLTguMCxcbiAtMTAuNCxcbiAtMTEuMixcbiAtMTEuMlxuICk7XG4gc291cmNlLmNvbm5lY3QoZXF1YWxpemVyKTtcbiBlcXVhbGl6ZXIuY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICovXG4vKipcbiAvL3N0YXJ0IOa3t+WTjVxuIGNvbnN0IHJldmVyYiA9IGN0eC5jcmVhdGVSZXZlcmIoKTtcbiAvL0tUViDmlYjmnpwg5LiA5Lqb5bi46KeB5Y+C5pWw5Y+v5Lul5Y+C6ICDUmV2ZXJiTm9kZeiKgueCueWGheWuuVxuIHJldmVyYi5yb29tU2l6ZSA9IDEuMTc7XG4gcmV2ZXJiLmRhbXBpbmcgPSAwLjg5O1xuIHJldmVyYi5zdGVyZW9EZXB0aCA9IDAuODY7XG4gcmV2ZXJiLmRyeSA9IDEuNjtcbiByZXZlcmIud2V0ID0gMC40MTtcbiBzb3VyY2UuY29ubmVjdChyZXZlcmIpO1xuIHJldmVyYi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gLy9lbmRcbiAqL1xuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuIl19