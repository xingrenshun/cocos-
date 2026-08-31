
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/InGamePage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcSW5HYW1lUGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQSwrREFBMEQ7QUFDMUQsdURBQW9FO0FBQ3BFLGtGQUErRTtBQUMvRSw2Q0FBd0M7QUFDeEMsZ0NBQTJDO0FBRTNDLHdDQUFtQztBQUU3QixJQUFBLEtBQWdELEVBQUUsQ0FBQyxVQUFVLEVBQTNELE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBQSxFQUFFLGdCQUFnQixzQkFBa0IsQ0FBQztBQUtwRTtJQUF3Qyw4QkFBUTtJQUFoRDtRQUFBLHFFQStNQztRQTdNYSxjQUFRLEdBQWEsSUFBSSxDQUFDO1FBRTVCLGVBQVMsR0FBYSxJQUFJLENBQUM7UUFFM0IsWUFBTSxHQUFZLElBQUksQ0FBQztRQUV2QixnQkFBVSxHQUFZLElBQUksQ0FBQztRQUV6QixZQUFNLEdBQVksSUFBSSxDQUFDO1FBR2pDLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFHekIsWUFBTSxHQUFXLElBQUksQ0FBQztRQUd0QixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBR3pCLGlCQUFXLEdBQVcsSUFBSSxDQUFDO1FBRzNCLGNBQVEsR0FBWSxJQUFJLENBQUM7UUFFekIsZ0JBQVUsR0FBVyxLQUFLLENBQUM7UUFFM0IsbUJBQWEsR0FBVyxLQUFLLENBQUM7UUFFdEIsaUJBQVcsR0FBVyxJQUFJLENBQUM7O0lBZ0x2QyxDQUFDO0lBL0tTLCtCQUFVLEdBQWhCLFVBQWlCLEtBQXVCOzs7Z0JBQ3BDLGlCQUFNLFVBQVUsWUFBQyxLQUFLLENBQUMsQ0FBQztnQkFDeEIsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO2dCQUNqQixJQUFJLENBQUMsUUFBUSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUMsS0FBSyxDQUFDO2dCQUNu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QUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLFFBQVEsRUFBQyxDQUFDO2lEQUNqQjtJQUd6QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQzs4Q0FDbEI7SUFHdEI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsT0FBTyxFQUFDLENBQUM7aURBQ2hCO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLFFBQVEsRUFBQyxDQUFDO21EQUNmO0lBRzNCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsT0FBTyxFQUFDLFFBQVEsRUFBQyxDQUFDO2dEQUNsQjtJQXpCUixVQUFVO1FBSDlCLE9BQU87UUFDUCxnQkFBZ0I7UUFDaEIsSUFBSSxDQUFDLFlBQVksQ0FBQztPQUNFLFVBQVUsQ0ErTTlCO0lBQUQsaUJBQUM7Q0EvTUQsQUErTUMsQ0EvTXVDLGtCQUFRLEdBK00vQztrQkEvTW9CLFVBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgY29tU3BTa2VsZXRvbiBmcm9tICcuLi8uLi9lbmdpbmVzL2NvbXBvbmVudHMvY29tU3BTa2VsZXRvbic7XG5pbXBvcnQgZ2FtZUNvbmZpZyBmcm9tICcuLi8uLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZyc7XG5pbXBvcnQgTzFIRCwgeyBtYW5hZ2Vycywgc2VydmljZXMgfSBmcm9tICcuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmUnO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tICcuLi8uLi9lbmdpbmVzL3NlcnZpY2VzL3VzZXJDb250ZW50L3VzZXJJbnRlcmZhY2UnO1xuaW1wb3J0IFBhZ2VCYXNlIGZyb20gJy4uL0Jhc2UvUGFnZUJhc2UnO1xuaW1wb3J0IHsgR0FNRV9FVkVOVCwgUEFHRSB9IGZyb20gJy4uL0VudW0nO1xuaW1wb3J0IHsgSUluR2FtZVBhZ2VQcmFtcyB9IGZyb20gJy4uL0ludGVyZmFjZSc7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSAnLi4vTWFpblJvb3QnO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5LCBtZW51LCBkaXNhbGxvd011bHRpcGxlIH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuQGRpc2FsbG93TXVsdGlwbGVcbkBtZW51KCfmuLjmiI/pobXpnaIv5ri45oiP5Lit6aG16Z2iJylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEluR2FtZVBhZ2UgZXh0ZW5kcyBQYWdlQmFzZSB7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTGFiZWwsIGRpc3BsYXlOYW1lOiBcIuaPkOekuuaYvuekulwiIH0pXG4gICAgcHJvdGVjdGVkIHRpcHNTaG93OiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTGFiZWwsIGRpc3BsYXlOYW1lOiBcIuWFs+WNoeaVsOaYvuekulwiIH0pXG4gICAgcHJpdmF0ZSBsZXZlbFNob3c6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLlub/lkYrmoIfor4ZcIiB9KVxuICAgIHByaXZhdGUgYWRJY29uOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLmoIfpopjlpJbmoYZcIiB9KVxuICAgIHByaXZhdGUgdGl0bGVLdWFuZzogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi5o+Q56S65oyJ6ZKuXCIgfSlcbiAgICBwcm90ZWN0ZWQgdGlwQnRuOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLmj5DnpLrop4bpopHlm77moIdcIn0pXG4gICAgaGludFZpZGVvOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuW9leWxj+aMiemSrlwifSlcbiAgICByZWNvcmQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5b2V5bGP5Lit6IqC54K5XCJ9KVxuICAgIHJlY29yZEluZzpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLliIbkuqvlvZXlsY/mjInpkq5cIn0pXG4gICAgc2hhcmVSZWNvcmQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsdG9vbHRpcDpcIuW9leWxj+aYvuekuuaWh+acrFwifSlcbiAgICBsYlJlY29yZDpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICByZWNvcmRGbGFnOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHJlY29yZElzVmFpbGQ6Ym9vbGVhbiA9IGZhbHNlO1xuXG4gICAgcHJpdmF0ZSB0aXBzQ29udGVudDogc3RyaW5nID0gbnVsbDtcbiAgICBhc3luYyBPblBhZ2VPcGVuKHByYW1zOiBJSW5HYW1lUGFnZVByYW1zKSB7XG4gICAgICAgIHN1cGVyLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICB0aGlzLk9uVGlwc0dvdCgpO1xuICAgICAgICB0aGlzLnRpcHNTaG93LnN0cmluZyA9IHByYW1zLnRpdGxlO1xuICAgICAgICBpZiAocHJhbXMuaGlkZVRpdGxlID4gMCkge1xuICAgICAgICAgICAgdGhpcy50aXBzU2hvdy5ub2RlLnBhcmVudC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMudGlwQnRuLmFjdGl2ZSA9IHByYW1zLnRpcHMhPW51bGw7XG4gICAgICAgIHRoaXMudGlwc0NvbnRlbnQgPSBwcmFtcy50aXBzO1xuICAgICAgICB0aGlzLmxldmVsU2hvdy5zdHJpbmcgPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRDdXJyTGV2ZWwodGhpcy5tX21vZGUpLnRvU3RyaW5nKCk7XG4gICAgICAgIHRoaXMuaW5pdFJlY29yZCgpO1xuICAgIH1cblxuICAgIGluaXRSZWNvcmQoKXtcbiAgICAgICAgdGhpcy5zaGFyZVJlY29yZC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgaWYobWFpblJvb3QucGxhdE5hbWUgPT0gXCJub3ZlbGFwcFwiKXtcbiAgICAgICAgICAgIHRoaXMucmVjb3JkLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc3RhcnRSZWNvcmQoKXtcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuZ2FtZVJlY29yZFN0YXJ0KHtkdXJhdGlvbjozMDB9KTtcbiAgICAgICAgdGhpcy5yZWNvcmRJbmdBbmkoKTtcbiAgICAgICAgdGhpcy5sYlJlY29yZC5zdHJpbmcgPSBcIuW9leWxj+S4rVwiO1xuICAgICAgICB0aGlzLnJlY29yZEZsYWcgPSB0cnVlO1xuICAgIH1cblxuICAgIHJlY29yZEluZ0FuaSgpe1xuICAgICAgICBsZXQgdHdlZW4gPSBjYy50d2Vlbih0aGlzLnJlY29yZCkuZGVsYXkoMSkuY2FsbCgoKT0+e1xuICAgICAgICAgICAgdGhpcy5yZWNvcmRJbmcuYWN0aXZlID0gIXRoaXMucmVjb3JkSW5nLmFjdGl2ZTtcbiAgICAgICAgfSk7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMucmVjb3JkKS5yZXBlYXRGb3JldmVyKHR3ZWVuKS5zdGFydCgpO1xuICAgIH1cblxuICAgIGFzeW5jIHN0b3BSZWNvcmQoKXtcbiAgICAgICAgY2MuVHdlZW4uc3RvcEFsbEJ5VGFyZ2V0KHRoaXMucmVjb3JkKTtcbiAgICAgICAgdGhpcy5yZWNvcmRJbmcuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMubGJSZWNvcmQuc3RyaW5nID0gXCLlvZXlsY9cIjtcbiAgICAgICAgdGhpcy5yZWNvcmRGbGFnID0gZmFsc2U7XG4gICAgICAgIHRoaXMucmVjb3JkSXNWYWlsZCA9IGF3YWl0IE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmdhbWVSZWNvcmRTdG9wKCk7XG4gICAgICAgIGlmKHRoaXMucmVjb3JkSXNWYWlsZCl7XG4gICAgICAgICAgICB0aGlzLnNoYXJlUmVjb3JkLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5b2V5bGP5pe26Ze05bCP5LqO5LiJ56eSXCIpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25CdG5SZWNvcmQoKXtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcIm1haW5Tb3VuZC9hbk5pdVwiKTtcbiAgICAgICAgaWYodGhpcy5yZWNvcmRGbGFnKXtcbiAgICAgICAgICAgIHRoaXMuc3RvcFJlY29yZCgpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIHRoaXMuc3RhcnRSZWNvcmQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQnRuU2hhcmVSZWNvcmQoKXtcbiAgICAgICAgaWYodGhpcy5yZWNvcmRJc1ZhaWxkKXtcbiAgICAgICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5zaGFyZUdhbWVSZWNvcmRWaWRlbygoKSA9PiB7fSk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5b2V5bGP5pe26Ze05bCP5LqO5LiJ56eSXCIpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uTG9hZCgpOiB2b2lkIHtcbiAgICAgICAgTzFIRC5vbihHQU1FX0VWRU5ULk9OX1RJUFNfR09ULCB0aGlzLm9uR2V0VGlwLmJpbmQodGhpcykpO1xuICAgICAgICBPMUhELm9uKEdBTUVfRVZFTlQuT05fQU5TV0VSX0dPVCwgdGhpcy5vbkdldEFuc3dlci5iaW5kKHRoaXMpKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMudGl0bGVLdWFuZ09wZW4oKTtcblxuICAgICAgICB0aGlzLnRpdGxlS3VhbmcueSA9IChzZXJ2aWNlcygpLm9zc1Nydi5nZXRQbGF0Zm9ybSgpID09IFwiaDVcIiApPyAtMTAwIDogLTE4MFxuICAgIH1cblxuICAgIG9uR2V0VGlwKCkge1xuICAgICAgICBtYWluUm9vdC5Hb3RUaXBzID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBvbkdldEFuc3dlcigpIHtcbiAgICAgICAgbWFpblJvb3QuR290QW5zd2VyID0gdHJ1ZTtcbiAgICB9XG5cbiAgICB0aXRsZUt1YW5nT3BlbigpIHtcbiAgICAgICAgbGV0IHRpdGxlV2lkdGg6IG51bWJlciA9IHRoaXMudGl0bGVLdWFuZy53aWR0aDsvLyB0aGlzLnRpcHNTaG93LnN0cmluZy5sZW5ndGggKiB0aGlzLnRpcHNTaG93LmZvbnRTaXplO1xuICAgICAgICBjYy50d2Vlbih0aGlzLnRpdGxlS3VhbmcpLnRvKDAuNSwgeyB3aWR0aDogdGl0bGVXaWR0aCArIDMwIH0pLnN0YXJ0KCk7XG4gICAgICAgIC8vIGNjLmxvZyh0aXRsZVdpZHRoKTtcbiAgICB9XG5cbiAgICBPblJlc3RhcnRCdG4oKSB7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9hbk5pdScpLnRoZW4oKTtcbiAgICAgICAgaWYgKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCkgLSBnYW1lQ29uZmlnLk1PREVfUE9XRVJbMF0gPCAwKSB7XG4gICAgICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLCB0aGlzLm1fbW9kZSkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgbWFpblJvb3QuVUlNb2RlbC5zaG93VXNlclByb3BHZXQoUkVXQVJEX1RZUEUuUE9XRVIsIGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLCB0aGlzLm1fbW9kZSk7XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlQWxsUGFnZSgpO1xuICAgICAgICBzZXJ2aWNlcygpLnVzZXJTcnYuc2V0UG93ZXIoLWdhbWVDb25maWcuTU9ERV9QT1dFUlt0aGlzLm1fbW9kZV0sIHRydWUsIHRydWUpO1xuICAgIH1cblxuICAgIE9uT3BlblBhdXNlQnRuKCkge1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvYW5OaXUnKS50aGVuKCk7XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuUEFVU0VQQUdFKTtcbiAgICB9XG5cbiAgICBPblRpcHNCdG4oKSB7XG4gICAgICAgIGlmICghUGFnZUJhc2UuaXNQbGF5U291bmQpIHtcbiAgICAgICAgICAgIFBhZ2VCYXNlLmlzUGxheVNvdW5kID0gdHJ1ZTtcbiAgICAgICAgICAgIGlmKG1haW5Sb290LkdvdFRpcHMpe1xuICAgICAgICAgICAgICAgIE8xSEQuZW1pdChHQU1FX0VWRU5ULk9OX0JUTl9USVBTKTtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9hbk5pdScpLnRoZW4oKTtcbiAgICAgICAgICAgICAgICBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRDb2lucygpID4gMCl7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZW1pdChHQU1FX0VWRU5ULk9OX0JUTl9USVBTKTtcbiAgICAgICAgICAgICAgICAgICAgbWFpblJvb3QuR290VGlwcyA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaGludFZpZGVvLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucygtMSx0cnVlKTtcbiAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpPT57XG4gICAgICAgICAgICAgICAgICAgICAgICBPMUhELmVtaXQoR0FNRV9FVkVOVC5PTl9CVE5fVElQUyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmhpbnRWaWRlby5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1haW5Sb290LkdvdFRpcHMgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICB9LCgpPT57XG4gICAgXG4gICAgICAgICAgICAgICAgICAgIH0sbnVsbCxcIueci+W5v+WRiuiOt+W+l+aPkOekulwiKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIC8vIGlmKG1haW5Sb290LkdvdFRpcHMpe1xuICAgICAgICAgICAgLy8gICAgIE8xSEQuZW1pdChHQU1FX0VWRU5ULk9OX0JUTl9USVBTKTtcbiAgICAgICAgICAgIC8vICAgICAvLyBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLlRJUFNQQUdFLHRpcHNQcmFtcyk7XG4gICAgICAgICAgICAvLyAgICAgcmV0dXJuO1xuICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgLy8gY2MuZGlyZWN0b3IucGF1c2UoKTtcbiAgICAgICAgICAgIC8vIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5sb2FkQW5kU2hvd1ZpZGVvQWQoKCk9PntcbiAgICAgICAgICAgIC8vICAgICAvLyBtYWluUm9vdC5nb3RUaXBzID0gdHJ1ZTtcbiAgICAgICAgICAgIC8vICAgICAvLyBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLlRJUFNQQUdFLHRpcHNQcmFtcyk7XG4gICAgICAgICAgICAvLyAgICAgY2MuZGlyZWN0b3IucmVzdW1lKCk7XG4gICAgICAgICAgICAvLyAgICAgTzFIRC5lbWl0KEdBTUVfRVZFTlQuT05fQlROX1RJUFMpO1xuICAgICAgICAgICAgLy8gfSwoKT0+e1xuICAgICAgICAgICAgLy8gICAgIGNjLmRpcmVjdG9yLnJlc3VtZSgpO1xuICAgICAgICAgICAgLy8gfSwoKT0+e1xuICAgICAgICAgICAgLy8gICAgIGNjLmRpcmVjdG9yLnJlc3VtZSgpO1xuICAgICAgICAgICAgLy8gfSxcIueci+inhumikeiOt+WPluaPkOekulwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIE9uVGlwc0dvdCgpIHtcbiAgICAgICAgLy8gdGhpcy5hZEljb24uYWN0aXZlID0gIW1haW5Sb290LkdvdFRpcHM7XG4gICAgfVxuXG4gICAgT25OZXh0TGV2ZWxCdG4oKSB7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9hbk5pdScpLnRoZW4oKTtcbiAgICAgICAgLy8gaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0UG93ZXIoKS1nYW1lQ29uZmlnLk1PREVfUE9XRVJbMF08MCl7XG4gICAgICAgIC8vICAgICBtYWluUm9vdC5VSU1vZGVsLnNob3dVc2VyUHJvcEdldChSRVdBUkRfVFlQRS5QT1dFUixnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSKTtcbiAgICAgICAgLy8gICAgIHJldHVybjtcbiAgICAgICAgLy8gfVxuICAgICAgICBsZXQgY29tcGxldGVGdW4gPSBhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ+mHjee9rjQnKTtcbiAgICAgICAgICAgIG1haW5Sb290LkdvdFRpcHMgPSBmYWxzZTtcbiAgICAgICAgICAgIG1haW5Sb290LkdvdEFuc3dlciA9IGZhbHNlO1xuICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uQWRkTGV2ZWwodGhpcy5tX21vZGUpO1xuICAgICAgICAgICAgdGhpcy5DbG9zZVBhZ2UoKTtcbiAgICAgICAgICAgIGF3YWl0IG1haW5Sb290LkxldmVsU3lzdGVtLkxvYWRMZXZlbChtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUpLmJ1bmRsZU5hbWUsIHRoaXMubV9tb2RlKTtcbiAgICAgICAgICAgIC8vIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW3RoaXMubV9tb2RlXSx0cnVlLHRydWUpO1xuICAgICAgICAgICAgY2MuZGlyZWN0b3IucmVzdW1lKCk7XG4gICAgICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5DbG9zZVBhZ2UoUEFHRS5XSU5QQUdFKTtcbiAgICAgICAgfTtcbiAgICAgICAgY2MuZGlyZWN0b3IucGF1c2UoKTtcbiAgICAgICAgc2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZChjb21wbGV0ZUZ1biwgKCkgPT4geyBjYy5kaXJlY3Rvci5yZXN1bWUoKTsgfSwgKCkgPT4geyBjYy5kaXJlY3Rvci5yZXN1bWUoKTsgfSwgXCLnnIvop4bpopHot7PlhbNcIik7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG59Il19