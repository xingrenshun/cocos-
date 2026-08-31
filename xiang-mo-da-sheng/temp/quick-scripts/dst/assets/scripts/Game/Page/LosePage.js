
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/LosePage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3389ajeeN9IzoDh0+FAKrCC', 'LosePage');
// scripts/Game/Page/LosePage.ts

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
var WinPage = /** @class */ (function (_super) {
    __extends(WinPage, _super);
    function WinPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.winLabel = null;
        _this.showImg = null;
        _this.shareBtn = null;
        _this.adIcon = null;
        _this.powerLb = null;
        _this.tipsContent = '';
        return _this;
    }
    WinPage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var level, labelNode, levelNum, realNum, content, subPower;
            return __generator(this, function (_a) {
                this.tipsContent = prams.tips;
                level = prams.index;
                labelNode = this.node.getChildByName("Content").getChildByName("Label" + level);
                labelNode && (labelNode.active = true);
                // this.winLabel.string = prams.loseText;
                _super.prototype.OnPageOpen.call(this, prams);
                gameEngine_1.services().miniGameSrv.getAppApiInstance().gameRecordStop();
                gameEngine_1.default.on(Enum_1.GAME_EVENT.ON_TIPS_GOT, this.OnTipsGot.bind(this));
                levelNum = MainRoot_1.default.LevelSystem.GetCurrLevel(this.m_mode);
                realNum = MainRoot_1.default.LevelSystem.realNum(levelNum, this.m_mode);
                content = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode, realNum);
                subPower = content["subPower"] || 1;
                this.powerLb.string = "-" + subPower;
                return [2 /*return*/];
            });
        });
    };
    WinPage.prototype.OnRestartBtn = function () {
        return __awaiter(this, void 0, void 0, function () {
            var levelNum, realNum, content, subPower;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
                        levelNum = MainRoot_1.default.LevelSystem.GetCurrLevel(this.m_mode);
                        realNum = MainRoot_1.default.LevelSystem.realNum(levelNum, this.m_mode);
                        content = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode, realNum);
                        subPower = content["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - subPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/inLevel').then();
                        return [4 /*yield*/, MainRoot_1.default.UISystem.CloseAllPage()];
                    case 1:
                        _a.sent();
                        gameEngine_1.services().userSrv.setPower(-subPower, true, true);
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode)];
                    case 2:
                        _a.sent();
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        this.ClosePage();
                        return [2 /*return*/];
                }
            });
        });
    };
    WinPage.prototype.OnTipsGot = function () {
        // this.adIcon.active = !mainRoot.GotTips;
    };
    WinPage.prototype.OnTipsBtn = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        if (MainRoot_1.default.GotTips) {
            gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_BTN_TIPS);
            return;
        }
        cc.director.pause();
        gameEngine_1.services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
            // mainRoot.GotTips = true;
            gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_BTN_TIPS);
            cc.director.resume();
            // mainRoot.UISystem.OpenPage(PAGE.TIPSPAGE,tipsPrams);
        }, function () { cc.director.resume(); }, function () { cc.director.resume(); }, "看视频获取提示");
    };
    WinPage.prototype.OnShareBtn = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
        if (MainRoot_1.default.platName == "novelapp") {
            return;
        }
        // if(services().ossSrv.getPlatform()=="ks"){
        //     this.shareBtn.node.active = false;
        // }
        gameEngine_1.services().miniGameSrv.getAppApiInstance().shareGameRecordVideo(function () {
            // this.shareBtn.node.active = false;
            // this.node.getChildByName("BtnRestart").setPosition(0,0)  //临时用一下 后面改oss资源
        });
    };
    __decorate([
        property({ type: cc.Label, displayName: "过关文字显示" })
    ], WinPage.prototype, "winLabel", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "过关显示图片" })
    ], WinPage.prototype, "showImg", void 0);
    __decorate([
        property({ type: cc.Button, displayName: "分享按钮" })
    ], WinPage.prototype, "shareBtn", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "广告标识" })
    ], WinPage.prototype, "adIcon", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "需要的体力数量" })
    ], WinPage.prototype, "powerLb", void 0);
    WinPage = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/失败结算页')
    ], WinPage);
    return WinPage;
}(PageBase_1.default));
exports.default = WinPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcTG9zZVBhZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsK0RBQTBEO0FBQzFELHVEQUFvRTtBQUNwRSxrRkFBK0U7QUFDL0UsNkNBQXdDO0FBQ3hDLGdDQUFxQztBQUVyQyx3Q0FBbUM7QUFFN0IsSUFBQSxLQUFnRCxFQUFFLENBQUMsVUFBVSxFQUEzRCxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQUEsRUFBRSxJQUFJLFVBQUEsRUFBRSxnQkFBZ0Isc0JBQWtCLENBQUM7QUFLcEU7SUFBcUMsMkJBQVE7SUFBN0M7UUFBQSxxRUE4RkM7UUE1RlcsY0FBUSxHQUFhLElBQUksQ0FBQztRQUUxQixhQUFPLEdBQWMsSUFBSSxDQUFDO1FBRTFCLGNBQVEsR0FBYyxJQUFJLENBQUM7UUFFM0IsWUFBTSxHQUFZLElBQUksQ0FBQztRQUcvQixhQUFPLEdBQVksSUFBSSxDQUFDO1FBRWhCLGlCQUFXLEdBQVcsRUFBRSxDQUFDOztJQWlGckMsQ0FBQztJQS9FUyw0QkFBVSxHQUFoQixVQUFpQixLQUFxQjs7OztnQkFDbEMsSUFBSSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUMsSUFBSSxDQUFDO2dCQUMxQixLQUFLLEdBQVUsS0FBSyxDQUFDLEtBQUssQ0FBQztnQkFDM0IsU0FBUyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxDQUFDLGNBQWMsQ0FBQyxPQUFPLEdBQUMsS0FBSyxDQUFDLENBQUM7Z0JBQ2xGLFNBQVMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLENBQUM7Z0JBQ3ZDLHlDQUF5QztnQkFDekMsaUJBQU0sVUFBVSxZQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUN4QixxQkFBUSxFQUFFLENBQUMsV0FBVyxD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TUFBTSxFQUFFLENBQUM7NkNBQ2hCO0lBRW5DO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsV0FBVyxFQUFFLE1BQU0sRUFBRSxDQUFDOzJDQUNsQjtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLE9BQU8sRUFBQyxTQUFTLEVBQUMsQ0FBQzs0Q0FDcEI7SUFYUCxPQUFPO1FBSDNCLE9BQU87UUFDUCxnQkFBZ0I7UUFDaEIsSUFBSSxDQUFDLFlBQVksQ0FBQztPQUNFLE9BQU8sQ0E4RjNCO0lBQUQsY0FBQztDQTlGRCxBQThGQyxDQTlGb0Msa0JBQVEsR0E4RjVDO2tCQTlGb0IsT0FBTyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYW1lQ29uZmlnIGZyb20gJy4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnJztcbmltcG9ydCBPMUhELCB7IG1hbmFnZXJzLCBzZXJ2aWNlcyB9IGZyb20gJy4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZSc7XG5pbXBvcnQgeyBSRVdBUkRfVFlQRSB9IGZyb20gJy4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZSc7XG5pbXBvcnQgUGFnZUJhc2UgZnJvbSAnLi4vQmFzZS9QYWdlQmFzZSc7XG5pbXBvcnQgeyBHQU1FX0VWRU5UIH0gZnJvbSAnLi4vRW51bSc7XG5pbXBvcnQgeyBJTG9zZVBhZ2VQcmFtcywgSU5vcm1hbExldmVsU3RydWN0IH0gZnJvbSAnLi4vSW50ZXJmYWNlJztcbmltcG9ydCBtYWluUm9vdCBmcm9tICcuLi9NYWluUm9vdCc7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHksIG1lbnUsIGRpc2FsbG93TXVsdGlwbGUgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5AZGlzYWxsb3dNdWx0aXBsZVxuQG1lbnUoJ+a4uOaIj+mhtemdoi/lpLHotKXnu5PnrpfpobUnKVxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgV2luUGFnZSBleHRlbmRzIFBhZ2VCYXNlIHtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5MYWJlbCwgZGlzcGxheU5hbWU6IFwi6L+H5YWz5paH5a2X5pi+56S6XCIgfSlcbiAgICBwcml2YXRlIHdpbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuU3ByaXRlLCBkaXNwbGF5TmFtZTogXCLov4flhbPmmL7npLrlm77niYdcIiB9KVxuICAgIHByaXZhdGUgc2hvd0ltZzogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5CdXR0b24sIGRpc3BsYXlOYW1lOiBcIuWIhuS6q+aMiemSrlwiIH0pXG4gICAgcHJpdmF0ZSBzaGFyZUJ0bjogY2MuQnV0dG9uID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLlub/lkYrmoIfor4ZcIiB9KVxuICAgIHByaXZhdGUgYWRJY29uOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi6ZyA6KaB55qE5L2T5Yqb5pWw6YePXCJ9KVxuICAgIHBvd2VyTGI6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSB0aXBzQ29udGVudDogc3RyaW5nID0gJyc7XG5cbiAgICBhc3luYyBPblBhZ2VPcGVuKHByYW1zOiBJTG9zZVBhZ2VQcmFtcykge1xuICAgICAgICB0aGlzLnRpcHNDb250ZW50ID0gcHJhbXMudGlwcztcbiAgICAgICAgbGV0IGxldmVsOm51bWJlciA9IHByYW1zLmluZGV4O1xuICAgICAgICBsZXQgbGFiZWxOb2RlID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiQ29udGVudFwiKS5nZXRDaGlsZEJ5TmFtZShcIkxhYmVsXCIrbGV2ZWwpO1xuICAgICAgICBsYWJlbE5vZGUgJiYgKGxhYmVsTm9kZS5hY3RpdmUgPSB0cnVlKTtcbiAgICAgICAgLy8gdGhpcy53aW5MYWJlbC5zdHJpbmcgPSBwcmFtcy5sb3NlVGV4dDtcbiAgICAgICAgc3VwZXIuT25QYWdlT3BlbihwcmFtcyk7XG4gICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5nYW1lUmVjb3JkU3RvcCgpO1xuICAgICAgICBPMUhELm9uKEdBTUVfRVZFTlQuT05fVElQU19HT1QsIHRoaXMuT25UaXBzR290LmJpbmQodGhpcykpO1xuXG4gICAgICAgIGxldCBsZXZlbE51bSA9IG1haW5Sb290LkxldmVsU3lzdGVtLkdldEN1cnJMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgIGxldCByZWFsTnVtID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0ucmVhbE51bShsZXZlbE51bSwgdGhpcy5tX21vZGUpO1xuICAgICAgICBjb25zdCBjb250ZW50OiBJTm9ybWFsTGV2ZWxTdHJ1Y3QgPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUsIHJlYWxOdW0pO1xuICAgICAgICBsZXQgc3ViUG93ZXI6bnVtYmVyID0gY29udGVudFtcInN1YlBvd2VyXCJdIHx8IDE7XG4gICAgICAgIHRoaXMucG93ZXJMYi5zdHJpbmcgPSBgLSR7c3ViUG93ZXJ9YDtcblxuICAgICAgICAvLyB0aGlzLk9uVGlwc0dvdCgpO1xuICAgICAgICAvLyB0aGlzLmFkSWNvbi5hY3RpdmUgPSAhbWFpblJvb3QuR290VGlwcztcbiAgICAgICAgLy8gdGhpcy5hZEljb24ucGFyZW50LmFjdGl2ZSA9ZmFsc2VcbiAgICB9XG5cbiAgICBhc3luYyBPblJlc3RhcnRCdG4oKSB7XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvYW5OaXUnKTtcbiAgICAgICAgLy8gaWYgKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCkgLSBnYW1lQ29uZmlnLk1PREVfUE9XRVJbdGhpcy5tX21vZGVdIDwgMCkge1xuICAgICAgICAvLyAgICAgbWFpblJvb3QuVUlNb2RlbC5zaG93VXNlclByb3BHZXQoUkVXQVJEX1RZUEUuUE9XRVIsIGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAvLyAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAvLyB9XG4gICAgICAgIGxldCBsZXZlbE51bSA9IG1haW5Sb290LkxldmVsU3lzdGVtLkdldEN1cnJMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgIGxldCByZWFsTnVtID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0ucmVhbE51bShsZXZlbE51bSwgdGhpcy5tX21vZGUpO1xuICAgICAgICBjb25zdCBjb250ZW50OiBJTm9ybWFsTGV2ZWxTdHJ1Y3QgPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUsIHJlYWxOdW0pO1xuICAgICAgICBsZXQgc3ViUG93ZXI6bnVtYmVyID0gY29udGVudFtcInN1YlBvd2VyXCJdIHx8IDE7XG4gICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCktIHN1YlBvd2VyIDwgMCl7XG4gICAgICAgICAgICBtYWluUm9vdC5VSU1vZGVsLnNob3dVc2VyUHJvcEdldChSRVdBUkRfVFlQRS5QT1dFUixnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvaW5MZXZlbCcpLnRoZW4oKTtcbiAgICAgICAgYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VBbGxQYWdlKCk7XG4gICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtc3ViUG93ZXIsIHRydWUsIHRydWUpO1xuICAgICAgICBhd2FpdCBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLCB0aGlzLm1fbW9kZSk7XG4gICAgICAgIG1haW5Sb290LkdvdFRpcHMgPSBmYWxzZVxuICAgICAgICBtYWluUm9vdC5Hb3RBbnN3ZXIgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5DbG9zZVBhZ2UoKTtcbiAgICB9XG5cbiAgICBPblRpcHNHb3QoKSB7XG4gICAgICAgIC8vIHRoaXMuYWRJY29uLmFjdGl2ZSA9ICFtYWluUm9vdC5Hb3RUaXBzO1xuICAgIH1cblxuICAgIE9uVGlwc0J0bigpIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuXG4gICAgICAgIGlmIChtYWluUm9vdC5Hb3RUaXBzKSB7XG4gICAgICAgICAgICBPMUhELmVtaXQoR0FNRV9FVkVOVC5PTl9CVE5fVElQUyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY2MuZGlyZWN0b3IucGF1c2UoKVxuICAgICAgICBzZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpID0+IHtcbiAgICAgICAgICAgIC8vIG1haW5Sb290LkdvdFRpcHMgPSB0cnVlO1xuICAgICAgICAgICAgTzFIRC5lbWl0KEdBTUVfRVZFTlQuT05fQlROX1RJUFMpO1xuICAgICAgICAgICAgY2MuZGlyZWN0b3IucmVzdW1lKClcbiAgICAgICAgICAgIC8vIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuVElQU1BBR0UsdGlwc1ByYW1zKTtcbiAgICAgICAgfSwgKCkgPT4geyBjYy5kaXJlY3Rvci5yZXN1bWUoKX0sICgpID0+IHtjYy5kaXJlY3Rvci5yZXN1bWUoKSB9LCBcIueci+inhumikeiOt+WPluaPkOekulwiKTtcbiAgICB9XG5cbiAgICBPblNoYXJlQnRuKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIGlmIChtYWluUm9vdC5wbGF0TmFtZSA9PSBcIm5vdmVsYXBwXCIpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmKHNlcnZpY2VzKCkub3NzU3J2LmdldFBsYXRmb3JtKCk9PVwia3NcIil7XG4gICAgICAgIC8vICAgICB0aGlzLnNoYXJlQnRuLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIC8vIH1cbiAgICAgICAgc2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLnNoYXJlR2FtZVJlY29yZFZpZGVvKCgpID0+IHtcbiAgICAgICAgICAgIC8vIHRoaXMuc2hhcmVCdG4ubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIC8vIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkJ0blJlc3RhcnRcIikuc2V0UG9zaXRpb24oMCwwKSAgLy/kuLTml7bnlKjkuIDkuIsg5ZCO6Z2i5pS5b3Nz6LWE5rqQXG4gICAgICAgIH0pO1xuXG4gICAgfVxufSJdfQ==