"use strict";
cc._RF.push(module, '4ee9a/bCqdNH75umU6LBIUb', 'peopleArcheryStartPage');
// scripts/Game/Page/peopleArcheryStartPage.ts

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
var level_1 = require("../../engines/components/level");
var gameConfig_1 = require("../../engines/configs/gameConfig");
var gameEngine_1 = require("../../engines/gameEngine");
var CsvFileKind_1 = require("../../engines/libs/CsvFileKind");
var data_control_1 = require("../../engines/libs/data_control");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var PageBase_1 = require("../Base/PageBase");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcheryStartPage = /** @class */ (function (_super) {
    __extends(peopleArcheryStartPage, _super);
    function peopleArcheryStartPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.roleNode = null;
        _this.selectLevelNode = null;
        _this.rankNode = null;
        _this.lbPower = null;
        _this.lbMoney = null;
        _this.levelData = {
            mode: 0,
            subPower: 2,
            //@ts-ignore
            levelImg: "jjj_xuanguan_5",
            bundleName: "normalMode",
            name: "level_abb_00002",
            level: 5,
            levelType: 0,
            gameAloneBundle: "level_abb_00002",
            tips: "下",
            title: "第x关",
            winText: "救命，AI绘画把我画成狗了！",
            loseText: "救命，AI绘画把我画成狗了！",
            levelTitle: "普通关卡",
            infinityFlag: true,
            levelNum: 1,
        };
        return _this;
    }
    peopleArcheryStartPage.prototype.start = function () {
        this.refrenshRole();
        gameEngine_1.default.on("peopleArcheryStartPage.refrenshRole", this.refrenshRole, this);
        this.refrenshPower();
        // let max:number = 
        // this.selectLevelNode.getComponent(slider).load(O1HD.getManagers().peopleArcheryManager.getData().curInfinityLevel - 2, O1HD.getManagers().peopleArcheryManager.getData().curInfinityLevel, 0, Object.keys(O1HD.getManagers().csvDataManager.getCsvDataItem(CsvFileKind.CsvFile.peopleArcheryInfinityEnemyHp, "1")).length - 1);
        this.selectLevelNode.getComponent(level_1.default).load(gameEngine_1.default.getManagers().peopleArcheryManager.getData().curInfinityLevel);
    };
    peopleArcheryStartPage.prototype.onBtnSelectRole = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_SELECT_ROLE_PAGE);
    };
    peopleArcheryStartPage.prototype.onBtnRank = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().showRank();
    };
    peopleArcheryStartPage.prototype.refrenshPower = function () {
        var needPower = this.levelData["subPower"] || 1;
        this.lbPower.string = "-" + needPower;
    };
    peopleArcheryStartPage.prototype.refrenshRole = function () {
        var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole, gameEngine_1.default.getManagers().peopleArcheryManager.getData().curUseRoleId);
        var rPath = data["role_path"];
        var sp = this.roleNode.getComponent(cc.Sprite);
        MainRoot_1.default.frameBundle.load("Img/Page/selectRole/" + rPath, cc.SpriteFrame, function (err, spf) {
            if (err) {
                console.log("加载角色图片失败", err);
                return;
            }
            sp.spriteFrame = spf;
        });
    };
    peopleArcheryStartPage.prototype.onBtnStart = function () {
        return __awaiter(this, void 0, void 0, function () {
            var needPower, levelIndex;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        needPower = this.levelData["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - needPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        levelIndex = this.selectLevelNode.getComponent(level_1.default).level - 1;
                        this.levelData.levelNum = levelIndex;
                        gameEngine_1.default.getManagers().peopleArcheryManager.setData({ curInfinityLevel: levelIndex }, false);
                        if (this.levelData.levelNum > gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel) {
                            gameEngine_1.default.getModules().uiControlModule.showMessageBox("未解锁");
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode, 1).bundleName, gameMode_json_1.GAME_MODE.NORMAL, this.levelData.levelNum, true, this.levelData["infinityFlag"] ? this.levelData : null)];
                    case 1:
                        _a.sent();
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.PEOPLE_ARCHERY_START_PAGE);
                        gameEngine_1.services().userSrv.setPower(-needPower, true, true);
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.LEVELMENU);
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.MODEMENU);
                        return [2 /*return*/];
                }
            });
        });
    };
    peopleArcheryStartPage.prototype.update = function (dt) {
        this.lbMoney.string = data_control_1.default.getNumberFormat(gameEngine_1.default.getManagers().peopleArcheryManager.getData().money);
    };
    __decorate([
        property({ type: cc.Node, tooltip: "角色节点" })
    ], peopleArcheryStartPage.prototype, "roleNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "选关节点" })
    ], peopleArcheryStartPage.prototype, "selectLevelNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "排行榜按钮" })
    ], peopleArcheryStartPage.prototype, "rankNode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "体力文本" })
    ], peopleArcheryStartPage.prototype, "lbPower", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "金币文本" })
    ], peopleArcheryStartPage.prototype, "lbMoney", void 0);
    peopleArcheryStartPage = __decorate([
        ccclass
    ], peopleArcheryStartPage);
    return peopleArcheryStartPage;
}(PageBase_1.default));
exports.default = peopleArcheryStartPage;

cc._RF.pop();