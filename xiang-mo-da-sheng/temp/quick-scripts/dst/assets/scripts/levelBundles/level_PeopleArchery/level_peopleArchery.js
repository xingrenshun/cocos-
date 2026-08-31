
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/level_peopleArchery.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '33fa5y6f7tIKYZAesvgZncO', 'level_peopleArchery');
// scripts/levelBundles/level_PeopleArchery/level_peopleArchery.ts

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
var LevelBase_1 = require("../../Game/Base/LevelBase");
var gameEngine_1 = require("../../engines/gameEngine");
var CsvFileKind_1 = require("../../engines/libs/CsvFileKind");
var data_control_1 = require("../../engines/libs/data_control");
var level_PeopleArcheryUnitBase_1 = require("./base/level_PeopleArcheryUnitBase");
var level_peopleArcheryOption_1 = require("./unit/level_peopleArcheryOption");
var level_peopleArcheryPeople_1 = require("./unit/level_peopleArcheryPeople");
var level_peopleArcheryEnemy_1 = require("./unit/level_peopleArcheryEnemy");
var level_peopleArcheryBox_1 = require("./unit/level_peopleArcheryBox");
var level_peopleArchery_openBoxPage_1 = require("./page/level_peopleArchery_openBoxPage");
var level_peopleArcheryBullet_1 = require("./unit/level_peopleArcheryBullet");
var MainRoot_1 = require("../../Game/MainRoot");
var Enum_1 = require("../../Game/Enum");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArchery = /** @class */ (function (_super) {
    __extends(level_peopleArchery, _super);
    function level_peopleArchery() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**角色content */
        _this.unitContent = null;
        /**角色预制体 */
        _this.peopleP = null;
        /**箭预制体 */
        _this.arrowP = null;
        /**敌方预制体 */
        _this.enemyP = null;
        /**选项预制体 */
        _this.optionP = null;
        _this.boxPrefab = null;
        _this.openBoxPagePrefab = null;
        _this.resultP = null;
        _this.btnStart = null;
        _this.subP = null;
        _this.touchNode = null;
        _this.testFlag = false;
        _this.lbParam = null;
        /**角色左右移动的最小X坐标 */
        _this.peopleMinX = -150;
        /**角色左右移动的最大X坐标 */
        _this.peopleMaxX = 150;
        /**子弹节点池 */
        _this.bulletPool = new cc.NodePool();
        /**游戏是否暂停 */
        _this.gamePauseFlag = true;
        /**关卡数据 */
        _this.peopleArcheryData = null;
        /**当前地图移动的总距离 */
        _this.moveDis = 0;
        /**当前波次移动的距离 */
        _this.waveDis = 0;
        /**当前波次 */
        _this.realWave = 3;
        /**游戏时间 */
        _this.gameTime = 0;
        /**造成的伤害 */
        _this.damage = 0;
        /**杀敌数 */
        _this.killCount = 0;
        /**当前波次 */
        _this.curWave = 0;
        /**最大波次 */
        _this.maxWave = 0;
        _this.allWaves = [];
        _this.firstFlag = true;
        /**当前角色 */
        _this.role = null;
        _this.infinityFlag = false;
        _this.infinityHpData = null;
        _this.roleData = null;
        _this.curMoney = 0;
        _this.inGamePage = null;
        return _this;
    }
    level_peopleArchery.prototype.Init = function (info) {
        return __awaiter(this, void 0, Promise, function () {
            var inGamePrams, page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.levelInfo = info;
                        this.m_mode = info.mode;
                        this.tips = info.tips;
                        inGamePrams = {
                            mode: this.m_mode,
                            levelInfo: this.levelInfo,
                            title: info.title,
                            tips: info.tips,
                            hideTitle: info.hideTitle
                        };
                        this.infinityFlag = this.levelInfo["infinityFlag"];
                        this.infinityHpData = gameEngine_1.default.getManagers().csvDataManager.getCsvData(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryInfinityEnemyHp);
                        gameEngine_1.default.getManagers().soundMgr.loadSoundBundle("peopleArcherySound");
                        this.roleData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole, gameEngine_1.default.getManagers().peopleArcheryManager.getData().curUseRoleId);
                        return [4 /*yield*/, this.initLevel()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_INGAME_PAGE, inGamePrams)];
                    case 2:
                        page = _a.sent();
                        page.bindLevel(this);
                        this.inGamePage = page;
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery.prototype.start = function () {
        if (gameEngine_1.default.getServices().ossSrv.getPlatform() == "tt") {
            this.testFlag = false;
        }
    };
    level_peopleArchery.prototype.initLevel = function () {
        return __awaiter(this, void 0, void 0, function () {
            var ids, _i, ids_1, i, waveData, enemyType, bossPro, bigPro, middle_pro;
            return __generator(this, function (_a) {
                this.peopleArcheryData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTimeLine, this.levelInfo.level);
                ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile[this.peopleArcheryData["timeLineFileName"]]);
                for (_i = 0, ids_1 = ids; _i < ids_1.length; _i++) {
                    i = ids_1[_i];
                    waveData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile[this.peopleArcheryData["timeLineFileName"]], i);
                    enemyType = -1;
                    bossPro = Number(waveData["boss_pro"]);
                    bigPro = Number(waveData["big_pro"]);
                    middle_pro = Number(waveData["middle_pro"]);
                    enemyType = Math.random() < bossPro ? 0 : enemyType;
                    if (enemyType != 0) {
                        if (Math.random() < bigPro) {
                            enemyType = 1;
                        }
                        else if (Math.random() < middle_pro) {
                            enemyType = 2;
                            this.maxWave++;
                        }
                        else {
                            enemyType = 3;
                            this.maxWave++;
                        }
                    }
                    this.allWaves.push(enemyType);
                }
                this.moveDis = -Number(this.peopleArcheryData["start_dis"]);
                this.curMoney = Number(this.peopleArcheryData["complete_money"]);
                this.curWave = 0;
                this.addRole(1);
                this.createStartWave();
                return [2 /*return*/];
            });
        });
    };
    /**移动 */
    level_peopleArchery.prototype.onTouchMoveRoleNode = function (e) {
        if (this.gamePauseFlag) {
            return;
        }
        var delta = e.getDelta();
        var dx = delta.x;
        var px = this.role.node.x;
        if (px + dx > this.peopleMaxX) {
            dx = this.peopleMaxX - px;
        }
        else if (px + dx < this.peopleMinX) {
            dx = this.peopleMinX - px;
        }
        this.role.node.x += dx;
    };
    /**
     * 加载指定数量的角色
     * @param roleCount 需要加载的角色数量
     */
    level_peopleArchery.prototype.addRole = function (roleCount) {
        for (var i = 0; i < roleCount; i++) {
            var role = cc.instantiate(this.peopleP);
            var rs = role.getComponent(level_peopleArcheryPeople_1.default);
            this.role = rs;
            this.initRoleData(role);
            this.oneUnitBindLevel(rs);
            role.setParent(this.unitContent);
            role.setPosition(0, 300);
            this.touchNode.on('touchmove', this.onTouchMoveRoleNode, this);
        }
    };
    level_peopleArchery.prototype.initRoleData = function (role) {
        var fileName = this.roleData["role_file"];
        var level = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(this.roleData.role_id).level;
        var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem("config/csv/peopleArchery/role/" + fileName, level);
        console.log("角色数据：", data);
        var rs = role.getComponent(level_peopleArcheryPeople_1.default);
        rs.minArrowDis = Number(this.peopleArcheryData["min_arrowDis"]);
        rs.maxArrowDis = Number(this.peopleArcheryData["max_arrowDis"]);
        rs.minAtkSpd = Number(this.peopleArcheryData["min_atk_spd"]);
        rs.maxAtkSpd = Number(this.peopleArcheryData["max_atk_spd"]);
        rs.minAtk = Number(this.peopleArcheryData["min_atk"]);
        rs.maxHp = Number(data["hp"]);
        rs.hp = Number(data["hp"]);
        rs.atk = Number(data["atk"]); // + O1HD.getManagers().peopleArcheryManager.getData().atkAddition;
        rs.atkSpd = Number(this.peopleArcheryData["initAtkSpd"]);
        rs.moveSpd = Number(this.peopleArcheryData["initMoveSpd"]);
        rs.arrowDis = Number(this.peopleArcheryData["initArrowDis"]);
        rs.bulletNum = Number(this.peopleArcheryData["init_arrowNum"]);
        rs.atkAddition = Number(this.peopleArcheryData["atk_addition"]);
        rs.strikeRecover = Number(this.peopleArcheryData["strike_recover"]);
        rs.hpBenefit = Number(this.peopleArcheryData["hp_benefit"]);
        rs.revitAlize = Number(this.peopleArcheryData["revit_alize"]); // + O1HD.getManagers().peopleArcheryManager.getData().revitAlize;
        var active_Talent = data["active_Talent"];
        var activeTalent = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTalent, active_Talent);
        var activeFile = activeTalent["talent_file"];
        var activeData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem("config/csv/peopleArchery/talent/" + activeFile, level);
        // 激活主动技能
        var activeTypes = activeData["param_type"].split("|");
        var activeParams = activeData["param_num"].split("|");
        for (var i = 0; i < activeTypes.length; i++) {
            var data_1 = { param_type: activeTypes[i], option_param: activeParams[i] };
            this.parseDataAddPeople(data_1);
        }
        //激活被动技能
        var peoples = gameEngine_1.default.getManagers().peopleArcheryManager.getData().unlockRole;
        for (var _i = 0, peoples_1 = peoples; _i < peoples_1.length; _i++) {
            var people = peoples_1[_i];
            var pId = people.id;
            var pLevel = people.level;
            var roleData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole, pId);
            var rFileName = roleData["role_file"];
            var rData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem("config/csv/peopleArchery/role/" + rFileName, level);
            var passive_Talent = rData["passive_Talent"];
            var passiveTalent = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTalent, passive_Talent);
            var passiveFile = passiveTalent["talent_file"];
            var passiveData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem("config/csv/peopleArchery/talent/" + passiveFile, pLevel);
            var passiveTypes = passiveData["param_type"].split("|");
            var passiveParams = passiveData["param_num"].split("|");
            for (var i = 0; i < passiveTypes.length; i++) {
                var data_2 = { param_type: passiveTypes[i], option_param: passiveParams[i] };
                this.parseDataAddPeople(data_2);
            }
        }
        //测试数据
        // rs.criticalPro = 0.5;
        // rs.criticalAddition = 1.5;
        // rs.shotLeech = 0.2;
        // rs.maxHpAddition = 0.2;
        // rs.revitalizeAddition = 0.2;
        // rs.reduceDamage = 0.2;
        // rs.bossHpReduce = 0.2;
        // rs.revitalizePercent = 0.2;
        // rs.bossDeathRevitalizePercent = 0.2;
    };
    level_peopleArchery.prototype.oneUnitBindLevel = function (unit) {
        unit.bindLevel(this);
    };
    /**获取一个子弹节点 */
    level_peopleArchery.prototype.getOneBullet = function () {
        var bullet = null;
        if (this.bulletPool.size() > 0) {
            bullet = this.bulletPool.get();
        }
        else {
            bullet = cc.instantiate(this.arrowP);
        }
        return bullet;
    };
    level_peopleArchery.prototype.update = function (dt) {
        if (this.testFlag && this.role) {
            this.lbParam.string = "\n            \u6700\u5927\u8840\u91CF\uFF1A" + this.role.maxHp + "\n            \u8840\u91CF\uFF1A" + this.role.hp + "\n            \u653B\u901F\uFF1A" + this.role.atkSpd + "\n            \u653B\u51FB\u529B\uFF1A" + this.role.atk + "\n            \u6C38\u4E45\u653B\u51FB\uFF1A" + gameEngine_1.default.getManagers().peopleArcheryManager.getData().atkAddition + "\n            \u649E\u51FB\u56DE\u590D\uFF1A" + this.role.strikeRecover + "\n            \u8840\u91CF\u6536\u76CA\uFF1A" + this.role.hpBenefit + "\n            \u6BCF\u4E24\u79D2\u56DE\u8840\uFF1A" + this.role.revitAlize + "\n            \u653B\u51FB\u52A0\u6210\uFF1A" + this.role.atkAddition + "\n            \u4F24\u5BB3\u51CF\u514D\uFF1A " + this.role.reduceDamage + "\n            \u66B4\u51FB\u7387\uFF1A" + this.role.criticalPro + "\n            \u66B4\u51FB\u4F24\u5BB3\uFF1A" + this.role.criticalAddition + "\n            \u8840\u91CF\u4E0A\u9650\uFF1A" + this.role.maxHpAddition + "\n            \u56DE\u8840\u589E\u5F3A\uFF1A" + this.role.revitalizeAddition + "\n            boss\u8840\u91CF\u964D\u4F4E\uFF1A" + this.role.bossHpReduce + "\n            \u6BCF\u4E94\u79D2\u56DE\u590D\u8840\u91CF\uFF1A" + this.role.revitalizePercent + "\n            \u5C04\u51FB\u5438\u8840\uFF1A" + this.role.shotLeech + "\n            \u91D1\u5E01\u52A0\u6210\uFF1A" + this.role.goldAddition + "\n            \u51FB\u8D25boss\u56DE\u8840\uFF1A" + this.role.bossDeathRevitalizePercent + "\n            ";
        }
        if (this.gamePauseFlag) {
            return;
        }
        var moveSpeed = this.getRoleMoveSpd();
        var moveDis = moveSpeed * dt;
        this.moveDis += moveDis;
        this.waveDis += moveDis;
        this.gameTime += dt;
        if (this.waveDis >= this.peopleArcheryData["oneWaveDis"]) {
            this.waveDis = 0;
            // 创建一波
            this.createOneWave(this.realWave);
            this.realWave++;
        }
    };
    //创建开始波次
    level_peopleArchery.prototype.createStartWave = function () {
        for (var i = 0; i < this.realWave; i++) {
            this.createOneWave(i);
        }
    };
    level_peopleArchery.prototype.createOneWave = function (waveIndex) {
        var ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile[this.peopleArcheryData["timeLineFileName"]]);
        if (this.realWave >= ids.length) {
            return;
        }
        var lastWaveFlag = false;
        if (this.realWave == ids.length - 1) {
            lastWaveFlag = true;
        }
        var waveData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile[this.peopleArcheryData["timeLineFileName"]], waveIndex + 1);
        var waveInterval = Number(this.peopleArcheryData["oneWaveDis"]);
        var maxY = (waveIndex + 1) * waveInterval;
        var minY = maxY - waveInterval;
        var addY = minY - this.moveDis;
        var posAry = data_control_1.default.randomSortArray([cc.v2(this.peopleMinX, waveInterval * 0.4), cc.v2(this.peopleMaxX, waveInterval * 0.4), cc.v2(this.peopleMinX, waveInterval * 0.6), cc.v2(this.peopleMaxX, waveInterval * 0.6)]);
        var posCopy = [];
        var enemyNum = Number(waveData["enemy_num"]);
        var num = Math.random() < enemyNum % 1 ? 1 : 0;
        var realNum = Math.floor(enemyNum) + num;
        var hasOption = true;
        var enemyType = -1;
        var enemyHp = Number(waveData["wave_hp"]);
        if (this.infinityFlag) {
            var infinityWaveData = Number(this.infinityHpData[waveIndex + 1][this.infinityHpData["title"]["enemyHp_" + gameEngine_1.default.getManagers().peopleArcheryManager.getData().curInfinityLevel]]);
            enemyHp = Number(infinityWaveData);
        }
        var hpRatio = 0;
        var boss_hp_reduce = 0;
        enemyType = this.allWaves[waveIndex];
        switch (enemyType) {
            case 0: {
                posAry = data_control_1.default.randomSortArray([cc.v2(0, waveInterval)]);
                realNum = 1;
                hasOption = false;
                hpRatio = Number(this.peopleArcheryData["boss_hp_ratio"]);
                boss_hp_reduce = this.role.bossHpReduce;
                break;
            }
            case 1: {
                hasOption = false;
                posAry = data_control_1.default.randomSortArray([cc.v2(0, waveInterval)]);
                hpRatio = Number(this.peopleArcheryData["big_hp_ratio"]);
                boss_hp_reduce = this.role.bossHpReduce;
                break;
            }
            case 2: {
                hpRatio = Number(this.peopleArcheryData["middle_hp_ratio"]);
                break;
            }
            case 3: {
                hpRatio = Number(this.peopleArcheryData["small_hp_ratio"]);
                break;
            }
        }
        posCopy = posAry.concat();
        for (var i = 0; i < realNum; i++) {
            if (posAry.length < 1) {
                posAry = posCopy.concat();
            }
            switch (enemyType) {
                case 2:
                case 3: {
                    var pro = waveData["middle_pro"];
                    if (Math.random() < pro) {
                        hpRatio = Number(this.peopleArcheryData["middle_hp_ratio"]);
                        enemyType = 2;
                    }
                    else {
                        hpRatio = Number(this.peopleArcheryData["small_hp_ratio"]);
                        enemyType = 3;
                    }
                    break;
                }
            }
            var pos = posAry.pop();
            pos.y += addY;
            var enemyNode = cc.instantiate(this.enemyP);
            var es = enemyNode.getComponent(level_peopleArcheryEnemy_1.default);
            this.oneUnitBindLevel(es);
            es.bindType(enemyType, lastWaveFlag, waveData);
            var hp = enemyHp * hpRatio;
            // if(enemyType == 0 || enemyType == 1){
            //     console.log(hp,"原有血量");
            // }
            hp -= hp * boss_hp_reduce;
            // if(enemyType == 0 || enemyType == 1){
            //     console.log(hp,"现有血量");
            // }
            es.maxHp = hp;
            es.hp = hp;
            enemyNode.setParent(this.unitContent);
            enemyNode.setPosition(pos);
        }
        if (hasOption) {
            var nowWaveOptionType = waveData["option_Type"];
            var optionNodes = [];
            var firstFlag = this.firstFlag;
            var roleProfile = this.role.profile;
            var createOptionsCount = roleProfile != "0" && nowWaveOptionType == "1" ? 1 : 2;
            var optionStr = waveData.arise_options;
            var optionWeightStr = waveData.arise_options_weight;
            var surviveCatastropheData = null;
            switch (nowWaveOptionType) {
                case "1": {
                    switch (roleProfile) {
                        case "1": {
                            optionStr = waveData.fairy_arise_options;
                            optionWeightStr = waveData.fairy_arise_weight;
                            break;
                        }
                        case "2": {
                            optionStr = waveData.magic_arise_options;
                            optionWeightStr = waveData.magic_arise_weight;
                            break;
                        }
                    }
                    break;
                }
                case "2": {
                    var surviveCatastropheIds = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcherySurviveCatastrophe);
                    var randId = data_control_1.default.getRandItemOfArray(surviveCatastropheIds);
                    surviveCatastropheData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcherySurviveCatastrophe, randId);
                    break;
                }
            }
            var ariseOptions = [];
            var optionPos = [cc.v2(this.peopleMinX, maxY - this.moveDis), cc.v2(this.peopleMaxX, maxY - this.moveDis)]; //data_control.randomSortArray([cc.v2(this.peopleMinX,maxY - this.moveDis),cc.v2(this.peopleMaxX,maxY - this.moveDis)]);
            for (var i = 0; i < createOptionsCount; i++) {
                switch (nowWaveOptionType) {
                    case "1": {
                        if (this.role.profile == "0") {
                            if (i == 0) {
                                optionStr = waveData.fairy_arise_options;
                                optionWeightStr = waveData.fairy_arise_weight;
                            }
                            else {
                                optionStr = waveData.magic_arise_options;
                                optionWeightStr = waveData.magic_arise_weight;
                            }
                        }
                        break;
                    }
                    case "2": {
                        if (i == 0) {
                            optionStr = surviveCatastropheData.surviveCatastrophe_one_option;
                            optionWeightStr = surviveCatastropheData.surviveCatastrophe_one_option_weight;
                        }
                        else {
                            optionStr = surviveCatastropheData.surviveCatastrophe_two_option;
                            optionWeightStr = surviveCatastropheData.surviveCatastrophe_two_option_weight;
                        }
                        break;
                    }
                }
                var optionTypes = optionStr.split("|");
                var weightAry = optionWeightStr.split("|").map(function (value) {
                    var v = Number(value);
                    return v;
                });
                var weightIndex = data_control_1.default.getRandIPosByWeights(weightAry);
                var optionType = optionTypes[weightIndex];
                var optionData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryOptionDoor, optionType);
                var optionAry = optionData.option_door_arise_type.split("|");
                var randO = data_control_1.default.getRandItemOfArray(optionAry);
                var optionTypeAry = randO.split("&");
                if (optionAry.length >= 2) {
                    optionTypeAry = optionAry[i].split("&");
                }
                var randType = data_control_1.default.getRandItemOfArray(optionTypeAry);
                var optionsAry = this.getPeopleArcheryOptions(randType);
                var randData = data_control_1.default.getRandItemOfArray(optionsAry);
                while (ariseOptions.includes(randData["optionId"])) {
                    randType = data_control_1.default.getRandItemOfArray(optionTypeAry);
                    optionsAry = this.getPeopleArcheryOptions(randType);
                    randData = data_control_1.default.getRandItemOfArray(optionsAry);
                }
                var curOptionType = "0";
                switch (nowWaveOptionType) {
                    case "1": {
                        if (this.role.profile == "0") {
                            curOptionType = (i + 1).toString();
                            this.firstFlag = false;
                        }
                        else {
                            curOptionType = this.role.profile;
                            optionPos = [];
                            optionPos[0] = cc.v2(0, maxY - this.moveDis);
                        }
                        break;
                    }
                }
                ariseOptions.push(randData["optionId"]);
                var randPos = optionPos[i];
                var option = cc.instantiate(this.optionP);
                var optionScript = option.getComponent(level_peopleArcheryOption_1.default);
                this.oneUnitBindLevel(optionScript);
                optionScript.bindData(randData, lastWaveFlag, curOptionType, firstFlag, i, waveData, surviveCatastropheData);
                optionNodes.push(option);
                option.setPosition(randPos);
                option.setParent(this.unitContent);
            }
            for (var _i = 0, optionNodes_1 = optionNodes; _i < optionNodes_1.length; _i++) {
                var option = optionNodes_1[_i];
                var os = option.getComponent(level_peopleArcheryOption_1.default);
                os.groupOption = optionNodes;
            }
        }
    };
    level_peopleArchery.prototype.getOptions = function (optionStr, length) {
        var optionAry = optionStr.split("|");
        var ariseOptions = [];
        var options = [];
        for (var i = 0; i < length; i++) {
            var randType = data_control_1.default.getRandItemOfArray(optionAry);
            var optionsAry = this.getPeopleArcheryOptions(randType);
            var randData = data_control_1.default.getRandItemOfArray(optionsAry);
            while (ariseOptions.includes(randData["optionId"])) {
                randType = data_control_1.default.getRandItemOfArray(optionAry);
                optionsAry = this.getPeopleArcheryOptions(randType);
                randData = data_control_1.default.getRandItemOfArray(optionsAry);
            }
            ariseOptions.push(randData["optionId"]);
            options.push(randData);
        }
        return options;
    };
    /**
     *
     * @param type
     * @returns
     */
    level_peopleArchery.prototype.getPeopleArcheryOptions = function (type) {
        var ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryOption);
        var datas = [];
        for (var _i = 0, ids_2 = ids; _i < ids_2.length; _i++) {
            var id = ids_2[_i];
            var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryOption, id);
            if (data.option_type == type) {
                datas.push(data);
            }
        }
        return datas;
    };
    /**
     * 解析数据并加到角色身上
     */
    level_peopleArchery.prototype.parseDataAddPeople = function (data) {
        var type = data === null || data === void 0 ? void 0 : data.param_type;
        var param = Number(data === null || data === void 0 ? void 0 : data.option_param);
        switch (type) {
            /**生命值 */
            case "0": {
                var hp = this.role.hp;
                var maxHp = this.role.realMaxHp;
                var hpAddition = param;
                var maxHpAddition = param;
                if (param > 0) {
                    hpAddition = Math.floor(param * this.role.hpBenefit);
                    maxHpAddition = Math.floor(param * this.role.hpBenefit);
                }
                var additionFlag = data["additionFlag"] == false ? false : true;
                if (data["reCoverMaxHp"] != "0") {
                    this.role.maxHp = maxHp + (additionFlag ? maxHpAddition : 0);
                }
                this.role.hp = hp + (additionFlag ? hpAddition : 0);
                if (param > 0) {
                    this.role.addHpAni();
                }
                if (this.role.hp <= 0) {
                    this.role.unitDeath();
                }
                if (data["reCoverMaxHp"] != "0") {
                    data.option_param = hpAddition.toString();
                    this.roleAddParamLb(data);
                }
                // console.log("初始血量：",hp,"最大血量：",this.role,maxHp,"血量加成：",hpAddition,"最大血量加成：",maxHpAddition);
                return;
                break;
            }
            /**攻击力 */
            case "1": {
                var atk = this.role.atk;
                this.role.atk = atk + param;
                break;
            }
            /**攻击速度 */
            case "2": {
                var atkSpd = this.role.initAtk;
                var addition = atkSpd * param;
                this.role.atkSpdAdd += addition;
                break;
            }
            /**箭的攻击距离 */
            case "3": {
                var arrowDis = this.role.arrowDis;
                this.role.arrowDis = arrowDis + param;
                break;
            }
            /**箭的数量 */
            case "4": {
                var arrowNum = this.role.bulletNum;
                this.role.bulletNum = arrowNum + param;
                break;
            }
            /**地图移动速度 */
            case "5": {
                var moveSpd = this.role.moveSpd;
                this.role.moveSpd = moveSpd + param;
                break;
            }
            /**永久攻击加成 */
            case "6": {
                gameEngine_1.default.getManagers().peopleArcheryManager.setData({ atkAddition: param }, true);
                var atk = this.role.atk;
                this.role.atk = atk + param;
                break;
            }
            /**每五秒回血 */
            case "7": {
                var revitAlize = this.role.revitAlize;
                this.role.revitAlize = revitAlize + param;
                break;
            }
            /**射击伤害加成 */
            case "8": {
                var atkAddition = this.role.atkAddition;
                this.role.atkAddition = atkAddition + param;
                break;
            }
            /**血量收益 */
            case "9": {
                var hpBenefit = this.role.hpBenefit;
                this.role.hpBenefit = hpBenefit + param;
                var hp = this.role.hp;
                var maxHp = this.role.maxHp;
                var hpAddition = hp / hpBenefit * this.role.hpBenefit; //this.role.hpBenefit * hp - hp * hpBenefit;
                var maxHpAddition = maxHp / hpBenefit * this.role.hpBenefit;
                this.role.maxHp = maxHpAddition;
                this.role.hp = hpAddition;
                break;
            }
            /**撞击回血 */
            case "10": {
                var strikeRecover = this.role.strikeRecover;
                this.role.strikeRecover = strikeRecover + param;
                break;
            }
            //永久回复
            case "11": {
                var revitAlize = this.role.revitAlize;
                this.role.revitAlize = revitAlize + param;
                gameEngine_1.default.getManagers().peopleArcheryManager.setData({ revitAlize: param }, true);
                break;
            }
            //伤害减免
            case "12": {
                var reduceDamage = this.role.reduceDamage;
                var reduceDamageAddition = reduceDamage + param;
                this.role.reduceDamage = reduceDamageAddition;
                break;
            }
            //射击暴击率
            case "13": {
                var criticalPro = this.role.criticalPro;
                var num = criticalPro + param;
                this.role.criticalPro = num;
                break;
            }
            //射击暴击伤害
            case "14": {
                var criticalAddition = this.role.criticalAddition;
                var num = criticalAddition + param;
                this.role.criticalAddition = num;
                break;
            }
            //血量上限加成
            case "15": {
                var maxHpAddition = this.role.maxHpAddition;
                var num = maxHpAddition + param;
                this.role.maxHpAddition = num;
                break;
            }
            //回血增强
            case "16": {
                var revitalizeAddition = this.role.revitalizeAddition;
                var num = revitalizeAddition + param;
                this.role.revitalizeAddition = num;
                break;
            }
            //boss血量降低
            case "17": {
                var bossHpReduce = this.role.bossHpReduce;
                var num = bossHpReduce + param;
                this.role.bossHpReduce = num;
                break;
            }
            //每五秒回复百分比血量
            case "18": {
                var revitalizePrecent = this.role.revitalizePercent;
                var num = revitalizePrecent + param;
                this.role.revitalizePercent = num;
                break;
            }
            //射击吸血
            case "19": {
                var shotLeech = this.role.shotLeech;
                var num = shotLeech + param;
                this.role.shotLeech = num;
                break;
            }
            //金币加成
            case "20": {
                var addition = this.role.goldAddition;
                var num = addition + param;
                this.role.goldAddition = num;
                break;
            }
            //boss死亡回复百分比血量
            case "21": {
                var addition = this.role.bossDeathRevitalizePercent;
                var num = addition + param;
                this.role.bossDeathRevitalizePercent = num;
                break;
            }
            case "22": {
                var addition2 = this.role.atkAddition2;
                var num = addition2 + param;
                this.role.atkAddition2 = num;
                break;
            }
        }
        if (data) {
            this.roleAddParamLb(data);
        }
    };
    level_peopleArchery.prototype.getRoleMoveSpd = function () {
        var _a;
        return ((_a = this.role) === null || _a === void 0 ? void 0 : _a.moveSpd) || 0;
    };
    level_peopleArchery.prototype.createOneBox = function (enemy) {
        var pos = enemy.node.getPosition();
        var data = enemy.waveData;
        var box = cc.instantiate(this.boxPrefab);
        var bs = box.getComponent(level_peopleArcheryBox_1.default);
        this.oneUnitBindLevel(bs);
        bs.bindData(enemy.enemyType, data);
        box.setParent(this.unitContent);
        box.setPosition(pos);
    };
    level_peopleArchery.prototype.openBoxPage = function (datas, lastWaveFlag) {
        var _this = this;
        var page = cc.instantiate(this.openBoxPagePrefab);
        var ps = page.getComponent(level_peopleArchery_openBoxPage_1.default);
        var completeFun = lastWaveFlag ? function () { _this.gameWin(); } : null;
        ps.bindData(datas, this, completeFun);
        page.setParent(this.node);
    };
    level_peopleArchery.prototype.openMoneyPage = function (winFlag) {
        if (winFlag === void 0) { winFlag = true; }
        return __awaiter(this, void 0, void 0, function () {
            var page, getMoneyPage;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPEL_ARCHERY_GET_MONEY_PAGE)];
                    case 1:
                        page = _a.sent();
                        getMoneyPage = page;
                        this.gamePauseFlag = true;
                        getMoneyPage.bindLevel(this, this.curMoney, function () {
                            if (winFlag) {
                                _this.gameWin();
                            }
                            else {
                                _this.gameFail();
                            }
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery.prototype.openRouGePage = function () {
        return __awaiter(this, void 0, void 0, function () {
            var page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_ROUGE)];
                    case 1:
                        page = _a.sent();
                        page.bindLevel(this);
                        return [2 /*return*/];
                }
            });
        });
    };
    /**游戏失败 */
    level_peopleArchery.prototype.gameFail = function () {
        return __awaiter(this, void 0, void 0, function () {
            var page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.gamePauseFlag = true;
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVEL_PEOPLE_ARCHERY_RESULTPAGE, { mode: this.levelInfo.mode })];
                    case 1:
                        page = _a.sent();
                        page.bindData(this, false);
                        this.destroyOneTypeUnit("bullet");
                        return [2 /*return*/];
                }
            });
        });
    };
    /**游戏胜利 */
    level_peopleArchery.prototype.gameWin = function () {
        return __awaiter(this, void 0, void 0, function () {
            var page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.gamePauseFlag = true;
                        MainRoot_1.default.LevelSystem.AddLevel(this.m_mode);
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVEL_PEOPLE_ARCHERY_RESULTPAGE, { mode: this.levelInfo.mode })];
                    case 1:
                        page = _a.sent();
                        if (this.infinityFlag && gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel == gameEngine_1.default.getManagers().peopleArcheryManager.getData().curInfinityLevel && gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel < Object.keys((gameEngine_1.default.getManagers().csvDataManager.getCsvData(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryInfinityEnemyHp)["title"])).length - 1) {
                            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().commitRank(gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel + 1);
                            gameEngine_1.default.getManagers().peopleArcheryManager.setData({ infinityLevel: 1 }, true);
                        }
                        gameEngine_1.default.getManagers().peopleArcheryManager.setData({ curInfinityLevel: 1 }, true);
                        // O1HD.getManagers().peopleArcheryManager.setData({money:this.curMoney},true);
                        page.bindData(this, true);
                        this.destroyOneTypeUnit("bullet");
                        return [2 /*return*/];
                }
            });
        });
    };
    /**角色复活 */
    level_peopleArchery.prototype.peopleAlive = function () {
        this.role.alive();
        this.gamePauseFlag = false;
    };
    level_peopleArchery.prototype.onBtnStart = function (e) {
        this.btnStart.active = false;
        this.gamePauseFlag = false;
    };
    /**
     * 销毁除了角色之外的所有单位
     */
    level_peopleArchery.prototype.destroyAllUnit = function () {
        this.role.node.removeFromParent(false);
        this.unitContent.children.forEach(function (n) {
            var ns = n.getComponent(level_PeopleArcheryUnitBase_1.default);
            ns.unitDestroy();
        });
        this.role.node.setParent(this.unitContent);
    };
    /**
     * 销毁指定类型的所有单位
     * @param type
     */
    level_peopleArchery.prototype.destroyOneTypeUnit = function (type) {
        var c = null;
        switch (type) {
            case "bullet": {
                c = level_peopleArcheryBullet_1.default;
                break;
            }
            case "option": {
                c = level_peopleArcheryOption_1.default;
                break;
            }
            case "enemy": {
                c = level_peopleArcheryEnemy_1.default;
                break;
            }
            case "box": {
                c = level_peopleArcheryBox_1.default;
                break;
            }
        }
        var unitAry = [];
        this.unitContent.children.forEach(function (n) {
            var ns = n.getComponent(c);
            if (ns) {
                unitAry.push(ns);
            }
        });
        for (var _i = 0, unitAry_1 = unitAry; _i < unitAry_1.length; _i++) {
            var k = unitAry_1[_i];
            k.getComponent(c).unitDestroy();
        }
    };
    /**初始化游戏 */
    level_peopleArchery.prototype.initGameData = function () {
        this.killCount = 0;
        this.gameTime = 0;
        this.damage = 0;
        this.waveDis = 0;
        this.realWave = 3;
        this.moveDis = 0;
        this.destroyAllUnit();
    };
    level_peopleArchery.prototype.onDestroy = function () {
        this.bulletPool.clear();
    };
    /** 受伤扣血文本 */
    level_peopleArchery.prototype.addSubLb = function (subNum, targetNode, criticalFlag) {
        if (criticalFlag != null && !criticalFlag) {
            return;
        }
        var node = cc.instantiate(this.subP);
        var baoji = node.getChildByName("baoji");
        baoji.active = criticalFlag != null && criticalFlag;
        var nLb = node.getComponent(cc.Label);
        nLb.string = "-" + subNum;
        node.color = criticalFlag != null && criticalFlag ? cc.Color.RED : cc.color(231, 114, 63);
        node.setParent(this.unitContent);
        node.setPosition(targetNode.position.x, targetNode.position.y + 20);
        cc.tween(node).by(0.5, { y: 50, opacity: 0 }).call(function () {
            node.destroy();
            node.removeFromParent();
        }).start();
    };
    /**角色增加属性文本 */
    level_peopleArchery.prototype.roleAddParamLb = function (data) {
        var targetNode = this.role.node;
        var node = cc.instantiate(this.subP);
        var nLb = node.getComponent(cc.Label);
        nLb.string = gameEngine_1.default.getManagers().peopleArcheryManager.getOptionText(data);
        node.setParent(this.unitContent);
        node.setPosition(targetNode.position.x, targetNode.position.y + 20);
        cc.tween(node).by(0.5, { y: 10, opacity: 0 }).call(function () {
            node.destroy();
            node.removeFromParent();
        }).start();
    };
    /**给角色加一件武器 */
    level_peopleArchery.prototype.roleAddWeapon = function (weaponId) {
        var weaponData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, weaponId);
        var param = weaponData["param"];
        var pAry = param.split("&");
        var typeAry = [];
        var paramAry = [];
        pAry.forEach(function (p) {
            var strAry = p.split("|");
            typeAry.push(strAry["0"]);
            paramAry.push(Number(strAry["1"]));
        });
        for (var i = 0; i < typeAry.length; i++) {
            var data = { param_type: typeAry[i], option_param: paramAry[i] };
            this.parseDataAddPeople(data);
        }
        this.role.addOneWeapon(weaponId);
        this.inGamePage.refrenshWeaponContent();
    };
    /**
     * 杀死一个敌方单位
     * @param type 敌方单位类型
     */
    level_peopleArchery.prototype.killOneEnemy = function (type) {
        switch (type) {
            case 0: {
                this.curMoney += Number(this.peopleArcheryData["kill_boss_money"]);
                break;
            }
            case 1: {
                this.curMoney += Number(this.peopleArcheryData["kill_big_money"]);
                break;
            }
            case 2: {
                this.curMoney += Number(this.peopleArcheryData["kill_middle_money"]);
                break;
            }
            case 3: {
                this.curMoney += Number(this.peopleArcheryData["kill_small_money"]);
                break;
            }
        }
        console.log(this.curMoney);
    };
    level_peopleArchery.prototype.openSynthPage = function (weaponId, oneWeaponId, twoWeaponId) {
        return __awaiter(this, void 0, void 0, function () {
            var page, synthPage;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_SYNTH_PAGE)];
                    case 1:
                        page = _a.sent();
                        synthPage = page;
                        synthPage.bindLevel(this, weaponId, oneWeaponId, twoWeaponId);
                        return [2 /*return*/];
                }
            });
        });
    };
    __decorate([
        property({ type: cc.Node, tooltip: "单位content" })
    ], level_peopleArchery.prototype, "unitContent", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "角色预制体" })
    ], level_peopleArchery.prototype, "peopleP", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "箭的预制体" })
    ], level_peopleArchery.prototype, "arrowP", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "敌方预制体" })
    ], level_peopleArchery.prototype, "enemyP", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "选项预制体" })
    ], level_peopleArchery.prototype, "optionP", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "箱子预制体" })
    ], level_peopleArchery.prototype, "boxPrefab", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "开箱子预制体" })
    ], level_peopleArchery.prototype, "openBoxPagePrefab", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "结算界面" })
    ], level_peopleArchery.prototype, "resultP", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "开始游戏按钮" })
    ], level_peopleArchery.prototype, "btnStart", void 0);
    __decorate([
        property({ type: cc.Prefab, tooltip: "扣血文本预制体" })
    ], level_peopleArchery.prototype, "subP", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "touch节点" })
    ], level_peopleArchery.prototype, "touchNode", void 0);
    __decorate([
        property({ tooltip: "是否是测试" })
    ], level_peopleArchery.prototype, "testFlag", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "属性文本" })
    ], level_peopleArchery.prototype, "lbParam", void 0);
    level_peopleArchery = __decorate([
        ccclass
    ], level_peopleArchery);
    return level_peopleArchery;
}(LevelBase_1.default));
exports.default = level_peopleArchery;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxsZXZlbF9wZW9wbGVBcmNoZXJ5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUF3RDtBQUN4RCx1REFBNEM7QUFDNUMsOERBQTZEO0FBQzdELGdFQUEyRDtBQUUzRCxrRkFBNkU7QUFDN0UsOEVBQXlFO0FBQ3pFLDhFQUF5RTtBQUN6RSw0RUFBdUU7QUFDdkUsd0VBQW1FO0FBQ25FLDBGQUFxRjtBQUVyRiw4RUFBeUU7QUFDekUsZ0RBQTJDO0FBQzNDLHdDQUF1QztBQVFqQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQTZCMUM7SUFBaUQsdUNBQWU7SUFBaEU7UUFBQSxxRUFrK0JDO1FBaCtCRyxBQUNBLGVBRGU7UUFDZixpQkFBVyxHQUFXLElBQUksQ0FBQztRQUczQixBQUNBLFdBRFc7UUFDWCxhQUFPLEdBQWEsSUFBSSxDQUFDO1FBR3pCLEFBQ0EsVUFEVTtRQUNWLFlBQU0sR0FBYSxJQUFJLENBQUM7UUFHeEIsQUFDQSxXQURXO1FBQ1gsWUFBTSxHQUFhLElBQUksQ0FBQztRQUd4QixBQUNBLFdBRFc7UUFDWCxhQUFPLEdBQWEsSUFBSSxDQUFDO1FBR3pCLGVBQVMsR0FBYSxJQUFJLENBQUM7UUFHM0IsdUJBQWlCLEdBQWEsSUFBSSxDQUFDO1FBR25DLGFBQU8sR0FBYSxJQUFJLENBQUM7UUFHekIsY0FBUSxHQUFXLElBQUksQ0FBQztRQUd4QixVQUFJLEdBQWEsSUFBSSxDQUFDO1FBR3RCLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFHekIsY0FBUSxHQUFXLEtBQUssQ0FBQztRQUd6QixhQUFPLEdBQVksSUFBSSxDQUFDO1FBRXhCLGtCQUFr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QUNIO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO3dEQUNqQjtJQTNDUCxtQkFBbUI7UUFEdkMsT0FBTztPQUNhLG1CQUFtQixDQWsrQnZDO0lBQUQsMEJBQUM7Q0FsK0JELEFBaytCQyxDQWwrQmdELG1CQUFlLEdBaytCL0Q7a0JBbCtCb0IsbUJBQW1CIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IE5vcm1hbExldmVsQmFzZSBmcm9tIFwiLi4vLi4vR2FtZS9CYXNlL0xldmVsQmFzZVwiO1xuaW1wb3J0IE8xSEQgZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgQ3N2RmlsZUtpbmQgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9saWJzL0NzdkZpbGVLaW5kXCI7XG5pbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi8uLi9lbmdpbmVzL2xpYnMvZGF0YV9jb250cm9sXCI7XG5pbXBvcnQgQ3N2RGF0YU1hbmFnZSBmcm9tIFwiLi4vLi4vZW5naW5lcy9tYW5hZ2Vycy9Dc3ZEYXRhTWFuYWdlXCI7XG5pbXBvcnQgbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlIGZyb20gXCIuL2Jhc2UvbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlXCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeU9wdGlvbiBmcm9tIFwiLi91bml0L2xldmVsX3Blb3BsZUFyY2hlcnlPcHRpb25cIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5UGVvcGxlIGZyb20gXCIuL3VuaXQvbGV2ZWxfcGVvcGxlQXJjaGVyeVBlb3BsZVwiO1xuaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnlFbmVteSBmcm9tIFwiLi91bml0L2xldmVsX3Blb3BsZUFyY2hlcnlFbmVteVwiO1xuaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnlCb3ggZnJvbSBcIi4vdW5pdC9sZXZlbF9wZW9wbGVBcmNoZXJ5Qm94XCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeV9vcGVuQm94UGFnZSBmcm9tIFwiLi9wYWdlL2xldmVsX3Blb3BsZUFyY2hlcnlfb3BlbkJveFBhZ2VcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5X1Jlc3VsdFBhZ2UgZnJvbSBcIi4vcGFnZS9sZXZlbF9wZW9wbGVBcmNoZXJ5X1Jlc3VsdFBhZ2VcIjtcbmltcG9ydCBsZXZlbF9QZW9wbGVBcmNoZXJ5QnVsbGV0IGZyb20gXCIuL3VuaXQvbGV2ZWxfcGVvcGxlQXJjaGVyeUJ1bGxldFwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi8uLi9HYW1lL01haW5Sb290XCI7XG5pbXBvcnQgeyBQQUdFIH0gZnJvbSBcIi4uLy4uL0dhbWUvRW51bVwiO1xuaW1wb3J0IFBhZ2VCYXNlIGZyb20gXCIuLi8uLi9HYW1lL0Jhc2UvUGFnZUJhc2VcIjtcbmltcG9ydCB7IElOb3JtYWxMZXZlbFN0cnVjdCwgSUluR2FtZVBhZ2VQcmFtcyB9IGZyb20gXCIuLi8uLi9HYW1lL0ludGVyZmFjZVwiO1xuaW1wb3J0IHBlb3BsZUFyY2hlcnlJbkdhbWVQYWdlIGZyb20gXCIuLi8uLi9HYW1lL1BhZ2UvcGVvcGxlQXJjaGVyeUluR2FtZVBhZ2VcIjtcbmltcG9ydCBwZW9wbGVBcmNoZXJ5Um91R2VQYWdlIGZyb20gXCIuLi8uLi9HYW1lL1BhZ2UvcGVvcGxlQXJjaGVyeVJvdUdlUGFnZVwiO1xuaW1wb3J0IHBlb3BsZUFyY2hlcnlTeW50aFBhZ2UgZnJvbSBcIi4uLy4uL0dhbWUvUGFnZS9wZW9wbGVBcmNoZXJ5U3ludGhQYWdlXCI7XG5pbXBvcnQgUGVvcGxlQXJjaGVyeUdldE1vbmV5UGFnZSBmcm9tIFwiLi4vLi4vR2FtZS9QYWdlL1Blb3BsZUFyY2hlcnlHZXRNb25leVBhZ2VcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbmV4cG9ydCBpbnRlcmZhY2UgcGVvcGxlQXJjaGVyeVBlb3BsZURhdGFJe1xuICAgIC8qKuaXtumXtOe6v+e0ouW8lSAqL1xuICAgIHRpbWVMaW5lSW5kZXg6bnVtYmVyLFxuICAgIC8qKuacgOWkp+eUn+WRveWAvCAqL1xuICAgIGhwOm51bWJlcixcbiAgICAvKirmlLvlh7sgKi9cbiAgICBhdGs6bnVtYmVyLFxuICAgIC8qKuaUu+WHu+mAn+W6piAqL1xuICAgIGF0a1NwZDpudW1iZXIsXG4gICAgLyoq56e75Yqo6YCf5bqmICovXG4gICAgbW92ZVNwZDpudW1iZXIsXG4gICAgLyoq5byT566t5pS75Ye76Led56a7ICovXG4gICAgYXJyb3dEaXM6bnVtYmVyLFxuICAgIC8qKueureeahOaVsOmHjyAqL1xuICAgIGJ1bGxldE51bTpudW1iZXIsXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgcGVvcGxlQXJjaGVyeUdhbWVEYXRhSXtcbiAgICAvKirmuLjmiI/ml7bpl7QgKi9cbiAgICBnYW1lVGltZTpudW1iZXIsXG4gICAgLyoq5Ye75p2A5pWw6YePICovXG4gICAga2lsbE51bTpudW1iZXIsXG4gICAgLyoq6YCg5oiQ5Lyk5a6zICovXG4gICAgZGFtYWdlOm51bWJlcixcbn1cblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsX3Blb3BsZUFyY2hlcnkgZXh0ZW5kcyBOb3JtYWxMZXZlbEJhc2Uge1xuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLljZXkvY1jb250ZW50XCJ9KVxuICAgIC8qKuinkuiJsmNvbnRlbnQgKi9cbiAgICB1bml0Q29udGVudDpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5QcmVmYWIsdG9vbHRpcDpcIuinkuiJsumihOWItuS9k1wifSlcbiAgICAvKirop5LoibLpooTliLbkvZMgKi9cbiAgICBwZW9wbGVQOmNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuUHJlZmFiLHRvb2x0aXA6XCLnrq3nmoTpooTliLbkvZNcIn0pXG4gICAgLyoq566t6aKE5Yi25L2TICovXG4gICAgYXJyb3dQOmNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuUHJlZmFiLHRvb2x0aXA6XCLmlYzmlrnpooTliLbkvZNcIn0pXG4gICAgLyoq5pWM5pa56aKE5Yi25L2TICovXG4gICAgZW5lbXlQOmNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuUHJlZmFiLHRvb2x0aXA6XCLpgInpobnpooTliLbkvZNcIn0pXG4gICAgLyoq6YCJ6aG56aKE5Yi25L2TICovXG4gICAgb3B0aW9uUDpjYy5QcmVmYWIgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlByZWZhYix0b29sdGlwOlwi566x5a2Q6aKE5Yi25L2TXCJ9KVxuICAgIGJveFByZWZhYjpjYy5QcmVmYWIgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlByZWZhYix0b29sdGlwOlwi5byA566x5a2Q6aKE5Yi25L2TXCJ9KVxuICAgIG9wZW5Cb3hQYWdlUHJlZmFiOmNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuUHJlZmFiLHRvb2x0aXA6XCLnu5PnrpfnlYzpnaJcIn0pXG4gICAgcmVzdWx0UDpjYy5QcmVmYWIgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuW8gOWni+a4uOaIj+aMiemSrlwifSlcbiAgICBidG5TdGFydDpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5QcmVmYWIsdG9vbHRpcDpcIuaJo+ihgOaWh+acrOmihOWItuS9k1wifSlcbiAgICBzdWJQOmNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwidG91Y2joioLngrlcIn0pXG4gICAgdG91Y2hOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0b29sdGlwOlwi5piv5ZCm5piv5rWL6K+VXCJ9KVxuICAgIHRlc3RGbGFnOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi5bGe5oCn5paH5pysXCJ9KVxuICAgIGxiUGFyYW06Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgLyoq6KeS6Imy5bem5Y+z56e75Yqo55qE5pyA5bCPWOWdkOaghyAqL1xuICAgIHBlb3BsZU1pblg6bnVtYmVyID0gLTE1MDtcblxuICAgIC8qKuinkuiJsuW3puWPs+enu+WKqOeahOacgOWkp1jlnZDmoIcgKi9cbiAgICBwZW9wbGVNYXhYOm51bWJlciA9IDE1MDtcblxuICAgIC8qKuWtkOW8ueiKgueCueaxoCAqL1xuICAgIGJ1bGxldFBvb2w6Y2MuTm9kZVBvb2wgPSBuZXcgY2MuTm9kZVBvb2woKTtcblxuICAgIC8qKua4uOaIj+aYr+WQpuaaguWBnCAqL1xuICAgIGdhbWVQYXVzZUZsYWc6Ym9vbGVhbiA9IHRydWU7XG5cbiAgICAvKirlhbPljaHmlbDmja4gKi9cbiAgICBwZW9wbGVBcmNoZXJ5RGF0YTphbnkgPSBudWxsO1xuXG4gICAgLyoq5b2T5YmN5Zyw5Zu+56e75Yqo55qE5oC76Led56a7ICovXG4gICAgbW92ZURpczpudW1iZXIgPSAwO1xuXG4gICAgLyoq5b2T5YmN5rOi5qyh56e75Yqo55qE6Led56a7ICovXG4gICAgd2F2ZURpczpudW1iZXIgPSAwO1xuXG4gICAgLyoq5b2T5YmN5rOi5qyhICovXG4gICAgcmVhbFdhdmU6bnVtYmVyID0gMztcblxuICAgIC8qKua4uOaIj+aXtumXtCAqL1xuICAgIGdhbWVUaW1lOm51bWJlciA9IDA7XG5cbiAgICAvKirpgKDmiJDnmoTkvKTlrrMgKi9cbiAgICBkYW1hZ2U6bnVtYmVyID0gMDtcblxuICAgIC8qKuadgOaVjOaVsCAqL1xuICAgIGtpbGxDb3VudDpudW1iZXIgPSAwO1xuXG4gICAgLyoq5b2T5YmN5rOi5qyhICovXG4gICAgY3VyV2F2ZTpudW1iZXIgPSAwO1xuXG4gICAgLyoq5pyA5aSn5rOi5qyhICovXG4gICAgbWF4V2F2ZTpudW1iZXIgPSAwO1xuXG4gICAgYWxsV2F2ZXM6bnVtYmVyW10gPSBbXTtcblxuICAgIGZpcnN0RmxhZzpib29sZWFuID0gdHJ1ZTtcblxuICAgIC8qKuW9k+WJjeinkuiJsiAqL1xuICAgIHJvbGU6bGV2ZWxfcGVvcGxlQXJjaGVyeVBlb3BsZSA9IG51bGw7XG5cbiAgICBpbmZpbml0eUZsYWc6Ym9vbGVhbiA9IGZhbHNlO1xuXG4gICAgaW5maW5pdHlIcERhdGE6YW55ID0gbnVsbDtcblxuICAgIHJvbGVEYXRhOmFueSA9IG51bGw7XG5cbiAgICBjdXJNb25leTpudW1iZXIgPSAwO1xuXG4gICAgaW5HYW1lUGFnZTpwZW9wbGVBcmNoZXJ5SW5HYW1lUGFnZSA9IG51bGw7XG5cbiAgICBhc3luYyBJbml0KGluZm86IElOb3JtYWxMZXZlbFN0cnVjdCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICB0aGlzLmxldmVsSW5mbyA9IGluZm87XG4gICAgICAgIHRoaXMubV9tb2RlID0gaW5mby5tb2RlO1xuICAgICAgICB0aGlzLnRpcHMgPSBpbmZvLnRpcHM7XG4gICAgICAgIC8vIGNvbnNvbGUud2FybihcIuWFs+WNoeWIneWni+WMllwiLCB0aGlzLmxldmVsSW5mbyk7XG4gICAgICAgIGxldCBpbkdhbWVQcmFtczogSUluR2FtZVBhZ2VQcmFtcyA9IHtcbiAgICAgICAgICAgIG1vZGU6IHRoaXMubV9tb2RlLFxuICAgICAgICAgICAgbGV2ZWxJbmZvOnRoaXMubGV2ZWxJbmZvLFxuICAgICAgICAgICAgdGl0bGU6IGluZm8udGl0bGUsXG4gICAgICAgICAgICB0aXBzOiBpbmZvLnRpcHMsXG4gICAgICAgICAgICBoaWRlVGl0bGU6IGluZm8uaGlkZVRpdGxlXG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5pbmZpbml0eUZsYWcgPSB0aGlzLmxldmVsSW5mb1tcImluZmluaXR5RmxhZ1wiXTtcbiAgICAgICAgdGhpcy5pbmZpbml0eUhwRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeUluZmluaXR5RW5lbXlIcCk7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5sb2FkU291bmRCdW5kbGUoXCJwZW9wbGVBcmNoZXJ5U291bmRcIik7XG4gICAgICAgIHRoaXMucm9sZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5Um9sZSxPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmN1clVzZVJvbGVJZCk7XG4gICAgICAgIGF3YWl0IHRoaXMuaW5pdExldmVsKCk7XG4gICAgICAgIGxldCBwYWdlID0gYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5QRU9QTEVfQVJDSEVSWV9JTkdBTUVfUEFHRSwgaW5HYW1lUHJhbXMpO1xuICAgICAgICAocGFnZSBhcyBwZW9wbGVBcmNoZXJ5SW5HYW1lUGFnZSkuYmluZExldmVsKHRoaXMpO1xuICAgICAgICB0aGlzLmluR2FtZVBhZ2UgPSAocGFnZSBhcyBwZW9wbGVBcmNoZXJ5SW5HYW1lUGFnZSk7XG4gICAgfVxuXG4gICAgc3RhcnQoKXtcbiAgICAgICAgaWYoTzFIRC5nZXRTZXJ2aWNlcygpLm9zc1Nydi5nZXRQbGF0Zm9ybSgpID09IFwidHRcIil7XG4gICAgICAgICAgICB0aGlzLnRlc3RGbGFnID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBhc3luYyBpbml0TGV2ZWwoKXtcbiAgICAgICAgdGhpcy5wZW9wbGVBcmNoZXJ5RGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlUaW1lTGluZSx0aGlzLmxldmVsSW5mby5sZXZlbCk7XG4gICAgICAgIGxldCBpZHM6c3RyaW5nW10gPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2SWRzKENzdkZpbGVLaW5kLkNzdkZpbGVbdGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcInRpbWVMaW5lRmlsZU5hbWVcIl1dKTtcbiAgICAgICAgZm9yKGxldCBpIG9mIGlkcyl7XG4gICAgICAgICAgICBsZXQgd2F2ZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZVt0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1widGltZUxpbmVGaWxlTmFtZVwiXV0saSk7XG4gICAgICAgICAgICBsZXQgZW5lbXlUeXBlOm51bWJlciA9IC0xO1xuICAgICAgICAgICAgbGV0IGJvc3NQcm86bnVtYmVyID0gTnVtYmVyKHdhdmVEYXRhW1wiYm9zc19wcm9cIl0pO1xuICAgICAgICAgICAgbGV0IGJpZ1BybzpudW1iZXIgPSBOdW1iZXIod2F2ZURhdGFbXCJiaWdfcHJvXCJdKTtcbiAgICAgICAgICAgIGxldCBtaWRkbGVfcHJvOm51bWJlciA9IE51bWJlcih3YXZlRGF0YVtcIm1pZGRsZV9wcm9cIl0pO1xuICAgICAgICAgICAgZW5lbXlUeXBlID0gTWF0aC5yYW5kb20oKSA8IGJvc3NQcm8gPyAwIDogZW5lbXlUeXBlO1xuICAgICAgICAgICAgaWYoZW5lbXlUeXBlICE9IDApe1xuICAgICAgICAgICAgICAgIGlmKE1hdGgucmFuZG9tKCkgPCBiaWdQcm8pe1xuICAgICAgICAgICAgICAgICAgICBlbmVteVR5cGUgPSAxO1xuICAgICAgICAgICAgICAgIH1lbHNlIGlmKE1hdGgucmFuZG9tKCkgPCBtaWRkbGVfcHJvKXtcbiAgICAgICAgICAgICAgICAgICAgZW5lbXlUeXBlID0gMjtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tYXhXYXZlICsrO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICBlbmVteVR5cGUgPSAzO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm1heFdhdmUgKys7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5hbGxXYXZlcy5wdXNoKGVuZW15VHlwZSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tb3ZlRGlzID0gIC1OdW1iZXIodGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcInN0YXJ0X2Rpc1wiXSk7XG4gICAgICAgIHRoaXMuY3VyTW9uZXkgPSBOdW1iZXIodGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcImNvbXBsZXRlX21vbmV5XCJdKTtcbiAgICAgICAgdGhpcy5jdXJXYXZlID0gMDtcbiAgICAgICAgdGhpcy5hZGRSb2xlKDEpO1xuICAgICAgICB0aGlzLmNyZWF0ZVN0YXJ0V2F2ZSgpO1xuICAgIH1cblxuICAgIC8qKuenu+WKqCAqL1xuICAgIG9uVG91Y2hNb3ZlUm9sZU5vZGUoZTpjYy5FdmVudC5FdmVudFRvdWNoKXtcbiAgICAgICAgaWYodGhpcy5nYW1lUGF1c2VGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgZGVsdGEgOiBjYy5WZWMyID0gZS5nZXREZWx0YSgpO1xuICAgICAgICBsZXQgZHg6bnVtYmVyID0gZGVsdGEueDtcbiAgICAgICAgbGV0IHB4Om51bWJlciA9IHRoaXMucm9sZS5ub2RlLng7XG4gICAgICAgIGlmKHB4ICsgZHggPiB0aGlzLnBlb3BsZU1heFgpe1xuICAgICAgICAgICAgZHggPSB0aGlzLnBlb3BsZU1heFggLSBweDtcbiAgICAgICAgfWVsc2UgaWYocHggKyBkeCA8IHRoaXMucGVvcGxlTWluWCl7XG4gICAgICAgICAgICBkeCA9IHRoaXMucGVvcGxlTWluWCAtIHB4O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucm9sZS5ub2RlLnggKz0gZHg7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5Yqg6L295oyH5a6a5pWw6YeP55qE6KeS6ImyXG4gICAgICogQHBhcmFtIHJvbGVDb3VudCDpnIDopoHliqDovb3nmoTop5LoibLmlbDph49cbiAgICAgKi9cbiAgICBhZGRSb2xlKHJvbGVDb3VudDpudW1iZXIpe1xuICAgICAgICBmb3IobGV0IGkgPSAwO2k8cm9sZUNvdW50O2krKyl7XG4gICAgICAgICAgICBsZXQgcm9sZTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5wZW9wbGVQKTtcbiAgICAgICAgICAgIGxldCBycyA9IHJvbGUuZ2V0Q29tcG9uZW50KGxldmVsX3Blb3BsZUFyY2hlcnlQZW9wbGUpO1xuICAgICAgICAgICAgdGhpcy5yb2xlID0gcnM7XG4gICAgICAgICAgICB0aGlzLmluaXRSb2xlRGF0YShyb2xlKTtcbiAgICAgICAgICAgIHRoaXMub25lVW5pdEJpbmRMZXZlbChycyk7XG4gICAgICAgICAgICByb2xlLnNldFBhcmVudCh0aGlzLnVuaXRDb250ZW50KTtcbiAgICAgICAgICAgIHJvbGUuc2V0UG9zaXRpb24oMCwzMDApO1xuICAgICAgICAgICAgdGhpcy50b3VjaE5vZGUub24oJ3RvdWNobW92ZScsdGhpcy5vblRvdWNoTW92ZVJvbGVOb2RlLHRoaXMpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaW5pdFJvbGVEYXRhKHJvbGU6Y2MuTm9kZSl7XG4gICAgICAgIGxldCBmaWxlTmFtZSA9IHRoaXMucm9sZURhdGFbXCJyb2xlX2ZpbGVcIl07XG4gICAgICAgIGxldCBsZXZlbCA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXRSb2xlRGF0YSh0aGlzLnJvbGVEYXRhLnJvbGVfaWQpLmxldmVsO1xuICAgICAgICBsZXQgZGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShgY29uZmlnL2Nzdi9wZW9wbGVBcmNoZXJ5L3JvbGUvJHtmaWxlTmFtZX1gLGxldmVsKTtcbiAgICAgICAgY29uc29sZS5sb2coXCLop5LoibLmlbDmja7vvJpcIixkYXRhKTtcbiAgICAgICAgbGV0IHJzID0gcm9sZS5nZXRDb21wb25lbnQobGV2ZWxfcGVvcGxlQXJjaGVyeVBlb3BsZSk7XG4gICAgICAgIHJzLm1pbkFycm93RGlzID0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJtaW5fYXJyb3dEaXNcIl0pO1xuICAgICAgICBycy5tYXhBcnJvd0RpcyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wibWF4X2Fycm93RGlzXCJdKTtcbiAgICAgICAgcnMubWluQXRrU3BkID0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJtaW5fYXRrX3NwZFwiXSk7XG4gICAgICAgIHJzLm1heEF0a1NwZCA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wibWF4X2F0a19zcGRcIl0pO1xuICAgICAgICBycy5taW5BdGsgPSBOdW1iZXIodGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcIm1pbl9hdGtcIl0pO1xuICAgICAgICBycy5tYXhIcCA9IE51bWJlcihkYXRhW1wiaHBcIl0pO1xuICAgICAgICBycy5ocCA9IE51bWJlcihkYXRhW1wiaHBcIl0pO1xuICAgICAgICBycy5hdGsgPSBOdW1iZXIoZGF0YVtcImF0a1wiXSk7IC8vICsgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5hdGtBZGRpdGlvbjtcbiAgICAgICAgcnMuYXRrU3BkID0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJpbml0QXRrU3BkXCJdKTtcbiAgICAgICAgcnMubW92ZVNwZCA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wiaW5pdE1vdmVTcGRcIl0pO1xuICAgICAgICBycy5hcnJvd0RpcyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wiaW5pdEFycm93RGlzXCJdKTtcbiAgICAgICAgcnMuYnVsbGV0TnVtID0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJpbml0X2Fycm93TnVtXCJdKTtcbiAgICAgICAgcnMuYXRrQWRkaXRpb24gPSBOdW1iZXIodGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcImF0a19hZGRpdGlvblwiXSk7XG4gICAgICAgIHJzLnN0cmlrZVJlY292ZXIgPSBOdW1iZXIodGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcInN0cmlrZV9yZWNvdmVyXCJdKTtcbiAgICAgICAgcnMuaHBCZW5lZml0ID0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJocF9iZW5lZml0XCJdKTtcbiAgICAgICAgcnMucmV2aXRBbGl6ZSA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wicmV2aXRfYWxpemVcIl0pOyAvLyArIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkucmV2aXRBbGl6ZTtcblxuICAgICAgICBsZXQgYWN0aXZlX1RhbGVudCA9IGRhdGFbXCJhY3RpdmVfVGFsZW50XCJdO1xuICAgICAgICBsZXQgYWN0aXZlVGFsZW50ID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVRhbGVudCxhY3RpdmVfVGFsZW50KTtcbiAgICAgICAgbGV0IGFjdGl2ZUZpbGUgPSBhY3RpdmVUYWxlbnRbXCJ0YWxlbnRfZmlsZVwiXTtcbiAgICAgICAgbGV0IGFjdGl2ZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oYGNvbmZpZy9jc3YvcGVvcGxlQXJjaGVyeS90YWxlbnQvJHthY3RpdmVGaWxlfWAsbGV2ZWwpO1xuXG4gICAgICAgIC8vIOa/gOa0u+S4u+WKqOaKgOiDvVxuICAgICAgICBsZXQgYWN0aXZlVHlwZXM6c3RyaW5nW10gPSBhY3RpdmVEYXRhW1wicGFyYW1fdHlwZVwiXS5zcGxpdChcInxcIik7XG4gICAgICAgIGxldCBhY3RpdmVQYXJhbXM6c3RyaW5nW10gPSBhY3RpdmVEYXRhW1wicGFyYW1fbnVtXCJdLnNwbGl0KFwifFwiKTtcbiAgICAgICAgZm9yKGxldCBpPTA7aTxhY3RpdmVUeXBlcy5sZW5ndGg7aSsrKXtcbiAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6YWN0aXZlVHlwZXNbaV0sb3B0aW9uX3BhcmFtOmFjdGl2ZVBhcmFtc1tpXX1cbiAgICAgICAgICAgIHRoaXMucGFyc2VEYXRhQWRkUGVvcGxlKGRhdGEpO1xuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgICAvL+a/gOa0u+iiq+WKqOaKgOiDvVxuICAgICAgICBsZXQgcGVvcGxlcyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkudW5sb2NrUm9sZTtcbiAgICAgICAgZm9yKGxldCBwZW9wbGUgb2YgcGVvcGxlcyl7XG4gICAgICAgICAgICBsZXQgcElkID0gcGVvcGxlLmlkO1xuICAgICAgICAgICAgbGV0IHBMZXZlbCA9IHBlb3BsZS5sZXZlbDtcbiAgICAgICAgICAgIGxldCByb2xlRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlSb2xlLHBJZCk7XG4gICAgICAgICAgICBsZXQgckZpbGVOYW1lID0gcm9sZURhdGFbXCJyb2xlX2ZpbGVcIl07XG4gICAgICAgICAgICBsZXQgckRhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oYGNvbmZpZy9jc3YvcGVvcGxlQXJjaGVyeS9yb2xlLyR7ckZpbGVOYW1lfWAsbGV2ZWwpO1xuICAgICAgICAgICAgbGV0IHBhc3NpdmVfVGFsZW50ID0gckRhdGFbXCJwYXNzaXZlX1RhbGVudFwiXTtcbiAgICAgICAgICAgIGxldCBwYXNzaXZlVGFsZW50ID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVRhbGVudCxwYXNzaXZlX1RhbGVudCk7XG4gICAgICAgICAgICBsZXQgcGFzc2l2ZUZpbGUgPSBwYXNzaXZlVGFsZW50W1widGFsZW50X2ZpbGVcIl07XG4gICAgICAgICAgICBsZXQgcGFzc2l2ZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oYGNvbmZpZy9jc3YvcGVvcGxlQXJjaGVyeS90YWxlbnQvJHtwYXNzaXZlRmlsZX1gLHBMZXZlbCk7XG4gICAgICAgICAgICBsZXQgcGFzc2l2ZVR5cGVzOnN0cmluZ1tdID0gcGFzc2l2ZURhdGFbXCJwYXJhbV90eXBlXCJdLnNwbGl0KFwifFwiKTtcbiAgICAgICAgICAgIGxldCBwYXNzaXZlUGFyYW1zOnN0cmluZ1tdID0gcGFzc2l2ZURhdGFbXCJwYXJhbV9udW1cIl0uc3BsaXQoXCJ8XCIpO1xuICAgICAgICAgICAgZm9yKGxldCBpID0wO2k8cGFzc2l2ZVR5cGVzLmxlbmd0aDtpKyspe1xuICAgICAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6cGFzc2l2ZVR5cGVzW2ldLG9wdGlvbl9wYXJhbTpwYXNzaXZlUGFyYW1zW2ldfVxuICAgICAgICAgICAgICAgIHRoaXMucGFyc2VEYXRhQWRkUGVvcGxlKGRhdGEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8v5rWL6K+V5pWw5o2uXG4gICAgICAgIC8vIHJzLmNyaXRpY2FsUHJvID0gMC41O1xuICAgICAgICAvLyBycy5jcml0aWNhbEFkZGl0aW9uID0gMS41O1xuICAgICAgICAvLyBycy5zaG90TGVlY2ggPSAwLjI7XG4gICAgICAgIC8vIHJzLm1heEhwQWRkaXRpb24gPSAwLjI7XG4gICAgICAgIC8vIHJzLnJldml0YWxpemVBZGRpdGlvbiA9IDAuMjtcbiAgICAgICAgLy8gcnMucmVkdWNlRGFtYWdlID0gMC4yO1xuICAgICAgICAvLyBycy5ib3NzSHBSZWR1Y2UgPSAwLjI7XG4gICAgICAgIC8vIHJzLnJldml0YWxpemVQZXJjZW50ID0gMC4yO1xuICAgICAgICAvLyBycy5ib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudCA9IDAuMjtcblxuXG4gICAgfVxuXG4gICAgb25lVW5pdEJpbmRMZXZlbCh1bml0OmxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSl7XG4gICAgICAgIHVuaXQuYmluZExldmVsKHRoaXMpO1xuICAgIH1cblxuICAgIC8qKuiOt+WPluS4gOS4quWtkOW8ueiKgueCuSAqL1xuICAgIGdldE9uZUJ1bGxldCgpe1xuICAgICAgICBsZXQgYnVsbGV0OmNjLk5vZGUgPSBudWxsO1xuICAgICAgICBpZih0aGlzLmJ1bGxldFBvb2wuc2l6ZSgpID4gMCl7XG4gICAgICAgICAgICBidWxsZXQgPSB0aGlzLmJ1bGxldFBvb2wuZ2V0KCk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgYnVsbGV0ID0gY2MuaW5zdGFudGlhdGUodGhpcy5hcnJvd1ApO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBidWxsZXQ7XG4gICAgfVxuXG4gICAgdXBkYXRlKGR0Om51bWJlcil7XG4gICAgICAgIGlmKHRoaXMudGVzdEZsYWcgICYmIHRoaXMucm9sZSl7XG4gICAgICAgICAgICB0aGlzLmxiUGFyYW0uc3RyaW5nID0gYFxuICAgICAgICAgICAg5pyA5aSn6KGA6YeP77yaJHt0aGlzLnJvbGUubWF4SHB9XG4gICAgICAgICAgICDooYDph4/vvJoke3RoaXMucm9sZS5ocH1cbiAgICAgICAgICAgIOaUu+mAn++8miR7dGhpcy5yb2xlLmF0a1NwZH1cbiAgICAgICAgICAgIOaUu+WHu+WKm++8miR7dGhpcy5yb2xlLmF0a31cbiAgICAgICAgICAgIOawuOS5heaUu+WHu++8miR7TzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5hdGtBZGRpdGlvbn1cbiAgICAgICAgICAgIOaSnuWHu+WbnuWkje+8miR7dGhpcy5yb2xlLnN0cmlrZVJlY292ZXJ9XG4gICAgICAgICAgICDooYDph4/mlLbnm4rvvJoke3RoaXMucm9sZS5ocEJlbmVmaXR9XG4gICAgICAgICAgICDmr4/kuKTnp5Llm57ooYDvvJoke3RoaXMucm9sZS5yZXZpdEFsaXplfVxuICAgICAgICAgICAg5pS75Ye75Yqg5oiQ77yaJHt0aGlzLnJvbGUuYXRrQWRkaXRpb259XG4gICAgICAgICAgICDkvKTlrrPlh4/lhY3vvJogJHt0aGlzLnJvbGUucmVkdWNlRGFtYWdlfVxuICAgICAgICAgICAg5pq05Ye7546H77yaJHt0aGlzLnJvbGUuY3JpdGljYWxQcm99XG4gICAgICAgICAgICDmmrTlh7vkvKTlrrPvvJoke3RoaXMucm9sZS5jcml0aWNhbEFkZGl0aW9ufVxuICAgICAgICAgICAg6KGA6YeP5LiK6ZmQ77yaJHt0aGlzLnJvbGUubWF4SHBBZGRpdGlvbn1cbiAgICAgICAgICAgIOWbnuihgOWinuW8uu+8miR7dGhpcy5yb2xlLnJldml0YWxpemVBZGRpdGlvbn1cbiAgICAgICAgICAgIGJvc3PooYDph4/pmY3kvY7vvJoke3RoaXMucm9sZS5ib3NzSHBSZWR1Y2V9XG4gICAgICAgICAgICDmr4/kupTnp5Llm57lpI3ooYDph4/vvJoke3RoaXMucm9sZS5yZXZpdGFsaXplUGVyY2VudH1cbiAgICAgICAgICAgIOWwhOWHu+WQuOihgO+8miR7dGhpcy5yb2xlLnNob3RMZWVjaH1cbiAgICAgICAgICAgIOmHkeW4geWKoOaIkO+8miR7dGhpcy5yb2xlLmdvbGRBZGRpdGlvbn1cbiAgICAgICAgICAgIOWHu+i0pWJvc3Plm57ooYDvvJoke3RoaXMucm9sZS5ib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudH1cbiAgICAgICAgICAgIGA7XG4gICAgICAgIH1cbiAgICAgICAgaWYodGhpcy5nYW1lUGF1c2VGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgbW92ZVNwZWVkOm51bWJlciA9IHRoaXMuZ2V0Um9sZU1vdmVTcGQoKTtcbiAgICAgICAgbGV0IG1vdmVEaXM6bnVtYmVyID0gbW92ZVNwZWVkICogZHQ7XG4gICAgICAgIHRoaXMubW92ZURpcyArPSBtb3ZlRGlzO1xuICAgICAgICB0aGlzLndhdmVEaXMgKz0gbW92ZURpcztcbiAgICAgICAgdGhpcy5nYW1lVGltZSArPSBkdDtcbiAgICAgICAgaWYodGhpcy53YXZlRGlzID49IHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJvbmVXYXZlRGlzXCJdKXtcbiAgICAgICAgICAgIHRoaXMud2F2ZURpcyA9IDA7XG4gICAgICAgICAgICAvLyDliJvlu7rkuIDms6JcbiAgICAgICAgICAgIHRoaXMuY3JlYXRlT25lV2F2ZSh0aGlzLnJlYWxXYXZlKTtcbiAgICAgICAgICAgIHRoaXMucmVhbFdhdmUgKys7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvL+WIm+W7uuW8gOWni+azouasoVxuICAgIGNyZWF0ZVN0YXJ0V2F2ZSgpe1xuICAgICAgICBmb3IobGV0IGkgPSAwO2k8dGhpcy5yZWFsV2F2ZTtpKyspe1xuICAgICAgICAgICAgdGhpcy5jcmVhdGVPbmVXYXZlKGkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgY3JlYXRlT25lV2F2ZSh3YXZlSW5kZXg6bnVtYmVyKXtcbiAgICAgICAgbGV0IGlkczpzdHJpbmdbXSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZJZHMoQ3N2RmlsZUtpbmQuQ3N2RmlsZVt0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1widGltZUxpbmVGaWxlTmFtZVwiXV0pO1xuICAgICAgICBpZih0aGlzLnJlYWxXYXZlID49IGlkcy5sZW5ndGgpe1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCBsYXN0V2F2ZUZsYWc6Ym9vbGVhbiA9IGZhbHNlO1xuICAgICAgICBpZih0aGlzLnJlYWxXYXZlID09IGlkcy5sZW5ndGggLTEpe1xuICAgICAgICAgICAgbGFzdFdhdmVGbGFnID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgd2F2ZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZVt0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1widGltZUxpbmVGaWxlTmFtZVwiXV0sd2F2ZUluZGV4ICsgMSk7XG4gICAgICAgIGxldCB3YXZlSW50ZXJ2YWw6bnVtYmVyID1OdW1iZXIodGhpcy5wZW9wbGVBcmNoZXJ5RGF0YVtcIm9uZVdhdmVEaXNcIl0pO1xuICAgICAgICBsZXQgbWF4WTpudW1iZXIgPSAod2F2ZUluZGV4ICsgMSkgKiB3YXZlSW50ZXJ2YWw7XG4gICAgICAgIGxldCBtaW5ZOm51bWJlciA9IG1heFkgLSB3YXZlSW50ZXJ2YWw7XG4gICAgICAgIGxldCBhZGRZOm51bWJlciA9IG1pblkgLSB0aGlzLm1vdmVEaXM7XG5cbiAgICAgICAgbGV0IHBvc0FyeTpjYy5WZWMyW10gPSBkYXRhX2NvbnRyb2wucmFuZG9tU29ydEFycmF5KFtjYy52Mih0aGlzLnBlb3BsZU1pblgsd2F2ZUludGVydmFsICogMC40KSxjYy52Mih0aGlzLnBlb3BsZU1heFgsd2F2ZUludGVydmFsICogMC40KSxjYy52Mih0aGlzLnBlb3BsZU1pblgsd2F2ZUludGVydmFsICogMC42KSxjYy52Mih0aGlzLnBlb3BsZU1heFgsd2F2ZUludGVydmFsICogMC42KV0pO1xuICAgICAgICBsZXQgcG9zQ29weTpjYy5WZWMyW10gPSBbXTtcbiAgICAgICAgbGV0IGVuZW15TnVtOm51bWJlciA9IE51bWJlcih3YXZlRGF0YVtcImVuZW15X251bVwiXSk7XG5cbiAgICAgICAgbGV0IG51bSA9IE1hdGgucmFuZG9tKCkgPCBlbmVteU51bSAlIDEgPyAxIDogMDtcbiAgICAgICAgbGV0IHJlYWxOdW06bnVtYmVyID0gTWF0aC5mbG9vcihlbmVteU51bSkgKyBudW07XG4gICAgICAgIGxldCBoYXNPcHRpb246Ym9vbGVhbiA9IHRydWU7XG4gICAgICAgIGxldCBlbmVteVR5cGU6bnVtYmVyID0gLTE7XG4gICAgICAgIGxldCBlbmVteUhwOm51bWJlciA9IE51bWJlcih3YXZlRGF0YVtcIndhdmVfaHBcIl0pO1xuICAgICAgICBpZih0aGlzLmluZmluaXR5RmxhZyl7XG4gICAgICAgICAgICBsZXQgaW5maW5pdHlXYXZlRGF0YSA9IE51bWJlcih0aGlzLmluZmluaXR5SHBEYXRhW3dhdmVJbmRleCArIDFdW3RoaXMuaW5maW5pdHlIcERhdGFbXCJ0aXRsZVwiXVtgZW5lbXlIcF8ke08xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuY3VySW5maW5pdHlMZXZlbH1gXV0pO1xuICAgICAgICAgICAgZW5lbXlIcCA9IE51bWJlcihpbmZpbml0eVdhdmVEYXRhKTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgaHBSYXRpbzpudW1iZXIgPSAwO1xuICAgICAgICBsZXQgYm9zc19ocF9yZWR1Y2U6bnVtYmVyID0gMDtcbiAgICAgICAgZW5lbXlUeXBlID0gdGhpcy5hbGxXYXZlc1t3YXZlSW5kZXhdO1xuICAgICAgICBzd2l0Y2goZW5lbXlUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgMDp7XG4gICAgICAgICAgICAgICAgcG9zQXJ5ID0gZGF0YV9jb250cm9sLnJhbmRvbVNvcnRBcnJheShbY2MudjIoMCx3YXZlSW50ZXJ2YWwpXSk7XG4gICAgICAgICAgICAgICAgcmVhbE51bSA9IDE7XG4gICAgICAgICAgICAgICAgaGFzT3B0aW9uID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgaHBSYXRpbyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wiYm9zc19ocF9yYXRpb1wiXSk7XG4gICAgICAgICAgICAgICAgYm9zc19ocF9yZWR1Y2UgPSB0aGlzLnJvbGUuYm9zc0hwUmVkdWNlO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSAxOntcbiAgICAgICAgICAgICAgICBoYXNPcHRpb24gPSBmYWxzZTtcbiAgICAgICAgICAgICAgICBwb3NBcnkgPSBkYXRhX2NvbnRyb2wucmFuZG9tU29ydEFycmF5KFtjYy52MigwLHdhdmVJbnRlcnZhbCldKTtcbiAgICAgICAgICAgICAgICBocFJhdGlvID0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJiaWdfaHBfcmF0aW9cIl0pO1xuICAgICAgICAgICAgICAgIGJvc3NfaHBfcmVkdWNlID0gdGhpcy5yb2xlLmJvc3NIcFJlZHVjZTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgMjp7XG4gICAgICAgICAgICAgICAgaHBSYXRpbyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wibWlkZGxlX2hwX3JhdGlvXCJdKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgMzp7XG4gICAgICAgICAgICAgICAgaHBSYXRpbyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wic21hbGxfaHBfcmF0aW9cIl0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHBvc0NvcHkgPSBwb3NBcnkuY29uY2F0KCk7XG4gICAgICAgIGZvcihsZXQgaSA9IDA7aSA8IHJlYWxOdW07IGkrKyl7XG4gICAgICAgICAgICBpZihwb3NBcnkubGVuZ3RoIDwgMSl7XG4gICAgICAgICAgICAgICAgcG9zQXJ5ID0gcG9zQ29weS5jb25jYXQoKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc3dpdGNoKGVuZW15VHlwZSl7XG4gICAgICAgICAgICAgICAgY2FzZSAyOlxuICAgICAgICAgICAgICAgIGNhc2UgMzp7XG4gICAgICAgICAgICAgICAgICAgIGxldCBwcm8gPSB3YXZlRGF0YVtcIm1pZGRsZV9wcm9cIl07XG4gICAgICAgICAgICAgICAgICAgIGlmKE1hdGgucmFuZG9tKCkgPCBwcm8pe1xuICAgICAgICAgICAgICAgICAgICAgICAgaHBSYXRpbyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wibWlkZGxlX2hwX3JhdGlvXCJdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGVuZW15VHlwZSA9IDI7XG4gICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgaHBSYXRpbyA9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wic21hbGxfaHBfcmF0aW9cIl0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgZW5lbXlUeXBlID0gMztcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGxldCBwb3M6Y2MuVmVjMiA9IHBvc0FyeS5wb3AoKTtcbiAgICAgICAgICAgIHBvcy55ICs9IGFkZFk7XG4gICAgICAgICAgICBsZXQgZW5lbXlOb2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5lbmVteVApO1xuICAgICAgICAgICAgbGV0IGVzID0gZW5lbXlOb2RlLmdldENvbXBvbmVudChsZXZlbF9wZW9wbGVBcmNoZXJ5RW5lbXkpO1xuICAgICAgICAgICAgdGhpcy5vbmVVbml0QmluZExldmVsKGVzKTtcbiAgICAgICAgICAgIGVzLmJpbmRUeXBlKGVuZW15VHlwZSxsYXN0V2F2ZUZsYWcsd2F2ZURhdGEpO1xuICAgICAgICAgICAgbGV0IGhwOm51bWJlciA9IGVuZW15SHAgKiBocFJhdGlvO1xuICAgICAgICAgICAgLy8gaWYoZW5lbXlUeXBlID09IDAgfHwgZW5lbXlUeXBlID09IDEpe1xuICAgICAgICAgICAgLy8gICAgIGNvbnNvbGUubG9nKGhwLFwi5Y6f5pyJ6KGA6YePXCIpO1xuICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgaHAgLT0gaHAgKiBib3NzX2hwX3JlZHVjZTtcbiAgICAgICAgICAgIC8vIGlmKGVuZW15VHlwZSA9PSAwIHx8IGVuZW15VHlwZSA9PSAxKXtcbiAgICAgICAgICAgIC8vICAgICBjb25zb2xlLmxvZyhocCxcIueOsOacieihgOmHj1wiKTtcbiAgICAgICAgICAgIC8vIH1cbiAgICAgICAgICAgIGVzLm1heEhwID0gaHA7XG4gICAgICAgICAgICBlcy5ocCA9IGhwO1xuICAgICAgICAgICAgZW5lbXlOb2RlLnNldFBhcmVudCh0aGlzLnVuaXRDb250ZW50KTtcbiAgICAgICAgICAgIGVuZW15Tm9kZS5zZXRQb3NpdGlvbihwb3MpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYoaGFzT3B0aW9uKXtcbiAgICAgICAgICAgIGxldCBub3dXYXZlT3B0aW9uVHlwZTpzdHJpbmcgPSB3YXZlRGF0YVtcIm9wdGlvbl9UeXBlXCJdO1xuICAgICAgICAgICAgbGV0IG9wdGlvbk5vZGVzOmNjLk5vZGVbXSA9IFtdO1xuICAgICAgICAgICAgbGV0IGZpcnN0RmxhZzpib29sZWFuID0gdGhpcy5maXJzdEZsYWc7XG4gICAgICAgICAgICBsZXQgcm9sZVByb2ZpbGU6c3RyaW5nID0gdGhpcy5yb2xlLnByb2ZpbGU7XG4gICAgICAgICAgICBsZXQgY3JlYXRlT3B0aW9uc0NvdW50Om51bWJlciA9IHJvbGVQcm9maWxlICE9IFwiMFwiICYmIG5vd1dhdmVPcHRpb25UeXBlID09IFwiMVwiID8gMSA6IDI7XG4gICAgICAgICAgICBsZXQgb3B0aW9uU3RyOnN0cmluZyA9IHdhdmVEYXRhLmFyaXNlX29wdGlvbnM7XG4gICAgICAgICAgICBsZXQgb3B0aW9uV2VpZ2h0U3RyOnN0cmluZyA9IHdhdmVEYXRhLmFyaXNlX29wdGlvbnNfd2VpZ2h0O1xuICAgICAgICAgICAgbGV0IHN1cnZpdmVDYXRhc3Ryb3BoZURhdGEgPSBudWxsO1xuICAgICAgICAgICAgc3dpdGNoKG5vd1dhdmVPcHRpb25UeXBlKXtcbiAgICAgICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICAgICAgc3dpdGNoKHJvbGVQcm9maWxlKXtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhc2UgXCIxXCI6e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvblN0ciA9IHdhdmVEYXRhLmZhaXJ5X2FyaXNlX29wdGlvbnM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uV2VpZ2h0U3RyID0gd2F2ZURhdGEuZmFpcnlfYXJpc2Vfd2VpZ2h0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjJcIjp7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uU3RyID0gd2F2ZURhdGEubWFnaWNfYXJpc2Vfb3B0aW9ucztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25XZWlnaHRTdHIgPSB3YXZlRGF0YS5tYWdpY19hcmlzZV93ZWlnaHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNhc2UgXCIyXCI6e1xuICAgICAgICAgICAgICAgICAgICBsZXQgc3Vydml2ZUNhdGFzdHJvcGhlSWRzID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdklkcyhDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlTdXJ2aXZlQ2F0YXN0cm9waGUpO1xuICAgICAgICAgICAgICAgICAgICBsZXQgcmFuZElkID0gZGF0YV9jb250cm9sLmdldFJhbmRJdGVtT2ZBcnJheShzdXJ2aXZlQ2F0YXN0cm9waGVJZHMpO1xuICAgICAgICAgICAgICAgICAgICBzdXJ2aXZlQ2F0YXN0cm9waGVEYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVN1cnZpdmVDYXRhc3Ryb3BoZSxyYW5kSWQpO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIGxldCBhcmlzZU9wdGlvbnM6c3RyaW5nW10gPSBbXTtcbiAgICAgICAgICAgIGxldCBvcHRpb25Qb3M6Y2MuVmVjMltdID0gW2NjLnYyKHRoaXMucGVvcGxlTWluWCxtYXhZIC0gdGhpcy5tb3ZlRGlzKSxjYy52Mih0aGlzLnBlb3BsZU1heFgsbWF4WSAtIHRoaXMubW92ZURpcyldOyAvL2RhdGFfY29udHJvbC5yYW5kb21Tb3J0QXJyYXkoW2NjLnYyKHRoaXMucGVvcGxlTWluWCxtYXhZIC0gdGhpcy5tb3ZlRGlzKSxjYy52Mih0aGlzLnBlb3BsZU1heFgsbWF4WSAtIHRoaXMubW92ZURpcyldKTtcbiAgICAgICAgICAgIGZvcihsZXQgaSA9IDA7aTxjcmVhdGVPcHRpb25zQ291bnQ7aSsrKXtcbiAgICAgICAgICAgICAgICBzd2l0Y2gobm93V2F2ZU9wdGlvblR5cGUpe1xuICAgICAgICAgICAgICAgICAgICBjYXNlIFwiMVwiOntcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHRoaXMucm9sZS5wcm9maWxlID09IFwiMFwiKXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiggaSA9PSAwKXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uU3RyID0gd2F2ZURhdGEuZmFpcnlfYXJpc2Vfb3B0aW9ucztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uV2VpZ2h0U3RyID0gd2F2ZURhdGEuZmFpcnlfYXJpc2Vfd2VpZ2h0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25TdHIgPSB3YXZlRGF0YS5tYWdpY19hcmlzZV9vcHRpb25zO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25XZWlnaHRTdHIgPSB3YXZlRGF0YS5tYWdpY19hcmlzZV93ZWlnaHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjJcIjp7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZihpPT0wKXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25TdHIgPSBzdXJ2aXZlQ2F0YXN0cm9waGVEYXRhLnN1cnZpdmVDYXRhc3Ryb3BoZV9vbmVfb3B0aW9uO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvbldlaWdodFN0ciA9IHN1cnZpdmVDYXRhc3Ryb3BoZURhdGEuc3Vydml2ZUNhdGFzdHJvcGhlX29uZV9vcHRpb25fd2VpZ2h0O1xuICAgICAgICAgICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uU3RyID0gc3Vydml2ZUNhdGFzdHJvcGhlRGF0YS5zdXJ2aXZlQ2F0YXN0cm9waGVfdHdvX29wdGlvbjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25XZWlnaHRTdHIgPSBzdXJ2aXZlQ2F0YXN0cm9waGVEYXRhLnN1cnZpdmVDYXRhc3Ryb3BoZV90d29fb3B0aW9uX3dlaWdodDtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gICBcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGxldCBvcHRpb25UeXBlczpzdHJpbmdbXSA9IG9wdGlvblN0ci5zcGxpdChcInxcIik7XG4gICAgICAgICAgICAgICAgbGV0IHdlaWdodEFyeTpudW1iZXJbXSA9IG9wdGlvbldlaWdodFN0ci5zcGxpdChcInxcIikubWFwKCh2YWx1ZSk9PntcbiAgICAgICAgICAgICAgICAgICAgbGV0IHYgPSBOdW1iZXIodmFsdWUpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gdjtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBsZXQgd2VpZ2h0SW5kZXg6bnVtYmVyID0gZGF0YV9jb250cm9sLmdldFJhbmRJUG9zQnlXZWlnaHRzKHdlaWdodEFyeSk7XG4gICAgICAgICAgICAgICAgbGV0IG9wdGlvblR5cGU6c3RyaW5nID0gb3B0aW9uVHlwZXNbd2VpZ2h0SW5kZXhdO1xuICAgICAgICAgICAgICAgIGxldCBvcHRpb25EYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeU9wdGlvbkRvb3Isb3B0aW9uVHlwZSk7XG4gICAgICAgICAgICAgICAgbGV0IG9wdGlvbkFyeTpzdHJpbmdbXSA9IG9wdGlvbkRhdGEub3B0aW9uX2Rvb3JfYXJpc2VfdHlwZS5zcGxpdChcInxcIik7XG4gICAgICAgICAgICAgICAgbGV0IHJhbmRPID0gZGF0YV9jb250cm9sLmdldFJhbmRJdGVtT2ZBcnJheShvcHRpb25BcnkpO1xuICAgICAgICAgICAgICAgIGxldCBvcHRpb25UeXBlQXJ5OnN0cmluZ1tdID0gcmFuZE8uc3BsaXQoXCImXCIpO1xuXG5cbiAgICAgICAgICAgICAgICBpZihvcHRpb25BcnkubGVuZ3RoID49IDIpe1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25UeXBlQXJ5ID0gb3B0aW9uQXJ5W2ldLnNwbGl0KFwiJlwiKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGV0IHJhbmRUeXBlID0gZGF0YV9jb250cm9sLmdldFJhbmRJdGVtT2ZBcnJheShvcHRpb25UeXBlQXJ5KTtcbiAgICAgICAgICAgICAgICBsZXQgb3B0aW9uc0FyeSA9IHRoaXMuZ2V0UGVvcGxlQXJjaGVyeU9wdGlvbnMocmFuZFR5cGUpO1xuICAgICAgICAgICAgICAgIGxldCByYW5kRGF0YSA9IGRhdGFfY29udHJvbC5nZXRSYW5kSXRlbU9mQXJyYXkob3B0aW9uc0FyeSk7XG4gICAgICAgICAgICAgICAgd2hpbGUoYXJpc2VPcHRpb25zLmluY2x1ZGVzKHJhbmREYXRhW1wib3B0aW9uSWRcIl0pKXtcbiAgICAgICAgICAgICAgICAgICAgcmFuZFR5cGUgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KG9wdGlvblR5cGVBcnkpO1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zQXJ5ID0gdGhpcy5nZXRQZW9wbGVBcmNoZXJ5T3B0aW9ucyhyYW5kVHlwZSk7XG4gICAgICAgICAgICAgICAgICAgIHJhbmREYXRhID0gZGF0YV9jb250cm9sLmdldFJhbmRJdGVtT2ZBcnJheShvcHRpb25zQXJ5KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGV0IGN1ck9wdGlvblR5cGU6c3RyaW5nID0gXCIwXCI7XG4gICAgICAgICAgICAgICAgc3dpdGNoKG5vd1dhdmVPcHRpb25UeXBlKXtcbiAgICAgICAgICAgICAgICAgICAgY2FzZSBcIjFcIjp7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZih0aGlzLnJvbGUucHJvZmlsZSA9PSBcIjBcIil7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VyT3B0aW9uVHlwZSA9IChpICsgMSkudG9TdHJpbmcoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZpcnN0RmxhZyA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VyT3B0aW9uVHlwZSA9IHRoaXMucm9sZS5wcm9maWxlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvblBvcyA9IFtdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvblBvc1swXSA9IGNjLnYyKDAsbWF4WSAtIHRoaXMubW92ZURpcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGFyaXNlT3B0aW9ucy5wdXNoKHJhbmREYXRhW1wib3B0aW9uSWRcIl0pO1xuICAgICAgICAgICAgICAgIGxldCByYW5kUG9zOmNjLlZlYzIgPSBvcHRpb25Qb3NbaV07XG4gICAgICAgICAgICAgICAgbGV0IG9wdGlvbiA9IGNjLmluc3RhbnRpYXRlKHRoaXMub3B0aW9uUCk7XG4gICAgICAgICAgICAgICAgbGV0IG9wdGlvblNjcmlwdCA6bGV2ZWxfcGVvcGxlQXJjaGVyeU9wdGlvbiA9IG9wdGlvbi5nZXRDb21wb25lbnQobGV2ZWxfcGVvcGxlQXJjaGVyeU9wdGlvbik7XG4gICAgICAgICAgICAgICAgdGhpcy5vbmVVbml0QmluZExldmVsKG9wdGlvblNjcmlwdCk7XG4gICAgICAgICAgICAgICAgb3B0aW9uU2NyaXB0LmJpbmREYXRhKHJhbmREYXRhLGxhc3RXYXZlRmxhZyxjdXJPcHRpb25UeXBlLGZpcnN0RmxhZyxpLHdhdmVEYXRhLHN1cnZpdmVDYXRhc3Ryb3BoZURhdGEpO1xuICAgICAgICAgICAgICAgIG9wdGlvbk5vZGVzLnB1c2gob3B0aW9uKTtcbiAgICAgICAgICAgICAgICBvcHRpb24uc2V0UG9zaXRpb24ocmFuZFBvcyk7XG4gICAgICAgICAgICAgICAgb3B0aW9uLnNldFBhcmVudCh0aGlzLnVuaXRDb250ZW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGZvcihsZXQgb3B0aW9uIG9mIG9wdGlvbk5vZGVzKXtcbiAgICAgICAgICAgICAgICBsZXQgb3MgPSBvcHRpb24uZ2V0Q29tcG9uZW50KGxldmVsX3Blb3BsZUFyY2hlcnlPcHRpb24pO1xuICAgICAgICAgICAgICAgIG9zLmdyb3VwT3B0aW9uID0gb3B0aW9uTm9kZXM7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnZXRPcHRpb25zKG9wdGlvblN0cjpzdHJpbmcsbGVuZ3RoOm51bWJlcil7XG4gICAgICAgIGxldCBvcHRpb25Bcnk6c3RyaW5nW10gPSBvcHRpb25TdHIuc3BsaXQoXCJ8XCIpO1xuICAgICAgICBsZXQgYXJpc2VPcHRpb25zOnN0cmluZ1tdID0gW107XG4gICAgICAgIGxldCBvcHRpb25zOmFueVtdID0gW107XG4gICAgICAgIGZvcihsZXQgaSA9IDA7aTxsZW5ndGg7aSsrKXtcbiAgICAgICAgICAgIGxldCByYW5kVHlwZSA9IGRhdGFfY29udHJvbC5nZXRSYW5kSXRlbU9mQXJyYXkob3B0aW9uQXJ5KTtcbiAgICAgICAgICAgIGxldCBvcHRpb25zQXJ5ID0gdGhpcy5nZXRQZW9wbGVBcmNoZXJ5T3B0aW9ucyhyYW5kVHlwZSk7XG4gICAgICAgICAgICBsZXQgcmFuZERhdGEgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KG9wdGlvbnNBcnkpO1xuICAgICAgICAgICAgd2hpbGUoYXJpc2VPcHRpb25zLmluY2x1ZGVzKHJhbmREYXRhW1wib3B0aW9uSWRcIl0pKXtcbiAgICAgICAgICAgICAgICByYW5kVHlwZSA9IGRhdGFfY29udHJvbC5nZXRSYW5kSXRlbU9mQXJyYXkob3B0aW9uQXJ5KTtcbiAgICAgICAgICAgICAgICBvcHRpb25zQXJ5ID0gdGhpcy5nZXRQZW9wbGVBcmNoZXJ5T3B0aW9ucyhyYW5kVHlwZSk7XG4gICAgICAgICAgICAgICAgcmFuZERhdGEgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KG9wdGlvbnNBcnkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYXJpc2VPcHRpb25zLnB1c2gocmFuZERhdGFbXCJvcHRpb25JZFwiXSk7XG4gICAgICAgICAgICBvcHRpb25zLnB1c2gocmFuZERhdGEpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBvcHRpb25zO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFxuICAgICAqIEBwYXJhbSB0eXBlIFxuICAgICAqIEByZXR1cm5zIFxuICAgICAqL1xuICAgIGdldFBlb3BsZUFyY2hlcnlPcHRpb25zKHR5cGU6c3RyaW5nKXtcbiAgICAgICAgbGV0IGlkcyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZJZHMoQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5T3B0aW9uKTtcbiAgICAgICAgbGV0IGRhdGFzIDphbnlbXSA9IFtdO1xuICAgICAgICBmb3IobGV0IGlkIG9mIGlkcyl7XG4gICAgICAgICAgIGxldCBkYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeU9wdGlvbixpZCk7XG4gICAgICAgICAgIGlmKGRhdGEub3B0aW9uX3R5cGUgPT0gdHlwZSl7XG4gICAgICAgICAgICAgICAgZGF0YXMucHVzaChkYXRhKTtcbiAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBkYXRhcztcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDop6PmnpDmlbDmja7lubbliqDliLDop5LoibLouqvkuIpcbiAgICAgKi9cbiAgICBwYXJzZURhdGFBZGRQZW9wbGUoZGF0YTphbnkpe1xuICAgICAgICBsZXQgdHlwZSA9ZGF0YT8ucGFyYW1fdHlwZTtcbiAgICAgICAgbGV0IHBhcmFtID0gIE51bWJlcihkYXRhPy5vcHRpb25fcGFyYW0pO1xuICAgICAgICBzd2l0Y2godHlwZSl7XG4gICAgICAgICAgICAvKirnlJ/lkb3lgLwgKi9cbiAgICAgICAgICAgIGNhc2UgXCIwXCI6e1xuICAgICAgICAgICAgICAgIGxldCBocCA9IHRoaXMucm9sZS5ocDtcbiAgICAgICAgICAgICAgICBsZXQgbWF4SHAgPSB0aGlzLnJvbGUucmVhbE1heEhwO1xuICAgICAgICAgICAgICAgIGxldCBocEFkZGl0aW9uOm51bWJlciA9IHBhcmFtO1xuICAgICAgICAgICAgICAgIGxldCBtYXhIcEFkZGl0aW9uOm51bWJlciA9IHBhcmFtO1xuICAgICAgICAgICAgICAgIGlmKHBhcmFtID4gMCl7XG4gICAgICAgICAgICAgICAgICAgIGhwQWRkaXRpb24gPSBNYXRoLmZsb29yKHBhcmFtICogdGhpcy5yb2xlLmhwQmVuZWZpdCk7XG4gICAgICAgICAgICAgICAgICAgIG1heEhwQWRkaXRpb24gPSBNYXRoLmZsb29yKHBhcmFtICogdGhpcy5yb2xlLmhwQmVuZWZpdCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgbGV0IGFkZGl0aW9uRmxhZzpib29sZWFuICA9ICBkYXRhW1wiYWRkaXRpb25GbGFnXCJdID09IGZhbHNlID8gZmFsc2U6IHRydWU7XG5cbiAgICAgICAgICAgICAgICBpZihkYXRhW1wicmVDb3Zlck1heEhwXCJdICE9IFwiMFwiKXtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yb2xlLm1heEhwID0gbWF4SHAgKyAoYWRkaXRpb25GbGFnID8gbWF4SHBBZGRpdGlvbiA6IDApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuaHAgPSBocCArIChhZGRpdGlvbkZsYWcgPyBocEFkZGl0aW9uIDogMCApO1xuICAgICAgICAgICAgICAgIGlmKHBhcmFtID4gMCl7ICBcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yb2xlLmFkZEhwQW5pKCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmKHRoaXMucm9sZS5ocCA8PSAwKXtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5yb2xlLnVuaXREZWF0aCgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZihkYXRhW1wicmVDb3Zlck1heEhwXCJdICE9IFwiMFwiKXtcbiAgICAgICAgICAgICAgICAgICAgZGF0YS5vcHRpb25fcGFyYW0gPSBocEFkZGl0aW9uLnRvU3RyaW5nKCk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucm9sZUFkZFBhcmFtTGIoZGF0YSk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCLliJ3lp4vooYDph4/vvJpcIixocCxcIuacgOWkp+ihgOmHj++8mlwiLHRoaXMucm9sZSxtYXhIcCxcIuihgOmHj+WKoOaIkO+8mlwiLGhwQWRkaXRpb24sXCLmnIDlpKfooYDph4/liqDmiJDvvJpcIixtYXhIcEFkZGl0aW9uKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvKirmlLvlh7vlipsgKi9cbiAgICAgICAgICAgIGNhc2UgXCIxXCI6e1xuICAgICAgICAgICAgICAgIGxldCBhdGsgPSB0aGlzLnJvbGUuYXRrO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5hdGsgPSBhdGsgKyBwYXJhbTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8qKuaUu+WHu+mAn+W6piAqL1xuICAgICAgICAgICAgY2FzZSBcIjJcIjp7XG4gICAgICAgICAgICAgICAgbGV0IGF0a1NwZCA9IHRoaXMucm9sZS5pbml0QXRrO1xuICAgICAgICAgICAgICAgIGxldCBhZGRpdGlvbiA9IGF0a1NwZCAqIHBhcmFtO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5hdGtTcGRBZGQgKz0gYWRkaXRpb247XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvKirnrq3nmoTmlLvlh7vot53nprsgKi9cbiAgICAgICAgICAgIGNhc2UgXCIzXCI6e1xuICAgICAgICAgICAgICAgIGxldCBhcnJvd0RpcyA9IHRoaXMucm9sZS5hcnJvd0RpcztcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuYXJyb3dEaXMgPSBhcnJvd0RpcyArIHBhcmFtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLyoq566t55qE5pWw6YePICovXG4gICAgICAgICAgICBjYXNlIFwiNFwiOntcbiAgICAgICAgICAgICAgICBsZXQgYXJyb3dOdW0gPSB0aGlzLnJvbGUuYnVsbGV0TnVtO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5idWxsZXROdW0gPSBhcnJvd051bSArIHBhcmFtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLyoq5Zyw5Zu+56e75Yqo6YCf5bqmICovXG4gICAgICAgICAgICBjYXNlIFwiNVwiOntcbiAgICAgICAgICAgICAgICBsZXQgbW92ZVNwZCA9IHRoaXMucm9sZS5tb3ZlU3BkO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5tb3ZlU3BkID0gbW92ZVNwZCArIHBhcmFtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLyoq5rC45LmF5pS75Ye75Yqg5oiQICovXG4gICAgICAgICAgICBjYXNlIFwiNlwiOntcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuc2V0RGF0YSh7YXRrQWRkaXRpb246cGFyYW19LHRydWUpO1xuICAgICAgICAgICAgICAgIGxldCBhdGsgPSB0aGlzLnJvbGUuYXRrO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5hdGsgPSBhdGsgKyBwYXJhbTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8qKuavj+S6lOenkuWbnuihgCAqL1xuICAgICAgICAgICAgY2FzZSBcIjdcIjp7XG4gICAgICAgICAgICAgICAgbGV0IHJldml0QWxpemU6bnVtYmVyID0gdGhpcy5yb2xlLnJldml0QWxpemU7XG4gICAgICAgICAgICAgICAgdGhpcy5yb2xlLnJldml0QWxpemUgPSByZXZpdEFsaXplICsgcGFyYW07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvKirlsITlh7vkvKTlrrPliqDmiJAgKi9cbiAgICAgICAgICAgIGNhc2UgXCI4XCI6e1xuICAgICAgICAgICAgICAgIGxldCBhdGtBZGRpdGlvbjpudW1iZXIgPSB0aGlzLnJvbGUuYXRrQWRkaXRpb247XG4gICAgICAgICAgICAgICAgdGhpcy5yb2xlLmF0a0FkZGl0aW9uID0gYXRrQWRkaXRpb24gKyBwYXJhbTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8qKuihgOmHj+aUtuebiiAqL1xuICAgICAgICAgICAgY2FzZSBcIjlcIjp7XG4gICAgICAgICAgICAgICAgbGV0IGhwQmVuZWZpdDpudW1iZXIgPSB0aGlzLnJvbGUuaHBCZW5lZml0O1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5ocEJlbmVmaXQgPSBocEJlbmVmaXQgKyBwYXJhbTtcbiAgICAgICAgICAgICAgICBsZXQgaHAgPSB0aGlzLnJvbGUuaHA7XG4gICAgICAgICAgICAgICAgbGV0IG1heEhwOm51bWJlciA9IHRoaXMucm9sZS5tYXhIcDtcblxuICAgICAgICAgICAgICAgIGxldCBocEFkZGl0aW9uOm51bWJlciA9IGhwIC8gaHBCZW5lZml0ICogdGhpcy5yb2xlLmhwQmVuZWZpdDsgLy90aGlzLnJvbGUuaHBCZW5lZml0ICogaHAgLSBocCAqIGhwQmVuZWZpdDtcbiAgICAgICAgICAgICAgICBsZXQgbWF4SHBBZGRpdGlvbjpudW1iZXIgPSBtYXhIcCAvIGhwQmVuZWZpdCAqIHRoaXMucm9sZS5ocEJlbmVmaXQ7XG4gICAgICAgICAgICAgICAgdGhpcy5yb2xlLm1heEhwID0gbWF4SHBBZGRpdGlvbjtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuaHAgPSBocEFkZGl0aW9uO1xuXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvKirmkp7lh7vlm57ooYAgKi9cbiAgICAgICAgICAgIGNhc2UgXCIxMFwiOntcbiAgICAgICAgICAgICAgICBsZXQgc3RyaWtlUmVjb3ZlciA9IHRoaXMucm9sZS5zdHJpa2VSZWNvdmVyO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5zdHJpa2VSZWNvdmVyID0gc3RyaWtlUmVjb3ZlciArIHBhcmFtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy/msLjkuYXlm57lpI1cbiAgICAgICAgICAgIGNhc2UgXCIxMVwiOntcbiAgICAgICAgICAgICAgICBsZXQgcmV2aXRBbGl6ZTpudW1iZXIgPSB0aGlzLnJvbGUucmV2aXRBbGl6ZTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUucmV2aXRBbGl6ZSA9IHJldml0QWxpemUgKyBwYXJhbTtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuc2V0RGF0YSh7cmV2aXRBbGl6ZTpwYXJhbX0sdHJ1ZSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL+S8pOWus+WHj+WFjVxuICAgICAgICAgICAgY2FzZSBcIjEyXCI6e1xuICAgICAgICAgICAgICAgIGxldCByZWR1Y2VEYW1hZ2UgPSB0aGlzLnJvbGUucmVkdWNlRGFtYWdlO1xuICAgICAgICAgICAgICAgIGxldCByZWR1Y2VEYW1hZ2VBZGRpdGlvbjpudW1iZXIgPSByZWR1Y2VEYW1hZ2UgKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUucmVkdWNlRGFtYWdlID0gcmVkdWNlRGFtYWdlQWRkaXRpb247XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL+WwhOWHu+aatOWHu+eOh1xuICAgICAgICAgICAgY2FzZSBcIjEzXCI6e1xuICAgICAgICAgICAgICAgIGxldCBjcml0aWNhbFBybzpudW1iZXIgPSB0aGlzLnJvbGUuY3JpdGljYWxQcm87XG4gICAgICAgICAgICAgICAgbGV0IG51bTpudW1iZXIgPSBjcml0aWNhbFBybyArIHBhcmFtO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5jcml0aWNhbFBybyA9IG51bTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8v5bCE5Ye75pq05Ye75Lyk5a6zXG4gICAgICAgICAgICBjYXNlIFwiMTRcIjp7XG4gICAgICAgICAgICAgICAgbGV0IGNyaXRpY2FsQWRkaXRpb246bnVtYmVyID0gdGhpcy5yb2xlLmNyaXRpY2FsQWRkaXRpb247XG4gICAgICAgICAgICAgICAgbGV0IG51bSA9IGNyaXRpY2FsQWRkaXRpb24gKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuY3JpdGljYWxBZGRpdGlvbiA9IG51bTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8v6KGA6YeP5LiK6ZmQ5Yqg5oiQXG4gICAgICAgICAgICBjYXNlIFwiMTVcIjp7XG4gICAgICAgICAgICAgICAgbGV0IG1heEhwQWRkaXRpb246bnVtYmVyID0gdGhpcy5yb2xlLm1heEhwQWRkaXRpb247XG4gICAgICAgICAgICAgICAgbGV0IG51bSA9IG1heEhwQWRkaXRpb24gKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUubWF4SHBBZGRpdGlvbiA9IG51bTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8v5Zue6KGA5aKe5by6XG4gICAgICAgICAgICBjYXNlIFwiMTZcIjp7XG4gICAgICAgICAgICAgICAgbGV0IHJldml0YWxpemVBZGRpdGlvbiA9IHRoaXMucm9sZS5yZXZpdGFsaXplQWRkaXRpb247XG4gICAgICAgICAgICAgICAgbGV0IG51bSA9IHJldml0YWxpemVBZGRpdGlvbiArIHBhcmFtO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5yZXZpdGFsaXplQWRkaXRpb24gPSBudW07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL2Jvc3PooYDph4/pmY3kvY5cbiAgICAgICAgICAgIGNhc2UgXCIxN1wiOntcbiAgICAgICAgICAgICAgICBsZXQgYm9zc0hwUmVkdWNlID0gdGhpcy5yb2xlLmJvc3NIcFJlZHVjZTtcbiAgICAgICAgICAgICAgICBsZXQgbnVtID0gYm9zc0hwUmVkdWNlICsgcGFyYW07XG4gICAgICAgICAgICAgICAgdGhpcy5yb2xlLmJvc3NIcFJlZHVjZSA9IG51bTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8v5q+P5LqU56eS5Zue5aSN55m+5YiG5q+U6KGA6YePXG4gICAgICAgICAgICBjYXNlIFwiMThcIjp7XG4gICAgICAgICAgICAgICAgbGV0IHJldml0YWxpemVQcmVjZW50ID0gdGhpcy5yb2xlLnJldml0YWxpemVQZXJjZW50O1xuICAgICAgICAgICAgICAgIGxldCBudW0gPSByZXZpdGFsaXplUHJlY2VudCArIHBhcmFtO1xuICAgICAgICAgICAgICAgIHRoaXMucm9sZS5yZXZpdGFsaXplUGVyY2VudCA9IG51bTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8v5bCE5Ye75ZC46KGAXG4gICAgICAgICAgICBjYXNlIFwiMTlcIjp7XG4gICAgICAgICAgICAgICAgbGV0IHNob3RMZWVjaDpudW1iZXIgPSB0aGlzLnJvbGUuc2hvdExlZWNoO1xuICAgICAgICAgICAgICAgIGxldCBudW0gPSBzaG90TGVlY2ggKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuc2hvdExlZWNoID0gbnVtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy/ph5HluIHliqDmiJBcbiAgICAgICAgICAgIGNhc2UgXCIyMFwiOntcbiAgICAgICAgICAgICAgICBsZXQgYWRkaXRpb246bnVtYmVyID0gdGhpcy5yb2xlLmdvbGRBZGRpdGlvbjtcbiAgICAgICAgICAgICAgICBsZXQgbnVtID0gYWRkaXRpb24gKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuZ29sZEFkZGl0aW9uID0gbnVtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy9ib3Nz5q275Lqh5Zue5aSN55m+5YiG5q+U6KGA6YePXG4gICAgICAgICAgICBjYXNlIFwiMjFcIjp7XG4gICAgICAgICAgICAgICAgbGV0IGFkZGl0aW9uOm51bWJlciA9IHRoaXMucm9sZS5ib3NzRGVhdGhSZXZpdGFsaXplUGVyY2VudDtcbiAgICAgICAgICAgICAgICBsZXQgbnVtID0gYWRkaXRpb24gKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuYm9zc0RlYXRoUmV2aXRhbGl6ZVBlcmNlbnQgPSBudW07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiMjJcIjp7XG4gICAgICAgICAgICAgICAgbGV0IGFkZGl0aW9uMjpudW1iZXIgPSB0aGlzLnJvbGUuYXRrQWRkaXRpb24yO1xuICAgICAgICAgICAgICAgIGxldCBudW0gPSBhZGRpdGlvbjIgKyBwYXJhbTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvbGUuYXRrQWRkaXRpb24yID0gbnVtO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmKGRhdGEpe1xuICAgICAgICAgICAgdGhpcy5yb2xlQWRkUGFyYW1MYihkYXRhKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGdldFJvbGVNb3ZlU3BkKCl7XG4gICAgICAgIHJldHVybiB0aGlzLnJvbGU/Lm1vdmVTcGQgfHwgMDtcbiAgICB9XG5cbiAgICBjcmVhdGVPbmVCb3goZW5lbXk6bGV2ZWxfcGVvcGxlQXJjaGVyeUVuZW15KXtcbiAgICAgICAgbGV0IHBvczpjYy5WZWMyID0gZW5lbXkubm9kZS5nZXRQb3NpdGlvbigpO1xuICAgICAgICBsZXQgZGF0YSA9IGVuZW15LndhdmVEYXRhO1xuICAgICAgICBsZXQgYm94ID0gY2MuaW5zdGFudGlhdGUodGhpcy5ib3hQcmVmYWIpO1xuICAgICAgICBsZXQgYnMgPSBib3guZ2V0Q29tcG9uZW50KGxldmVsX3Blb3BsZUFyY2hlcnlCb3gpO1xuICAgICAgICB0aGlzLm9uZVVuaXRCaW5kTGV2ZWwoYnMpO1xuICAgICAgICBicy5iaW5kRGF0YShlbmVteS5lbmVteVR5cGUsZGF0YSk7XG4gICAgICAgIGJveC5zZXRQYXJlbnQodGhpcy51bml0Q29udGVudCk7XG4gICAgICAgIGJveC5zZXRQb3NpdGlvbihwb3MpO1xuICAgIH1cblxuXG4gICAgb3BlbkJveFBhZ2UoZGF0YXM6YW55W10sbGFzdFdhdmVGbGFnOmJvb2xlYW4pe1xuICAgICAgICBsZXQgcGFnZTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5vcGVuQm94UGFnZVByZWZhYik7XG4gICAgICAgIGxldCBwcyA9IHBhZ2UuZ2V0Q29tcG9uZW50KGxldmVsX3Blb3BsZUFyY2hlcnlfb3BlbkJveFBhZ2UpO1xuICAgICAgICBsZXQgY29tcGxldGVGdW4gPSBsYXN0V2F2ZUZsYWcgPyAoKT0+e3RoaXMuZ2FtZVdpbigpfSA6IG51bGw7XG4gICAgICAgIHBzLmJpbmREYXRhKGRhdGFzLHRoaXMsY29tcGxldGVGdW4pO1xuICAgICAgICBwYWdlLnNldFBhcmVudCh0aGlzLm5vZGUpO1xuICAgIH1cblxuICAgIGFzeW5jIG9wZW5Nb25leVBhZ2Uod2luRmxhZzpib29sZWFuID0gdHJ1ZSl7XG4gICAgICAgIGxldCBwYWdlID0gYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5QRU9QRUxfQVJDSEVSWV9HRVRfTU9ORVlfUEFHRSk7XG4gICAgICAgIGxldCBnZXRNb25leVBhZ2UgPSBwYWdlIGFzIFBlb3BsZUFyY2hlcnlHZXRNb25leVBhZ2U7XG4gICAgICAgIHRoaXMuZ2FtZVBhdXNlRmxhZyA9IHRydWU7XG4gICAgICAgIGdldE1vbmV5UGFnZS5iaW5kTGV2ZWwodGhpcyx0aGlzLmN1ck1vbmV5LCgpPT57aWYod2luRmxhZyl7XG4gICAgICAgICAgICB0aGlzLmdhbWVXaW4oKTtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICB0aGlzLmdhbWVGYWlsKCk7XG4gICAgICAgIH1cbiAgICB9KVxuICAgIH1cblxuICAgIGFzeW5jIG9wZW5Sb3VHZVBhZ2UoKXtcbiAgICAgICAgbGV0IHBhZ2UgPSBhd2FpdCBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLlBFT1BMRV9BUkNIRVJZX1JPVUdFKTtcbiAgICAgICAgKHBhZ2UgYXMgcGVvcGxlQXJjaGVyeVJvdUdlUGFnZSkuYmluZExldmVsKHRoaXMpO1xuICAgIH1cblxuICAgIC8qKua4uOaIj+Wksei0pSAqL1xuICAgIGFzeW5jIGdhbWVGYWlsKCl7XG4gICAgICAgIHRoaXMuZ2FtZVBhdXNlRmxhZyA9IHRydWU7XG4gICAgICAgIGxldCBwYWdlIDogUGFnZUJhc2UgPSBhd2FpdCBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkxFVkVMX1BFT1BMRV9BUkNIRVJZX1JFU1VMVFBBR0Use21vZGU6dGhpcy5sZXZlbEluZm8ubW9kZX0pO1xuICAgICAgICAocGFnZSAgYXMgbGV2ZWxfcGVvcGxlQXJjaGVyeV9SZXN1bHRQYWdlKS5iaW5kRGF0YSh0aGlzLGZhbHNlKTtcbiAgICAgICAgdGhpcy5kZXN0cm95T25lVHlwZVVuaXQoXCJidWxsZXRcIik7XG4gICAgfVxuXG4gICAgLyoq5ri45oiP6IOc5YipICovXG4gICAgYXN5bmMgZ2FtZVdpbigpe1xuICAgICAgICB0aGlzLmdhbWVQYXVzZUZsYWcgPSB0cnVlO1xuICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5BZGRMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgIGxldCBwYWdlIDogUGFnZUJhc2UgPSBhd2FpdCBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkxFVkVMX1BFT1BMRV9BUkNIRVJZX1JFU1VMVFBBR0Use21vZGU6dGhpcy5sZXZlbEluZm8ubW9kZX0pO1xuICAgICAgICBpZih0aGlzLmluZmluaXR5RmxhZyAmJiBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmluZmluaXR5TGV2ZWwgPT0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5jdXJJbmZpbml0eUxldmVsICYmICAgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5pbmZpbml0eUxldmVsIDwgT2JqZWN0LmtleXMoKE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeUluZmluaXR5RW5lbXlIcClbXCJ0aXRsZVwiXSkpLmxlbmd0aCAtIDEpe1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuY29tbWl0UmFuayhPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmluZmluaXR5TGV2ZWwgKyAxKTtcbiAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5zZXREYXRhKHtpbmZpbml0eUxldmVsOjF9LHRydWUpO1xuICAgICAgICB9XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5zZXREYXRhKHtjdXJJbmZpbml0eUxldmVsOjF9LHRydWUpO1xuICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuc2V0RGF0YSh7bW9uZXk6dGhpcy5jdXJNb25leX0sdHJ1ZSk7XG4gICAgICAgIChwYWdlICBhcyBsZXZlbF9wZW9wbGVBcmNoZXJ5X1Jlc3VsdFBhZ2UpLmJpbmREYXRhKHRoaXMsdHJ1ZSk7XG4gICAgICAgIHRoaXMuZGVzdHJveU9uZVR5cGVVbml0KFwiYnVsbGV0XCIpO1xuICAgIH1cblxuICAgIC8qKuinkuiJsuWkjea0uyAqL1xuICAgIHBlb3BsZUFsaXZlKCl7XG4gICAgICAgIHRoaXMucm9sZS5hbGl2ZSgpO1xuICAgICAgICB0aGlzLmdhbWVQYXVzZUZsYWcgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBvbkJ0blN0YXJ0KGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCl7XG4gICAgICAgIHRoaXMuYnRuU3RhcnQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuZ2FtZVBhdXNlRmxhZyA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOmUgOavgemZpOS6huinkuiJsuS5i+WklueahOaJgOacieWNleS9jVxuICAgICAqL1xuICAgIGRlc3Ryb3lBbGxVbml0KCl7XG4gICAgICAgIHRoaXMucm9sZS5ub2RlLnJlbW92ZUZyb21QYXJlbnQoZmFsc2UpO1xuICAgICAgICB0aGlzLnVuaXRDb250ZW50LmNoaWxkcmVuLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgIGxldCBucyA9IG4uZ2V0Q29tcG9uZW50KGxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSk7XG4gICAgICAgICAgICBucy51bml0RGVzdHJveSgpO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5yb2xlLm5vZGUuc2V0UGFyZW50KHRoaXMudW5pdENvbnRlbnQpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOmUgOavgeaMh+Wumuexu+Wei+eahOaJgOacieWNleS9jVxuICAgICAqIEBwYXJhbSB0eXBlIFxuICAgICAqL1xuICAgIGRlc3Ryb3lPbmVUeXBlVW5pdCh0eXBlOnN0cmluZyl7XG4gICAgICAgIGxldCBjID0gbnVsbDtcbiAgICAgICAgc3dpdGNoKHR5cGUpe1xuICAgICAgICAgICAgY2FzZSBcImJ1bGxldFwiOntcbiAgICAgICAgICAgICAgICBjID0gbGV2ZWxfUGVvcGxlQXJjaGVyeUJ1bGxldDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCJvcHRpb25cIjp7XG4gICAgICAgICAgICAgICAgYyA9IGxldmVsX3Blb3BsZUFyY2hlcnlPcHRpb247XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiZW5lbXlcIjp7XG4gICAgICAgICAgICAgICAgYyA9IGxldmVsX3Blb3BsZUFyY2hlcnlFbmVteTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCJib3hcIjp7XG4gICAgICAgICAgICAgICAgYyA9IGxldmVsX3Blb3BsZUFyY2hlcnlCb3g7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHVuaXRBcnk6YW55W10gPSBbXTtcbiAgICAgICAgdGhpcy51bml0Q29udGVudC5jaGlsZHJlbi5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBsZXQgbnMgPSBuLmdldENvbXBvbmVudChjKTtcbiAgICAgICAgICAgIGlmKG5zKXtcbiAgICAgICAgICAgICAgICB1bml0QXJ5LnB1c2gobnMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgZm9yKGxldCBrIG9mIHVuaXRBcnkpe1xuICAgICAgICAgICAgay5nZXRDb21wb25lbnQoYykudW5pdERlc3Ryb3koKTtcbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgLyoq5Yid5aeL5YyW5ri45oiPICovXG4gICAgaW5pdEdhbWVEYXRhKCl7XG4gICAgICAgIHRoaXMua2lsbENvdW50ID0gMDtcbiAgICAgICAgdGhpcy5nYW1lVGltZSA9IDA7XG4gICAgICAgIHRoaXMuZGFtYWdlID0gMDtcbiAgICAgICAgdGhpcy53YXZlRGlzID0gMDtcbiAgICAgICAgdGhpcy5yZWFsV2F2ZSA9IDM7XG4gICAgICAgIHRoaXMubW92ZURpcyA9IDA7XG4gICAgICAgIHRoaXMuZGVzdHJveUFsbFVuaXQoKTtcbiAgICB9XG5cbiAgICBvbkRlc3Ryb3koKXtcbiAgICAgICAgdGhpcy5idWxsZXRQb29sLmNsZWFyKCk7ICAgIFxuICAgIH1cbiAgICBcbiAgICAvKiog5Y+X5Lyk5omj6KGA5paH5pysICovXG4gICAgYWRkU3ViTGIoc3ViTnVtOm51bWJlcix0YXJnZXROb2RlOmNjLk5vZGUsY3JpdGljYWxGbGFnOmJvb2xlYW4pe1xuICAgICAgICBpZihjcml0aWNhbEZsYWcgIT0gbnVsbCAmJiAhY3JpdGljYWxGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgbm9kZTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5zdWJQKTtcbiAgICAgICAgbGV0IGJhb2ppOmNjLk5vZGUgPSBub2RlLmdldENoaWxkQnlOYW1lKFwiYmFvamlcIik7XG4gICAgICAgIGJhb2ppLmFjdGl2ZSA9IGNyaXRpY2FsRmxhZyAhPSBudWxsICYmIGNyaXRpY2FsRmxhZztcbiAgICAgICAgbGV0IG5MYjpjYy5MYWJlbCA9IG5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbkxiLnN0cmluZyA9IGAtJHtzdWJOdW19YDtcbiAgICAgICAgbm9kZS5jb2xvciA9IGNyaXRpY2FsRmxhZyAhPSBudWxsICYmIGNyaXRpY2FsRmxhZyA/IGNjLkNvbG9yLlJFRDogY2MuY29sb3IoMjMxLDExNCw2Myk7XG4gICAgICAgIG5vZGUuc2V0UGFyZW50KHRoaXMudW5pdENvbnRlbnQpO1xuICAgICAgICBub2RlLnNldFBvc2l0aW9uKHRhcmdldE5vZGUucG9zaXRpb24ueCx0YXJnZXROb2RlLnBvc2l0aW9uLnkgKyAyMCk7XG4gICAgICAgIGNjLnR3ZWVuKG5vZGUpLmJ5KDAuNSx7eTo1MCxvcGFjaXR5OjB9KS5jYWxsKCgpPT57XG4gICAgICAgICAgICBub2RlLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIG5vZGUucmVtb3ZlRnJvbVBhcmVudCgpO1xuICAgICAgICB9KS5zdGFydCgpO1xuICAgIH1cblxuICAgIC8qKuinkuiJsuWinuWKoOWxnuaAp+aWh+acrCAqL1xuICAgIHJvbGVBZGRQYXJhbUxiKGRhdGE6YW55KXtcbiAgICAgICAgbGV0IHRhcmdldE5vZGU6Y2MuTm9kZSA9IHRoaXMucm9sZS5ub2RlO1xuICAgICAgICBsZXQgbm9kZTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5zdWJQKTtcbiAgICAgICAgbGV0IG5MYjpjYy5MYWJlbCA9IG5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgbkxiLnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXRPcHRpb25UZXh0KGRhdGEpO1xuICAgICAgICBub2RlLnNldFBhcmVudCh0aGlzLnVuaXRDb250ZW50KTtcbiAgICAgICAgbm9kZS5zZXRQb3NpdGlvbih0YXJnZXROb2RlLnBvc2l0aW9uLngsdGFyZ2V0Tm9kZS5wb3NpdGlvbi55ICsgMjApO1xuICAgICAgICBjYy50d2Vlbihub2RlKS5ieSgwLjUse3k6MTAsb3BhY2l0eTowfSkuY2FsbCgoKT0+e1xuICAgICAgICAgICAgbm9kZS5kZXN0cm95KCk7XG4gICAgICAgICAgICBub2RlLnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICAgICAgfSkuc3RhcnQoKTtcbiAgICB9XG5cbiAgICAvKirnu5nop5LoibLliqDkuIDku7bmrablmaggKi9cbiAgICByb2xlQWRkV2VhcG9uKHdlYXBvbklkOnN0cmluZyl7XG4gICAgICAgIGxldCB3ZWFwb25EYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeU1hZ2ljV2VhcG9uLHdlYXBvbklkKTtcbiAgICAgICAgbGV0IHBhcmFtID0gd2VhcG9uRGF0YVtcInBhcmFtXCJdO1xuICAgICAgICBsZXQgcEFyeTpzdHJpbmdbXSA9IHBhcmFtLnNwbGl0KFwiJlwiKTtcbiAgICAgICAgbGV0IHR5cGVBcnk6c3RyaW5nW10gPSBbXTtcbiAgICAgICAgbGV0IHBhcmFtQXJ5Om51bWJlcltdID0gW107XG4gICAgICAgIHBBcnkuZm9yRWFjaCgocDpzdHJpbmcpPT57XG4gICAgICAgICAgICBsZXQgc3RyQXJ5OnN0cmluZ1tdID0gcC5zcGxpdChcInxcIik7XG4gICAgICAgICAgICB0eXBlQXJ5LnB1c2goc3RyQXJ5W1wiMFwiXSk7XG4gICAgICAgICAgICBwYXJhbUFyeS5wdXNoKE51bWJlcihzdHJBcnlbXCIxXCJdKSk7XG4gICAgICAgIH0pO1xuICAgICAgICBmb3IobGV0IGk6bnVtYmVyID0gMDsgaTx0eXBlQXJ5Lmxlbmd0aDsgaSsrKXtcbiAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6dHlwZUFyeVtpXSxvcHRpb25fcGFyYW06cGFyYW1BcnlbaV19O1xuICAgICAgICAgICAgdGhpcy5wYXJzZURhdGFBZGRQZW9wbGUoZGF0YSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yb2xlLmFkZE9uZVdlYXBvbih3ZWFwb25JZCk7XG4gICAgICAgIHRoaXMuaW5HYW1lUGFnZS5yZWZyZW5zaFdlYXBvbkNvbnRlbnQoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmnYDmrbvkuIDkuKrmlYzmlrnljZXkvY1cbiAgICAgKiBAcGFyYW0gdHlwZSDmlYzmlrnljZXkvY3nsbvlnotcbiAgICAgKi9cbiAgICBraWxsT25lRW5lbXkodHlwZTpudW1iZXIpe1xuICAgICAgICBzd2l0Y2godHlwZSl7XG4gICAgICAgICAgICBjYXNlIDA6e1xuICAgICAgICAgICAgICAgIHRoaXMuY3VyTW9uZXkgKz0gTnVtYmVyKHRoaXMucGVvcGxlQXJjaGVyeURhdGFbXCJraWxsX2Jvc3NfbW9uZXlcIl0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSAxOntcbiAgICAgICAgICAgICAgICB0aGlzLmN1ck1vbmV5ICs9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wia2lsbF9iaWdfbW9uZXlcIl0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSAyOntcbiAgICAgICAgICAgICAgICB0aGlzLmN1ck1vbmV5ICs9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wia2lsbF9taWRkbGVfbW9uZXlcIl0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSAzOntcbiAgICAgICAgICAgICAgICB0aGlzLmN1ck1vbmV5ICs9IE51bWJlcih0aGlzLnBlb3BsZUFyY2hlcnlEYXRhW1wia2lsbF9zbWFsbF9tb25leVwiXSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY29uc29sZS5sb2codGhpcy5jdXJNb25leSk7XG4gICAgfVxuXG4gICAgYXN5bmMgb3BlblN5bnRoUGFnZSh3ZWFwb25JZDpzdHJpbmcsb25lV2VhcG9uSWQ6c3RyaW5nLHR3b1dlYXBvbklkOnN0cmluZyl7XG4gICAgICAgIGxldCBwYWdlID0gYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5QRU9QTEVfQVJDSEVSWV9TWU5USF9QQUdFKTtcbiAgICAgICAgbGV0IHN5bnRoUGFnZTpwZW9wbGVBcmNoZXJ5U3ludGhQYWdlID0gKHBhZ2UgYXMgcGVvcGxlQXJjaGVyeVN5bnRoUGFnZSk7XG4gICAgICAgIHN5bnRoUGFnZS5iaW5kTGV2ZWwodGhpcyx3ZWFwb25JZCxvbmVXZWFwb25JZCx0d29XZWFwb25JZCk7XG4gICAgfVxuXG59XG4iXX0=