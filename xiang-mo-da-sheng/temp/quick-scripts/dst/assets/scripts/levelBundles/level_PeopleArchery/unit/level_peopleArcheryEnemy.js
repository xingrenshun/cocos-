
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryEnemy.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '02645fwJK1Lf6P9HaJSoTW3', 'level_peopleArcheryEnemy');
// scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryEnemy.ts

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
var gameEngine_1 = require("../../../engines/gameEngine");
var CsvFileKind_1 = require("../../../engines/libs/CsvFileKind");
var data_control_1 = require("../../../engines/libs/data_control");
var level_PeopleArcheryUnitBase_1 = require("../base/level_PeopleArcheryUnitBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArcheryEnemy = /** @class */ (function (_super) {
    __extends(level_peopleArcheryEnemy, _super);
    function level_peopleArcheryEnemy() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbHp = null;
        _this.roleSp = null;
        _this.shadowSp = null;
        _this.pedestalSp = null;
        _this.smallSps = [];
        _this.bigSps = [];
        _this.pedestalSps = [];
        _this.shadowSps = [];
        _this.hurtSp = null;
        _this.hurtSps = [];
        _this.hpNode = null;
        _this.hurtEffect = null;
        _this.xianSps = [];
        _this.moSps = [];
        _this.bossCloud = null;
        _this.normalCloud = null;
        _this.bossBg = null;
        _this.bossStar = null;
        _this.waveData = null;
        _this.lastWaveFlag = false;
        /**怪物类型 */
        _this.enemyType = 0;
        return _this;
    }
    Object.defineProperty(level_peopleArcheryEnemy.prototype, "hp", {
        /**获取当前血量 */
        get: function () { return this._hp; },
        /**设置当前血量 */
        set: function (hp) {
            hp = Math.floor(hp);
            this._hp = hp;
            this.lbHp.string = hp.toString();
        },
        enumerable: false,
        configurable: true
    });
    /**绑定类型  0是大怪 1是中怪 2是小怪 */
    level_peopleArcheryEnemy.prototype.bindType = function (type, lastWaveFlag, waveData) {
        this.enemyType = type;
        this.lastWaveFlag = lastWaveFlag;
        this.waveData = waveData;
        this.refrenshSize();
    };
    level_peopleArcheryEnemy.prototype.refrenshSize = function () {
        switch (this.enemyType) {
            case 0: {
                this.bossCloud.active = true;
                this.bossBg.active = true;
                this.bossStar.active = true;
                this.normalCloud.active = false;
                this.roleSp.spriteFrame = data_control_1.default.getRandItemOfArray(this.bigSps);
                this.pedestalSp.spriteFrame = this.pedestalSps[0];
                this.shadowSp.spriteFrame = this.shadowSps[0];
                var nCollider = this.node.getComponent(cc.BoxCollider);
                nCollider.size = cc.size(600, 150);
                this.hpNode.y = -100;
                break;
            }
            default: {
                if (this.enemyType == 1) {
                    this.pedestalSp.spriteFrame = this.pedestalSps[0];
                    var nCollider = this.node.getComponent(cc.BoxCollider);
                    nCollider.size = cc.size(600, 150);
                    this.hpNode.y = -100;
                    this.bossCloud.active = true;
                    this.bossBg.active = true;
                    this.bossStar.active = true;
                    this.normalCloud.active = false;
                }
                else {
                    this.pedestalSp.spriteFrame = this.pedestalSps[1];
                    this.roleSp.node.scale = this.roleSp.node.scale * 0.8;
                    // this.pedestalSp.node.scale = this.pedestalSp.node.scale * 0.8;
                    this.hurtSp.node.scale = this.hurtSp.node.scale * 0.8;
                    this.bossCloud.active = false;
                    this.normalCloud.active = true;
                    this.bossStar.active = false;
                    this.bossBg.active = false;
                }
                this.shadowSp.spriteFrame = this.shadowSps[1];
                this.roleSp.spriteFrame = this.smallSps[this.enemyType - 1];
                this.hurtSp.spriteFrame = this.hurtSps[this.enemyType - 1];
                this.hpNode.y = 20;
                break;
            }
        }
    };
    level_peopleArcheryEnemy.prototype.update = function (dt) {
        _super.prototype.update.call(this, dt);
        if (this.level.gamePauseFlag) {
            return;
        }
        var moveDis = this.level.getRoleMoveSpd() * dt;
        this.node.y -= moveDis;
        this.autoDeath();
    };
    level_peopleArcheryEnemy.prototype.unitBeHurt = function (atk, atkType, criticalFlag) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (!this.isDeath) {
                    this.level.damage += atk;
                    this.beHurtEffect();
                    return [2 /*return*/, _super.prototype.unitBeHurt.call(this, atk, atkType, criticalFlag)];
                }
                return [2 /*return*/];
            });
        });
    };
    level_peopleArcheryEnemy.prototype.beHurtEffect = function () {
        var randX = data_control_1.default.getRandNumberOfArrayTwo([-100, 100]);
        var randY = data_control_1.default.getRandNumberOfArrayTwo([0, 200]);
        var node = cc.instantiate(this.hurtEffect);
        node.active = true;
        node.setParent(this.node);
        node.setPosition(randX, randY);
        var roleProfile = this.level.role.profile;
        var spAry = [];
        switch (roleProfile) {
            case "0":
            case "1": {
                spAry = this.xianSps;
                break;
            }
            case "2": {
                spAry = this.moSps;
                break;
            }
        }
        var randSp = data_control_1.default.getRandItemOfArray(spAry);
        node.getComponent(cc.Sprite).spriteFrame = randSp;
        cc.tween(node).delay(0.2).to(0.5, { opacity: 0 }).call(function () {
            node.destroy();
            node.removeFromParent();
        }).start();
    };
    level_peopleArcheryEnemy.prototype.unitDeath = function () {
        return __awaiter(this, void 0, void 0, function () {
            var boxTypeId, boxdata, dropType, datas, i, drop, data, bossDeathRevitalizePercent, maxHp, addition, data, bossDeathRevitalizePercent, maxHp, addition, data;
            return __generator(this, function (_a) {
                switch (this.enemyType) {
                    case 0: {
                        gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/Boss");
                        boxTypeId = this.waveData.boss_drop_type;
                        boxdata = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryBox, boxTypeId);
                        dropType = boxdata["drop_type"].split("&");
                        datas = [];
                        for (i = 0; i < dropType.length; i++) {
                            drop = dropType[i];
                            data = this.level.getOptions(drop, 1);
                            datas.push(data[0]);
                        }
                        // this.level.openBoxPage(datas,this.lastWaveFlag);
                        if (this.lastWaveFlag) {
                            // 打开获得修为界面
                            this.level.openMoneyPage();
                        }
                        else {
                            this.level.openRouGePage();
                        }
                        bossDeathRevitalizePercent = this.level.role.bossDeathRevitalizePercent;
                        if (bossDeathRevitalizePercent > 0) {
                            maxHp = this.level.role.maxHp;
                            addition = maxHp * bossDeathRevitalizePercent;
                            data = { param_type: "0", option_param: addition, reCoverMaxHp: "0" };
                            this.level.parseDataAddPeople(data);
                        }
                        this.level.role.showTitle("2");
                        break;
                    }
                    case 1: {
                        this.level.openRouGePage();
                        bossDeathRevitalizePercent = this.level.role.bossDeathRevitalizePercent;
                        if (bossDeathRevitalizePercent > 0) {
                            maxHp = this.level.role.maxHp;
                            addition = maxHp * bossDeathRevitalizePercent;
                            data = { param_type: "0", option_param: addition, reCoverMaxHp: "0" };
                            this.level.parseDataAddPeople(data);
                        }
                        break;
                    }
                    default: {
                        this.level.createOneBox(this);
                        break;
                    }
                }
                this.level.killCount++;
                this.level.killOneEnemy(this.enemyType);
                _super.prototype.unitDeath.call(this);
                return [2 /*return*/];
            });
        });
    };
    level_peopleArcheryEnemy.prototype.unitBeHurtAni = function () {
        return __awaiter(this, void 0, void 0, function () {
            var width, once;
            return __generator(this, function (_a) {
                width = 4;
                cc.Tween.stopAllByTarget(this.roleSp.node);
                this.roleSp.node.x = 0;
                this.roleSp.node.y = 15;
                once = cc.tween(this.roleSp.node)
                    .by(0.02, { x: width, y: width })
                    .by(0.02, { x: 0, y: -width })
                    .by(0.02, { x: -width, y: -width })
                    .by(0.02, { x: -width, y: 0 })
                    .by(0.02, { x: 0, y: width })
                    .by(0.02, { x: width, y: 0 });
                cc.tween(this.roleSp.node)
                    .then(once)
                    .start();
                return [2 /*return*/];
            });
        });
    };
    level_peopleArcheryEnemy.prototype.redSharkAni = function () {
        var _this = this;
        cc.Tween.stopAllByTarget(this.hurtSp.node);
        this.hurtSp.node.active = true;
        cc.tween(this.hurtSp.node)
            .delay(0.2)
            .call(function () {
            _this.hurtSp.node.active = false;
        })
            .start();
    };
    __decorate([
        property({ type: cc.Label, tooltip: "血量文本" })
    ], level_peopleArcheryEnemy.prototype, "lbHp", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "角色图标" })
    ], level_peopleArcheryEnemy.prototype, "roleSp", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "影子图标" })
    ], level_peopleArcheryEnemy.prototype, "shadowSp", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "底座图标" })
    ], level_peopleArcheryEnemy.prototype, "pedestalSp", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "小怪图片" })
    ], level_peopleArcheryEnemy.prototype, "smallSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "大怪图片" })
    ], level_peopleArcheryEnemy.prototype, "bigSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "底座图片" })
    ], level_peopleArcheryEnemy.prototype, "pedestalSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "影子图片" })
    ], level_peopleArcheryEnemy.prototype, "shadowSps", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "受伤图片" })
    ], level_peopleArcheryEnemy.prototype, "hurtSp", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "受伤图片" })
    ], level_peopleArcheryEnemy.prototype, "hurtSps", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "血量节点" })
    ], level_peopleArcheryEnemy.prototype, "hpNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "受击节点" })
    ], level_peopleArcheryEnemy.prototype, "hurtEffect", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "仙的受击" })
    ], level_peopleArcheryEnemy.prototype, "xianSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "魔的受击" })
    ], level_peopleArcheryEnemy.prototype, "moSps", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "boss的云" })
    ], level_peopleArcheryEnemy.prototype, "bossCloud", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "普通的云" })
    ], level_peopleArcheryEnemy.prototype, "normalCloud", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "boss背景" })
    ], level_peopleArcheryEnemy.prototype, "bossBg", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "boss星星" })
    ], level_peopleArcheryEnemy.prototype, "bossStar", void 0);
    level_peopleArcheryEnemy = __decorate([
        ccclass
    ], level_peopleArcheryEnemy);
    return level_peopleArcheryEnemy;
}(level_PeopleArcheryUnitBase_1.default));
exports.default = level_peopleArcheryEnemy;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFx1bml0XFxsZXZlbF9wZW9wbGVBcmNoZXJ5RW5lbXkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsMERBQStDO0FBQy9DLGlFQUFnRTtBQUNoRSxtRUFBOEQ7QUFFOUQsbUZBQThFO0FBRXhFLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXNELDRDQUEyQjtJQUFqRjtRQUFBLHFFQThQQztRQTNQRyxVQUFJLEdBQVksSUFBSSxDQUFDO1FBR3JCLFlBQU0sR0FBYSxJQUFJLENBQUM7UUFHeEIsY0FBUSxHQUFhLElBQUksQ0FBQztRQUcxQixnQkFBVSxHQUFhLElBQUksQ0FBQztRQUc1QixjQUFRLEdBQW9CLEVBQUUsQ0FBQztRQUcvQixZQUFNLEdBQW9CLEVBQUUsQ0FBQztRQUc3QixpQkFBVyxHQUFvQixFQUFFLENBQUM7UUFHbEMsZUFBUyxHQUFvQixFQUFFLENBQUM7UUFHaEMsWUFBTSxHQUFhLElBQUksQ0FBQztRQUd4QixhQUFPLEdBQW9CLEVBQUUsQ0FBQztRQUc5QixZQUFNLEdBQVcsSUFBSSxDQUFDO1FBR3RCLGdCQUFVLEdBQVcsSUFBSSxDQUFDO1FBRzFCLGFBQU8sR0FBb0IsRUFBRSxDQUFDO1FBRzlCLFdBQUssR0FBb0IsRUFBRSxDQUFDO1FBRzVCLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFHekIsaUJBQVcsR0FBVyxJQUFJLENBQUM7UUFHM0IsWUFBTSxHQUFXLElBQUksQ0FBQztRQUd0QixjQUFRLEdBQVcsSUFBSSxDQUFDO1FBRXhCLGNBQVEsR0FBTyxJQUFJLENBQUM7UUFXcEIsa0JBQVksR0FBVyxLQUFLLENBQUM7UUFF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bXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgeyBDc3ZGaWxlS2luZCB9IGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2xpYnMvQ3N2RmlsZUtpbmRcIjtcbmltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvbGlicy9kYXRhX2NvbnRyb2xcIjtcbmltcG9ydCBDc3ZEYXRhTWFuYWdlIGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL21hbmFnZXJzL0NzdkRhdGFNYW5hZ2VcIjtcbmltcG9ydCBsZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2UgZnJvbSBcIi4uL2Jhc2UvbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxfcGVvcGxlQXJjaGVyeUVuZW15IGV4dGVuZHMgbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi6KGA6YeP5paH5pysXCJ9KVxuICAgIGxiSHA6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZSx0b29sdGlwOlwi6KeS6Imy5Zu+5qCHXCJ9KVxuICAgIHJvbGVTcDpjYy5TcHJpdGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZSx0b29sdGlwOlwi5b2x5a2Q5Zu+5qCHXCJ9KVxuICAgIHNoYWRvd1NwOmNjLlNwcml0ZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlLHRvb2x0aXA6XCLlupXluqflm77moIdcIn0pXG4gICAgcGVkZXN0YWxTcDpjYy5TcHJpdGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLlsI/mgKrlm77niYdcIn0pXG4gICAgc21hbGxTcHM6Y2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLlpKfmgKrlm77niYdcIn0pXG4gICAgYmlnU3BzOmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5bqV5bqn5Zu+54mHXCJ9KVxuICAgIHBlZGVzdGFsU3BzOmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5b2x5a2Q5Zu+54mHXCJ9KVxuICAgIHNoYWRvd1NwczpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlLHRvb2x0aXA6XCLlj5fkvKTlm77niYdcIn0pXG4gICAgaHVydFNwOmNjLlNwcml0ZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIuWPl+S8pOWbvueJh1wifSlcbiAgICBodXJ0U3BzOmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLooYDph4/oioLngrlcIn0pXG4gICAgaHBOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuWPl+WHu+iKgueCuVwifSlcbiAgICBodXJ0RWZmZWN0OmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLku5nnmoTlj5flh7tcIn0pXG4gICAgeGlhblNwczpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIumtlOeahOWPl+WHu1wifSlcbiAgICBtb1NwczpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwiYm9zc+eahOS6kVwifSlcbiAgICBib3NzQ2xvdWQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5pmu6YCa55qE5LqRXCJ9KVxuICAgIG5vcm1hbENsb3VkOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcImJvc3Pog4zmma9cIn0pXG4gICAgYm9zc0JnOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcImJvc3PmmJ/mmJ9cIn0pXG4gICAgYm9zc1N0YXI6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICB3YXZlRGF0YTphbnkgPSBudWxsO1xuXG4gICAgLyoq6I635Y+W5b2T5YmN6KGA6YePICovXG4gICAgZ2V0IGhwKCkge3JldHVybiB0aGlzLl9ocDt9XG4gICAgLyoq6K6+572u5b2T5YmN6KGA6YePICovXG4gICAgc2V0IGhwKGhwOm51bWJlcil7XG4gICAgICAgIGhwID0gTWF0aC5mbG9vcihocCk7XG4gICAgICAgIHRoaXMuX2hwID0gaHA7XG4gICAgICAgIHRoaXMubGJIcC5zdHJpbmcgPSBocC50b1N0cmluZygpO1xuICAgIH1cblxuICAgIGxhc3RXYXZlRmxhZzpib29sZWFuID0gZmFsc2U7XG5cbiAgICAvKirmgKrniannsbvlnosgKi9cbiAgICBlbmVteVR5cGU6bnVtYmVyID0gMDtcblxuICAgIC8qKue7keWumuexu+WeiyAgMOaYr+Wkp+aAqiAx5piv5Lit5oCqIDLmmK/lsI/mgKogKi9cbiAgICBiaW5kVHlwZSh0eXBlOm51bWJlcixsYXN0V2F2ZUZsYWc6Ym9vbGVhbix3YXZlRGF0YTphbnkpe1xuICAgICAgICB0aGlzLmVuZW15VHlwZSA9IHR5cGU7XG4gICAgICAgIHRoaXMubGFzdFdhdmVGbGFnID0gbGFzdFdhdmVGbGFnO1xuICAgICAgICB0aGlzLndhdmVEYXRhID0gd2F2ZURhdGE7XG4gICAgICAgIHRoaXMucmVmcmVuc2hTaXplKCk7XG4gICAgfSAgICBcblxuICAgIHJlZnJlbnNoU2l6ZSgpe1xuICAgICAgICBzd2l0Y2godGhpcy5lbmVteVR5cGUpe1xuICAgICAgICAgICAgY2FzZSAwOntcbiAgICAgICAgICAgICAgICB0aGlzLmJvc3NDbG91ZC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMuYm9zc0JnLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgdGhpcy5ib3NzU3Rhci5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMubm9ybWFsQ2xvdWQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgdGhpcy5yb2xlU3Auc3ByaXRlRnJhbWUgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KHRoaXMuYmlnU3BzKTtcbiAgICAgICAgICAgICAgICB0aGlzLnBlZGVzdGFsU3Auc3ByaXRlRnJhbWUgPSB0aGlzLnBlZGVzdGFsU3BzWzBdO1xuICAgICAgICAgICAgICAgIHRoaXMuc2hhZG93U3Auc3ByaXRlRnJhbWUgPSB0aGlzLnNoYWRvd1Nwc1swXTtcbiAgICAgICAgICAgICAgICBsZXQgbkNvbGxpZGVyID0gdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Cb3hDb2xsaWRlcik7XG4gICAgICAgICAgICAgICAgbkNvbGxpZGVyLnNpemUgPSBjYy5zaXplKDYwMCwxNTApO1xuICAgICAgICAgICAgICAgIHRoaXMuaHBOb2RlLnkgPSAtMTAwO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDp7XG4gICAgICAgICAgICAgICAgaWYodGhpcy5lbmVteVR5cGUgPT0gMSl7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucGVkZXN0YWxTcC5zcHJpdGVGcmFtZSA9IHRoaXMucGVkZXN0YWxTcHNbMF07XG4gICAgICAgICAgICAgICAgICAgIGxldCBuQ29sbGlkZXIgPSB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KGNjLkJveENvbGxpZGVyKTtcbiAgICAgICAgICAgICAgICAgICAgbkNvbGxpZGVyLnNpemUgPSBjYy5zaXplKDYwMCwxNTApO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmhwTm9kZS55ID0gLTEwMDtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5ib3NzQ2xvdWQuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5ib3NzQmcuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5ib3NzU3Rhci5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm5vcm1hbENsb3VkLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnBlZGVzdGFsU3Auc3ByaXRlRnJhbWUgPSB0aGlzLnBlZGVzdGFsU3BzWzFdO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnJvbGVTcC5ub2RlLnNjYWxlID0gdGhpcy5yb2xlU3Aubm9kZS5zY2FsZSAqIDAuODtcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhpcy5wZWRlc3RhbFNwLm5vZGUuc2NhbGUgPSB0aGlzLnBlZGVzdGFsU3Aubm9kZS5zY2FsZSAqIDAuODtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5odXJ0U3Aubm9kZS5zY2FsZSA9IHRoaXMuaHVydFNwLm5vZGUuc2NhbGUgKiAwLjg7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuYm9zc0Nsb3VkLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm5vcm1hbENsb3VkLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuYm9zc1N0YXIuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuYm9zc0JnLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLnNoYWRvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy5zaGFkb3dTcHNbMV07XG4gICAgICAgICAgICAgICAgdGhpcy5yb2xlU3Auc3ByaXRlRnJhbWUgPSB0aGlzLnNtYWxsU3BzW3RoaXMuZW5lbXlUeXBlIC0gMV07XG4gICAgICAgICAgICAgICAgdGhpcy5odXJ0U3Auc3ByaXRlRnJhbWUgPXRoaXMuaHVydFNwc1t0aGlzLmVuZW15VHlwZSAtMV07XG4gICAgICAgICAgICAgICAgdGhpcy5ocE5vZGUueSA9IDIwO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgc3VwZXIudXBkYXRlKGR0KTtcbiAgICAgICAgaWYodGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgbW92ZURpcyA9IHRoaXMubGV2ZWwuZ2V0Um9sZU1vdmVTcGQoKSAqIGR0O1xuICAgICAgICB0aGlzLm5vZGUueSAtPSBtb3ZlRGlzO1xuICAgICAgICB0aGlzLmF1dG9EZWF0aCgpO1xuICAgIH1cblxuICAgIGFzeW5jIHVuaXRCZUh1cnQoYXRrOiBudW1iZXIsYXRrVHlwZT86c3RyaW5nLGNyaXRpY2FsRmxhZz86Ym9vbGVhbil7XG4gICAgICAgIGlmKCF0aGlzLmlzRGVhdGgpe1xuICAgICAgICAgICAgdGhpcy5sZXZlbC5kYW1hZ2UgKz0gYXRrO1xuICAgICAgICAgICAgdGhpcy5iZUh1cnRFZmZlY3QoKTtcbiAgICAgICAgICAgIHJldHVybiBzdXBlci51bml0QmVIdXJ0KGF0ayxhdGtUeXBlLGNyaXRpY2FsRmxhZyk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBiZUh1cnRFZmZlY3QoKXtcbiAgICAgICAgbGV0IHJhbmRYOm51bWJlciA9IGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbLTEwMCwxMDBdKTtcbiAgICAgICAgbGV0IHJhbmRZOm51bWJlciA9IGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbMCwyMDBdKTtcbiAgICAgICAgbGV0IG5vZGU6Y2MuTm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuaHVydEVmZmVjdCk7XG4gICAgICAgIG5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgbm9kZS5zZXRQYXJlbnQodGhpcy5ub2RlKTtcbiAgICAgICAgbm9kZS5zZXRQb3NpdGlvbihyYW5kWCxyYW5kWSk7XG4gICAgICAgIGxldCByb2xlUHJvZmlsZTpzdHJpbmcgPSB0aGlzLmxldmVsLnJvbGUucHJvZmlsZTtcbiAgICAgICAgbGV0IHNwQXJ5OmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcbiAgICAgICAgc3dpdGNoKHJvbGVQcm9maWxlKXtcbiAgICAgICAgICAgIGNhc2UgXCIwXCI6XG4gICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICBzcEFyeSA9IHRoaXMueGlhblNwc1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjJcIjp7XG4gICAgICAgICAgICAgICAgc3BBcnkgPSB0aGlzLm1vU3BzO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGxldCByYW5kU3AgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KHNwQXJ5KTtcbiAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKS5zcHJpdGVGcmFtZSA9IHJhbmRTcDtcbiAgICAgICAgY2MudHdlZW4obm9kZSkuZGVsYXkoMC4yKS50bygwLjUse29wYWNpdHk6MH0pLmNhbGwoKCk9PntcbiAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgbm9kZS5yZW1vdmVGcm9tUGFyZW50KCk7XG4gICAgICAgIH0pLnN0YXJ0KCk7XG5cbiAgICB9XG5cbiAgICBhc3luYyB1bml0RGVhdGgoKXtcbiAgICAgICAgc3dpdGNoKHRoaXMuZW5lbXlUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgMDp7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcInBlb3BsZUFyY2hlcnlTb3VuZC9Cb3NzXCIpO1xuICAgICAgICAgICAgICAgIGxldCBib3hUeXBlSWQgPSB0aGlzLndhdmVEYXRhLmJvc3NfZHJvcF90eXBlO1xuICAgICAgICAgICAgICAgIGxldCBib3hkYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeUJveCxib3hUeXBlSWQpO1xuICAgICAgICAgICAgICAgIGxldCBkcm9wVHlwZTpzdHJpbmdbXSA9IGJveGRhdGFbXCJkcm9wX3R5cGVcIl0uc3BsaXQoXCImXCIpO1xuICAgICAgICAgICAgICAgIC8vIOmcgOimgeaJk+W8gOeVjOmdolxuICAgICAgICAgICAgICAgIGxldCBkYXRhczphbnlbXSA9IFtdO1xuICAgICAgICAgICAgICAgIGZvcihsZXQgaSA9IDA7aTxkcm9wVHlwZS5sZW5ndGg7aSsrKXtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGRyb3AgPSBkcm9wVHlwZVtpXTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGRhdGEgPSB0aGlzLmxldmVsLmdldE9wdGlvbnMoZHJvcCwxKTtcbiAgICAgICAgICAgICAgICAgICAgZGF0YXMucHVzaChkYXRhWzBdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5sZXZlbC5vcGVuQm94UGFnZShkYXRhcyx0aGlzLmxhc3RXYXZlRmxhZyk7XG4gICAgICAgICAgICAgICAgaWYodGhpcy5sYXN0V2F2ZUZsYWcpe1xuICAgICAgICAgICAgICAgICAgICAvLyDmiZPlvIDojrflvpfkv67kuLrnlYzpnaJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5vcGVuTW9uZXlQYWdlKCk7XG4gICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwub3BlblJvdUdlUGFnZSgpO1xuICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8g5aaC5p6c6KeS6Imy6ZyA6KaB5Zue6KGAIOWImeiuoeeul+inkuiJsumcgOimgeeahOWbnuihgOmHj1xuICAgICAgICAgICAgICAgIGxldCBib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudDpudW1iZXIgPSB0aGlzLmxldmVsLnJvbGUuYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQ7XG4gICAgICAgICAgICAgICAgaWYoIGJvc3NEZWF0aFJldml0YWxpemVQZXJjZW50ID4gMCl7XG4gICAgICAgICAgICAgICAgICAgIGxldCBtYXhIcDpudW1iZXIgPSB0aGlzLmxldmVsLnJvbGUubWF4SHA7XG4gICAgICAgICAgICAgICAgICAgIGxldCBhZGRpdGlvbjpudW1iZXIgPSBtYXhIcCAqIGJvc3NEZWF0aFJldml0YWxpemVQZXJjZW50O1xuICAgICAgICAgICAgICAgICAgICBsZXQgZGF0YSA9IHtwYXJhbV90eXBlOlwiMFwiLG9wdGlvbl9wYXJhbTphZGRpdGlvbixyZUNvdmVyTWF4SHA6XCIwXCJ9O1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsLnBhcnNlRGF0YUFkZFBlb3BsZShkYXRhKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5yb2xlLnNob3dUaXRsZShcIjJcIik7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIDE6e1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwub3BlblJvdUdlUGFnZSgpO1xuICAgICAgICAgICAgICAgIC8vIOWmguaenOinkuiJsumcgOimgeWbnuihgCDliJnorqHnrpfop5LoibLpnIDopoHnmoTlm57ooYDph49cbiAgICAgICAgICAgICAgICBsZXQgYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQ6bnVtYmVyID0gdGhpcy5sZXZlbC5yb2xlLmJvc3NEZWF0aFJldml0YWxpemVQZXJjZW50O1xuICAgICAgICAgICAgICAgIGlmKCBib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudCA+IDApe1xuICAgICAgICAgICAgICAgICAgICBsZXQgbWF4SHA6bnVtYmVyID0gdGhpcy5sZXZlbC5yb2xlLm1heEhwO1xuICAgICAgICAgICAgICAgICAgICBsZXQgYWRkaXRpb246bnVtYmVyID0gbWF4SHAgKiBib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudDtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGRhdGEgPSB7cGFyYW1fdHlwZTpcIjBcIixvcHRpb25fcGFyYW06YWRkaXRpb24scmVDb3Zlck1heEhwOlwiMFwifTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUoZGF0YSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDp7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5jcmVhdGVPbmVCb3godGhpcyk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5sZXZlbC5raWxsQ291bnQgKys7XG4gICAgICAgIHRoaXMubGV2ZWwua2lsbE9uZUVuZW15KHRoaXMuZW5lbXlUeXBlKTtcbiAgICAgICAgc3VwZXIudW5pdERlYXRoKCk7XG4gICAgfVxuXG4gICAgXG4gICAgYXN5bmMgdW5pdEJlSHVydEFuaSgpe1xuICAgICAgICBjb25zdCB3aWR0aCA9IDQ7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLnJvbGVTcC5ub2RlKTtcbiAgICAgICAgdGhpcy5yb2xlU3Aubm9kZS54ID0gMDtcbiAgICAgICAgdGhpcy5yb2xlU3Aubm9kZS55ID0gMTU7XG4gICAgICAgIGxldCBvbmNlID0gY2MudHdlZW4odGhpcy5yb2xlU3Aubm9kZSlcbiAgICAgICAgLmJ5KDAuMDIsIHsgeDogd2lkdGgsIHk6IHdpZHRoIH0pXG4gICAgICAgIC5ieSgwLjAyLCB7IHg6IDAsIHk6IC13aWR0aCB9KVxuICAgICAgICAuYnkoMC4wMiwgeyB4OiAtd2lkdGgsIHk6IC13aWR0aCB9KVxuICAgICAgICAuYnkoMC4wMiwgeyB4OiAtd2lkdGgsIHk6IDAgfSlcbiAgICAgICAgLmJ5KDAuMDIsIHsgeDogMCwgeTogd2lkdGggfSlcbiAgICAgICAgLmJ5KDAuMDIsIHsgeDogd2lkdGgsIHk6IDAgfSk7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMucm9sZVNwLm5vZGUpXG4gICAgICAgIC50aGVuKG9uY2UpXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIHJlZFNoYXJrQW5pKCl7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLmh1cnRTcC5ub2RlKTtcbiAgICAgICAgdGhpcy5odXJ0U3Aubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICBjYy50d2Vlbih0aGlzLmh1cnRTcC5ub2RlKVxuICAgICAgICAuZGVsYXkoMC4yKVxuICAgICAgICAuY2FsbCgoKT0+e1xuICAgICAgICAgICAgdGhpcy5odXJ0U3Aubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfSlcbiAgICAgICAgLnN0YXJ0KCk7XG4gICAgfVxufVxuIl19