"use strict";
cc._RF.push(module, '145fdzx9XVI2J5NPrBUEpwb', 'InGamePage');
// scripts/Game/Page/InGamePage.ts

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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var gameEngine_1 = require("../../engines/gameEngine");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var PageBase_1 = require("../Base/PageBase");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var InGamePage = /** @class */ (function (_super) {
    __extends(InGamePage, _super);
    function InGamePage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.tipsShow = null;
        _this.levelShow = null;
        _this.adIcon = null;
        _this.titleKuang = null;
        _this.tipBtn = null;
        _this.hintVideo = null;
        _this.record = null;
        _this.recordIng = null;
        _this.shareRecord = null;
        _this.lbRecord = null;
        _this.recordFlag = false;
        _this.recordIsVaild = false;
        _this.tipsContent = null;
        return _this;
    }
    InGamePage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                this.OnTipsGot();
                this.tipsShow.string = prams.title;
                if (prams.hideTitle > 0) {
                    this.tipsShow.node.parent.active = false;
                }
                this.tipBtn.active = prams.tips != null;
                this.tipsContent = prams.tips;
                this.levelShow.string = MainRoot_1.default.LevelSystem.GetCurrLevel(this.m_mode).toString();
                this.initRecord();
                return [2 /*return*/];
            });
        });
    };
    InGamePage.prototype.initRecord = function () {
        this.shareRecord.active = false;
        if (MainRoot_1.default.platName == "novelapp") {
            this.record.active = false;
        }
    };
    InGamePage.prototype.startRecord = function () {
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().gameRecordStart({ duration: 300 });
        this.recordIngAni();
        this.lbRecord.string = "录屏中";
        this.recordFlag = true;
    };
    InGamePage.prototype.recordIngAni = function () {
        var _this = this;
        var tween = cc.tween(this.record).delay(1).call(function () {
            _this.recordIng.active = !_this.recordIng.active;
        });
        cc.tween(this.record).repeatForever(tween).start();
    };
    InGamePage.prototype.stopRecord = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        cc.Tween.stopAllByTarget(this.record);
                        this.recordIng.active = false;
                        this.lbRecord.string = "录屏";
                        this.recordFlag = false;
                        _a = this;
                        return [4 /*yield*/, gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().gameRecordStop()];
                    case 1:
                        _a.recordIsVaild = _b.sent();
                        if (this.recordIsVaild) {
                            this.shareRecord.active = true;
                        }
                        else {
                            gameEngine_1.default.getModules().uiControlModule.showMessageBox("录屏时间小于三秒");
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    InGamePage.prototype.onBtnRecord = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        if (this.recordFlag) {
            this.stopRecord();
        }
        else {
            this.startRecord();
        }
    };
    InGamePage.prototype.onBtnShareRecord = function () {
        if (this.recordIsVaild) {
            gameEngine_1.services().miniGameSrv.getAppApiInstance().shareGameRecordVideo(function () { });
        }
        else {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("录屏时间小于三秒");
        }
    };
    InGamePage.prototype.onLoad = function () {
        gameEngine_1.default.on(Enum_1.GAME_EVENT.ON_TIPS_GOT, this.onGetTip.bind(this));
        gameEngine_1.default.on(Enum_1.GAME_EVENT.ON_ANSWER_GOT, this.onGetAnswer.bind(this));
    };
    InGamePage.prototype.start = function () {
        this.titleKuangOpen();
        this.titleKuang.y = (gameEngine_1.services().ossSrv.getPlatform() == "h5") ? -100 : -180;
    };
    InGamePage.prototype.onGetTip = function () {
        MainRoot_1.default.GotTips = true;
    };
    InGamePage.prototype.onGetAnswer = function () {
        MainRoot_1.default.GotAnswer = true;
    };
    InGamePage.prototype.titleKuangOpen = function () {
        var titleWidth = this.titleKuang.width; // this.tipsShow.string.length * this.tipsShow.fontSize;
        cc.tween(this.titleKuang).to(0.5, { width: titleWidth + 30 }).start();
        // cc.log(titleWidth);
    };
    InGamePage.prototype.OnRestartBtn = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        if (gameEngine_1.default.getServices().userSrv.getPower() - gameConfig_1.default.MODE_POWER[0] < 0) {
            MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode).then(function () {
                MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
            });
            return;
        }
        MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode);
        MainRoot_1.default.UISystem.CloseAllPage();
        gameEngine_1.services().userSrv.setPower(-gameConfig_1.default.MODE_POWER[this.m_mode], true, true);
    };
    InGamePage.prototype.OnOpenPauseBtn = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PAUSEPAGE);
    };
    InGamePage.prototype.OnTipsBtn = function () {
        var _this = this;
        if (!PageBase_1.default.isPlaySound) {
            PageBase_1.default.isPlaySound = true;
            if (MainRoot_1.default.GotTips) {
                gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_BTN_TIPS);
            }
            else {
                gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
                if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
                    gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_BTN_TIPS);
                    MainRoot_1.default.GotTips = true;
                    this.hintVideo.active = false;
                    gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
                }
                else {
                    gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                        gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_BTN_TIPS);
                        _this.hintVideo.active = false;
                        MainRoot_1.default.GotTips = true;
                    }, function () {
                    }, null, "看广告获得提示");
                }
            }
            // if(mainRoot.GotTips){
            //     O1HD.emit(GAME_EVENT.ON_BTN_TIPS);
            //     // mainRoot.UISystem.OpenPage(PAGE.TIPSPAGE,tipsPrams);
            //     return;
            // }
            // cc.director.pause();
            // services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(()=>{
            //     // mainRoot.gotTips = true;
            //     // mainRoot.UISystem.OpenPage(PAGE.TIPSPAGE,tipsPrams);
            //     cc.director.resume();
            //     O1HD.emit(GAME_EVENT.ON_BTN_TIPS);
            // },()=>{
            //     cc.director.resume();
            // },()=>{
            //     cc.director.resume();
            // },"看视频获取提示");
        }
    };
    InGamePage.prototype.OnTipsGot = function () {
        // this.adIcon.active = !mainRoot.GotTips;
    };
    InGamePage.prototype.OnNextLevelBtn = function () {
        var _this = this;
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        // if(O1HD.getServices().userSrv.getPower()-gameConfig.MODE_POWER[0]<0){
        //     mainRoot.UIModel.showUserPropGet(REWARD_TYPE.POWER,gameConfig.ADD_ONCE_POWER);
        //     return;
        // }
        var completeFun = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.warn('重置4');
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        MainRoot_1.default.LevelSystem.AddLevel(this.m_mode);
                        this.ClosePage();
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode)];
                    case 1:
                        _a.sent();
                        // services().userSrv.setPower(-gameConfig.MODE_POWER[this.m_mode],true,true);
                        cc.director.resume();
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.WINPAGE);
                        return [2 /*return*/];
                }
            });
        }); };
        cc.director.pause();
        gameEngine_1.services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(completeFun, function () { cc.director.resume(); }, function () { cc.director.resume(); }, "看视频跳关");
        return;
    };
    __decorate([
        property({ type: cc.Label, displayName: "提示显示" })
    ], InGamePage.prototype, "tipsShow", void 0);
    __decorate([
        property({ type: cc.Label, displayName: "关卡数显示" })
    ], InGamePage.prototype, "levelShow", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "广告标识" })
    ], InGamePage.prototype, "adIcon", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "标题外框" })
    ], InGamePage.prototype, "titleKuang", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "提示按钮" })
    ], InGamePage.prototype, "tipBtn", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "提示视频图标" })
    ], InGamePage.prototype, "hintVideo", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "录屏按钮" })
    ], InGamePage.prototype, "record", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "录屏中节点" })
    ], InGamePage.prototype, "recordIng", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "分享录屏按钮" })
    ], InGamePage.prototype, "shareRecord", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "录屏显示文本" })
    ], InGamePage.prototype, "lbRecord", void 0);
    InGamePage = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/游戏中页面')
    ], InGamePage);
    return InGamePage;
}(PageBase_1.default));
exports.default = InGamePage;

cc._RF.pop();