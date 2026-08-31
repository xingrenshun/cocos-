
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/System/LevelSystem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'cf007CDQr5GdICU84vetx1N', 'LevelSystem');
// scripts/Game/System/LevelSystem.ts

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
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var LevelBase_1 = require("../Base/LevelBase");
var SystemBase_1 = require("../Base/SystemBase");
var Const_1 = require("../Const");
var MainRoot_1 = require("../MainRoot");
var LevelSystem = /** @class */ (function (_super) {
    __extends(LevelSystem, _super);
    function LevelSystem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.systemName = "===主模式关卡系统";
        _this.level_Save_Content = "level_Save_Content"; // 所有模式的关卡信息存储键值
        _this.m_levelContent = null;
        /** 默认模式 */
        _this.m_normalLevelMap = {};
        /** 最新关卡模式 */
        _this.m_newwestLevelMap = {};
        /** 神奇汉子 */
        _this.m_shenqiLevelMap = {};
        /** 玩梗消除 */
        _this.m_wangengLevelMap = {};
        /** 连线达人 */
        _this.m_lianxianLevelMap = {};
        _this.needUnlock = false; // 是否需要播放关卡解锁动画
        _this.stroage = null;
        _this.currentContent = null;
        return _this;
    }
    Object.defineProperty(LevelSystem.prototype, "GameBundle", {
        get: function () {
            return cc.assetManager.getBundle("gameBundle");
        },
        enumerable: false,
        configurable: true
    });
    //TODO 新模式请看这里
    /**
     * 获取关卡信息
     * @param mode 关卡属于的模式
     * @param levelNum 关卡数，默认为模式当前关卡
     * @returns
     */
    LevelSystem.prototype.GetSignleLevelInfo = function (mode, levelNum) {
        if (!levelNum) {
            levelNum = this.GetCurrLevel(mode);
        }
        // else if (mode == 3) {
        //     levelNum = this.GetShenqiLevel(mode);
        // }
        // else if (mode == 4) {
        //     levelNum = this.GetWangengLevel(mode);
        // }
        // else if (mode == 5) {
        //     levelNum = this.GetLianxianLevel(mode);
        // }
        switch (mode) {
            case gameMode_json_1.GAME_MODE.NORMAL:
                return this.m_normalLevelMap[this.realNum(levelNum, mode)];
            case gameMode_json_1.GAME_MODE.CARD_COMPOSITION:
                return this.m_newwestLevelMap[this.realNum(levelNum, mode)];
            case gameMode_json_1.GAME_MODE.SHENQIHANZI:
                return this.m_shenqiLevelMap[this.realNum(levelNum, mode)];
            case gameMode_json_1.GAME_MODE.WANGENG:
                return this.m_wangengLevelMap[this.realNum(levelNum, mode)];
            case gameMode_json_1.GAME_MODE.LIANXIAN:
                return this.m_lianxianLevelMap[this.realNum(levelNum, mode)];
        }
        //TODO 新模式请看这里
    };
    LevelSystem.prototype.GetModeLevelInfo = function (mode) {
        switch (mode) {
            case gameMode_json_1.GAME_MODE.NORMAL:
                return this.m_normalLevelMap;
            case gameMode_json_1.GAME_MODE.CARD_COMPOSITION:
                return this.m_newwestLevelMap;
            case gameMode_json_1.GAME_MODE.SHENQIHANZI:
                return this.m_shenqiLevelMap;
            case gameMode_json_1.GAME_MODE.WANGENG:
                return this.m_wangengLevelMap;
            case gameMode_json_1.GAME_MODE.LIANXIAN:
                return this.m_lianxianLevelMap;
        }
        //TODO 新模式请看这里
    };
    LevelSystem.prototype.realNum = function (levelNum, mode) {
        var realLevelNum = levelNum % this.m_levelContent[mode].maxLevel;
        if (!realLevelNum) {
            realLevelNum = this.m_levelContent[mode].maxLevel;
        }
        if (realLevelNum > this.m_levelContent[mode].maxLevel) {
            realLevelNum = 1;
        }
        // console.warn(this.m_levelContent[mode].maxLevel, realLevelNum);
        return realLevelNum;
    };
    LevelSystem.prototype.GetFarLevel = function (mode) {
        return this.m_levelContent[mode].farLevel || 1;
    };
    LevelSystem.prototype.GetNewwestLevel = function (mode) {
        return this.m_levelContent[mode].newwestLevel || 1;
    };
    LevelSystem.prototype.GetShenqiLevel = function (mode) {
        return this.m_levelContent[mode].shenqiLevel || 1;
    };
    LevelSystem.prototype.GetWangengLevel = function (mode) {
        return this.m_levelContent[mode].wangengLevel || 1;
    };
    LevelSystem.prototype.GetLianxianLevel = function (mode) {
        return this.m_levelContent[mode].lianxianLevel || 1;
    };
    LevelSystem.prototype.GetCurrLevel = function (mode) {
        return this.m_levelContent[mode].currLevel || 1;
    };
    LevelSystem.prototype.GetMaxLevel = function (mode) {
        return this.m_levelContent[mode].maxLevel || 1;
    };
    LevelSystem.prototype.GetUnlockLevel = function (mode) {
        return this.m_levelContent[mode].unlockLevleList || [1];
    };
    LevelSystem.prototype.SystemInit = function () {
        var pram = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            pram[_i] = arguments[_i];
        }
        _super.prototype.SystemInit.call(this);
        this.stroage = gameEngine_1.default.getServices().localStorageSrv;
        this.m_levelContent = {
            0: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            1: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            3: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            4: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            5: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            6: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            7: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
            8: { currLevel: 1, farLevel: 1, unlockLevleList: [1] },
        };
        //TODO 新模式请看这里
        var init = function (config, map) {
            for (var index = 0; index < config.length; index++) {
                var element = config[index];
                map[element.id] = element.content;
            }
        };
        var initNewwest = function (config, map) {
            for (var index = 0; index < config.length; index++) {
                var element = config[index];
                map[element.id] = element.content;
            }
        };
        var initShenQi = function (config, map) {
            for (var index = 0; index < config.length; index++) {
                var element = config[index];
                map[element.id] = element.content;
            }
        };
        var initWanGeng = function (config, map) {
            for (var index = 0; index < config.length; index++) {
                var element = config[index];
                map[element.id] = element.content;
            }
        };
        var initLianXian = function (config, map) {
            for (var index = 0; index < config.length; index++) {
                var element = config[index];
                map[element.id] = element.content;
            }
        };
        // NOTE 添加模式需要修改的地方
        init(MainRoot_1.default.ConfigSerive.NormalLevelList, this.m_normalLevelMap);
        initNewwest(MainRoot_1.default.ConfigSerive.NewestLevelList, this.m_newwestLevelMap);
        initShenQi(MainRoot_1.default.ConfigSerive.ShenqiLevelList, this.m_shenqiLevelMap);
        initWanGeng(MainRoot_1.default.ConfigSerive.WanGengLevelList, this.m_wangengLevelMap);
        initLianXian(MainRoot_1.default.ConfigSerive.LianXianLevelList, this.m_lianxianLevelMap);
        //TODO 新模式请看这里
        var allContent = this.stroage.getStorage(this.level_Save_Content);
        if (allContent) {
            var object = JSON.parse(allContent);
            for (var key in object) {
                if (Object.prototype.hasOwnProperty.call(object, key)) {
                    var element = object[key];
                    this.m_levelContent[key] = element;
                }
            }
            // this.m_levelContent = JSON.parse(allContent);
        }
        /** 配置默认表 */
        var array = MainRoot_1.default.ConfigSerive.LevelSourceList;
        for (var index = 0; index < array.length; index++) {
            var element = array[index];
            var levelSource = MainRoot_1.default.ConfigSerive[element.responName];
            // this.m_levelContent[element.name] = <IGameModeContent>{};
            this.m_levelContent[element.mode].maxLevel = levelSource.length; // 获取配置服务中的特定配置表的长度
            this.m_levelContent[element.mode].farLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].farLevel);
            this.m_levelContent[element.mode].currLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].currLevel);
            this.m_levelContent[element.mode].unlockLevleList =
                this.m_levelContent[element.mode].unlockLevleList;
            if (this.m_levelContent[element.mode].unlockLevleList == null ||
                this.m_levelContent[element.mode].unlockLevleList == undefined) {
                //兼容线上
                this.m_levelContent[element.mode].unlockLevleList = [];
                for (var i = 1; i <= this.m_levelContent[element.mode].farLevel; i++) {
                    this.m_levelContent[element.mode].unlockLevleList.push(i);
                }
                this.OnLevelChange();
            }
        }
        /** 配置最新关卡表 */
        var arrayNewest = MainRoot_1.default.ConfigSerive.NewestMSLevelSourceList;
        for (var index = 0; index < arrayNewest.length; index++) {
            var element = arrayNewest[index];
            var levelSource = MainRoot_1.default.ConfigSerive[element.responName];
            // this.m_levelContent[element.name] = <IGameModeContent>{};
            this.m_levelContent[element.mode].maxLevel = levelSource.length; // 获取配置服务中的特定配置表的长度
            this.m_levelContent[element.mode].farLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].farLevel);
            this.m_levelContent[element.mode].currLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].currLevel);
            this.m_levelContent[element.mode].unlockLevleList =
                this.m_levelContent[element.mode].unlockLevleList;
            if (this.m_levelContent[element.mode].unlockLevleList == null ||
                this.m_levelContent[element.mode].unlockLevleList == undefined) {
                //兼容线上
                this.m_levelContent[element.mode].unlockLevleList = [];
                for (var i = 1; i <= this.m_levelContent[element.mode].farLevel; i++) {
                    this.m_levelContent[element.mode].unlockLevleList.push(i);
                }
                this.OnLevelChange();
            }
        }
        /** 配置神奇汉字表 */
        var arrayShenQi = MainRoot_1.default.ConfigSerive.ShenqiMSLevelSourceList;
        for (var index = 0; index < arrayShenQi.length; index++) {
            var element = arrayShenQi[index];
            var levelSource = MainRoot_1.default.ConfigSerive[element.responName];
            // this.m_levelContent[element.name] = <IGameModeContent>{};
            this.m_levelContent[element.mode].maxLevel = levelSource.length; // 获取配置服务中的特定配置表的长度
            this.m_levelContent[element.mode].farLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].farLevel);
            this.m_levelContent[element.mode].currLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].currLevel);
            this.m_levelContent[element.mode].unlockLevleList =
                this.m_levelContent[element.mode].unlockLevleList;
            if (this.m_levelContent[element.mode].unlockLevleList == null ||
                this.m_levelContent[element.mode].unlockLevleList == undefined) {
                //兼容线上
                this.m_levelContent[element.mode].unlockLevleList = [];
                for (var i = 1; i <= this.m_levelContent[element.mode].farLevel; i++) {
                    this.m_levelContent[element.mode].unlockLevleList.push(i);
                }
                this.OnLevelChange();
            }
        }
        /** 配置玩梗消除表 */
        var arrayWanGeng = MainRoot_1.default.ConfigSerive.WangengMSLevelSourceList;
        for (var index = 0; index < arrayWanGeng.length; index++) {
            var element = arrayWanGeng[index];
            var levelSource = MainRoot_1.default.ConfigSerive[element.responName];
            // this.m_levelContent[element.name] = <IGameModeContent>{};
            this.m_levelContent[element.mode].maxLevel = levelSource.length; // 获取配置服务中的特定配置表的长度
            this.m_levelContent[element.mode].farLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].farLevel);
            this.m_levelContent[element.mode].currLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].currLevel);
            this.m_levelContent[element.mode].unlockLevleList =
                this.m_levelContent[element.mode].unlockLevleList;
            if (this.m_levelContent[element.mode].unlockLevleList == null ||
                this.m_levelContent[element.mode].unlockLevleList == undefined) {
                //兼容线上
                this.m_levelContent[element.mode].unlockLevleList = [];
                for (var i = 1; i <= this.m_levelContent[element.mode].farLevel; i++) {
                    this.m_levelContent[element.mode].unlockLevleList.push(i);
                }
                this.OnLevelChange();
            }
        }
        var arrayLianXian = MainRoot_1.default.ConfigSerive.LianxianMSLevelSourceList;
        for (var index = 0; index < arrayLianXian.length; index++) {
            var element = arrayLianXian[index];
            var levelSource = MainRoot_1.default.ConfigSerive[element.responName];
            // this.m_levelContent[element.name] = <IGameModeContent>{};
            this.m_levelContent[element.mode].maxLevel = levelSource.length; // 获取配置服务中的特定配置表的长度
            this.m_levelContent[element.mode].farLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].farLevel);
            this.m_levelContent[element.mode].currLevel = Math.min(levelSource.length, this.m_levelContent[element.mode].currLevel);
            this.m_levelContent[element.mode].unlockLevleList =
                this.m_levelContent[element.mode].unlockLevleList;
            if (this.m_levelContent[element.mode].unlockLevleList == null ||
                this.m_levelContent[element.mode].unlockLevleList == undefined) {
                //兼容线上
                this.m_levelContent[element.mode].unlockLevleList = [];
                for (var i = 1; i <= this.m_levelContent[element.mode].farLevel; i++) {
                    this.m_levelContent[element.mode].unlockLevleList.push(i);
                }
                this.OnLevelChange();
            }
        }
        // this.Log(this.m_levelContent);
    };
    /**
     * 变换大关卡,大关卡变换时仅可调用此接口
     * @param levelNum 大关卡数
     * @param mode 游戏模式
     */
    LevelSystem.prototype.ChangeLevel = function (levelNum, mode) {
        this.m_levelContent[mode].currLevel = levelNum;
        this.m_levelContent[mode].farLevel = Math.max(levelNum, this.m_levelContent[mode].farLevel);
        this.m_levelContent[mode].farLevel = Math.min(this.m_levelContent[mode].maxLevel, this.m_levelContent[mode].farLevel);
        if (this.m_levelContent[mode].unlockLevleList.indexOf(levelNum) < 0) {
            this.m_levelContent[mode].unlockLevleList.push(levelNum);
        }
        this.m_levelContent[mode].unlockLevleList.sort(function (a, b) {
            return a - b;
        });
        this.OnLevelChange();
    };
    LevelSystem.prototype.getIsUnLockAll = function () {
        var have = false;
        for (var m = 0; m < gameMode_json_1.GAME_MODE.LIANXIAN; m++) {
            if (this.m_levelContent[m]) {
                for (var i = 0; i < this.m_levelContent[m].maxLevel + 1; i++) {
                    if (this.m_levelContent[m].unlockLevleList.indexOf(i) < 0) {
                        have = true;
                    }
                }
            }
        }
        return have;
    };
    LevelSystem.prototype.unAllLock = function (mode) {
        // for(let m=0;m<GAME_MODE.LIANXIAN;m++)
        // {
        //     if(this.m_levelContent[m])
        //     {
        //         for(let i=0;i<this.m_levelContent[m].maxLevel+1;i++)
        //         {
        //             if (this.m_levelContent[m].unlockLevleList.indexOf(i) < 0) {
        //                 this.m_levelContent[m].unlockLevleList.push(i);
        //             }
        //         }
        //         this.m_levelContent[m].unlockLevleList.sort((a: number, b: number) => {
        //             return a - b;
        //         });
        //     }
        // }
        // this.OnLevelChange();
        gameEngine_1.default.getServices().userSrv.setLevelAllUnlockTime();
        gameEngine_1.default.getServices().userSrv.setLevelAllUnlockFlag(true);
    };
    LevelSystem.prototype.OnLevelChange = function () {
        this.stroage.setStorage(this.level_Save_Content, JSON.stringify(this.m_levelContent));
        return true;
    };
    Object.defineProperty(LevelSystem.prototype, "CurrentContent", {
        get: function () {
            return this.currentContent;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * 增加关卡计数
     */
    LevelSystem.prototype.AddLevel = function (mode, num) {
        if (num === void 0) { num = 1; }
        console.warn("关卡加1", mode);
        this.ChangeLevel(this.m_levelContent[mode].currLevel + num, mode);
    };
    /**
     * 加载关卡
     * @param bundleName 关卡所在的分包名
     * @param levelNum 关卡数
     */
    LevelSystem.prototype.LoadLevel = function (bundleName, mode, levelNum, isShowLoading, infinityInfo) {
        if (isShowLoading === void 0) { isShowLoading = true; }
        if (infinityInfo === void 0) { infinityInfo = null; }
        return __awaiter(this, void 0, void 0, function () {
            var realNum, content, sceneMode, prams, object, level, levelType, name, sceneCom;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!levelNum) {
                            levelNum = this.GetCurrLevel(mode);
                        }
                        realNum = this.realNum(levelNum, mode);
                        this.ChangeLevel(realNum, mode);
                        content = this.GetSignleLevelInfo(mode, realNum);
                        this.currentContent = content;
                        sceneMode = mode;
                        //mode 加载的包名 如果填写 会直接强制去load mode Id 所指向的bundleName 方便各游戏穿插调佣
                        if (content.mode !== undefined && content.mode !== null) {
                            sceneMode = content.mode;
                            // console.log("?????", sceneMode);
                        }
                        if (infinityInfo) {
                            content = infinityInfo;
                        }
                        prams = {
                            bundleName: content.bundleName,
                            mode: mode,
                            name: content.name,
                            tips: content.tips,
                            title: content.title,
                            winText: content.winText,
                            loseText: content.loseText,
                            reward: content.reward,
                            level: content.level,
                            sourceLevel: content.sourceLevel,
                            gameAloneBundle: content.gameAloneBundle,
                            oldLevel: content.oldLevel,
                            hideTitle: content.hideTitle,
                            subPower: content.subPower,
                            infinityFlag: content.infinityFlag,
                            levelNum: content.levelNum,
                            levelType: content.levelType
                        };
                        object = MainRoot_1.default.LevelSystem.GetModeLevelInfo(mode);
                        level = this.GetCurrLevel(mode);
                        if (!prams.gameAloneBundle) return [3 /*break*/, 3];
                        return [4 /*yield*/, new Promise(function (resolve) {
                                cc.assetManager.loadBundle(prams.gameAloneBundle, function (error, bundle) {
                                    if (error) {
                                        console.error(error);
                                        resolve();
                                        return;
                                    }
                                    resolve();
                                });
                            })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, gameEngine_1.default.getManagers().soundMgr.loadSoundBundle("level" + object[level]['level'], prams.gameAloneBundle)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        levelType = content.levelType;
                        console.log(levelType, "关卡类型>>>>>>>>>>>");
                        return [4 /*yield*/, this.loadOneTypeBundle(levelType)];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, gameEngine_1.default.getManagers().gameMgr.selectMode(sceneMode, isShowLoading)];
                    case 5:
                        _a.sent();
                        name = content.name;
                        // this.Log("real", realNum, name);
                        gameEngine_1.services()
                            .miniGameSrv.getAppApiInstance()
                            .reportAnalytics("Level", {
                            loadLevel: Const_1.MODE_NAME_MAP[mode] + ":" + realNum,
                        });
                        sceneCom = gameEngine_1.default.Canvas().getComponent(LevelBase_1.default);
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                if (!name) {
                                    resolve();
                                    console.warn("非常规类型", sceneCom == null);
                                    // return;
                                }
                                else {
                                    var loadPrefabOver = function (err, prefab) {
                                        if (err) {
                                            console.error(err);
                                            reject();
                                            return;
                                        }
                                        var gamePlayerLayer = gameEngine_1.default.Canvas().getChildByName("GamePlayLayer");
                                        if (gamePlayerLayer) {
                                            var node = cc.instantiate(prefab);
                                            node.name = "LevelNode";
                                            var com = node.getComponent(LevelBase_1.default);
                                            // console.warn("?????", com == undefined);
                                            com && com.Init(prams);
                                            gamePlayerLayer.addChild(node);
                                            // node.y-=100;
                                            resolve();
                                        }
                                        else {
                                            console.error("没找到游戏对象");
                                        }
                                    };
                                    if (prams.gameAloneBundle) {
                                        MainRoot_1.default.GetBundle(prams.gameAloneBundle).load(name, loadPrefabOver);
                                    }
                                    else {
                                        MainRoot_1.default.GetBundle(bundleName).load("Level/" + name, loadPrefabOver);
                                    }
                                }
                            })];
                    case 6:
                        _a.sent();
                        gameEngine_1.managers().soundMgr.playSound('mainSound/inLevel');
                        sceneCom && sceneCom.Init(prams);
                        MainRoot_1.default.UIModel.hideLoading();
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    /**
     * 加载一种类型的游戏的bundle
     */
    LevelSystem.prototype.loadOneTypeBundle = function (type) {
        var _this = this;
        gameEngine_1.default.getModules().uiControlModule.showLoading(null, "正在加载关卡资源");
        return new Promise(function (resolve) {
            cc.assetManager.loadBundle(_this.getBundleNameByType(type), cc.AssetManager.Bundle, function (err, bundle) {
                resolve();
            });
        });
    };
    LevelSystem.prototype.getOneBundByInstant = function (bundleName) {
        return cc.assetManager.getBundle(bundleName);
    };
    LevelSystem.prototype.getBundleNameByType = function (type) {
        var bundleName = "";
        switch (type) {
            case 0: {
                bundleName = "peopleArchery";
                break;
            }
            case 1: {
                bundleName = "decompressionLibrary";
                break;
            }
            case 3: {
                bundleName = "LianXian";
                break;
            }
            case 4: {
                bundleName = "bunchbunchbunch";
                break;
            }
            case 5: {
                bundleName = "goldMiner";
                break;
            }
        }
        return bundleName;
    };
    LevelSystem.prototype.getOneTypeBundle = function (type) {
        return cc.assetManager.getBundle(this.getBundleNameByType(type));
    };
    return LevelSystem;
}(SystemBase_1.default));
exports.default = LevelSystem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcU3lzdGVtXFxMZXZlbFN5c3RlbS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQSx1REFBb0U7QUFDcEUsa0ZBQTZFO0FBRzdFLCtDQUFnRDtBQUNoRCxpREFBNEM7QUFDNUMsa0NBQXlDO0FBVXpDLHdDQUFtQztBQUVuQztJQUF5QywrQkFBVTtJQUFuRDtRQUFBLHFFQXNtQkM7UUFybUJHLGdCQUFVLEdBQVcsWUFBWSxDQUFDO1FBTWpCLHdCQUFrQixHQUFXLG9CQUFvQixDQUFDLENBQUMsZ0JBQWdCO1FBQzVFLG9CQUFjLEdBQWlCLElBQUksQ0FBQztRQUU1QyxXQUFXO1FBQ0gsc0JBQWdCLEdBQXlCLEVBQUUsQ0FBQztRQUNwRCxhQUFhO1FBQ0wsdUJBQWlCLEdBQXlCLEVBQUUsQ0FBQztRQUNyRCxXQUFXO1FBQ0gsc0JBQWdCLEdBQXlCLEVBQUUsQ0FBQztRQUNwRCxXQUFXO1FBQ0gsdUJBQWlCLEdBQXlCLEVBQUUsQ0FBQztRQUNyRCxXQUFXO1FBQ0gsd0JBQWtCLEdBQXlCLEVBQUUsQ0FBQztRQTBGL0MsZ0JBQVUsR0FBWSxLQUFLLENBQUMsQ0FBQyxlQUFlO1FBRTNDLGFBQU8sR0FBd0IsSUFBSSxDQUFDO1FBNFQ1QyxvQkFBYyxHQUFzQixJQUFJLENBQUM7O0lBMkw3QyxDQUFDO0lBbm1CRyxzQkFBVyxtQ0FBVTthQUFyQjtZQUNJLE9BQU8sRUFBRSxDQUFDLFlBQVksQ0FBQyxTQUFTLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDbkQsQ0FBQzs7O09BQUE7SUFnQkQsY0FBYztJQUNkOzs7OztPQUtHO0lBQ0ksd0NBQWtCLEdBQXpCLFVBQTBCLElBQWUsRUFBRSxRQUFpQjtRQUN4RCxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ1gsUUFBUSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDdEM7UUFDRCx3QkFBd0I7UUFDeEIsNENBQTRDO1FBQzVDLElBQUk7UUFDSix3QkFBd0I7UUFDeEIsNkNBQTZDO1FBQzdDLElBQUk7UUFDSix3QkFBd0I7UUFDeEIsOENBQThDO1FBQzlDLElBQUk7UUFDSixRQUFRLElBQUksRUFBRTtZQUNWLEtBQUsseUJBQVMsQ0FBQyxNQUFNO2dCQUNqQixPQUFPLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDO1lBQy9ELEtBQUsseUJBQVMsQ0FBQyxnQkFBZ0I7Z0JBQzNCLE9BQU8sSUFBSSxDQUFDLGlCQUFpQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7WUFDaEUsS0FBSyx5QkFBUyxDQUFDLFdBQVc7Z0JBQ3RCLE9BQU8sSUFBSSxDQUFDLGdCQUFnQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7WUFDL0QsS0FBSyx5QkFBUyxDQUFDLE9BQU87Z0JBQ2xCLE9BQU8sSUFBSSxDQUFDLGlCQUFpQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7WUFDaEUsS0FBSyx5QkFBUyxDQUFDLFFBQVE7Z0JBQ25CLE9BQU8sSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUM7U0FDcEU7UUFDRCxjQUFjO0lBQ2xCLENBQUM7SUFFTSxzQ0FBZ0IsR0FBdkIsVUFBd0IsSUFBZTtRQUNuQyxRQUFRLElBQUksRUFBRTtZQUNWLEtBQUsseUJBQVMsQ0FBQyxNQUFNO2dCQUNqQixPQUFPLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQztZQUNqQyxLQUFLLHlCQUFTLENBQUMsZ0JBQWdCO2dCQUMzQixPQUFPLElBQUksQ0FBQyxpQkFBaUIsQ0FBQztZQUNsQyxLQUFLLHlCQUFTLENBQUMsV0FBVztnQkFDdEIsT0FBTyxJQUFJLENBQUMsZ0JBQWdCLENBQUM7WUFDakMsS0FBSyx5QkFBUyxDQUFDLE9BQU87Z0JBQ2xCLE9BQU8sSUFBSSxDQUFDLGlCQUFpQixDQUFDO1lBQ2xDLEtBQUsseUJBQVMsQ0FBQyxRQUFRO2dCQUNuQixPQUFPLElBQUksQ0FBQyxrQkFBa0IsQ0FBQztTQUN0QztRQUNELGNBQWM7SUFDbEIsQ0FBQztJQUVELDZCQUFPLEdBQVAsVUFBUSxRQUFRLEVBQUUsSUFBZTtRQUM3QixJQUFJLFlBQVksR0FBRyxRQUFRLEdBQUcsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQUM7UUFDakUsSUFBSSxDQUFDLFlBQVksRUFBRTtZQUNmLFlBQVksR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsQ0FBQztTQUNyRDtRQUNELElBQUksWUFBWSxHQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLENBQUMsUUFBUSxFQUFFO1lBQ25ELFlBQVksR0FBRyxDQUFDLENBQUM7U0FDcEI7UUFDRCxrRUFBa0U7UUFDbEUsT0FBTyxZQUFZLENBQUM7SUFDeEIsQ0FBQztJQUVNLGlDQUFXLEdBQWxCLFVBQW1CLElBQWU7UUFDOUIsT0FBTyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsSUFBSSxDQUFDLENBQUM7SUFDbkQsQ0FBQztJQUNNLHFDQUFlLEdBQXRCLFVBQXVCLElBQWU7UUFDbEMsT0FBTyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFlBQVksSUFBSSxDQUFDLENBQUM7SUFDdkQsQ0FBQztJQUNNLG9DQUFjLEdBQXJCLFVBQXNCLElBQWU7UUFDakMsT0FBTyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFdBQVcsSUFBSSxDQUFDLENBQUM7SUFDdEQsQ0FBQztJQUNNLHFDQUFlLEdBQXRCLFVBQXVCLElBQWU7UUFDbEMsT0FBTyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFlBQVksSUFBSSxDQUFDLENBQUM7SUFDdkQsQ0FBQztJQUNNLHNDQUFnQixHQUF2QixVQUF3QixJQUFlO1FBQ25DLE9BQU8sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxhQUFhLElBQUksQ0FBQyxDQUFDO0lBQ3hELENBQUM7SUFDTSxrQ0FBWSxHQUFuQixVQUFvQixJQUFlO1FBQy9CLE9BQU8sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTLElBQUksQ0FBQyxDQUFDO0lBQ3BELENBQUM7SUFDTSxpQ0FBVyxHQUFsQixVQUFtQixJQUFlO1FBQzlCLE9BQU8sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLElBQUksQ0FBQyxDQUFDO0lBQ25ELENBQUM7SUFDTSxvQ0FBYyxHQUFyQixVQUFzQixJQUFlO1FBQ2pDLE9BQU8sSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUM1RCxDQUFDO0lBTUQsZ0NBQVUsR0FBVjtRQUFXLGNBQVk7YUFBWixVQUFZLEVBQVoscUJBQVksRUFBWixJQUFZO1lBQVoseUJBQVk7O1FBQ25CLGlCQUFNLFVBQVUsV0FBRSxDQUFDO1FBQ25CLElBQUksQ0FBQyxPQUFPLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxlQUFlLENBQUM7UUFDbEQsSUFBSSxDQUFDLGNBQWMsR0FBRztZQUNsQixDQUFDLEVBQW9CLEVBQUUsU0FBUyxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLGVBQWUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQ3hFLENBQUMsRUFBb0IsRUFBRSxTQUFTLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxDQUFDLEVBQUUsZUFBZSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDeEUsQ0FBQyxFQUFvQixFQUFFLFNBQVMsRUFBRSxDQUFDLEVBQUUsUUFBUSxFQUFFLENBQUMsRUFBRSxlQUFlLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUN4RSxDQUFDLEVBQW9CLEVBQUUsU0FBUyxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLGVBQWUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQ3hFLENBQUMsRUFBb0IsRUFBRSxTQUFTLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxDQUFDLEVBQUUsZUFBZSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7WUFDeEUsQ0FBQyxFQUFvQixFQUFFLFNBQVMsRUFBRSxDQUFDLEVBQUUsUUFBUSxFQUFFLENBQUMsRUFBRSxlQUFlLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUN4RSxDQUFDLEVBQW9CLEVBQUUsU0FBUyxFQUFFLENBQUMsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLGVBQWUsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQ3hFLENBQUMsRUFBb0IsRUFBRSxTQUFTLEVBQUUsQ0FBQyxFQUFFLFFBQVEsRUFBRSxDQUFDLEVBQUUsZUFBZSxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUU7U0FDM0UsQ0FBQztRQUNGLGNBQWM7UUFDZCxJQUFJLElBQUksR0FBRyxVQUFDLE1BQW9CLEVBQUUsR0FBYztZQUM1QyxLQUFLLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsTUFBTSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsRUFBRTtnQkFDaEQsSUFBTSxPQUFPLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUM5QixHQUFHLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxPQUFPLENBQUM7YUFDckM7UUFDTCxDQUFDLENBQUM7UUFDRixJQUFJLFdBQVcsR0FBRyxVQUFDLE1BQW9CLEVBQUUsR0FBYztZQUNuRCxLQUFLLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsTUFBTSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsRUFBRTtnQkFDaEQsSUFBTSxPQUFPLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUM5QixHQUFHLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxPQUFPLENBQUM7YUFDckM7UUFDTCxDQUFDLENBQUM7UUFDRixJQUFJLFVBQVUsR0FBRyxVQUFDLE1BQW9CLEVBQUUsR0FBYztZQUNsRCxLQUFLLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsTUFBTSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsRUFBRTtnQkFDaEQsSUFBTSxPQUFPLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUM5QixHQUFHLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxPQUFPLENBQUM7YUFDckM7UUFDTCxDQUFDLENBQUM7UUFDRixJQUFJLFdBQVcsR0FBRyxVQUFDLE1BQW9CLEVBQUUsR0FBYztZQUNuRCxLQUFLLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsTUFBTSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsRUFBRTtnQkFDaEQsSUFBTSxPQUFPLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUM5QixHQUFHLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxPQUFPLENBQUM7YUFDckM7UUFDTCxDQUFDLENBQUM7UUFDRixJQUFJLFlBQVksR0FBRyxVQUFDLE1BQW9CLEVBQUUsR0FBYztZQUNwRCxLQUFLLElBQUksS0FBSyxHQUFHLENBQUMsRUFBRSxLQUFLLEdBQUcsTUFBTSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsRUFBRTtnQkFDaEQsSUFBTSxPQUFPLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUM5QixHQUFHLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxPQUFPLENBQUM7YUFDckM7UUFDTCxDQUFDLENBQUM7UUFHRixtQkFBbUI7UUFDbkIsSUFBSSxDQUFDLGtCQUFRLENBQUMsWUFBWSxDQUFDLGVBQWUsRUFBRSxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztRQUNuRSxXQUFXLENBQUMsa0JBQVEsQ0FBQyxZQUFZLENBQUMsZUFBZSxFQUFFLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQzNFLFVBQVUsQ0FBQyxrQkFBUSxDQUFDLFlBQVksQ0FBQyxlQUFlLEVBQUUsSUFBSSxDQUFDLGdCQUFnQixDQUFDLENBQUM7UUFDekUsV0FBVyxDQUFDLGtCQUFRLENBQUMsWUFBWSxDQUFDLGdCQUFnQixFQUFFLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQzVFLFlBQVksQ0FBQyxrQkFBUSxDQUFDLFlBQVksQ0FBQyxpQkFBaUIsRUFBRSxJQUFJLENBQUMsa0JBQWtCLENBQUMsQ0FBQztRQUUvRSxjQUFjO1FBQ2QsSUFBSSxVQUFVLEdBQVcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLGtCQUFrQixDQUFDLENBQUM7UUFDMUUsSUFBSSxVQUFVLEVBQUU7WUFDWixJQUFJLE1BQU0sR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLFVBQVUsQ0FBQyxDQUFDO1lBQ3BDLEtBQUssSUFBTSxHQUFHLElBQUksTUFBTSxFQUFFO2dCQUN0QixJQUFJLE1BQU0sQ0FBQyxTQUFTLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsR0FBRyxDQUFDLEVBQUU7b0JBQ25ELElBQU0sT0FBTyxHQUFHLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQztvQkFDNUIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxHQUFHLENBQUMsR0FBRyxPQUFPLENBQUM7aUJBQ3RDO2FBQ0o7WUFDRCxnREFBZ0Q7U0FDbkQ7UUFFRCxZQUFZO1FBQ1osSUFBSSxLQUFLLEdBQUcsa0JBQVEsQ0FBQyxZQUFZLENBQUMsZUFBZSxDQUFDO1FBQ2xELEtBQUssSUFBSSxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxLQUFLLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxFQUFFO1lBQy9DLElBQU0sT0FBTyxHQUFHLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUU3QixJQUFJLFdBQVcsR0FBRyxrQkFBUSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLENBQUM7WUFDNUQsNERBQTREO1lBQzVELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUMsbUJBQW1CO1lBQ3BGLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUNqRCxXQUFXLENBQUMsTUFBTSxFQUNsQixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQzdDLENBQUM7WUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FDbEQsV0FBVyxDQUFDLE1BQU0sRUFDbEIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsU0FBUyxDQUM5QyxDQUFDO1lBQ0YsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZTtnQkFDN0MsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxDQUFDO1lBQ3RELElBQ0ksSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxJQUFJLElBQUk7Z0JBQ3pELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsSUFBSSxTQUFTLEVBQ2hFO2dCQUNFLE1BQU07Z0JBQ04sSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxHQUFHLEVBQUUsQ0FBQztnQkFDdkQsS0FDSSxJQUFJLENBQUMsR0FBVyxDQUFDLEVBQ2pCLENBQUMsSUFBSSxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLEVBQy9DLENBQUMsRUFBRSxFQUNMO29CQUNFLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7aUJBQzdEO2dCQUNELElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQzthQUN4QjtTQUNKO1FBRUQsY0FBYztRQUNkLElBQUksV0FBVyxHQUFHLGtCQUFRLENBQUMsWUFBWSxDQUFDLHVCQUF1QixDQUFDO1FBQ2hFLEtBQUssSUFBSSxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxXQUFXLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxFQUFFO1lBQ3JELElBQU0sT0FBTyxHQUFHLFdBQVcsQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUVuQyxJQUFJLFdBQVcsR0FBRyxrQkFBUSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLENBQUM7WUFDNUQsNERBQTREO1lBQzVELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUMsbUJBQW1CO1lBQ3BGLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUNqRCxXQUFXLENBQUMsTUFBTSxFQUNsQixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQzdDLENBQUM7WUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FDbEQsV0FBVyxDQUFDLE1BQU0sRUFDbEIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsU0FBUyxDQUM5QyxDQUFDO1lBQ0YsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZTtnQkFDN0MsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxDQUFDO1lBQ3RELElBQ0ksSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxJQUFJLElBQUk7Z0JBQ3pELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsSUFBSSxTQUFTLEVBQ2hFO2dCQUNFLE1BQU07Z0JBQ04sSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxHQUFHLEVBQUUsQ0FBQztnQkFDdkQsS0FDSSxJQUFJLENBQUMsR0FBVyxDQUFDLEVBQ2pCLENBQUMsSUFBSSxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLEVBQy9DLENBQUMsRUFBRSxFQUNMO29CQUNFLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7aUJBQzdEO2dCQUNELElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQzthQUN4QjtTQUNKO1FBRUQsY0FBYztRQUNkLElBQUksV0FBVyxHQUFHLGtCQUFRLENBQUMsWUFBWSxDQUFDLHVCQUF1QixDQUFDO1FBQ2hFLEtBQUssSUFBSSxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxXQUFXLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxFQUFFO1lBQ3JELElBQU0sT0FBTyxHQUFHLFdBQVcsQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUVuQyxJQUFJLFdBQVcsR0FBRyxrQkFBUSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLENBQUM7WUFDNUQsNERBQTREO1lBQzVELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUMsbUJBQW1CO1lBQ3BGLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUNqRCxXQUFXLENBQUMsTUFBTSxFQUNsQixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQzdDLENBQUM7WUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FDbEQsV0FBVyxDQUFDLE1BQU0sRUFDbEIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsU0FBUyxDQUM5QyxDQUFDO1lBQ0YsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZTtnQkFDN0MsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxDQUFDO1lBQ3RELElBQ0ksSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxJQUFJLElBQUk7Z0JBQ3pELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsSUFBSSxTQUFTLEVBQ2hFO2dCQUNFLE1BQU07Z0JBQ04sSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxHQUFHLEVBQUUsQ0FBQztnQkFDdkQsS0FDSSxJQUFJLENBQUMsR0FBVyxDQUFDLEVBQ2pCLENBQUMsSUFBSSxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLEVBQy9DLENBQUMsRUFBRSxFQUNMO29CQUNFLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7aUJBQzdEO2dCQUNELElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQzthQUN4QjtTQUNKO1FBRUQsY0FBYztRQUNkLElBQUksWUFBWSxHQUFHLGtCQUFRLENBQUMsWUFBWSxDQUFDLHdCQUF3QixDQUFDO1FBQ2xFLEtBQUssSUFBSSxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxZQUFZLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxFQUFFO1lBQ3RELElBQU0sT0FBTyxHQUFHLFlBQVksQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUVwQyxJQUFJLFdBQVcsR0FBRyxrQkFBUSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLENBQUM7WUFDNUQsNERBQTREO1lBQzVELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUMsbUJBQW1CO1lBQ3BGLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUNqRCxXQUFXLENBQUMsTUFBTSxFQUNsQixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQzdDLENBQUM7WUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FDbEQsV0FBVyxDQUFDLE1BQU0sRUFDbEIsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsU0FBUyxDQUM5QyxDQUFDO1lBQ0YsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZTtnQkFDN0MsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxDQUFDO1lBQ3RELElBQ0ksSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxJQUFJLElBQUk7Z0JBQ3pELElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsSUFBSSxTQUFTLEVBQ2hFO2dCQUNFLE1BQU07Z0JBQ04sSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxHQUFHLEVBQUUsQ0FBQztnQkFDdkQsS0FDSSxJQUFJLENBQUMsR0FBVyxDQUFDLEVBQ2pCLENBQUMsSUFBSSxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLEVBQy9DLENBQUMsRUFBRSxFQUNMO29CQUNFLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7aUJBQzdEO2dCQUNELElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQzthQUN4QjtTQUNKO1FBQ0QsSUFBSSxhQUFhLEdBQUcsa0JBQVEsQ0FBQyxZQUFZLENBQUMseUJBQXlCLENBQUM7UUFDcEUsS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLEVBQUUsS0FBSyxHQUFHLGFBQWEsQ0FBQyxNQUFNLEVBQUUsS0FBSyxFQUFFLEVBQUU7WUFDdkQsSUFBTSxPQUFPLEdBQUcsYUFBYSxDQUFDLEtBQUssQ0FBQyxDQUFDO1lBRXJDLElBQUksV0FBVyxHQUFHLGtCQUFRLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsQ0FBQztZQUM1RCw0REFBNEQ7WUFDNUQsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsUUFBUSxHQUFHLFdBQVcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxtQkFBbUI7WUFDcEYsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLENBQ2pELFdBQVcsQ0FBQyxNQUFNLEVBQ2xCLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsQ0FDN0MsQ0FBQztZQUNGLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUNsRCxXQUFXLENBQUMsTUFBTSxFQUNsQixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTLENBQzlDLENBQUM7WUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlO2dCQUM3QyxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlLENBQUM7WUFDdEQsSUFDSSxJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlLElBQUksSUFBSTtnQkFDekQsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxJQUFJLFNBQVMsRUFDaEU7Z0JBQ0UsTUFBTTtnQkFDTixJQUFJLENBQUMsY0FBYyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlLEdBQUcsRUFBRSxDQUFDO2dCQUN2RCxLQUNJLElBQUksQ0FBQyxHQUFXLENBQUMsRUFDakIsQ0FBQyxJQUFJLElBQUksQ0FBQyxjQUFjLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsRUFDL0MsQ0FBQyxFQUFFLEVBQ0w7b0JBQ0UsSUFBSSxDQUFDLGNBQWMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztpQkFDN0Q7Z0JBQ0QsSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO2FBQ3hCO1NBQ0o7UUFFRCxpQ0FBaUM7SUFDckMsQ0FBQztJQUVEOzs7O09BSUc7SUFDSCxpQ0FBVyxHQUFYLFVBQVksUUFBZ0IsRUFBRSxJQUFlO1FBQ3pDLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLENBQUMsU0FBUyxHQUFHLFFBQVEsQ0FBQztRQUMvQyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUN6QyxRQUFRLEVBQ1IsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQ3JDLENBQUM7UUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUN6QyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFFBQVEsRUFDbEMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQ3JDLENBQUM7UUFDRixJQUFJLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLENBQUMsZUFBZSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsR0FBRyxDQUFDLEVBQUU7WUFDakUsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1NBQzVEO1FBQ0QsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLFVBQUMsQ0FBUyxFQUFFLENBQVM7WUFDaEUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ2pCLENBQUMsQ0FBQyxDQUFDO1FBQ0gsSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO0lBQ3pCLENBQUM7SUFFRCxvQ0FBYyxHQUFkO1FBRUksSUFBSSxJQUFJLEdBQVMsS0FBSyxDQUFDO1FBQ3ZCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyx5QkFBUyxDQUFDLFFBQVEsRUFBRSxDQUFDLEVBQUcsRUFBRTtZQUMxQyxJQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEVBQUU7Z0JBQ3ZCLEtBQUksSUFBSSxDQUFDLEdBQUMsQ0FBQyxFQUFDLENBQUMsR0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsR0FBQyxDQUFDLEVBQUMsQ0FBQyxFQUFFLEVBQ25EO29CQUNJLElBQUksSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxlQUFlLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRTt3QkFDdkQsSUFBSSxHQUFDLElBQUksQ0FBQTtxQkFDWjtpQkFDSjthQUNKO1NBQ0o7UUFFRCxPQUFPLElBQUksQ0FBQTtJQUNmLENBQUM7SUFFRCwrQkFBUyxHQUFULFVBQVcsSUFBZTtRQUN0Qix3Q0FBd0M7UUFDeEMsSUFBSTtRQUNKLGlDQUFpQztRQUNqQyxRQUFRO1FBQ1IsK0RBQStEO1FBQy9ELFlBQVk7UUFFWiwyRUFBMkU7UUFDM0Usa0VBQWtFO1FBQ2xFLGdCQUFnQjtRQUNoQixZQUFZO1FBQ1osa0ZBQWtGO1FBQ2xGLDRCQUE0QjtRQUM1QixjQUFjO1FBQ2QsUUFBUTtRQUNSLElBQUk7UUFDSix3QkFBd0I7UUFDeEIsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMscUJBQXFCLEVBQUUsQ0FBQztRQUNuRCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxxQkFBcUIsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUUzRCxDQUFDO0lBRUQsbUNBQWEsR0FBYjtRQUNJLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUNuQixJQUFJLENBQUMsa0JBQWtCLEVBQ3ZCLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxDQUN0QyxDQUFDO1FBQ0YsT0FBTyxJQUFJLENBQUM7SUFDaEIsQ0FBQztJQUlELHNCQUFJLHVDQUFjO2FBQWxCO1lBQ0ksT0FBTyxJQUFJLENBQUMsY0FBYyxDQUFDO1FBQy9CLENBQUM7OztPQUFBO0lBRUQ7O09BRUc7SUFDSCw4QkFBUSxHQUFSLFVBQVMsSUFBZSxFQUFFLEdBQWU7UUFBZixvQkFBQSxFQUFBLE9BQWU7UUFDckMsT0FBTyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDM0IsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDLFNBQVMsR0FBRyxHQUFHLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDdEUsQ0FBQztJQUNEOzs7O09BSUc7SUFDRywrQkFBUyxHQUFmLFVBQWdCLFVBQWtCLEVBQUUsSUFBZSxFQUFFLFFBQWlCLEVBQUMsYUFBNEIsRUFBQyxZQUFzQztRQUFuRSw4QkFBQSxFQUFBLG9CQUE0QjtRQUFDLDZCQUFBLEVBQUEsbUJBQXNDOzs7Ozs7d0JBQ3RJLElBQUksQ0FBQyxRQUFRLEVBQUU7NEJBQ1gsUUFBUSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUM7eUJBQ3RDO3dCQVdHLE9BQU8sR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsQ0FBQzt3QkFDM0MsSUFBSSxDQUFDLFdBQVcsQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDLENBQUM7d0JBRTVCLE9BQU8sR0FBdUIsSUFBSSxDQUFDLGtCQUFrQixDQUFDLElBQUksRUFBRSxPQUFPLENBQUMsQ0FBQzt3QkFDekUsSUFBSSxDQUFDLGNBQWMsR0FBRyxPQUFPLENBQUM7d0JBQzFCLFNBQVMsR0FBRyxJQUFJLENBQUM7d0JBQ3JCLDZEQUE2RDt3QkFDN0QsSUFBSSxPQUFPLENBQUMsSUFBSSxLQUFLLFNBQVMsSUFBSSxPQUFPLENBQUMsSUFBSSxLQUFLLElBQUksRUFBRTs0QkFDckQsU0FBUyxHQUFHLE9BQU8sQ0FBQyxJQUFJLENBQUM7NEJBQ3pCLG1DQUFtQzt5QkFDdEM7d0JBRUQsSUFBRyxZQUFZLEVBQUM7NEJBQ1osT0FBTyxHQUFHLFlBQVksQ0FBQzt5QkFDMUI7d0JBRUssS0FBSyxHQUF1Qjs0QkFDOUIsVUFBVSxFQUFFLE9BQU8sQ0FBQyxVQUFVOzRCQUM5QixJQUFJLEVBQUUsSUFBSTs0QkFDVixJQUFJLEVBQUUsT0FBTyxDQUFDLElBQUk7NEJBQ2xCLElBQUksRUFBRSxPQUFPLENBQUMsSUFBSTs0QkFDbEIsS0FBSyxFQUFFLE9BQU8sQ0FBQyxLQUFLOzRCQUNwQixPQUFPLEVBQUUsT0FBTyxDQUFDLE9BQU87NEJBQ3hCLFFBQVEsRUFBRSxPQUFPLENBQUMsUUFBUTs0QkFDMUIsTUFBTSxFQUFFLE9BQU8sQ0FBQyxNQUFNOzRCQUN0QixLQUFLLEVBQUUsT0FBTyxDQUFDLEtBQUs7NEJBQ3BCLFdBQVcsRUFBRSxPQUFPLENBQUMsV0FBVzs0QkFDaEMsZUFBZSxFQUFFLE9BQU8sQ0FBQyxlQUFlOzRCQUN4QyxRQUFRLEVBQUUsT0FBTyxDQUFDLFFBQVE7NEJBQzFCLFNBQVMsRUFBRSxPQUFPLENBQUMsU0FBUzs0QkFDNUIsUUFBUSxFQUFFLE9BQU8sQ0FBQyxRQUFROzRCQUMxQixZQUFZLEVBQUMsT0FBTyxDQUFDLFlBQVk7NEJBQ2pDLFFBQVEsRUFBQyxPQUFPLENBQUMsUUFBUTs0QkFDekIsU0FBUyxFQUFDLE9BQU8sQ0FBQyxTQUFTO3lCQUM5QixDQUFDO3dCQUVFLE1BQU0sR0FBRyxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsQ0FBQzt3QkFDckQsS0FBSyxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUM7NkJBRWhDLEtBQUssQ0FBQyxlQUFlLEVBQXJCLHdCQUFxQjt3QkFDckIscUJBQU0sSUFBSSxPQUFPLENBQU8sVUFBQSxPQUFPO2dDQUMzQixFQUFFLENBQUMsWUFBWSxDQUFDLFVBQVUsQ0FBQyxLQUFLLENBQUMsZUFBZSxFQUFFLFVBQUMsS0FBSyxFQUFFLE1BQU07b0NBQzVELElBQUcsS0FBSyxFQUFDO3dDQUNMLE9BQU8sQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLENBQUM7d0NBQ3JCLE9BQU8sRUFBRSxDQUFDO3dDQUNWLE9BQU87cUNBQ1Y7b0NBQ0QsT0FBTyxFQUFFLENBQUM7Z0NBQ2QsQ0FBQyxDQUFDLENBQUM7NEJBQ1AsQ0FBQyxDQUFDLEVBQUE7O3dCQVRGLFNBU0UsQ0FBQzt3QkFDSCxxQkFBTSxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxlQUFlLENBQUMsVUFBUSxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUMsT0FBTyxDQUFHLEVBQUUsS0FBSyxDQUFDLGVBQWUsQ0FBQyxFQUFBOzt3QkFBMUcsU0FBMEcsQ0FBQzs7O3dCQUUzRyxTQUFTLEdBQVUsT0FBTyxDQUFDLFNBQVMsQ0FBQzt3QkFDekMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxTQUFTLEVBQUMsaUJBQWlCLENBQUMsQ0FBQTt3QkFDeEMscUJBQU0sSUFBSSxDQUFDLGlCQUFpQixDQUFDLFNBQVMsQ0FBQyxFQUFBOzt3QkFBdkMsU0FBdUMsQ0FBQzt3QkFDeEMscUJBQU0sb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLFNBQVMsRUFBQyxhQUFhLENBQUMsRUFBQTs7d0JBQXBFLFNBQW9FLENBQUM7d0JBQ2pFLElBQUksR0FBVyxPQUFPLENBQUMsSUFBSSxDQUFDO3dCQUNoQyxtQ0FBbUM7d0JBRW5DLHFCQUFRLEVBQUU7NkJBQ0wsV0FBVyxDQUFDLGlCQUFpQixFQUFFOzZCQUMvQixlQUFlLENBQUMsT0FBTyxFQUFFOzRCQUN0QixTQUFTLEVBQUsscUJBQWEsQ0FBQyxJQUFJLENBQUMsU0FBSSxPQUFTO3lCQUNqRCxDQUFDLENBQUM7d0JBRUgsUUFBUSxHQUFHLG9CQUFJLENBQUMsTUFBTSxFQUFFLENBQUMsWUFBWSxDQUFDLG1CQUFlLENBQUMsQ0FBQzt3QkFDM0QscUJBQU0sSUFBSSxPQUFPLENBQU8sVUFBQyxPQUFPLEVBQUUsTUFBTTtnQ0FDcEMsSUFBSSxDQUFDLElBQUksRUFBRTtvQ0FDUCxPQUFPLEVBQUUsQ0FBQztvQ0FDVixPQUFPLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxRQUFRLElBQUksSUFBSSxDQUFDLENBQUM7b0NBQ3hDLFVBQVU7aUNBQ2I7cUNBQU07b0NBQ0gsSUFBTSxjQUFjLEdBQUcsVUFBQyxHQUFHLEVBQUUsTUFBaUI7d0NBQzFDLElBQUksR0FBRyxFQUFFOzRDQUNMLE9BQU8sQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7NENBQ25CLE1BQU0sRUFBRSxDQUFDOzRDQUNULE9BQU87eUNBQ1Y7d0NBQ0QsSUFBSSxlQUFlLEdBQ2Ysb0JBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQyxjQUFjLENBQUMsZUFBZSxDQUFDLENBQUM7d0NBRWxELElBQUksZUFBZSxFQUFFOzRDQUNqQixJQUFJLElBQUksR0FBRyxFQUFFLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQyxDQUFDOzRDQUNsQyxJQUFJLENBQUMsSUFBSSxHQUFHLFdBQVcsQ0FBQzs0Q0FDeEIsSUFBSSxHQUFHLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxtQkFBZSxDQUFDLENBQUM7NENBQzdDLDJDQUEyQzs0Q0FDM0MsR0FBRyxJQUFJLEdBQUcsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUM7NENBQ3ZCLGVBQWUsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7NENBQy9CLGVBQWU7NENBQ2YsT0FBTyxFQUFFLENBQUM7eUNBQ2I7NkNBQU07NENBQ0gsT0FBTyxDQUFDLEtBQUssQ0FBQyxTQUFTLENBQUMsQ0FBQzt5Q0FDNUI7b0NBQ0wsQ0FBQyxDQUFBO29DQUNELElBQUksS0FBSyxDQUFDLGVBQWUsRUFBRTt3Q0FDdkIsa0JBQVEsQ0FBQyxTQUFTLENBQUMsS0FBSyxDQUFDLGVBQWUsQ0FBQyxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsY0FBYyxDQUFDLENBQUM7cUNBQ3hFO3lDQUFNO3dDQUNILGtCQUFRLENBQUMsU0FBUyxDQUFDLFVBQVUsQ0FBQyxDQUFDLElBQUksQ0FBQyxXQUFTLElBQU0sRUFBRSxjQUFjLENBQUMsQ0FBQztxQ0FDeEU7aUNBQ0o7NEJBQ0wsQ0FBQyxDQUFDLEVBQUE7O3dCQWxDRixTQWtDRSxDQUFDO3dCQUVILHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLG1CQUFtQixDQUFDLENBQUM7d0JBQ25ELFFBQVEsSUFBSSxRQUFRLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO3dCQUNqQyxrQkFBUSxDQUFDLE9BQU8sQ0FBQyxXQUFXLEVBQUUsQ0FBQzt3QkFDL0Isc0JBQU8sT0FBTyxDQUFDLE9BQU8sRUFBRSxFQUFDOzs7O0tBQzVCO0lBRUQ7O09BRUc7SUFDSCx1Q0FBaUIsR0FBakIsVUFBa0IsSUFBb0I7UUFBdEMsaUJBT0M7UUFORyxvQkFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDLGVBQWUsQ0FBQyxXQUFXLENBQUMsSUFBSSxFQUFDLFVBQVUsQ0FBQyxDQUFDO1FBQy9ELE9BQU8sSUFBSSxPQUFPLENBQU8sVUFBQSxPQUFPO1lBQzVCLEVBQUUsQ0FBQyxZQUFZLENBQUMsVUFBVSxDQUFDLEtBQUksQ0FBQyxtQkFBbUIsQ0FBQyxJQUFJLENBQUMsRUFBQyxFQUFFLENBQUMsWUFBWSxDQUFDLE1BQU0sRUFBQyxVQUFDLEdBQUcsRUFBQyxNQUE2QjtnQkFDL0csT0FBTyxFQUFFLENBQUM7WUFDZCxDQUFDLENBQUMsQ0FBQztRQUNQLENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUVELHlDQUFtQixHQUFuQixVQUFvQixVQUFpQjtRQUNqQyxPQUFPLEVBQUUsQ0FBQyxZQUFZLENBQUMsU0FBUyxDQUFDLFVBQVUsQ0FBQyxDQUFDO0lBQ2pELENBQUM7SUFFRCx5Q0FBbUIsR0FBbkIsVUFBb0IsSUFBb0I7UUFDcEMsSUFBSSxVQUFVLEdBQVUsRUFBRSxDQUFDO1FBQzNCLFFBQU8sSUFBSSxFQUFDO1lBQ1IsS0FBSyxDQUFDLENBQUMsQ0FBQTtnQkFDSCxVQUFVLEdBQUcsZUFBZSxDQUFDO2dCQUM3QixNQUFNO2FBQ1Q7WUFDRCxLQUFLLENBQUMsQ0FBQyxDQUFBO2dCQUNILFVBQVUsR0FBRyxzQkFBc0IsQ0FBQztnQkFDcEMsTUFBTTthQUNUO1lBQ0QsS0FBSyxDQUFDLENBQUMsQ0FBQTtnQkFDSCxVQUFVLEdBQUcsVUFBVSxDQUFDO2dCQUN4QixNQUFNO2FBQ1Q7WUFDRCxLQUFLLENBQUMsQ0FBQyxDQUFBO2dCQUNILFVBQVUsR0FBRyxpQkFBaUIsQ0FBQztnQkFDL0IsTUFBTTthQUNUO1lBQ0QsS0FBSyxDQUFDLENBQUMsQ0FBQTtnQkFDSCxVQUFVLEdBQUcsV0FBVyxDQUFDO2dCQUN6QixNQUFNO2FBQ1Q7U0FDSjtRQUNELE9BQU8sVUFBVSxDQUFDO0lBQ3RCLENBQUM7SUFFRCxzQ0FBZ0IsR0FBaEIsVUFBaUIsSUFBb0I7UUFDakMsT0FBTyxFQUFFLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsbUJBQW1CLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztJQUNyRSxDQUFDO0lBRUwsa0JBQUM7QUFBRCxDQXRtQkEsQUFzbUJDLENBdG1Cd0Msb0JBQVUsR0FzbUJsRCIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi8uLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMsIHNlcnZpY2VzIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IGxvY2FsU3RvcmFnZVNlcnZpY2UgZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvbG9jYWxTdG9yYWdlU2VydmljZVwiO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgTm9ybWFsTGV2ZWxCYXNlIGZyb20gXCIuLi9CYXNlL0xldmVsQmFzZVwiO1xuaW1wb3J0IFN5c3RlbUJhc2UgZnJvbSBcIi4uL0Jhc2UvU3lzdGVtQmFzZVwiO1xuaW1wb3J0IHsgTU9ERV9OQU1FX01BUCB9IGZyb20gXCIuLi9Db25zdFwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi9FbnVtXCI7XG5pbXBvcnQge1xuICAgIElHYW1lTW9kZU1hcCxcbiAgICBJR2FtZU1vZGVDb250ZW50LFxuICAgIElOb3JtYWxMZXZlbFN0cnVjdCxcbiAgICBJTGV2ZWxNYXAsXG4gICAgSUxldmVsSW5mbyxcbn0gZnJvbSBcIi4uL0ludGVyZmFjZVwiO1xuXG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uL01haW5Sb290XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsU3lzdGVtIGV4dGVuZHMgU3lzdGVtQmFzZSB7XG4gICAgc3lzdGVtTmFtZTogc3RyaW5nID0gXCI9PT3kuLvmqKHlvI/lhbPljaHns7vnu59cIjtcblxuICAgIHB1YmxpYyBnZXQgR2FtZUJ1bmRsZSgpIHtcbiAgICAgICAgcmV0dXJuIGNjLmFzc2V0TWFuYWdlci5nZXRCdW5kbGUoXCJnYW1lQnVuZGxlXCIpO1xuICAgIH1cblxuICAgIHByaXZhdGUgcmVhZG9ubHkgbGV2ZWxfU2F2ZV9Db250ZW50OiBzdHJpbmcgPSBcImxldmVsX1NhdmVfQ29udGVudFwiOyAvLyDmiYDmnInmqKHlvI/nmoTlhbPljaHkv6Hmga/lrZjlgqjplK7lgLxcbiAgICBwcml2YXRlIG1fbGV2ZWxDb250ZW50OiBJR2FtZU1vZGVNYXAgPSBudWxsO1xuXG4gICAgLyoqIOm7mOiupOaooeW8jyAqL1xuICAgIHByaXZhdGUgbV9ub3JtYWxMZXZlbE1hcDogSUxldmVsTWFwID0gPElMZXZlbE1hcD57fTtcbiAgICAvKiog5pyA5paw5YWz5Y2h5qih5byPICovXG4gICAgcHJpdmF0ZSBtX25ld3dlc3RMZXZlbE1hcDogSUxldmVsTWFwID0gPElMZXZlbE1hcD57fTtcbiAgICAvKiog56We5aWH5rGJ5a2QICovXG4gICAgcHJpdmF0ZSBtX3NoZW5xaUxldmVsTWFwOiBJTGV2ZWxNYXAgPSA8SUxldmVsTWFwPnt9O1xuICAgIC8qKiDnjqnmopfmtojpmaQgKi9cbiAgICBwcml2YXRlIG1fd2FuZ2VuZ0xldmVsTWFwOiBJTGV2ZWxNYXAgPSA8SUxldmVsTWFwPnt9O1xuICAgIC8qKiDov57nur/ovr7kurogKi9cbiAgICBwcml2YXRlIG1fbGlhbnhpYW5MZXZlbE1hcDogSUxldmVsTWFwID0gPElMZXZlbE1hcD57fTtcblxuICAgIC8vVE9ETyDmlrDmqKHlvI/or7fnnIvov5nph4xcbiAgICAvKipcbiAgICAgKiDojrflj5blhbPljaHkv6Hmga9cbiAgICAgKiBAcGFyYW0gbW9kZSDlhbPljaHlsZ7kuo7nmoTmqKHlvI9cbiAgICAgKiBAcGFyYW0gbGV2ZWxOdW0g5YWz5Y2h5pWw77yM6buY6K6k5Li65qih5byP5b2T5YmN5YWz5Y2hXG4gICAgICogQHJldHVybnNcbiAgICAgKi9cbiAgICBwdWJsaWMgR2V0U2lnbmxlTGV2ZWxJbmZvKG1vZGU6IEdBTUVfTU9ERSwgbGV2ZWxOdW0/OiBudW1iZXIpIHtcbiAgICAgICAgaWYgKCFsZXZlbE51bSkge1xuICAgICAgICAgICAgbGV2ZWxOdW0gPSB0aGlzLkdldEN1cnJMZXZlbChtb2RlKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBlbHNlIGlmIChtb2RlID09IDMpIHtcbiAgICAgICAgLy8gICAgIGxldmVsTnVtID0gdGhpcy5HZXRTaGVucWlMZXZlbChtb2RlKTtcbiAgICAgICAgLy8gfVxuICAgICAgICAvLyBlbHNlIGlmIChtb2RlID09IDQpIHtcbiAgICAgICAgLy8gICAgIGxldmVsTnVtID0gdGhpcy5HZXRXYW5nZW5nTGV2ZWwobW9kZSk7XG4gICAgICAgIC8vIH1cbiAgICAgICAgLy8gZWxzZSBpZiAobW9kZSA9PSA1KSB7XG4gICAgICAgIC8vICAgICBsZXZlbE51bSA9IHRoaXMuR2V0TGlhbnhpYW5MZXZlbChtb2RlKTtcbiAgICAgICAgLy8gfVxuICAgICAgICBzd2l0Y2ggKG1vZGUpIHtcbiAgICAgICAgICAgIGNhc2UgR0FNRV9NT0RFLk5PUk1BTDpcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5tX25vcm1hbExldmVsTWFwW3RoaXMucmVhbE51bShsZXZlbE51bSwgbW9kZSldO1xuICAgICAgICAgICAgY2FzZSBHQU1FX01PREUuQ0FSRF9DT01QT1NJVElPTjpcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5tX25ld3dlc3RMZXZlbE1hcFt0aGlzLnJlYWxOdW0obGV2ZWxOdW0sIG1vZGUpXTtcbiAgICAgICAgICAgIGNhc2UgR0FNRV9NT0RFLlNIRU5RSUhBTlpJOlxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLm1fc2hlbnFpTGV2ZWxNYXBbdGhpcy5yZWFsTnVtKGxldmVsTnVtLCBtb2RlKV07XG4gICAgICAgICAgICBjYXNlIEdBTUVfTU9ERS5XQU5HRU5HOlxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLm1fd2FuZ2VuZ0xldmVsTWFwW3RoaXMucmVhbE51bShsZXZlbE51bSwgbW9kZSldO1xuICAgICAgICAgICAgY2FzZSBHQU1FX01PREUuTElBTlhJQU46XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoaXMubV9saWFueGlhbkxldmVsTWFwW3RoaXMucmVhbE51bShsZXZlbE51bSwgbW9kZSldO1xuICAgICAgICB9XG4gICAgICAgIC8vVE9ETyDmlrDmqKHlvI/or7fnnIvov5nph4xcbiAgICB9XG5cbiAgICBwdWJsaWMgR2V0TW9kZUxldmVsSW5mbyhtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgc3dpdGNoIChtb2RlKSB7XG4gICAgICAgICAgICBjYXNlIEdBTUVfTU9ERS5OT1JNQUw6XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoaXMubV9ub3JtYWxMZXZlbE1hcDtcbiAgICAgICAgICAgIGNhc2UgR0FNRV9NT0RFLkNBUkRfQ09NUE9TSVRJT046XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoaXMubV9uZXd3ZXN0TGV2ZWxNYXA7XG4gICAgICAgICAgICBjYXNlIEdBTUVfTU9ERS5TSEVOUUlIQU5aSTpcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5tX3NoZW5xaUxldmVsTWFwO1xuICAgICAgICAgICAgY2FzZSBHQU1FX01PREUuV0FOR0VORzpcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5tX3dhbmdlbmdMZXZlbE1hcDtcbiAgICAgICAgICAgIGNhc2UgR0FNRV9NT0RFLkxJQU5YSUFOOlxuICAgICAgICAgICAgICAgIHJldHVybiB0aGlzLm1fbGlhbnhpYW5MZXZlbE1hcDtcbiAgICAgICAgfVxuICAgICAgICAvL1RPRE8g5paw5qih5byP6K+355yL6L+Z6YeMXG4gICAgfVxuXG4gICAgcmVhbE51bShsZXZlbE51bSwgbW9kZTogR0FNRV9NT0RFKSB7XG4gICAgICAgIGxldCByZWFsTGV2ZWxOdW0gPSBsZXZlbE51bSAlIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0ubWF4TGV2ZWw7XG4gICAgICAgIGlmICghcmVhbExldmVsTnVtKSB7XG4gICAgICAgICAgICByZWFsTGV2ZWxOdW0gPSB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLm1heExldmVsO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyZWFsTGV2ZWxOdW0gPiB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLm1heExldmVsKSB7XG4gICAgICAgICAgICByZWFsTGV2ZWxOdW0gPSAxO1xuICAgICAgICB9XG4gICAgICAgIC8vIGNvbnNvbGUud2Fybih0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLm1heExldmVsLCByZWFsTGV2ZWxOdW0pO1xuICAgICAgICByZXR1cm4gcmVhbExldmVsTnVtO1xuICAgIH1cblxuICAgIHB1YmxpYyBHZXRGYXJMZXZlbChtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0uZmFyTGV2ZWwgfHwgMTtcbiAgICB9XG4gICAgcHVibGljIEdldE5ld3dlc3RMZXZlbChtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0ubmV3d2VzdExldmVsIHx8IDE7XG4gICAgfVxuICAgIHB1YmxpYyBHZXRTaGVucWlMZXZlbChtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0uc2hlbnFpTGV2ZWwgfHwgMTtcbiAgICB9XG4gICAgcHVibGljIEdldFdhbmdlbmdMZXZlbChtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0ud2FuZ2VuZ0xldmVsIHx8IDE7XG4gICAgfVxuICAgIHB1YmxpYyBHZXRMaWFueGlhbkxldmVsKG1vZGU6IEdBTUVfTU9ERSkge1xuICAgICAgICByZXR1cm4gdGhpcy5tX2xldmVsQ29udGVudFttb2RlXS5saWFueGlhbkxldmVsIHx8IDE7XG4gICAgfVxuICAgIHB1YmxpYyBHZXRDdXJyTGV2ZWwobW9kZTogR0FNRV9NT0RFKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLmN1cnJMZXZlbCB8fCAxO1xuICAgIH1cbiAgICBwdWJsaWMgR2V0TWF4TGV2ZWwobW9kZTogR0FNRV9NT0RFKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLm1heExldmVsIHx8IDE7XG4gICAgfVxuICAgIHB1YmxpYyBHZXRVbmxvY2tMZXZlbChtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0udW5sb2NrTGV2bGVMaXN0IHx8IFsxXTtcbiAgICB9XG5cbiAgICBwdWJsaWMgbmVlZFVubG9jazogYm9vbGVhbiA9IGZhbHNlOyAvLyDmmK/lkKbpnIDopoHmkq3mlL7lhbPljaHop6PplIHliqjnlLtcblxuICAgIHByaXZhdGUgc3Ryb2FnZTogbG9jYWxTdG9yYWdlU2VydmljZSA9IG51bGw7XG5cbiAgICBTeXN0ZW1Jbml0KC4uLnByYW06IGFueSkge1xuICAgICAgICBzdXBlci5TeXN0ZW1Jbml0KCk7XG4gICAgICAgIHRoaXMuc3Ryb2FnZSA9IE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnY7XG4gICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnQgPSB7XG4gICAgICAgICAgICAwOiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICAxOiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICAzOiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICA0OiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICA1OiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICA2OiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICA3OiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgICAgICA4OiA8SUdhbWVNb2RlQ29udGVudD57IGN1cnJMZXZlbDogMSwgZmFyTGV2ZWw6IDEsIHVubG9ja0xldmxlTGlzdDogWzFdIH0sXG4gICAgICAgIH07XG4gICAgICAgIC8vVE9ETyDmlrDmqKHlvI/or7fnnIvov5nph4xcbiAgICAgICAgbGV0IGluaXQgPSAoY29uZmlnOiBJTGV2ZWxJbmZvW10sIG1hcDogSUxldmVsTWFwKSA9PiB7XG4gICAgICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgY29uZmlnLmxlbmd0aDsgaW5kZXgrKykge1xuICAgICAgICAgICAgICAgIGNvbnN0IGVsZW1lbnQgPSBjb25maWdbaW5kZXhdO1xuICAgICAgICAgICAgICAgIG1hcFtlbGVtZW50LmlkXSA9IGVsZW1lbnQuY29udGVudDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgbGV0IGluaXROZXd3ZXN0ID0gKGNvbmZpZzogSUxldmVsSW5mb1tdLCBtYXA6IElMZXZlbE1hcCkgPT4ge1xuICAgICAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGNvbmZpZy5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gY29uZmlnW2luZGV4XTtcbiAgICAgICAgICAgICAgICBtYXBbZWxlbWVudC5pZF0gPSBlbGVtZW50LmNvbnRlbnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICAgIGxldCBpbml0U2hlblFpID0gKGNvbmZpZzogSUxldmVsSW5mb1tdLCBtYXA6IElMZXZlbE1hcCkgPT4ge1xuICAgICAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGNvbmZpZy5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gY29uZmlnW2luZGV4XTtcbiAgICAgICAgICAgICAgICBtYXBbZWxlbWVudC5pZF0gPSBlbGVtZW50LmNvbnRlbnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICAgIGxldCBpbml0V2FuR2VuZyA9IChjb25maWc6IElMZXZlbEluZm9bXSwgbWFwOiBJTGV2ZWxNYXApID0+IHtcbiAgICAgICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBjb25maWcubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZWxlbWVudCA9IGNvbmZpZ1tpbmRleF07XG4gICAgICAgICAgICAgICAgbWFwW2VsZW1lbnQuaWRdID0gZWxlbWVudC5jb250ZW50O1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgICAgICBsZXQgaW5pdExpYW5YaWFuID0gKGNvbmZpZzogSUxldmVsSW5mb1tdLCBtYXA6IElMZXZlbE1hcCkgPT4ge1xuICAgICAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGNvbmZpZy5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gY29uZmlnW2luZGV4XTtcbiAgICAgICAgICAgICAgICBtYXBbZWxlbWVudC5pZF0gPSBlbGVtZW50LmNvbnRlbnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG5cblxuICAgICAgICAvLyBOT1RFIOa3u+WKoOaooeW8j+mcgOimgeS/ruaUueeahOWcsOaWuVxuICAgICAgICBpbml0KG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5Ob3JtYWxMZXZlbExpc3QsIHRoaXMubV9ub3JtYWxMZXZlbE1hcCk7XG4gICAgICAgIGluaXROZXd3ZXN0KG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5OZXdlc3RMZXZlbExpc3QsIHRoaXMubV9uZXd3ZXN0TGV2ZWxNYXApO1xuICAgICAgICBpbml0U2hlblFpKG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5TaGVucWlMZXZlbExpc3QsIHRoaXMubV9zaGVucWlMZXZlbE1hcCk7XG4gICAgICAgIGluaXRXYW5HZW5nKG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5XYW5HZW5nTGV2ZWxMaXN0LCB0aGlzLm1fd2FuZ2VuZ0xldmVsTWFwKTtcbiAgICAgICAgaW5pdExpYW5YaWFuKG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5MaWFuWGlhbkxldmVsTGlzdCwgdGhpcy5tX2xpYW54aWFuTGV2ZWxNYXApO1xuXG4gICAgICAgIC8vVE9ETyDmlrDmqKHlvI/or7fnnIvov5nph4xcbiAgICAgICAgbGV0IGFsbENvbnRlbnQ6IHN0cmluZyA9IHRoaXMuc3Ryb2FnZS5nZXRTdG9yYWdlKHRoaXMubGV2ZWxfU2F2ZV9Db250ZW50KTtcbiAgICAgICAgaWYgKGFsbENvbnRlbnQpIHtcbiAgICAgICAgICAgIGxldCBvYmplY3QgPSBKU09OLnBhcnNlKGFsbENvbnRlbnQpO1xuICAgICAgICAgICAgZm9yIChjb25zdCBrZXkgaW4gb2JqZWN0KSB7XG4gICAgICAgICAgICAgICAgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIGtleSkpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgZWxlbWVudCA9IG9iamVjdFtrZXldO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2tleV0gPSBlbGVtZW50O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIHRoaXMubV9sZXZlbENvbnRlbnQgPSBKU09OLnBhcnNlKGFsbENvbnRlbnQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLyoqIOmFjee9rum7mOiupOihqCAqL1xuICAgICAgICBsZXQgYXJyYXkgPSBtYWluUm9vdC5Db25maWdTZXJpdmUuTGV2ZWxTb3VyY2VMaXN0O1xuICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXkubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdO1xuXG4gICAgICAgICAgICBsZXQgbGV2ZWxTb3VyY2UgPSBtYWluUm9vdC5Db25maWdTZXJpdmVbZWxlbWVudC5yZXNwb25OYW1lXTtcbiAgICAgICAgICAgIC8vIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5uYW1lXSA9IDxJR2FtZU1vZGVDb250ZW50Pnt9O1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLm1heExldmVsID0gbGV2ZWxTb3VyY2UubGVuZ3RoOyAvLyDojrflj5bphY3nva7mnI3liqHkuK3nmoTnibnlrprphY3nva7ooajnmoTplb/luqZcbiAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5mYXJMZXZlbCA9IE1hdGgubWluKFxuICAgICAgICAgICAgICAgIGxldmVsU291cmNlLmxlbmd0aCxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uZmFyTGV2ZWxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uY3VyckxldmVsID0gTWF0aC5taW4oXG4gICAgICAgICAgICAgICAgbGV2ZWxTb3VyY2UubGVuZ3RoLFxuICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5jdXJyTGV2ZWxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID1cbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0O1xuICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS51bmxvY2tMZXZsZUxpc3QgPT0gbnVsbCB8fFxuICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS51bmxvY2tMZXZsZUxpc3QgPT0gdW5kZWZpbmVkXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAvL+WFvOWuuee6v+S4ilxuICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS51bmxvY2tMZXZsZUxpc3QgPSBbXTtcbiAgICAgICAgICAgICAgICBmb3IgKFxuICAgICAgICAgICAgICAgICAgICBsZXQgaTogbnVtYmVyID0gMTtcbiAgICAgICAgICAgICAgICAgICAgaSA8PSB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uZmFyTGV2ZWw7XG4gICAgICAgICAgICAgICAgICAgIGkrK1xuICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0LnB1c2goaSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuT25MZXZlbENoYW5nZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLyoqIOmFjee9ruacgOaWsOWFs+WNoeihqCAqL1xuICAgICAgICBsZXQgYXJyYXlOZXdlc3QgPSBtYWluUm9vdC5Db25maWdTZXJpdmUuTmV3ZXN0TVNMZXZlbFNvdXJjZUxpc3Q7XG4gICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheU5ld2VzdC5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheU5ld2VzdFtpbmRleF07XG5cbiAgICAgICAgICAgIGxldCBsZXZlbFNvdXJjZSA9IG1haW5Sb290LkNvbmZpZ1Nlcml2ZVtlbGVtZW50LnJlc3Bvbk5hbWVdO1xuICAgICAgICAgICAgLy8gdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm5hbWVdID0gPElHYW1lTW9kZUNvbnRlbnQ+e307XG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0ubWF4TGV2ZWwgPSBsZXZlbFNvdXJjZS5sZW5ndGg7IC8vIOiOt+WPlumFjee9ruacjeWKoeS4reeahOeJueWumumFjee9ruihqOeahOmVv+W6plxuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsID0gTWF0aC5taW4oXG4gICAgICAgICAgICAgICAgbGV2ZWxTb3VyY2UubGVuZ3RoLFxuICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5mYXJMZXZlbFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5jdXJyTGV2ZWwgPSBNYXRoLm1pbihcbiAgICAgICAgICAgICAgICBsZXZlbFNvdXJjZS5sZW5ndGgsXG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmN1cnJMZXZlbFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS51bmxvY2tMZXZsZUxpc3QgPVxuICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS51bmxvY2tMZXZsZUxpc3Q7XG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdCA9PSBudWxsIHx8XG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdCA9PSB1bmRlZmluZWRcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIC8v5YW85a6557q/5LiKXG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdCA9IFtdO1xuICAgICAgICAgICAgICAgIGZvciAoXG4gICAgICAgICAgICAgICAgICAgIGxldCBpOiBudW1iZXIgPSAxO1xuICAgICAgICAgICAgICAgICAgICBpIDw9IHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5mYXJMZXZlbDtcbiAgICAgICAgICAgICAgICAgICAgaSsrXG4gICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS51bmxvY2tMZXZsZUxpc3QucHVzaChpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5PbkxldmVsQ2hhbmdlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvKiog6YWN572u56We5aWH5rGJ5a2X6KGoICovXG4gICAgICAgIGxldCBhcnJheVNoZW5RaSA9IG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5TaGVucWlNU0xldmVsU291cmNlTGlzdDtcbiAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGFycmF5U2hlblFpLmxlbmd0aDsgaW5kZXgrKykge1xuICAgICAgICAgICAgY29uc3QgZWxlbWVudCA9IGFycmF5U2hlblFpW2luZGV4XTtcblxuICAgICAgICAgICAgbGV0IGxldmVsU291cmNlID0gbWFpblJvb3QuQ29uZmlnU2VyaXZlW2VsZW1lbnQucmVzcG9uTmFtZV07XG4gICAgICAgICAgICAvLyB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubmFtZV0gPSA8SUdhbWVNb2RlQ29udGVudD57fTtcbiAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5tYXhMZXZlbCA9IGxldmVsU291cmNlLmxlbmd0aDsgLy8g6I635Y+W6YWN572u5pyN5Yqh5Lit55qE54m55a6a6YWN572u6KGo55qE6ZW/5bqmXG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uZmFyTGV2ZWwgPSBNYXRoLm1pbihcbiAgICAgICAgICAgICAgICBsZXZlbFNvdXJjZS5sZW5ndGgsXG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmN1cnJMZXZlbCA9IE1hdGgubWluKFxuICAgICAgICAgICAgICAgIGxldmVsU291cmNlLmxlbmd0aCxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uY3VyckxldmVsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdCA9XG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdDtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID09IG51bGwgfHxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID09IHVuZGVmaW5lZFxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgLy/lhbzlrrnnur/kuIpcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID0gW107XG4gICAgICAgICAgICAgICAgZm9yIChcbiAgICAgICAgICAgICAgICAgICAgbGV0IGk6IG51bWJlciA9IDE7XG4gICAgICAgICAgICAgICAgICAgIGkgPD0gdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsO1xuICAgICAgICAgICAgICAgICAgICBpKytcbiAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdC5wdXNoKGkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLk9uTGV2ZWxDaGFuZ2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8qKiDphY3nva7njqnmopfmtojpmaTooaggKi9cbiAgICAgICAgbGV0IGFycmF5V2FuR2VuZyA9IG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5XYW5nZW5nTVNMZXZlbFNvdXJjZUxpc3Q7XG4gICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheVdhbkdlbmcubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlXYW5HZW5nW2luZGV4XTtcblxuICAgICAgICAgICAgbGV0IGxldmVsU291cmNlID0gbWFpblJvb3QuQ29uZmlnU2VyaXZlW2VsZW1lbnQucmVzcG9uTmFtZV07XG4gICAgICAgICAgICAvLyB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubmFtZV0gPSA8SUdhbWVNb2RlQ29udGVudD57fTtcbiAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5tYXhMZXZlbCA9IGxldmVsU291cmNlLmxlbmd0aDsgLy8g6I635Y+W6YWN572u5pyN5Yqh5Lit55qE54m55a6a6YWN572u6KGo55qE6ZW/5bqmXG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uZmFyTGV2ZWwgPSBNYXRoLm1pbihcbiAgICAgICAgICAgICAgICBsZXZlbFNvdXJjZS5sZW5ndGgsXG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmN1cnJMZXZlbCA9IE1hdGgubWluKFxuICAgICAgICAgICAgICAgIGxldmVsU291cmNlLmxlbmd0aCxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uY3VyckxldmVsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdCA9XG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdDtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID09IG51bGwgfHxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID09IHVuZGVmaW5lZFxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgLy/lhbzlrrnnur/kuIpcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID0gW107XG4gICAgICAgICAgICAgICAgZm9yIChcbiAgICAgICAgICAgICAgICAgICAgbGV0IGk6IG51bWJlciA9IDE7XG4gICAgICAgICAgICAgICAgICAgIGkgPD0gdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsO1xuICAgICAgICAgICAgICAgICAgICBpKytcbiAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdC5wdXNoKGkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLk9uTGV2ZWxDaGFuZ2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBsZXQgYXJyYXlMaWFuWGlhbiA9IG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5MaWFueGlhbk1TTGV2ZWxTb3VyY2VMaXN0O1xuICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMaWFuWGlhbi5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheUxpYW5YaWFuW2luZGV4XTtcblxuICAgICAgICAgICAgbGV0IGxldmVsU291cmNlID0gbWFpblJvb3QuQ29uZmlnU2VyaXZlW2VsZW1lbnQucmVzcG9uTmFtZV07XG4gICAgICAgICAgICAvLyB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubmFtZV0gPSA8SUdhbWVNb2RlQ29udGVudD57fTtcbiAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbZWxlbWVudC5tb2RlXS5tYXhMZXZlbCA9IGxldmVsU291cmNlLmxlbmd0aDsgLy8g6I635Y+W6YWN572u5pyN5Yqh5Lit55qE54m55a6a6YWN572u6KGo55qE6ZW/5bqmXG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uZmFyTGV2ZWwgPSBNYXRoLm1pbihcbiAgICAgICAgICAgICAgICBsZXZlbFNvdXJjZS5sZW5ndGgsXG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmN1cnJMZXZlbCA9IE1hdGgubWluKFxuICAgICAgICAgICAgICAgIGxldmVsU291cmNlLmxlbmd0aCxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0uY3VyckxldmVsXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdCA9XG4gICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdDtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID09IG51bGwgfHxcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID09IHVuZGVmaW5lZFxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgLy/lhbzlrrnnur/kuIpcbiAgICAgICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W2VsZW1lbnQubW9kZV0udW5sb2NrTGV2bGVMaXN0ID0gW107XG4gICAgICAgICAgICAgICAgZm9yIChcbiAgICAgICAgICAgICAgICAgICAgbGV0IGk6IG51bWJlciA9IDE7XG4gICAgICAgICAgICAgICAgICAgIGkgPD0gdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLmZhckxldmVsO1xuICAgICAgICAgICAgICAgICAgICBpKytcbiAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFtlbGVtZW50Lm1vZGVdLnVubG9ja0xldmxlTGlzdC5wdXNoKGkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLk9uTGV2ZWxDaGFuZ2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIHRoaXMuTG9nKHRoaXMubV9sZXZlbENvbnRlbnQpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWPmOaNouWkp+WFs+WNoSzlpKflhbPljaHlj5jmjaLml7bku4Xlj6/osIPnlKjmraTmjqXlj6NcbiAgICAgKiBAcGFyYW0gbGV2ZWxOdW0g5aSn5YWz5Y2h5pWwXG4gICAgICogQHBhcmFtIG1vZGUg5ri45oiP5qih5byPXG4gICAgICovXG4gICAgQ2hhbmdlTGV2ZWwobGV2ZWxOdW06IG51bWJlciwgbW9kZTogR0FNRV9NT0RFKSB7XG4gICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0uY3VyckxldmVsID0gbGV2ZWxOdW07XG4gICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbbW9kZV0uZmFyTGV2ZWwgPSBNYXRoLm1heChcbiAgICAgICAgICAgIGxldmVsTnVtLFxuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFttb2RlXS5mYXJMZXZlbFxuICAgICAgICApO1xuICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLmZhckxldmVsID0gTWF0aC5taW4oXG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLm1heExldmVsLFxuICAgICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFttb2RlXS5mYXJMZXZlbFxuICAgICAgICApO1xuICAgICAgICBpZiAodGhpcy5tX2xldmVsQ29udGVudFttb2RlXS51bmxvY2tMZXZsZUxpc3QuaW5kZXhPZihsZXZlbE51bSkgPCAwKSB7XG4gICAgICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLnVubG9ja0xldmxlTGlzdC5wdXNoKGxldmVsTnVtKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLnVubG9ja0xldmxlTGlzdC5zb3J0KChhOiBudW1iZXIsIGI6IG51bWJlcikgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIGEgLSBiO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5PbkxldmVsQ2hhbmdlKCk7XG4gICAgfVxuXG4gICAgZ2V0SXNVbkxvY2tBbGwoKVxuICAgIHtcbiAgICAgICAgbGV0IGhhdmU6Ym9vbGVhbj1mYWxzZTtcbiAgICAgICAgZm9yIChsZXQgbSA9IDA7IG0gPCBHQU1FX01PREUuTElBTlhJQU47IG0gKyspIHtcbiAgICAgICAgICAgIGlmKHRoaXMubV9sZXZlbENvbnRlbnRbbV0pIHtcbiAgICAgICAgICAgICAgICBmb3IobGV0IGk9MDtpPHRoaXMubV9sZXZlbENvbnRlbnRbbV0ubWF4TGV2ZWwrMTtpKyspXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5tX2xldmVsQ29udGVudFttXS51bmxvY2tMZXZsZUxpc3QuaW5kZXhPZihpKSA8IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGhhdmU9dHJ1ZVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGhhdmVcbiAgICB9XG4gICAgXG4gICAgdW5BbGxMb2NrKCBtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgLy8gZm9yKGxldCBtPTA7bTxHQU1FX01PREUuTElBTlhJQU47bSsrKVxuICAgICAgICAvLyB7XG4gICAgICAgIC8vICAgICBpZih0aGlzLm1fbGV2ZWxDb250ZW50W21dKVxuICAgICAgICAvLyAgICAge1xuICAgICAgICAvLyAgICAgICAgIGZvcihsZXQgaT0wO2k8dGhpcy5tX2xldmVsQ29udGVudFttXS5tYXhMZXZlbCsxO2krKylcbiAgICAgICAgLy8gICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAvLyAgICAgICAgICAgICBpZiAodGhpcy5tX2xldmVsQ29udGVudFttXS51bmxvY2tMZXZsZUxpc3QuaW5kZXhPZihpKSA8IDApIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgICAgIHRoaXMubV9sZXZlbENvbnRlbnRbbV0udW5sb2NrTGV2bGVMaXN0LnB1c2goaSk7XG4gICAgICAgIC8vICAgICAgICAgICAgIH1cbiAgICAgICAgLy8gICAgICAgICB9XG4gICAgICAgIC8vICAgICAgICAgdGhpcy5tX2xldmVsQ29udGVudFttXS51bmxvY2tMZXZsZUxpc3Quc29ydCgoYTogbnVtYmVyLCBiOiBudW1iZXIpID0+IHtcbiAgICAgICAgLy8gICAgICAgICAgICAgcmV0dXJuIGEgLSBiO1xuICAgICAgICAvLyAgICAgICAgIH0pO1xuICAgICAgICAvLyAgICAgfVxuICAgICAgICAvLyB9XG4gICAgICAgIC8vIHRoaXMuT25MZXZlbENoYW5nZSgpO1xuICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRMZXZlbEFsbFVubG9ja1RpbWUoKTtcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0TGV2ZWxBbGxVbmxvY2tGbGFnKHRydWUpO1xuXG4gICAgfVxuXG4gICAgT25MZXZlbENoYW5nZSgpOiBib29sZWFuIHtcbiAgICAgICAgdGhpcy5zdHJvYWdlLnNldFN0b3JhZ2UoXG4gICAgICAgICAgICB0aGlzLmxldmVsX1NhdmVfQ29udGVudCxcbiAgICAgICAgICAgIEpTT04uc3RyaW5naWZ5KHRoaXMubV9sZXZlbENvbnRlbnQpXG4gICAgICAgICk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGN1cnJlbnRDb250ZW50OklOb3JtYWxMZXZlbFN0cnVjdCA9IG51bGw7XG5cbiAgICBnZXQgQ3VycmVudENvbnRlbnQoKXtcbiAgICAgICAgcmV0dXJuIHRoaXMuY3VycmVudENvbnRlbnQ7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5aKe5Yqg5YWz5Y2h6K6h5pWwXG4gICAgICovXG4gICAgQWRkTGV2ZWwobW9kZTogR0FNRV9NT0RFLCBudW06IG51bWJlciA9IDEpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwi5YWz5Y2h5YqgMVwiLCBtb2RlKTtcbiAgICAgICAgdGhpcy5DaGFuZ2VMZXZlbCh0aGlzLm1fbGV2ZWxDb250ZW50W21vZGVdLmN1cnJMZXZlbCArIG51bSwgbW9kZSk7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIOWKoOi9veWFs+WNoVxuICAgICAqIEBwYXJhbSBidW5kbGVOYW1lIOWFs+WNoeaJgOWcqOeahOWIhuWMheWQjVxuICAgICAqIEBwYXJhbSBsZXZlbE51bSDlhbPljaHmlbBcbiAgICAgKi9cbiAgICBhc3luYyBMb2FkTGV2ZWwoYnVuZGxlTmFtZTogc3RyaW5nLCBtb2RlOiBHQU1FX01PREUsIGxldmVsTnVtPzogbnVtYmVyLGlzU2hvd0xvYWRpbmc6Ym9vbGVhbiA9IHRydWUsaW5maW5pdHlJbmZvOklOb3JtYWxMZXZlbFN0cnVjdCA9IG51bGwpIHtcbiAgICAgICAgaWYgKCFsZXZlbE51bSkge1xuICAgICAgICAgICAgbGV2ZWxOdW0gPSB0aGlzLkdldEN1cnJMZXZlbChtb2RlKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBtYWluUm9vdC5VSVN5c3RlbS5DbG9zZUFsbFBhZ2UoKTtcbiAgICAgICAgLy8gbWFpblJvb3QuR290VGlwcyA9IGZhbHNlO1xuICAgICAgICAvLyBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRQb3dlcigpLWdhbWVDb25maWcuTU9ERV9QT1dFUlttb2RlXTwwKXtcbiAgICAgICAgLy8gICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAvLyAgICAgcmV0dXJuO1xuICAgICAgICAvLyB9XG4gICAgICAgIC8vIHNlcnZpY2VzKClcbiAgICAgICAgLy8gICAgIC5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpXG4gICAgICAgIC8vICAgICAuZ2FtZVJlY29yZFN0YXJ0KHsgZHVyYXRpb246IDE4MCB9KTtcbiAgICAgICAgLy8gY29uc29sZS53YXJuKFwi6L6T5YWlXCIsIGxldmVsTnVtLCBcIuWMheWQjVwiLCBidW5kbGVOYW1lKTtcbiAgICAgICAgbGV0IHJlYWxOdW0gPSB0aGlzLnJlYWxOdW0obGV2ZWxOdW0sIG1vZGUpO1xuICAgICAgICB0aGlzLkNoYW5nZUxldmVsKHJlYWxOdW0sIG1vZGUpO1xuICAgICAgICAvLyBjb25zb2xlLndhcm4oXCLliqDovb1cIiwgcmVhbE51bSk7XG4gICAgICAgIGxldCBjb250ZW50OiBJTm9ybWFsTGV2ZWxTdHJ1Y3QgPSB0aGlzLkdldFNpZ25sZUxldmVsSW5mbyhtb2RlLCByZWFsTnVtKTtcbiAgICAgICAgdGhpcy5jdXJyZW50Q29udGVudCA9IGNvbnRlbnQ7XG4gICAgICAgIGxldCBzY2VuZU1vZGUgPSBtb2RlO1xuICAgICAgICAvL21vZGUg5Yqg6L2955qE5YyF5ZCNIOWmguaenOWhq+WGmSDkvJrnm7TmjqXlvLrliLbljrtsb2FkIG1vZGUgSWQg5omA5oyH5ZCR55qEYnVuZGxlTmFtZSDmlrnkvr/lkITmuLjmiI/nqb/mj5LosIPkvaNcbiAgICAgICAgaWYgKGNvbnRlbnQubW9kZSAhPT0gdW5kZWZpbmVkICYmIGNvbnRlbnQubW9kZSAhPT0gbnVsbCkge1xuICAgICAgICAgICAgc2NlbmVNb2RlID0gY29udGVudC5tb2RlO1xuICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCI/Pz8/P1wiLCBzY2VuZU1vZGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYoaW5maW5pdHlJbmZvKXtcbiAgICAgICAgICAgIGNvbnRlbnQgPSBpbmZpbml0eUluZm87XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBwcmFtczogSU5vcm1hbExldmVsU3RydWN0ID0ge1xuICAgICAgICAgICAgYnVuZGxlTmFtZTogY29udGVudC5idW5kbGVOYW1lLFxuICAgICAgICAgICAgbW9kZTogbW9kZSxcbiAgICAgICAgICAgIG5hbWU6IGNvbnRlbnQubmFtZSxcbiAgICAgICAgICAgIHRpcHM6IGNvbnRlbnQudGlwcyxcbiAgICAgICAgICAgIHRpdGxlOiBjb250ZW50LnRpdGxlLFxuICAgICAgICAgICAgd2luVGV4dDogY29udGVudC53aW5UZXh0LFxuICAgICAgICAgICAgbG9zZVRleHQ6IGNvbnRlbnQubG9zZVRleHQsXG4gICAgICAgICAgICByZXdhcmQ6IGNvbnRlbnQucmV3YXJkLFxuICAgICAgICAgICAgbGV2ZWw6IGNvbnRlbnQubGV2ZWwsXG4gICAgICAgICAgICBzb3VyY2VMZXZlbDogY29udGVudC5zb3VyY2VMZXZlbCxcbiAgICAgICAgICAgIGdhbWVBbG9uZUJ1bmRsZTogY29udGVudC5nYW1lQWxvbmVCdW5kbGUsXG4gICAgICAgICAgICBvbGRMZXZlbDogY29udGVudC5vbGRMZXZlbCxcbiAgICAgICAgICAgIGhpZGVUaXRsZTogY29udGVudC5oaWRlVGl0bGUsXG4gICAgICAgICAgICBzdWJQb3dlcjogY29udGVudC5zdWJQb3dlcixcbiAgICAgICAgICAgIGluZmluaXR5RmxhZzpjb250ZW50LmluZmluaXR5RmxhZyxcbiAgICAgICAgICAgIGxldmVsTnVtOmNvbnRlbnQubGV2ZWxOdW0sXG4gICAgICAgICAgICBsZXZlbFR5cGU6Y29udGVudC5sZXZlbFR5cGVcbiAgICAgICAgfTtcbiAgICAgICAgLy8gY29uc29sZS53YXJuKG1vZGUsIHNjZW5lTW9kZSwgcHJhbXMpO1xuICAgICAgICBsZXQgb2JqZWN0ID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0TW9kZUxldmVsSW5mbyhtb2RlKTtcbiAgICAgICAgbGV0IGxldmVsID0gdGhpcy5HZXRDdXJyTGV2ZWwobW9kZSk7XG4gICAgICAgIC8vY29uc29sZS5kZWJ1ZyhvYmplY3QsIFwicHJhbXMuZ2FtZUFsb25lQnVuZGxlXCIsIHByYW1zLmdhbWVBbG9uZUJ1bmRsZSk7XG4gICAgICAgIGlmIChwcmFtcy5nYW1lQWxvbmVCdW5kbGUpIHtcbiAgICAgICAgICAgIGF3YWl0IG5ldyBQcm9taXNlPHZvaWQ+KHJlc29sdmU9PntcbiAgICAgICAgICAgICAgICBjYy5hc3NldE1hbmFnZXIubG9hZEJ1bmRsZShwcmFtcy5nYW1lQWxvbmVCdW5kbGUsIChlcnJvciwgYnVuZGxlKT0+e1xuICAgICAgICAgICAgICAgICAgICBpZihlcnJvcil7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKGVycm9yKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGF3YWl0IE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5sb2FkU291bmRCdW5kbGUoYGxldmVsJHtvYmplY3RbbGV2ZWxdWydsZXZlbCddfWAsIHByYW1zLmdhbWVBbG9uZUJ1bmRsZSk7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGxldmVsVHlwZTpudW1iZXIgPSBjb250ZW50LmxldmVsVHlwZTtcbiAgICAgICAgY29uc29sZS5sb2cobGV2ZWxUeXBlLFwi5YWz5Y2h57G75Z6LPj4+Pj4+Pj4+Pj5cIilcbiAgICAgICAgYXdhaXQgdGhpcy5sb2FkT25lVHlwZUJ1bmRsZShsZXZlbFR5cGUpO1xuICAgICAgICBhd2FpdCBPMUhELmdldE1hbmFnZXJzKCkuZ2FtZU1nci5zZWxlY3RNb2RlKHNjZW5lTW9kZSxpc1Nob3dMb2FkaW5nKTtcbiAgICAgICAgbGV0IG5hbWU6IHN0cmluZyA9IGNvbnRlbnQubmFtZTtcbiAgICAgICAgLy8gdGhpcy5Mb2coXCJyZWFsXCIsIHJlYWxOdW0sIG5hbWUpO1xuXG4gICAgICAgIHNlcnZpY2VzKClcbiAgICAgICAgICAgIC5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpXG4gICAgICAgICAgICAucmVwb3J0QW5hbHl0aWNzKFwiTGV2ZWxcIiwge1xuICAgICAgICAgICAgICAgIGxvYWRMZXZlbDogYCR7TU9ERV9OQU1FX01BUFttb2RlXX06JHtyZWFsTnVtfWAsXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICBsZXQgc2NlbmVDb20gPSBPMUhELkNhbnZhcygpLmdldENvbXBvbmVudChOb3JtYWxMZXZlbEJhc2UpO1xuICAgICAgICBhd2FpdCBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBpZiAoIW5hbWUpIHtcbiAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgY29uc29sZS53YXJuKFwi6Z2e5bi46KeE57G75Z6LXCIsIHNjZW5lQ29tID09IG51bGwpO1xuICAgICAgICAgICAgICAgIC8vIHJldHVybjtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY29uc3QgbG9hZFByZWZhYk92ZXIgPSAoZXJyLCBwcmVmYWI6IGNjLlByZWZhYikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKGVycik7XG4gICAgICAgICAgICAgICAgICAgICAgICByZWplY3QoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBsZXQgZ2FtZVBsYXllckxheWVyOiBjYy5Ob2RlID1cbiAgICAgICAgICAgICAgICAgICAgICAgIE8xSEQuQ2FudmFzKCkuZ2V0Q2hpbGRCeU5hbWUoXCJHYW1lUGxheUxheWVyXCIpO1xuXG4gICAgICAgICAgICAgICAgICAgIGlmIChnYW1lUGxheWVyTGF5ZXIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUocHJlZmFiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUubmFtZSA9IFwiTGV2ZWxOb2RlXCI7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgY29tID0gbm9kZS5nZXRDb21wb25lbnQoTm9ybWFsTGV2ZWxCYXNlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUud2FybihcIj8/Pz8/XCIsIGNvbSA9PSB1bmRlZmluZWQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29tICYmIGNvbS5Jbml0KHByYW1zKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGdhbWVQbGF5ZXJMYXllci5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIG5vZGUueS09MTAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihcIuayoeaJvuWIsOa4uOaIj+WvueixoVwiKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAocHJhbXMuZ2FtZUFsb25lQnVuZGxlKSB7XG4gICAgICAgICAgICAgICAgICAgIG1haW5Sb290LkdldEJ1bmRsZShwcmFtcy5nYW1lQWxvbmVCdW5kbGUpLmxvYWQobmFtZSwgbG9hZFByZWZhYk92ZXIpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIG1haW5Sb290LkdldEJ1bmRsZShidW5kbGVOYW1lKS5sb2FkKGBMZXZlbC8ke25hbWV9YCwgbG9hZFByZWZhYk92ZXIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9pbkxldmVsJyk7XG4gICAgICAgIHNjZW5lQ29tICYmIHNjZW5lQ29tLkluaXQocHJhbXMpO1xuICAgICAgICBtYWluUm9vdC5VSU1vZGVsLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDliqDovb3kuIDnp43nsbvlnovnmoTmuLjmiI/nmoRidW5kbGVcbiAgICAgKi9cbiAgICBsb2FkT25lVHlwZUJ1bmRsZSh0eXBlOnN0cmluZyB8IG51bWJlcil7XG4gICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TG9hZGluZyhudWxsLFwi5q2j5Zyo5Yqg6L295YWz5Y2h6LWE5rqQXCIpO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZT0+e1xuICAgICAgICAgICAgY2MuYXNzZXRNYW5hZ2VyLmxvYWRCdW5kbGUodGhpcy5nZXRCdW5kbGVOYW1lQnlUeXBlKHR5cGUpLGNjLkFzc2V0TWFuYWdlci5CdW5kbGUsKGVycixidW5kbGU6Y2MuQXNzZXRNYW5hZ2VyLkJ1bmRsZSk9PntcbiAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgZ2V0T25lQnVuZEJ5SW5zdGFudChidW5kbGVOYW1lOnN0cmluZyl7XG4gICAgICAgIHJldHVybiBjYy5hc3NldE1hbmFnZXIuZ2V0QnVuZGxlKGJ1bmRsZU5hbWUpO1xuICAgIH1cblxuICAgIGdldEJ1bmRsZU5hbWVCeVR5cGUodHlwZTpzdHJpbmcgfCBudW1iZXIpe1xuICAgICAgICBsZXQgYnVuZGxlTmFtZTpzdHJpbmcgPSBcIlwiO1xuICAgICAgICBzd2l0Y2godHlwZSl7XG4gICAgICAgICAgICBjYXNlIDA6e1xuICAgICAgICAgICAgICAgIGJ1bmRsZU5hbWUgPSBcInBlb3BsZUFyY2hlcnlcIjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgMTp7XG4gICAgICAgICAgICAgICAgYnVuZGxlTmFtZSA9IFwiZGVjb21wcmVzc2lvbkxpYnJhcnlcIjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgMzp7XG4gICAgICAgICAgICAgICAgYnVuZGxlTmFtZSA9IFwiTGlhblhpYW5cIjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgNDp7XG4gICAgICAgICAgICAgICAgYnVuZGxlTmFtZSA9IFwiYnVuY2hidW5jaGJ1bmNoXCI7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIDU6e1xuICAgICAgICAgICAgICAgIGJ1bmRsZU5hbWUgPSBcImdvbGRNaW5lclwiO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBidW5kbGVOYW1lO1xuICAgIH1cblxuICAgIGdldE9uZVR5cGVCdW5kbGUodHlwZTpzdHJpbmcgfCBudW1iZXIpe1xuICAgICAgICByZXR1cm4gY2MuYXNzZXRNYW5hZ2VyLmdldEJ1bmRsZSh0aGlzLmdldEJ1bmRsZU5hbWVCeVR5cGUodHlwZSkpO1xuICAgIH1cblxufVxuXG4iXX0=