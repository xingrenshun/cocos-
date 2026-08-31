
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/userService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3eca8N5/3pDhaqdtgN0KWt5', 'userService');
// scripts/engines/services/userService.ts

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
exports.BARDGEANITYPE = exports.MEMBERTYPE = void 0;
var superService_1 = require("./superService");
var gameEngine_1 = require("../gameEngine");
var gameConfig_1 = require("../configs/gameConfig");
var data_control_1 = require("../libs/data_control");
var MEMBERTYPE;
(function (MEMBERTYPE) {
    //钻石
    MEMBERTYPE[MEMBERTYPE["DIAMOND"] = 0] = "DIAMOND";
    //王者
    MEMBERTYPE[MEMBERTYPE["KING"] = 1] = "KING";
})(MEMBERTYPE = exports.MEMBERTYPE || (exports.MEMBERTYPE = {}));
var BARDGEANITYPE;
(function (BARDGEANITYPE) {
    //钻石待机
    BARDGEANITYPE["DIAMONDSTAND"] = "DiamondStand";
    //钻石打开
    BARDGEANITYPE["DIAMONDOPEN"] = "DiamondArise";
    //王者待机
    BARDGEANITYPE["KINGSTAND"] = "KingStand";
    //王者打开
    BARDGEANITYPE["KINGOPEN"] = "Switch";
})(BARDGEANITYPE = exports.BARDGEANITYPE || (exports.BARDGEANITYPE = {}));
var userService = /** @class */ (function (_super) {
    __extends(userService, _super);
    function userService() {
        var _this = _super.call(this) || this;
        _this.className = "用户服务";
        _this.unlock_all_level_flag = false;
        // 解锁过的模式
        _this.m_unlockModes = [];
        _this.m_modeAdCount = {};
        //
        _this.COINS_KEY = "user-coins";
        _this.POWER_KEY = "user-power";
        _this.UNLOCK_KEY = "user-unlock";
        _this.POWER_TIME_KEY = "user-power-time";
        _this.FIRST_PLAY_KEY = "user-first-play";
        _this.UNLOCK_MODE = "user-unlock-mode";
        _this.MODE_ADCOUNT_KEY = "user-mode-adCount";
        _this.LAST_LOGIN_DATE_KEY = "user-last-login-date";
        _this.InfinityModel = 'user-is-infinity';
        _this.InfinityPower_Time_Key = 'user-logintime';
        _this.Level_UnlockAll_key = "user-level-unlock-all-key";
        _this.Level_UnlockAll_Time_Key = "user-level-unlock-all-time-key";
        /**第一次登陆的key */
        _this.first_Login_key = "user-first-login-key";
        /**额外送一个免广告币的key */
        _this.extra_ad_key = "user-extra-ad-key";
        //
        _this.m_currLoginCode = null;
        //
        _this.m_UniqueId = null;
        //
        _this.m_curWebUserInfo = null;
        return _this;
    }
    userService.prototype.loadService = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadService.call(this)];
                    case 1:
                        _a.sent();
                        this.onInitNormalData(gameConfig_1.default.MAX_POWER, gameConfig_1.default.NORMAL_POWER, gameConfig_1.default.NORMAL_COINS, gameConfig_1.default.ADD_ONCE_POWER, gameConfig_1.default.REST_POWER_TIME, gameConfig_1.default.REST_POWER_VALUE, gameConfig_1.default.ADD_ONCE_COINS);
                        //
                        // this.onWebInfoUpdate();
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    /**
     * 是否在新手保护的时间内
     * @returns
     */
    userService.prototype.isFirstPlayerTimeIn = function () {
        return (Date.now() - this.m_firstPlayerTime < gameConfig_1.default.FIRST_VIDEO_TIME * 1000);
    };
    userService.prototype.onInitNormalData = function (maxPower, normalPower, normalCoins, addOncePower, restPowerTime, restPowerValue, addOnceCoins) {
        this.m_powerMax = maxPower;
        this.m_normalPower = normalPower;
        this.m_normalCoins = normalCoins;
        this.m_constAddOncePower = addOncePower;
        this.m_constResetPowerTime = restPowerTime;
        this.m_constResetPowerValue = restPowerValue;
        this.m_constAddOnceCoins = addOnceCoins;
        //
        this.loadUserData();
    };
    userService.prototype.getFirstLogin = function () {
        return gameEngine_1.default.getServices().localStorageSrv.getStorage(this.first_Login_key);
    };
    userService.prototype.setFirstLogin = function (num) {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.first_Login_key, num);
    };
    userService.prototype.getExtraAd = function () {
        return gameEngine_1.default.getServices().localStorageSrv.getStorage(this.extra_ad_key);
    };
    userService.prototype.setExtraAd = function (num) {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.extra_ad_key, num);
    };
    userService.prototype.getResetPowerTime = function () {
        return this.m_constResetPowerTime;
    };
    userService.prototype.getResetPowerValue = function () {
        return this.m_constResetPowerValue;
    };
    userService.prototype.getInfinityPower = function () {
        return gameEngine_1.default.getServices().localStorageSrv.getStorage(this.InfinityModel) == "1";
    };
    userService.prototype.setInfinity = function (infinityNum) {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.InfinityModel, infinityNum);
    };
    userService.prototype.getInfinityTime = function () {
        return gameEngine_1.default.getServices().localStorageSrv.getStorage(this.InfinityPower_Time_Key);
    };
    userService.prototype.setInfinityTime = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.InfinityPower_Time_Key, data_control_1.default.getCurrDateDayString());
    };
    userService.prototype.loadLevelAllUnlockFlag = function () {
        var str = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.Level_UnlockAll_key) || "false";
        this.unlock_all_level_flag = JSON.parse(str);
        this.writeLevelAllUnlockFlag();
    };
    userService.prototype.getLevelAllUnlockFlag = function () {
        return this.unlock_all_level_flag;
    };
    userService.prototype.setLevelAllUnlockFlag = function (flag) {
        this.unlock_all_level_flag = flag;
        this.writeLevelAllUnlockFlag();
    };
    userService.prototype.writeLevelAllUnlockFlag = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.Level_UnlockAll_key, this.unlock_all_level_flag);
    };
    userService.prototype.getLevelAllUnlockTime = function () {
        var str = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.Level_UnlockAll_Time_Key) || "0";
        var time = JSON.parse(str);
        if (isNaN(time)) {
            time = 0;
        }
        return time;
    };
    userService.prototype.setLevelAllUnlockTime = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.Level_UnlockAll_Time_Key, Date.now());
    };
    userService.prototype.setCoins = function (coins, isPlus) {
        if (isPlus) {
            coins = this.m_coins + coins;
            if (coins > 0) {
                gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/GetCoin");
            }
        }
        this.m_coins = data_control_1.default.getValueOfAreaMinMax(coins, 0, Number.MAX_VALUE);
        this.writeCoins();
    };
    userService.prototype.getCoins = function () {
        return this.m_coins;
    };
    userService.prototype.setPower = function (power, isPlus, isCanBeyond, isReset) {
        if (isReset === void 0) { isReset = false; }
        if (isPlus) {
            power = this.m_power + power;
        }
        //满的开始扣
        if (this.m_powerMax == this.m_power && power == this.m_power - 1) {
            isReset = true;
        }
        if (isCanBeyond) {
            this.m_power = data_control_1.default.getValueOfAreaMinMax(power, 0, 9999);
        }
        else {
            // if (this.m_power < this.m_powerMax) {
            this.m_power = data_control_1.default.getValueOfAreaMinMax(power, 0, this.m_powerMax);
            // }
        }
        this.writePower(isReset);
    };
    userService.prototype.getMaxPower = function () {
        return this.m_powerMax;
    };
    userService.prototype.getNormalPower = function () {
        return this.m_normalPower;
    };
    userService.prototype.getPower = function () {
        if (isNaN(Number(this.m_power))) {
            console.info("获取体力异常归零", this.m_power);
            gameEngine_1.default.getServices().localStorageSrv.setStorage(this.POWER_KEY, 0);
            this.m_power = 0;
        }
        return this.m_power;
    };
    userService.prototype.getMemberStatus = function () {
        var ms = gameEngine_1.default.getServices().localStorageSrv.getStorage("private-member-type") ||
            "0";
        return Number(ms);
    };
    userService.prototype.setMemberStatus = function (type) {
        if (type === void 0) { type = 0; }
        gameEngine_1.default.getServices().localStorageSrv.setStorage("private-member-type", type);
        gameEngine_1.default.getServices().localStorageSrv.setStorage("user-membertime", Date.now());
    };
    //看广告添加体力
    userService.prototype.addPowerOfVideo = function () {
        //
        this.setPower(this.m_constAddOncePower, true, true);
    };
    userService.prototype.getConstAddOncePower = function () {
        return this.m_constAddOncePower;
    };
    userService.prototype.setUnlockLevel = function (unlockLevel, isPlus) {
        if (isPlus) {
            unlockLevel = this.m_unlockLevel + unlockLevel;
        }
        this.m_unlockLevel = unlockLevel;
        this.writeUnLockLevel();
    };
    userService.prototype.getUnlockLevel = function () {
        return this.m_unlockLevel;
    };
    //回复体力倒计时
    userService.prototype.getPowerResetTimer = function () {
        var dateNow = Date.now();
        var dateOld = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.POWER_TIME_KEY) ||
            dateNow;
        return (this.m_constResetPowerTime - Math.floor((dateNow - Number(dateOld)) / 1e3));
    };
    userService.prototype.onPowerTimerReset = function () {
        //计算体力恢复
        var dateNow = Date.now();
        var dateOld = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.POWER_TIME_KEY) ||
            dateNow;
        dateOld = Number(dateOld);
        var restCount = Math.floor((dateNow - dateOld) / (this.m_constResetPowerTime * 1000));
        //
        var addHp = restCount * this.m_constResetPowerValue;
        if (addHp && this.getPower() < this.m_powerMax) {
            this.setPower(addHp, true, false, true);
            return true;
        }
        return false;
    };
    userService.prototype.UnlockMode = function (mode) {
        if (!this.getModeUnlocked(mode)) {
            this.m_unlockModes.push(mode);
            this.writeUnlockMode();
        }
    };
    userService.prototype.getModeUnlocked = function (mode) {
        return (this.m_unlockModes.includes(mode) ||
            gameConfig_1.default.MODE_VIDEO_COUNT[mode] == 0);
    };
    userService.prototype.addModeAdCount = function (mode) {
        this.m_modeAdCount[mode]++;
        this.writeModeAdCount();
    };
    userService.prototype.getModeAdCount = function (mode) {
        return this.m_modeAdCount[mode];
    };
    userService.prototype.loadUser = function () {
        //
        this.loadNameAndHead();
    };
    userService.prototype.loadFirstPlayerTime = function () {
        this.m_firstPlayerTime = Number(gameEngine_1.default.getServices().localStorageSrv.getStorage(this.FIRST_PLAY_KEY) || "0");
        if (this.m_firstPlayerTime == 0) {
            this.m_firstPlayerTime = Date.now();
            this.writeFirstPlayerTime();
        }
    };
    userService.prototype.writeFirstPlayerTime = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.FIRST_PLAY_KEY, this.m_firstPlayerTime);
    };
    userService.prototype.loadUserData = function () {
        this.loadCoins();
        this.loadPower();
        this.loadUnlockLevel();
        this.loadFirstPlayerTime();
        this.loadUnlockMode();
        this.loadModeAdCount();
        //
        this.loadNameAndHead();
        this.loadLevelAllUnlockFlag();
    };
    userService.prototype.setLastLoginDate = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.LAST_LOGIN_DATE_KEY, data_control_1.default.getCurrDateDayString());
    };
    userService.prototype.getLastLoginDate = function () {
        return gameEngine_1.default.getServices().localStorageSrv.getStorage(this.LAST_LOGIN_DATE_KEY);
    };
    userService.prototype.loadModeAdCount = function () {
        this.m_modeAdCount = {
            0: 0,
            1: 0,
            3: 0,
            4: 0,
            5: 0,
            6: 0,
            7: 0,
            8: 0,
        };
        //TODO 新模式请看这里
        if (gameEngine_1.default.getServices().localStorageSrv.getStorage(this.MODE_ADCOUNT_KEY)) {
            var object = JSON.parse(gameEngine_1.default.getServices().localStorageSrv.getStorage(this.MODE_ADCOUNT_KEY));
            for (var key in object) {
                if (Object.prototype.hasOwnProperty.call(object, key)) {
                    var element = object[key];
                    this.m_modeAdCount[key] = element;
                }
            }
        }
    };
    userService.prototype.writeModeAdCount = function () {
        gameEngine_1.services().localStorageSrv.setStorage(this.MODE_ADCOUNT_KEY, JSON.stringify(this.m_modeAdCount));
    };
    userService.prototype.loadUnlockMode = function () {
        var dataStr = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.UNLOCK_MODE);
        if (dataStr) {
            this.m_unlockModes = JSON.parse(dataStr);
            // console.warn(this.m_unlockModes);
        }
    };
    userService.prototype.writeUnlockMode = function () {
        gameEngine_1.services().localStorageSrv.setStorage(this.UNLOCK_MODE, JSON.stringify(this.m_unlockModes));
    };
    userService.prototype.loadUnlockLevel = function () {
        this.m_unlockLevel = Number(gameEngine_1.default.getServices().localStorageSrv.getStorage(this.UNLOCK_KEY) || 0);
    };
    userService.prototype.writeUnLockLevel = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.UNLOCK_KEY, this.m_unlockLevel);
    };
    userService.prototype.loadCoins = function () {
        this.m_coins =
            Number(gameEngine_1.default.getServices().localStorageSrv.getStorage(this.COINS_KEY) || 0) || this.m_normalCoins;
    };
    userService.prototype.loadPower = function () {
        var powerStr = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.POWER_KEY);
        if (isNaN(Number(powerStr))) {
            console.info("初始异常归零", powerStr);
            gameEngine_1.default.getServices().localStorageSrv.setStorage(this.POWER_KEY, 0);
            powerStr = "0";
        }
        if (powerStr === "" || powerStr === null)
            this.m_power = this.m_normalPower;
        else
            this.m_power = Number(powerStr);
        //体力恢复
        this.onPowerTimerReset();
    };
    userService.prototype.writeCoins = function () {
        //
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.COINS_KEY, this.m_coins);
    };
    userService.prototype.writePower = function (isReset) {
        //
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.POWER_KEY, this.m_power);
        var nil = gameEngine_1.services().localStorageSrv.getStorage(this.POWER_TIME_KEY);
        if (isReset || !nil) {
            var dateNow = Date.now();
            gameEngine_1.default.getServices().localStorageSrv.setStorage(this.POWER_TIME_KEY, dateNow);
        }
    };
    userService.prototype.loadNameAndHead = function () {
        //
        // return;
        //
        var currMiniApp = gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance();
        //
        var fail = function () {
            currMiniApp.showToast({ title: "登录失败" });
        };
        //已登录
        // if (this.m_currLoginCode) return;
        //登录
        currMiniApp.login({
            force: false,
            success: function (res) {
                // this.m_currLoginCode = res.code;
                //授权
                currMiniApp.authorize({
                    success: function () {
                        //信息获取
                        currMiniApp.getUserInfo({
                            success: function (res) {
                                // this.m_name = res.userInfo.nickName;
                                // this.m_headImage = res.userInfo.avatarUrl;
                            },
                            fail: fail,
                        });
                    },
                    fail: fail,
                });
                // //获取唯一ID
                // if (this.m_UniqueId) {
                //     return;
                // }
                // //
                // gameHttp_module.getUserWxIdentifyByCode(this.m_currLoginCode, (res) => {
                //     console.debug('我的唯一ID', res);
                //     this.m_UniqueId = res;
                //     gameHttp_module.getUserWebInfo(this.m_UniqueId, (res) => {
                //         this.m_curWebUserInfo = JSON.parse(res);
                //         console.debug('读取到的数据', res);
                //         this.onWebInfoGetOnce();
                //     }, res1 => {
                //         this.m_curWebUserInfo = {
                //             m_coins: this.m_normalCoins,
                //             m_devilCurrLevel: 0,
                //             m_synthesisEquipmentList: [],
                //             m_unlockStamp: 0,
                //         }
                //     });
                // })
            },
            fail: fail,
        });
    };
    userService.prototype.onWebInfoUpdate = function () {
        var _this = this;
        setInterval(function () {
            if (_this.m_UniqueId == null || _this.m_curWebUserInfo == null)
                return;
            for (var key in _this.m_curWebUserInfo) {
                _this.m_curWebUserInfo[key] = _this[key];
            }
            console.log("更新数据", _this.m_UniqueId, _this.m_curWebUserInfo);
        }, 3e3);
    };
    userService.prototype.onWebInfoGetOnce = function () {
        //没有线上
        if (this.m_UniqueId == null || this.m_curWebUserInfo == null)
            return;
        //如果经验金币都有，就说明读到了
        if (this.m_coins != this.m_normalCoins)
            return;
        console.log("获取数据", this.m_curWebUserInfo);
        //
        for (var key in this.m_curWebUserInfo) {
            this[key] = this.m_curWebUserInfo[key];
        }
    };
    return userService;
}(superService_1.default));
exports.default = userService;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXHVzZXJTZXJ2aWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrQ0FBMEM7QUFDMUMsNENBQStDO0FBQy9DLG9EQUErQztBQUMvQyxxREFBZ0Q7QUFZaEQsSUFBWSxVQUtYO0FBTEQsV0FBWSxVQUFVO0lBQ3BCLElBQUk7SUFDSixpREFBTyxDQUFBO0lBQ1AsSUFBSTtJQUNKLDJDQUFJLENBQUE7QUFDTixDQUFDLEVBTFcsVUFBVSxHQUFWLGtCQUFVLEtBQVYsa0JBQVUsUUFLckI7QUFFRCxJQUFZLGFBU1g7QUFURCxXQUFZLGFBQWE7SUFDdkIsTUFBTTtJQUNOLDhDQUE2QixDQUFBO0lBQzdCLE1BQU07SUFDTiw2Q0FBNEIsQ0FBQTtJQUM1QixNQUFNO0lBQ04sd0NBQXVCLENBQUE7SUFDdkIsTUFBTTtJQUNOLG9DQUFtQixDQUFBO0FBQ3JCLENBQUMsRUFUVyxhQUFhLEdBQWIscUJBQWEsS0FBYixxQkFBYSxRQVN4QjtBQUVEO0lBQXlDLCtCQUFZO0lBOERuRDtRQUFBLFlBQ0UsaUJBQU8sU0FDUjtRQS9EUyxlQUFTLEdBQVcsTUFBTSxDQUFDO1FBc0I3QiwyQkFBcUIsR0FBVyxLQUFLLENBQUM7UUFFOUMsU0FBUztRQUNELG1CQUFhLEdBQWEsRUFBRSxDQUFDO1FBRTdCLG1CQUFhLEdBQTJDLEVBQUUsQ0FBQztRQUNuRSxFQUFFO1FBQ2UsZUFBUyxHQUFXLFlBQVksQ0FBQztRQUNqQyxlQUFTLEdBQVcsWUFBWSxDQUFDO1FBQ2pDLGdCQUFVLEdBQVcsYUFBYSxDQUFDO1FBQ25DLG9CQUFjLEdBQVcsaUJBQWlCLENBQUM7UUFDM0Msb0JBQWMsR0FBVyxpQkFBaUIsQ0FBQztRQUUzQyxpQkFBVyxHQUFXLGtCQUFrQixDQUFDO1FBQ3pDLHNCQUFnQixHQUFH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LGdCQUFnQixDQUFDLEdBQUcsQ0FBQyxHQUFHLEtBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQzthQUN4QztZQUNELE9BQU8sQ0FBQyxHQUFHLENBQUMsTUFBTSxFQUFFLEtBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSSxDQUFDLGdCQUFnQixDQUFDLENBQUM7UUFDOUQsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDO0lBQ1YsQ0FBQztJQUVPLHNDQUFnQixHQUF4QjtRQUNFLE1BQU07UUFDTixJQUFJLElBQUksQ0FBQyxVQUFVLElBQUksSUFBSSxJQUFJLElBQUksQ0FBQyxnQkFBZ0IsSUFBSSxJQUFJO1lBQUUsT0FBTztRQUNyRSxpQkFBaUI7UUFDakIsSUFBSSxJQUFJLENBQUMsT0FBTyxJQUFJLElBQUksQ0FBQyxhQUFhO1lBQUUsT0FBTztRQUMvQyxPQUFPLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztRQUMzQyxFQUFFO1FBQ0YsS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLENBQUMsZ0JBQWdCLEVBQUU7WUFDckMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxHQUFHLENBQUMsQ0FBQztTQUN4QztJQUNILENBQUM7SUFDSCxrQkFBQztBQUFELENBampCQSxBQWlqQkMsQ0FqakJ3QyxzQkFBWSxHQWlqQnBEIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHN1cGVyU2VydmljZSBmcm9tIFwiLi9zdXBlclNlcnZpY2VcIjtcbmltcG9ydCBPMUhELCB7IHNlcnZpY2VzIH0gZnJvbSBcIi4uL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uL2xpYnMvZGF0YV9jb250cm9sXCI7XG5pbXBvcnQgeyBHQU1FX01PREUgfSBmcm9tIFwiLi4vbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHsgSUdhbWVNb2RlTnVtYmVyTWFwIH0gZnJvbSBcIi4uLy4uL0dhbWUvSW50ZXJmYWNlXCI7XG5pbXBvcnQgY29pbiBmcm9tIFwiLi4vLi4vTzFNb2R1bGVSZXMvY29udHJvbC9jb2luXCI7XG5cbmludGVyZmFjZSBXRUJfVVNFUl9JTkZPIHtcbiAgbV9kZXZpbEN1cnJMZXZlbDogbnVtYmVyO1xuICBtX2NvaW5zOiBudW1iZXI7XG4gIG1fdW5sb2NrU3RhbXA6IG51bWJlcjtcbiAgbV9zeW50aGVzaXNFcXVpcG1lbnRMaXN0OiBzdHJpbmdbXTtcbn1cblxuZXhwb3J0IGVudW0gTUVNQkVSVFlQRSB7XG4gIC8v6ZK755+zXG4gIERJQU1PTkQsXG4gIC8v546L6ICFXG4gIEtJTkcsXG59XG5cbmV4cG9ydCBlbnVtIEJBUkRHRUFOSVRZUEUge1xuICAvL+mSu+efs+W+heaculxuICBESUFNT05EU1RBTkQgPSBcIkRpYW1vbmRTdGFuZFwiLFxuICAvL+mSu+efs+aJk+W8gFxuICBESUFNT05ET1BFTiA9IFwiRGlhbW9uZEFyaXNlXCIsXG4gIC8v546L6ICF5b6F5py6XG4gIEtJTkdTVEFORCA9IFwiS2luZ1N0YW5kXCIsXG4gIC8v546L6ICF5omT5byAXG4gIEtJTkdPUEVOID0gXCJTd2l0Y2hcIixcbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgdXNlclNlcnZpY2UgZXh0ZW5kcyBzdXBlclNlcnZpY2Uge1xuICBwcm90ZWN0ZWQgY2xhc3NOYW1lOiBzdHJpbmcgPSBcIueUqOaIt+acjeWKoVwiO1xuXG4gIC8v6KeC55yL5bm/5ZGK5oGi5aSN5L2T5YqbXG4gIHByaXZhdGUgbV9jb25zdEFkZE9uY2VQb3dlcjogbnVtYmVyO1xuICAvL+aBouWkjeS9k+WKmyDljZXkvY0gOiDnp5IocylcbiAgcHJpdmF0ZSBtX2NvbnN0UmVzZXRQb3dlclRpbWU6IG51bWJlcjtcbiAgLy/mgaLlpI3kvZPlipsg5Y+C5pWwXG4gIHByaXZhdGUgbV9jb25zdFJlc2V0UG93ZXJWYWx1ZTogbnVtYmVyO1xuICAvL1xuICBwcml2YXRlIG1fY29uc3RBZGRPbmNlQ29pbnM6IG51bWJlcjtcbiAgLy/mnIDlpKfkvZPliptcbiAgcHJpdmF0ZSBtX3Bvd2VyTWF4OiBudW1iZXI7XG4gIC8v5L2T5YqbXG4gIHByaXZhdGUgbV9wb3dlcjogbnVtYmVyO1xuICBwcml2YXRlIG1fbm9ybWFsUG93ZXI6IG51bWJlcjtcbiAgLy/ph5HluIFcbiAgcHJpdmF0ZSBtX2NvaW5zOiBudW1iZXI7XG4gIHByaXZhdGUgbV9ub3JtYWxDb2luczogbnVtYmVyO1xuICBwcml2YXRlIG1fdW5sb2NrTGV2ZWw6IG51bWJlcjtcbiAgLy/muLjmiI/liJ3lp4vml7bpl7RcbiAgcHJpdmF0ZSBtX2ZpcnN0UGxheWVyVGltZTogbnVtYmVyO1xuXG4gIHByaXZhdGUgdW5sb2NrX2FsbF9sZXZlbF9mbGFnOmJvb2xlYW4gPSBmYWxzZTtcblxuICAvLyDop6PplIHov4fnmoTmqKHlvI9cbiAgcHJpdmF0ZSBtX3VubG9ja01vZGVzOiBudW1iZXJbXSA9IFtdO1xuXG4gIHByaXZhdGUgbV9tb2RlQWRDb3VudDogSUdhbWVNb2RlTnVtYmVyTWFwID0gPElHYW1lTW9kZU51bWJlck1hcD57fTtcbiAgLy9cbiAgcHJpdmF0ZSByZWFkb25seSBDT0lOU19LRVk6IHN0cmluZyA9IFwidXNlci1jb2luc1wiO1xuICBwcml2YXRlIHJlYWRvbmx5IFBPV0VSX0tFWTogc3RyaW5nID0gXCJ1c2VyLXBvd2VyXCI7XG4gIHByaXZhdGUgcmVhZG9ubHkgVU5MT0NLX0tFWTogc3RyaW5nID0gXCJ1c2VyLXVubG9ja1wiO1xuICBwcml2YXRlIHJlYWRvbmx5IFBPV0VSX1RJTUVfS0VZOiBzdHJpbmcgPSBcInVzZXItcG93ZXItdGltZVwiO1xuICBwcml2YXRlIHJlYWRvbmx5IEZJUlNUX1BMQVlfS0VZOiBzdHJpbmcgPSBcInVzZXItZmlyc3QtcGxheVwiO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgVU5MT0NLX01PREU6IHN0cmluZyA9IFwidXNlci11bmxvY2stbW9kZVwiO1xuICBwcml2YXRlIHJlYWRvbmx5IE1PREVfQURDT1VOVF9LRVkgPSBcInVzZXItbW9kZS1hZENvdW50XCI7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBMQVNUX0xPR0lOX0RBVEVfS0VZIDogc3RyaW5nID0gXCJ1c2VyLWxhc3QtbG9naW4tZGF0ZVwiO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgSW5maW5pdHlNb2RlbDogc3RyaW5nID0gJ3VzZXItaXMtaW5maW5pdHknO1xuICBcbiAgcHJpdmF0ZSByZWFkb25seSBJbmZpbml0eVBvd2VyX1RpbWVfS2V5OiBzdHJpbmcgPSAndXNlci1sb2dpbnRpbWUnO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgTGV2ZWxfVW5sb2NrQWxsX2tleTpzdHJpbmcgPSBcInVzZXItbGV2ZWwtdW5sb2NrLWFsbC1rZXlcIjtcblxuICBwcml2YXRlIHJlYWRvbmx5IExldmVsX1VubG9ja0FsbF9UaW1lX0tleTpzdHJpbmcgPSBcInVzZXItbGV2ZWwtdW5sb2NrLWFsbC10aW1lLWtleVwiO1xuXG4gIC8qKuesrOS4gOasoeeZu+mZhueahGtleSAqL1xuICBwcml2YXRlIHJlYWRvbmx5IGZpcnN0X0xvZ2luX2tleTpzdHJpbmcgPSBcInVzZXItZmlyc3QtbG9naW4ta2V5XCI7XG5cbiAgLyoq6aKd5aSW6YCB5LiA5Liq5YWN5bm/5ZGK5biB55qEa2V5ICovXG4gIHByaXZhdGUgcmVhZG9ubHkgZXh0cmFfYWRfa2V5OnN0cmluZyA9IFwidXNlci1leHRyYS1hZC1rZXlcIjtcblxuICAvL1xuICBtX2N1cnJMb2dpbkNvZGU6IHN0cmluZyA9IG51bGw7XG4gIC8vXG4gIG1fVW5pcXVlSWQ6IHN0cmluZyA9IG51bGw7XG4gIC8vXG4gIHByaXZhdGUgbV9jdXJXZWJVc2VySW5mbzogV0VCX1VTRVJfSU5GTyA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgfVxuXG4gIGFzeW5jIGxvYWRTZXJ2aWNlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGF3YWl0IHN1cGVyLmxvYWRTZXJ2aWNlKCk7XG4gICAgdGhpcy5vbkluaXROb3JtYWxEYXRhKFxuICAgICAgZ2FtZUNvbmZpZy5NQVhfUE9XRVIsXG4gICAgICBnYW1lQ29uZmlnLk5PUk1BTF9QT1dFUixcbiAgICAgIGdhbWVDb25maWcuTk9STUFMX0NPSU5TLFxuICAgICAgZ2FtZUNvbmZpZy5BRERfT05DRV9QT1dFUixcbiAgICAgIGdhbWVDb25maWcuUkVTVF9QT1dFUl9USU1FLFxuICAgICAgZ2FtZUNvbmZpZy5SRVNUX1BPV0VSX1ZBTFVFLFxuICAgICAgZ2FtZUNvbmZpZy5BRERfT05DRV9DT0lOU1xuICAgICk7XG4gICAgLy9cbiAgICAvLyB0aGlzLm9uV2ViSW5mb1VwZGF0ZSgpO1xuICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgfVxuXG4gIC8qKlxuICAgKiDmmK/lkKblnKjmlrDmiYvkv53miqTnmoTml7bpl7TlhoVcbiAgICogQHJldHVybnNcbiAgICovXG4gIGlzRmlyc3RQbGF5ZXJUaW1lSW4oKSB7XG4gICAgcmV0dXJuIChcbiAgICAgIERhdGUubm93KCkgLSB0aGlzLm1fZmlyc3RQbGF5ZXJUaW1lIDwgZ2FtZUNvbmZpZy5GSVJTVF9WSURFT19USU1FICogMTAwMFxuICAgICk7XG4gIH1cblxuICBvbkluaXROb3JtYWxEYXRhKFxuICAgIG1heFBvd2VyOiBudW1iZXIsXG4gICAgbm9ybWFsUG93ZXI6IG51bWJlcixcbiAgICBub3JtYWxDb2luczogbnVtYmVyLFxuICAgIGFkZE9uY2VQb3dlcjogbnVtYmVyLFxuICAgIHJlc3RQb3dlclRpbWU6IG51bWJlcixcbiAgICByZXN0UG93ZXJWYWx1ZTogbnVtYmVyLFxuICAgIGFkZE9uY2VDb2luczogbnVtYmVyXG4gICkge1xuICAgIHRoaXMubV9wb3dlck1heCA9IG1heFBvd2VyO1xuICAgIHRoaXMubV9ub3JtYWxQb3dlciA9IG5vcm1hbFBvd2VyO1xuICAgIHRoaXMubV9ub3JtYWxDb2lucyA9IG5vcm1hbENvaW5zO1xuICAgIHRoaXMubV9jb25zdEFkZE9uY2VQb3dlciA9IGFkZE9uY2VQb3dlcjtcbiAgICB0aGlzLm1fY29uc3RSZXNldFBvd2VyVGltZSA9IHJlc3RQb3dlclRpbWU7XG4gICAgdGhpcy5tX2NvbnN0UmVzZXRQb3dlclZhbHVlID0gcmVzdFBvd2VyVmFsdWU7XG4gICAgdGhpcy5tX2NvbnN0QWRkT25jZUNvaW5zID0gYWRkT25jZUNvaW5zO1xuICAgIC8vXG4gICAgdGhpcy5sb2FkVXNlckRhdGEoKTtcbiAgfVxuXG4gIGdldEZpcnN0TG9naW4oKXtcbiAgICByZXR1cm4gTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuZmlyc3RfTG9naW5fa2V5KTtcbiAgfVxuXG4gIHNldEZpcnN0TG9naW4obnVtKXtcbiAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UodGhpcy5maXJzdF9Mb2dpbl9rZXksbnVtKTtcbiAgfVxuXG4gIGdldEV4dHJhQWQoKXtcbiAgICAgIHJldHVybiBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5leHRyYV9hZF9rZXkpO1xuICB9XG5cbiAgXG4gIHNldEV4dHJhQWQobnVtKXtcbiAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UodGhpcy5leHRyYV9hZF9rZXksbnVtKTtcbn1cblxuICBnZXRSZXNldFBvd2VyVGltZSgpIHtcbiAgICByZXR1cm4gdGhpcy5tX2NvbnN0UmVzZXRQb3dlclRpbWU7XG4gIH1cblxuICBnZXRSZXNldFBvd2VyVmFsdWUoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9jb25zdFJlc2V0UG93ZXJWYWx1ZTtcbiAgfVxuXG4gIGdldEluZmluaXR5UG93ZXIoKXtcbiAgICByZXR1cm4gTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuSW5maW5pdHlNb2RlbCkgPT0gXCIxXCI7XG4gIH1cblxuICBzZXRJbmZpbml0eShpbmZpbml0eU51bTpudW1iZXIpe1xuICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZSh0aGlzLkluZmluaXR5TW9kZWwsaW5maW5pdHlOdW0pO1xuICB9XG5cbiAgZ2V0SW5maW5pdHlUaW1lKCl7XG4gICAgcmV0dXJuIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLkluZmluaXR5UG93ZXJfVGltZV9LZXkpO1xuICB9XG5cbiAgc2V0SW5maW5pdHlUaW1lKCl7XG4gICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuSW5maW5pdHlQb3dlcl9UaW1lX0tleSwgZGF0YV9jb250cm9sLmdldEN1cnJEYXRlRGF5U3RyaW5nKCkpO1xuICB9XG5cbiAgbG9hZExldmVsQWxsVW5sb2NrRmxhZygpe1xuICAgIGxldCBzdHIgPSBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5MZXZlbF9VbmxvY2tBbGxfa2V5KSB8fCBcImZhbHNlXCI7XG4gICAgdGhpcy51bmxvY2tfYWxsX2xldmVsX2ZsYWcgPSBKU09OLnBhcnNlKHN0cik7XG4gICAgdGhpcy53cml0ZUxldmVsQWxsVW5sb2NrRmxhZygpO1xuICB9XG5cbiAgZ2V0TGV2ZWxBbGxVbmxvY2tGbGFnKCl7XG4gICAgcmV0dXJuIHRoaXMudW5sb2NrX2FsbF9sZXZlbF9mbGFnO1xuICB9XG5cbiAgc2V0TGV2ZWxBbGxVbmxvY2tGbGFnKGZsYWc6Ym9vbGVhbil7XG4gICAgdGhpcy51bmxvY2tfYWxsX2xldmVsX2ZsYWcgPSBmbGFnO1xuICAgIHRoaXMud3JpdGVMZXZlbEFsbFVubG9ja0ZsYWcoKTtcbiAgfVxuXG4gIHdyaXRlTGV2ZWxBbGxVbmxvY2tGbGFnKCl7XG4gICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuTGV2ZWxfVW5sb2NrQWxsX2tleSwgdGhpcy51bmxvY2tfYWxsX2xldmVsX2ZsYWcpO1xuICB9XG5cbiAgZ2V0TGV2ZWxBbGxVbmxvY2tUaW1lKCl7XG4gICAgbGV0IHN0ciA9IE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLkxldmVsX1VubG9ja0FsbF9UaW1lX0tleSkgfHwgXCIwXCI7XG4gICAgbGV0IHRpbWUgPSBKU09OLnBhcnNlKHN0cik7XG4gICAgaWYoaXNOYU4odGltZSkpe1xuICAgICAgdGltZSA9IDA7XG4gICAgfVxuICAgIHJldHVybiB0aW1lO1xuICB9XG5cbiAgc2V0TGV2ZWxBbGxVbmxvY2tUaW1lKCl7XG4gICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuTGV2ZWxfVW5sb2NrQWxsX1RpbWVfS2V5LCBEYXRlLm5vdygpKTtcbiAgfVxuXG4gIHNldENvaW5zKGNvaW5zOiBudW1iZXIsIGlzUGx1czogYm9vbGVhbikge1xuICAgIGlmIChpc1BsdXMpIHtcbiAgICAgIGNvaW5zID0gdGhpcy5tX2NvaW5zICsgY29pbnM7XG4gICAgICBpZihjb2lucyA+IDApe1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL0dldENvaW5cIik7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMubV9jb2lucyA9IGRhdGFfY29udHJvbC5nZXRWYWx1ZU9mQXJlYU1pbk1heChcbiAgICAgIGNvaW5zLFxuICAgICAgMCxcbiAgICAgIE51bWJlci5NQVhfVkFMVUVcbiAgICApO1xuICAgIHRoaXMud3JpdGVDb2lucygpO1xuICB9XG5cbiAgZ2V0Q29pbnMoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9jb2lucztcbiAgfVxuXG4gIHNldFBvd2VyKFxuICAgIHBvd2VyOiBudW1iZXIsXG4gICAgaXNQbHVzOiBib29sZWFuLFxuICAgIGlzQ2FuQmV5b25kPzogYm9vbGVhbixcbiAgICBpc1Jlc2V0OiBib29sZWFuID0gZmFsc2VcbiAgKSB7XG4gICAgaWYgKGlzUGx1cykge1xuICAgICAgcG93ZXIgPSB0aGlzLm1fcG93ZXIgKyBwb3dlcjtcbiAgICB9XG4gICAgLy/mu6HnmoTlvIDlp4vmiaNcbiAgICBpZiAodGhpcy5tX3Bvd2VyTWF4ID09IHRoaXMubV9wb3dlciAmJiBwb3dlciA9PSB0aGlzLm1fcG93ZXIgLSAxKSB7XG4gICAgICBpc1Jlc2V0ID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKGlzQ2FuQmV5b25kKSB7XG4gICAgICB0aGlzLm1fcG93ZXIgPSBkYXRhX2NvbnRyb2wuZ2V0VmFsdWVPZkFyZWFNaW5NYXgocG93ZXIsIDAsIDk5OTkpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBpZiAodGhpcy5tX3Bvd2VyIDwgdGhpcy5tX3Bvd2VyTWF4KSB7XG4gICAgICB0aGlzLm1fcG93ZXIgPSBkYXRhX2NvbnRyb2wuZ2V0VmFsdWVPZkFyZWFNaW5NYXgoXG4gICAgICAgIHBvd2VyLFxuICAgICAgICAwLFxuICAgICAgICB0aGlzLm1fcG93ZXJNYXhcbiAgICAgICk7XG4gICAgICAvLyB9XG4gICAgfVxuICAgIHRoaXMud3JpdGVQb3dlcihpc1Jlc2V0KTtcbiAgfVxuXG4gIGdldE1heFBvd2VyKCkge1xuICAgIHJldHVybiB0aGlzLm1fcG93ZXJNYXg7XG4gIH1cblxuICBnZXROb3JtYWxQb3dlcigpIHtcbiAgICByZXR1cm4gdGhpcy5tX25vcm1hbFBvd2VyO1xuICB9XG5cbiAgZ2V0UG93ZXIoKSB7XG5cbiAgICBpZiAoaXNOYU4oTnVtYmVyKHRoaXMubV9wb3dlcikpKSB7XG4gICAgICBjb25zb2xlLmluZm8oXCLojrflj5bkvZPlipvlvILluLjlvZLpm7ZcIiwgdGhpcy5tX3Bvd2VyKVxuICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuUE9XRVJfS0VZLCAwKTtcbiAgICAgIHRoaXMubV9wb3dlciA9IDBcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMubV9wb3dlcjtcbiAgfVxuXG4gIGdldE1lbWJlclN0YXR1cygpIHtcbiAgICBsZXQgbXMgPVxuICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKFwicHJpdmF0ZS1tZW1iZXItdHlwZVwiKSB8fFxuICAgICAgXCIwXCI7XG4gICAgcmV0dXJuIE51bWJlcihtcyk7XG4gIH1cblxuICBzZXRNZW1iZXJTdGF0dXModHlwZTogbnVtYmVyID0gMCkge1xuICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZShcInByaXZhdGUtbWVtYmVyLXR5cGVcIiwgdHlwZSk7XG4gICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKFxuICAgICAgXCJ1c2VyLW1lbWJlcnRpbWVcIixcbiAgICAgIERhdGUubm93KClcbiAgICApO1xuICB9XG5cbiAgLy/nnIvlub/lkYrmt7vliqDkvZPliptcbiAgYWRkUG93ZXJPZlZpZGVvKCkge1xuICAgIC8vXG4gICAgdGhpcy5zZXRQb3dlcih0aGlzLm1fY29uc3RBZGRPbmNlUG93ZXIsIHRydWUsIHRydWUpO1xuICB9XG5cbiAgZ2V0Q29uc3RBZGRPbmNlUG93ZXIoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9jb25zdEFkZE9uY2VQb3dlcjtcbiAgfVxuXG4gIHNldFVubG9ja0xldmVsKHVubG9ja0xldmVsOiBudW1iZXIsIGlzUGx1czogYm9vbGVhbikge1xuICAgIGlmIChpc1BsdXMpIHtcbiAgICAgIHVubG9ja0xldmVsID0gdGhpcy5tX3VubG9ja0xldmVsICsgdW5sb2NrTGV2ZWw7XG4gICAgfVxuICAgIHRoaXMubV91bmxvY2tMZXZlbCA9IHVubG9ja0xldmVsO1xuICAgIHRoaXMud3JpdGVVbkxvY2tMZXZlbCgpO1xuICB9XG5cbiAgZ2V0VW5sb2NrTGV2ZWwoKSB7XG4gICAgcmV0dXJuIHRoaXMubV91bmxvY2tMZXZlbDtcbiAgfVxuXG4gIC8v5Zue5aSN5L2T5Yqb5YCS6K6h5pe2XG4gIGdldFBvd2VyUmVzZXRUaW1lcigpOiBudW1iZXIge1xuICAgIGxldCBkYXRlTm93ID0gRGF0ZS5ub3coKTtcbiAgICBsZXQgZGF0ZU9sZCA9XG4gICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5QT1dFUl9USU1FX0tFWSkgfHxcbiAgICAgIGRhdGVOb3c7XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMubV9jb25zdFJlc2V0UG93ZXJUaW1lIC0gTWF0aC5mbG9vcigoZGF0ZU5vdyAtIE51bWJlcihkYXRlT2xkKSkgLyAxZTMpXG4gICAgKTtcbiAgfVxuXG4gIG9uUG93ZXJUaW1lclJlc2V0KCk6IGJvb2xlYW4ge1xuICAgIC8v6K6h566X5L2T5Yqb5oGi5aSNXG4gICAgbGV0IGRhdGVOb3cgPSBEYXRlLm5vdygpO1xuICAgIGxldCBkYXRlT2xkID1cbiAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLlBPV0VSX1RJTUVfS0VZKSB8fFxuICAgICAgZGF0ZU5vdztcbiAgICBkYXRlT2xkID0gTnVtYmVyKGRhdGVPbGQpO1xuICAgIGxldCByZXN0Q291bnQgPSBNYXRoLmZsb29yKFxuICAgICAgKGRhdGVOb3cgLSBkYXRlT2xkKSAvICh0aGlzLm1fY29uc3RSZXNldFBvd2VyVGltZSAqIDEwMDApXG4gICAgKTtcbiAgICAvL1xuICAgIGxldCBhZGRIcCA9IHJlc3RDb3VudCAqIHRoaXMubV9jb25zdFJlc2V0UG93ZXJWYWx1ZTtcbiAgICBpZiAoYWRkSHAgJiYgdGhpcy5nZXRQb3dlcigpIDwgdGhpcy5tX3Bvd2VyTWF4KSB7XG4gICAgICB0aGlzLnNldFBvd2VyKGFkZEhwLCB0cnVlLCBmYWxzZSwgdHJ1ZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgVW5sb2NrTW9kZShtb2RlOiBHQU1FX01PREUpIHtcbiAgICBpZiAoIXRoaXMuZ2V0TW9kZVVubG9ja2VkKG1vZGUpKSB7XG4gICAgICB0aGlzLm1fdW5sb2NrTW9kZXMucHVzaChtb2RlKTtcbiAgICAgIHRoaXMud3JpdGVVbmxvY2tNb2RlKCk7XG4gICAgfVxuICB9XG5cbiAgZ2V0TW9kZVVubG9ja2VkKG1vZGU6IEdBTUVfTU9ERSk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICB0aGlzLm1fdW5sb2NrTW9kZXMuaW5jbHVkZXMobW9kZSkgfHxcbiAgICAgIGdhbWVDb25maWcuTU9ERV9WSURFT19DT1VOVFttb2RlXSA9PSAwXG4gICAgKTtcbiAgfVxuXG4gIGFkZE1vZGVBZENvdW50KG1vZGU6IEdBTUVfTU9ERSkge1xuICAgIHRoaXMubV9tb2RlQWRDb3VudFttb2RlXSsrO1xuICAgIHRoaXMud3JpdGVNb2RlQWRDb3VudCgpO1xuICB9XG5cbiAgZ2V0TW9kZUFkQ291bnQobW9kZTogR0FNRV9NT0RFKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5tX21vZGVBZENvdW50W21vZGVdO1xuICB9XG5cbiAgbG9hZFVzZXIoKSB7XG4gICAgLy9cbiAgICB0aGlzLmxvYWROYW1lQW5kSGVhZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2FkRmlyc3RQbGF5ZXJUaW1lKCkge1xuICAgIHRoaXMubV9maXJzdFBsYXllclRpbWUgPSBOdW1iZXIoXG4gICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5GSVJTVF9QTEFZX0tFWSkgfHwgXCIwXCJcbiAgICApO1xuICAgIGlmICh0aGlzLm1fZmlyc3RQbGF5ZXJUaW1lID09IDApIHtcbiAgICAgIHRoaXMubV9maXJzdFBsYXllclRpbWUgPSBEYXRlLm5vdygpO1xuICAgICAgdGhpcy53cml0ZUZpcnN0UGxheWVyVGltZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgd3JpdGVGaXJzdFBsYXllclRpbWUoKSB7XG4gICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKFxuICAgICAgdGhpcy5GSVJTVF9QTEFZX0tFWSxcbiAgICAgIHRoaXMubV9maXJzdFBsYXllclRpbWVcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2FkVXNlckRhdGEoKSB7XG4gICAgdGhpcy5sb2FkQ29pbnMoKTtcbiAgICB0aGlzLmxvYWRQb3dlcigpO1xuICAgIHRoaXMubG9hZFVubG9ja0xldmVsKCk7XG4gICAgdGhpcy5sb2FkRmlyc3RQbGF5ZXJUaW1lKCk7XG4gICAgdGhpcy5sb2FkVW5sb2NrTW9kZSgpO1xuICAgIHRoaXMubG9hZE1vZGVBZENvdW50KCk7XG4gICAgLy9cbiAgICB0aGlzLmxvYWROYW1lQW5kSGVhZCgpO1xuICAgIHRoaXMubG9hZExldmVsQWxsVW5sb2NrRmxhZygpO1xuICB9XG5cbiAgc2V0TGFzdExvZ2luRGF0ZSgpe1xuICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZSh0aGlzLkxBU1RfTE9HSU5fREFURV9LRVksIGRhdGFfY29udHJvbC5nZXRDdXJyRGF0ZURheVN0cmluZygpKTtcbiAgfVxuXG4gIGdldExhc3RMb2dpbkRhdGUoKXtcbiAgICByZXR1cm4gTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuTEFTVF9MT0dJTl9EQVRFX0tFWSk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRNb2RlQWRDb3VudCgpIHtcbiAgICB0aGlzLm1fbW9kZUFkQ291bnQgPSB7XG4gICAgICAwOiAwLFxuICAgICAgMTogMCxcbiAgICAgIDM6IDAsXG4gICAgICA0OiAwLFxuICAgICAgNTogMCxcbiAgICAgIDY6IDAsXG4gICAgICA3OiAwLFxuICAgICAgODogMCxcbiAgICB9O1xuICAgIC8vVE9ETyDmlrDmqKHlvI/or7fnnIvov5nph4xcbiAgICBpZiAoTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuTU9ERV9BRENPVU5UX0tFWSkpIHtcbiAgICAgIGxldCBvYmplY3Q6IElHYW1lTW9kZU51bWJlck1hcCA9IEpTT04ucGFyc2UoXG4gICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLk1PREVfQURDT1VOVF9LRVkpXG4gICAgICApO1xuICAgICAgZm9yIChjb25zdCBrZXkgaW4gb2JqZWN0KSB7XG4gICAgICAgIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBrZXkpKSB7XG4gICAgICAgICAgY29uc3QgZWxlbWVudCA9IG9iamVjdFtrZXldO1xuICAgICAgICAgIHRoaXMubV9tb2RlQWRDb3VudFtrZXldID0gZWxlbWVudDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgd3JpdGVNb2RlQWRDb3VudCgpIHtcbiAgICBzZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKFxuICAgICAgdGhpcy5NT0RFX0FEQ09VTlRfS0VZLFxuICAgICAgSlNPTi5zdHJpbmdpZnkodGhpcy5tX21vZGVBZENvdW50KVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRVbmxvY2tNb2RlKCkge1xuICAgIGxldCBkYXRhU3RyOiBzdHJpbmcgPSBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UoXG4gICAgICB0aGlzLlVOTE9DS19NT0RFXG4gICAgKTtcbiAgICBpZiAoZGF0YVN0cikge1xuICAgICAgdGhpcy5tX3VubG9ja01vZGVzID0gSlNPTi5wYXJzZShkYXRhU3RyKTtcbiAgICAgIC8vIGNvbnNvbGUud2Fybih0aGlzLm1fdW5sb2NrTW9kZXMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgd3JpdGVVbmxvY2tNb2RlKCkge1xuICAgIHNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UoXG4gICAgICB0aGlzLlVOTE9DS19NT0RFLFxuICAgICAgSlNPTi5zdHJpbmdpZnkodGhpcy5tX3VubG9ja01vZGVzKVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGxvYWRVbmxvY2tMZXZlbCgpIHtcbiAgICB0aGlzLm1fdW5sb2NrTGV2ZWwgPSBOdW1iZXIoXG4gICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5VTkxPQ0tfS0VZKSB8fCAwXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgd3JpdGVVbkxvY2tMZXZlbCgpIHtcbiAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UoXG4gICAgICB0aGlzLlVOTE9DS19LRVksXG4gICAgICB0aGlzLm1fdW5sb2NrTGV2ZWxcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBsb2FkQ29pbnMoKSB7XG4gICAgdGhpcy5tX2NvaW5zID1cbiAgICAgIE51bWJlcihcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuQ09JTlNfS0VZKSB8fCAwXG4gICAgICApIHx8IHRoaXMubV9ub3JtYWxDb2lucztcbiAgfVxuXG4gIHByaXZhdGUgbG9hZFBvd2VyKCkge1xuICAgIGxldCBwb3dlclN0ciA9IE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZShcbiAgICAgIHRoaXMuUE9XRVJfS0VZXG4gICAgKTtcbiAgICBpZiAoaXNOYU4oTnVtYmVyKHBvd2VyU3RyKSkpIHtcbiAgICAgIGNvbnNvbGUuaW5mbyhcIuWIneWni+W8guW4uOW9kumbtlwiLCBwb3dlclN0cilcbiAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZSh0aGlzLlBPV0VSX0tFWSwgMCk7XG4gICAgICBwb3dlclN0ciA9IFwiMFwiXG4gICAgfVxuXG4gICAgaWYgKHBvd2VyU3RyID09PSBcIlwiIHx8IHBvd2VyU3RyID09PSBudWxsKSB0aGlzLm1fcG93ZXIgPSB0aGlzLm1fbm9ybWFsUG93ZXI7XG4gICAgZWxzZSB0aGlzLm1fcG93ZXIgPSBOdW1iZXIocG93ZXJTdHIpO1xuICAgIC8v5L2T5Yqb5oGi5aSNXG4gICAgdGhpcy5vblBvd2VyVGltZXJSZXNldCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB3cml0ZUNvaW5zKCkge1xuICAgIC8vXG4gICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuQ09JTlNfS0VZLCB0aGlzLm1fY29pbnMpO1xuICB9XG5cbiAgcHJpdmF0ZSB3cml0ZVBvd2VyKGlzUmVzZXQ6IGJvb2xlYW4pIHtcbiAgICAvL1xuICAgIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZSh0aGlzLlBPV0VSX0tFWSwgdGhpcy5tX3Bvd2VyKTtcbiAgICBsZXQgbmlsID0gc2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLlBPV0VSX1RJTUVfS0VZKTtcbiAgICBpZiAoaXNSZXNldCB8fCAhbmlsKSB7XG4gICAgICBsZXQgZGF0ZU5vdyA9IERhdGUubm93KCk7XG4gICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UoXG4gICAgICAgIHRoaXMuUE9XRVJfVElNRV9LRVksXG4gICAgICAgIGRhdGVOb3dcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsb2FkTmFtZUFuZEhlYWQoKSB7XG4gICAgLy9cbiAgICAvLyByZXR1cm47XG4gICAgLy9cbiAgICBsZXQgY3Vyck1pbmlBcHAgPSBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKTtcbiAgICAvL1xuICAgIGxldCBmYWlsID0gKCkgPT4ge1xuICAgICAgY3Vyck1pbmlBcHAuc2hvd1RvYXN0KHsgdGl0bGU6IFwi55m75b2V5aSx6LSlXCIgfSk7XG4gICAgfTtcbiAgICAvL+W3sueZu+W9lVxuICAgIC8vIGlmICh0aGlzLm1fY3VyckxvZ2luQ29kZSkgcmV0dXJuO1xuICAgIC8v55m75b2VXG4gICAgY3Vyck1pbmlBcHAubG9naW4oe1xuICAgICAgZm9yY2U6IGZhbHNlLFxuICAgICAgc3VjY2VzczogKHJlcykgPT4ge1xuICAgICAgICAvLyB0aGlzLm1fY3VyckxvZ2luQ29kZSA9IHJlcy5jb2RlO1xuICAgICAgICAvL+aOiOadg1xuICAgICAgICBjdXJyTWluaUFwcC5hdXRob3JpemUoe1xuICAgICAgICAgIHN1Y2Nlc3M6ICgpID0+IHtcbiAgICAgICAgICAgIC8v5L+h5oGv6I635Y+WXG4gICAgICAgICAgICBjdXJyTWluaUFwcC5nZXRVc2VySW5mbyh7XG4gICAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICAvLyB0aGlzLm1fbmFtZSA9IHJlcy51c2VySW5mby5uaWNrTmFtZTtcbiAgICAgICAgICAgICAgICAvLyB0aGlzLm1faGVhZEltYWdlID0gcmVzLnVzZXJJbmZvLmF2YXRhclVybDtcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgZmFpbCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0sXG4gICAgICAgICAgZmFpbCxcbiAgICAgICAgfSk7XG4gICAgICAgIC8vIC8v6I635Y+W5ZSv5LiASURcbiAgICAgICAgLy8gaWYgKHRoaXMubV9VbmlxdWVJZCkge1xuICAgICAgICAvLyAgICAgcmV0dXJuO1xuICAgICAgICAvLyB9XG4gICAgICAgIC8vIC8vXG4gICAgICAgIC8vIGdhbWVIdHRwX21vZHVsZS5nZXRVc2VyV3hJZGVudGlmeUJ5Q29kZSh0aGlzLm1fY3VyckxvZ2luQ29kZSwgKHJlcykgPT4ge1xuICAgICAgICAvLyAgICAgY29uc29sZS5kZWJ1Zygn5oiR55qE5ZSv5LiASUQnLCByZXMpO1xuICAgICAgICAvLyAgICAgdGhpcy5tX1VuaXF1ZUlkID0gcmVzO1xuICAgICAgICAvLyAgICAgZ2FtZUh0dHBfbW9kdWxlLmdldFVzZXJXZWJJbmZvKHRoaXMubV9VbmlxdWVJZCwgKHJlcykgPT4ge1xuICAgICAgICAvLyAgICAgICAgIHRoaXMubV9jdXJXZWJVc2VySW5mbyA9IEpTT04ucGFyc2UocmVzKTtcbiAgICAgICAgLy8gICAgICAgICBjb25zb2xlLmRlYnVnKCfor7vlj5bliLDnmoTmlbDmja4nLCByZXMpO1xuICAgICAgICAvLyAgICAgICAgIHRoaXMub25XZWJJbmZvR2V0T25jZSgpO1xuICAgICAgICAvLyAgICAgfSwgcmVzMSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgdGhpcy5tX2N1cldlYlVzZXJJbmZvID0ge1xuICAgICAgICAvLyAgICAgICAgICAgICBtX2NvaW5zOiB0aGlzLm1fbm9ybWFsQ29pbnMsXG4gICAgICAgIC8vICAgICAgICAgICAgIG1fZGV2aWxDdXJyTGV2ZWw6IDAsXG4gICAgICAgIC8vICAgICAgICAgICAgIG1fc3ludGhlc2lzRXF1aXBtZW50TGlzdDogW10sXG4gICAgICAgIC8vICAgICAgICAgICAgIG1fdW5sb2NrU3RhbXA6IDAsXG4gICAgICAgIC8vICAgICAgICAgfVxuICAgICAgICAvLyAgICAgfSk7XG4gICAgICAgIC8vIH0pXG4gICAgICB9LFxuICAgICAgZmFpbCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgb25XZWJJbmZvVXBkYXRlKCkge1xuICAgIHNldEludGVydmFsKCgpID0+IHtcbiAgICAgIGlmICh0aGlzLm1fVW5pcXVlSWQgPT0gbnVsbCB8fCB0aGlzLm1fY3VyV2ViVXNlckluZm8gPT0gbnVsbCkgcmV0dXJuO1xuICAgICAgZm9yIChsZXQga2V5IGluIHRoaXMubV9jdXJXZWJVc2VySW5mbykge1xuICAgICAgICB0aGlzLm1fY3VyV2ViVXNlckluZm9ba2V5XSA9IHRoaXNba2V5XTtcbiAgICAgIH1cbiAgICAgIGNvbnNvbGUubG9nKFwi5pu05paw5pWw5o2uXCIsIHRoaXMubV9VbmlxdWVJZCwgdGhpcy5tX2N1cldlYlVzZXJJbmZvKTtcbiAgICB9LCAzZTMpO1xuICB9XG5cbiAgcHJpdmF0ZSBvbldlYkluZm9HZXRPbmNlKCkge1xuICAgIC8v5rKh5pyJ57q/5LiKXG4gICAgaWYgKHRoaXMubV9VbmlxdWVJZCA9PSBudWxsIHx8IHRoaXMubV9jdXJXZWJVc2VySW5mbyA9PSBudWxsKSByZXR1cm47XG4gICAgLy/lpoLmnpznu4/pqozph5HluIHpg73mnInvvIzlsLHor7TmmI7or7vliLDkuoZcbiAgICBpZiAodGhpcy5tX2NvaW5zICE9IHRoaXMubV9ub3JtYWxDb2lucykgcmV0dXJuO1xuICAgIGNvbnNvbGUubG9nKFwi6I635Y+W5pWw5o2uXCIsIHRoaXMubV9jdXJXZWJVc2VySW5mbyk7XG4gICAgLy9cbiAgICBmb3IgKGxldCBrZXkgaW4gdGhpcy5tX2N1cldlYlVzZXJJbmZvKSB7XG4gICAgICB0aGlzW2tleV0gPSB0aGlzLm1fY3VyV2ViVXNlckluZm9ba2V5XTtcbiAgICB9XG4gIH1cbn1cbiJdfQ==