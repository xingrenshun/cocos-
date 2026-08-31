
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/peopleArcheryStartPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxccGVvcGxlQXJjaGVyeVN0YXJ0UGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx3REFBbUQ7QUFFbkQsK0RBQTBEO0FBQzFELHVEQUEwRDtBQUMxRCw4REFBNkQ7QUFDN0QsZ0VBQTJEO0FBQzNELGtGQUE2RTtBQUM3RSxrRkFBK0U7QUFDL0UsNkNBQXdDO0FBQ3hDLGdDQUErQjtBQUUvQix3Q0FBbUM7QUFFN0IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBb0QsMENBQVE7SUFBNUQ7UUFBQSxxRUFtR0M7UUFoR0csY0FBUSxHQUFZLElBQUksQ0FBQztRQUd6QixxQkFBZSxHQUFZLElBQUksQ0FBQztRQUdoQyxjQUFRLEdBQVksSUFBSSxDQUFDO1FBR3pCLGFBQU8sR0FBYSxJQUFJLENBQUM7UUFHekIsYUFBTyxHQUFhLElBQUksQ0FBQztRQUV6QixlQUFTLEdBQXVCO1lBQzVCLElBQUksRUFBRSxDQUFDO1lBQ1AsUUFBUSxFQUFFLENBQUM7WUFDWCxZQUFZO1lBQ1osUUFBUSxFQUFFLGdCQUFnQjtZQUMxQixVQUFVLEVBQUUsWUFBWTtZQUN4QixJQUFJLEVBQUUsaUJBQWlCO1lBQ3ZCLEtBQUssRUFBRSxDQUFDO1lBQ1IsU0FBUyxFQUFFLENBQUM7WUFDWixlQUFlLEVBQUUsaUJBQWlCO1lBQ2xDLElBQUksRUFBRSxHQUFHO1lBQ1QsS0FBSyxFQUFFLEtBQUs7WUFDWixPQUFPLEVBQUUsZ0JBQWdCO1lBQ3pCLFFBQVEsRUFBRSxnQkFBZ0I7WUFDMUIsVUFBVSxFQUFFLE1BQU07WUFDbEIsWUFBWSxFQUFFLElBQUk7WUFDbEIsUUFBUSxFQUFFLENBQUM7U0FDZCxDQUFBOztJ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QUVTLHVDQUFNLEdBQWhCLFVBQWlCLEVBQVU7UUFDdkIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNLEdBQUcsc0JBQVksQ0FBQyxlQUFlLENBQUMsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUNoSCxDQUFDO0lBOUZEO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxDQUFDOzREQUNwQjtJQUd6QjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLE9BQU8sRUFBRSxNQUFNLEVBQUUsQ0FBQzttRUFDYjtJQUdoQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUUsQ0FBQzs0REFDckI7SUFHekI7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLEtBQUssRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLENBQUM7MkRBQ3JCO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxLQUFLLEVBQUUsT0FBTyxFQUFFLE1BQU0sRUFBRSxDQUFDOzJEQUNyQjtJQWZSLHNCQUFzQjtRQUQxQyxPQUFPO09BQ2Esc0JBQXNCLENBbUcxQztJQUFELDZCQUFDO0NBbkdELEFBbUdDLENBbkdtRCxrQkFBUSxHQW1HM0Q7a0JBbkdvQixzQkFBc0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbGV2ZWwgZnJvbSBcIi4uLy4uL2VuZ2luZXMvY29tcG9uZW50cy9sZXZlbFwiO1xuaW1wb3J0IHNsaWRlciBmcm9tIFwiLi4vLi4vZW5naW5lcy9jb21wb25lbnRzL3NsaWRlclwiO1xuaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQgTzFIRCwgeyBzZXJ2aWNlcyB9IGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vLi4vZW5naW5lcy9saWJzL2RhdGFfY29udHJvbFwiO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgUGFnZUJhc2UgZnJvbSBcIi4uL0Jhc2UvUGFnZUJhc2VcIjtcbmltcG9ydCB7IFBBR0UgfSBmcm9tIFwiLi4vRW51bVwiO1xuaW1wb3J0IHsgSU5vcm1hbExldmVsU3RydWN0IH0gZnJvbSBcIi4uL0ludGVyZmFjZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9NYWluUm9vdFwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgcGVvcGxlQXJjaGVyeVN0YXJ0UGFnZSBleHRlbmRzIFBhZ2VCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIHRvb2x0aXA6IFwi6KeS6Imy6IqC54K5XCIgfSlcbiAgICByb2xlTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCB0b29sdGlwOiBcIumAieWFs+iKgueCuVwiIH0pXG4gICAgc2VsZWN0TGV2ZWxOb2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIHRvb2x0aXA6IFwi5o6S6KGM5qac5oyJ6ZKuXCIgfSlcbiAgICByYW5rTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5MYWJlbCwgdG9vbHRpcDogXCLkvZPlipvmlofmnKxcIiB9KVxuICAgIGxiUG93ZXI6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkxhYmVsLCB0b29sdGlwOiBcIumHkeW4geaWh+acrFwiIH0pXG4gICAgbGJNb25leTogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgbGV2ZWxEYXRhOiBJTm9ybWFsTGV2ZWxTdHJ1Y3QgPSB7XG4gICAgICAgIG1vZGU6IDAsXG4gICAgICAgIHN1YlBvd2VyOiAyLFxuICAgICAgICAvL0B0cy1pZ25vcmVcbiAgICAgICAgbGV2ZWxJbWc6IFwiampqX3h1YW5ndWFuXzVcIixcbiAgICAgICAgYnVuZGxlTmFtZTogXCJub3JtYWxNb2RlXCIsXG4gICAgICAgIG5hbWU6IFwibGV2ZWxfYWJiXzAwMDAyXCIsXG4gICAgICAgIGxldmVsOiA1LFxuICAgICAgICBsZXZlbFR5cGU6IDAsXG4gICAgICAgIGdhbWVBbG9uZUJ1bmRsZTogXCJsZXZlbF9hYmJfMDAwMDJcIixcbiAgICAgICAgdGlwczogXCLkuItcIixcbiAgICAgICAgdGl0bGU6IFwi56yseOWFs1wiLFxuICAgICAgICB3aW5UZXh0OiBcIuaVkeWRve+8jEFJ57uY55S75oqK5oiR55S75oiQ54uX5LqG77yBXCIsXG4gICAgICAgIGxvc2VUZXh0OiBcIuaVkeWRve+8jEFJ57uY55S75oqK5oiR55S75oiQ54uX5LqG77yBXCIsXG4gICAgICAgIGxldmVsVGl0bGU6IFwi5pmu6YCa5YWz5Y2hXCIsXG4gICAgICAgIGluZmluaXR5RmxhZzogdHJ1ZSxcbiAgICAgICAgbGV2ZWxOdW06IDEsXG4gICAgfVxuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMucmVmcmVuc2hSb2xlKCk7XG4gICAgICAgIE8xSEQub24oXCJwZW9wbGVBcmNoZXJ5U3RhcnRQYWdlLnJlZnJlbnNoUm9sZVwiLCB0aGlzLnJlZnJlbnNoUm9sZSwgdGhpcyk7XG4gICAgICAgIHRoaXMucmVmcmVuc2hQb3dlcigpO1xuICAgICAgICAvLyBsZXQgbWF4Om51bWJlciA9IFxuICAgICAgICAvLyB0aGlzLnNlbGVjdExldmVsTm9kZS5nZXRDb21wb25lbnQoc2xpZGVyKS5sb2FkKE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuY3VySW5maW5pdHlMZXZlbCAtIDIsIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuY3VySW5maW5pdHlMZXZlbCwgMCwgT2JqZWN0LmtleXMoTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeUluZmluaXR5RW5lbXlIcCwgXCIxXCIpKS5sZW5ndGggLSAxKTtcbiAgICAgICAgdGhpcy5zZWxlY3RMZXZlbE5vZGUuZ2V0Q29tcG9uZW50KGxldmVsKS5sb2FkKE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuY3VySW5maW5pdHlMZXZlbCk7XG4gICAgfVxuXG4gICAgb25CdG5TZWxlY3RSb2xlKCkge1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLlBFT1BMRV9BUkNIRVJZX1NFTEVDVF9ST0xFX1BBR0UpO1xuICAgIH1cblxuICAgIG9uQnRuUmFuaygpIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcIm1haW5Tb3VuZC9hbk5pdVwiKTtcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuc2hvd1JhbmsoKTtcbiAgICB9XG5cbiAgICByZWZyZW5zaFBvd2VyKCkge1xuICAgICAgICBsZXQgbmVlZFBvd2VyOiBudW1iZXIgPSB0aGlzLmxldmVsRGF0YVtcInN1YlBvd2VyXCJdIHx8IDE7XG4gICAgICAgIHRoaXMubGJQb3dlci5zdHJpbmcgPSBgLSR7bmVlZFBvd2VyfWA7XG4gICAgfVxuXG4gICAgcmVmcmVuc2hSb2xlKCkge1xuICAgICAgICBsZXQgZGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlSb2xlLCBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmN1clVzZVJvbGVJZCk7XG4gICAgICAgIGxldCByUGF0aCA9IGRhdGFbXCJyb2xlX3BhdGhcIl07XG4gICAgICAgIGxldCBzcDogY2MuU3ByaXRlID0gdGhpcy5yb2xlTm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgbWFpblJvb3QuZnJhbWVCdW5kbGUubG9hZChgSW1nL1BhZ2Uvc2VsZWN0Um9sZS8ke3JQYXRofWAsIGNjLlNwcml0ZUZyYW1lLCAoZXJyLCBzcGY6IGNjLlNwcml0ZUZyYW1lKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLliqDovb3op5LoibLlm77niYflpLHotKVcIiwgZXJyKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBzcC5zcHJpdGVGcmFtZSA9IHNwZjtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYXN5bmMgb25CdG5TdGFydCgpIHtcbiAgICAgICAgbGV0IG5lZWRQb3dlcjogbnVtYmVyID0gdGhpcy5sZXZlbERhdGFbXCJzdWJQb3dlclwiXSB8fCAxO1xuICAgICAgICBpZiAoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0UG93ZXIoKSAtIG5lZWRQb3dlciA8IDApIHtcbiAgICAgICAgICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLCBnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBtYWluUm9vdC5Hb3RUaXBzID0gZmFsc2U7XG4gICAgICAgIG1haW5Sb290LkdvdEFuc3dlciA9IGZhbHNlO1xuICAgICAgICBsZXQgbGV2ZWxJbmRleCA9IHRoaXMuc2VsZWN0TGV2ZWxOb2RlLmdldENvbXBvbmVudChsZXZlbCkubGV2ZWwgLSAxO1xuICAgICAgICB0aGlzLmxldmVsRGF0YS5sZXZlbE51bSA9IGxldmVsSW5kZXg7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5zZXREYXRhKHsgY3VySW5maW5pdHlMZXZlbDogbGV2ZWxJbmRleCB9LCBmYWxzZSk7XG4gICAgICAgIGlmICh0aGlzLmxldmVsRGF0YS5sZXZlbE51bSA+IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuaW5maW5pdHlMZXZlbCkge1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5pyq6Kej6ZSBXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGF3YWl0IG1haW5Sb290LkxldmVsU3lzdGVtLkxvYWRMZXZlbChtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUsIDEpLmJ1bmRsZU5hbWUsIEdBTUVfTU9ERS5OT1JNQUwsIHRoaXMubGV2ZWxEYXRhLmxldmVsTnVtLCB0cnVlLCB0aGlzLmxldmVsRGF0YVtcImluZmluaXR5RmxhZ1wiXSA/IHRoaXMubGV2ZWxEYXRhIDogbnVsbCk7XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLlBFT1BMRV9BUkNIRVJZX1NUQVJUX1BBR0UpO1xuICAgICAgICBzZXJ2aWNlcygpLnVzZXJTcnYuc2V0UG93ZXIoLW5lZWRQb3dlciwgdHJ1ZSwgdHJ1ZSk7XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLkxFVkVMTUVOVSk7XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLk1PREVNRU5VKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5sYk1vbmV5LnN0cmluZyA9IGRhdGFfY29udHJvbC5nZXROdW1iZXJGb3JtYXQoTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5tb25leSk7XG4gICAgfVxuXG59XG4iXX0=