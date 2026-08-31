
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/uiModule.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd2172RdtbhJ47cUFRF/Qx6I', 'uiModule');
// scripts/engines/modules/uiModule.ts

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
exports.UI_Z_INDEX = void 0;
var superModule_1 = require("./superModule");
var o1MessageBox_1 = require("./uiModule/o1MessageBox");
var o1DialogBox_1 = require("./uiModule/o1DialogBox");
var o1Loading_1 = require("./uiModule/o1Loading");
var gameEngine_1 = require("../gameEngine");
var RewardView_1 = require("../../O1ModuleRes/control/RewardView");
var addUserProp_1 = require("../../O1ModuleRes/control/addUserProp");
var MainRoot_1 = require("../../Game/MainRoot");
var data_control_1 = require("../libs/data_control");
var gameConfig_1 = require("../configs/gameConfig");
var UI_Z_INDEX;
(function (UI_Z_INDEX) {
    UI_Z_INDEX[UI_Z_INDEX["NORMAL"] = 0] = "NORMAL";
    UI_Z_INDEX[UI_Z_INDEX["DIALOG"] = 10] = "DIALOG";
    UI_Z_INDEX[UI_Z_INDEX["MESSAGE"] = 11] = "MESSAGE";
    UI_Z_INDEX[UI_Z_INDEX["LOADING"] = 12] = "LOADING";
})(UI_Z_INDEX = exports.UI_Z_INDEX || (exports.UI_Z_INDEX = {}));
var uiModule = /** @class */ (function (_super) {
    __extends(uiModule, _super);
    function uiModule() {
        var _this = _super.call(this) || this;
        _this.m_className = 'UI模块';
        //
        _this.m_pathFrameBundle = 'o1ModuleRes';
        //
        _this.m_pathGameBundle = 'gameBundle';
        //
        _this.m_pathPreloadFrame = 'preload/frame';
        //
        _this.m_pathPreloadGame = 'preload';
        _this.InfinityModel = 'user-is-infinity';
        _this.InfinityPower_Key = 'user-logintime';
        //全局框架bundle
        _this.m_frameBundle = null;
        //游戏公用bundle
        _this.m_gameBundle = null;
        //高斯模糊
        _this.m_uiBgTexture = null;
        _this.m_uiBgSpriteFrame = null;
        _this.isOKRightOrUnderlie = true;
        // CP -按钮交换位置模式   DS -取消按钮延迟显示模式   CC -默认勾选看视频领奖励模式
        _this.dlgBoxName_VD = ["o1DialogBox_VD_CP", "o1DialogBox_VD_DS", "o1DialogBox_VD_CC"];
        _this.m_loadingNode = null;
        _this.m_loadingOver = false;
        return _this;
    }
    //设置高模
    uiModule.prototype.setGaussianMode = function (bgNode) {
        return;
        //暂时不需要
        // //
        // if (!bgNode.isValid) return;
        // //
        // this.changeCurrCanvasPicture();
        // //高斯模糊
        // if (bgNode) {
        //     bgNode.getComponent(cc.Sprite).spriteFrame = this.m_uiBgSpriteFrame;
        // }
        // // }, 0.01666);
    };
    // private changeCurrCanvasPicture() {
    //     if (this.m_uiBgTexture) {
    //         delete this.m_uiBgTexture;
    //     }
    //     if (this.m_uiBgSpriteFrame) {
    //         delete this.m_uiBgSpriteFrame;
    //     }
    //     //
    //     this.m_uiBgTexture = new cc.RenderTexture();
    //     this.m_uiBgTexture.initWithElement(cc.game.canvas);
    //     this.m_uiBgSpriteFrame = new cc.SpriteFrame(this.m_uiBgTexture);
    // }
    //预加载框架资源路径
    uiModule.prototype.getFrameBundlePreloadResPath = function () {
        return this.m_pathPreloadFrame;
    };
    //预加载游戏资源路径
    uiModule.prototype.getGameBundlePreloadResPath = function () {
        return this.m_pathPreloadGame;
    };
    uiModule.prototype.preLoadModules = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, _super.prototype.preLoadModules.call(this)];
            });
        });
    };
    uiModule.prototype.loadModule = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, _super.prototype.loadModule.call(this)];
            });
        });
    };
    /**
     * 显示消息
     * @param message 消息文本
     * @param parentNode 父节点
     * @param 显示时间
     * */
    uiModule.prototype.showMessageBox = function (message, parentNode, showTime) {
        if (parentNode === void 0) { parentNode = null; }
        if (showTime === void 0) { showTime = 2; }
        parentNode = parentNode || MainRoot_1.default.UIRoot;
        this.m_frameBundle.load(this.m_pathPreloadFrame + "/o1MessageBox", cc.Prefab, function (error, assets) {
            if (error) {
                console.error('#40错误 错误消息框预制体', error);
                return;
            }
            //
            var node = cc.instantiate(assets);
            node.getComponent(o1MessageBox_1.default).showMessageBox(message, showTime);
            parentNode.addChild(node, UI_Z_INDEX.MESSAGE);
        });
    };
    /**添加桌面 */
    uiModule.prototype.addShortcutBox = function (parentNode) {
        //字节跳动 字节跳动lite 和西瓜拒审 关闭
        if (parentNode === void 0) { parentNode = null; }
        if (!MainRoot_1.default.isShortcutOpen()) {
            return;
        }
        parentNode = parentNode || MainRoot_1.default.UIRoot;
        this.m_frameBundle.load(this.m_pathPreloadFrame + "/addDestokPage", cc.Prefab, function (error, assets) {
            if (error) {
                console.error('#40错误 错误消息框预制体', error);
                return;
            }
            //
            var node = cc.instantiate(assets);
            parentNode.addChild(node, UI_Z_INDEX.MESSAGE);
        });
    };
    /**
     * 显示模态对话框 看视频按钮请注意文本长度 要 与取消文本所在按钮同大小
     * @param title 标题
     * @param message 文本
     * @param isCancelOk 是否有取消按钮
     * @param clickCallBack 点击回调 是否确定
     * @param parentNode 父节点
     * @param okButtonText 确定按钮自定义文本
     * @param cancelButtonText 取消按钮自定义文本
     * @param lookVideoCount 观看视频次数
     * @param ovVideoAdPatternIndex ov平台激励视频弹窗样式选择，无输入则随机： 0 -CP  1 -DS  2 -CC
     * @param lookVideoSource 观看视频目的
     * */
    uiModule.prototype.showDialogBox = function (title, message, isCancelOk, clickCallBack, parentNode, okButtonText, cancelButtonText, lookVideoCount, ovVideoAdPatternIndex, lookVideoSource) {
        if (isCancelOk === void 0) { isCancelOk = false; }
        if (parentNode === void 0) { parentNode = null; }
        if (ovVideoAdPatternIndex === void 0) { ovVideoAdPatternIndex = null; }
        parentNode = parentNode || MainRoot_1.default.UIRoot;
        //
        //
        this.m_frameBundle.load(this.m_pathPreloadFrame + "/o1DialogBox", cc.Prefab, function (error, assets) {
            if (error) {
                console.error('#40错误 错误对话框预制体', error);
                return;
            }
            var node = cc.instantiate(assets);
            node.getComponent(o1DialogBox_1.default).showDialogBox(title, message, isCancelOk, clickCallBack, okButtonText, cancelButtonText, lookVideoCount, lookVideoSource);
            parentNode.addChild(node, UI_Z_INDEX.DIALOG);
        });
    };
    /**
     * 显示加载
     * @param parentNode 父节点
     * @param loadingText 加载文本
     * */
    uiModule.prototype.showLoading = function (parentNode, loadingText) {
        if (parentNode === void 0) { parentNode = null; }
        if (loadingText === void 0) { loadingText = '正在加载'; }
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        _this.m_loadingOver = false;
                        parentNode = parentNode || MainRoot_1.default.UIRoot;
                        _this.m_frameBundle.load(_this.m_pathPreloadFrame + "/o1Loading", cc.Prefab, function (error, assets) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                if (error) {
                                    console.error('#40错误 错误对话框加载', error);
                                    return [2 /*return*/, resolve()];
                                }
                                // if (this.m_loadingOver) {
                                //     this.hideLoading();
                                //     return resolve();
                                // }
                                if (this.m_loadingNode) {
                                    if (this.m_loadingNode.isValid) {
                                        this.m_loadingNode.removeFromParent(false);
                                    }
                                    else {
                                        this.m_loadingNode.destroy();
                                        this.m_loadingNode = null;
                                    }
                                }
                                if (!this.m_loadingNode) {
                                    this.m_loadingNode = cc.instantiate(assets);
                                }
                                this.m_loadingNode.getComponent(o1Loading_1.default).showLoading(loadingText);
                                parentNode.addChild(this.m_loadingNode, UI_Z_INDEX.LOADING);
                                this.m_loadingNode.setPosition(0, 0);
                                // await this.m_loadingNode.getChildByName("loading").getComponent(loadingAni).fontAni();
                                console.log("重新加载loading也", this.m_loadingNode.x, this.m_loadingNode.y);
                                resolve();
                                return [2 /*return*/];
                            });
                        }); });
                    })];
            });
        });
    };
    /**
     * 展示无限体力界面
     * @param showProbability 展示无限体力的概率 1为必现  已经有无限体力不会展示
     * @param parentNode 父节点
     */
    uiModule.prototype.showInfinityPower = function (showProbability, parentNode) {
        var that = this;
        if (window['tt']) {
            window['tt'].checkShortcut({
                success: function (res) {
                    console.info("success快捷方式 showInfinityPower", res);
                    if (res.status.exist) {
                        console.info("success快捷方式存在");
                    }
                    else {
                        console.info("success快捷方式不存在");
                        that.addShortcutBox();
                    }
                    //获取快捷方式是否存在 res.status.exist
                },
                fail: function (res) {
                    console.info("fail快捷方式检查showInfinityPower", res.errMsg);
                }
            });
        }
        var dateOld = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.InfinityPower_Key);
        if (dateOld) {
            var rand = Math.random();
            if (Number(gameEngine_1.default.getServices().localStorageSrv.getStorage(this.InfinityModel)) == 0) {
                if (rand < showProbability) {
                    this.createAndShowInfinityPower(parentNode);
                }
            }
            else {
                this.showMessageBox("\u65E0\u9650\u7545\u73A9 " + data_control_1.default.MinusToHours(gameConfig_1.default.INFINITY_POWER_VIDEO_HAND_TIME) + " \u5DF2\u89E3\u9501");
            }
        }
        else {
            //todo 第一次登陆
            gameEngine_1.default.getServices().localStorageSrv.setStorage(this.InfinityPower_Key, Date.now());
            this.createAndShowInfinityPower(parentNode);
        }
    };
    /**
     * 获取金币体力钻石等
     * @param rewardType 奖励类型
     * @param rewardCount 数量
     * @param parentNode 父节点
     */
    uiModule.prototype.showUserPropGet = function (rewardType, rewardCount, parentNode, overCb) {
        var that = this;
        if (window['tt']) {
            window['tt'].checkShortcut({
                success: function (res) {
                    console.info("success快捷方式 showUserPropGet", res);
                    if (res.status.exist) {
                        console.info("success快捷方式存在");
                    }
                    else {
                        console.info("success快捷方式不存在");
                        that.addShortcutBox();
                    }
                    //获取快捷方式是否存在 res.status.exist
                },
                fail: function (res) {
                    console.info("fail快捷方式检查showUserPropGet", res.errMsg);
                }
            });
        }
        this.showFramePrefab('preload/control/addUserProp', parentNode, true, function (node) {
            node.getComponent(addUserProp_1.default).setData(rewardType, rewardCount);
            overCb && overCb();
        });
    };
    /***
     * 显示获得的奖励
     * @param rewardType 奖励类型
     * @param rewardCount 奖励数量
     * @param titleString 奖励标题
     * @param customSpriteFrame 奖励图片
     * @param parentNode 父节点
     * @constructor
     */
    uiModule.prototype.showGetRewarded = function (rewardType, rewardCount, titleString, customSpriteFrame, parentNode) {
        parentNode = parentNode || MainRoot_1.default.UIRoot;
        this.showFramePrefab('preload/control/RewardView', parentNode, true, function (node) {
            node.getComponent(RewardView_1.default).OnShowReward(rewardType, rewardCount, titleString, customSpriteFrame);
        });
    };
    /**
     * 展示无限体力界面
     * @param parentNode 父节点
     */
    uiModule.prototype.createAndShowInfinityPower = function (parentNode) {
        parentNode = parentNode || MainRoot_1.default.UIRoot;
        this.showFramePrefab('preload/infinitypower', parentNode, false, function (node) {
        });
        // this.m_frameBundle.load('preload/infinitypower', cc.Prefab, (error, assets: cc.Prefab) => {
        //     if (error) {
        //         console.error("无限体力预制体加载失败", error);
        //         return;
        //     }
        //     let InfinityPower = cc.instantiate(assets);
        //     InfinityPower.scale = 0.1;
        //     parentNode.addChild(InfinityPower);//展示无限体力页面
        //     cc.tween(InfinityPower).to(0.3, {scale: 1}, {easing: "backOut"}).start();
        // });
    };
    /**
     * 隐藏加载
     * */
    uiModule.prototype.hideLoading = function () {
        console.log("#关闭loading异常");
        this.m_loadingNode && this.m_loadingNode.isValid && this.m_loadingNode.destroy();
        this.m_loadingNode = null;
        this.m_loadingOver = true;
    };
    uiModule.prototype.getFrameBundlePath = function () {
        return this.m_pathFrameBundle;
    };
    uiModule.prototype.getGameBundlePath = function () {
        return this.m_pathGameBundle;
    };
    uiModule.prototype.setFrameBundle = function (bundle) {
        this.m_frameBundle = bundle;
    };
    uiModule.prototype.setGameBundle = function (bundle) {
        this.m_gameBundle = bundle;
    };
    uiModule.prototype.getFrameBundle = function () {
        return this.m_frameBundle;
    };
    uiModule.prototype.getGameBundle = function () {
        return this.m_gameBundle;
    };
    /**
     * 显示预制体
     * @param inPrefabPath 预制体在子包的路径
     * @param parentNode 父节点
     * @param isShowLoading 显示/不显示 加载条
     * @param addedCallback 成功回调
     */
    uiModule.prototype.showFramePrefab = function (inPrefabPath, parentNode, isShowLoading, addedCallback) {
        var _this = this;
        //c
        parentNode = parentNode || MainRoot_1.default.UIRoot;
        //
        if (isShowLoading) {
            this.showLoading();
        }
        this.m_frameBundle.load(inPrefabPath, cc.Prefab, function (error, assets) {
            if (isShowLoading) {
                _this.hideLoading();
            }
            if (error) {
                console.error('#446 错误 ui加载预制体', inPrefabPath);
                return;
            }
            //
            if (parentNode && parentNode.isValid) {
                var node = cc.instantiate(assets);
                parentNode.addChild(node);
                addedCallback && addedCallback(node);
            }
            else {
                console.error('#453 错误 ui 父节点已失效', inPrefabPath, Date.now());
            }
        });
    };
    /**
     * 显示隐藏对话框动画
     * @param node 目标节点
     * @param isShow 显示为真 隐藏为假
     * @param cb 动画完成回调
     */
    uiModule.prototype.showHideDialogAnimation = function (node, isShow, cb) {
        //
        if (node && node.isValid) {
            var SCALE_TIME = 0.26;
            if (isShow) {
                node.scale = 0;
                cc.tween(node)
                    .parallel(cc.tween(node).to(SCALE_TIME, { scale: 1 }), cc.tween(node)
                    .by(SCALE_TIME * 0.45, { y: 250 }, { easing: 'cubicOut' })
                    .by(SCALE_TIME * 0.55, { y: -250 }, { easing: 'cubicIn' }))
                    .call(cb)
                    .start();
            }
            else {
                cc.tween(node)
                    .parallel(cc.tween(node).to(SCALE_TIME, { scale: 0 }), cc.tween(node)
                    .by(SCALE_TIME * 0.55, { y: 250 }, { easing: 'cubicOut' })
                    .by(SCALE_TIME * 0.45, { y: -250 }, { easing: 'cubicIn' }))
                    .call(cb)
                    .start();
            }
        }
    };
    return uiModule;
}(superModule_1.default));
exports.default = uiModule;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcdWlNb2R1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDZDQUF3QztBQUN4Qyx3REFBbUQ7QUFDbkQsc0RBQWlEO0FBQ2pELGtEQUE2QztBQUM3Qyw0Q0FBaUM7QUFDakMsbUVBQThEO0FBRTlELHFFQUFnRTtBQUNoRSxnREFBMkM7QUFDM0MscURBQWdEO0FBQ2hELG9EQUErQztBQUsvQyxJQUFZLFVBS1g7QUFMRCxXQUFZLFVBQVU7SUFDbEIsK0NBQU0sQ0FBQTtJQUNOLGdEQUFXLENBQUE7SUFDWCxrREFBTyxDQUFBO0lBQ1Asa0RBQU8sQ0FBQTtBQUNYLENBQUMsRUFMVyxVQUFVLEdBQVYsa0JBQVUsS0FBVixrQkFBVSxRQUtyQjtBQUVEO0lBQXNDLDRCQUFXO0lBcUI3QztRQUFBLFlBQ0ksaUJBQU8sU0FDVjtRQXJCUyxpQkFBVyxHQUFXLE1BQU0sQ0FBQztRQUV2QyxFQUFFO1FBQ2UsdUJBQWlCLEdBQVcsYUFBYSxDQUFDO1FBQzNELEVBQUU7UUFDZSxzQkFBZ0IsR0FBVyxZQUFZLENBQUM7UUFDekQsRUFBRTtRQUNlLHdCQUFrQixHQUFXLGVBQWUsQ0FBQztRQUM5RCxFQUFFO1FBQ2UsdUJBQWlCLEdBQVcsU0FBUyxDQUFDO1FBRXRDLG1CQUFhLEdBQVcsa0JBQWtCLENBQUM7UUFDM0MsdUJBQWlCLEdBQVcsZ0JBQWdCLENBQUM7UUFFOUQsWUFBWTtRQUNKLG1CQUFhLEdBQTJCLElBQUksQ0FBQztRQUNyRCxZQUFZO1FBQ0osa0JBQVksR0FBMkIsSUFBSSxDQUFDO1FBTXBELE1BQU07UUFDRSxtQkFBYSxHQUFxQixJQUFJLENBQUM7UUFDdkMsdUJBQWlCLEdBQUcsSUFBSSxDQUFDO1FBMEZ6Qix5QkFBbUIsR0FBWSxJQUFJLENBQUM7UUFDNUMsbURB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Q0FqYXFDLHFCQUFXLEdBaWFoRCIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBzdXBlck1vZHVsZSBmcm9tIFwiLi9zdXBlck1vZHVsZVwiO1xuaW1wb3J0IG8xTWVzc2FnZUJveCBmcm9tIFwiLi91aU1vZHVsZS9vMU1lc3NhZ2VCb3hcIjtcbmltcG9ydCBvMURpYWxvZ0JveCBmcm9tIFwiLi91aU1vZHVsZS9vMURpYWxvZ0JveFwiO1xuaW1wb3J0IG8xTG9hZGluZyBmcm9tIFwiLi91aU1vZHVsZS9vMUxvYWRpbmdcIjtcbmltcG9ydCBPMUhEIGZyb20gXCIuLi9nYW1lRW5naW5lXCI7XG5pbXBvcnQgUmV3YXJkVmlldyBmcm9tIFwiLi4vLi4vTzFNb2R1bGVSZXMvY29udHJvbC9SZXdhcmRWaWV3XCI7XG5pbXBvcnQgeyBSRVdBUkRfVFlQRSB9IGZyb20gXCIuLi9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgYWRkVXNlclByb3AgZnJvbSBcIi4uLy4uL08xTW9kdWxlUmVzL2NvbnRyb2wvYWRkVXNlclByb3BcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vbGlicy9kYXRhX2NvbnRyb2xcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCB7IFBBR0UgfSBmcm9tIFwiLi4vLi4vR2FtZS9FbnVtXCI7XG5pbXBvcnQgQWRkRGVzdG9rUGFnZSBmcm9tIFwiLi4vLi4vR2FtZS9QYWdlL0FkZERlc3Rva1BhZ2VcIjtcbmltcG9ydCBsb2FkaW5nQW5pIGZyb20gXCIuLi8uLi9PMU1vZHVsZVJlcy9jb250cm9sL2xvYWRpbmdBbmlcIjtcblxuZXhwb3J0IGVudW0gVUlfWl9JTkRFWCB7XG4gICAgTk9STUFMLFxuICAgIERJQUxPRyA9IDEwLFxuICAgIE1FU1NBR0UsXG4gICAgTE9BRElOR1xufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyB1aU1vZHVsZSBleHRlbmRzIHN1cGVyTW9kdWxlIHtcblxuICAgIHByb3RlY3RlZCBtX2NsYXNzTmFtZTogc3RyaW5nID0gJ1VJ5qih5Z2XJztcblxuICAgIC8vXG4gICAgcHJpdmF0ZSByZWFkb25seSBtX3BhdGhGcmFtZUJ1bmRsZTogc3RyaW5nID0gJ28xTW9kdWxlUmVzJztcbiAgICAvL1xuICAgIHByaXZhdGUgcmVhZG9ubHkgbV9wYXRoR2FtZUJ1bmRsZTogc3RyaW5nID0gJ2dhbWVCdW5kbGUnO1xuICAgIC8vXG4gICAgcHJpdmF0ZSByZWFkb25seSBtX3BhdGhQcmVsb2FkRnJhbWU6IHN0cmluZyA9ICdwcmVsb2FkL2ZyYW1lJztcbiAgICAvL1xuICAgIHByaXZhdGUgcmVhZG9ubHkgbV9wYXRoUHJlbG9hZEdhbWU6IHN0cmluZyA9ICdwcmVsb2FkJztcblxuICAgIHByaXZhdGUgcmVhZG9ubHkgSW5maW5pdHlNb2RlbDogc3RyaW5nID0gJ3VzZXItaXMtaW5maW5pdHknO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgSW5maW5pdHlQb3dlcl9LZXk6IHN0cmluZyA9ICd1c2VyLWxvZ2ludGltZSc7XG5cbiAgICAvL+WFqOWxgOahhuaetmJ1bmRsZVxuICAgIHByaXZhdGUgbV9mcmFtZUJ1bmRsZTogY2MuQXNzZXRNYW5hZ2VyLkJ1bmRsZSA9IG51bGw7XG4gICAgLy/muLjmiI/lhaznlKhidW5kbGVcbiAgICBwcml2YXRlIG1fZ2FtZUJ1bmRsZTogY2MuQXNzZXRNYW5hZ2VyLkJ1bmRsZSA9IG51bGw7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgc3VwZXIoKTtcbiAgICB9XG5cbiAgICAvL+mrmOaWr+aooeezilxuICAgIHByaXZhdGUgbV91aUJnVGV4dHVyZTogY2MuUmVuZGVyVGV4dHVyZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtX3VpQmdTcHJpdGVGcmFtZSA9IG51bGw7XG5cbiAgICAvL+iuvue9rumrmOaooVxuICAgIHNldEdhdXNzaWFuTW9kZShiZ05vZGU6IGNjLk5vZGUpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgICAvL+aaguaXtuS4jemcgOimgVxuICAgICAgICAvLyAvL1xuICAgICAgICAvLyBpZiAoIWJnTm9kZS5pc1ZhbGlkKSByZXR1cm47XG4gICAgICAgIC8vIC8vXG4gICAgICAgIC8vIHRoaXMuY2hhbmdlQ3VyckNhbnZhc1BpY3R1cmUoKTtcbiAgICAgICAgLy8gLy/pq5jmlq/mqKHns4pcbiAgICAgICAgLy8gaWYgKGJnTm9kZSkge1xuICAgICAgICAvLyAgICAgYmdOb2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gdGhpcy5tX3VpQmdTcHJpdGVGcmFtZTtcbiAgICAgICAgLy8gfVxuICAgICAgICAvLyAvLyB9LCAwLjAxNjY2KTtcbiAgICB9XG5cbiAgICAvLyBwcml2YXRlIGNoYW5nZUN1cnJDYW52YXNQaWN0dXJlKCkge1xuICAgIC8vICAgICBpZiAodGhpcy5tX3VpQmdUZXh0dXJlKSB7XG4gICAgLy8gICAgICAgICBkZWxldGUgdGhpcy5tX3VpQmdUZXh0dXJlO1xuICAgIC8vICAgICB9XG4gICAgLy8gICAgIGlmICh0aGlzLm1fdWlCZ1Nwcml0ZUZyYW1lKSB7XG4gICAgLy8gICAgICAgICBkZWxldGUgdGhpcy5tX3VpQmdTcHJpdGVGcmFtZTtcbiAgICAvLyAgICAgfVxuICAgIC8vICAgICAvL1xuICAgIC8vICAgICB0aGlzLm1fdWlCZ1RleHR1cmUgPSBuZXcgY2MuUmVuZGVyVGV4dHVyZSgpO1xuICAgIC8vICAgICB0aGlzLm1fdWlCZ1RleHR1cmUuaW5pdFdpdGhFbGVtZW50KGNjLmdhbWUuY2FudmFzKTtcbiAgICAvLyAgICAgdGhpcy5tX3VpQmdTcHJpdGVGcmFtZSA9IG5ldyBjYy5TcHJpdGVGcmFtZSh0aGlzLm1fdWlCZ1RleHR1cmUpO1xuICAgIC8vIH1cblxuICAgIC8v6aKE5Yqg6L295qGG5p626LWE5rqQ6Lev5b6EXG4gICAgZ2V0RnJhbWVCdW5kbGVQcmVsb2FkUmVzUGF0aCgpOiBzdHJpbmcge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3BhdGhQcmVsb2FkRnJhbWU7XG4gICAgfVxuXG4gICAgLy/pooTliqDovb3muLjmiI/otYTmupDot6/lvoRcbiAgICBnZXRHYW1lQnVuZGxlUHJlbG9hZFJlc1BhdGgoKTogc3RyaW5nIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9wYXRoUHJlbG9hZEdhbWU7XG4gICAgfVxuXG4gICAgYXN5bmMgcHJlTG9hZE1vZHVsZXMoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIHJldHVybiBzdXBlci5wcmVMb2FkTW9kdWxlcygpO1xuICAgIH1cblxuICAgIGFzeW5jIGxvYWRNb2R1bGUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIHJldHVybiBzdXBlci5sb2FkTW9kdWxlKCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5pi+56S65raI5oGvXG4gICAgICogQHBhcmFtIG1lc3NhZ2Ug5raI5oGv5paH5pysXG4gICAgICogQHBhcmFtIHBhcmVudE5vZGUg54i26IqC54K5XG4gICAgICogQHBhcmFtIOaYvuekuuaXtumXtFxuICAgICAqICovXG4gICAgc2hvd01lc3NhZ2VCb3gobWVzc2FnZTogc3RyaW5nLCBwYXJlbnROb2RlOiBjYy5Ob2RlID0gbnVsbCwgc2hvd1RpbWU6IG51bWJlciA9IDIpIHtcbiAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICB0aGlzLm1fZnJhbWVCdW5kbGUubG9hZChgJHt0aGlzLm1fcGF0aFByZWxvYWRGcmFtZX0vbzFNZXNzYWdlQm94YCwgY2MuUHJlZmFiLCAoZXJyb3IsIGFzc2V0czogY2MuUHJlZmFiKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyb3IpIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNDDplJnor68g6ZSZ6K+v5raI5oGv5qGG6aKE5Yi25L2TJywgZXJyb3IpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKGFzc2V0cyk7XG4gICAgICAgICAgICBub2RlLmdldENvbXBvbmVudChvMU1lc3NhZ2VCb3gpLnNob3dNZXNzYWdlQm94KG1lc3NhZ2UsIHNob3dUaW1lKTtcbiAgICAgICAgICAgIHBhcmVudE5vZGUuYWRkQ2hpbGQobm9kZSwgVUlfWl9JTkRFWC5NRVNTQUdFKTtcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBcbiAgICAvKirmt7vliqDmoYzpnaIgKi9cbiAgICAgYWRkU2hvcnRjdXRCb3goIHBhcmVudE5vZGU6IGNjLk5vZGUgPSBudWxsKSB7XG4gICAgICAgICAgLy/lrZfoioLot7Pliqgg5a2X6IqC6Lez5YqobGl0ZSDlkozopb/nk5zmi5LlrqEg5YWz6ZetXG5cbiAgICAgICAgaWYoIW1haW5Sb290LmlzU2hvcnRjdXRPcGVuKCkpIHtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG4gICAgICBcbiAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICB0aGlzLm1fZnJhbWVCdW5kbGUubG9hZChgJHt0aGlzLm1fcGF0aFByZWxvYWRGcmFtZX0vYWRkRGVzdG9rUGFnZWAsIGNjLlByZWZhYiwgKGVycm9yLCBhc3NldHM6IGNjLlByZWZhYikgPT4ge1xuICAgICAgICAgICAgaWYgKGVycm9yKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzQw6ZSZ6K+vIOmUmeivr+a2iOaBr+ahhumihOWItuS9kycsIGVycm9yKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZShhc3NldHMpO1xuICAgICAgICAgICAgcGFyZW50Tm9kZS5hZGRDaGlsZChub2RlLCBVSV9aX0lOREVYLk1FU1NBR0UpO1xuICAgICAgICB9KVxuICAgIH1cblxuXG4gICAgcHJpdmF0ZSBpc09LUmlnaHRPclVuZGVybGllOiBib29sZWFuID0gdHJ1ZTtcbiAgICAvLyBDUCAt5oyJ6ZKu5Lqk5o2i5L2N572u5qih5byPICAgRFMgLeWPlua2iOaMiemSruW7tui/n+aYvuekuuaooeW8jyAgIENDIC3pu5jorqTli77pgInnnIvop4bpopHpooblpZblirHmqKHlvI9cbiAgICBwcml2YXRlIHJlYWRvbmx5IGRsZ0JveE5hbWVfVkQ6IHN0cmluZ1tdID0gW1wibzFEaWFsb2dCb3hfVkRfQ1BcIiwgXCJvMURpYWxvZ0JveF9WRF9EU1wiLCBcIm8xRGlhbG9nQm94X1ZEX0NDXCJdO1xuXG4gICAgLyoqXG4gICAgICog5pi+56S65qih5oCB5a+56K+d5qGGIOeci+inhumikeaMiemSruivt+azqOaEj+aWh+acrOmVv+W6piDopoEg5LiO5Y+W5raI5paH5pys5omA5Zyo5oyJ6ZKu5ZCM5aSn5bCPXG4gICAgICogQHBhcmFtIHRpdGxlIOagh+mimFxuICAgICAqIEBwYXJhbSBtZXNzYWdlIOaWh+acrFxuICAgICAqIEBwYXJhbSBpc0NhbmNlbE9rIOaYr+WQpuacieWPlua2iOaMiemSrlxuICAgICAqIEBwYXJhbSBjbGlja0NhbGxCYWNrIOeCueWHu+WbnuiwgyDmmK/lkKbnoa7lrppcbiAgICAgKiBAcGFyYW0gcGFyZW50Tm9kZSDniLboioLngrlcbiAgICAgKiBAcGFyYW0gb2tCdXR0b25UZXh0IOehruWumuaMiemSruiHquWumuS5ieaWh+acrFxuICAgICAqIEBwYXJhbSBjYW5jZWxCdXR0b25UZXh0IOWPlua2iOaMiemSruiHquWumuS5ieaWh+acrFxuICAgICAqIEBwYXJhbSBsb29rVmlkZW9Db3VudCDop4LnnIvop4bpopHmrKHmlbBcbiAgICAgKiBAcGFyYW0gb3ZWaWRlb0FkUGF0dGVybkluZGV4IG925bmz5Y+w5r+A5Yqx6KeG6aKR5by556qX5qC35byP6YCJ5oup77yM5peg6L6T5YWl5YiZ6ZqP5py677yaIDAgLUNQICAxIC1EUyAgMiAtQ0NcbiAgICAgKiBAcGFyYW0gbG9va1ZpZGVvU291cmNlIOingueci+inhumikeebrueahFxuICAgICAqICovXG4gICAgc2hvd0RpYWxvZ0JveCh0aXRsZTogc3RyaW5nLCBtZXNzYWdlOiBzdHJpbmcsXG4gICAgICAgIGlzQ2FuY2VsT2s6IGJvb2xlYW4gPSBmYWxzZSxcbiAgICAgICAgY2xpY2tDYWxsQmFjaz86IChpc09rOiBib29sZWFuKSA9PiB2b2lkLFxuICAgICAgICBwYXJlbnROb2RlOiBjYy5Ob2RlID0gbnVsbCxcbiAgICAgICAgb2tCdXR0b25UZXh0Pzogc3RyaW5nLFxuICAgICAgICBjYW5jZWxCdXR0b25UZXh0Pzogc3RyaW5nLFxuICAgICAgICBsb29rVmlkZW9Db3VudD86IG51bWJlcixcbiAgICAgICAgb3ZWaWRlb0FkUGF0dGVybkluZGV4OiBudW1iZXIgPSBudWxsLFxuICAgICAgICBsb29rVmlkZW9Tb3VyY2U/OiBzdHJpbmcpIHtcbiAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICAvL1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLm1fZnJhbWVCdW5kbGUubG9hZChgJHt0aGlzLm1fcGF0aFByZWxvYWRGcmFtZX0vbzFEaWFsb2dCb3hgLCBjYy5QcmVmYWIsIChlcnJvciwgYXNzZXRzOiBjYy5QcmVmYWIpID0+IHtcbiAgICAgICAgICAgIGlmIChlcnJvcikge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM0MOmUmeivryDplJnor6/lr7nor53moYbpooTliLbkvZMnLCBlcnJvcik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZShhc3NldHMpO1xuICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQobzFEaWFsb2dCb3gpLnNob3dEaWFsb2dCb3godGl0bGUsIG1lc3NhZ2UsIGlzQ2FuY2VsT2ssIGNsaWNrQ2FsbEJhY2ssIG9rQnV0dG9uVGV4dCwgY2FuY2VsQnV0dG9uVGV4dCwgbG9va1ZpZGVvQ291bnQsIGxvb2tWaWRlb1NvdXJjZSk7XG4gICAgICAgICAgICBwYXJlbnROb2RlLmFkZENoaWxkKG5vZGUsIFVJX1pfSU5ERVguRElBTE9HKTtcbiAgICAgICAgfSlcblxuICAgIH1cblxuICAgIHByaXZhdGUgbV9sb2FkaW5nTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtX2xvYWRpbmdPdmVyOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICAvKipcbiAgICAgKiDmmL7npLrliqDovb1cbiAgICAgKiBAcGFyYW0gcGFyZW50Tm9kZSDniLboioLngrlcbiAgICAgKiBAcGFyYW0gbG9hZGluZ1RleHQg5Yqg6L295paH5pysXG4gICAgICogKi9cbiAgICBhc3luYyBzaG93TG9hZGluZyhwYXJlbnROb2RlOiBjYy5Ob2RlID0gbnVsbCwgbG9hZGluZ1RleHQ6IHN0cmluZyA9ICfmraPlnKjliqDovb0nKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZTx2b2lkPihyZXNvbHZlID0+IHtcbiAgICAgICAgICAgIHRoaXMubV9sb2FkaW5nT3ZlciA9IGZhbHNlO1xuICAgICAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICAgICAgdGhpcy5tX2ZyYW1lQnVuZGxlLmxvYWQoYCR7dGhpcy5tX3BhdGhQcmVsb2FkRnJhbWV9L28xTG9hZGluZ2AsIGNjLlByZWZhYiwgYXN5bmMgKGVycm9yLCBhc3NldHM6IGNjLlByZWZhYikgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChlcnJvcikge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNDDplJnor68g6ZSZ6K+v5a+56K+d5qGG5Yqg6L29JywgZXJyb3IpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAvLyBpZiAodGhpcy5tX2xvYWRpbmdPdmVyKSB7XG4gICAgICAgICAgICAgICAgLy8gICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgICAgICAvLyAgICAgcmV0dXJuIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMubV9sb2FkaW5nTm9kZSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5tX2xvYWRpbmdOb2RlLmlzVmFsaWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9sb2FkaW5nTm9kZS5yZW1vdmVGcm9tUGFyZW50KGZhbHNlKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9sb2FkaW5nTm9kZS5kZXN0cm95KCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLm1fbG9hZGluZ05vZGUgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmICghdGhpcy5tX2xvYWRpbmdOb2RlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubV9sb2FkaW5nTm9kZSA9IGNjLmluc3RhbnRpYXRlKGFzc2V0cyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubV9sb2FkaW5nTm9kZS5nZXRDb21wb25lbnQobzFMb2FkaW5nKS5zaG93TG9hZGluZyhsb2FkaW5nVGV4dClcbiAgICAgICAgICAgICAgICBwYXJlbnROb2RlLmFkZENoaWxkKHRoaXMubV9sb2FkaW5nTm9kZSwgVUlfWl9JTkRFWC5MT0FESU5HKTtcbiAgICAgICAgICAgICAgICB0aGlzLm1fbG9hZGluZ05vZGUuc2V0UG9zaXRpb24oMCwgMCk7XG4gICAgICAgICAgICAgICAgLy8gYXdhaXQgdGhpcy5tX2xvYWRpbmdOb2RlLmdldENoaWxkQnlOYW1lKFwibG9hZGluZ1wiKS5nZXRDb21wb25lbnQobG9hZGluZ0FuaSkuZm9udEFuaSgpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi6YeN5paw5Yqg6L29bG9hZGluZ+S5n1wiLCB0aGlzLm1fbG9hZGluZ05vZGUueCwgdGhpcy5tX2xvYWRpbmdOb2RlLnkpO1xuICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWxleekuuaXoOmZkOS9k+WKm+eVjOmdolxuICAgICAqIEBwYXJhbSBzaG93UHJvYmFiaWxpdHkg5bGV56S65peg6ZmQ5L2T5Yqb55qE5qaC546HIDHkuLrlv4XnjrAgIOW3sue7j+acieaXoOmZkOS9k+WKm+S4jeS8muWxleekulxuICAgICAqIEBwYXJhbSBwYXJlbnROb2RlIOeItuiKgueCuVxuICAgICAqL1xuICAgIHNob3dJbmZpbml0eVBvd2VyKHNob3dQcm9iYWJpbGl0eTogbnVtYmVyLCBwYXJlbnROb2RlOiBjYy5Ob2RlKSB7XG4gICAgICAgIGxldCB0aGF0ID0gdGhpc1xuICAgICAgICBpZih3aW5kb3dbJ3R0J10pe1xuICAgICAgICAgICAgd2luZG93Wyd0dCddLmNoZWNrU2hvcnRjdXQoe1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwic3VjY2Vzc+W/q+aNt+aWueW8jyBzaG93SW5maW5pdHlQb3dlclwiLHJlcylcbiAgICAgICAgICAgICAgICAgICAgaWYocmVzLnN0YXR1cy5leGlzdCl7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmluZm8oXCJzdWNjZXNz5b+r5o235pa55byP5a2Y5ZyoXCIpXG4gICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwic3VjY2Vzc+W/q+aNt+aWueW8j+S4jeWtmOWcqFwiKVxuICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhhdC5hZGRTaG9ydGN1dEJveCgpXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLy/ojrflj5blv6vmjbfmlrnlvI/mmK/lkKblrZjlnKggcmVzLnN0YXR1cy5leGlzdFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZmFpbDogZnVuY3Rpb24gKHJlcykge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmluZm8oXCJmYWls5b+r5o235pa55byP5qOA5p+lc2hvd0luZmluaXR5UG93ZXJcIiwgIHJlcy5lcnJNc2cpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgICAgbGV0IGRhdGVPbGQgPSBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5JbmZpbml0eVBvd2VyX0tleSlcbiAgICAgICAgaWYgKGRhdGVPbGQpIHtcbiAgICAgICAgICAgIGxldCByYW5kID0gTWF0aC5yYW5kb20oKTtcbiAgICAgICAgICAgIGlmIChOdW1iZXIoTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuSW5maW5pdHlNb2RlbCkpID09IDApIHtcbiAgICAgICAgICAgICAgICBpZiAocmFuZCA8IHNob3dQcm9iYWJpbGl0eSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmNyZWF0ZUFuZFNob3dJbmZpbml0eVBvd2VyKHBhcmVudE5vZGUpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zaG93TWVzc2FnZUJveChg5peg6ZmQ55WF546pICR7ZGF0YV9jb250cm9sLk1pbnVzVG9Ib3VycyhnYW1lQ29uZmlnLklORklOSVRZX1BPV0VSX1ZJREVPX0hBTkRfVElNRSl9IOW3suino+mUgWApO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy90b2RvIOesrOS4gOasoeeZu+mZhlxuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuSW5maW5pdHlQb3dlcl9LZXksIERhdGUubm93KCkpO1xuICAgICAgICAgICAgdGhpcy5jcmVhdGVBbmRTaG93SW5maW5pdHlQb3dlcihwYXJlbnROb2RlKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+WPlumHkeW4geS9k+WKm+mSu+efs+etiVxuICAgICAqIEBwYXJhbSByZXdhcmRUeXBlIOWlluWKseexu+Wei1xuICAgICAqIEBwYXJhbSByZXdhcmRDb3VudCDmlbDph49cbiAgICAgKiBAcGFyYW0gcGFyZW50Tm9kZSDniLboioLngrlcbiAgICAgKi9cbiAgICBzaG93VXNlclByb3BHZXQocmV3YXJkVHlwZTogUkVXQVJEX1RZUEUsIHJld2FyZENvdW50OiBudW1iZXIsIHBhcmVudE5vZGU/OiBjYy5Ob2RlLCBvdmVyQ2I/OiAoKSA9PiB2b2lkKSB7XG4gICAgICAgIGxldCB0aGF0ID0gdGhpc1xuICAgICAgICBpZih3aW5kb3dbJ3R0J10pe1xuICAgICAgICAgICAgd2luZG93Wyd0dCddLmNoZWNrU2hvcnRjdXQoe1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwic3VjY2Vzc+W/q+aNt+aWueW8jyBzaG93VXNlclByb3BHZXRcIixyZXMpXG4gICAgICAgICAgICAgICAgICAgIGlmKHJlcy5zdGF0dXMuZXhpc3Qpe1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwic3VjY2Vzc+W/q+aNt+aWueW8j+WtmOWcqFwiKVxuICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcInN1Y2Nlc3Plv6vmjbfmlrnlvI/kuI3lrZjlnKhcIilcbiAgICBcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoYXQuYWRkU2hvcnRjdXRCb3goKVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIC8v6I635Y+W5b+r5o235pa55byP5piv5ZCm5a2Y5ZyoIHJlcy5zdGF0dXMuZXhpc3RcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGZhaWw6IGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwiZmFpbOW/q+aNt+aWueW8j+ajgOafpXNob3dVc2VyUHJvcEdldFwiLCAgcmVzLmVyck1zZylcbiAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5zaG93RnJhbWVQcmVmYWIoJ3ByZWxvYWQvY29udHJvbC9hZGRVc2VyUHJvcCcsIHBhcmVudE5vZGUsIHRydWUsIG5vZGUgPT4ge1xuICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoYWRkVXNlclByb3ApLnNldERhdGEocmV3YXJkVHlwZSwgcmV3YXJkQ291bnQpO1xuICAgICAgICAgICAgb3ZlckNiICYmIG92ZXJDYigpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKioqXG4gICAgICog5pi+56S66I635b6X55qE5aWW5YqxXG4gICAgICogQHBhcmFtIHJld2FyZFR5cGUg5aWW5Yqx57G75Z6LXG4gICAgICogQHBhcmFtIHJld2FyZENvdW50IOWlluWKseaVsOmHj1xuICAgICAqIEBwYXJhbSB0aXRsZVN0cmluZyDlpZblirHmoIfpophcbiAgICAgKiBAcGFyYW0gY3VzdG9tU3ByaXRlRnJhbWUg5aWW5Yqx5Zu+54mHXG4gICAgICogQHBhcmFtIHBhcmVudE5vZGUg54i26IqC54K5XG4gICAgICogQGNvbnN0cnVjdG9yXG4gICAgICovXG4gICAgc2hvd0dldFJld2FyZGVkKHJld2FyZFR5cGU6IFJFV0FSRF9UWVBFLCByZXdhcmRDb3VudDogbnVtYmVyLCB0aXRsZVN0cmluZz86IHN0cmluZywgY3VzdG9tU3ByaXRlRnJhbWU/OiBjYy5TcHJpdGVGcmFtZSwgcGFyZW50Tm9kZT86IGNjLk5vZGUpIHtcbiAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICB0aGlzLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9jb250cm9sL1Jld2FyZFZpZXcnLCBwYXJlbnROb2RlLCB0cnVlLCBub2RlID0+IHtcbiAgICAgICAgICAgIG5vZGUuZ2V0Q29tcG9uZW50KFJld2FyZFZpZXcpLk9uU2hvd1Jld2FyZChyZXdhcmRUeXBlLCByZXdhcmRDb3VudCwgdGl0bGVTdHJpbmcsIGN1c3RvbVNwcml0ZUZyYW1lKTtcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDlsZXnpLrml6DpmZDkvZPlipvnlYzpnaJcbiAgICAgKiBAcGFyYW0gcGFyZW50Tm9kZSDniLboioLngrlcbiAgICAgKi9cbiAgICBwcml2YXRlIGNyZWF0ZUFuZFNob3dJbmZpbml0eVBvd2VyKHBhcmVudE5vZGU6IGNjLk5vZGUpIHtcbiAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICB0aGlzLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9pbmZpbml0eXBvd2VyJywgcGFyZW50Tm9kZSwgZmFsc2UsIG5vZGUgPT4ge1xuXG4gICAgICAgIH0pXG4gICAgICAgIC8vIHRoaXMubV9mcmFtZUJ1bmRsZS5sb2FkKCdwcmVsb2FkL2luZmluaXR5cG93ZXInLCBjYy5QcmVmYWIsIChlcnJvciwgYXNzZXRzOiBjYy5QcmVmYWIpID0+IHtcbiAgICAgICAgLy8gICAgIGlmIChlcnJvcikge1xuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUuZXJyb3IoXCLml6DpmZDkvZPlipvpooTliLbkvZPliqDovb3lpLHotKVcIiwgZXJyb3IpO1xuICAgICAgICAvLyAgICAgICAgIHJldHVybjtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gICAgIGxldCBJbmZpbml0eVBvd2VyID0gY2MuaW5zdGFudGlhdGUoYXNzZXRzKTtcbiAgICAgICAgLy8gICAgIEluZmluaXR5UG93ZXIuc2NhbGUgPSAwLjE7XG4gICAgICAgIC8vICAgICBwYXJlbnROb2RlLmFkZENoaWxkKEluZmluaXR5UG93ZXIpOy8v5bGV56S65peg6ZmQ5L2T5Yqb6aG16Z2iXG4gICAgICAgIC8vICAgICBjYy50d2VlbihJbmZpbml0eVBvd2VyKS50bygwLjMsIHtzY2FsZTogMX0sIHtlYXNpbmc6IFwiYmFja091dFwifSkuc3RhcnQoKTtcbiAgICAgICAgLy8gfSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6ZqQ6JeP5Yqg6L29XG4gICAgICogKi9cbiAgICBoaWRlTG9hZGluZygpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCIj5YWz6ZetbG9hZGluZ+W8guW4uFwiKTtcbiAgICAgICAgdGhpcy5tX2xvYWRpbmdOb2RlICYmIHRoaXMubV9sb2FkaW5nTm9kZS5pc1ZhbGlkICYmIHRoaXMubV9sb2FkaW5nTm9kZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMubV9sb2FkaW5nTm9kZSA9IG51bGw7XG4gICAgICAgIHRoaXMubV9sb2FkaW5nT3ZlciA9IHRydWU7XG4gICAgfVxuXG4gICAgZ2V0RnJhbWVCdW5kbGVQYXRoKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3BhdGhGcmFtZUJ1bmRsZTtcbiAgICB9XG5cbiAgICBnZXRHYW1lQnVuZGxlUGF0aCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9wYXRoR2FtZUJ1bmRsZTtcbiAgICB9XG5cbiAgICBzZXRGcmFtZUJ1bmRsZShidW5kbGU6IGNjLkFzc2V0TWFuYWdlci5CdW5kbGUpIHtcbiAgICAgICAgdGhpcy5tX2ZyYW1lQnVuZGxlID0gYnVuZGxlO1xuICAgIH1cblxuICAgIHNldEdhbWVCdW5kbGUoYnVuZGxlOiBjYy5Bc3NldE1hbmFnZXIuQnVuZGxlKSB7XG4gICAgICAgIHRoaXMubV9nYW1lQnVuZGxlID0gYnVuZGxlO1xuICAgIH1cblxuICAgIGdldEZyYW1lQnVuZGxlKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5tX2ZyYW1lQnVuZGxlO1xuICAgIH1cblxuICAgIGdldEdhbWVCdW5kbGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fZ2FtZUJ1bmRsZTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmmL7npLrpooTliLbkvZNcbiAgICAgKiBAcGFyYW0gaW5QcmVmYWJQYXRoIOmihOWItuS9k+WcqOWtkOWMheeahOi3r+W+hFxuICAgICAqIEBwYXJhbSBwYXJlbnROb2RlIOeItuiKgueCuVxuICAgICAqIEBwYXJhbSBpc1Nob3dMb2FkaW5nIOaYvuekui/kuI3mmL7npLog5Yqg6L295p2hXG4gICAgICogQHBhcmFtIGFkZGVkQ2FsbGJhY2sg5oiQ5Yqf5Zue6LCDXG4gICAgICovXG4gICAgc2hvd0ZyYW1lUHJlZmFiKGluUHJlZmFiUGF0aDogc3RyaW5nLCBwYXJlbnROb2RlPzogY2MuTm9kZSwgaXNTaG93TG9hZGluZz86IGJvb2xlYW4sIGFkZGVkQ2FsbGJhY2s/OiAobm9kZTogY2MuTm9kZSkgPT4gdm9pZCkge1xuICAgICAgICAvL2NcbiAgICAgICAgcGFyZW50Tm9kZSA9IHBhcmVudE5vZGUgfHwgbWFpblJvb3QuVUlSb290O1xuICAgICAgICAvL1xuICAgICAgICBpZiAoaXNTaG93TG9hZGluZykge1xuICAgICAgICAgICAgdGhpcy5zaG93TG9hZGluZygpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9mcmFtZUJ1bmRsZS5sb2FkKGluUHJlZmFiUGF0aCwgY2MuUHJlZmFiLCAoZXJyb3IsIGFzc2V0czogY2MuUHJlZmFiKSA9PiB7XG4gICAgICAgICAgICBpZiAoaXNTaG93TG9hZGluZykge1xuICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIHRoaXMuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChlcnJvcikge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM0NDYg6ZSZ6K+vIHVp5Yqg6L296aKE5Yi25L2TJywgaW5QcmVmYWJQYXRoKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgaWYgKHBhcmVudE5vZGUgJiYgcGFyZW50Tm9kZS5pc1ZhbGlkKSB7XG4gICAgICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZShhc3NldHMpO1xuICAgICAgICAgICAgICAgIHBhcmVudE5vZGUuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICAgICAgYWRkZWRDYWxsYmFjayAmJiBhZGRlZENhbGxiYWNrKG5vZGUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNDUzIOmUmeivryB1aSDniLboioLngrnlt7LlpLHmlYgnLCBpblByZWZhYlBhdGgsIERhdGUubm93KCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOaYvuekuumakOiXj+WvueivneahhuWKqOeUu1xuICAgICAqIEBwYXJhbSBub2RlIOebruagh+iKgueCuVxuICAgICAqIEBwYXJhbSBpc1Nob3cg5pi+56S65Li655yfIOmakOiXj+S4uuWBh1xuICAgICAqIEBwYXJhbSBjYiDliqjnlLvlrozmiJDlm57osINcbiAgICAgKi9cbiAgICBzaG93SGlkZURpYWxvZ0FuaW1hdGlvbihub2RlOiBjYy5Ob2RlLCBpc1Nob3c6IGJvb2xlYW4sIGNiPzogKCkgPT4gdm9pZCkge1xuICAgICAgICAvL1xuICAgICAgICBpZiAobm9kZSAmJiBub2RlLmlzVmFsaWQpIHtcbiAgICAgICAgICAgIGNvbnN0IFNDQUxFX1RJTUUgPSAwLjI2O1xuICAgICAgICAgICAgaWYgKGlzU2hvdykge1xuICAgICAgICAgICAgICAgIG5vZGUuc2NhbGUgPSAwO1xuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKG5vZGUpXG4gICAgICAgICAgICAgICAgICAgIC5wYXJhbGxlbChcbiAgICAgICAgICAgICAgICAgICAgICAgIGNjLnR3ZWVuKG5vZGUpLnRvKFNDQUxFX1RJTUUsIHsgc2NhbGU6IDEgfSksXG4gICAgICAgICAgICAgICAgICAgICAgICBjYy50d2Vlbihub2RlKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5ieShTQ0FMRV9USU1FICogMC40NSwgeyB5OiAyNTAgfSwgeyBlYXNpbmc6ICdjdWJpY091dCcgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYnkoU0NBTEVfVElNRSAqIDAuNTUsIHsgeTogLTI1MCB9LCB7IGVhc2luZzogJ2N1YmljSW4nIH0pXG4gICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgLmNhbGwoY2IpXG4gICAgICAgICAgICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjYy50d2Vlbihub2RlKVxuICAgICAgICAgICAgICAgICAgICAucGFyYWxsZWwoXG4gICAgICAgICAgICAgICAgICAgICAgICBjYy50d2Vlbihub2RlKS50byhTQ0FMRV9USU1FLCB7IHNjYWxlOiAwIH0pLFxuICAgICAgICAgICAgICAgICAgICAgICAgY2MudHdlZW4obm9kZSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYnkoU0NBTEVfVElNRSAqIDAuNTUsIHsgeTogMjUwIH0sIHsgZWFzaW5nOiAnY3ViaWNPdXQnIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLmJ5KFNDQUxFX1RJTUUgKiAwLjQ1LCB7IHk6IC0yNTAgfSwgeyBlYXNpbmc6ICdjdWJpY0luJyB9KVxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgIC5jYWxsKGNiKVxuICAgICAgICAgICAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuIl19