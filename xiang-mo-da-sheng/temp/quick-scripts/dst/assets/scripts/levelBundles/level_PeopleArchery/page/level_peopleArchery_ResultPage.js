
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_ResultPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '19d5beQmclNiqEAxigiYAKv', 'level_peopleArchery_ResultPage');
// scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_ResultPage.ts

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
var PageBase_1 = require("../../../Game/Base/PageBase");
var Enum_1 = require("../../../Game/Enum");
var MainRoot_1 = require("../../../Game/MainRoot");
var gameConfig_1 = require("../../../engines/configs/gameConfig");
var gameEngine_1 = require("../../../engines/gameEngine");
var userInterface_1 = require("../../../engines/services/userContent/userInterface");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArchery_ResultPage = /** @class */ (function (_super) {
    __extends(level_peopleArchery_ResultPage, _super);
    function level_peopleArchery_ResultPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbKillCount = null;
        _this.lbDammage = null;
        _this.lbTime = null;
        _this.loseLayout = null;
        _this.winLayout = null;
        _this.evaluateSps = [];
        _this.lightSps = [];
        _this.resetBtn = null;
        _this.level = null;
        _this.winFlag = false;
        return _this;
    }
    level_peopleArchery_ResultPage.prototype.bindData = function (level, winFlag) {
        this.level = level;
        this.winFlag = winFlag;
        this.refrenshPage();
        // this.resetBtn.active = false;
        // if(O1HD.getManagers().peopleArcheryManager.getData().infinityLevel >= Object.keys((O1HD.getManagers().csvDataManager.getCsvData(CsvFileKind.CsvFile.peopleArcheryInfinityEnemyHp)["title"])).length - 1){
        //     this.resetBtn.active = true;
        // }else if(!this.winFlag && this.level.getLevelInfo().infinityFlag){
        //     this.resetBtn.active = true;
        // }
        this.node.zIndex = cc.macro.MAX_ZINDEX;
    };
    level_peopleArchery_ResultPage.prototype.refrenshPage = function () {
        this.lbKillCount.string = this.level.killCount.toString();
        this.lbDammage.string = Math.floor(this.level.damage).toString();
        this.lbTime.string = Math.floor(this.level.gameTime / 60) + "分" + Math.floor(this.level.gameTime % 60) + "秒";
        var wave = this.level.realWave + 1;
        var index = 0;
        if (wave <= 3) {
            index = 0;
        }
        else if (wave <= 10) {
            index = 1;
        }
        else if (wave <= 15) {
            index = 2;
        }
        else if (wave <= 20) {
            index = 3;
        }
        else if (wave <= 30) {
            index = 4;
        }
        else if (wave <= 40) {
            index = 5;
        }
        else {
            index = 6;
        }
        // this.evaluateSp.spriteFrame = this.evaluateSps[index];
        this.winLayout.active = this.winFlag;
        this.loseLayout.active = !this.winFlag;
        // this.evaluateSp.node.scale = 1.5;
        // cc.tween(this.evaluateSp.node).to(0.2,{scale:1},{easing:cc.easing.backOut}).start();
        // this.lightSp.spriteFrame = this.winFlag ? this.lightSps[0] : this.lightSps[1];
        this.lightAni();
        // if(this.winFlag){
        // let moneyNum:number = Number(this.level.peopleArcheryData["complete_money"]);
        // let addition:number = moneyNum * this.level.role.goldAddition;
        // O1HD.getManagers().peopleArcheryManager.setData({money:moneyNum + addition},true);
        // }
    };
    level_peopleArchery_ResultPage.prototype.lightAni = function () {
    };
    level_peopleArchery_ResultPage.prototype.onBtnBackMain = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
                        return [4 /*yield*/, gameEngine_1.default.getManagers().gameMgr.returnMainScene()];
                    case 1:
                        _a.sent();
                        MainRoot_1.default.UISystem.CloseAllPage();
                        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_START_PAGE);
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery_ResultPage.prototype.onBtnAlive = function () {
        var _this = this;
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
            gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
            this.level.peopleAlive();
            this.closeThis();
        }
        else {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                _this.level.peopleAlive();
                _this.closeThis();
            }, function () {
            }, null, "看广告复活");
        }
    };
    level_peopleArchery_ResultPage.prototype.onBtnAgain = function () {
        return __awaiter(this, void 0, void 0, function () {
            var needPower;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        needPower = this.level.getLevelInfo()["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - needPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        gameEngine_1.services().userSrv.setPower(-needPower, true, true);
                        // mainRoot.LevelSystem.AddLevel(this.m_mode, -1);
                        return [4 /*yield*/, MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.PEOPLE_ARCHERY_INGAME_PAGE)];
                    case 1:
                        // mainRoot.LevelSystem.AddLevel(this.m_mode, -1);
                        _a.sent();
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode, null, true, this.level.getLevelInfo().infinityFlag ? this.level.getLevelInfo() : null)];
                    case 2:
                        _a.sent();
                        this.closeThis();
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery_ResultPage.prototype.onBtnResetInfinity = function () {
        return __awaiter(this, void 0, void 0, function () {
            var page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVEL_PEOPLE_ARCHERY_RESETINFINITYPAGE)];
                    case 1:
                        page = _a.sent();
                        page.bindPage(this);
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery_ResultPage.prototype.onResetInfinity = function () {
        return __awaiter(this, void 0, void 0, function () {
            var needPower;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
                        needPower = this.level.getLevelInfo()["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - needPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        gameEngine_1.services().userSrv.setPower(-needPower, true, true);
                        gameEngine_1.default.getManagers().peopleArcheryManager.setData({ curInfinityLevel: 0 }, false);
                        return [4 /*yield*/, MainRoot_1.default.UISystem.CloseAllPage()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode, null, true, this.level.getLevelInfo().infinityFlag ? this.level.getLevelInfo() : null)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery_ResultPage.prototype.onBtnNext = function () {
        return __awaiter(this, void 0, void 0, function () {
            var needPower;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
                        needPower = this.level.getLevelInfo()["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - needPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        gameEngine_1.services().userSrv.setPower(-needPower, true, true);
                        return [4 /*yield*/, MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.PEOPLE_ARCHERY_INGAME_PAGE)];
                    case 1:
                        _a.sent();
                        if (this.level.getLevelInfo()["infinityFlag"]) {
                        }
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode, null, true, this.level.getLevelInfo().infinityFlag ? this.level.getLevelInfo() : null)];
                    case 2:
                        _a.sent();
                        this.closeThis();
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery_ResultPage.prototype.closeThis = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                _super.prototype.ClosePage.call(this);
                return [2 /*return*/];
            });
        });
    };
    __decorate([
        property({ type: cc.Label, tooltip: "击杀怪物数量文本" })
    ], level_peopleArchery_ResultPage.prototype, "lbKillCount", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "造成伤害文本" })
    ], level_peopleArchery_ResultPage.prototype, "lbDammage", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "时间文本" })
    ], level_peopleArchery_ResultPage.prototype, "lbTime", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "失败界面" })
    ], level_peopleArchery_ResultPage.prototype, "loseLayout", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "胜利界面" })
    ], level_peopleArchery_ResultPage.prototype, "winLayout", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "评级图片" })
    ], level_peopleArchery_ResultPage.prototype, "evaluateSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "光效图片" })
    ], level_peopleArchery_ResultPage.prototype, "lightSps", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "重置按钮" })
    ], level_peopleArchery_ResultPage.prototype, "resetBtn", void 0);
    level_peopleArchery_ResultPage = __decorate([
        ccclass
    ], level_peopleArchery_ResultPage);
    return level_peopleArchery_ResultPage;
}(PageBase_1.default));
exports.default = level_peopleArchery_ResultPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxwYWdlXFxsZXZlbF9wZW9wbGVBcmNoZXJ5X1Jlc3VsdFBhZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsd0RBQW1EO0FBQ25ELDJDQUEwQztBQUMxQyxtREFBOEM7QUFDOUMsa0VBQTZEO0FBQzdELDBEQUE2RDtBQUc3RCxxRkFBa0Y7QUFJNUUsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBNEQsa0RBQVE7SUFBcEU7UUFBQSxxRUE4SkM7UUEzSkcsaUJBQVcsR0FBWSxJQUFJLENBQUM7UUFHNUIsZUFBUyxHQUFZLElBQUksQ0FBQztRQUcxQixZQUFNLEdBQVksSUFBSSxDQUFDO1FBR3ZCLGdCQUFVLEdBQVcsSUFBSSxDQUFDO1FBRzFCLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFHekIsaUJBQVcsR0FBb0IsRUFBRSxDQUFDO1FBR2xDLGNBQVEsR0FBb0IsRUFBRSxDQUFDO1FBRy9CLGNBQVEsR0FBVyxJQUFJLENBQUM7UUFFeEIsV0FBSyxHQUF1QixJQUFJLENBQUM7UUFFakMsYUFBTyxHQUFXLEtBQUssQ0FBQzs7SUFrSTVCLENBQUM7SUFoSUcsaURBQVEsR0FBUixVQUFTLEtBQXlCLEVBQUMsT0FBZTtRQUM5QyxJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUNuQixJQUFJLENBQUMsT0FBTyxHQUFHLE9BQU8sQ0FBQztRQUN2QixJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDcEIsZ0NBQWdDO1FBQ2hDLDRNQUE0TTtRQUM1TSxtQ0FBbUM7UUFDbkMscUVBQXFFO1FBQ3JFLG1DQUFtQztRQUNuQyxJQUFJO1FBQ0osSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxVQUFVLENBQUM7SUFDM0MsQ0FBQztJQUVELHFEQUFZLEdBQVo7UUFDSSxJQUFJLENBQUMsV0FBVyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLFNBQVMsQ0FBQyxRQUFRLEVBQUUsQ0FBQztRQUMxRCxJQUFJLENBQUMsU0FBUyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsUUFBUSxFQUFFLENBQUM7UUFDakUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsR0FBRyxHQUFHLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsR0FBRyxHQUFHLENBQUM7UUFDN0csSUFBSSxJQUFJLEdBQVUsSUFBSSxDQUFDLEtBQUssQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQzFDLElBQUksS0FBSyxHQUFVLENBQUMsQ0FBQztRQUNyQixJQUFHLElBQUksSUFBSSxDQUFDLEVBQUM7WUFDVCxLQUFLLEdBQUcsQ0FBQyxDQUFDO1NBQ2I7YUFBSyxJQUFHLElBQUksSUFBSSxFQUFFLEVBQUM7WUFDaEIsS0FBSyxHQUFHLENBQUMsQ0FBQztTQUNiO2FBQUssSUFBRyxJQUFJLElBQUksRUFBRSxFQUFDO1lBQ2hCLEtBQUssR0FBRyxDQUFDLENBQUM7U0FDYjthQUFLLElBQUcsSUFBSSxJQUFJLEVBQUUsRUFBQztZQUNoQixLQUFLLEdBQUcsQ0FBQyxDQUFDO1NBQ2I7YUFBSyxJQUFHLElBQUksSUFBSSxFQUFFLEVBQUM7WUFDaEIsS0FBSyxHQUFHLENBQUMsQ0FBQztTQUNiO2FBQUssSUFBRyxJQUFJLElBQUksRUFBRSxFQUFDO1lBQ2hCLEtBQUssR0FBRyxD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RUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQztxRUFDZjtJQUd6QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQzt1RUFDYjtJQUdsQztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQztvRUFDaEI7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7b0VBQ2hCO0lBeEJQLDhCQUE4QjtRQURsRCxPQUFPO09BQ2EsOEJBQThCLENBOEpsRDtJQUFELHFDQUFDO0NBOUpELEFBOEpDLENBOUoyRCxrQkFBUSxHQThKbkU7a0JBOUpvQiw4QkFBOEIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUGFnZUJhc2UgZnJvbSBcIi4uLy4uLy4uL0dhbWUvQmFzZS9QYWdlQmFzZVwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi8uLi8uLi9HYW1lL0VudW1cIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQgTzFIRCwgeyBzZXJ2aWNlcyB9IGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IENzdkRhdGFNYW5hZ2UgZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvQ3N2RGF0YU1hbmFnZVwiO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tIFwiLi4vLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeSBmcm9tIFwiLi4vbGV2ZWxfcGVvcGxlQXJjaGVyeVwiO1xuaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnlfcmVzZXRJbmZpbml0eVBhZ2UgZnJvbSBcIi4vbGV2ZWxfcGVvcGxlQXJjaGVyeV9yZXNldEluZmluaXR5UGFnZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsX3Blb3BsZUFyY2hlcnlfUmVzdWx0UGFnZSBleHRlbmRzIFBhZ2VCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi5Ye75p2A5oCq54mp5pWw6YeP5paH5pysXCJ9KVxuICAgIGxiS2lsbENvdW50OmNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi6YCg5oiQ5Lyk5a6z5paH5pysXCJ9KVxuICAgIGxiRGFtbWFnZTpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsdG9vbHRpcDpcIuaXtumXtOaWh+acrFwifSlcbiAgICBsYlRpbWU6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuWksei0peeVjOmdolwifSlcbiAgICBsb3NlTGF5b3V0OmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuiDnOWIqeeVjOmdolwifSlcbiAgICB3aW5MYXlvdXQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIuivhOe6p+WbvueJh1wifSlcbiAgICBldmFsdWF0ZVNwczpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIuWFieaViOWbvueJh1wifSlcbiAgICBsaWdodFNwczpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi6YeN572u5oyJ6ZKuXCJ9KVxuICAgIHJlc2V0QnRuOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgbGV2ZWw6bGV2ZWxfcGVvcGxlQXJjaGVyeSA9IG51bGw7XG5cbiAgICB3aW5GbGFnOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIGJpbmREYXRhKGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnksd2luRmxhZzpib29sZWFuKXtcbiAgICAgICAgdGhpcy5sZXZlbCA9IGxldmVsO1xuICAgICAgICB0aGlzLndpbkZsYWcgPSB3aW5GbGFnO1xuICAgICAgICB0aGlzLnJlZnJlbnNoUGFnZSgpO1xuICAgICAgICAvLyB0aGlzLnJlc2V0QnRuLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAvLyBpZihPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmluZmluaXR5TGV2ZWwgPj0gT2JqZWN0LmtleXMoKE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeUluZmluaXR5RW5lbXlIcClbXCJ0aXRsZVwiXSkpLmxlbmd0aCAtIDEpe1xuICAgICAgICAvLyAgICAgdGhpcy5yZXNldEJ0bi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAvLyB9ZWxzZSBpZighdGhpcy53aW5GbGFnICYmIHRoaXMubGV2ZWwuZ2V0TGV2ZWxJbmZvKCkuaW5maW5pdHlGbGFnKXtcbiAgICAgICAgLy8gICAgIHRoaXMucmVzZXRCdG4uYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgLy8gfVxuICAgICAgICB0aGlzLm5vZGUuekluZGV4ID0gY2MubWFjcm8uTUFYX1pJTkRFWDtcbiAgICB9XG5cbiAgICByZWZyZW5zaFBhZ2UoKXtcbiAgICAgICAgdGhpcy5sYktpbGxDb3VudC5zdHJpbmcgPSB0aGlzLmxldmVsLmtpbGxDb3VudC50b1N0cmluZygpO1xuICAgICAgICB0aGlzLmxiRGFtbWFnZS5zdHJpbmcgPSBNYXRoLmZsb29yKHRoaXMubGV2ZWwuZGFtYWdlKS50b1N0cmluZygpO1xuICAgICAgICB0aGlzLmxiVGltZS5zdHJpbmcgPSBNYXRoLmZsb29yKHRoaXMubGV2ZWwuZ2FtZVRpbWUgLyA2MCkgKyBcIuWIhlwiICsgTWF0aC5mbG9vcih0aGlzLmxldmVsLmdhbWVUaW1lICUgNjApICsgXCLnp5JcIjtcbiAgICAgICAgbGV0IHdhdmU6bnVtYmVyID0gdGhpcy5sZXZlbC5yZWFsV2F2ZSArIDE7XG4gICAgICAgIGxldCBpbmRleDpudW1iZXIgPSAwO1xuICAgICAgICBpZih3YXZlIDw9IDMpe1xuICAgICAgICAgICAgaW5kZXggPSAwO1xuICAgICAgICB9ZWxzZSBpZih3YXZlIDw9IDEwKXtcbiAgICAgICAgICAgIGluZGV4ID0gMTtcbiAgICAgICAgfWVsc2UgaWYod2F2ZSA8PSAxNSl7XG4gICAgICAgICAgICBpbmRleCA9IDI7XG4gICAgICAgIH1lbHNlIGlmKHdhdmUgPD0gMjApe1xuICAgICAgICAgICAgaW5kZXggPSAzO1xuICAgICAgICB9ZWxzZSBpZih3YXZlIDw9IDMwKXtcbiAgICAgICAgICAgIGluZGV4ID0gNDtcbiAgICAgICAgfWVsc2UgaWYod2F2ZSA8PSA0MCl7XG4gICAgICAgICAgICBpbmRleCA9IDU7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgaW5kZXggPSA2O1xuICAgICAgICB9XG4gICAgICAgIC8vIHRoaXMuZXZhbHVhdGVTcC5zcHJpdGVGcmFtZSA9IHRoaXMuZXZhbHVhdGVTcHNbaW5kZXhdO1xuICAgICAgICB0aGlzLndpbkxheW91dC5hY3RpdmUgPSB0aGlzLndpbkZsYWc7XG4gICAgICAgIHRoaXMubG9zZUxheW91dC5hY3RpdmUgPSAhdGhpcy53aW5GbGFnO1xuICAgICAgICAvLyB0aGlzLmV2YWx1YXRlU3Aubm9kZS5zY2FsZSA9IDEuNTtcbiAgICAgICAgLy8gY2MudHdlZW4odGhpcy5ldmFsdWF0ZVNwLm5vZGUpLnRvKDAuMix7c2NhbGU6MX0se2Vhc2luZzpjYy5lYXNpbmcuYmFja091dH0pLnN0YXJ0KCk7XG4gICAgICAgIC8vIHRoaXMubGlnaHRTcC5zcHJpdGVGcmFtZSA9IHRoaXMud2luRmxhZyA/IHRoaXMubGlnaHRTcHNbMF0gOiB0aGlzLmxpZ2h0U3BzWzFdO1xuICAgICAgICB0aGlzLmxpZ2h0QW5pKCk7XG4gICAgICAgIC8vIGlmKHRoaXMud2luRmxhZyl7XG4gICAgICAgICAgICAvLyBsZXQgbW9uZXlOdW06bnVtYmVyID0gTnVtYmVyKHRoaXMubGV2ZWwucGVvcGxlQXJjaGVyeURhdGFbXCJjb21wbGV0ZV9tb25leVwiXSk7XG4gICAgICAgICAgICAvLyBsZXQgYWRkaXRpb246bnVtYmVyID0gbW9uZXlOdW0gKiB0aGlzLmxldmVsLnJvbGUuZ29sZEFkZGl0aW9uO1xuICAgICAgICAgICAgLy8gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnNldERhdGEoe21vbmV5Om1vbmV5TnVtICsgYWRkaXRpb259LHRydWUpO1xuICAgICAgICAvLyB9XG4gICAgfVxuXG4gICAgbGlnaHRBbmkoKXtcbiAgICAgICAgXG4gICAgfVxuXG4gICAgYXN5bmMgb25CdG5CYWNrTWFpbigpe1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBhd2FpdCBPMUhELmdldE1hbmFnZXJzKCkuZ2FtZU1nci5yZXR1cm5NYWluU2NlbmUoKTtcbiAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VBbGxQYWdlKCk7XG4gICAgICAgIFxuICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLlBFT1BMRV9BUkNIRVJZX1NUQVJUX1BBR0UpO1xuICAgIH1cblxuICAgIG9uQnRuQWxpdmUoKXtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcIm1haW5Tb3VuZC9hbk5pdVwiKTtcbiAgICAgICAgaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0Q29pbnMoKSA+IDApe1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0Q29pbnMoLTEsdHJ1ZSk7XG4gICAgICAgICAgICB0aGlzLmxldmVsLnBlb3BsZUFsaXZlKCk7XG4gICAgICAgICAgICB0aGlzLmNsb3NlVGhpcygpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZCgoKT0+e1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwucGVvcGxlQWxpdmUoKTtcbiAgICAgICAgICAgICAgICB0aGlzLmNsb3NlVGhpcygpO1xuICAgICAgICAgICAgfSwoKT0+e1xuXG4gICAgICAgICAgICB9LG51bGwsXCLnnIvlub/lkYrlpI3mtLtcIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhc3luYyBvbkJ0bkFnYWluKCl7XG4gICAgICAgIGxldCBuZWVkUG93ZXI6bnVtYmVyID0gdGhpcy5sZXZlbC5nZXRMZXZlbEluZm8oKVtcInN1YlBvd2VyXCJdIHx8IDE7XG4gICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCkgLSBuZWVkUG93ZXIgPCAwKXtcbiAgICAgICAgICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtbmVlZFBvd2VyLHRydWUsdHJ1ZSk7XG4gICAgICAgIC8vIG1haW5Sb290LkxldmVsU3lzdGVtLkFkZExldmVsKHRoaXMubV9tb2RlLCAtMSk7XG4gICAgICAgIGF3YWl0IG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLlBFT1BMRV9BUkNIRVJZX0lOR0FNRV9QQUdFKTtcbiAgICAgICAgYXdhaXQgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uTG9hZExldmVsKG1haW5Sb290LkxldmVsU3lzdGVtLkdldFNpZ25sZUxldmVsSW5mbyh0aGlzLm1fbW9kZSkuYnVuZGxlTmFtZSwgdGhpcy5tX21vZGUsbnVsbCx0cnVlLHRoaXMubGV2ZWwuZ2V0TGV2ZWxJbmZvKCkuaW5maW5pdHlGbGFnPyB0aGlzLmxldmVsLmdldExldmVsSW5mbygpIDogbnVsbCk7XG4gICAgICAgIHRoaXMuY2xvc2VUaGlzKCk7XG4gICAgfVxuXG4gICAgYXN5bmMgb25CdG5SZXNldEluZmluaXR5KCl7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7ICBcbiAgICAgICAgbGV0IHBhZ2UgPSBhd2FpdCBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkxFVkVMX1BFT1BMRV9BUkNIRVJZX1JFU0VUSU5GSU5JVFlQQUdFKTtcbiAgICAgICAgKHBhZ2UgYXMgbGV2ZWxfcGVvcGxlQXJjaGVyeV9yZXNldEluZmluaXR5UGFnZSkuYmluZFBhZ2UodGhpcyk7XG4gICAgfVxuXG4gICAgYXN5bmMgb25SZXNldEluZmluaXR5KCl7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7ICAgICAgICBcbiAgICAgICAgbGV0IG5lZWRQb3dlcjpudW1iZXIgPSB0aGlzLmxldmVsLmdldExldmVsSW5mbygpW1wic3ViUG93ZXJcIl0gfHwgMTtcbiAgICAgICAgaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0UG93ZXIoKSAtIG5lZWRQb3dlciA8IDApe1xuICAgICAgICAgICAgbWFpblJvb3QuVUlNb2RlbC5zaG93VXNlclByb3BHZXQoUkVXQVJEX1RZUEUuUE9XRVIsZ2FtZUNvbmZpZy5BRERfT05DRV9QT1dFUik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgc2VydmljZXMoKS51c2VyU3J2LnNldFBvd2VyKC1uZWVkUG93ZXIsdHJ1ZSx0cnVlKTtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnNldERhdGEoe2N1ckluZmluaXR5TGV2ZWw6MH0sZmFsc2UpO1xuICAgICAgICBhd2FpdCBtYWluUm9vdC5VSVN5c3RlbS5DbG9zZUFsbFBhZ2UoKTtcbiAgICAgICAgYXdhaXQgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uTG9hZExldmVsKG1haW5Sb290LkxldmVsU3lzdGVtLkdldFNpZ25sZUxldmVsSW5mbyh0aGlzLm1fbW9kZSkuYnVuZGxlTmFtZSwgdGhpcy5tX21vZGUsbnVsbCx0cnVlLHRoaXMubGV2ZWwuZ2V0TGV2ZWxJbmZvKCkuaW5maW5pdHlGbGFnPyB0aGlzLmxldmVsLmdldExldmVsSW5mbygpIDogbnVsbCk7XG4gICAgfVxuXG4gICAgYXN5bmMgb25CdG5OZXh0KCl7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7XG4gICAgICAgIGxldCBuZWVkUG93ZXI6bnVtYmVyID0gdGhpcy5sZXZlbC5nZXRMZXZlbEluZm8oKVtcInN1YlBvd2VyXCJdIHx8IDE7XG4gICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCkgLSBuZWVkUG93ZXIgPCAwKXtcbiAgICAgICAgICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtbmVlZFBvd2VyLHRydWUsdHJ1ZSk7XG4gICAgICAgIGF3YWl0IG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLlBFT1BMRV9BUkNIRVJZX0lOR0FNRV9QQUdFKTtcbiAgICAgICAgaWYodGhpcy5sZXZlbC5nZXRMZXZlbEluZm8oKVtcImluZmluaXR5RmxhZ1wiXSl7XG5cbiAgICAgICAgfVxuICAgICAgICBhd2FpdCBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLCB0aGlzLm1fbW9kZSxudWxsLHRydWUsdGhpcy5sZXZlbC5nZXRMZXZlbEluZm8oKS5pbmZpbml0eUZsYWcgPyB0aGlzLmxldmVsLmdldExldmVsSW5mbygpIDogbnVsbCk7XG4gICAgICAgIHRoaXMuY2xvc2VUaGlzKCk7XG4gICAgfVxuXG4gICAgYXN5bmMgY2xvc2VUaGlzKCl7XG4gICAgICAgIHN1cGVyLkNsb3NlUGFnZSgpO1xuICAgIH1cbiAgICBcbn1cbiJdfQ==