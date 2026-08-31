
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Services/ConfigService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '0308d7WAyJDxq8vvELQmUAN', 'ConfigService');
// scripts/Game/Services/ConfigService.ts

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
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var ServicesBase_1 = require("../Base/ServicesBase");
var ConfigService = /** @class */ (function (_super) {
    __extends(ConfigService, _super);
    function ConfigService() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.serviceName = "===配置表服务";
        _this.m_sourceList = null; // 所有配置表的列表
        _this.m_newestList = null; // 最新关卡模式配置表的列表
        _this.m_shenqiList = null; // 神奇汉字模式配置表的列表
        _this.m_wangengList = null; // 玩梗消除模式配置表的列表
        _this.m_lianxianList = null; // 连线达人模式配置表的列表
        _this.m_normalLevelList = [];
        _this.m_newestLevelList = [];
        _this.m_shenqiLevelList = [];
        _this.m_wangengLevelList = [];
        _this.m_lianxianLevelList = [];
        _this.m_levelSoureList = null; // 各模式关卡的配置表列表,用以给关卡系统初始化
        _this.m_newestMSLevelList = null; // 最新关卡模式关卡的配置表列表,用以给关卡系统初始化
        _this.m_shenqiMSLevelList = null; // 神奇汉字模式关卡的配置表列表,用以给关卡系统初始化
        _this.m_wangengMSLevelList = null; // 玩梗消除模式关卡的配置表列表,用以给关卡系统初始化
        _this.m_lianxianMSLevelList = null; // 连线达人模式关卡的配置表列表,用以给关卡系统初始化
        _this.m_normalGuideList = null;
        //TODO 新模式请看这里
        _this.m_modeImgMap = {};
        _this.m_skinMap = {};
        _this.m_appleSnakeMap = {};
        return _this;
    }
    Object.defineProperty(ConfigService.prototype, "NormalLevelList", {
        get: function () {
            return this.m_normalLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "NewestLevelList", {
        get: function () {
            return this.m_newestLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "ShenqiLevelList", {
        get: function () {
            return this.m_shenqiLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "WanGengLevelList", {
        get: function () {
            return this.m_wangengLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "LianXianLevelList", {
        get: function () {
            return this.m_lianxianLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "LevelSourceList", {
        get: function () {
            return this.m_levelSoureList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "NewestMSLevelSourceList", {
        get: function () {
            return this.m_newestMSLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "ShenqiMSLevelSourceList", {
        get: function () {
            return this.m_shenqiMSLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "WangengMSLevelSourceList", {
        get: function () {
            return this.m_wangengMSLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "LianxianMSLevelSourceList", {
        get: function () {
            return this.m_lianxianMSLevelList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "NormalGuideList", {
        get: function () {
            return this.m_normalGuideList;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "ModeImgMap", {
        get: function () {
            return this.m_modeImgMap;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ConfigService.prototype, "SkinMap", {
        get: function () {
            return this.m_skinMap;
        },
        enumerable: false,
        configurable: true
    });
    ConfigService.prototype.GetSkin = function (id) {
        return this.m_skinMap[id];
    };
    Object.defineProperty(ConfigService.prototype, "AppleSnakeMap", {
        get: function () {
            return this.m_appleSnakeMap;
        },
        enumerable: false,
        configurable: true
    });
    ConfigService.prototype.GetAppleSnakeLevel = function (id) {
        return this.m_appleSnakeMap[id];
    };
    ConfigService.prototype.ServiceInit = function () {
        return __awaiter(this, void 0, Promise, function () {
            var array, index, element, arrayNewest, index, element, arrayShenQi, index, element, arrayWanGeng, index, element, arrayLianXian, index, element;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _super.prototype.ServiceInit.call(this);
                        /** 配置默认模式 */
                        this.m_sourceList = [
                            { path: "Json/NormalLevelConfig", responName: "m_normalLevelList" },
                        ];
                        this.m_levelSoureList = [
                            { mode: gameMode_json_1.GAME_MODE.NORMAL, responName: "NormalLevelList" },
                        ];
                        array = this.m_sourceList;
                        index = 0;
                        _a.label = 1;
                    case 1:
                        if (!(index < array.length)) return [3 /*break*/, 4];
                        element = array[index];
                        return [4 /*yield*/, this.LoadFun(element.path, element.responName)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        index++;
                        return [3 /*break*/, 1];
                    case 4:
                        /** 配置最新关卡 */
                        this.m_newestList = [
                            { path: "Json/NormalNewestLevelConfig", responName: "m_newestLevelList" }
                        ];
                        this.m_newestMSLevelList = [
                            { mode: gameMode_json_1.GAME_MODE.CARD_COMPOSITION, responName: "NewestLevelList" },
                        ];
                        arrayNewest = this.m_newestList;
                        index = 0;
                        _a.label = 5;
                    case 5:
                        if (!(index < arrayNewest.length)) return [3 /*break*/, 8];
                        element = arrayNewest[index];
                        return [4 /*yield*/, this.LoadFun(element.path, element.responName)];
                    case 6:
                        _a.sent();
                        _a.label = 7;
                    case 7:
                        index++;
                        return [3 /*break*/, 5];
                    case 8:
                        /** 配置神奇汉字 */
                        this.m_shenqiList = [
                            { path: "Json/NormalShenQiLevelConfig", responName: "m_shenqiLevelList" }
                        ];
                        this.m_shenqiMSLevelList = [
                            { mode: gameMode_json_1.GAME_MODE.SHENQIHANZI, responName: "ShenqiLevelList" },
                        ];
                        arrayShenQi = this.m_shenqiList;
                        index = 0;
                        _a.label = 9;
                    case 9:
                        if (!(index < arrayShenQi.length)) return [3 /*break*/, 12];
                        element = arrayShenQi[index];
                        return [4 /*yield*/, this.LoadFun(element.path, element.responName)];
                    case 10:
                        _a.sent();
                        _a.label = 11;
                    case 11:
                        index++;
                        return [3 /*break*/, 9];
                    case 12:
                        /** 配置玩梗消除 */
                        this.m_wangengList = [
                            { path: "Json/NormalWanGengLevelConfig", responName: "m_wangengLevelList" }
                        ];
                        this.m_wangengMSLevelList = [
                            { mode: gameMode_json_1.GAME_MODE.WANGENG, responName: "WanGengLevelList" },
                        ];
                        arrayWanGeng = this.m_wangengList;
                        index = 0;
                        _a.label = 13;
                    case 13:
                        if (!(index < arrayWanGeng.length)) return [3 /*break*/, 16];
                        element = arrayWanGeng[index];
                        return [4 /*yield*/, this.LoadFun(element.path, element.responName)];
                    case 14:
                        _a.sent();
                        _a.label = 15;
                    case 15:
                        index++;
                        return [3 /*break*/, 13];
                    case 16:
                        /** 配置连线达人 */
                        this.m_lianxianList = [
                            { path: "Json/NormalLianxianLevelConfig", responName: "m_lianxianLevelList" }
                        ];
                        this.m_lianxianMSLevelList = [
                            { mode: gameMode_json_1.GAME_MODE.LIANXIAN, responName: "LianXianLevelList" },
                        ];
                        arrayLianXian = this.m_lianxianList;
                        index = 0;
                        _a.label = 17;
                    case 17:
                        if (!(index < arrayLianXian.length)) return [3 /*break*/, 20];
                        element = arrayLianXian[index];
                        return [4 /*yield*/, this.LoadFun(element.path, element.responName)];
                    case 18:
                        _a.sent();
                        _a.label = 19;
                    case 19:
                        index++;
                        return [3 /*break*/, 17];
                    case 20: return [2 /*return*/];
                }
            });
        });
    };
    ConfigService.prototype.LoadFun = function (path, responName) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, new Promise(function (resolve, reject) {
                            cc.resources.load(path, function (err, asset) {
                                if (err) {
                                    reject(err);
                                    console.error("\u52A0\u8F7D\u914D\u7F6E" + path + "\u5931\u8D25", err);
                                    return;
                                }
                                _this[responName] = asset.json;
                                //this.Log("##",responName,this[responName]);
                                resolve();
                            });
                        })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return ConfigService;
}(ServicesBase_1.default));
exports.default = ConfigService;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcU2VydmljZXNcXENvbmZpZ1NlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsa0ZBQTZFO0FBQzdFLHFEQUFnRDtBQVloRDtJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQW9LQztRQW5LQyxpQkFBVyxHQUFXLFVBQVUsQ0FBQztRQUV6QixrQkFBWSxHQUFpQixJQUFJLENBQUMsQ0FBQyxXQUFXO1FBQzlDLGtCQUFZLEdBQWlCLElBQUksQ0FBQyxDQUFDLGVBQWU7UUFDbEQsa0JBQVksR0FBaUIsSUFBSSxDQUFDLENBQUMsZUFBZTtRQUNsRCxtQkFBYSxHQUFpQixJQUFJLENBQUMsQ0FBQyxlQUFlO1FBQ25ELG9CQUFjLEdBQWlCLElBQUksQ0FBQyxDQUFDLGVBQWU7UUFFcEQsdUJBQWlCLEdBQWlCLEVBQUUsQ0FBQztRQUlyQyx1QkFBaUIsR0FBaUIsRUFBRSxDQUFDO1FBSXJDLHVCQUFpQixHQUFpQixFQUFFLENBQUM7UUFJckMsd0JBQWtCLEdBQWlCLEVBQUUsQ0FBQztRQUl0Qyx5QkFBbUIsR0FBaUIsRUFBRSxDQUFDO1FBS3ZDLHNCQUFnQixHQUFpQixJQUFJLENBQUMsQ0FBQyx5QkFBeUI7UUFJaEUseUJBQW1CLEdBQWlCLElBQUksQ0FBQyxDQUFDLDRCQUE0QjtRQUl0RSx5QkFBbUIsR0FBaUIsSUFBSSxDQUFDLENBQUMsNEJBQTRCO1FBSXRFLDBCQUFvQixHQUFpQixJQUFJLENBQUMsQ0FBQyw0QkFBNEI7UUFJdkUsMkJBQXFCLEdBQWlCLElBQUksQ0FBQyxDQUFDLDRCQUE0QjtRQU14RSx1QkFBaUIsR0FBYyxJQUFJLENBQUM7UUFLNUMsY0FBYztRQUVOLGtCQUFZLEdBQXFDLEVBQUUsQ0FBQztRQUtwRCxlQUFTLEdBQXVCLEVBQUUsQ0FBQztRQVFuQyxxQkFBZSxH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QUMsVUFBVSxDQUFDLEVBQUE7O3dCQUFwRCxTQUFvRCxDQUFDOzs7d0JBSEwsS0FBSyxFQUFFLENBQUE7Ozs7OztLQUsxRDtJQUVLLCtCQUFPLEdBQWIsVUFBYyxJQUFZLEVBQUUsVUFBa0I7Ozs7OzRCQUM1QyxxQkFBTSxJQUFJLE9BQU8sQ0FBTyxVQUFDLE9BQU8sRUFBRSxNQUFNOzRCQUN0QyxFQUFFLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsVUFBQyxHQUFHLEVBQUUsS0FBbUI7Z0NBQy9DLElBQUksR0FBRyxFQUFFO29DQUNQLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQztvQ0FDWixPQUFPLENBQUMsS0FBSyxDQUFDLDZCQUFPLElBQUksaUJBQUksRUFBRSxHQUFHLENBQUMsQ0FBQztvQ0FDcEMsT0FBTztpQ0FDUjtnQ0FDRCxLQUFJLENBQUMsVUFBVSxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQztnQ0FDOUIsNkNBQTZDO2dDQUM3QyxPQUFPLEVBQUUsQ0FBQzs0QkFDWixDQUFDLENBQUMsQ0FBQzt3QkFDTCxDQUFDLENBQUMsRUFBQTs7d0JBWEYsU0FXRSxDQUFDOzs7OztLQUNKO0lBQ0gsb0JBQUM7QUFBRCxDQXBLQSxBQW9LQyxDQXBLMEMsc0JBQVksR0FvS3REIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IFNlcnZpY2VzQmFzZSBmcm9tIFwiLi4vQmFzZS9TZXJ2aWNlc0Jhc2VcIjtcbmltcG9ydCB7XG4gIElBcHBsZVNuYWtlTWFwLFxuICBJQ29uZmlnTWFwLFxuICBJR2FtZU1vZGVJbWdNYXAsXG4gIElHdWlkZU1hcCxcbiAgSUxldmVsSW5mbyxcbiAgSU5vcm1hbExldmVsU3RydWN0LFxuICBJU2tpbk1hcCxcbiAgSVNvdXJjZU1hcCxcbn0gZnJvbSBcIi4uL0ludGVyZmFjZVwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb25maWdTZXJ2aWNlIGV4dGVuZHMgU2VydmljZXNCYXNlIHtcbiAgc2VydmljZU5hbWU6IHN0cmluZyA9IFwiPT096YWN572u6KGo5pyN5YqhXCI7XG5cbiAgcHJpdmF0ZSBtX3NvdXJjZUxpc3Q6IElDb25maWdNYXBbXSA9IG51bGw7IC8vIOaJgOaciemFjee9ruihqOeahOWIl+ihqFxuICBwcml2YXRlIG1fbmV3ZXN0TGlzdDogSUNvbmZpZ01hcFtdID0gbnVsbDsgLy8g5pyA5paw5YWz5Y2h5qih5byP6YWN572u6KGo55qE5YiX6KGoXG4gIHByaXZhdGUgbV9zaGVucWlMaXN0OiBJQ29uZmlnTWFwW10gPSBudWxsOyAvLyDnpZ7lpYfmsYnlrZfmqKHlvI/phY3nva7ooajnmoTliJfooahcbiAgcHJpdmF0ZSBtX3dhbmdlbmdMaXN0OiBJQ29uZmlnTWFwW10gPSBudWxsOyAvLyDnjqnmopfmtojpmaTmqKHlvI/phY3nva7ooajnmoTliJfooahcbiAgcHJpdmF0ZSBtX2xpYW54aWFuTGlzdDogSUNvbmZpZ01hcFtdID0gbnVsbDsgLy8g6L+e57q/6L6+5Lq65qih5byP6YWN572u6KGo55qE5YiX6KGoXG5cbiAgcHJpdmF0ZSBtX25vcm1hbExldmVsTGlzdDogSUxldmVsSW5mb1tdID0gW107XG4gIHB1YmxpYyBnZXQgTm9ybWFsTGV2ZWxMaXN0KCkge1xuICAgIHJldHVybiB0aGlzLm1fbm9ybWFsTGV2ZWxMaXN0O1xuICB9XG4gIHByaXZhdGUgbV9uZXdlc3RMZXZlbExpc3Q6IElMZXZlbEluZm9bXSA9IFtdO1xuICBwdWJsaWMgZ2V0IE5ld2VzdExldmVsTGlzdCgpIHtcbiAgICByZXR1cm4gdGhpcy5tX25ld2VzdExldmVsTGlzdDtcbiAgfVxuICBwcml2YXRlIG1fc2hlbnFpTGV2ZWxMaXN0OiBJTGV2ZWxJbmZvW10gPSBbXTtcbiAgcHVibGljIGdldCBTaGVucWlMZXZlbExpc3QoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9zaGVucWlMZXZlbExpc3Q7XG4gIH1cbiAgcHJpdmF0ZSBtX3dhbmdlbmdMZXZlbExpc3Q6IElMZXZlbEluZm9bXSA9IFtdO1xuICBwdWJsaWMgZ2V0IFdhbkdlbmdMZXZlbExpc3QoKSB7XG4gICAgcmV0dXJuIHRoaXMubV93YW5nZW5nTGV2ZWxMaXN0O1xuICB9XG4gIHByaXZhdGUgbV9saWFueGlhbkxldmVsTGlzdDogSUxldmVsSW5mb1tdID0gW107XG4gIHB1YmxpYyBnZXQgTGlhblhpYW5MZXZlbExpc3QoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9saWFueGlhbkxldmVsTGlzdDtcbiAgfVxuXG4gIHByaXZhdGUgbV9sZXZlbFNvdXJlTGlzdDogSVNvdXJjZU1hcFtdID0gbnVsbDsgLy8g5ZCE5qih5byP5YWz5Y2h55qE6YWN572u6KGo5YiX6KGoLOeUqOS7pee7meWFs+WNoeezu+e7n+WIneWni+WMllxuICBwdWJsaWMgZ2V0IExldmVsU291cmNlTGlzdCgpIHtcbiAgICByZXR1cm4gdGhpcy5tX2xldmVsU291cmVMaXN0O1xuICB9XG4gIHByaXZhdGUgbV9uZXdlc3RNU0xldmVsTGlzdDogSVNvdXJjZU1hcFtdID0gbnVsbDsgLy8g5pyA5paw5YWz5Y2h5qih5byP5YWz5Y2h55qE6YWN572u6KGo5YiX6KGoLOeUqOS7pee7meWFs+WNoeezu+e7n+WIneWni+WMllxuICBwdWJsaWMgZ2V0IE5ld2VzdE1TTGV2ZWxTb3VyY2VMaXN0KCkge1xuICAgIHJldHVybiB0aGlzLm1fbmV3ZXN0TVNMZXZlbExpc3Q7XG4gIH1cbiAgcHJpdmF0ZSBtX3NoZW5xaU1TTGV2ZWxMaXN0OiBJU291cmNlTWFwW10gPSBudWxsOyAvLyDnpZ7lpYfmsYnlrZfmqKHlvI/lhbPljaHnmoTphY3nva7ooajliJfooags55So5Lul57uZ5YWz5Y2h57O757uf5Yid5aeL5YyWXG4gIHB1YmxpYyBnZXQgU2hlbnFpTVNMZXZlbFNvdXJjZUxpc3QoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9zaGVucWlNU0xldmVsTGlzdDtcbiAgfVxuICBwcml2YXRlIG1fd2FuZ2VuZ01TTGV2ZWxMaXN0OiBJU291cmNlTWFwW10gPSBudWxsOyAvLyDnjqnmopfmtojpmaTmqKHlvI/lhbPljaHnmoTphY3nva7ooajliJfooags55So5Lul57uZ5YWz5Y2h57O757uf5Yid5aeL5YyWXG4gIHB1YmxpYyBnZXQgV2FuZ2VuZ01TTGV2ZWxTb3VyY2VMaXN0KCkge1xuICAgIHJldHVybiB0aGlzLm1fd2FuZ2VuZ01TTGV2ZWxMaXN0O1xuICB9XG4gIHByaXZhdGUgbV9saWFueGlhbk1TTGV2ZWxMaXN0OiBJU291cmNlTWFwW10gPSBudWxsOyAvLyDov57nur/ovr7kurrmqKHlvI/lhbPljaHnmoTphY3nva7ooajliJfooags55So5Lul57uZ5YWz5Y2h57O757uf5Yid5aeL5YyWXG4gIHB1YmxpYyBnZXQgTGlhbnhpYW5NU0xldmVsU291cmNlTGlzdCgpIHtcbiAgICByZXR1cm4gdGhpcy5tX2xpYW54aWFuTVNMZXZlbExpc3Q7XG4gIH1cblxuXG4gIHByaXZhdGUgbV9ub3JtYWxHdWlkZUxpc3Q6IElHdWlkZU1hcCA9IG51bGw7XG4gIHB1YmxpYyBnZXQgTm9ybWFsR3VpZGVMaXN0KCkge1xuICAgIHJldHVybiB0aGlzLm1fbm9ybWFsR3VpZGVMaXN0O1xuICB9XG5cbiAgLy9UT0RPIOaWsOaooeW8j+ivt+eci+i/memHjFxuXG4gIHByaXZhdGUgbV9tb2RlSW1nTWFwOiBJR2FtZU1vZGVJbWdNYXAgPSA8SUdhbWVNb2RlSW1nTWFwPnt9O1xuICBwdWJsaWMgZ2V0IE1vZGVJbWdNYXAoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9tb2RlSW1nTWFwO1xuICB9XG5cbiAgcHJpdmF0ZSBtX3NraW5NYXA6IElTa2luTWFwID0gPElTa2luTWFwPnt9O1xuICBwdWJsaWMgZ2V0IFNraW5NYXAoKSB7XG4gICAgcmV0dXJuIHRoaXMubV9za2luTWFwO1xuICB9XG4gIHB1YmxpYyBHZXRTa2luKGlkKSB7XG4gICAgcmV0dXJuIHRoaXMubV9za2luTWFwW2lkXTtcbiAgfVxuXG4gIHByaXZhdGUgbV9hcHBsZVNuYWtlTWFwOiBJQXBwbGVTbmFrZU1hcCA9IDxJQXBwbGVTbmFrZU1hcD57fTtcbiAgcHVibGljIGdldCBBcHBsZVNuYWtlTWFwKCkge1xuICAgIHJldHVybiB0aGlzLm1fYXBwbGVTbmFrZU1hcDtcbiAgfVxuICBwdWJsaWMgR2V0QXBwbGVTbmFrZUxldmVsKGlkKSB7XG4gICAgcmV0dXJuIHRoaXMubV9hcHBsZVNuYWtlTWFwW2lkXTtcbiAgfVxuXG4gIGFzeW5jIFNlcnZpY2VJbml0KCk6IFByb21pc2U8YW55PiB7XG4gICAgc3VwZXIuU2VydmljZUluaXQoKTtcbiAgICAvKiog6YWN572u6buY6K6k5qih5byPICovXG4gICAgdGhpcy5tX3NvdXJjZUxpc3QgPSBbXG4gICAgICB7IHBhdGg6IFwiSnNvbi9Ob3JtYWxMZXZlbENvbmZpZ1wiLCByZXNwb25OYW1lOiBcIm1fbm9ybWFsTGV2ZWxMaXN0XCIgfSxcbiAgICBdO1xuICAgIHRoaXMubV9sZXZlbFNvdXJlTGlzdCA9IFtcbiAgICAgIHsgbW9kZTogR0FNRV9NT0RFLk5PUk1BTCwgcmVzcG9uTmFtZTogXCJOb3JtYWxMZXZlbExpc3RcIiB9LFxuICAgIF07XG5cbiAgICBsZXQgYXJyYXkgPSB0aGlzLm1fc291cmNlTGlzdDtcbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXkubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdO1xuXG4gICAgICBhd2FpdCB0aGlzLkxvYWRGdW4oZWxlbWVudC5wYXRoLCBlbGVtZW50LnJlc3Bvbk5hbWUpO1xuICAgIH1cbiAgICAvKiog6YWN572u5pyA5paw5YWz5Y2hICovXG4gICAgdGhpcy5tX25ld2VzdExpc3QgPSBbXG4gICAgICB7IHBhdGg6IFwiSnNvbi9Ob3JtYWxOZXdlc3RMZXZlbENvbmZpZ1wiLCByZXNwb25OYW1lOiBcIm1fbmV3ZXN0TGV2ZWxMaXN0XCIgfVxuICAgIF1cbiAgICB0aGlzLm1fbmV3ZXN0TVNMZXZlbExpc3QgPSBbXG4gICAgICB7IG1vZGU6IEdBTUVfTU9ERS5DQVJEX0NPTVBPU0lUSU9OLCByZXNwb25OYW1lOiBcIk5ld2VzdExldmVsTGlzdFwiIH0sXG4gICAgXTtcbiAgICBsZXQgYXJyYXlOZXdlc3QgPSB0aGlzLm1fbmV3ZXN0TGlzdDtcbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlOZXdlc3QubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlOZXdlc3RbaW5kZXhdO1xuXG4gICAgICBhd2FpdCB0aGlzLkxvYWRGdW4oZWxlbWVudC5wYXRoLCBlbGVtZW50LnJlc3Bvbk5hbWUpO1xuICAgIH1cbiAgICAvKiog6YWN572u56We5aWH5rGJ5a2XICovXG4gICAgdGhpcy5tX3NoZW5xaUxpc3QgPSBbXG4gICAgICB7IHBhdGg6IFwiSnNvbi9Ob3JtYWxTaGVuUWlMZXZlbENvbmZpZ1wiLCByZXNwb25OYW1lOiBcIm1fc2hlbnFpTGV2ZWxMaXN0XCIgfVxuICAgIF1cbiAgICB0aGlzLm1fc2hlbnFpTVNMZXZlbExpc3QgPSBbXG4gICAgICB7IG1vZGU6IEdBTUVfTU9ERS5TSEVOUUlIQU5aSSwgcmVzcG9uTmFtZTogXCJTaGVucWlMZXZlbExpc3RcIiB9LFxuICAgIF07XG4gICAgbGV0IGFycmF5U2hlblFpID0gdGhpcy5tX3NoZW5xaUxpc3Q7XG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGFycmF5U2hlblFpLmxlbmd0aDsgaW5kZXgrKykge1xuICAgICAgY29uc3QgZWxlbWVudCA9IGFycmF5U2hlblFpW2luZGV4XTtcblxuICAgICAgYXdhaXQgdGhpcy5Mb2FkRnVuKGVsZW1lbnQucGF0aCwgZWxlbWVudC5yZXNwb25OYW1lKTtcbiAgICB9XG4gICAgLyoqIOmFjee9rueOqeail+a2iOmZpCAqL1xuICAgIHRoaXMubV93YW5nZW5nTGlzdCA9IFtcbiAgICAgIHsgcGF0aDogXCJKc29uL05vcm1hbFdhbkdlbmdMZXZlbENvbmZpZ1wiLCByZXNwb25OYW1lOiBcIm1fd2FuZ2VuZ0xldmVsTGlzdFwiIH1cbiAgICBdXG4gICAgdGhpcy5tX3dhbmdlbmdNU0xldmVsTGlzdCA9IFtcbiAgICAgIHsgbW9kZTogR0FNRV9NT0RFLldBTkdFTkcsIHJlc3Bvbk5hbWU6IFwiV2FuR2VuZ0xldmVsTGlzdFwiIH0sXG4gICAgXTtcbiAgICBsZXQgYXJyYXlXYW5HZW5nID0gdGhpcy5tX3dhbmdlbmdMaXN0O1xuICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheVdhbkdlbmcubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlXYW5HZW5nW2luZGV4XTtcblxuICAgICAgYXdhaXQgdGhpcy5Mb2FkRnVuKGVsZW1lbnQucGF0aCwgZWxlbWVudC5yZXNwb25OYW1lKTtcbiAgICB9XG4gICAgLyoqIOmFjee9rui/nue6v+i+vuS6uiAqL1xuICAgIHRoaXMubV9saWFueGlhbkxpc3QgPSBbXG4gICAgICB7IHBhdGg6IFwiSnNvbi9Ob3JtYWxMaWFueGlhbkxldmVsQ29uZmlnXCIsIHJlc3Bvbk5hbWU6IFwibV9saWFueGlhbkxldmVsTGlzdFwiIH1cbiAgICBdXG4gICAgdGhpcy5tX2xpYW54aWFuTVNMZXZlbExpc3QgPSBbXG4gICAgICB7IG1vZGU6IEdBTUVfTU9ERS5MSUFOWElBTiwgcmVzcG9uTmFtZTogXCJMaWFuWGlhbkxldmVsTGlzdFwiIH0sXG4gICAgXTtcbiAgICBsZXQgYXJyYXlMaWFuWGlhbiA9IHRoaXMubV9saWFueGlhbkxpc3Q7XG4gICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGFycmF5TGlhblhpYW4ubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlMaWFuWGlhbltpbmRleF07XG5cbiAgICAgIGF3YWl0IHRoaXMuTG9hZEZ1bihlbGVtZW50LnBhdGgsIGVsZW1lbnQucmVzcG9uTmFtZSk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgTG9hZEZ1bihwYXRoOiBzdHJpbmcsIHJlc3Bvbk5hbWU6IHN0cmluZykge1xuICAgIGF3YWl0IG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgIGNjLnJlc291cmNlcy5sb2FkKHBhdGgsIChlcnIsIGFzc2V0OiBjYy5Kc29uQXNzZXQpID0+IHtcbiAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIGNvbnNvbGUuZXJyb3IoYOWKoOi9vemFjee9riR7cGF0aH3lpLHotKVgLCBlcnIpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzW3Jlc3Bvbk5hbWVdID0gYXNzZXQuanNvbjtcbiAgICAgICAgLy90aGlzLkxvZyhcIiMjXCIscmVzcG9uTmFtZSx0aGlzW3Jlc3Bvbk5hbWVdKTtcbiAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cbn1cbiJdfQ==