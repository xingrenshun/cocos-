
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/peopleArcherySelectRolePage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e70e9HZFR1Ie6sZpRYLLo6U', 'peopleArcherySelectRolePage');
// scripts/Game/Page/peopleArcherySelectRolePage.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var CsvFileKind_1 = require("../../engines/libs/CsvFileKind");
var PageBase_1 = require("../Base/PageBase");
var peopleArcheryRoleItem_1 = require("../Obj/peopleArcheryRoleItem");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcherySelectRolePage = /** @class */ (function (_super) {
    __extends(peopleArcherySelectRolePage, _super);
    function peopleArcherySelectRolePage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.roleItem = null;
        _this.pageView = null;
        _this.activeSkillNode = null;
        _this.passiveSkillNode = null;
        _this.leftNode = null;
        _this.rightNode = null;
        _this.btnUpgrade = null;
        _this.btnUnlock = null;
        _this.btnUse = null;
        _this.activeSkillRichText = null;
        _this.passiveSkillRichText = null;
        return _this;
    }
    peopleArcherySelectRolePage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                this.loadPage();
                return [2 /*return*/];
            });
        });
    };
    peopleArcherySelectRolePage.prototype.loadPage = function () {
        var ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole);
        for (var i = 0; i < ids.length; i++) {
            var id = ids[i];
            var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole, id);
            var item = cc.instantiate(this.roleItem);
            var is = item.getComponent(peopleArcheryRoleItem_1.default);
            item.active = true;
            is.bindData(data);
            this.pageView.addPage(item);
        }
        this.refrenshPage();
    };
    peopleArcherySelectRolePage.prototype.onBtnLeft = function () {
        var pageIndex = this.pageView.getCurrentPageIndex();
        if (pageIndex > 0) {
            // 可以左
            this.pageView.scrollToPage(pageIndex - 1, 0.2);
        }
    };
    peopleArcherySelectRolePage.prototype.onBtnRight = function () {
        var pageIndex = this.pageView.getCurrentPageIndex();
        if (pageIndex < this.pageView.getPages().length - 1) {
            // 可以右
            this.pageView.scrollToPage(pageIndex + 1, 0.2);
        }
    };
    peopleArcherySelectRolePage.prototype.refrenshPage = function () {
        this.leftNode.active = this.pageView.getCurrentPageIndex() > 0;
        this.rightNode.active = this.pageView.getCurrentPageIndex() < this.pageView.getPages().length - 1;
        this.refenshItem();
        this.refrenshTalent();
        gameEngine_1.default.emit("peopleArcheryRoleItem.refrensh");
    };
    peopleArcherySelectRolePage.prototype.refrenshTalent = function () {
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        var saveData = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(id);
        // if(saveData){
        var level = (saveData === null || saveData === void 0 ? void 0 : saveData.level) || 1;
        var fileName = cData["role_file"];
        var filePath = "config/csv/peopleArchery/role/" + fileName;
        var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(filePath, level);
        var active_Talent = data["active_Talent"];
        var activeTalent = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTalent, active_Talent);
        var activeFile = activeTalent["talent_file"];
        var activeData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem("config/csv/peopleArchery/talent/" + activeFile, level);
        var activeTypes = activeData["param_type"].split("|");
        var activeParams = activeData["param_num"].split("|");
        var active = { param_type: activeTypes[0], option_param: activeParams[0] };
        var activeOneText = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsOptionText(active);
        var activeTwoText = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParamText(active);
        this.activeSkillRichText.string = "<color=#391102>" + activeOneText + "</c><color=#FF0000>" + activeTwoText + "</c>";
        var passive_Talent = data["passive_Talent"];
        var passiveTalent = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTalent, passive_Talent);
        var passiveFile = passiveTalent["talent_file"];
        var passiveData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem("config/csv/peopleArchery/talent/" + passiveFile, level);
        var passiveTypes = passiveData["param_type"].split("|");
        var passiveParams = passiveData["param_num"].split("|");
        var passive = { param_type: passiveTypes[0], option_param: passiveParams[0] };
        var passiveOneText = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsOptionText(passive);
        var passiveTwoText = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParamText(passive);
        this.passiveSkillRichText.string = "<color=#391102>" + passiveOneText + "</c><color=#FF0000>" + passiveTwoText + "</c>";
        // }else{
        //     this.activeSkillRichText.string = `<color=#391102>需要解锁角色</c>`;
        //     this.passiveSkillRichText.string = `<color=#391102>需要解锁角色</c>`;
        // }
    };
    peopleArcherySelectRolePage.prototype.refenshItem = function () {
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        var saveData = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(id);
        this.btnUnlock.active = saveData == null;
        this.btnUpgrade.active = saveData != null;
        this.btnUse.active = saveData != null;
        if (saveData) {
            var level = saveData.level;
            var fileName = cData["role_file"];
            var filePath = "config/csv/peopleArchery/role/" + fileName;
            var ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(filePath);
            var maxNode = this.btnUpgrade.getChildByName("maxNode");
            var upgradeMoneyNode = this.btnUpgrade.getChildByName("moneyNode");
            var upgradeAdNode = this.btnUpgrade.getChildByName("adNode");
            maxNode.active = false;
            upgradeAdNode.active = false;
            upgradeMoneyNode.active = false;
            if (level >= ids.length) {
                // 等级已满
                maxNode.active = true;
            }
            else {
                // 获取当前等级的升级数据
                var param = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(filePath, level);
                var type = param.upgrade_type;
                var num = param.upgrade_param;
                var lbNum = null;
                switch (type) {
                    case "0": {
                        upgradeMoneyNode.active = true;
                        break;
                    }
                    case "1": {
                        upgradeAdNode.active = true;
                        break;
                    }
                }
            }
        }
        else {
            var unlockType = cData["role_unlock_type"];
            var unlockMoneyNode = this.btnUnlock.getChildByName("moneyNode");
            var unlockAdNode = this.btnUnlock.getChildByName("adNode");
            unlockAdNode.active = false;
            unlockMoneyNode.active = false;
            switch (unlockType) {
                case "1": {
                    unlockMoneyNode.active = true;
                    break;
                }
                case "2": {
                    unlockAdNode.active = true;
                    break;
                }
            }
        }
        // let useLb:cc.Label = this.btnUse.getChildByName("lbUse").getComponent(cc.Label);
        // useLb.string = cData.role_id == O1HD.getManagers().peopleArcheryManager.getData().curUseRoleId ? "已出战" : "出战";
        var open = this.btnUse.getChildByName("open");
        var close = this.btnUse.getChildByName("close");
        open.active = cData.role_id != gameEngine_1.default.getManagers().peopleArcheryManager.getData().curUseRoleId;
        close.active = cData.role_id == gameEngine_1.default.getManagers().peopleArcheryManager.getData().curUseRoleId;
    };
    peopleArcherySelectRolePage.prototype.onBtnUpGrade = function () {
        var _this = this;
        // 升级
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        var saveData = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(id);
        if (!saveData) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("请先解锁");
            return;
        }
        var fileName = cData["role_file"];
        var filePath = "config/csv/peopleArchery/role/" + fileName;
        var level = saveData.level;
        var ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(filePath);
        if (level >= ids.length) {
            // 等级已满
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("等级已满");
            return;
        }
        var d = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(filePath, saveData.level);
        var upgrade = d["upgrade_type"];
        switch (upgrade) {
            case "0": {
                var money = Number(d["upgrade_param"]);
                if (gameEngine_1.default.getManagers().peopleArcheryManager.getData().money >= money) {
                    gameEngine_1.default.getManagers().peopleArcheryManager.setData({ money: -money }, true);
                    this.onUpGrade();
                }
                else {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox("修为不够");
                }
                break;
            }
            case "1": {
                if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
                    this.onUpGrade();
                    gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
                }
                else {
                    gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                        _this.onUpGrade();
                    }, function () {
                    }, null, "箭箭箭看广告升级人物");
                }
                break;
            }
        }
    };
    peopleArcherySelectRolePage.prototype.onBtnUnlock = function () {
        var _this = this;
        // 解锁
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        var saveData = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(id);
        if (saveData) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("已经解锁");
            return;
        }
        var type = cData["role_unlock_type"];
        var param = Number(cData["role_unlock_param"]);
        switch (type) {
            case "1": {
                if (gameEngine_1.default.getManagers().peopleArcheryManager.getData().money >= param) {
                    gameEngine_1.default.getManagers().peopleArcheryManager.setData({ money: -param }, true);
                    this.onUnlock();
                }
                else {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox("钱不够");
                }
                break;
            }
            case "2": {
                if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
                    var videoCount = gameEngine_1.default.getManagers().peopleArcheryManager.getData().adNum[id];
                    if (videoCount == null) {
                        gameEngine_1.default.getManagers().peopleArcheryManager.getData().adNum[id] = 0;
                        videoCount = 0;
                    }
                    videoCount++;
                    gameEngine_1.default.getManagers().peopleArcheryManager.getData().adNum[id] = videoCount;
                    gameEngine_1.default.getManagers().peopleArcheryManager.writeData();
                    if (videoCount >= param) {
                        this.onUnlock();
                    }
                    gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
                    this.refenshItem();
                }
                else {
                    gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                        var videoCount = gameEngine_1.default.getManagers().peopleArcheryManager.getData().adNum[id];
                        if (videoCount == null) {
                            gameEngine_1.default.getManagers().peopleArcheryManager.getData().adNum[id] = 0;
                            videoCount = 0;
                        }
                        videoCount++;
                        gameEngine_1.default.getManagers().peopleArcheryManager.getData().adNum[id] = videoCount;
                        gameEngine_1.default.getManagers().peopleArcheryManager.writeData();
                        if (videoCount >= param) {
                            _this.onUnlock();
                        }
                        _this.refenshItem();
                    }, function () {
                    }, null, "箭箭箭看广告解锁人物");
                }
                break;
            }
        }
    };
    peopleArcherySelectRolePage.prototype.onBtnUse = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        this.onUse();
    };
    peopleArcherySelectRolePage.prototype.onUse = function () {
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        gameEngine_1.default.getManagers().peopleArcheryManager.setData({ curUseRoleId: id }, false);
        this.refrenshPage();
        gameEngine_1.default.emit("peopleArcheryStartPage.refrenshRole");
    };
    peopleArcherySelectRolePage.prototype.onUpGrade = function () {
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        var saveData = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(id);
        saveData.level++;
        this.refrenshPage();
        gameEngine_1.default.getManagers().peopleArcheryManager.writeData();
    };
    peopleArcherySelectRolePage.prototype.onUnlock = function () {
        var curNode = this.pageView.getPages()[this.pageView.getCurrentPageIndex()];
        var cs = curNode.getComponent(peopleArcheryRoleItem_1.default);
        var cData = cs.data;
        var id = cData.role_id;
        gameEngine_1.default.getManagers().peopleArcheryManager.addOneRole(id);
        this.refrenshPage();
    };
    __decorate([
        property({ type: cc.Node, tooltip: "角色item" })
    ], peopleArcherySelectRolePage.prototype, "roleItem", void 0);
    __decorate([
        property({ type: cc.PageView, tooltip: "角色content" })
    ], peopleArcherySelectRolePage.prototype, "pageView", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "主动技能属性节点" })
    ], peopleArcherySelectRolePage.prototype, "activeSkillNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "被动技能属性节点" })
    ], peopleArcherySelectRolePage.prototype, "passiveSkillNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "左边节点" })
    ], peopleArcherySelectRolePage.prototype, "leftNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "右边节点" })
    ], peopleArcherySelectRolePage.prototype, "rightNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "升级按钮" })
    ], peopleArcherySelectRolePage.prototype, "btnUpgrade", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "解锁按钮" })
    ], peopleArcherySelectRolePage.prototype, "btnUnlock", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "使用按钮" })
    ], peopleArcherySelectRolePage.prototype, "btnUse", void 0);
    __decorate([
        property({ type: cc.RichText, tooltip: "主动技能文本" })
    ], peopleArcherySelectRolePage.prototype, "activeSkillRichText", void 0);
    __decorate([
        property({ type: cc.RichText, tooltip: "被动技能文本" })
    ], peopleArcherySelectRolePage.prototype, "passiveSkillRichText", void 0);
    peopleArcherySelectRolePage = __decorate([
        ccclass
    ], peopleArcherySelectRolePage);
    return peopleArcherySelectRolePage;
}(PageBase_1.default));
exports.default = peopleArcherySelectRolePage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxccGVvcGxlQXJjaGVyeVNlbGVjdFJvbGVQYWdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUE0QztBQUM1Qyw4REFBNkQ7QUFDN0QsNkNBQXdDO0FBRXhDLHNFQUFpRTtBQUUzRCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF5RCwrQ0FBUTtJQUFqRTtRQUFBLHFFQStVQztRQTVVRyxjQUFRLEdBQVcsSUFBSSxDQUFDO1FBR3hCLGNBQVEsR0FBZSxJQUFJLENBQUM7UUFHNUIscUJBQWUsR0FBVyxJQUFJLENBQUM7UUFHL0Isc0JBQWdCLEdBQVcsSUFBSSxDQUFDO1FBR2hDLGNBQVEsR0FBVyxJQUFJLENBQUM7UUFHeEIsZUFBUyxHQUFXLElBQUksQ0FBQztRQUd6QixnQkFBVSxHQUFXLElBQUksQ0FBQztRQUcxQixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBR3pCLFlBQU0sR0FBVyxJQUFJLENBQUM7UUFHdEIseUJBQW1CLEdBQWUsSUFBSSxDQUFDO1FBR3ZDLDBCQUFvQixHQUFlLElBQUksQ0FBQzs7SUE4UzVDLENBQUM7SUE1U1MsZ0RBQVUsR0FBaEIsVUFBaUIsS0FBcUI7dUNBQUcsT0FBTzs7Z0JBQzVDLGlCQUFNLFVBQVUsWUFBQyxLQUFLLENBQUMsQ0FBQztnQkFDeEIsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDOzs7O0tBQ25CO0lBRUQsOENBQVEsR0FBUjtRQUNJLElBQUksR0FBRyxHQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyx5QkFBVyxDQUFDLE9BQU8sQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQzdGLEtBQUksSUFBSSxDQUFDLEdBQUUsQ0FBQyxFQUFDLENBQUMsR0FBQyxHQUFHLENBQUMsTUFBTSxFQUFDLENBQUMsRUFBRSxFQUFDO1lBQzFCLElBQUksRUFBRSxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNoQixJQUFJLElBQUksR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQUMseUJBQVcsQ0FBQyxPQUFPLENBQUMsaUJBQWlCLEVBQUMsRUFBRSxDQUFDLENBQUM7WUFDdEcsSUFBSSxJQUFJLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7WUFDekMsSUFBSSxFQUFFLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQywrQkFBcUIsQ0FBQyxDQUFDO1lBQ2xELElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1lBQ25CLEVBQUUsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7WUFDbEIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDL0I7UUFDRCxJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDeEIsQ0FBQztJQUVELCtDQUFTLEdBQVQ7UUFDSSxJQUFJLFNBQVMsR0FBVSxJQUFJLENBQUMsUUFBUSxDQUFDLG1CQUFtQixFQUFFLENBQUM7UUFDM0QsSUFBRyxTQUFTLEdBQUcsQ0FBQyxFQUFDO1lBQ2IsTUFBTTtZQUNOLElBQUksQ0FBQyxRQUFRLENBQUMsWUFBWSxDQUFDLFNBQVMsR0FBRyxDQUFDLEVBQUMsR0FBRyxDQUFDLENBQUM7U0FDakQ7SUFDTCxDQUFDO0lBRUQsZ0RBQVUsR0FBVjtRQUNJLElBQUksU0FBUyxHQUFVLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQztRQUMzRCxJQUFHLFNBQVMsR0FBRyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsRUFBRSxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUM7WUFDL0MsTUFBTTtZQUNOLElBQUksQ0FBQyxRQUFRLENBQUMsWUFBWSxDQUFDLFNBQVMsR0FBRyxDQUFDLEVBQUMsR0FBRyxDQUFDLENBQUM7U0FDakQ7SUFDTCxDQUFDO0lBRUQsa0RBQVksR0FBWjtRQUNJLElBQUksQ0FBQyxRQUFRLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDL0QsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBbUIsRUFBRSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsUUFBUSxFQUFFLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQztRQUNsRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDbkIsSUFBSSxDQUFDLGNBQWMsRUFBRSxDQUFDO1FBQ3RCLG9CQUFJLENBQUMsSUFBSSxDQUFDLGdDQUFnQyxDQUFDLENBQUM7SUFDaEQsQ0FBQztJQUVELG9EQUFjLEdBQWQ7UUFDSSxJQUFJLE9BQU8sR0FBVyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1FBQ3BGLElBQUksRUFBRSxHQUFHLE9BQU8sQ0FBQyxZQUFZLENBQUMsK0JBQXFCLENBQUMsQ0FBQztRQUNyRCxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDO1FBQ3BCLElBQUksRUFBRSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUM7UUFDdkIsSUFBSSxRQUFRLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxXQUFXLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDdkUsZ0JBQWdCO1FBQ1osSUFBSSxLQUFLLEdBQUcsQ0FBQSxRQUFRLGFBQVIsUUFBUSx1QkFBUixRQUFRLENBQUUsS0FBSyxLQUFJLENBQUMsQ0FBQztRQUNqQyxJQUFJLFFBQVEsR0FBVSxLQUFLLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDekMsSUFBSSxRQUFRLEdBQVUsbUNBQWlDLFFBQVUsQ0FBQztRQUNsRSxJQUFJLElBQUksR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQUMsUUFBUSxFQUFDLEtBQUssQ0FBQyxDQUFDO1FBRTVFLElBQUksYUFBYSxHQUFVLElBQUksQ0FBQyxlQUFlLENBQUMsQ0FBQztRQUVqRCxJQUFJLFlBQVksR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQUMseUJBQVcsQ0FBQyxPQUFPLENBQUMsbUJBQW1CLEVBQUMsYUFBYSxDQUFDLENBQUM7UUFDM0gsSUFBSSxVQUFVLEdBQUcsWUFBWSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQzdDLElBQUksVUFBVSxHQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBQyxxQ0FBbUMsVUFBWSxFQUFDLEtBQUssQ0FBQyxDQUFDO1FBQ3pILElBQUksV0FBVyxHQUFZLFVBQVUsQ0FBQyxZQUFZLENBQUMsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDL0QsSUFBSSxZQUFZLEdBQVksVUFBVSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUUvRCxJQUFJLE1BQU0sR0FBRyxFQUFDLFVBQVUsRUFBQyxXQUFXLENBQUMsQ0FBQyxDQUFDLEVBQUMsWUFBWSxFQUFDLFlBQVksQ0FBQyxDQUFDLENBQUMsRUFBQyxDQUFDO1FBQ3RFLElBQUksYUFBYSxHQUFVLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMscUJBQXFCLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDakcsSUFBSSxhQUFhLEdBQVUsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxvQkFBb0IsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNoRyxJQUFJLENBQUMsbUJBQW1CLENBQUMsTUFBTSxHQUFHLG9CQUFrQixhQUFhLDJCQUFzQixhQUFhLFNBQU0sQ0FBQztRQUUzRyxJQUFJLGNBQWMsR0FBRyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztRQUM1QyxJQUFJLGFBQWEsR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQUMseUJBQVcsQ0FBQyxPQUFPLENBQUMsbUJBQW1CLEVBQUMsY0FBYyxDQUFDLENBQUM7UUFDN0gsSUFBSSxXQUFXLEdBQUcsYUFBYSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQy9DLElBQUksV0FBVyxHQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBQyxxQ0FBbUMsV0FBYSxFQUFDLEtBQUssQ0FBQyxDQUFDO1FBQzNILElBQUksWUFBWSxHQUFZLFdBQVcsQ0FBQyxZQUFZLENBQUMsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDakUsSUFBSSxhQUFhLEdBQVksV0FBVyxDQUFDLFdBQVcsQ0FBQyxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUVqRSxJQUFJLE9BQU8sR0FBRyxFQUFDLFVBQVUsRUFBQyxZQUFZLENBQUMsQ0FBQyxDQUFDLEVBQUMsWUFBWSxFQUFDLGFBQWEsQ0FBQyxDQUFDLENBQUMsRUFBQyxDQUFDO1FBQ3pFLElBQUksY0FBYyxHQUFVLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMscUJBQXFCLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDbkcsSUFBSSxjQUFjLEdBQVUsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxvQkFBb0IsQ0FBQyxPQUFPLENBQUMsQ0FBQztRQUNsRyxJQUFJLENBQUMsb0JBQW9CLENBQUMsTUFBTSxHQUFHLG9CQUFrQixjQUFjLDJCQUFzQixjQUFjLFNBQU0sQ0FBQztRQUdsSCxTQUFTO1FBQ1QscUVBQXFFO1FBQ3JFLHNFQUFzRTtRQUN0RSxJQUFJO0lBQ1IsQ0FBQztJQUVELGlEQUFXLEdBQVg7UUFDSSxJQUFJLE9BQU8sR0FBVyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1FBQ3BGLElBQUksRUFBRSxHQUFHLE9BQU8sQ0FBQyxZQUFZLENBQUMsK0JBQXFCLENBQUMsQ0FBQztRQUNyRCxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDO1FBQ3BCLElBQUksRUFBRSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUM7UUFDdkIsSUFBSSxRQUFRLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxXQUFXLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDdkUsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLEdBQUcsUUFBUSxJQUFJLElBQUksQ0FBQztRQUN6QyxJQUFJLENBQUMsVUFBVSxDQUFDLE1BQU0sR0FBRyxRQUFRLElBQUksSUFBSSxDQUFDO1FBQzFDLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLFFBQVEsSUFBSSxJQUFJLENBQUM7UUFDdEMsSUFBRyxRQUFRLEVBQUM7WUFDUixJQUFJLEtBQUssR0FBVSxRQUFRLENBQUMsS0FBSyxDQUFDO1lBQ2xDLElBQUksUUFBUSxHQUFVLEtBQUssQ0FBQyxXQUFXLENBQUMsQ0FBQztZQUN6QyxJQUFJLFFBQVEsR0FBVSxtQ0FBaUMsUUFBVSxDQUFDO1lBQ2xFLElBQUksR0FBRyxHQUFZLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxRQUFRLENBQUMsQ0FBQztZQUN6RSxJQUFJLE9BQU8sR0FBVyxJQUFJLENBQUMsVUFBVSxDQUFDLGNBQWMsQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUNoRSxJQUFJLGdCQUFnQixHQUFXLElBQUksQ0FBQyxVQUFVLENBQUMsY0FBYyxDQUFDLFdBQVcsQ0FBQyxDQUFDO1lBQzNFLElBQUksYUFBYSxHQUFXLElBQUksQ0FBQyxVQUFVLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1lBQ3JFLE9BQU8sQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1lBQ3ZCLGFBQWEsQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1lBQzdCLGdCQUFnQixDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7WUFDaEMsSUFBRyxLQUFLLElBQUksR0FBRyxDQUFDLE1BQU0sRUFBQztnQkFDbkIsT0FBTztnQkFDUCxPQUFPLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQzthQUN6QjtpQkFBSTtnQkFDRCxjQUFjO2dCQUNkLElBQUksS0FBSyxHQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxDQUFDLGNBQWMsQ0FBQyxRQUFRLEVBQUMsS0FBSyxDQUFDLENBQUM7Z0JBQzdFLElBQUksSUFBSSxHQUFHLEtBQUssQ0FBQyxZQUFZLENBQUM7Z0JBQzlCLElBQUksR0FBRyxHQUFHLEtBQUssQ0FBQyxhQUFhLENBQUM7Z0JBQzlCLElBQUksS0FBSyxHQUFZLElBQUksQ0FBQztnQkFDMUIsUUFBTyxJQUFJLEVBQUM7b0JBQ1IsS0FBSyxHQUFHLENBQUMsQ0FBQTt3QkFDTCxnQkFBZ0IsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO3dCQUMvQixNQUFNO3FCQUNUO29CQUNELEtBQUssR0FBRyxDQUFDLENBQUE7d0JBQ0wsYUFBYSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7d0JBQzVCLE1BQU07cUJBQ1Q7aUJBQ0o7YUFDSjtTQUNKO2FBQUk7WUFDRCxJQUFJLFVBQVUsR0FBVSxLQUFLLENBQUMsa0JBQWtCLENBQUMsQ0FBQztZQUNsRCxJQUFJLGVBQWUsR0FBVyxJQUFJLENBQUMsU0FBUyxDQUFDLGNBQWMsQ0FBQyxXQUFXLENBQUMsQ0FBQztZQUN6RSxJQUFJLFlBQVksR0FBVyxJQUFJLENBQUMsU0FBUyxDQUFDLGNBQWMsQ0FBQyxRQUFRLENBQUMsQ0FBQztZQUNuRSxZQUFZLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztZQUM1QixlQUFlLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztZQUMvQixRQUFPLFVBQVUsRUFBQztnQkFDZCxLQUFLLEdBQUcsQ0FBQyxDQUFBO29CQUNMLGVBQWUsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO29CQUM5QixNQUFNO2lCQUNUO2dCQUNELEtBQUssR0FBRyxDQUFDLENBQUE7b0JBQ0wsWUFBWSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7b0JBQzNCLE1BQU07aUJBQ1Q7YUFDSjtTQUNKO1FBQ0QsbUZBQW1GO1FBQ25GLGlIQUFpSDtRQUNqSCxJQUFNLElBQUksR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLGNBQWMsQ0FBQyxNQUFNLENBQUMsQ0FBQTtRQUMvQyxJQUFNLEtBQUssR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsQ0FBQTtRQUNqRCxJQUFJLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQyxPQUFPLElBQUksb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxZQUFZLENBQUM7UUFDOUYsS0FBSyxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUMsT0FBTyxJQUFJLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxFQUFFLENBQUMsWUFBWSxDQUFDO0lBRW5HLENBQUM7SUFFRCxrREFBWSxHQUFaO1FBQUEsaUJBZ0RDO1FBL0NHLEtBQUs7UUFDTCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsaUJBQWlCLENBQUMsQ0FBQztRQUN6RCxJQUFJLE9BQU8sR0FBVyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1FBQ3BGLElBQUksRUFBRSxHQUFHLE9BQU8sQ0FBQyxZQUFZLENBQUMsK0JBQXFCLENBQUMsQ0FBQztRQUNyRCxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDO1FBQ3BCLElBQUksRUFBRSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUM7UUFDdkIsSUFBSSxRQUFRLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxXQUFXLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDdkUsSUFBRyxDQUFDLFFBQVEsRUFBQztZQUNULG9CQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUN6RCxPQUFPO1NBQ1Y7UUFDRCxJQUFJLFFBQVEsR0FBVSxLQUFLLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDekMsSUFBSSxRQUFRLEdBQVUsbUNBQWlDLFFBQVUsQ0FBQztRQUNsRSxJQUFJLEtBQUssR0FBVSxRQUFRLENBQUMsS0FBSyxDQUFDO1FBQ2xDLElBQUksR0FBRyxHQUFZLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxRQUFRLENBQUMsQ0FBQztRQUN6RSxJQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsTUFBTSxFQUFDO1lBQ25CLE9BQU87WUFDUCxvQkFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDLGVBQWUsQ0FBQyxjQUFjLENBQUMsTUFBTSxDQUFDLENBQUM7WUFDekQsT0FBTztTQUNWO1FBQ0QsSUFBSSxDQUFDLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxjQUFjLENBQUMsY0FBYyxDQUFDLFFBQVEsRUFBQyxRQUFRLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDbEYsSUFBSSxPQUFPLEdBQVUsQ0FBQyxDQUFDLGNBQWMsQ0FBQyxDQUFDO1FBQ3ZDLFFBQU8sT0FBTyxFQUFDO1lBQ1gsS0FBSyxHQUFHLENBQUMsQ0FBQTtnQkFDTCxJQUFJLEtBQUssR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLGVBQWUsQ0FBQyxDQUFDLENBQUM7Z0JBQ3ZDLElBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxLQUFLLElBQUksS0FBSyxFQUFDO29CQUNoRSxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sQ0FBQyxFQUFDLEtBQUssRUFBQyxDQUFDLEtBQUssRUFBQyxFQUFDLElBQUksQ0FBQyxDQUFDO29CQUNyRSxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7aUJBQ3BCO3FCQUFJO29CQUNELG9CQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxNQUFNLENBQUMsQ0FBQztpQkFDNUQ7Z0JBQ0QsTUFBTTthQUNUO1lBQ0QsS0FBSyxHQUFHLENBQUMsQ0FBQTtnQkFDTCxJQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxHQUFHLENBQUMsRUFBQztvQkFDekMsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO29CQUNqQixvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLEVBQUMsSUFBSSxDQUFDLENBQUM7aUJBQ2hEO3FCQUFJO29CQUNELG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsV0FBVyxDQUFDLGlCQUFpQixFQUFFLENBQUMsa0JBQWtCLENBQUM7d0JBQ2xFLEtBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztvQkFDckIsQ0FBQyxFQUFDO29CQUVGLENBQUMsRUFBQyxJQUFJLEVBQUMsWUFBWSxDQUFDLENBQUM7aUJBQ3hCO2dCQUNELE1BQU07YUFDVDtTQUNKO0lBQ0wsQ0FBQztJQUVELGlEQUFXLEdBQVg7UUFBQSxpQkE0REM7UUEzREcsS0FBSztRQUNMLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQ3pELElBQUksT0FBTyxHQUFXLElBQUksQ0FBQyxRQUFRLENBQUMsUUFBUSxFQUFFLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBbUIsRUFBRSxDQUFDLENBQUM7UUFDcEYsSUFBSSxFQUFFLEdBQUcsT0FBTyxDQUFDLFlBQVksQ0FBQywrQkFBcUIsQ0FBQyxDQUFDO1FBQ3JELElBQUksS0FBSyxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUM7UUFDcEIsSUFBSSxFQUFFLEdBQUcsS0FBSyxDQUFDLE9BQU8sQ0FBQztRQUN2QixJQUFJLFFBQVEsR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLFdBQVcsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUN2RSxJQUFHLFFBQVEsRUFBQztZQUNSLG9CQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUN6RCxPQUFPO1NBQ1Y7UUFDRCxJQUFJLElBQUksR0FBRyxLQUFLLENBQUMsa0JBQWtCLENBQUMsQ0FBQztRQUNyQyxJQUFJLEtBQUssR0FBVSxNQUFNLENBQUMsS0FBSyxDQUFDLG1CQUFtQixDQUFDLENBQUMsQ0FBQztRQUN0RCxRQUFPLElBQUksRUFBQztZQUNSLEtBQUssR0FBRyxDQUFDLENBQUE7Z0JBQ0wsSUFBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sRUFBRSxDQUFDLEtBQUssSUFBSSxLQUFLLEVBQUM7b0JBQ2hFLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxDQUFDLEVBQUMsS0FBSyxFQUFDLENBQUMsS0FBSyxFQUFDLEVBQUMsSUFBSSxDQUFDLENBQUM7b0JBQ3JFLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztpQkFDbkI7cUJBQUk7b0JBQ0Qsb0JBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQyxlQUFlLENBQUMsY0FBYyxDQUFDLEtBQUssQ0FBQyxDQUFDO2lCQUMzRDtnQkFDRCxNQUFNO2FBQ1Q7WUFDRCxLQUFLLEdBQUcsQ0FBQyxDQUFBO2dCQUNMLElBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLEdBQUcsQ0FBQyxFQUFDO29CQUN6QyxJQUFJLFVBQVUsR0FBVSxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sRUFBRSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQztvQkFDcEYsSUFBRyxVQUFVLElBQUksSUFBSSxFQUFDO3dCQUNsQixvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sRUFBRSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUM7d0JBQ2hFLFVBQVUsR0FBRyxDQUFDLENBQUM7cUJBQ2xCO29CQUNELFVBQVUsRUFBRyxDQUFDO29CQUNkLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFVBQVUsQ0FBQztvQkFDekUsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxTQUFTLEVBQUUsQ0FBQztvQkFDcEQsSUFBRyxVQUFVLElBQUksS0FBSyxFQUFDO3dCQUNuQixJQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7cUJBQ25CO29CQUNELG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsRUFBQyxJQUFJLENBQUMsQ0FBQztvQkFDN0MsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO2lCQUN0QjtxQkFBSTtvQkFDRCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLGtCQUFrQixDQUFDO3dCQUNsRSxJQUFJLFVBQVUsR0FBVSxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sRUFBRSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQzt3QkFDcEYsSUFBRyxVQUFVLElBQUksSUFBSSxFQUFDOzRCQUNsQixvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sRUFBRSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUM7NEJBQ2hFLFVBQVUsR0FBRyxDQUFDLENBQUM7eUJBQ2xCO3dCQUNELFVBQVUsRUFBRyxDQUFDO3dCQUNkLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxHQUFHLFVBQVUsQ0FBQzt3QkFDekUsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxTQUFTLEVBQUUsQ0FBQzt3QkFDcEQsSUFBRyxVQUFVLElBQUksS0FBSyxFQUFDOzRCQUNuQixLQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7eUJBQ25CO3dCQUNELEtBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQztvQkFDdkIsQ0FBQyxFQUFDO29CQUVGLENBQUMsRUFBQyxJQUFJLEVBQUMsWUFBWSxDQUFDLENBQUM7aUJBQ3hCO2dCQUNELE1BQU07YUFDVDtTQUNKO0lBQ0wsQ0FBQztJQUVELDhDQUFRLEdBQVI7UUFDSSxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsaUJBQWlCLENBQUMsQ0FBQztRQUN6RCxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUM7SUFDakIsQ0FBQztJQUVELDJDQUFLLEdBQUw7UUFDSSxJQUFJLE9BQU8sR0FBVyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1FBQ3BGLElBQUksRUFBRSxHQUFHLE9BQU8sQ0FBQyxZQUFZLENBQUMsK0JBQXFCLENBQUMsQ0FBQztRQUNyRCxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDO1FBQ3BCLElBQUksRUFBRSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUM7UUFDdkIsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxPQUFPLENBQUMsRUFBQyxZQUFZLEVBQUMsRUFBRSxFQUFDLEVBQUMsS0FBSyxDQUFDLENBQUM7UUFDekUsSUFBSSxDQUFDLFlBQVksRUFBRSxDQUFDO1FBQ3BCLG9CQUFJLENBQUMsSUFBSSxDQUFDLHFDQUFxQyxDQUFDLENBQUM7SUFDckQsQ0FBQztJQUVELCtDQUFTLEdBQVQ7UUFDSSxJQUFJLE9BQU8sR0FBVyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQyxDQUFDO1FBQ3BGLElBQUksRUFBRSxHQUFHLE9BQU8sQ0FBQyxZQUFZLENBQUMsK0JBQXFCLENBQUMsQ0FBQztRQUNyRCxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDO1FBQ3BCLElBQUksRUFBRSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUM7UUFDdkIsSUFBSSxRQUFRLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxXQUFXLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDdkUsUUFBUSxDQUFDLEtBQUssRUFBRSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztRQUNwQixvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLFNBQVMsRUFBRSxDQUFDO0lBQ3hELENBQUM7SUFFRCw4Q0FBUSxHQUFSO1FBQ0ksSUFBSSxPQUFPLEdBQVcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxRQUFRLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLG1CQUFtQixFQUFFLENBQUMsQ0FBQztRQUNwRixJQUFJLEVBQUUsR0FBRyxPQUFPLENBQUMsWUFBWSxDQUFDLCtCQUFxQixDQUFDLENBQUM7UUFDckQsSUFBSSxLQUFLLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQztRQUNwQixJQUFJLEVBQUUsR0FBRyxLQUFLLENBQUMsT0FBTyxDQUFDO1FBQ3ZCLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsVUFBVSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3ZELElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBMVVEO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLFFBQVEsRUFBQyxDQUFDO2lFQUNsQjtJQUd4QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsUUFBUSxFQUFDLE9BQU8sRUFBQyxXQUFXLEVBQUMsQ0FBQztpRUFDckI7SUFHNUI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsVUFBVSxFQUFDLENBQUM7d0VBQ2I7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsVUFBVSxFQUFDLENBQUM7eUVBQ1o7SUFHaEM7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7aUVBQ2hCO0lBR3hCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO2tFQUNmO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO21FQUNkO0lBRzFCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO2tFQUNmO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDOytEQUNsQjtJQUd0QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsUUFBUSxFQUFDLE9BQU8sRUFBQyxRQUFRLEVBQUMsQ0FBQzs0RUFDUDtJQUd2QztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsUUFBUSxFQUFDLE9BQU8sRUFBQyxRQUFRLEVBQUMsQ0FBQzs2RUFDTjtJQWpDdkIsMkJBQTJCO1FBRC9DLE9BQU87T0FDYSwyQkFBMkIsQ0ErVS9DO0lBQUQsa0NBQUM7Q0EvVUQsQUErVUMsQ0EvVXdELGtCQUFRLEdBK1VoRTtrQkEvVW9CLDJCQUEyQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IFBhZ2VCYXNlIGZyb20gXCIuLi9CYXNlL1BhZ2VCYXNlXCI7XG5pbXBvcnQgeyBJUGFnZVByYW1zQmFzZSB9IGZyb20gXCIuLi9JbnRlcmZhY2VcIjtcbmltcG9ydCBwZW9wbGVBcmNoZXJ5Um9sZUl0ZW0gZnJvbSBcIi4uL09iai9wZW9wbGVBcmNoZXJ5Um9sZUl0ZW1cIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBwZW9wbGVBcmNoZXJ5U2VsZWN0Um9sZVBhZ2UgZXh0ZW5kcyBQYWdlQmFzZSB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi6KeS6ImyaXRlbVwifSlcbiAgICByb2xlSXRlbTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5QYWdlVmlldyx0b29sdGlwOlwi6KeS6ImyY29udGVudFwifSlcbiAgICBwYWdlVmlldzpjYy5QYWdlVmlldyA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5Li75Yqo5oqA6IO95bGe5oCn6IqC54K5XCJ9KVxuICAgIGFjdGl2ZVNraWxsTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLooqvliqjmioDog73lsZ7mgKfoioLngrlcIn0pXG4gICAgcGFzc2l2ZVNraWxsTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLlt6bovrnoioLngrlcIn0pXG4gICAgbGVmdE5vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5Y+z6L656IqC54K5XCJ9KVxuICAgIHJpZ2h0Tm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLljYfnuqfmjInpkq5cIn0pXG4gICAgYnRuVXBncmFkZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLop6PplIHmjInpkq5cIn0pXG4gICAgYnRuVW5sb2NrOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuS9v+eUqOaMiemSrlwifSlcbiAgICBidG5Vc2U6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuUmljaFRleHQsdG9vbHRpcDpcIuS4u+WKqOaKgOiDveaWh+acrFwifSlcbiAgICBhY3RpdmVTa2lsbFJpY2hUZXh0OmNjLlJpY2hUZXh0ID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5SaWNoVGV4dCx0b29sdGlwOlwi6KKr5Yqo5oqA6IO95paH5pysXCJ9KVxuICAgIHBhc3NpdmVTa2lsbFJpY2hUZXh0OmNjLlJpY2hUZXh0ID0gbnVsbDtcblxuICAgIGFzeW5jIE9uUGFnZU9wZW4ocHJhbXM6IElQYWdlUHJhbXNCYXNlKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIHN1cGVyLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICB0aGlzLmxvYWRQYWdlKCk7XG4gICAgfVxuXG4gICAgbG9hZFBhZ2UoKXtcbiAgICAgICAgbGV0IGlkcyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZJZHMoQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5Um9sZSk7XG4gICAgICAgIGZvcihsZXQgaSA9MDtpPGlkcy5sZW5ndGg7aSsrKXtcbiAgICAgICAgICAgIGxldCBpZCA9IGlkc1tpXTtcbiAgICAgICAgICAgIGxldCBkYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVJvbGUsaWQpO1xuICAgICAgICAgICAgbGV0IGl0ZW0gPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnJvbGVJdGVtKTtcbiAgICAgICAgICAgIGxldCBpcyA9IGl0ZW0uZ2V0Q29tcG9uZW50KHBlb3BsZUFyY2hlcnlSb2xlSXRlbSk7XG4gICAgICAgICAgICBpdGVtLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICBpcy5iaW5kRGF0YShkYXRhKTtcbiAgICAgICAgICAgIHRoaXMucGFnZVZpZXcuYWRkUGFnZShpdGVtKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlZnJlbnNoUGFnZSgpO1xuICAgIH1cbiAgICBcbiAgICBvbkJ0bkxlZnQoKXtcbiAgICAgICAgbGV0IHBhZ2VJbmRleDpudW1iZXIgPSB0aGlzLnBhZ2VWaWV3LmdldEN1cnJlbnRQYWdlSW5kZXgoKTtcbiAgICAgICAgaWYocGFnZUluZGV4ID4gMCl7XG4gICAgICAgICAgICAvLyDlj6/ku6Xlt6ZcbiAgICAgICAgICAgIHRoaXMucGFnZVZpZXcuc2Nyb2xsVG9QYWdlKHBhZ2VJbmRleCAtIDEsMC4yKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQnRuUmlnaHQoKXtcbiAgICAgICAgbGV0IHBhZ2VJbmRleDpudW1iZXIgPSB0aGlzLnBhZ2VWaWV3LmdldEN1cnJlbnRQYWdlSW5kZXgoKTtcbiAgICAgICAgaWYocGFnZUluZGV4IDwgdGhpcy5wYWdlVmlldy5nZXRQYWdlcygpLmxlbmd0aCAtIDEpe1xuICAgICAgICAgICAgLy8g5Y+v5Lul5Y+zXG4gICAgICAgICAgICB0aGlzLnBhZ2VWaWV3LnNjcm9sbFRvUGFnZShwYWdlSW5kZXggKyAxLDAuMik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZWZyZW5zaFBhZ2UoKXtcbiAgICAgICAgdGhpcy5sZWZ0Tm9kZS5hY3RpdmUgPSB0aGlzLnBhZ2VWaWV3LmdldEN1cnJlbnRQYWdlSW5kZXgoKSA+IDA7XG4gICAgICAgIHRoaXMucmlnaHROb2RlLmFjdGl2ZSA9IHRoaXMucGFnZVZpZXcuZ2V0Q3VycmVudFBhZ2VJbmRleCgpIDwgdGhpcy5wYWdlVmlldy5nZXRQYWdlcygpLmxlbmd0aCAtIDE7XG4gICAgICAgIHRoaXMucmVmZW5zaEl0ZW0oKTtcbiAgICAgICAgdGhpcy5yZWZyZW5zaFRhbGVudCgpO1xuICAgICAgICBPMUhELmVtaXQoXCJwZW9wbGVBcmNoZXJ5Um9sZUl0ZW0ucmVmcmVuc2hcIik7XG4gICAgfVxuXG4gICAgcmVmcmVuc2hUYWxlbnQoKXtcbiAgICAgICAgbGV0IGN1ck5vZGU6Y2MuTm9kZSA9IHRoaXMucGFnZVZpZXcuZ2V0UGFnZXMoKVt0aGlzLnBhZ2VWaWV3LmdldEN1cnJlbnRQYWdlSW5kZXgoKV07XG4gICAgICAgIGxldCBjcyA9IGN1ck5vZGUuZ2V0Q29tcG9uZW50KHBlb3BsZUFyY2hlcnlSb2xlSXRlbSk7XG4gICAgICAgIGxldCBjRGF0YSA9IGNzLmRhdGE7XG4gICAgICAgIGxldCBpZCA9IGNEYXRhLnJvbGVfaWQ7XG4gICAgICAgIGxldCBzYXZlRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXRSb2xlRGF0YShpZCk7XG4gICAgICAgIC8vIGlmKHNhdmVEYXRhKXtcbiAgICAgICAgICAgIGxldCBsZXZlbCA9IHNhdmVEYXRhPy5sZXZlbCB8fCAxO1xuICAgICAgICAgICAgbGV0IGZpbGVOYW1lOnN0cmluZyA9IGNEYXRhW1wicm9sZV9maWxlXCJdO1xuICAgICAgICAgICAgbGV0IGZpbGVQYXRoOnN0cmluZyA9IGBjb25maWcvY3N2L3Blb3BsZUFyY2hlcnkvcm9sZS8ke2ZpbGVOYW1lfWA7XG4gICAgICAgICAgICBsZXQgZGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShmaWxlUGF0aCxsZXZlbCk7XG5cbiAgICAgICAgICAgIGxldCBhY3RpdmVfVGFsZW50OnN0cmluZyA9IGRhdGFbXCJhY3RpdmVfVGFsZW50XCJdO1xuXG4gICAgICAgICAgICBsZXQgYWN0aXZlVGFsZW50ID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVRhbGVudCxhY3RpdmVfVGFsZW50KTtcbiAgICAgICAgICAgIGxldCBhY3RpdmVGaWxlID0gYWN0aXZlVGFsZW50W1widGFsZW50X2ZpbGVcIl07XG4gICAgICAgICAgICBsZXQgYWN0aXZlRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShgY29uZmlnL2Nzdi9wZW9wbGVBcmNoZXJ5L3RhbGVudC8ke2FjdGl2ZUZpbGV9YCxsZXZlbCk7XG4gICAgICAgICAgICBsZXQgYWN0aXZlVHlwZXM6c3RyaW5nW10gPSBhY3RpdmVEYXRhW1wicGFyYW1fdHlwZVwiXS5zcGxpdChcInxcIik7XG4gICAgICAgICAgICBsZXQgYWN0aXZlUGFyYW1zOnN0cmluZ1tdID0gYWN0aXZlRGF0YVtcInBhcmFtX251bVwiXS5zcGxpdChcInxcIik7XG5cbiAgICAgICAgICAgIGxldCBhY3RpdmUgPSB7cGFyYW1fdHlwZTphY3RpdmVUeXBlc1swXSxvcHRpb25fcGFyYW06YWN0aXZlUGFyYW1zWzBdfTtcbiAgICAgICAgICAgIGxldCBhY3RpdmVPbmVUZXh0OnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc09wdGlvblRleHQoYWN0aXZlKTtcbiAgICAgICAgICAgIGxldCBhY3RpdmVUd29UZXh0OnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc1BhcmFtVGV4dChhY3RpdmUpO1xuICAgICAgICAgICAgdGhpcy5hY3RpdmVTa2lsbFJpY2hUZXh0LnN0cmluZyA9IGA8Y29sb3I9IzM5MTEwMj4ke2FjdGl2ZU9uZVRleHR9PC9jPjxjb2xvcj0jRkYwMDAwPiR7YWN0aXZlVHdvVGV4dH08L2M+YDtcblxuICAgICAgICAgICAgbGV0IHBhc3NpdmVfVGFsZW50ID0gZGF0YVtcInBhc3NpdmVfVGFsZW50XCJdO1xuICAgICAgICAgICAgbGV0IHBhc3NpdmVUYWxlbnQgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5VGFsZW50LHBhc3NpdmVfVGFsZW50KTtcbiAgICAgICAgICAgIGxldCBwYXNzaXZlRmlsZSA9IHBhc3NpdmVUYWxlbnRbXCJ0YWxlbnRfZmlsZVwiXTtcbiAgICAgICAgICAgIGxldCBwYXNzaXZlRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShgY29uZmlnL2Nzdi9wZW9wbGVBcmNoZXJ5L3RhbGVudC8ke3Bhc3NpdmVGaWxlfWAsbGV2ZWwpO1xuICAgICAgICAgICAgbGV0IHBhc3NpdmVUeXBlczpzdHJpbmdbXSA9IHBhc3NpdmVEYXRhW1wicGFyYW1fdHlwZVwiXS5zcGxpdChcInxcIik7XG4gICAgICAgICAgICBsZXQgcGFzc2l2ZVBhcmFtczpzdHJpbmdbXSA9IHBhc3NpdmVEYXRhW1wicGFyYW1fbnVtXCJdLnNwbGl0KFwifFwiKTtcblxuICAgICAgICAgICAgbGV0IHBhc3NpdmUgPSB7cGFyYW1fdHlwZTpwYXNzaXZlVHlwZXNbMF0sb3B0aW9uX3BhcmFtOnBhc3NpdmVQYXJhbXNbMF19O1xuICAgICAgICAgICAgbGV0IHBhc3NpdmVPbmVUZXh0OnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc09wdGlvblRleHQocGFzc2l2ZSk7XG4gICAgICAgICAgICBsZXQgcGFzc2l2ZVR3b1RleHQ6c3RyaW5nID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnBhcnNlRGF0YUFzUGFyYW1UZXh0KHBhc3NpdmUpO1xuICAgICAgICAgICAgdGhpcy5wYXNzaXZlU2tpbGxSaWNoVGV4dC5zdHJpbmcgPSBgPGNvbG9yPSMzOTExMDI+JHtwYXNzaXZlT25lVGV4dH08L2M+PGNvbG9yPSNGRjAwMDA+JHtwYXNzaXZlVHdvVGV4dH08L2M+YDtcblxuXG4gICAgICAgIC8vIH1lbHNle1xuICAgICAgICAvLyAgICAgdGhpcy5hY3RpdmVTa2lsbFJpY2hUZXh0LnN0cmluZyA9IGA8Y29sb3I9IzM5MTEwMj7pnIDopoHop6PplIHop5LoibI8L2M+YDtcbiAgICAgICAgLy8gICAgIHRoaXMucGFzc2l2ZVNraWxsUmljaFRleHQuc3RyaW5nID0gYDxjb2xvcj0jMzkxMTAyPumcgOimgeino+mUgeinkuiJsjwvYz5gO1xuICAgICAgICAvLyB9XG4gICAgfVxuXG4gICAgcmVmZW5zaEl0ZW0oKXtcbiAgICAgICAgbGV0IGN1ck5vZGU6Y2MuTm9kZSA9IHRoaXMucGFnZVZpZXcuZ2V0UGFnZXMoKVt0aGlzLnBhZ2VWaWV3LmdldEN1cnJlbnRQYWdlSW5kZXgoKV07XG4gICAgICAgIGxldCBjcyA9IGN1ck5vZGUuZ2V0Q29tcG9uZW50KHBlb3BsZUFyY2hlcnlSb2xlSXRlbSk7XG4gICAgICAgIGxldCBjRGF0YSA9IGNzLmRhdGE7XG4gICAgICAgIGxldCBpZCA9IGNEYXRhLnJvbGVfaWQ7XG4gICAgICAgIGxldCBzYXZlRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXRSb2xlRGF0YShpZCk7XG4gICAgICAgIHRoaXMuYnRuVW5sb2NrLmFjdGl2ZSA9IHNhdmVEYXRhID09IG51bGw7XG4gICAgICAgIHRoaXMuYnRuVXBncmFkZS5hY3RpdmUgPSBzYXZlRGF0YSAhPSBudWxsO1xuICAgICAgICB0aGlzLmJ0blVzZS5hY3RpdmUgPSBzYXZlRGF0YSAhPSBudWxsO1xuICAgICAgICBpZihzYXZlRGF0YSl7XG4gICAgICAgICAgICBsZXQgbGV2ZWw6bnVtYmVyID0gc2F2ZURhdGEubGV2ZWw7XG4gICAgICAgICAgICBsZXQgZmlsZU5hbWU6c3RyaW5nID0gY0RhdGFbXCJyb2xlX2ZpbGVcIl07XG4gICAgICAgICAgICBsZXQgZmlsZVBhdGg6c3RyaW5nID0gYGNvbmZpZy9jc3YvcGVvcGxlQXJjaGVyeS9yb2xlLyR7ZmlsZU5hbWV9YDtcbiAgICAgICAgICAgIGxldCBpZHM6c3RyaW5nW10gPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2SWRzKGZpbGVQYXRoKTtcbiAgICAgICAgICAgIGxldCBtYXhOb2RlOmNjLk5vZGUgPSB0aGlzLmJ0blVwZ3JhZGUuZ2V0Q2hpbGRCeU5hbWUoXCJtYXhOb2RlXCIpO1xuICAgICAgICAgICAgbGV0IHVwZ3JhZGVNb25leU5vZGU6Y2MuTm9kZSA9IHRoaXMuYnRuVXBncmFkZS5nZXRDaGlsZEJ5TmFtZShcIm1vbmV5Tm9kZVwiKTtcbiAgICAgICAgICAgIGxldCB1cGdyYWRlQWROb2RlOmNjLk5vZGUgPSB0aGlzLmJ0blVwZ3JhZGUuZ2V0Q2hpbGRCeU5hbWUoXCJhZE5vZGVcIik7XG4gICAgICAgICAgICBtYXhOb2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgdXBncmFkZUFkTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHVwZ3JhZGVNb25leU5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICBpZihsZXZlbCA+PSBpZHMubGVuZ3RoKXtcbiAgICAgICAgICAgICAgICAvLyDnrYnnuqflt7Lmu6FcbiAgICAgICAgICAgICAgICBtYXhOb2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAvLyDojrflj5blvZPliY3nrYnnuqfnmoTljYfnuqfmlbDmja5cbiAgICAgICAgICAgICAgICBsZXQgcGFyYW0gPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oZmlsZVBhdGgsbGV2ZWwpO1xuICAgICAgICAgICAgICAgIGxldCB0eXBlID0gcGFyYW0udXBncmFkZV90eXBlO1xuICAgICAgICAgICAgICAgIGxldCBudW0gPSBwYXJhbS51cGdyYWRlX3BhcmFtO1xuICAgICAgICAgICAgICAgIGxldCBsYk51bTpjYy5MYWJlbCA9IG51bGw7XG4gICAgICAgICAgICAgICAgc3dpdGNoKHR5cGUpe1xuICAgICAgICAgICAgICAgICAgICBjYXNlIFwiMFwiOntcbiAgICAgICAgICAgICAgICAgICAgICAgIHVwZ3JhZGVNb25leU5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGNhc2UgXCIxXCI6e1xuICAgICAgICAgICAgICAgICAgICAgICAgdXBncmFkZUFkTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgbGV0IHVubG9ja1R5cGU6c3RyaW5nID0gY0RhdGFbXCJyb2xlX3VubG9ja190eXBlXCJdO1xuICAgICAgICAgICAgbGV0IHVubG9ja01vbmV5Tm9kZTpjYy5Ob2RlID0gdGhpcy5idG5VbmxvY2suZ2V0Q2hpbGRCeU5hbWUoXCJtb25leU5vZGVcIik7XG4gICAgICAgICAgICBsZXQgdW5sb2NrQWROb2RlOmNjLk5vZGUgPSB0aGlzLmJ0blVubG9jay5nZXRDaGlsZEJ5TmFtZShcImFkTm9kZVwiKTtcbiAgICAgICAgICAgIHVubG9ja0FkTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHVubG9ja01vbmV5Tm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHN3aXRjaCh1bmxvY2tUeXBlKXtcbiAgICAgICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICAgICAgdW5sb2NrTW9uZXlOb2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlIFwiMlwiOntcbiAgICAgICAgICAgICAgICAgICAgdW5sb2NrQWROb2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyBsZXQgdXNlTGI6Y2MuTGFiZWwgPSB0aGlzLmJ0blVzZS5nZXRDaGlsZEJ5TmFtZShcImxiVXNlXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIC8vIHVzZUxiLnN0cmluZyA9IGNEYXRhLnJvbGVfaWQgPT0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5jdXJVc2VSb2xlSWQgPyBcIuW3suWHuuaImFwiIDogXCLlh7rmiJhcIjtcbiAgICAgICAgY29uc3Qgb3BlbiA9IHRoaXMuYnRuVXNlLmdldENoaWxkQnlOYW1lKFwib3BlblwiKVxuICAgICAgICBjb25zdCBjbG9zZSA9IHRoaXMuYnRuVXNlLmdldENoaWxkQnlOYW1lKFwiY2xvc2VcIilcbiAgICAgICAgb3Blbi5hY3RpdmUgPSBjRGF0YS5yb2xlX2lkICE9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuY3VyVXNlUm9sZUlkO1xuICAgICAgICBjbG9zZS5hY3RpdmUgPSBjRGF0YS5yb2xlX2lkID09IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuY3VyVXNlUm9sZUlkO1xuXG4gICAgfVxuXG4gICAgb25CdG5VcEdyYWRlKCl7XG4gICAgICAgIC8vIOWNh+e6p1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBsZXQgY3VyTm9kZTpjYy5Ob2RlID0gdGhpcy5wYWdlVmlldy5nZXRQYWdlcygpW3RoaXMucGFnZVZpZXcuZ2V0Q3VycmVudFBhZ2VJbmRleCgpXTtcbiAgICAgICAgbGV0IGNzID0gY3VyTm9kZS5nZXRDb21wb25lbnQocGVvcGxlQXJjaGVyeVJvbGVJdGVtKTtcbiAgICAgICAgbGV0IGNEYXRhID0gY3MuZGF0YTtcbiAgICAgICAgbGV0IGlkID0gY0RhdGEucm9sZV9pZDtcbiAgICAgICAgbGV0IHNhdmVEYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldFJvbGVEYXRhKGlkKTtcbiAgICAgICAgaWYoIXNhdmVEYXRhKXtcbiAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuivt+WFiOino+mUgVwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgZmlsZU5hbWU6c3RyaW5nID0gY0RhdGFbXCJyb2xlX2ZpbGVcIl07XG4gICAgICAgIGxldCBmaWxlUGF0aDpzdHJpbmcgPSBgY29uZmlnL2Nzdi9wZW9wbGVBcmNoZXJ5L3JvbGUvJHtmaWxlTmFtZX1gO1xuICAgICAgICBsZXQgbGV2ZWw6bnVtYmVyID0gc2F2ZURhdGEubGV2ZWw7XG4gICAgICAgIGxldCBpZHM6c3RyaW5nW10gPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2SWRzKGZpbGVQYXRoKTtcbiAgICAgICAgaWYobGV2ZWwgPj0gaWRzLmxlbmd0aCl7XG4gICAgICAgICAgICAvLyDnrYnnuqflt7Lmu6FcbiAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuetiee6p+W3sua7oVwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgZCA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShmaWxlUGF0aCxzYXZlRGF0YS5sZXZlbCk7XG4gICAgICAgIGxldCB1cGdyYWRlOnN0cmluZyA9IGRbXCJ1cGdyYWRlX3R5cGVcIl07XG4gICAgICAgIHN3aXRjaCh1cGdyYWRlKXtcbiAgICAgICAgICAgIGNhc2UgXCIwXCI6e1xuICAgICAgICAgICAgICAgIGxldCBtb25leSA9IE51bWJlcihkW1widXBncmFkZV9wYXJhbVwiXSk7XG4gICAgICAgICAgICAgICAgaWYoTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5tb25leSA+PSBtb25leSl7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5zZXREYXRhKHttb25leTotbW9uZXl9LHRydWUpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm9uVXBHcmFkZSgpO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLkv67kuLrkuI3lpJ9cIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjFcIjp7XG4gICAgICAgICAgICAgICAgaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0Q29pbnMoKSA+IDApe1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm9uVXBHcmFkZSgpO1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucygtMSx0cnVlKTtcbiAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpPT57XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLm9uVXBHcmFkZSgpO1xuICAgICAgICAgICAgICAgICAgICB9LCgpPT57XG5cbiAgICAgICAgICAgICAgICAgICAgfSxudWxsLFwi566t566t566t55yL5bm/5ZGK5Y2H57qn5Lq654mpXCIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQnRuVW5sb2NrKCl7XG4gICAgICAgIC8vIOino+mUgVxuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBsZXQgY3VyTm9kZTpjYy5Ob2RlID0gdGhpcy5wYWdlVmlldy5nZXRQYWdlcygpW3RoaXMucGFnZVZpZXcuZ2V0Q3VycmVudFBhZ2VJbmRleCgpXTtcbiAgICAgICAgbGV0IGNzID0gY3VyTm9kZS5nZXRDb21wb25lbnQocGVvcGxlQXJjaGVyeVJvbGVJdGVtKTtcbiAgICAgICAgbGV0IGNEYXRhID0gY3MuZGF0YTtcbiAgICAgICAgbGV0IGlkID0gY0RhdGEucm9sZV9pZDtcbiAgICAgICAgbGV0IHNhdmVEYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldFJvbGVEYXRhKGlkKTtcbiAgICAgICAgaWYoc2F2ZURhdGEpe1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5bey57uP6Kej6ZSBXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCB0eXBlID0gY0RhdGFbXCJyb2xlX3VubG9ja190eXBlXCJdO1xuICAgICAgICBsZXQgcGFyYW06bnVtYmVyID0gTnVtYmVyKGNEYXRhW1wicm9sZV91bmxvY2tfcGFyYW1cIl0pO1xuICAgICAgICBzd2l0Y2godHlwZSl7XG4gICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICBpZihPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLm1vbmV5ID49IHBhcmFtKXtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnNldERhdGEoe21vbmV5Oi1wYXJhbX0sdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMub25VbmxvY2soKTtcbiAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi6ZKx5LiN5aSfXCIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCIyXCI6e1xuICAgICAgICAgICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldENvaW5zKCkgPiAwKXtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHZpZGVvQ291bnQ6bnVtYmVyID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5hZE51bVtpZF07XG4gICAgICAgICAgICAgICAgICAgIGlmKHZpZGVvQ291bnQgPT0gbnVsbCl7XG4gICAgICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmFkTnVtW2lkXSA9IDA7XG4gICAgICAgICAgICAgICAgICAgICAgICB2aWRlb0NvdW50ID0gMDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB2aWRlb0NvdW50ICsrO1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmFkTnVtW2lkXSA9IHZpZGVvQ291bnQ7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci53cml0ZURhdGEoKTtcbiAgICAgICAgICAgICAgICAgICAgaWYodmlkZW9Db3VudCA+PSBwYXJhbSl7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLm9uVW5sb2NrKCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0Q29pbnMoLTEsdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVmZW5zaEl0ZW0oKTtcbiAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpPT57XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgdmlkZW9Db3VudDpudW1iZXIgPSBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmFkTnVtW2lkXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHZpZGVvQ291bnQgPT0gbnVsbCl7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5hZE51bVtpZF0gPSAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZpZGVvQ291bnQgPSAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgdmlkZW9Db3VudCArKztcbiAgICAgICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuYWROdW1baWRdID0gdmlkZW9Db3VudDtcbiAgICAgICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci53cml0ZURhdGEoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHZpZGVvQ291bnQgPj0gcGFyYW0pe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMub25VbmxvY2soKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucmVmZW5zaEl0ZW0oKTtcbiAgICAgICAgICAgICAgICAgICAgfSwoKT0+e1xuXG4gICAgICAgICAgICAgICAgICAgIH0sbnVsbCxcIueureeureeureeci+W5v+WRiuino+mUgeS6uueJqVwiKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBvbkJ0blVzZSgpe1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICB0aGlzLm9uVXNlKCk7XG4gICAgfVxuXG4gICAgb25Vc2UoKXtcbiAgICAgICAgbGV0IGN1ck5vZGU6Y2MuTm9kZSA9IHRoaXMucGFnZVZpZXcuZ2V0UGFnZXMoKVt0aGlzLnBhZ2VWaWV3LmdldEN1cnJlbnRQYWdlSW5kZXgoKV07XG4gICAgICAgIGxldCBjcyA9IGN1ck5vZGUuZ2V0Q29tcG9uZW50KHBlb3BsZUFyY2hlcnlSb2xlSXRlbSk7XG4gICAgICAgIGxldCBjRGF0YSA9IGNzLmRhdGE7XG4gICAgICAgIGxldCBpZCA9IGNEYXRhLnJvbGVfaWQ7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5zZXREYXRhKHtjdXJVc2VSb2xlSWQ6aWR9LGZhbHNlKTtcbiAgICAgICAgdGhpcy5yZWZyZW5zaFBhZ2UoKTtcbiAgICAgICAgTzFIRC5lbWl0KFwicGVvcGxlQXJjaGVyeVN0YXJ0UGFnZS5yZWZyZW5zaFJvbGVcIik7XG4gICAgfVxuXG4gICAgb25VcEdyYWRlKCl7XG4gICAgICAgIGxldCBjdXJOb2RlOmNjLk5vZGUgPSB0aGlzLnBhZ2VWaWV3LmdldFBhZ2VzKClbdGhpcy5wYWdlVmlldy5nZXRDdXJyZW50UGFnZUluZGV4KCldO1xuICAgICAgICBsZXQgY3MgPSBjdXJOb2RlLmdldENvbXBvbmVudChwZW9wbGVBcmNoZXJ5Um9sZUl0ZW0pO1xuICAgICAgICBsZXQgY0RhdGEgPSBjcy5kYXRhO1xuICAgICAgICBsZXQgaWQgPSBjRGF0YS5yb2xlX2lkO1xuICAgICAgICBsZXQgc2F2ZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0Um9sZURhdGEoaWQpO1xuICAgICAgICBzYXZlRGF0YS5sZXZlbCsrO1xuICAgICAgICB0aGlzLnJlZnJlbnNoUGFnZSgpO1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIud3JpdGVEYXRhKCk7XG4gICAgfVxuXG4gICAgb25VbmxvY2soKXsgICAgICAgIFxuICAgICAgICBsZXQgY3VyTm9kZTpjYy5Ob2RlID0gdGhpcy5wYWdlVmlldy5nZXRQYWdlcygpW3RoaXMucGFnZVZpZXcuZ2V0Q3VycmVudFBhZ2VJbmRleCgpXTtcbiAgICAgICAgbGV0IGNzID0gY3VyTm9kZS5nZXRDb21wb25lbnQocGVvcGxlQXJjaGVyeVJvbGVJdGVtKTtcbiAgICAgICAgbGV0IGNEYXRhID0gY3MuZGF0YTtcbiAgICAgICAgbGV0IGlkID0gY0RhdGEucm9sZV9pZDtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmFkZE9uZVJvbGUoaWQpO1xuICAgICAgICB0aGlzLnJlZnJlbnNoUGFnZSgpO1xuICAgIH1cblxufVxuIl19