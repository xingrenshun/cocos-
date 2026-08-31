
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryPeople.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '0ec47oT6AtAco9d/E0ss7B2', 'level_peopleArcheryPeople');
// scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryPeople.ts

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
var level_PeopleArcheryUnitBase_1 = require("../base/level_PeopleArcheryUnitBase");
var peopleArcheryConst_1 = require("../const/peopleArcheryConst");
var level_peopleArcheryOption_1 = require("./level_peopleArcheryOption");
var level_peopleArcheryBullet_1 = require("./level_peopleArcheryBullet");
var level_peopleArcheryEnemy_1 = require("./level_peopleArcheryEnemy");
var gameEngine_1 = require("../../../engines/gameEngine");
var CsvFileKind_1 = require("../../../engines/libs/CsvFileKind");
var MainRoot_1 = require("../../../Game/MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArcheryPeople = /** @class */ (function (_super) {
    __extends(level_peopleArcheryPeople, _super);
    function level_peopleArcheryPeople() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**  角色形象节点 */
        _this.peopleNode_normal = null;
        // @property({type:cc.Node,tooltip:"魔角色形象节点"})
        // /**  角色形象节点 */
        // peopleNode_mo:cc.Node = null;
        // @property({type:cc.Node,tooltip:"仙角色形象节点"})
        // /**  角色形象节点 */
        // peopleNode_xian:cc.Node = null;
        /**  角色形象节点 */
        _this.cloud_normal = null;
        /**  角色形象节点 */
        _this.cloud_mo = null;
        /**  角色形象节点 */
        _this.cloud_xian = null;
        _this.lbText = null;
        _this.hurtNode = null;
        _this.cutEffect = null;
        _this.addHpNode = null;
        _this.xianDecorate = [];
        _this.moDecorate = [];
        _this.rayNode = null;
        _this.titleNode = null;
        _this.titleSp = [];
        _this.peopleNode = null;
        _this.cloudNode = null;
        /**当前形象 */
        _this.profile = "0";
        /**箭的移动距离 */
        _this._arrowDis = 0;
        /**箭的最小移动距离 */
        _this._minArrowDis = 0;
        /**箭的最大移动距离 */
        _this._maxArrowDis = 0;
        /**子弹数量 */
        _this._bulletNum = 1;
        //每行最大的箭的数量
        _this.maxRowLength = 10;
        //每只箭X的间隔
        _this.arrowXInterval = 50;
        _this.synthesisFlag = false;
        _this.lastShotTime = 0;
        _this.curRoleTime = 0;
        _this.xianTitle = ["羽化成仙", "天界上仙", "大罗金仙"];
        _this.moTitle = ["弃世入魔", "炼狱魔王", "修罗无双"];
        _this.bossTitle = ["小试牛刀", "初露锋芒", "炉火纯青", "孤独求败", "飞升大乘"];
        _this.xianMoIndex = 0;
        _this.bossIndex = 0;
        return _this;
    }
    Object.defineProperty(level_peopleArcheryPeople.prototype, "minArrowDis", {
        /**获取最小攻击距离 */
        get: function () { return this._minArrowDis; },
        /**设置最小攻击距离 */
        set: function (value) { this._minArrowDis = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_peopleArcheryPeople.prototype, "maxArrowDis", {
        /**获取最大攻击距离 */
        get: function () { return this._maxArrowDis; },
        /**设置最大攻击距离 */
        set: function (value) { this._maxArrowDis = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_peopleArcheryPeople.prototype, "arrowDis", {
        /**获取箭的距离 */
        get: function () { return this._arrowDis; },
        /**设置箭的距离 */
        set: function (value) {
            this._arrowDis = Math.max(this._minArrowDis, value);
            this._arrowDis = Math.min(this._maxArrowDis, value);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_peopleArcheryPeople.prototype, "bulletNum", {
        get: function () { return this._bulletNum; },
        set: function (value) { this._bulletNum = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_peopleArcheryPeople.prototype, "initAtk", {
        get: function () {
            return this._atkSpd;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(level_peopleArcheryPeople.prototype, "atkSpd", {
        /**获取攻速 */
        get: function () {
            var atkSpd = this._atkSpd + this.atkSpdAdd;
            atkSpd = Math.max(atkSpd, this.minAtkSpd);
            atkSpd = Math.min(atkSpd, this.maxAtkSpd);
            return atkSpd;
        },
        /**设置攻速 */
        set: function (atkSpd) {
            this._atkSpd = Math.max(atkSpd, this._minAtkSpd);
            this._atkSpd = Math.min(atkSpd, this._maxAtkSpd);
        },
        enumerable: false,
        configurable: true
    });
    level_peopleArcheryPeople.prototype.bindLevel = function (level) {
        var _this = this;
        _super.prototype.bindLevel.call(this, level);
        var roleData = level.roleData;
        var rPath = roleData["role_path"];
        MainRoot_1.default.frameBundle.load("Img/Game/common/peopleArcheryRole/" + rPath, cc.SpriteFrame, function (err, spf) {
            if (err) {
                console.log("加载角色图片失败");
                return;
            }
            _this.peopleNode_normal.getComponent(cc.Sprite).spriteFrame = spf;
        });
    };
    level_peopleArcheryPeople.prototype.start = function () {
        this.changeProfile("0");
        this.cutEffect.width = 0;
        this.cutEffect.active = false;
        this.xianDecorate.forEach(function (n) {
            n.active = false;
        });
        this.moDecorate.forEach(function (n) {
            n.active = false;
        });
        this.rayNode.active = false;
    };
    level_peopleArcheryPeople.prototype.shotBullet = function () {
        var bulletNum = this.bulletNum;
        var posAry = this.getArrowPos(bulletNum);
        this.peopleNode.getComponent(cc.Animation).play();
        // O1HD.getManagers().soundMgr.playSound("peopleArcherySound/Shoot");
        for (var i = 0; i < this.bulletNum; i++) {
            var bullet = this.level.getOneBullet();
            cc.Tween.stopAllByTarget(bullet);
            var bs = bullet.getComponent(level_peopleArcheryBullet_1.default);
            bs.moveSpd = Number(this.level.peopleArcheryData["arrowMoveSpd"]);
            bs.atk = this.shotAtk;
            bs.shotLeech = this.shotLeech;
            bs.criticalPro = this.criticalPro;
            bs.criticalAddition = this.criticalAddition;
            bs.setMaxDis(this.arrowDis);
            bs.initBullet();
            var posX = this.node.x + posAry[i];
            var tX = this.node.x;
            this.level.oneUnitBindLevel(bs);
            bullet.setPosition(tX, this.node.y + 230);
            bullet.setParent(this.level.unitContent);
            cc.tween(bullet).to(0.2, { x: posX }).start();
        }
    };
    level_peopleArcheryPeople.prototype.shot = function () {
        if (this.curRoleTime - this.lastShotTime >= 1 / this.atkSpd) {
            this.lastShotTime = this.curRoleTime;
            this.shotBullet();
        }
    };
    level_peopleArcheryPeople.prototype.onCollisionEnter = function (other, self) {
        switch (other.tag) {
            case peopleArcheryConst_1.peopleArcheryUnitTag.enemy: {
                // 碰到了敌方
                var os = other.node.getComponent(level_peopleArcheryEnemy_1.default);
                var hp = os.hp;
                os.unitDeath();
                this.unitBeHurt(hp, "1");
                os.redSharkAni();
                if (this.profile == "2") {
                    this.cutAni();
                }
                break;
            }
            case peopleArcheryConst_1.peopleArcheryUnitTag.option: {
                // 碰到了选项
                var os = other.node.getComponent(level_peopleArcheryOption_1.default);
                os.clearGroupOption();
                var oProfile = os.optionType;
                if (this.profile == "0" && oProfile != "0") {
                    this.changeProfile(oProfile);
                }
                var oData = os.data;
                if (!oData) {
                    return;
                }
                var waveData = os.wavaData;
                var oType = waveData.option_Type;
                switch (oType) {
                    case "1": {
                        if (this.profile == "1") {
                            this.showTitle("0");
                        }
                        else {
                            this.showTitle("1");
                        }
                        this.level.parseDataAddPeople(oData);
                        break;
                    }
                    case "2":
                    case "3":
                    case "4":
                    case "5": {
                        var d = os.surviveCatastropheData;
                        var successProAry = d.surviveCatastrophe_option_pro.split("|").map(function (v) {
                            return Number(v);
                        });
                        var successPro = successProAry[os.groupIndex];
                        if (Math.random() < successPro) {
                            this.level.parseDataAddPeople(oData);
                            this.showTitle("4");
                        }
                        else {
                            this.rayAni();
                            this.showTitle("5");
                        }
                        break;
                    }
                    default: {
                        this.level.parseDataAddPeople(oData);
                        break;
                    }
                }
                this.level.curWave++;
                os.unitDeath();
                break;
            }
        }
    };
    level_peopleArcheryPeople.prototype.update = function (dt) {
        //如果游戏已经暂停则直接return
        this.refrenshText();
        if (this.level.gamePauseFlag) {
            return;
        }
        _super.prototype.update.call(this, dt);
        this.curRoleTime += dt;
        this.shot();
    };
    level_peopleArcheryPeople.prototype.refrenshText = function () {
        // this.lbText.string = `血量\n${this.hp}\n攻速\n${this.atkSpd}\n攻击力\n${this.atk}\n永久攻击\n${O1HD.getManagers().peopleArcheryManager.getData().atkAddition}`;
        this.lbText.string = "" + this.hp;
    };
    /**
     * 获取箭的位置
     * @param length 箭的数量
     * @returns 箭的位置
     */
    level_peopleArcheryPeople.prototype.getArrowPos = function (length) {
        var posAry = [];
        var rowCount = 0;
        rowCount = length; //(length % this.maxRowLength == 0) ? this.maxRowLength : length % this.maxRowLength;
        var interval = rowCount % 2 == 0 ? this.arrowXInterval / 2 : 0;
        var halfLength = Math.floor(rowCount / 2);
        if (rowCount % 2 != 0) {
            posAry.push(0);
        }
        for (var j = 0; j < halfLength; j++) {
            var index = j + 1;
            var oneVecX = index * this.arrowXInterval - interval;
            var twoVecX = -index * this.arrowXInterval + interval;
            posAry.push(oneVecX);
            posAry.unshift(twoVecX);
        }
        return posAry;
    };
    level_peopleArcheryPeople.prototype.unitDeath = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // this.level.gameFail();
                // if(this.lastWaveFlag){
                // 打开获得修为界面
                this.level.openMoneyPage(false);
                _super.prototype.unitDeath.call(this);
                return [2 /*return*/];
            });
        });
    };
    level_peopleArcheryPeople.prototype.unitDestroy = function () {
        this.peopleNode.active = false;
    };
    level_peopleArcheryPeople.prototype.alive = function () {
        this.isDeath = false;
        this.node.getComponent(cc.Collider).enabled = true;
        this.peopleNode.active = true;
        this.node.opacity = 255;
        this.level.parseDataAddPeople({ param_type: "0", option_param: "1000" });
        // this.hp = Math.min(Number(this.level.peopleArcheryData["initHp"]),this.maxHp);
    };
    level_peopleArcheryPeople.prototype.unitBeHurtAni = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    /**
     * 更改角色皮肤
     * @param skinId 皮肤id
     */
    level_peopleArcheryPeople.prototype.changeRoleSkin = function (skinId) {
        if (this.peopleNode) {
            this.peopleNode.active = false;
        }
        if (this.cloudNode) {
            this.cloudNode.active = false;
        }
        switch (skinId) {
            case "0": {
                this.peopleNode = this.peopleNode_normal;
                this.cloudNode = this.cloud_normal;
                break;
            }
            case "1": {
                // this.peopleNode = this.peopleNode_xian;
                this.cloudNode = this.cloud_xian;
                break;
            }
            case "2": {
                // this.peopleNode = this.peopleNode_mo;
                this.cloudNode = this.cloud_mo;
                break;
            }
        }
        this.peopleNode.active = true;
        this.cloudNode.active = true;
    };
    /**
     * 更改角色类型
     * @param profileType 0 普通 1仙 2魔
     */
    level_peopleArcheryPeople.prototype.changeProfile = function (profileType) {
        this.profile = profileType;
        this.changeRoleSkin(profileType);
        switch (profileType) {
            case "0": {
                this.xianDecorate.forEach(function (n) {
                    n.active = false;
                });
                this.moDecorate.forEach(function (n) {
                    n.active = false;
                });
                break;
            }
            case "1": {
                this.xianDecorate.forEach(function (n) {
                    n.active = true;
                });
                break;
            }
            case "2": {
                this.moDecorate.forEach(function (n) {
                    n.active = true;
                });
                break;
            }
        }
    };
    level_peopleArcheryPeople.prototype.cutAni = function () {
        cc.Tween.stopAllByTarget(this.cutEffect);
        this.cutEffect.active = true;
        this.cutEffect.width = 0;
        this.cutEffect.opacity = 255;
        cc.tween(this.cutEffect).to(0.1, { width: 320 }).to(0.1, { opacity: 0 }).start();
    };
    level_peopleArcheryPeople.prototype.addHpAni = function () {
        this.addHpNode.active = true;
        var ani = this.addHpNode.getComponent(cc.Animation);
        ani.play();
        ani.on('finished', this.onAddHpFinished, this);
    };
    level_peopleArcheryPeople.prototype.onAddHpFinished = function () {
        this.addHpNode.active = false;
    };
    level_peopleArcheryPeople.prototype.addOneWeapon = function (weaponId) {
        _super.prototype.addOneWeapon.call(this, weaponId);
        var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, weaponId);
        var can_synthesis_id = data["can_synthesis_id"];
        var synthesisId = data["synthesis_id"];
        if (can_synthesis_id && synthesisId && !this.synthesisFlag) {
            if (this._weapons.includes(can_synthesis_id)) {
                this.level.roleAddWeapon(synthesisId);
                this.synthesisFlag = true;
                this.level.openSynthPage(synthesisId, can_synthesis_id, weaponId);
            }
        }
    };
    level_peopleArcheryPeople.prototype.getWeapons = function () {
        return this._weapons;
    };
    /**雷劈动画 */
    level_peopleArcheryPeople.prototype.rayAni = function () {
        var _this = this;
        this.rayNode.active = true;
        var ani = this.rayNode.getComponent(cc.Animation);
        ani.play("animation");
        ani.on("finished", function () {
            _this.peopleNode_normal.color = cc.color(50, 50, 50);
            cc.tween(_this.peopleNode_normal).delay(1).call(function () {
                _this.peopleNode_normal.color = cc.color(255, 255, 255);
            }).start();
            _this.rayNode.active = false;
        });
    };
    /**
     * 展示称号
     * @param titleType 称号类型 0：仙 1：魔 2：boss 3：法宝 4 渡劫成功 5渡劫失败
     * */
    level_peopleArcheryPeople.prototype.showTitle = function (titleType) {
        var spf = null;
        var titleNode = cc.instantiate(this.titleNode);
        var sp = titleNode.getComponent(cc.Sprite);
        var lb = titleNode.getChildByName("lbTitle").getComponent(cc.Label);
        var chat = "";
        switch (titleType) {
            case "0": {
                spf = this.titleSp[0];
                if (this.xianMoIndex >= this.xianTitle.length) {
                    this.xianMoIndex = this.xianTitle.length - 1;
                }
                chat = this.xianTitle[this.xianMoIndex];
                this.xianMoIndex++;
                break;
            }
            case "1": {
                spf = this.titleSp[1];
                if (this.xianMoIndex >= this.moTitle.length) {
                    this.xianMoIndex = this.moTitle.length - 1;
                }
                chat = this.moTitle[this.xianMoIndex];
                this.xianMoIndex++;
                break;
            }
            case "2": {
                spf = this.titleSp[0];
                if (this.bossIndex >= this.bossTitle.length) {
                    this.bossIndex = this.bossTitle.length - 1;
                }
                chat = this.bossTitle[this.bossIndex];
                this.bossIndex++;
                break;
            }
            case "3": {
                spf = this.titleSp[0];
                break;
            }
            case "4": {
                if (this.profile == "1") {
                    spf = this.titleSp[0];
                }
                else {
                    spf = this.titleSp[1];
                }
                chat = "渡劫成功";
                gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/Door");
                break;
            }
            case "5": {
                spf = this.titleSp[2];
                chat = "渡劫失败";
                gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/RedDoor");
                break;
            }
        }
        sp.spriteFrame = spf;
        lb.string = chat;
        titleNode.setParent(this.node);
        titleNode.active = true;
        titleNode.zIndex = 1000;
        titleNode.scale = 0;
        cc.tween(titleNode).to(0.2, { scale: 1 }, { easing: cc.easing.backOut }).delay(2).to(0.5, { opacity: 0 }).call(function () {
            titleNode.destroy();
            titleNode.removeFromParent();
        }).start();
    };
    __decorate([
        property({ type: cc.Node, tooltip: "普通角色形象节点" })
    ], level_peopleArcheryPeople.prototype, "peopleNode_normal", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "普通云节点" })
    ], level_peopleArcheryPeople.prototype, "cloud_normal", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "魔云节点" })
    ], level_peopleArcheryPeople.prototype, "cloud_mo", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "仙云节点" })
    ], level_peopleArcheryPeople.prototype, "cloud_xian", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "text文本" })
    ], level_peopleArcheryPeople.prototype, "lbText", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "受伤图片" })
    ], level_peopleArcheryPeople.prototype, "hurtNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "刀光特效" })
    ], level_peopleArcheryPeople.prototype, "cutEffect", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "回血动画节点" })
    ], level_peopleArcheryPeople.prototype, "addHpNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "仙角色形象装饰" })
    ], level_peopleArcheryPeople.prototype, "xianDecorate", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "魔角色形象装饰" })
    ], level_peopleArcheryPeople.prototype, "moDecorate", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "雷节点" })
    ], level_peopleArcheryPeople.prototype, "rayNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "称号节点" })
    ], level_peopleArcheryPeople.prototype, "titleNode", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "标题图片" })
    ], level_peopleArcheryPeople.prototype, "titleSp", void 0);
    level_peopleArcheryPeople = __decorate([
        ccclass
    ], level_peopleArcheryPeople);
    return level_peopleArcheryPeople;
}(level_PeopleArcheryUnitBase_1.default));
exports.default = level_peopleArcheryPeople;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFx1bml0XFxsZXZlbF9wZW9wbGVBcmNoZXJ5UGVvcGxlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG1GQUE4RTtBQUM5RSxrRUFBbUU7QUFDbkUseUVBQW9FO0FBQ3BFLHlFQUFvRTtBQUNwRSx1RUFBa0U7QUFDbEUsMERBQStDO0FBQy9DLGlFQUFnRTtBQUVoRSxtREFBOEM7QUFFeEMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBdUQsNkNBQTJCO0lBQWxGO1FBQUEscUVBZ2dCQztRQTdmRyxBQUNBLGNBRGM7UUFDZCx1QkFBaUIsR0FBVyxJQUFJLENBQUM7UUFFakMsOENBQThDO1FBQzlDLGlCQUFpQjtRQUNqQixnQ0FBZ0M7UUFFaEMsOENBQThDO1FBQzlDLGlCQUFpQjtRQUNqQixrQ0FBa0M7UUFHbEMsQUFDQSxjQURjO1FBQ2Qsa0JBQVksR0FBVyxJQUFJLENBQUM7UUFHNUIsQUFDQSxjQURjO1FBQ2QsY0FBUSxHQUFXLElBQUksQ0FBQztRQUd4QixBQUNBLGNBRGM7UUFDZCxnQkFBVSxHQUFXLElBQUksQ0FBQztRQUcxQixZQUFNLEdBQVksSUFBSSxDQUFDO1FBR3ZCLGNBQVEsR0FBVyxJQUFJLENBQUM7UUFHeEIsZUFBUyxHQUFXLElBQUksQ0FBQztRQUd6QixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBR3pCLGtCQUFZLEdBQWEsRUFBRSxDQUFDO1FBRzVCLGdCQUFVLEdBQWEsRUFBRSxDQUFDO1FBRzFCLGFBQU8sR0FBVyxJQUFJLENBQUM7UUFHdkIsZUFBUyxHQUFXLElBQUksQ0FBQztRQUd6QixhQUFPLEdBQW9CLEVBQUUsQ0FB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QURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxTQUFTLEVBQUMsQ0FBQzttRUFDZjtJQUc1QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxTQUFTLEVBQUMsQ0FBQztpRUFDakI7SUFHMUI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsS0FBSyxFQUFDLENBQUM7OERBQ2hCO0lBR3ZCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO2dFQUNmO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxXQUFXLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDOzhEQUNqQjtJQW5EYix5QkFBeUI7UUFEN0MsT0FBTztPQUNhLHlCQUF5QixDQWdnQjdDO0lBQUQsZ0NBQUM7Q0FoZ0JELEFBZ2dCQyxDQWhnQnNELHFDQUEyQixHQWdnQmpGO2tCQWhnQm9CLHlCQUF5QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBsZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2UgZnJvbSBcIi4uL2Jhc2UvbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlXCI7XG5pbXBvcnQgeyBwZW9wbGVBcmNoZXJ5VW5pdFRhZyB9IGZyb20gXCIuLi9jb25zdC9wZW9wbGVBcmNoZXJ5Q29uc3RcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5T3B0aW9uIGZyb20gXCIuL2xldmVsX3Blb3BsZUFyY2hlcnlPcHRpb25cIjtcbmltcG9ydCBsZXZlbF9QZW9wbGVBcmNoZXJ5QnVsbGV0IGZyb20gXCIuL2xldmVsX3Blb3BsZUFyY2hlcnlCdWxsZXRcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5RW5lbXkgZnJvbSBcIi4vbGV2ZWxfcGVvcGxlQXJjaGVyeUVuZW15XCI7XG5pbXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgeyBDc3ZGaWxlS2luZCB9IGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2xpYnMvQ3N2RmlsZUtpbmRcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5IGZyb20gXCIuLi9sZXZlbF9wZW9wbGVBcmNoZXJ5XCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uLy4uLy4uL0dhbWUvTWFpblJvb3RcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBsZXZlbF9wZW9wbGVBcmNoZXJ5UGVvcGxlIGV4dGVuZHMgbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLmma7pgJrop5LoibLlvaLosaHoioLngrlcIn0pXG4gICAgLyoqICDop5LoibLlvaLosaHoioLngrkgKi9cbiAgICBwZW9wbGVOb2RlX25vcm1hbDpjYy5Ob2RlID0gbnVsbDtcblxuICAgIC8vIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLprZTop5LoibLlvaLosaHoioLngrlcIn0pXG4gICAgLy8gLyoqICDop5LoibLlvaLosaHoioLngrkgKi9cbiAgICAvLyBwZW9wbGVOb2RlX21vOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgLy8gQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuS7meinkuiJsuW9ouixoeiKgueCuVwifSlcbiAgICAvLyAvKiogIOinkuiJsuW9ouixoeiKgueCuSAqL1xuICAgIC8vIHBlb3BsZU5vZGVfeGlhbjpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLmma7pgJrkupHoioLngrlcIn0pXG4gICAgLyoqICDop5LoibLlvaLosaHoioLngrkgKi9cbiAgICBjbG91ZF9ub3JtYWw6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi6a2U5LqR6IqC54K5XCJ9KVxuICAgIC8qKiAg6KeS6Imy5b2i6LGh6IqC54K5ICovXG4gICAgY2xvdWRfbW86Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5LuZ5LqR6IqC54K5XCJ9KVxuICAgIC8qKiAg6KeS6Imy5b2i6LGh6IqC54K5ICovXG4gICAgY2xvdWRfeGlhbjpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwidGV4dOaWh+acrFwifSlcbiAgICBsYlRleHQ6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuWPl+S8pOWbvueJh1wifSlcbiAgICBodXJ0Tm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLliIDlhYnnibnmlYhcIn0pXG4gICAgY3V0RWZmZWN0OmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuWbnuihgOWKqOeUu+iKgueCuVwifSlcbiAgICBhZGRIcE5vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5LuZ6KeS6Imy5b2i6LGh6KOF6aWwXCJ9KVxuICAgIHhpYW5EZWNvcmF0ZTpjYy5Ob2RlW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLprZTop5LoibLlvaLosaHoo4XppbBcIn0pXG4gICAgbW9EZWNvcmF0ZTpjYy5Ob2RlW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLpm7foioLngrlcIn0pXG4gICAgcmF5Tm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLnp7Dlj7foioLngrlcIn0pXG4gICAgdGl0bGVOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLmoIfpopjlm77niYdcIn0pXG4gICAgdGl0bGVTcDpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBwZW9wbGVOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgY2xvdWROb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgLyoq5b2T5YmN5b2i6LGhICovXG4gICAgcHJvZmlsZTpzdHJpbmcgPSBcIjBcIjtcblxuICAgIC8qKueureeahOenu+WKqOi3neemuyAqL1xuICAgIHByaXZhdGUgX2Fycm93RGlzOm51bWJlciA9IDA7XG4gICAgLyoq566t55qE5pyA5bCP56e75Yqo6Led56a7ICovXG4gICAgcHJpdmF0ZSBfbWluQXJyb3dEaXM6bnVtYmVyID0gMDtcbiAgICAvKirnrq3nmoTmnIDlpKfnp7vliqjot53nprsgKi9cbiAgICBwcml2YXRlIF9tYXhBcnJvd0RpczpudW1iZXIgPSAwO1xuXG4gICAgLyoq6I635Y+W5pyA5bCP5pS75Ye76Led56a7ICovXG4gICAgZ2V0IG1pbkFycm93RGlzKCk6bnVtYmVyIHtyZXR1cm4gdGhpcy5fbWluQXJyb3dEaXM7fVxuICAgIC8qKuiuvue9ruacgOWwj+aUu+WHu+i3neemuyAqL1xuICAgIHNldCBtaW5BcnJvd0Rpcyh2YWx1ZTpudW1iZXIpIHt0aGlzLl9taW5BcnJvd0RpcyA9IHZhbHVlO31cblxuICAgIC8qKuiOt+WPluacgOWkp+aUu+WHu+i3neemuyAqL1xuICAgIGdldCBtYXhBcnJvd0RpcygpOm51bWJlciB7cmV0dXJuIHRoaXMuX21heEFycm93RGlzO31cbiAgICAvKirorr7nva7mnIDlpKfmlLvlh7vot53nprsgKi9cbiAgICBzZXQgbWF4QXJyb3dEaXModmFsdWU6bnVtYmVyKSB7dGhpcy5fbWF4QXJyb3dEaXMgPSB2YWx1ZTt9XG5cbiAgICAvKirojrflj5bnrq3nmoTot53nprsgKi9cbiAgICBnZXQgYXJyb3dEaXMoKTpudW1iZXIge3JldHVybiB0aGlzLl9hcnJvd0Rpczt9XG4gICAgLyoq6K6+572u566t55qE6Led56a7ICovXG4gICAgc2V0IGFycm93RGlzKHZhbHVlOm51bWJlcikge1xuICAgICAgICB0aGlzLl9hcnJvd0RpcyA9IE1hdGgubWF4KHRoaXMuX21pbkFycm93RGlzLHZhbHVlKTtcbiAgICAgICAgdGhpcy5fYXJyb3dEaXMgPSBNYXRoLm1pbih0aGlzLl9tYXhBcnJvd0Rpcyx2YWx1ZSk7XG4gICAgfVxuXG4gICAgLyoq5a2Q5by55pWw6YePICovXG4gICAgcHJpdmF0ZSBfYnVsbGV0TnVtOm51bWJlciA9IDE7XG5cbiAgICBnZXQgYnVsbGV0TnVtKCk6bnVtYmVyIHtyZXR1cm4gdGhpcy5fYnVsbGV0TnVtO31cbiAgICBzZXQgYnVsbGV0TnVtKHZhbHVlOm51bWJlcikge3RoaXMuX2J1bGxldE51bSA9IHZhbHVlO31cbiAgICBcbiAgICBnZXQgaW5pdEF0aygpe1xuICAgICAgICByZXR1cm4gdGhpcy5fYXRrU3BkO1xuICAgIH1cblxuICAgIC8qKuiOt+WPluaUu+mAnyAqL1xuICAgIGdldCBhdGtTcGQoKSB7XG4gICAgICAgIGxldCBhdGtTcGQgPSB0aGlzLl9hdGtTcGQgKyB0aGlzLmF0a1NwZEFkZDtcbiAgICAgICAgYXRrU3BkID0gTWF0aC5tYXgoYXRrU3BkLHRoaXMubWluQXRrU3BkKTtcbiAgICAgICAgYXRrU3BkID0gTWF0aC5taW4oYXRrU3BkLHRoaXMubWF4QXRrU3BkKTtcbiAgICAgICAgcmV0dXJuIGF0a1NwZDtcbiAgICB9XG4gICAgLyoq6K6+572u5pS76YCfICovXG4gICAgc2V0IGF0a1NwZChhdGtTcGQ6IG51bWJlcikge1xuICAgICAgICB0aGlzLl9hdGtTcGQgPSBNYXRoLm1heChhdGtTcGQsdGhpcy5fbWluQXRrU3BkKTtcbiAgICAgICAgdGhpcy5fYXRrU3BkID0gTWF0aC5taW4oYXRrU3BkLHRoaXMuX21heEF0a1NwZCk7XG4gICAgfVxuXG4gICAgLy/mr4/ooYzmnIDlpKfnmoTnrq3nmoTmlbDph49cbiAgICBwcml2YXRlIG1heFJvd0xlbmd0aDpudW1iZXIgPSAxMDtcblxuICAgIC8v5q+P5Y+q566tWOeahOmXtOmalFxuICAgIHByaXZhdGUgYXJyb3dYSW50ZXJ2YWw6bnVtYmVyID0gNTA7XG5cbiAgICBzeW50aGVzaXNGbGFnOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIGxhc3RTaG90VGltZTpudW1iZXIgPSAwO1xuXG4gICAgY3VyUm9sZVRpbWU6bnVtYmVyID0gMDtcblxuICAgIHhpYW5UaXRsZTpzdHJpbmdbXSA9IFtcIue+veWMluaIkOS7mVwiLFwi5aSp55WM5LiK5LuZXCIsXCLlpKfnvZfph5Hku5lcIl07XG4gICAgbW9UaXRsZTpzdHJpbmdbXSA9IFtcIuW8g+S4luWFpemtlFwiLFwi54K854ux6a2U546LXCIsXCLkv67nvZfml6Dlj4xcIl07XG4gICAgYm9zc1RpdGxlOnN0cmluZ1tdID0gW1wi5bCP6K+V54mb5YiAXCIsXCLliJ3pnLLplIvoipJcIixcIueCieeBq+e6r+mdklwiLFwi5a2k54us5rGC6LSlXCIsXCLpo57ljYflpKfkuZhcIl07XG5cbiAgICB4aWFuTW9JbmRleDpudW1iZXIgPSAwO1xuICAgIGJvc3NJbmRleDpudW1iZXIgPSAwO1xuXG5cbiAgICBiaW5kTGV2ZWwobGV2ZWw6IGxldmVsX3Blb3BsZUFyY2hlcnkpOiB2b2lkIHtcbiAgICAgICAgc3VwZXIuYmluZExldmVsKGxldmVsKTtcbiAgICAgICAgbGV0IHJvbGVEYXRhID0gbGV2ZWwucm9sZURhdGE7XG4gICAgICAgIGxldCByUGF0aCA9IHJvbGVEYXRhW1wicm9sZV9wYXRoXCJdO1xuICAgICAgICBtYWluUm9vdC5mcmFtZUJ1bmRsZS5sb2FkKGBJbWcvR2FtZS9jb21tb24vcGVvcGxlQXJjaGVyeVJvbGUvJHtyUGF0aH1gLGNjLlNwcml0ZUZyYW1lLChlcnIsc3BmOmNjLlNwcml0ZUZyYW1lKT0+e1xuICAgICAgICAgICAgaWYoZXJyKXtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWKoOi9veinkuiJsuWbvueJh+Wksei0pVwiKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnBlb3BsZU5vZGVfbm9ybWFsLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gc3BmO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBzdGFydCgpe1xuICAgICAgICB0aGlzLmNoYW5nZVByb2ZpbGUoXCIwXCIpO1xuICAgICAgICB0aGlzLmN1dEVmZmVjdC53aWR0aCA9IDA7XG4gICAgICAgIHRoaXMuY3V0RWZmZWN0LmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLnhpYW5EZWNvcmF0ZS5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBuLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5tb0RlY29yYXRlLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgIG4uYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnJheU5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgfVxuXG4gICAgc2hvdEJ1bGxldCgpe1xuICAgICAgICBsZXQgYnVsbGV0TnVtID0gdGhpcy5idWxsZXROdW07XG4gICAgICAgIGxldCBwb3NBcnk6bnVtYmVyW10gPSB0aGlzLmdldEFycm93UG9zKGJ1bGxldE51bSk7XG4gICAgICAgIHRoaXMucGVvcGxlTm9kZS5nZXRDb21wb25lbnQoY2MuQW5pbWF0aW9uKS5wbGF5KCk7XG4gICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJwZW9wbGVBcmNoZXJ5U291bmQvU2hvb3RcIik7XG4gICAgICAgIGZvcihsZXQgaSA9IDA7aTx0aGlzLmJ1bGxldE51bTtpKyspe1xuICAgICAgICAgICAgbGV0IGJ1bGxldCA9IHRoaXMubGV2ZWwuZ2V0T25lQnVsbGV0KCk7XG4gICAgICAgICAgICBjYy5Ud2Vlbi5zdG9wQWxsQnlUYXJnZXQoYnVsbGV0KTtcbiAgICAgICAgICAgIGxldCBicyA9IGJ1bGxldC5nZXRDb21wb25lbnQobGV2ZWxfUGVvcGxlQXJjaGVyeUJ1bGxldCk7XG4gICAgICAgICAgICBicy5tb3ZlU3BkID0gIE51bWJlcih0aGlzLmxldmVsLnBlb3BsZUFyY2hlcnlEYXRhW1wiYXJyb3dNb3ZlU3BkXCJdKTtcbiAgICAgICAgICAgIGJzLmF0ayA9IHRoaXMuc2hvdEF0aztcbiAgICAgICAgICAgIGJzLnNob3RMZWVjaCA9IHRoaXMuc2hvdExlZWNoO1xuICAgICAgICAgICAgYnMuY3JpdGljYWxQcm8gPSB0aGlzLmNyaXRpY2FsUHJvO1xuICAgICAgICAgICAgYnMuY3JpdGljYWxBZGRpdGlvbiA9IHRoaXMuY3JpdGljYWxBZGRpdGlvbjtcbiAgICAgICAgICAgIGJzLnNldE1heERpcyh0aGlzLmFycm93RGlzKTtcbiAgICAgICAgICAgIGJzLmluaXRCdWxsZXQoKTtcbiAgICAgICAgICAgIGxldCBwb3NYID0gdGhpcy5ub2RlLnggKyBwb3NBcnlbaV07XG4gICAgICAgICAgICBsZXQgdFg6bnVtYmVyID0gdGhpcy5ub2RlLng7XG4gICAgICAgICAgICB0aGlzLmxldmVsLm9uZVVuaXRCaW5kTGV2ZWwoYnMpO1xuICAgICAgICAgICAgYnVsbGV0LnNldFBvc2l0aW9uKHRYLHRoaXMubm9kZS55ICsyMzApO1xuICAgICAgICAgICAgYnVsbGV0LnNldFBhcmVudCh0aGlzLmxldmVsLnVuaXRDb250ZW50KTtcbiAgICAgICAgICAgIGNjLnR3ZWVuKGJ1bGxldCkudG8oMC4yLHt4OnBvc1h9KS5zdGFydCgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc2hvdCgpe1xuICAgICAgICBpZih0aGlzLmN1clJvbGVUaW1lIC0gdGhpcy5sYXN0U2hvdFRpbWUgPj0gMSAvIHRoaXMuYXRrU3BkKXtcbiAgICAgICAgICAgIHRoaXMubGFzdFNob3RUaW1lID0gdGhpcy5jdXJSb2xlVGltZTtcbiAgICAgICAgICAgIHRoaXMuc2hvdEJ1bGxldCgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25Db2xsaXNpb25FbnRlcihvdGhlcjogY2MuQ29sbGlkZXIsIHNlbGY6IGNjLkNvbGxpZGVyKTogdm9pZCB7XG4gICAgICAgIHN3aXRjaChvdGhlci50YWcpe1xuICAgICAgICAgICAgY2FzZSBwZW9wbGVBcmNoZXJ5VW5pdFRhZy5lbmVteTp7XG4gICAgICAgICAgICAgICAgLy8g56Kw5Yiw5LqG5pWM5pa5XG4gICAgICAgICAgICAgICAgbGV0IG9zID0gb3RoZXIubm9kZS5nZXRDb21wb25lbnQobGV2ZWxfcGVvcGxlQXJjaGVyeUVuZW15KTtcbiAgICAgICAgICAgICAgICBsZXQgaHAgPSBvcy5ocDtcbiAgICAgICAgICAgICAgICBvcy51bml0RGVhdGgoKTtcbiAgICAgICAgICAgICAgICB0aGlzLnVuaXRCZUh1cnQoaHAsXCIxXCIpO1xuICAgICAgICAgICAgICAgIG9zLnJlZFNoYXJrQW5pKCk7XG4gICAgICAgICAgICAgICAgaWYodGhpcy5wcm9maWxlID09IFwiMlwiKXtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jdXRBbmkoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIHBlb3BsZUFyY2hlcnlVbml0VGFnLm9wdGlvbjp7XG4gICAgICAgICAgICAgICAgLy8g56Kw5Yiw5LqG6YCJ6aG5XG4gICAgICAgICAgICAgICAgbGV0IG9zID0gb3RoZXIubm9kZS5nZXRDb21wb25lbnQobGV2ZWxfcGVvcGxlQXJjaGVyeU9wdGlvbik7XG4gICAgICAgICAgICAgICAgb3MuY2xlYXJHcm91cE9wdGlvbigpO1xuICAgICAgICAgICAgICAgIGxldCBvUHJvZmlsZSA9IG9zLm9wdGlvblR5cGU7XG4gICAgICAgICAgICAgICAgaWYodGhpcy5wcm9maWxlID09IFwiMFwiICYmIG9Qcm9maWxlICE9IFwiMFwiKXtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jaGFuZ2VQcm9maWxlKG9Qcm9maWxlKTtcbiAgICAgICAgICAgICAgICB9IFxuICAgICAgICAgICAgICAgIGxldCBvRGF0YSA9IG9zLmRhdGE7XG4gICAgICAgICAgICAgICAgaWYoIW9EYXRhKXtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBsZXQgd2F2ZURhdGEgPSBvcy53YXZhRGF0YTtcbiAgICAgICAgICAgICAgICBsZXQgb1R5cGUgPSB3YXZlRGF0YS5vcHRpb25fVHlwZTtcbiAgICAgICAgICAgICAgICBzd2l0Y2gob1R5cGUpe1xuICAgICAgICAgICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHRoaXMucHJvZmlsZSA9PSBcIjFcIil7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zaG93VGl0bGUoXCIwXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zaG93VGl0bGUoXCIxXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUob0RhdGEpO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjJcIjpcbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjNcIjpcbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjRcIjpcbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjVcIjp7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgZCA9IG9zLnN1cnZpdmVDYXRhc3Ryb3BoZURhdGE7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgc3VjY2Vzc1Byb0FyeTpudW1iZXJbXSA9IGQuc3Vydml2ZUNhdGFzdHJvcGhlX29wdGlvbl9wcm8uc3BsaXQoXCJ8XCIpLm1hcCgodik9PntcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gTnVtYmVyKHYpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgc3VjY2Vzc1BybzpudW1iZXIgPSBzdWNjZXNzUHJvQXJ5W29zLmdyb3VwSW5kZXhdO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYoTWF0aC5yYW5kb20oKSA8IHN1Y2Nlc3NQcm8pe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwucGFyc2VEYXRhQWRkUGVvcGxlKG9EYXRhKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnNob3dUaXRsZShcIjRcIik7XG4gICAgICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnJheUFuaSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1RpdGxlKFwiNVwiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGRlZmF1bHQ6e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwucGFyc2VEYXRhQWRkUGVvcGxlKG9EYXRhKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwuY3VyV2F2ZSArKztcbiAgICAgICAgICAgICAgICBvcy51bml0RGVhdGgoKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKXtcbiAgICAgICAgLy/lpoLmnpzmuLjmiI/lt7Lnu4/mmoLlgZzliJnnm7TmjqVyZXR1cm5cbiAgICAgICAgdGhpcy5yZWZyZW5zaFRleHQoKTtcbiAgICAgICAgaWYodGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzdXBlci51cGRhdGUoZHQpO1xuICAgICAgICB0aGlzLmN1clJvbGVUaW1lICs9IGR0O1xuICAgICAgICB0aGlzLnNob3QoKTtcbiAgICB9XG5cbiAgICByZWZyZW5zaFRleHQoKXtcbiAgICAgICAgLy8gdGhpcy5sYlRleHQuc3RyaW5nID0gYOihgOmHj1xcbiR7dGhpcy5ocH1cXG7mlLvpgJ9cXG4ke3RoaXMuYXRrU3BkfVxcbuaUu+WHu+WKm1xcbiR7dGhpcy5hdGt9XFxu5rC45LmF5pS75Ye7XFxuJHtPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmF0a0FkZGl0aW9ufWA7XG4gICAgICAgIHRoaXMubGJUZXh0LnN0cmluZyA9IGAke3RoaXMuaHB9YDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDojrflj5bnrq3nmoTkvY3nva5cbiAgICAgKiBAcGFyYW0gbGVuZ3RoIOeureeahOaVsOmHj1xuICAgICAqIEByZXR1cm5zIOeureeahOS9jee9rlxuICAgICAqL1xuICAgIGdldEFycm93UG9zKGxlbmd0aDpudW1iZXIpe1xuICAgICAgICBsZXQgcG9zQXJ5Om51bWJlcltdID0gW107XG4gICAgICAgIGxldCByb3dDb3VudDpudW1iZXIgPSAwO1xuICAgICAgICByb3dDb3VudCA9IGxlbmd0aDsgLy8obGVuZ3RoICUgdGhpcy5tYXhSb3dMZW5ndGggPT0gMCkgPyB0aGlzLm1heFJvd0xlbmd0aCA6IGxlbmd0aCAlIHRoaXMubWF4Um93TGVuZ3RoO1xuICAgICAgICBsZXQgaW50ZXJ2YWwgPSByb3dDb3VudCAlIDIgPT0gMCA/IHRoaXMuYXJyb3dYSW50ZXJ2YWwgLyAyIDogMDtcbiAgICAgICAgbGV0IGhhbGZMZW5ndGg6bnVtYmVyID0gTWF0aC5mbG9vcihyb3dDb3VudCAvIDIpO1xuICAgICAgICBpZihyb3dDb3VudCAlIDIgIT0gMCl7XG4gICAgICAgICAgICBwb3NBcnkucHVzaCgwKTtcbiAgICAgICAgfVxuICAgICAgICBmb3IobGV0IGogPSAwOyBqIDwgaGFsZkxlbmd0aDsgaisrKXtcbiAgICAgICAgICAgIGxldCBpbmRleCA9IGogKyAxO1xuICAgICAgICAgICAgbGV0IG9uZVZlY1ggPSBpbmRleCAqIHRoaXMuYXJyb3dYSW50ZXJ2YWwgLSBpbnRlcnZhbDtcbiAgICAgICAgICAgIGxldCB0d29WZWNYID0gLWluZGV4ICogdGhpcy5hcnJvd1hJbnRlcnZhbCArIGludGVydmFsO1xuICAgICAgICAgICAgcG9zQXJ5LnB1c2gob25lVmVjWCk7XG4gICAgICAgICAgICBwb3NBcnkudW5zaGlmdCh0d29WZWNYKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcG9zQXJ5O1xuICAgIH1cblxuICAgIGFzeW5jIHVuaXREZWF0aCgpe1xuICAgICAgICAvLyB0aGlzLmxldmVsLmdhbWVGYWlsKCk7XG4gICAgICAgIC8vIGlmKHRoaXMubGFzdFdhdmVGbGFnKXtcbiAgICAgICAgLy8g5omT5byA6I635b6X5L+u5Li655WM6Z2iXG4gICAgICAgIHRoaXMubGV2ZWwub3Blbk1vbmV5UGFnZShmYWxzZSk7XG4gICAgICAgIHN1cGVyLnVuaXREZWF0aCgpO1xuICAgIH1cblxuICAgIHVuaXREZXN0cm95KCl7XG4gICAgICAgIHRoaXMucGVvcGxlTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBhbGl2ZSgpe1xuICAgICAgICB0aGlzLmlzRGVhdGggPSBmYWxzZTtcbiAgICAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Db2xsaWRlcikuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIHRoaXMucGVvcGxlTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDI1NTtcblxuICAgICAgICB0aGlzLmxldmVsLnBhcnNlRGF0YUFkZFBlb3BsZSh7cGFyYW1fdHlwZTpcIjBcIixvcHRpb25fcGFyYW06XCIxMDAwXCJ9KVxuXG4gICAgICAgIC8vIHRoaXMuaHAgPSBNYXRoLm1pbihOdW1iZXIodGhpcy5sZXZlbC5wZW9wbGVBcmNoZXJ5RGF0YVtcImluaXRIcFwiXSksdGhpcy5tYXhIcCk7XG4gICAgfVxuXG4gICAgYXN5bmMgdW5pdEJlSHVydEFuaSgpe1xuICAgICAgICByZXR1cm47XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLm5vZGUpO1xuICAgICAgICB0aGlzLmh1cnROb2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkuZGVsYXkoMC4yKS5jYWxsKCgpPT57XG4gICAgICAgICAgICB0aGlzLmh1cnROb2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9KS5zdGFydCgpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOabtOaUueinkuiJsuearuiCpFxuICAgICAqIEBwYXJhbSBza2luSWQg55qu6IKkaWRcbiAgICAgKi9cbiAgICBjaGFuZ2VSb2xlU2tpbihza2luSWQ6c3RyaW5nKXtcbiAgICAgICAgaWYodGhpcy5wZW9wbGVOb2RlKXtcbiAgICAgICAgICAgIHRoaXMucGVvcGxlTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZih0aGlzLmNsb3VkTm9kZSl7XG4gICAgICAgICAgICB0aGlzLmNsb3VkTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBzd2l0Y2goc2tpbklkKXtcbiAgICAgICAgICAgIGNhc2UgXCIwXCI6e1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnBlb3BsZU5vZGUgPSB0aGlzLnBlb3BsZU5vZGVfbm9ybWFsO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmNsb3VkTm9kZSA9IHRoaXMuY2xvdWRfbm9ybWFsO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjFcIjp7XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5wZW9wbGVOb2RlID0gdGhpcy5wZW9wbGVOb2RlX3hpYW47XG4gICAgICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUgPSB0aGlzLmNsb3VkX3hpYW47XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiMlwiOntcbiAgICAgICAgICAgICAgICAvLyB0aGlzLnBlb3BsZU5vZGUgPSB0aGlzLnBlb3BsZU5vZGVfbW87XG4gICAgICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUgPSB0aGlzLmNsb3VkX21vO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMucGVvcGxlTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLmNsb3VkTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgIH1cbiAgICBcbiAgICAvKipcbiAgICAgKiDmm7TmlLnop5LoibLnsbvlnotcbiAgICAgKiBAcGFyYW0gcHJvZmlsZVR5cGUgMCDmma7pgJogMeS7mSAy6a2UXG4gICAgICovXG4gICAgY2hhbmdlUHJvZmlsZShwcm9maWxlVHlwZTpzdHJpbmcpe1xuICAgICAgICB0aGlzLnByb2ZpbGUgPSBwcm9maWxlVHlwZTtcbiAgICAgICAgdGhpcy5jaGFuZ2VSb2xlU2tpbihwcm9maWxlVHlwZSk7XG4gICAgICAgIHN3aXRjaChwcm9maWxlVHlwZSl7XG4gICAgICAgICAgICBjYXNlIFwiMFwiOntcbiAgICAgICAgICAgICAgICB0aGlzLnhpYW5EZWNvcmF0ZS5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICAgICAgICAgIG4uYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgdGhpcy5tb0RlY29yYXRlLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgICAgICAgICAgbi5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCIxXCI6e1xuICAgICAgICAgICAgICAgIHRoaXMueGlhbkRlY29yYXRlLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgICAgICAgICAgbi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjJcIjp7XG4gICAgICAgICAgICAgICAgdGhpcy5tb0RlY29yYXRlLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgICAgICAgICAgbi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgY3V0QW5pKCl7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLmN1dEVmZmVjdCk7XG4gICAgICAgIHRoaXMuY3V0RWZmZWN0LmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMuY3V0RWZmZWN0LndpZHRoID0gMDtcbiAgICAgICAgdGhpcy5jdXRFZmZlY3Qub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5jdXRFZmZlY3QpLnRvKDAuMSwge3dpZHRoOiAzMjB9KS50bygwLjEse29wYWNpdHk6MH0pLnN0YXJ0KCk7XG4gICAgfVxuXG4gICAgYWRkSHBBbmkoKXtcbiAgICAgICAgdGhpcy5hZGRIcE5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgbGV0IGFuaSA9IHRoaXMuYWRkSHBOb2RlLmdldENvbXBvbmVudChjYy5BbmltYXRpb24pO1xuICAgICAgICBhbmkucGxheSgpO1xuICAgICAgICBhbmkub24oJ2ZpbmlzaGVkJyx0aGlzLm9uQWRkSHBGaW5pc2hlZCx0aGlzKTtcbiAgICB9XG5cbiAgICBvbkFkZEhwRmluaXNoZWQoKXtcbiAgICAgICAgdGhpcy5hZGRIcE5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgfVxuXG4gICAgYWRkT25lV2VhcG9uKHdlYXBvbklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICAgICAgc3VwZXIuYWRkT25lV2VhcG9uKHdlYXBvbklkKTtcbiAgICAgICAgbGV0IGRhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5TWFnaWNXZWFwb24sd2VhcG9uSWQpO1xuICAgICAgICBsZXQgY2FuX3N5bnRoZXNpc19pZCA9IGRhdGFbXCJjYW5fc3ludGhlc2lzX2lkXCJdO1xuICAgICAgICBsZXQgc3ludGhlc2lzSWQgPSBkYXRhW1wic3ludGhlc2lzX2lkXCJdO1xuICAgICAgICBpZihjYW5fc3ludGhlc2lzX2lkICYmIHN5bnRoZXNpc0lkICYmICF0aGlzLnN5bnRoZXNpc0ZsYWcpe1xuICAgICAgICAgICAgaWYodGhpcy5fd2VhcG9ucy5pbmNsdWRlcyhjYW5fc3ludGhlc2lzX2lkKSl7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5yb2xlQWRkV2VhcG9uKHN5bnRoZXNpc0lkKTtcbiAgICAgICAgICAgICAgICB0aGlzLnN5bnRoZXNpc0ZsYWcgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwub3BlblN5bnRoUGFnZShzeW50aGVzaXNJZCxjYW5fc3ludGhlc2lzX2lkLHdlYXBvbklkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGdldFdlYXBvbnMoKXtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3dlYXBvbnM7XG4gICAgfVxuXG4gICAgLyoq6Zu35YqI5Yqo55S7ICovXG4gICAgcmF5QW5pKCl7XG4gICAgICAgIHRoaXMucmF5Tm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICBsZXQgYW5pOmNjLkFuaW1hdGlvbiA9IHRoaXMucmF5Tm9kZS5nZXRDb21wb25lbnQoY2MuQW5pbWF0aW9uKTtcbiAgICAgICAgYW5pLnBsYXkoXCJhbmltYXRpb25cIik7XG4gICAgICAgIGFuaS5vbihcImZpbmlzaGVkXCIsKCk9PntcbiAgICAgICAgICAgIHRoaXMucGVvcGxlTm9kZV9ub3JtYWwuY29sb3IgPSBjYy5jb2xvcig1MCw1MCw1MCk7XG4gICAgICAgICAgICBjYy50d2Vlbih0aGlzLnBlb3BsZU5vZGVfbm9ybWFsKS5kZWxheSgxKS5jYWxsKCgpPT57XG4gICAgICAgICAgICAgICAgdGhpcy5wZW9wbGVOb2RlX25vcm1hbC5jb2xvciA9IGNjLmNvbG9yKDI1NSwyNTUsMjU1KTtcbiAgICAgICAgICAgIH0pLnN0YXJ0KCk7XG4gICAgICAgICAgICB0aGlzLnJheU5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWxleekuuensOWPt1xuICAgICAqIEBwYXJhbSB0aXRsZVR5cGUg56ew5Y+357G75Z6LIDDvvJrku5kgMe+8mumtlCAy77yaYm9zcyAz77ya5rOV5a6dIDQg5rih5Yqr5oiQ5YqfIDXmuKHliqvlpLHotKVcbiAgICAgKiAqL1xuICAgIHNob3dUaXRsZSh0aXRsZVR5cGU6c3RyaW5nKXtcbiAgICAgICAgbGV0IHNwZjpjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG4gICAgICAgIGxldCB0aXRsZU5vZGU6Y2MuTm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMudGl0bGVOb2RlKTtcbiAgICAgICAgbGV0IHNwOmNjLlNwcml0ZSA9IHRpdGxlTm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgbGV0IGxiOmNjLkxhYmVsID0gdGl0bGVOb2RlLmdldENoaWxkQnlOYW1lKFwibGJUaXRsZVwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBsZXQgY2hhdDpzdHJpbmcgPSBcIlwiO1xuICAgICAgICBzd2l0Y2godGl0bGVUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgXCIwXCI6e1xuICAgICAgICAgICAgICAgIHNwZiA9IHRoaXMudGl0bGVTcFswXTtcbiAgICAgICAgICAgICAgICBpZih0aGlzLnhpYW5Nb0luZGV4ID49IHRoaXMueGlhblRpdGxlLmxlbmd0aCl7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMueGlhbk1vSW5kZXggPSB0aGlzLnhpYW5UaXRsZS5sZW5ndGggLSAxO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjaGF0ID0gdGhpcy54aWFuVGl0bGVbdGhpcy54aWFuTW9JbmRleF07XG4gICAgICAgICAgICAgICAgdGhpcy54aWFuTW9JbmRleCArKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCIxXCI6e1xuICAgICAgICAgICAgICAgIHNwZiA9IHRoaXMudGl0bGVTcFsxXTtcbiAgICAgICAgICAgICAgICBpZih0aGlzLnhpYW5Nb0luZGV4ID49IHRoaXMubW9UaXRsZS5sZW5ndGgpe1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnhpYW5Nb0luZGV4ID0gdGhpcy5tb1RpdGxlLmxlbmd0aCAtIDE7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNoYXQgPSB0aGlzLm1vVGl0bGVbdGhpcy54aWFuTW9JbmRleF07XG4gICAgICAgICAgICAgICAgdGhpcy54aWFuTW9JbmRleCArKztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCIyXCI6e1xuICAgICAgICAgICAgICAgIHNwZiA9IHRoaXMudGl0bGVTcFswXTtcbiAgICAgICAgICAgICAgICBpZih0aGlzLmJvc3NJbmRleCA+PSB0aGlzLmJvc3NUaXRsZS5sZW5ndGgpe1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmJvc3NJbmRleCA9IHRoaXMuYm9zc1RpdGxlLmxlbmd0aCAtIDE7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNoYXQgPSB0aGlzLmJvc3NUaXRsZVt0aGlzLmJvc3NJbmRleF07XG4gICAgICAgICAgICAgICAgdGhpcy5ib3NzSW5kZXggKys7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiM1wiOntcbiAgICAgICAgICAgICAgICBzcGYgPSB0aGlzLnRpdGxlU3BbMF07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiNFwiOntcbiAgICAgICAgICAgICAgICBpZih0aGlzLnByb2ZpbGUgPT0gXCIxXCIpe1xuICAgICAgICAgICAgICAgICAgICBzcGYgPSB0aGlzLnRpdGxlU3BbMF07XG4gICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgIHNwZiA9IHRoaXMudGl0bGVTcFsxXTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgY2hhdCA9IFwi5rih5Yqr5oiQ5YqfXCI7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcInBlb3BsZUFyY2hlcnlTb3VuZC9Eb29yXCIpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjVcIjp7XG4gICAgICAgICAgICAgICAgc3BmID0gdGhpcy50aXRsZVNwWzJdO1xuICAgICAgICAgICAgICAgIGNoYXQgPSBcIua4oeWKq+Wksei0pVwiO1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJwZW9wbGVBcmNoZXJ5U291bmQvUmVkRG9vclwiKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBzcC5zcHJpdGVGcmFtZSA9IHNwZjtcbiAgICAgICAgbGIuc3RyaW5nID0gY2hhdDtcbiAgICAgICAgdGl0bGVOb2RlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xuICAgICAgICB0aXRsZU5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGl0bGVOb2RlLnpJbmRleCA9IDEwMDA7XG4gICAgICAgIHRpdGxlTm9kZS5zY2FsZSA9IDA7XG4gICAgICAgIGNjLnR3ZWVuKHRpdGxlTm9kZSkudG8oMC4yLHtzY2FsZToxfSx7ZWFzaW5nOmNjLmVhc2luZy5iYWNrT3V0fSkuZGVsYXkoMikudG8oMC41LHtvcGFjaXR5OjB9KS5jYWxsKCgpPT57XG4gICAgICAgICAgICB0aXRsZU5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgdGl0bGVOb2RlLnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICAgICAgfSkuc3RhcnQoKTtcbiAgICB9XG5cbn1cbiJdfQ==