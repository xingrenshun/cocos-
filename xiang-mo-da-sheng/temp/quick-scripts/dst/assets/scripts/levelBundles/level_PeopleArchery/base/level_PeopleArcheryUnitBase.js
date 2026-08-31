
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/base/level_PeopleArcheryUnitBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '69c75Aa1fJO2YH7SHFZs1bR', 'level_PeopleArcheryUnitBase');
// scripts/levelBundles/level_PeopleArchery/base/level_PeopleArcheryUnitBase.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_PeopleArcheryUnitBase = /** @class */ (function (_super) {
    __extends(level_PeopleArcheryUnitBase, _super);
    function level_PeopleArcheryUnitBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**血量 */
        _this._hp = 0;
        /**最大血量 */
        _this._maxHp = 0;
        /** 攻速*/
        _this._atkSpd = 0;
        /**攻速加成 */
        _this._atkSpdAdd = 0;
        /** 攻击力 */
        _this._atk = 0;
        /**移动速度 */
        _this._moveSpd = 0;
        /**最小攻击速度 */
        _this._minAtkSpd = 0.25;
        /**最大攻击速度 */
        _this._maxAtkSpd = 2;
        /**最小攻击力 */
        _this._minAtk = 0;
        /**每五秒回血量 */
        _this._revitalize = 0;
        /**射击伤害加成 */
        _this._atkAddition = 0;
        /**血量收益 */
        _this._hpBenefit = 1;
        /**撞击后恢复的血量 */
        _this._strikeRecover = 0;
        /**每局金币加成 */
        _this._goldAddition = 0;
        /**暴击几率 */
        _this._criticalPro = 0;
        /**暴击伤害加成 */
        _this._criticalAddition = 0.5;
        /**射击吸血率 */
        _this._shotLeech = 0;
        /**血量上限加成 */
        _this._maxHpAddition = 0;
        /**回血增强 */
        _this._revitalizeAddition = 0;
        /**减伤 */
        _this._reduceDamage = 0;
        /**boss血量降低 */
        _this._bossHpReduce = 0;
        /**每五秒回百分比血量 */
        _this._revitalizePercent = 0;
        /**击败boss时回复百分比血量 */
        _this._bossDeathRevitalizePercent = 0;
        /** 伤害加成2 */
        _this._atkAddition2 = 1;
        /**是否死亡 */
        _this.isDeath = false;
        _this.level = null;
        /** 两秒回复计时 */
        _this.revitAlizeTime = 0;
        /** 五秒回复计时 */
        _this.revitAlizePercentTime = 0;
        /**当前的所有法宝 */
        _this._weapons = [];
        return _this;
    }
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "hp", {
        /**获取当前血量 */
        get: function () { return this._hp; },
        /**设置当前血量 */
        set: function (hp) { this._hp = Math.floor(Math.min(hp, this.maxHp)); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "maxHp", {
        /**获取最大生命值 */
        get: function () {
            //血量加成
            var addition = this._maxHp * this.maxHpAddition;
            return this._maxHp + addition;
        },
        /**设置最大生命值 */
        set: function (maxHp) { this._maxHp = Math.floor(maxHp); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "realMaxHp", {
        /**获取真实的最大生命值 */
        get: function () {
            return this._maxHp;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "atkSpd", {
        /**获取攻速 */
        get: function () { return this._atkSpd; },
        /**设置攻速 */
        set: function (atkSpd) { this._atkSpd = atkSpd; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "atkSpdAdd", {
        /**获取攻速加成 */
        get: function () { return this._atkSpdAdd; },
        /**设置攻速加成 */
        set: function (atkSpdAdd) { this._atkSpdAdd = atkSpdAdd; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "shotAtk", {
        get: function () {
            var atk = this._atk;
            var atkAddition = this.atkAddition;
            var addition = Math.floor(atkAddition * atk);
            var addition2 = this.atkAddition2;
            var realAddition = (atk + addition) * addition2;
            return realAddition;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "atk", {
        /**获得攻击力 */
        get: function () {
            var atk = this._atk;
            return atk;
        },
        /**设置攻击力 */
        set: function (atk) { this._atk = Math.max(atk, this._minAtk); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "moveSpd", {
        /**移动速度 */
        get: function () { return this._moveSpd; },
        /**设置移动速度 */
        set: function (moveSpd) { this._moveSpd = moveSpd; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "minAtk", {
        /**获取最小攻击力 */
        get: function () { return this._minAtk; },
        /**获取最大攻击力 */
        set: function (minAtk) { this._minAtk = minAtk; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "minAtkSpd", {
        /**获取最小攻速 */
        get: function () { return this._minAtkSpd; },
        /**设置最小攻速 */
        set: function (minAtkSpd) { this._minAtkSpd = minAtkSpd; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "maxAtkSpd", {
        /**获取最大攻速 */
        get: function () { return this._maxAtkSpd; },
        /**设置最大攻速 */
        set: function (maxAtkSpd) { this._maxAtkSpd = maxAtkSpd; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "revitAlize", {
        /**获取五秒回复 */
        get: function () { return this._revitalize; },
        /**设置五秒回复 */
        set: function (revitalize) { this._revitalize = Math.max(0, revitalize); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "atkAddition", {
        /**攻击加成 */
        get: function () { return this._atkAddition; },
        /**设置攻击加成 */
        set: function (atkAddition) { this._atkAddition = Math.max(0, atkAddition); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "atkAddition2", {
        /**攻击加成 */
        get: function () { return this._atkAddition2; },
        /**设置攻击加成 */
        set: function (atkAddition) { this._atkAddition2 = Math.max(0, atkAddition); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "hpBenefit", {
        /**获取血量收益 */
        get: function () { return this._hpBenefit; },
        /**设置血量收益 */
        set: function (hpBenefit) { this._hpBenefit = Math.max(1, hpBenefit); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "strikeRecover", {
        /**获取撞击回血 */
        get: function () { return this._strikeRecover; },
        /**设置撞击回血 */
        set: function (strikeRecover) { this._strikeRecover = Math.max(0, strikeRecover); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "goldAddition", {
        /**获取金币加成 已完成 */
        get: function () { return this._goldAddition; },
        /**设置金币加成 */
        set: function (addition) { this._goldAddition = Math.max(0, addition); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "criticalPro", {
        /** 获取暴击率 已完成 */
        get: function () { return this._criticalPro; },
        /** 设置暴击率*/
        set: function (criticalPro) { this._criticalPro = Math.max(0, criticalPro); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "criticalAddition", {
        /**获取暴击伤害加成 已完成 */
        get: function () { return this._criticalAddition; },
        /**设置暴击伤害加成 */
        set: function (criticalAddition) { this._criticalAddition = Math.max(0, criticalAddition); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "shotLeech", {
        /**获取射击吸血率 已完成 */
        get: function () { return this._shotLeech; },
        /**设置射击吸血率 */
        set: function (shotLeech) { this._shotLeech = Math.max(0, shotLeech); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "maxHpAddition", {
        /** 获取血量上限加成 已完成 */
        get: function () { return this._maxHpAddition; },
        /** 设置血量上限加成 */
        set: function (maxHpAddition) { this._maxHpAddition = Math.max(0, maxHpAddition); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "revitalizeAddition", {
        /**获取回血增强 已完成 */
        get: function () { return this._revitalizeAddition; },
        /**设置回血增强 */
        set: function (revitalizeAddition) { this._revitalizeAddition = Math.max(0, revitalizeAddition); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "reduceDamage", {
        /**获取伤害减免 已完成 */
        get: function () { return this._reduceDamage; },
        /** 设置伤害减免 */
        set: function (reduceDamage) { this._reduceDamage = Math.max(0, reduceDamage); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "bossHpReduce", {
        /**获取boss血量降低 已完成 */
        get: function () { return this._bossHpReduce; },
        /** 设置boss血量降低 */
        set: function (bossHpReduce) { this._bossHpReduce = Math.max(0, bossHpReduce); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "revitalizePercent", {
        /**获取每五秒回百分比血量 已完成 */
        get: function () { return this._revitalizePercent; },
        /**设置每五秒回百分比血量 */
        set: function (revitalizePercent) { this._revitalizePercent = Math.max(0, revitalizePercent); },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_PeopleArcheryUnitBase.prototype, "bossDeathRevitalizePercent", {
        /**获取击败boss时回复百分比血量 */
        get: function () { return this._bossDeathRevitalizePercent; },
        /**设置击败boss时回复百分比血量 */
        set: function (bossDeathRevitalizePercent) { this._bossDeathRevitalizePercent = Math.max(0, bossDeathRevitalizePercent); },
        enumerable: false,
        configurable: true
    });
    /**绑定关卡 */
    level_PeopleArcheryUnitBase.prototype.bindLevel = function (level) {
        this.level = level;
    };
    /**
     * 单位受到伤害
     * @param atk 伤害
     * @param atkType 伤害类型 0是弓箭伤害 1是撞击伤害
    */
    level_PeopleArcheryUnitBase.prototype.unitBeHurt = function (atk, atkType, criticalFlag) {
        return __awaiter(this, void 0, void 0, function () {
            var hp, lastHp;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        //计算伤害减免后的伤害
                        atk -= Math.floor(atk * this.reduceDamage);
                        hp = this.hp;
                        atk = Math.floor(atk);
                        lastHp = hp - atk;
                        this.level.addSubLb(atk, this.node, criticalFlag);
                        this.hp = Math.max(0, lastHp);
                        gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/hit");
                        gameEngine_1.default.getManagers().soundMgr.playVibrate();
                        if (!(lastHp <= 0)) return [3 /*break*/, 2];
                        // 死亡
                        return [4 /*yield*/, this.unitDeath()];
                    case 1:
                        // 死亡
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2:
                        this.unitBeHurtNotDieFun(atkType);
                        return [4 /*yield*/, this.unitBeHurtAni()];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * 单位未受到致命伤害
     * @param atkType 伤害类型
    */
    level_PeopleArcheryUnitBase.prototype.unitBeHurtNotDieFun = function (atkType) {
        switch (atkType) {
            case "0": {
                break;
            }
            case "1": {
                if (this.strikeRecover > 0) {
                    var addHp = this.strikeRecover;
                    if (addHp > 0) {
                        // 撞击回血
                        this.level.parseDataAddPeople({ param_type: "0", option_param: addHp.toString(), reCoverMaxHp: "0" });
                    }
                }
                break;
            }
        }
    };
    /**
     * 单位受到致命伤
     * @param atk 伤害值
     * @param atkType 伤害类型
     */
    level_PeopleArcheryUnitBase.prototype.unitBeHurtDie = function (atk, atkType) {
        switch (atkType) {
            case "0": {
                break;
            }
            case "1": {
                break;
            }
        }
    };
    /**单位受到伤害动画 */
    level_PeopleArcheryUnitBase.prototype.unitBeHurtAni = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    /** 单位死亡 */
    level_PeopleArcheryUnitBase.prototype.unitDeath = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isDeath = true;
                        this.node.getComponent(cc.Collider).enabled = false;
                        return [4 /*yield*/, this.unitDeathAni()];
                    case 1:
                        _a.sent();
                        this.unitDestroy();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**单位死亡动画 */
    level_PeopleArcheryUnitBase.prototype.unitDeathAni = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        cc.tween(_this.node).to(0.2, { opacity: 0 }).call(resolve).start();
                    })];
            });
        });
    };
    /**销毁单位 */
    level_PeopleArcheryUnitBase.prototype.unitDestroy = function () {
        this.node.destroy();
        this.node.removeFromParent();
    };
    /**碰撞开始 */
    level_PeopleArcheryUnitBase.prototype.onCollisionEnter = function (other, self) {
    };
    /**持续碰撞 */
    level_PeopleArcheryUnitBase.prototype.onCollisionStay = function (other, self) {
    };
    /**碰撞结束 */
    level_PeopleArcheryUnitBase.prototype.onCollisionExit = function (other, self) {
    };
    level_PeopleArcheryUnitBase.prototype.update = function (dt) {
        var tIndex = this.level.unitContent.y - this.node.y;
        tIndex = Math.min(tIndex, cc.macro.MAX_ZINDEX);
        tIndex = Math.max(tIndex, cc.macro.MIN_ZINDEX);
        this.node.zIndex = tIndex;
        if (this.level.gamePauseFlag || this.isDeath) {
            return;
        }
        this.revitAlizeTime += dt;
        if (this.revitAlizeTime >= 2) {
            // 每2秒回血
            this.revitAlizeTime = 0;
            if (this.revitAlize > 0) {
                var revitAlize = this.revitAlize;
                var revitalizeAddition = this.revitalizeAddition;
                var addition = revitAlize * revitalizeAddition;
                var data = { param_type: "0", option_param: revitAlize + addition, reCoverMaxHp: "0" };
                this.level.parseDataAddPeople(data);
            }
        }
        this.revitAlizePercentTime += dt;
        if (this.revitAlizePercentTime >= 5) {
            // 每五秒回血
            this.revitAlizePercentTime = 0;
            if (this.revitalizePercent > 0) {
                var revitAlizeHp = this.revitalizePercent * this.maxHp;
                var data = { param_type: "0", option_param: revitAlizeHp, reCoverMaxHp: "0" };
                this.level.parseDataAddPeople(data);
            }
        }
    };
    level_PeopleArcheryUnitBase.prototype.autoDeath = function () {
        if (this.node.y < -1961) {
            this.unitDestroy();
        }
    };
    level_PeopleArcheryUnitBase.prototype.addOneWeapon = function (weaponId) {
        this._weapons.push(weaponId);
    };
    level_PeopleArcheryUnitBase = __decorate([
        ccclass
    ], level_PeopleArcheryUnitBase);
    return level_PeopleArcheryUnitBase;
}(cc.Component));
exports.default = level_PeopleArcheryUnitBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxiYXNlXFxsZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsMERBQStDO0FBR3pDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXlELCtDQUFZO0lBQXJFO1FBQUEscUVBa1dDO1FBaldHLFFBQVE7UUFDRSxTQUFHLEdBQVUsQ0FBQyxDQUFDO1FBQ3pCLFVBQVU7UUFDQSxZQUFNLEdBQVUsQ0FBQyxDQUFDO1FBQzVCLFFBQVE7UUFDRSxhQUFPLEdBQVUsQ0FBQyxDQUFDO1FBQzdCLFVBQVU7UUFDQSxnQkFBVSxHQUFVLENBQUMsQ0FBQztRQUNoQyxVQUFVO1FBQ0EsVUFBSSxHQUFVLENBQUMsQ0FBQztRQUMxQixVQUFVO1FBQ0EsY0FBUSxHQUFVLENBQUMsQ0FBQztRQUM5QixZQUFZO1FBQ0YsZ0JBQVUsR0FBVSxJQUFJLENBQUM7UUFDbkMsWUFBWTtRQUNGLGdCQUFVLEdBQVUsQ0FBQyxDQUFDO1FBQ2hDLFdBQVc7UUFDRCxhQUFPLEdBQVUsQ0FBQyxDQUFDO1FBQzdCLFlBQVk7UUFDRixpQkFBVyxHQUFVLENBQUMsQ0FBQztRQUNqQyxZQUFZO1FBQ0Ysa0JBQVksR0FBVSxDQUFDLENBQUM7UUFDbEMsVUFBVTtRQUNBLGdCQUFVLEdBQVUsQ0FBQyxDQUFDO1FBQ2hDLGNBQWM7UUFDSixvQkFBYyxHQUFVLENBQUMsQ0FBQztRQUNwQyxZQUFZO1FBQ0YsbUJBQWEsR0FBVSxDQUFDLENBQUM7UUFDbkMsVUFBVTtRQUNBLGtCQUFZLEdBQVUsQ0FBQyxDQUFDO1FBQ2xDLFlBQVk7UUFDRix1QkFBaUIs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SUFDTCxDQUFDO0lBRUQsK0NBQVMsR0FBVDtRQUNJLElBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLEVBQUM7WUFDbkIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1NBQ3RCO0lBQ0wsQ0FBQztJQUVELGtEQUFZLEdBQVosVUFBYSxRQUFlO1FBQ3hCLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO0lBQ2pDLENBQUM7SUFqV2dCLDJCQUEyQjtRQUQvQyxPQUFPO09BQ2EsMkJBQTJCLENBa1cvQztJQUFELGtDQUFDO0NBbFdELEFBa1dDLENBbFd3RCxFQUFFLENBQUMsU0FBUyxHQWtXcEU7a0JBbFdvQiwyQkFBMkIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeSBmcm9tIFwiLi4vbGV2ZWxfcGVvcGxlQXJjaGVyeVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgLyoq6KGA6YePICovXG4gICAgcHJvdGVjdGVkIF9ocDpudW1iZXIgPSAwO1xuICAgIC8qKuacgOWkp+ihgOmHjyAqL1xuICAgIHByb3RlY3RlZCBfbWF4SHA6bnVtYmVyID0gMDtcbiAgICAvKiog5pS76YCfKi9cbiAgICBwcm90ZWN0ZWQgX2F0a1NwZDpudW1iZXIgPSAwO1xuICAgIC8qKuaUu+mAn+WKoOaIkCAqL1xuICAgIHByb3RlY3RlZCBfYXRrU3BkQWRkOm51bWJlciA9IDA7XG4gICAgLyoqIOaUu+WHu+WKmyAqL1xuICAgIHByb3RlY3RlZCBfYXRrOm51bWJlciA9IDA7XG4gICAgLyoq56e75Yqo6YCf5bqmICovXG4gICAgcHJvdGVjdGVkIF9tb3ZlU3BkOm51bWJlciA9IDA7XG4gICAgLyoq5pyA5bCP5pS75Ye76YCf5bqmICovXG4gICAgcHJvdGVjdGVkIF9taW5BdGtTcGQ6bnVtYmVyID0gMC4yNTtcbiAgICAvKirmnIDlpKfmlLvlh7vpgJ/luqYgKi9cbiAgICBwcm90ZWN0ZWQgX21heEF0a1NwZDpudW1iZXIgPSAyO1xuICAgIC8qKuacgOWwj+aUu+WHu+WKmyAqL1xuICAgIHByb3RlY3RlZCBfbWluQXRrOm51bWJlciA9IDA7XG4gICAgLyoq5q+P5LqU56eS5Zue6KGA6YePICovXG4gICAgcHJvdGVjdGVkIF9yZXZpdGFsaXplOm51bWJlciA9IDA7XG4gICAgLyoq5bCE5Ye75Lyk5a6z5Yqg5oiQICovXG4gICAgcHJvdGVjdGVkIF9hdGtBZGRpdGlvbjpudW1iZXIgPSAwO1xuICAgIC8qKuihgOmHj+aUtuebiiAqL1xuICAgIHByb3RlY3RlZCBfaHBCZW5lZml0Om51bWJlciA9IDE7XG4gICAgLyoq5pKe5Ye75ZCO5oGi5aSN55qE6KGA6YePICovXG4gICAgcHJvdGVjdGVkIF9zdHJpa2VSZWNvdmVyOm51bWJlciA9IDA7XG4gICAgLyoq5q+P5bGA6YeR5biB5Yqg5oiQICovXG4gICAgcHJvdGVjdGVkIF9nb2xkQWRkaXRpb246bnVtYmVyID0gMDtcbiAgICAvKirmmrTlh7vlh6DnjocgKi9cbiAgICBwcm90ZWN0ZWQgX2NyaXRpY2FsUHJvOm51bWJlciA9IDA7XG4gICAgLyoq5pq05Ye75Lyk5a6z5Yqg5oiQICovXG4gICAgcHJvdGVjdGVkIF9jcml0aWNhbEFkZGl0aW9uOm51bWJlciA9IDAuNTtcbiAgICAvKirlsITlh7vlkLjooYDnjocgKi9cbiAgICBwcm90ZWN0ZWQgX3Nob3RMZWVjaDpudW1iZXIgPSAwO1xuICAgIC8qKuihgOmHj+S4iumZkOWKoOaIkCAqL1xuICAgIHByb3RlY3RlZCBfbWF4SHBBZGRpdGlvbjpudW1iZXIgPSAwO1xuICAgIC8qKuWbnuihgOWinuW8uiAqL1xuICAgIHByb3RlY3RlZCBfcmV2aXRhbGl6ZUFkZGl0aW9uOm51bWJlciA9IDA7XG4gICAgLyoq5YeP5LykICovXG4gICAgcHJvdGVjdGVkIF9yZWR1Y2VEYW1hZ2U6bnVtYmVyID0gMDtcbiAgICAvKipib3Nz6KGA6YeP6ZmN5L2OICovXG4gICAgcHJvdGVjdGVkIF9ib3NzSHBSZWR1Y2U6bnVtYmVyID0gMDtcbiAgICAvKirmr4/kupTnp5Llm57nmb7liIbmr5TooYDph48gKi9cbiAgICBwcm90ZWN0ZWQgX3Jldml0YWxpemVQZXJjZW50Om51bWJlciA9IDA7XG4gICAgLyoq5Ye76LSlYm9zc+aXtuWbnuWkjeeZvuWIhuavlOihgOmHjyAqL1xuICAgIHByb3RlY3RlZCBfYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQ6bnVtYmVyID0gMDtcbiAgICAvKiog5Lyk5a6z5Yqg5oiQMiAqL1xuICAgIHByb3RlY3RlZCBfYXRrQWRkaXRpb24yOm51bWJlciA9IDE7XG5cbiAgICAvKirmmK/lkKbmrbvkuqEgKi9cbiAgICBpc0RlYXRoOmJvb2xlYW4gPSBmYWxzZTtcbiAgICAvKirojrflj5blvZPliY3ooYDph48gKi9cbiAgICBnZXQgaHAoKSB7cmV0dXJuIHRoaXMuX2hwO31cbiAgICAvKirorr7nva7lvZPliY3ooYDph48gKi9cbiAgICBzZXQgaHAoaHA6bnVtYmVyKXt0aGlzLl9ocCA9IE1hdGguZmxvb3IoTWF0aC5taW4oaHAsdGhpcy5tYXhIcCkpO31cblxuICAgIC8qKuiOt+WPluacgOWkp+eUn+WRveWAvCAqL1xuICAgIGdldCBtYXhIcCgpIHtcbiAgICAgICAgLy/ooYDph4/liqDmiJBcbiAgICAgICAgbGV0IGFkZGl0aW9uID0gdGhpcy5fbWF4SHAgKiB0aGlzLm1heEhwQWRkaXRpb247XG4gICAgICAgIHJldHVybiB0aGlzLl9tYXhIcCArIGFkZGl0aW9uO1xuICAgIH1cbiAgICAvKirojrflj5bnnJ/lrp7nmoTmnIDlpKfnlJ/lkb3lgLwgKi9cbiAgICBnZXQgcmVhbE1heEhwKCl7XG4gICAgICAgIHJldHVybiB0aGlzLl9tYXhIcDtcbiAgICB9XG4gICAgLyoq6K6+572u5pyA5aSn55Sf5ZG95YC8ICovXG4gICAgc2V0IG1heEhwKG1heEhwOm51bWJlcil7dGhpcy5fbWF4SHAgPSBNYXRoLmZsb29yKG1heEhwKTt9XG5cbiAgICAvKirojrflj5bmlLvpgJ8gKi9cbiAgICBnZXQgYXRrU3BkKCkge3JldHVybiB0aGlzLl9hdGtTcGQ7fVxuICAgIC8qKuiuvue9ruaUu+mAnyAqL1xuICAgIHNldCBhdGtTcGQoYXRrU3BkOm51bWJlcil7dGhpcy5fYXRrU3BkID0gYXRrU3BkO31cblxuICAgIC8qKuiOt+WPluaUu+mAn+WKoOaIkCAqL1xuICAgIGdldCBhdGtTcGRBZGQoKSB7cmV0dXJuIHRoaXMuX2F0a1NwZEFkZDt9XG4gICAgLyoq6K6+572u5pS76YCf5Yqg5oiQICovXG4gICAgc2V0IGF0a1NwZEFkZChhdGtTcGRBZGQ6bnVtYmVyKXt0aGlzLl9hdGtTcGRBZGQgPSBhdGtTcGRBZGQ7fVxuXG4gICAgZ2V0IHNob3RBdGsoKXtcbiAgICAgICAgbGV0IGF0azpudW1iZXIgPSB0aGlzLl9hdGs7XG4gICAgICAgIGxldCBhdGtBZGRpdGlvbjpudW1iZXIgPSB0aGlzLmF0a0FkZGl0aW9uO1xuICAgICAgICBsZXQgYWRkaXRpb246bnVtYmVyID0gTWF0aC5mbG9vciggYXRrQWRkaXRpb24gKiBhdGspO1xuICAgICAgICBsZXQgYWRkaXRpb24yOm51bWJlciA9IHRoaXMuYXRrQWRkaXRpb24yO1xuICAgICAgICBsZXQgcmVhbEFkZGl0aW9uOm51bWJlciA9IChhdGsgKyBhZGRpdGlvbikgKiBhZGRpdGlvbjI7XG4gICAgICAgIHJldHVybiByZWFsQWRkaXRpb247XG4gICAgfVxuXG5cbiAgICAvKirojrflvpfmlLvlh7vlipsgKi9cbiAgICBnZXQgYXRrKCkge1xuICAgICAgICBsZXQgYXRrOm51bWJlciA9IHRoaXMuX2F0aztcbiAgICAgICAgcmV0dXJuIGF0aztcbiAgICB9XG4gICAgLyoq6K6+572u5pS75Ye75YqbICovXG4gICAgc2V0IGF0ayhhdGs6bnVtYmVyKXt0aGlzLl9hdGsgPSBNYXRoLm1heChhdGssdGhpcy5fbWluQXRrKTt9XG5cbiAgICAvKirnp7vliqjpgJ/luqYgKi9cbiAgICBnZXQgbW92ZVNwZCgpIHtyZXR1cm4gdGhpcy5fbW92ZVNwZDt9XG4gICAgLyoq6K6+572u56e75Yqo6YCf5bqmICovXG4gICAgc2V0IG1vdmVTcGQobW92ZVNwZDpudW1iZXIpe3RoaXMuX21vdmVTcGQgPSBtb3ZlU3BkO31cblxuICAgIC8qKuiOt+WPluacgOWwj+aUu+WHu+WKmyAqL1xuICAgIGdldCBtaW5BdGsoKSB7cmV0dXJuIHRoaXMuX21pbkF0azt9XG4gICAgLyoq6I635Y+W5pyA5aSn5pS75Ye75YqbICovXG4gICAgc2V0IG1pbkF0ayhtaW5BdGs6bnVtYmVyKXt0aGlzLl9taW5BdGsgPSBtaW5BdGs7fVxuXG4gICAgLyoq6I635Y+W5pyA5bCP5pS76YCfICovXG4gICAgZ2V0IG1pbkF0a1NwZCgpe3JldHVybiB0aGlzLl9taW5BdGtTcGQ7fVxuICAgIC8qKuiuvue9ruacgOWwj+aUu+mAnyAqL1xuICAgIHNldCBtaW5BdGtTcGQobWluQXRrU3BkOm51bWJlcil7dGhpcy5fbWluQXRrU3BkID0gbWluQXRrU3BkO31cblxuICAgIC8qKuiOt+WPluacgOWkp+aUu+mAnyAqL1xuICAgIGdldCBtYXhBdGtTcGQoKXtyZXR1cm4gdGhpcy5fbWF4QXRrU3BkO31cbiAgICAvKirorr7nva7mnIDlpKfmlLvpgJ8gKi9cbiAgICBzZXQgbWF4QXRrU3BkKG1heEF0a1NwZDpudW1iZXIpe3RoaXMuX21heEF0a1NwZCA9IG1heEF0a1NwZDt9XG5cbiAgICAvKirojrflj5bkupTnp5Llm57lpI0gKi9cbiAgICBnZXQgcmV2aXRBbGl6ZSgpe3JldHVybiB0aGlzLl9yZXZpdGFsaXplO31cbiAgICAvKirorr7nva7kupTnp5Llm57lpI0gKi9cbiAgICBzZXQgcmV2aXRBbGl6ZShyZXZpdGFsaXplOm51bWJlcil7dGhpcy5fcmV2aXRhbGl6ZSA9IE1hdGgubWF4KDAscmV2aXRhbGl6ZSk7fVxuXG4gICAgLyoq5pS75Ye75Yqg5oiQICovXG4gICAgZ2V0IGF0a0FkZGl0aW9uKCl7cmV0dXJuIHRoaXMuX2F0a0FkZGl0aW9uO31cbiAgICAvKirorr7nva7mlLvlh7vliqDmiJAgKi9cbiAgICBzZXQgYXRrQWRkaXRpb24oYXRrQWRkaXRpb246bnVtYmVyKXt0aGlzLl9hdGtBZGRpdGlvbiA9IE1hdGgubWF4KDAsYXRrQWRkaXRpb24pO31cblxuICAgIC8qKuaUu+WHu+WKoOaIkCAqL1xuICAgIGdldCBhdGtBZGRpdGlvbjIoKXtyZXR1cm4gdGhpcy5fYXRrQWRkaXRpb24yO31cbiAgICAvKirorr7nva7mlLvlh7vliqDmiJAgKi9cbiAgICBzZXQgYXRrQWRkaXRpb24yKGF0a0FkZGl0aW9uOm51bWJlcil7dGhpcy5fYXRrQWRkaXRpb24yID0gTWF0aC5tYXgoMCxhdGtBZGRpdGlvbik7fVxuXG4gICAgLyoq6I635Y+W6KGA6YeP5pS255uKICovXG4gICAgZ2V0IGhwQmVuZWZpdCgpe3JldHVybiB0aGlzLl9ocEJlbmVmaXQ7fVxuICAgIC8qKuiuvue9ruihgOmHj+aUtuebiiAqL1xuICAgIHNldCBocEJlbmVmaXQoaHBCZW5lZml0Om51bWJlcil7dGhpcy5faHBCZW5lZml0ID0gTWF0aC5tYXgoMSxocEJlbmVmaXQpO31cblxuICAgIC8qKuiOt+WPluaSnuWHu+WbnuihgCAqL1xuICAgIGdldCBzdHJpa2VSZWNvdmVyKCl7cmV0dXJuIHRoaXMuX3N0cmlrZVJlY292ZXI7fVxuICAgIC8qKuiuvue9ruaSnuWHu+WbnuihgCAqL1xuICAgIHNldCBzdHJpa2VSZWNvdmVyKHN0cmlrZVJlY292ZXI6bnVtYmVyKXt0aGlzLl9zdHJpa2VSZWNvdmVyID0gTWF0aC5tYXgoMCxzdHJpa2VSZWNvdmVyKTt9XG5cbiAgICAvKirojrflj5bph5HluIHliqDmiJAg5bey5a6M5oiQICovXG4gICAgZ2V0IGdvbGRBZGRpdGlvbigpe3JldHVybiB0aGlzLl9nb2xkQWRkaXRpb247fVxuICAgIC8qKuiuvue9rumHkeW4geWKoOaIkCAqL1xuICAgIHNldCBnb2xkQWRkaXRpb24oYWRkaXRpb246bnVtYmVyKXt0aGlzLl9nb2xkQWRkaXRpb24gPSBNYXRoLm1heCgwLGFkZGl0aW9uKTt9XG5cbiAgICAvKiog6I635Y+W5pq05Ye7546HIOW3suWujOaIkCAqL1xuICAgIGdldCBjcml0aWNhbFBybygpe3JldHVybiB0aGlzLl9jcml0aWNhbFBybzt9XG4gICAgLyoqIOiuvue9ruaatOWHu+eOhyovXG4gICAgc2V0IGNyaXRpY2FsUHJvKGNyaXRpY2FsUHJvOm51bWJlcil7dGhpcy5fY3JpdGljYWxQcm8gPSBNYXRoLm1heCgwLGNyaXRpY2FsUHJvKTt9XG5cbiAgICAvKirojrflj5bmmrTlh7vkvKTlrrPliqDmiJAg5bey5a6M5oiQICovXG4gICAgZ2V0IGNyaXRpY2FsQWRkaXRpb24oKXtyZXR1cm4gdGhpcy5fY3JpdGljYWxBZGRpdGlvbjt9XG4gICAgLyoq6K6+572u5pq05Ye75Lyk5a6z5Yqg5oiQICovXG4gICAgc2V0IGNyaXRpY2FsQWRkaXRpb24oY3JpdGljYWxBZGRpdGlvbjpudW1iZXIpe3RoaXMuX2NyaXRpY2FsQWRkaXRpb24gPSBNYXRoLm1heCgwLGNyaXRpY2FsQWRkaXRpb24pO31cblxuICAgIC8qKuiOt+WPluWwhOWHu+WQuOihgOeOhyDlt7LlrozmiJAgKi9cbiAgICBnZXQgc2hvdExlZWNoKCl7cmV0dXJuIHRoaXMuX3Nob3RMZWVjaDt9XG4gICAgLyoq6K6+572u5bCE5Ye75ZC46KGA546HICovXG4gICAgc2V0IHNob3RMZWVjaChzaG90TGVlY2g6bnVtYmVyKXt0aGlzLl9zaG90TGVlY2ggPSBNYXRoLm1heCgwLHNob3RMZWVjaCk7fVxuXG4gICAgLyoqIOiOt+WPluihgOmHj+S4iumZkOWKoOaIkCDlt7LlrozmiJAgKi9cbiAgICBnZXQgbWF4SHBBZGRpdGlvbigpe3JldHVybiB0aGlzLl9tYXhIcEFkZGl0aW9uO31cbiAgICAvKiog6K6+572u6KGA6YeP5LiK6ZmQ5Yqg5oiQICovXG4gICAgc2V0IG1heEhwQWRkaXRpb24obWF4SHBBZGRpdGlvbjpudW1iZXIpe3RoaXMuX21heEhwQWRkaXRpb24gPSBNYXRoLm1heCgwLG1heEhwQWRkaXRpb24pO31cblxuICAgIC8qKuiOt+WPluWbnuihgOWinuW8uiDlt7LlrozmiJAgKi9cbiAgICBnZXQgcmV2aXRhbGl6ZUFkZGl0aW9uKCl7cmV0dXJuIHRoaXMuX3Jldml0YWxpemVBZGRpdGlvbjt9XG4gICAgLyoq6K6+572u5Zue6KGA5aKe5by6ICovXG4gICAgc2V0IHJldml0YWxpemVBZGRpdGlvbihyZXZpdGFsaXplQWRkaXRpb246bnVtYmVyKXt0aGlzLl9yZXZpdGFsaXplQWRkaXRpb24gPSBNYXRoLm1heCgwLHJldml0YWxpemVBZGRpdGlvbik7fVxuICAgIFxuICAgIC8qKuiOt+WPluS8pOWus+WHj+WFjSDlt7LlrozmiJAgKi9cbiAgICBnZXQgcmVkdWNlRGFtYWdlKCl7cmV0dXJuIHRoaXMuX3JlZHVjZURhbWFnZTt9XG4gICAgLyoqIOiuvue9ruS8pOWus+WHj+WFjSAqL1xuICAgIHNldCByZWR1Y2VEYW1hZ2UocmVkdWNlRGFtYWdlOm51bWJlcil7dGhpcy5fcmVkdWNlRGFtYWdlID0gTWF0aC5tYXgoMCxyZWR1Y2VEYW1hZ2UpO31cbiAgICBcbiAgICAvKirojrflj5Zib3Nz6KGA6YeP6ZmN5L2OIOW3suWujOaIkCAqL1xuICAgIGdldCBib3NzSHBSZWR1Y2UoKXtyZXR1cm4gdGhpcy5fYm9zc0hwUmVkdWNlO31cbiAgICAvKiog6K6+572uYm9zc+ihgOmHj+mZjeS9jiAqL1xuICAgIHNldCBib3NzSHBSZWR1Y2UoYm9zc0hwUmVkdWNlOm51bWJlcil7dGhpcy5fYm9zc0hwUmVkdWNlID0gTWF0aC5tYXgoMCxib3NzSHBSZWR1Y2UpO31cbiAgICBcbiAgICAvKirojrflj5bmr4/kupTnp5Llm57nmb7liIbmr5TooYDph48g5bey5a6M5oiQICovXG4gICAgZ2V0IHJldml0YWxpemVQZXJjZW50KCl7cmV0dXJuIHRoaXMuX3Jldml0YWxpemVQZXJjZW50O31cbiAgICAvKirorr7nva7mr4/kupTnp5Llm57nmb7liIbmr5TooYDph48gKi9cbiAgICBzZXQgcmV2aXRhbGl6ZVBlcmNlbnQocmV2aXRhbGl6ZVBlcmNlbnQ6bnVtYmVyKXt0aGlzLl9yZXZpdGFsaXplUGVyY2VudCA9IE1hdGgubWF4KDAscmV2aXRhbGl6ZVBlcmNlbnQpO31cblxuICAgIC8qKuiOt+WPluWHu+i0pWJvc3Pml7blm57lpI3nmb7liIbmr5TooYDph48gKi9cbiAgICBnZXQgYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQoKXtyZXR1cm4gdGhpcy5fYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQ7fVxuICAgIC8qKuiuvue9ruWHu+i0pWJvc3Pml7blm57lpI3nmb7liIbmr5TooYDph48gKi9cbiAgICBzZXQgYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQoYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQ6bnVtYmVyKXt0aGlzLl9ib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudCA9IE1hdGgubWF4KDAsYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQpO31cblxuICAgIGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkgPSBudWxsO1xuXG4gICAgLyoqIOS4pOenkuWbnuWkjeiuoeaXtiAqL1xuICAgIHByaXZhdGUgcmV2aXRBbGl6ZVRpbWU6bnVtYmVyID0gMDtcbiAgICAvKiog5LqU56eS5Zue5aSN6K6h5pe2ICovXG4gICAgcHJpdmF0ZSByZXZpdEFsaXplUGVyY2VudFRpbWU6bnVtYmVyID0gMDtcbiAgICAvKirlvZPliY3nmoTmiYDmnInms5Xlrp0gKi9cbiAgICBwcm90ZWN0ZWQgX3dlYXBvbnM6c3RyaW5nW10gPSBbXTtcblxuICAgIC8qKue7keWumuWFs+WNoSAqL1xuICAgIGJpbmRMZXZlbChsZXZlbDpsZXZlbF9wZW9wbGVBcmNoZXJ5KXtcbiAgICAgICAgdGhpcy5sZXZlbCA9IGxldmVsO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWNleS9jeWPl+WIsOS8pOWusyBcbiAgICAgKiBAcGFyYW0gYXRrIOS8pOWus1xuICAgICAqIEBwYXJhbSBhdGtUeXBlIOS8pOWus+exu+WeiyAw5piv5byT566t5Lyk5a6zIDHmmK/mkp7lh7vkvKTlrrNcbiAgICAqL1xuICAgIGFzeW5jIHVuaXRCZUh1cnQoYXRrOm51bWJlcixhdGtUeXBlPzpzdHJpbmcsY3JpdGljYWxGbGFnPzpib29sZWFuKXtcbiAgICAgICAgLy/orqHnrpfkvKTlrrPlh4/lhY3lkI7nmoTkvKTlrrNcbiAgICAgICAgYXRrIC09IE1hdGguZmxvb3IoYXRrICogdGhpcy5yZWR1Y2VEYW1hZ2UpO1xuICAgICAgICBsZXQgaHAgPSB0aGlzLmhwO1xuICAgICAgICBhdGsgPSBNYXRoLmZsb29yKGF0ayk7XG4gICAgICAgIGxldCBsYXN0SHA6bnVtYmVyID0gaHAgLSBhdGs7XG4gICAgICAgIHRoaXMubGV2ZWwuYWRkU3ViTGIoYXRrLHRoaXMubm9kZSxjcml0aWNhbEZsYWcpO1xuICAgICAgICB0aGlzLmhwID0gTWF0aC5tYXgoMCxsYXN0SHApO1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwicGVvcGxlQXJjaGVyeVNvdW5kL2hpdFwiKTtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlWaWJyYXRlKCk7XG4gICAgICAgIGlmKGxhc3RIcCA8PSAwKXtcbiAgICAgICAgICAgIC8vIOatu+S6oVxuICAgICAgICAgICAgYXdhaXQgdGhpcy51bml0RGVhdGgoKTtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICB0aGlzLnVuaXRCZUh1cnROb3REaWVGdW4oYXRrVHlwZSk7XG4gICAgICAgICAgICBhd2FpdCB0aGlzLnVuaXRCZUh1cnRBbmkoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWNleS9jeacquWPl+WIsOiHtOWRveS8pOWus1xuICAgICAqIEBwYXJhbSBhdGtUeXBlIOS8pOWus+exu+Wei1xuICAgICovXG4gICAgdW5pdEJlSHVydE5vdERpZUZ1bihhdGtUeXBlOnN0cmluZyl7XG4gICAgICAgIHN3aXRjaChhdGtUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgXCIwXCI6e1xuXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICBpZih0aGlzLnN0cmlrZVJlY292ZXIgPiAwKXtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGFkZEhwOm51bWJlciA9IHRoaXMuc3RyaWtlUmVjb3ZlcjtcbiAgICAgICAgICAgICAgICAgICAgaWYoYWRkSHAgPiAwKXtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIOaSnuWHu+WbnuihgFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUoe3BhcmFtX3R5cGU6XCIwXCIsb3B0aW9uX3BhcmFtOmFkZEhwLnRvU3RyaW5nKCkscmVDb3Zlck1heEhwOlwiMFwifSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDljZXkvY3lj5fliLDoh7Tlkb3kvKRcbiAgICAgKiBAcGFyYW0gYXRrIOS8pOWus+WAvFxuICAgICAqIEBwYXJhbSBhdGtUeXBlIOS8pOWus+exu+Wei1xuICAgICAqL1xuICAgIHVuaXRCZUh1cnREaWUoYXRrOm51bWJlcixhdGtUeXBlOnN0cmluZyl7XG4gICAgICAgIHN3aXRjaChhdGtUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgXCIwXCI6e1xuXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiMVwiOntcblxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoq5Y2V5L2N5Y+X5Yiw5Lyk5a6z5Yqo55S7ICovXG4gICAgYXN5bmMgdW5pdEJlSHVydEFuaSgpe1xuXG4gICAgfVxuXG4gICAgLyoqIOWNleS9jeatu+S6oSAqL1xuICAgIGFzeW5jIHVuaXREZWF0aCgpe1xuICAgICAgICB0aGlzLmlzRGVhdGggPSB0cnVlO1xuICAgICAgICB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KGNjLkNvbGxpZGVyKS5lbmFibGVkID0gZmFsc2U7XG4gICAgICAgIGF3YWl0IHRoaXMudW5pdERlYXRoQW5pKCk7XG4gICAgICAgIHRoaXMudW5pdERlc3Ryb3koKTtcbiAgICB9XG5cbiAgICAvKirljZXkvY3mrbvkuqHliqjnlLsgKi9cbiAgICBhc3luYyB1bml0RGVhdGhBbmkoKXtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPHZvaWQ+KHJlc29sdmU9PntcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkudG8oMC4yLHtvcGFjaXR5OjB9KS5jYWxsKHJlc29sdmUpLnN0YXJ0KCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKumUgOavgeWNleS9jSAqL1xuICAgIHVuaXREZXN0cm95KCl7XG4gICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMubm9kZS5yZW1vdmVGcm9tUGFyZW50KCk7XG4gICAgfVxuXG4gICAgLyoq56Kw5pKe5byA5aeLICovXG4gICAgb25Db2xsaXNpb25FbnRlcihvdGhlcjpjYy5Db2xsaWRlciwgc2VsZjpjYy5Db2xsaWRlcikge1xuXG4gICAgfVxuXG4gICAgLyoq5oyB57ut56Kw5pKeICovXG4gICAgb25Db2xsaXNpb25TdGF5KG90aGVyOmNjLkNvbGxpZGVyLCBzZWxmOmNjLkNvbGxpZGVyKSB7XG5cbiAgICB9XG5cbiAgICAvKirnorDmkp7nu5PmnZ8gKi9cbiAgICBvbkNvbGxpc2lvbkV4aXQob3RoZXI6Y2MuQ29sbGlkZXIsIHNlbGY6Y2MuQ29sbGlkZXIpIHtcblxuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIGxldCB0SW5kZXg6bnVtYmVyID0gdGhpcy5sZXZlbC51bml0Q29udGVudC55IC0gdGhpcy5ub2RlLnk7IFxuICAgICAgICB0SW5kZXggPSBNYXRoLm1pbih0SW5kZXgsY2MubWFjcm8uTUFYX1pJTkRFWCk7XG4gICAgICAgIHRJbmRleCA9IE1hdGgubWF4KHRJbmRleCxjYy5tYWNyby5NSU5fWklOREVYKTtcbiAgICAgICAgdGhpcy5ub2RlLnpJbmRleCA9IHRJbmRleDtcbiAgICAgICAgaWYodGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnIHx8IHRoaXMuaXNEZWF0aCl7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZXZpdEFsaXplVGltZSArPSBkdDtcbiAgICAgICAgaWYodGhpcy5yZXZpdEFsaXplVGltZSA+PSAyKXtcbiAgICAgICAgICAgIC8vIOavjzLnp5Llm57ooYBcbiAgICAgICAgICAgIHRoaXMucmV2aXRBbGl6ZVRpbWUgPSAwO1xuICAgICAgICAgICAgaWYodGhpcy5yZXZpdEFsaXplID4gMCl7XG4gICAgICAgICAgICAgICAgbGV0IHJldml0QWxpemUgPSB0aGlzLnJldml0QWxpemU7XG4gICAgICAgICAgICAgICAgbGV0IHJldml0YWxpemVBZGRpdGlvbiA9IHRoaXMucmV2aXRhbGl6ZUFkZGl0aW9uO1xuICAgICAgICAgICAgICAgIGxldCBhZGRpdGlvbjpudW1iZXIgPSByZXZpdEFsaXplICogcmV2aXRhbGl6ZUFkZGl0aW9uO1xuICAgICAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6XCIwXCIsb3B0aW9uX3BhcmFtOiByZXZpdEFsaXplICsgYWRkaXRpb24scmVDb3Zlck1heEhwOlwiMFwifTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsLnBhcnNlRGF0YUFkZFBlb3BsZShkYXRhKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJldml0QWxpemVQZXJjZW50VGltZSArPSBkdDtcbiAgICAgICAgaWYodGhpcy5yZXZpdEFsaXplUGVyY2VudFRpbWUgPj0gNSl7XG4gICAgICAgICAgICAvLyDmr4/kupTnp5Llm57ooYBcbiAgICAgICAgICAgIHRoaXMucmV2aXRBbGl6ZVBlcmNlbnRUaW1lID0gMDtcbiAgICAgICAgICAgIGlmKHRoaXMucmV2aXRhbGl6ZVBlcmNlbnQgPiAwKXtcbiAgICAgICAgICAgICAgICBsZXQgcmV2aXRBbGl6ZUhwOm51bWJlciA9IHRoaXMucmV2aXRhbGl6ZVBlcmNlbnQgKiB0aGlzLm1heEhwO1xuICAgICAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6XCIwXCIsb3B0aW9uX3BhcmFtOnJldml0QWxpemVIcCxyZUNvdmVyTWF4SHA6XCIwXCJ9O1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwucGFyc2VEYXRhQWRkUGVvcGxlKGRhdGEpO1xuICAgICAgICAgICAgfSAgIFxuICAgICAgICB9XG4gICAgfVxuXG4gICAgYXV0b0RlYXRoKCl7XG4gICAgICAgIGlmKHRoaXMubm9kZS55IDwgLTE5NjEpe1xuICAgICAgICAgICAgdGhpcy51bml0RGVzdHJveSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgYWRkT25lV2VhcG9uKHdlYXBvbklkOnN0cmluZyl7XG4gICAgICAgIHRoaXMuX3dlYXBvbnMucHVzaCh3ZWFwb25JZCk7XG4gICAgfVxufVxuIl19