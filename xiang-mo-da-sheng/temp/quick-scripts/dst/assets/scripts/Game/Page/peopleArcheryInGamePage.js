
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/peopleArcheryInGamePage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd32ccVW1KpClr14GgYfy05L', 'peopleArcheryInGamePage');
// scripts/Game/Page/peopleArcheryInGamePage.ts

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
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var InGamePage_1 = require("./InGamePage");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcheryInGamePage = /** @class */ (function (_super) {
    __extends(peopleArcheryInGamePage, _super);
    function peopleArcheryInGamePage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lb_atkAddition = null;
        _this.lb_schedule = null;
        _this.titleNode = null;
        _this.weaponItem = null;
        _this.weaponContent = null;
        _this.canSynthSpf = null;
        _this.noSynthSpf = null;
        _this.level = null;
        return _this;
    }
    peopleArcheryInGamePage.prototype.start = function () {
        var _this = this;
        this.scheduleOnce(function () {
            cc.tween(_this.titleNode).to(1, { opacity: 0 }).start();
        }, 3);
        this.tipBtn.active = false;
        this.tipsShow.string = this.tipsShow.string.replace("x", (gameEngine_1.default.getManagers().peopleArcheryManager.getData().curInfinityLevel + 1).toString());
    };
    peopleArcheryInGamePage.prototype.bindLevel = function (level) {
        this.level = level;
        this.refrenshAdditionLb();
    };
    peopleArcheryInGamePage.prototype.refrenshAdditionLb = function () {
        var _a;
        var atkAddition = ((_a = this === null || this === void 0 ? void 0 : this.level) === null || _a === void 0 ? void 0 : _a.peopleArcheryData["video_atk_num"]) || 0;
        this.lb_atkAddition.string = "+" + atkAddition;
    };
    peopleArcheryInGamePage.prototype.onBtnAtkAddition = function () {
        var _this = this;
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
            gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
            var atkAddition = this.level.role.atk;
            this.level.parseDataAddPeople({ param_type: "1", option_param: atkAddition });
        }
        else {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                var atkAddition = _this.level.role.atk;
                _this.level.parseDataAddPeople({ param_type: "1", option_param: atkAddition });
            }, function () {
            }, null, "看广告加双倍攻击");
        }
    };
    peopleArcheryInGamePage.prototype.onBtnHpAddition = function () {
        var _this = this;
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
            gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
            var hpAddition = this.level.role.hp;
            var maxHpAddition = this.level.role.maxHp;
            this.level.role.maxHp = maxHpAddition * 2;
            this.level.role.hp = hpAddition * 2;
            this.level.roleAddParamLb({ param_type: "0", option_param: hpAddition, additionFlag: false });
        }
        else {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                var hpAddition = _this.level.role.hp;
                var maxHpAddition = _this.level.role.maxHp;
                _this.level.role.maxHp = maxHpAddition * 2;
                _this.level.role.hp = hpAddition * 2;
                _this.level.roleAddParamLb({ param_type: "0", option_param: hpAddition, additionFlag: false });
            }, function () {
            }, null, "看广告加双倍血量");
        }
    };
    peopleArcheryInGamePage.prototype.onBtnExit = function () {
        return __awaiter(this, void 0, void 0, function () {
            var Prams, page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
                        Prams = {
                            mode: this.m_mode,
                        };
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_EXIT_PAGE, Prams)];
                    case 1:
                        page = _a.sent();
                        page.bindLevel(this.level);
                        return [2 /*return*/];
                }
            });
        });
    };
    peopleArcheryInGamePage.prototype.refrenshScedule = function () {
        this.lb_schedule.string = this.level ? (this.level.curWave / this.level.maxWave * 100).toFixed(1) + "%" : "0%";
    };
    peopleArcheryInGamePage.prototype.update = function (dt) {
        this.refrenshScedule();
    };
    peopleArcheryInGamePage.prototype.refrenshWeaponContent = function () {
        var _this = this;
        var weapons = this.level.role.getWeapons();
        var noRepeatAry = [];
        for (var _i = 0, weapons_1 = weapons; _i < weapons_1.length; _i++) {
            var weapon = weapons_1[_i];
            if (!noRepeatAry.includes(weapon)) {
                noRepeatAry.push(weapon);
            }
        }
        var needCount = noRepeatAry.length - this.weaponContent.childrenCount;
        for (var i = 0; i < needCount; i++) {
            var item = cc.instantiate(this.weaponItem);
            item.active = true;
            item.setParent(this.weaponContent);
            item.setPosition(cc.v2(0, 0));
        }
        var numAry = new Array(noRepeatAry.length).fill(0);
        weapons.forEach(function (weaponId) {
            var index = noRepeatAry.indexOf(weaponId);
            if (index != -1) {
                numAry[index]++;
            }
        });
        this.weaponContent.children.forEach(function (item, index) {
            // let lbWeaponName:cc.Label = item.getChildByName("lbName").getComponent(cc.Label);
            var weaponData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, noRepeatAry[index]);
            var iconPath = weaponData["icon_path"];
            var sp = item.getChildByName("icon").getComponent(cc.Sprite);
            MainRoot_1.default.LevelSystem.getOneTypeBundle(_this.level.getLevelInfo().levelType).load("selectWeapon/" + iconPath, cc.SpriteFrame, function (err, spf) {
                if (err) {
                    console.log("加载道具icon失败", err);
                    return;
                }
                sp.spriteFrame = spf;
            });
            var bgSp = item.getChildByName("bg").getComponent(cc.Sprite);
            bgSp.spriteFrame = weaponData["arise_flag"] == "0" ? _this.canSynthSpf : _this.noSynthSpf;
            var effectNode = item.getChildByName("effect");
            effectNode.active = weaponData["arise_flag"] == "0";
            // let tween = cc.tween(effectNode).to(5,{angle:360}).call(()=>{
            //     effectNode.angle = 0;
            // });
            // cc.tween(effectNode).repeatForever(tween).start();
            // lbWeaponName.string = name;
            var lbWeaponNum = item.getChildByName("lbNum").getComponent(cc.Label);
            lbWeaponNum.string = "\u00D7" + numAry[index];
        });
    };
    __decorate([
        property({ type: cc.Label, tooltip: "加攻击按钮" })
    ], peopleArcheryInGamePage.prototype, "lb_atkAddition", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "进度文本" })
    ], peopleArcheryInGamePage.prototype, "lb_schedule", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "titleNode" })
    ], peopleArcheryInGamePage.prototype, "titleNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "武器item" })
    ], peopleArcheryInGamePage.prototype, "weaponItem", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "武器content" })
    ], peopleArcheryInGamePage.prototype, "weaponContent", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "可以合成的背景图片" })
    ], peopleArcheryInGamePage.prototype, "canSynthSpf", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "不可以合成的背景图片" })
    ], peopleArcheryInGamePage.prototype, "noSynthSpf", void 0);
    peopleArcheryInGamePage = __decorate([
        ccclass
    ], peopleArcheryInGamePage);
    return peopleArcheryInGamePage;
}(InGamePage_1.default));
exports.default = peopleArcheryInGamePage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxccGVvcGxlQXJjaGVyeUluR2FtZVBhZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdURBQTBEO0FBQzFELDhEQUE2RDtBQUs3RCxnQ0FBK0I7QUFFL0Isd0NBQW1DO0FBQ25DLDJDQUFzQztBQUVoQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFxRCwyQ0FBVTtJQUEvRDtRQUFBLHFFQXFKQztRQWxKRyxvQkFBYyxHQUFZLElBQUksQ0FBQztRQUcvQixpQkFBVyxHQUFZLElBQUksQ0FBQztRQUc1QixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBR3pCLGdCQUFVLEdBQVcsSUFBSSxDQUFDO1FBRzFCLG1CQUFhLEdBQVcsSUFBSSxDQUFDO1FBRzdCLGlCQUFXLEdBQWtCLElBQUksQ0FBQztRQUdsQyxnQkFBVSxHQUFrQixJQUFJLENBQUM7UUFFakMsV0FBSyxHQUF1QixJQUFJLENBQUM7O0lBOEhyQyxDQUFDO0lBNUhHLHVDQUFLLEdBQUw7UUFBQSxpQkFPQztRQU5HLElBQUksQ0FBQyxZQUFZLENBQUM7WUFDZCxFQUFFLENBQUMsS0FBSyxDQUFDLEtBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFDLEVBQUMsT0FBTyxFQUFDLENBQUMsRUFBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7UUFDdkQsQ0FBQyxFQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ0wsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBRTNCLElBQUksQ0FBQyxRQUFRLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FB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O0lBRzFCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLFdBQVcsRUFBQyxDQUFDO2tFQUNoQjtJQUc3QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxXQUFXLEVBQUMsQ0FBQztnRUFDWDtJQUdsQztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxZQUFZLEVBQUMsQ0FBQzsrREFDYjtJQXJCaEIsdUJBQXVCO1FBRDNDLE9BQU87T0FDYSx1QkFBdUIsQ0FxSjNDO0lBQUQsOEJBQUM7Q0FySkQsQUFxSkMsQ0FySm9ELG9CQUFVLEdBcUo5RDtrQkFySm9CLHVCQUF1QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7IG1hbmFnZXJzIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgQ3N2RmlsZUtpbmQgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9saWJzL0NzdkZpbGVLaW5kXCI7XG5pbXBvcnQgQ3N2RGF0YU1hbmFnZSBmcm9tIFwiLi4vLi4vZW5naW5lcy9tYW5hZ2Vycy9Dc3ZEYXRhTWFuYWdlXCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeSBmcm9tIFwiLi4vLi4vbGV2ZWxCdW5kbGVzL2xldmVsX1Blb3BsZUFyY2hlcnkvbGV2ZWxfcGVvcGxlQXJjaGVyeVwiO1xuaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnlfZXhpdFBhZ2UgZnJvbSBcIi4uLy4uL2xldmVsQnVuZGxlcy9sZXZlbF9QZW9wbGVBcmNoZXJ5L3BhZ2UvbGV2ZWxfcGVvcGxlQXJjaGVyeV9leGl0UGFnZVwiO1xuaW1wb3J0IFBhZ2VCYXNlIGZyb20gXCIuLi9CYXNlL1BhZ2VCYXNlXCI7XG5pbXBvcnQgeyBQQUdFIH0gZnJvbSBcIi4uL0VudW1cIjtcbmltcG9ydCB7IElQYWdlUHJhbXNCYXNlIH0gZnJvbSBcIi4uL0ludGVyZmFjZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9NYWluUm9vdFwiO1xuaW1wb3J0IEluR2FtZVBhZ2UgZnJvbSBcIi4vSW5HYW1lUGFnZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHBlb3BsZUFyY2hlcnlJbkdhbWVQYWdlIGV4dGVuZHMgSW5HYW1lUGFnZSB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsdG9vbHRpcDpcIuWKoOaUu+WHu+aMiemSrlwifSlcbiAgICBsYl9hdGtBZGRpdGlvbjpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsdG9vbHRpcDpcIui/m+W6puaWh+acrFwifSlcbiAgICBsYl9zY2hlZHVsZTpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwidGl0bGVOb2RlXCJ9KVxuICAgIHRpdGxlTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLmrablmahpdGVtXCJ9KVxuICAgIHdlYXBvbkl0ZW06Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5q2m5ZmoY29udGVudFwifSlcbiAgICB3ZWFwb25Db250ZW50OmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuWPr+S7peWQiOaIkOeahOiDjOaZr+WbvueJh1wifSlcbiAgICBjYW5TeW50aFNwZjpjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5LiN5Y+v5Lul5ZCI5oiQ55qE6IOM5pmv5Zu+54mHXCJ9KVxuICAgIG5vU3ludGhTcGY6Y2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuXG4gICAgbGV2ZWw6bGV2ZWxfcGVvcGxlQXJjaGVyeSA9IG51bGw7XG5cbiAgICBzdGFydCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCk9PntcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMudGl0bGVOb2RlKS50bygxLHtvcGFjaXR5OjB9KS5zdGFydCgpO1xuICAgICAgICB9LDMpO1xuICAgICAgICB0aGlzLnRpcEJ0bi5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgXG4gICAgICAgIHRoaXMudGlwc1Nob3cuc3RyaW5nID0gdGhpcy50aXBzU2hvdy5zdHJpbmcucmVwbGFjZShcInhcIiwoTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5jdXJJbmZpbml0eUxldmVsICsgMSkudG9TdHJpbmcoKSk7XG4gICAgfVxuXG4gICAgYmluZExldmVsKGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkpe1xuICAgICAgICB0aGlzLmxldmVsID0gbGV2ZWw7XG4gICAgICAgIHRoaXMucmVmcmVuc2hBZGRpdGlvbkxiKCk7XG4gICAgfVxuXG4gICAgcmVmcmVuc2hBZGRpdGlvbkxiKCl7XG4gICAgICAgIGxldCBhdGtBZGRpdGlvbjpudW1iZXIgPSB0aGlzPy5sZXZlbD8ucGVvcGxlQXJjaGVyeURhdGFbXCJ2aWRlb19hdGtfbnVtXCJdIHx8IDA7XG4gICAgICAgIHRoaXMubGJfYXRrQWRkaXRpb24uc3RyaW5nID0gYCske2F0a0FkZGl0aW9ufWA7XG4gICAgfVxuXG4gICAgb25CdG5BdGtBZGRpdGlvbigpe1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRDb2lucygpID4wKXtcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldENvaW5zKC0xLHRydWUpO1xuICAgICAgICAgICAgbGV0IGF0a0FkZGl0aW9uOm51bWJlciA9IHRoaXMubGV2ZWwucm9sZS5hdGs7XG4gICAgICAgICAgICB0aGlzLmxldmVsLnBhcnNlRGF0YUFkZFBlb3BsZSh7cGFyYW1fdHlwZTpcIjFcIixvcHRpb25fcGFyYW06YXRrQWRkaXRpb259KVxuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZCgoKT0+e1xuICAgICAgICAgICAgICAgIGxldCBhdGtBZGRpdGlvbjpudW1iZXIgPSB0aGlzLmxldmVsLnJvbGUuYXRrO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwucGFyc2VEYXRhQWRkUGVvcGxlKHtwYXJhbV90eXBlOlwiMVwiLG9wdGlvbl9wYXJhbTphdGtBZGRpdGlvbn0pXG4gICAgICAgICAgICB9LCgpPT57XG5cbiAgICAgICAgICAgIH0sbnVsbCxcIueci+W5v+WRiuWKoOWPjOWAjeaUu+WHu1wiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQnRuSHBBZGRpdGlvbigpe1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRDb2lucygpID4wKXtcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldENvaW5zKC0xLHRydWUpO1xuICAgICAgICAgICAgbGV0IGhwQWRkaXRpb246bnVtYmVyID0gdGhpcy5sZXZlbC5yb2xlLmhwO1xuICAgICAgICAgICAgbGV0IG1heEhwQWRkaXRpb246bnVtYmVyID0gdGhpcy5sZXZlbC5yb2xlLm1heEhwO1xuICAgICAgICAgICAgdGhpcy5sZXZlbC5yb2xlLm1heEhwID0gbWF4SHBBZGRpdGlvbiAqIDI7XG4gICAgICAgICAgICB0aGlzLmxldmVsLnJvbGUuaHAgPSBocEFkZGl0aW9uICogMjtcbiAgICAgICAgICAgIHRoaXMubGV2ZWwucm9sZUFkZFBhcmFtTGIoe3BhcmFtX3R5cGU6XCIwXCIsb3B0aW9uX3BhcmFtOmhwQWRkaXRpb24sYWRkaXRpb25GbGFnOmZhbHNlfSk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpPT57XG4gICAgICAgICAgICAgICAgbGV0IGhwQWRkaXRpb246bnVtYmVyID0gdGhpcy5sZXZlbC5yb2xlLmhwO1xuICAgICAgICAgICAgICAgIGxldCBtYXhIcEFkZGl0aW9uOm51bWJlciA9IHRoaXMubGV2ZWwucm9sZS5tYXhIcDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsLnJvbGUubWF4SHAgPSBtYXhIcEFkZGl0aW9uICogMjtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsLnJvbGUuaHAgPSBocEFkZGl0aW9uICogMjtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsLnJvbGVBZGRQYXJhbUxiKHtwYXJhbV90eXBlOlwiMFwiLG9wdGlvbl9wYXJhbTpocEFkZGl0aW9uLGFkZGl0aW9uRmxhZzpmYWxzZX0pO1xuICAgICAgICAgICAgfSwoKT0+e1xuXG4gICAgICAgICAgICB9LG51bGwsXCLnnIvlub/lkYrliqDlj4zlgI3ooYDph49cIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhc3luYyBvbkJ0bkV4aXQoKXtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcIm1haW5Tb3VuZC9hbk5pdVwiKTtcbiAgICAgICAgbGV0IFByYW1zOiBJUGFnZVByYW1zQmFzZSA9IHtcbiAgICAgICAgICAgIG1vZGU6IHRoaXMubV9tb2RlLFxuICAgICAgICB9XG4gICAgICAgIGxldCBwYWdlID0gYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5QRU9QTEVfQVJDSEVSWV9FWElUX1BBR0UsUHJhbXMpO1xuICAgICAgICAocGFnZSBhcyBsZXZlbF9wZW9wbGVBcmNoZXJ5X2V4aXRQYWdlKS5iaW5kTGV2ZWwodGhpcy5sZXZlbCk7XG4gICAgfVxuXG4gICAgcmVmcmVuc2hTY2VkdWxlKCl7XG4gICAgICAgIHRoaXMubGJfc2NoZWR1bGUuc3RyaW5nID0gdGhpcy5sZXZlbCA/IGAkeyAodGhpcy5sZXZlbC5jdXJXYXZlIC8gdGhpcy5sZXZlbC5tYXhXYXZlICogMTAwKS50b0ZpeGVkKDEpfSVgIDpcIjAlXCI7XG4gICAgfVxuXG4gICAgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5yZWZyZW5zaFNjZWR1bGUoKTsgICAgXG4gICAgfVxuXG4gICAgcmVmcmVuc2hXZWFwb25Db250ZW50KCl7XG4gICAgICAgIGxldCB3ZWFwb25zID0gdGhpcy5sZXZlbC5yb2xlLmdldFdlYXBvbnMoKTtcbiAgICAgICAgbGV0IG5vUmVwZWF0QXJ5OnN0cmluZ1tdID0gW107XG4gICAgICAgIGZvcihsZXQgd2VhcG9uIG9mIHdlYXBvbnMpe1xuICAgICAgICAgICAgaWYoIW5vUmVwZWF0QXJ5LmluY2x1ZGVzKHdlYXBvbikpe1xuICAgICAgICAgICAgICAgIG5vUmVwZWF0QXJ5LnB1c2god2VhcG9uKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBsZXQgbmVlZENvdW50Om51bWJlciA9IG5vUmVwZWF0QXJ5Lmxlbmd0aCAtIHRoaXMud2VhcG9uQ29udGVudC5jaGlsZHJlbkNvdW50O1xuICAgICAgICBmb3IobGV0IGkgPSAwO2k8bmVlZENvdW50O2krKyl7XG4gICAgICAgICAgICBsZXQgaXRlbTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy53ZWFwb25JdGVtKTtcbiAgICAgICAgICAgIGl0ZW0uYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIGl0ZW0uc2V0UGFyZW50KHRoaXMud2VhcG9uQ29udGVudCk7XG4gICAgICAgICAgICBpdGVtLnNldFBvc2l0aW9uKGNjLnYyKDAsMCkpO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IG51bUFyeTpudW1iZXJbXSA9IG5ldyBBcnJheTxudW1iZXI+KG5vUmVwZWF0QXJ5Lmxlbmd0aCkuZmlsbCgwKTtcbiAgICAgICAgd2VhcG9ucy5mb3JFYWNoKCh3ZWFwb25JZDpzdHJpbmcpPT57XG4gICAgICAgICAgICBsZXQgaW5kZXggPSBub1JlcGVhdEFyeS5pbmRleE9mKHdlYXBvbklkKTtcbiAgICAgICAgICAgIGlmKGluZGV4IT0gLTEpe1xuICAgICAgICAgICAgICAgIG51bUFyeVtpbmRleF0rKztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy53ZWFwb25Db250ZW50LmNoaWxkcmVuLmZvckVhY2goKGl0ZW06Y2MuTm9kZSxpbmRleDpudW1iZXIpPT57XG4gICAgICAgICAgICAvLyBsZXQgbGJXZWFwb25OYW1lOmNjLkxhYmVsID0gaXRlbS5nZXRDaGlsZEJ5TmFtZShcImxiTmFtZVwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICAgICAgbGV0IHdlYXBvbkRhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5TWFnaWNXZWFwb24sbm9SZXBlYXRBcnlbaW5kZXhdKTtcbiAgICAgICAgICAgIGxldCBpY29uUGF0aDpzdHJpbmcgPSB3ZWFwb25EYXRhW1wiaWNvbl9wYXRoXCJdO1xuICAgICAgICAgICAgbGV0IHNwOmNjLlNwcml0ZSA9IGl0ZW0uZ2V0Q2hpbGRCeU5hbWUoXCJpY29uXCIpLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uZ2V0T25lVHlwZUJ1bmRsZSh0aGlzLmxldmVsLmdldExldmVsSW5mbygpLmxldmVsVHlwZSkubG9hZChgc2VsZWN0V2VhcG9uLyR7aWNvblBhdGh9YCxjYy5TcHJpdGVGcmFtZSwoZXJyLHNwZjpjYy5TcHJpdGVGcmFtZSk9PntcbiAgICAgICAgICAgICAgICBpZihlcnIpe1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWKoOi9vemBk+WFt2ljb27lpLHotKVcIixlcnIpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHNwLnNwcml0ZUZyYW1lID0gc3BmO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBsZXQgYmdTcDpjYy5TcHJpdGUgPSBpdGVtLmdldENoaWxkQnlOYW1lKFwiYmdcIikuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgICAgICBiZ1NwLnNwcml0ZUZyYW1lID0gd2VhcG9uRGF0YVtcImFyaXNlX2ZsYWdcIl0gPT0gXCIwXCIgPyB0aGlzLmNhblN5bnRoU3BmIDogdGhpcy5ub1N5bnRoU3BmO1xuICAgICAgICAgICAgbGV0IGVmZmVjdE5vZGU6Y2MuTm9kZSA9IGl0ZW0uZ2V0Q2hpbGRCeU5hbWUoXCJlZmZlY3RcIik7XG4gICAgICAgICAgICBlZmZlY3ROb2RlLmFjdGl2ZSA9IHdlYXBvbkRhdGFbXCJhcmlzZV9mbGFnXCJdID09IFwiMFwiO1xuICAgICAgICAgICAgLy8gbGV0IHR3ZWVuID0gY2MudHdlZW4oZWZmZWN0Tm9kZSkudG8oNSx7YW5nbGU6MzYwfSkuY2FsbCgoKT0+e1xuICAgICAgICAgICAgLy8gICAgIGVmZmVjdE5vZGUuYW5nbGUgPSAwO1xuICAgICAgICAgICAgLy8gfSk7XG4gICAgICAgICAgICAvLyBjYy50d2VlbihlZmZlY3ROb2RlKS5yZXBlYXRGb3JldmVyKHR3ZWVuKS5zdGFydCgpO1xuICAgICAgICAgICAgLy8gbGJXZWFwb25OYW1lLnN0cmluZyA9IG5hbWU7XG4gICAgICAgICAgICBsZXQgbGJXZWFwb25OdW06Y2MuTGFiZWwgPSBpdGVtLmdldENoaWxkQnlOYW1lKFwibGJOdW1cIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgICAgIGxiV2VhcG9uTnVtLnN0cmluZyA9IGDDlyR7bnVtQXJ5W2luZGV4XX1gO1xuICAgICAgICB9KTtcbiAgICB9XG5cbn1cbiJdfQ==