
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/gameManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c63c5oIiCRPLaC81YD0U0on', 'gameManager');
// scripts/engines/managers/gameManager.ts

"use strict";
/**
 * 游戏管理类
 */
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
var superManager_1 = require("./superManager");
var gameMode_json_1 = require("./gameContent/gameMode_json");
var gameEngine_1 = require("../gameEngine");
var data_control_1 = require("../libs/data_control");
var gameConfig_1 = require("../configs/gameConfig");
var versionNotice_1 = require("../../O1ModuleRes/frame/versionNotice");
var GameManager = /** @class */ (function (_super) {
    __extends(GameManager, _super);
    function GameManager() {
        var _this = _super.call(this) || this;
        //
        _this.className = '游戏管理';
        //
        _this.m_currGameMode = null;
        //游戏公告
        _this.m_versionNotice = null;
        //游戏公告KEY
        _this.m_VERSION_NOTICE_KEY = 'game-version-notice';
        return _this;
    }
    GameManager.prototype.loadManager = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadManager.call(this)];
                    case 1:
                        _a.sent();
                        //
                        this.m_versionNotice = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.m_VERSION_NOTICE_KEY);
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    //游戏首次进入
    GameManager.prototype.onGameRun = function () {
        //
        var currVersion = gameConfig_1.default.VERSION_NOTICE;
        //
        if (this.m_versionNotice != currVersion) {
            //
            this.m_versionNotice = currVersion;
            gameEngine_1.default.getServices().localStorageSrv.setStorage(this.m_VERSION_NOTICE_KEY, this.m_versionNotice);
            //
            this.showVersionNotice();
        }
        var tt = window['tt'];
        if (tt) {
            var options = tt.getLaunchOptionsSync();
            console.log(options.showFrom);
            console.log('启动参数', options, JSON.stringify(options));
        }
    };
    GameManager.prototype.showVersionNotice = function () {
        var _this = this;
        if (this.m_versionNotice) {
            gameEngine_1.modules().uiControlModule.showFramePrefab('preload/frame/versionNotice', null, false, function (node) {
                node.getComponent(versionNotice_1.default).setNotice(_this.m_versionNotice);
            });
        }
        // this.m_versionNotice && O1HD.getModules().uiControlModule.showDialogBox('版本公告', this.m_versionNotice);
    };
    GameManager.prototype.getVersionNotice = function () {
        return this.m_versionNotice;
    };
    GameManager.prototype.loadModeOver = function (isShowLoading) {
        if (isShowLoading === void 0) { isShowLoading = true; }
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        console.log('加载子游戏场景', this.m_currGameMode.sceneName);
                        if (!isShowLoading) return [3 /*break*/, 2];
                        return [4 /*yield*/, gameEngine_1.default.getModules().uiControlModule.showLoading()];
                    case 1:
                        _b.sent();
                        _b.label = 2;
                    case 2:
                        _a = this.m_currGameMode.sceneMode;
                        switch (_a) {
                            case gameMode_json_1.SCENE_MODE.FIRE: return [3 /*break*/, 3];
                            case gameMode_json_1.SCENE_MODE.PREFAB: return [3 /*break*/, 5];
                        }
                        return [3 /*break*/, 6];
                    case 3: return [4 /*yield*/, new Promise(function (resolve, reject) {
                            gameEngine_1.default.loadScene(_this.m_currGameMode.sceneName, function () {
                                resolve();
                                // O1HD.getModules().uiControlModule.hideLoading();
                            });
                        })];
                    case 4:
                        _b.sent();
                        return [3 /*break*/, 7];
                    case 5:
                        {
                            this.m_currGameMode.bundle.load(this.m_currGameMode.sceneName, cc.Prefab, function (error, assets) {
                                if (error) {
                                    console.error('#55 模式对应预制体不存在或异常', _this.m_currGameMode);
                                    return;
                                }
                                _this.m_currGameMode.currScenePrefabNode = cc.instantiate(assets);
                                gameEngine_1.default.Canvas().addChild(_this.m_currGameMode.currScenePrefabNode);
                                gameEngine_1.default.getModules().uiControlModule.hideLoading();
                            });
                            return [3 /*break*/, 7];
                        }
                        _b.label = 6;
                    case 6:
                        {
                            gameEngine_1.default.getModules().uiControlModule.hideLoading();
                            console.error('#56 请指示加载模式的类型');
                            return [3 /*break*/, 7];
                        }
                        _b.label = 7;
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    //获取主场景名
    GameManager.prototype.getMainSceneNameAndLoadBundle = function () {
        //
        //
        // for (let mode of gameMode_json()) {
        //     if (mode.isMainScene) {
        //         //是场景
        //         if (mode.sceneMode == SCENE_MODE.FIRE) {
        //             this.m_currGameMode = mode;
        //             //加载子包
        //             return mode;
        //         } else {
        //             console.error('入口场景模式不允许为预制体', mode.name, mode);
        //             return null;
        //         }
        //     }
        // }
        return 'hall';
    };
    GameManager.prototype.setMainModeLoaded = function (mode) {
        this.m_currGameMode = mode;
    };
    //选择模式
    GameManager.prototype.selectMode = function (mode, isShowLoading) {
        return __awaiter(this, void 0, void 0, function () {
            var currMode, bundle;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        currMode = null;
                        //
                        currMode = gameMode_json_1.default()[mode];
                        if (currMode == null) {
                            gameEngine_1.default.getModules().uiControlModule.showMessageBox("\u656C\u8BF7\u671F\u5F85" + mode);
                            return [2 /*return*/];
                        }
                        this.m_currGameMode = currMode;
                        //
                        //在其他地方已经加载子包
                        if (currMode.bundle == null) {
                            console.debug('子包是否已加载', currMode.name, cc.assetManager.bundles.get(currMode.name) != null);
                            bundle = cc.assetManager.bundles.get(currMode.name);
                            if (bundle) {
                                currMode.bundle = bundle;
                            }
                        }
                        if (!(currMode.bundle == null)) return [3 /*break*/, 2];
                        console.log('显示进度');
                        // O1HD.getModules().uiControlModule.showLoading();
                        console.log('进度显示完', currMode, mode);
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                cc.assetManager.loadBundle(currMode.name, function (err, bundle) { return __awaiter(_this, void 0, void 0, function () {
                                    return __generator(this, function (_a) {
                                        switch (_a.label) {
                                            case 0:
                                                // O1HD.getModules().uiControlModule.hideLoading();
                                                if (err) {
                                                    console.error('游戏子包不存在', mode);
                                                    return [2 /*return*/];
                                                }
                                                currMode.bundle = bundle;
                                                gameEngine_1.managers().soundMgr.addOneSoundBundle(currMode.name, bundle);
                                                return [4 /*yield*/, this.loadModeOver(isShowLoading)];
                                            case 1:
                                                _a.sent();
                                                resolve();
                                                return [2 /*return*/];
                                        }
                                    });
                                }); });
                            })];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2: 
                    //
                    return [4 /*yield*/, this.loadModeOver(isShowLoading)];
                    case 3:
                        //
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    GameManager.prototype.getCurrMode = function () {
        return this.m_currGameMode;
    };
    GameManager.prototype.getCurrModeNeedPower = function () {
        var type = this.m_currGameMode.type;
        return this.getModeNeedPower(type);
    };
    GameManager.prototype.getModeNeedPower = function (mode) {
        //TODO:获取对应体力 对照oss根据type映射
        return 0;
    };
    GameManager.prototype.getModeInfo = function (mode) {
        var md = gameMode_json_1.default()[mode];
        if (md && md.lookVideCount > 0) {
            md.currLookedVideoCount =
                Number(gameEngine_1.default.getServices().localStorageSrv.getStorage("mode-looked-" + md.type) || '');
            md.lookVideoUnlockDate =
                gameEngine_1.default.getServices().localStorageSrv.getStorage("mode-looked-date-" + md.type) || '';
            //
        }
        return md;
    };
    GameManager.prototype.addModeLookCount = function (mode) {
        var md = gameMode_json_1.default()[mode];
        if (md.lookVideCount > 0) {
            md.currLookedVideoCount++;
            gameEngine_1.default.getServices().localStorageSrv.setStorage("mode-looked-" + md.type, md.currLookedVideoCount);
            gameEngine_1.default.getServices().localStorageSrv.setStorage("mode-looked-date-" + md.type, data_control_1.default.getCurrDateDayString());
        }
    };
    //返回大厅
    GameManager.prototype.returnMainScene = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, gameEngine_1.default.getModules().uiControlModule.showLoading()];
                    case 1:
                        _b.sent();
                        _a = this.m_currGameMode.sceneMode;
                        switch (_a) {
                            case gameMode_json_1.SCENE_MODE.PREFAB: return [3 /*break*/, 2];
                            case gameMode_json_1.SCENE_MODE.FIRE: return [3 /*break*/, 3];
                        }
                        return [3 /*break*/, 5];
                    case 2:
                        {
                            if (this.m_currGameMode.currScenePrefabNode && this.m_currGameMode.currScenePrefabNode.isValid) {
                                this.m_currGameMode.currScenePrefabNode.destroy();
                            }
                            this.m_currGameMode.currScenePrefabNode = null;
                            //
                            gameEngine_1.default.getModules().uiControlModule.hideLoading();
                            return [3 /*break*/, 5];
                        }
                        _b.label = 3;
                    case 3: 
                    //
                    return [4 /*yield*/, new Promise(function (resolve, reject) {
                            gameEngine_1.default.loadScene('loading', resolve);
                        })];
                    case 4:
                        //
                        _b.sent();
                        gameEngine_1.default.getModules().uiControlModule.hideLoading();
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    return GameManager;
}(superManager_1.default));
exports.default = GameManager;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXGdhbWVNYW5hZ2VyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7R0FFRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRUgsK0NBQTBDO0FBQzFDLDZEQUFtRjtBQUNuRiw0Q0FBd0Q7QUFDeEQscURBQWdEO0FBQ2hELG9EQUErQztBQUMvQyx1RUFBa0U7QUF1QmxFO0lBQXlDLCtCQUFZO0lBV2pEO1FBQUEsWUFDSSxpQkFBTyxTQUNWO1FBWkQsRUFBRTtRQUNGLGVBQVMsR0FBVyxNQUFNLENBQUM7UUFDM0IsRUFBRTtRQUNNLG9CQUFjLEdBQW1CLElBQUksQ0FBQztRQUM5QyxNQUFNO1FBQ0UscUJBQWUsR0FBVyxJQUFJLENBQUM7UUFDdkMsU0FBUztRQUNRLDBCQUFvQixHQUFXLHFCQUFxQixDQUFDOztJQUt0RSxDQUFDO0lBRUssaUNBQVcsR0FBakI7dUNBQXFCLE9BQU87Ozs0QkFDeEIscUJBQU0saUJBQU0sV0FBVyxXQUFFLEVBQUE7O3dCQUF6QixTQUF5QixDQUFDO3dCQUMxQixFQUFFO3dCQUNGLElBQUksQ0FBQyxlQUFlLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxlQUFlLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDO3dCQUNoRyxzQkFBTyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUM7Ozs7S0FDNUI7SUFFRCxRQUFRO0lBQ1IsK0JBQVMsR0FBVDtRQUNJLEVBQUU7UUFDRixJQUFJLFdBQVcsR0FBRyxvQkFBVSxDQUFDLGNBQWMsQ0FBQztRQUM1QyxFQUFFO1FBQ0YsSUFBSSxJQUFJLENBQUMsZUFBZSxJQUFJLFdBQVcsRUFBRTtZQUNyQyxFQUFFO1lBQ0YsSUFBSSxDQUFDLGVBQWUsR0FBRyxXQUFXLENBQUM7WUFDbkMsb0JBQUksQ0FBQyxXQUFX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O3dCQUNGLFNBRUUsQ0FBQzt3QkFDSCxvQkFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDLGVBQWUsQ0FBQyxXQUFXLEVBQUUsQ0FBQzt3QkFDaEQsd0JBQU07Ozs7O0tBR2pCO0lBQ0wsa0JBQUM7QUFBRCxDQTNOQSxBQTJOQyxDQTNOd0Msc0JBQVksR0EyTnBEIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiDmuLjmiI/nrqHnkIbnsbtcbiAqL1xuXG5pbXBvcnQgc3VwZXJNYW5hZ2VyIGZyb20gXCIuL3N1cGVyTWFuYWdlclwiO1xuaW1wb3J0IGdhbWVNb2RlX2pzb24sIHsgR0FNRV9NT0RFLCBTQ0VORV9NT0RFIH0gZnJvbSBcIi4vZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMsIG1vZHVsZXMgfSBmcm9tIFwiLi4vZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vbGlicy9kYXRhX2NvbnRyb2xcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCB2ZXJzaW9uTm90aWNlIGZyb20gXCIuLi8uLi9PMU1vZHVsZVJlcy9mcmFtZS92ZXJzaW9uTm90aWNlXCI7XG5cblxuZXhwb3J0IGludGVyZmFjZSBHYW1lTW9kZURldGFpbCB7XG4gICAgdHlwZTogR0FNRV9NT0RFO1xuICAgIG5hbWU6IHN0cmluZztcbiAgICBzY2VuZU5hbWU6IHN0cmluZztcbiAgICBzY2VuZU1vZGU6IFNDRU5FX01PREU7XG4gICAgZXhwbGFpbjogc3RyaW5nO1xuICAgIC8v55yL6KeG6aKR6Kej6ZSB5qyh5pWwXG4gICAgbG9va1ZpZGVDb3VudDogbnVtYmVyO1xuICAgIC8v5piv5ZCm5Li65Li75Zy65pmvIOS4u+WcuuaZr+S8muabv+aNomhhbGzlnLrmma/kuLpsb2FkaW5n5ZCO6L295YWlIOW/hemhu+S4uuWcuuaZryDkuI3og73kuLrpooTliLbkvZNcbiAgICBpc01haW5TY2VuZT86IGJvb2xlYW47XG4gICAgLy/lt7LnnIvop4bpopHmrKHmlbBcbiAgICBjdXJyTG9va2VkVmlkZW9Db3VudD86IG51bWJlcjtcbiAgICAvL+eci+inhumikeaXpeacn1xuICAgIGxvb2tWaWRlb1VubG9ja0RhdGU/OiBzdHJpbmc7XG4gICAgLy9cbiAgICBidW5kbGU/OiBjYy5Bc3NldE1hbmFnZXIuQnVuZGxlO1xuICAgIC8vXG4gICAgY3VyclNjZW5lUHJlZmFiTm9kZT86IGNjLk5vZGU7XG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVNYW5hZ2VyIGV4dGVuZHMgc3VwZXJNYW5hZ2VyIHtcbiAgICAvL1xuICAgIGNsYXNzTmFtZTogc3RyaW5nID0gJ+a4uOaIj+euoeeQhic7XG4gICAgLy9cbiAgICBwcml2YXRlIG1fY3VyckdhbWVNb2RlOiBHYW1lTW9kZURldGFpbCA9IG51bGw7XG4gICAgLy/muLjmiI/lhazlkYpcbiAgICBwcml2YXRlIG1fdmVyc2lvbk5vdGljZTogc3RyaW5nID0gbnVsbDtcbiAgICAvL+a4uOaIj+WFrOWRiktFWVxuICAgIHByaXZhdGUgcmVhZG9ubHkgbV9WRVJTSU9OX05PVElDRV9LRVk6IHN0cmluZyA9ICdnYW1lLXZlcnNpb24tbm90aWNlJztcblxuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKCk7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZE1hbmFnZXIoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIGF3YWl0IHN1cGVyLmxvYWRNYW5hZ2VyKCk7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMubV92ZXJzaW9uTm90aWNlID0gTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMubV9WRVJTSU9OX05PVElDRV9LRVkpO1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgfVxuXG4gICAgLy/muLjmiI/pppbmrKHov5vlhaVcbiAgICBvbkdhbWVSdW4oKSB7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBjdXJyVmVyc2lvbiA9IGdhbWVDb25maWcuVkVSU0lPTl9OT1RJQ0U7XG4gICAgICAgIC8vXG4gICAgICAgIGlmICh0aGlzLm1fdmVyc2lvbk5vdGljZSAhPSBjdXJyVmVyc2lvbikge1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMubV92ZXJzaW9uTm90aWNlID0gY3VyclZlcnNpb247XG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UodGhpcy5tX1ZFUlNJT05fTk9USUNFX0tFWSwgdGhpcy5tX3ZlcnNpb25Ob3RpY2UpO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMuc2hvd1ZlcnNpb25Ob3RpY2UoKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB0dCA9IHdpbmRvd1sndHQnXTtcbiAgICAgICAgaWYgKHR0KSB7XG4gICAgICAgICAgICBsZXQgb3B0aW9ucyA9IHR0LmdldExhdW5jaE9wdGlvbnNTeW5jKCk7XG4gICAgICAgICAgICBjb25zb2xlLmxvZyhvcHRpb25zLnNob3dGcm9tKTtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCflkK/liqjlj4LmlbAnLCBvcHRpb25zLCBKU09OLnN0cmluZ2lmeShvcHRpb25zKSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzaG93VmVyc2lvbk5vdGljZSgpIHtcbiAgICAgICAgaWYgKHRoaXMubV92ZXJzaW9uTm90aWNlKSB7XG4gICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9mcmFtZS92ZXJzaW9uTm90aWNlJywgbnVsbCwgZmFsc2UsIG5vZGUgPT4ge1xuICAgICAgICAgICAgICAgIG5vZGUuZ2V0Q29tcG9uZW50KHZlcnNpb25Ob3RpY2UpLnNldE5vdGljZSh0aGlzLm1fdmVyc2lvbk5vdGljZSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICAvLyB0aGlzLm1fdmVyc2lvbk5vdGljZSAmJiBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0RpYWxvZ0JveCgn54mI5pys5YWs5ZGKJywgdGhpcy5tX3ZlcnNpb25Ob3RpY2UpO1xuICAgIH1cblxuICAgIGdldFZlcnNpb25Ob3RpY2UoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fdmVyc2lvbk5vdGljZTtcbiAgICB9XG5cbiAgICBhc3luYyBsb2FkTW9kZU92ZXIoaXNTaG93TG9hZGluZzpib29sZWFuID0gdHJ1ZSkge1xuICAgICAgICBjb25zb2xlLmxvZygn5Yqg6L295a2Q5ri45oiP5Zy65pmvJywgdGhpcy5tX2N1cnJHYW1lTW9kZS5zY2VuZU5hbWUpO1xuICAgICAgICBpZihpc1Nob3dMb2FkaW5nKXtcbiAgICAgICAgICAgIGF3YWl0IE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TG9hZGluZygpO1xuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIHN3aXRjaCAodGhpcy5tX2N1cnJHYW1lTW9kZS5zY2VuZU1vZGUpIHtcbiAgICAgICAgICAgIGNhc2UgU0NFTkVfTU9ERS5GSVJFOiB7XG4gICAgICAgICAgICAgICAgYXdhaXQgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBPMUhELmxvYWRTY2VuZSh0aGlzLm1fY3VyckdhbWVNb2RlLnNjZW5lTmFtZSwgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBTQ0VORV9NT0RFLlBSRUZBQjoge1xuICAgICAgICAgICAgICAgIHRoaXMubV9jdXJyR2FtZU1vZGUuYnVuZGxlLmxvYWQodGhpcy5tX2N1cnJHYW1lTW9kZS5zY2VuZU5hbWUsIGNjLlByZWZhYiwgKGVycm9yLCBhc3NldHM6IGNjLlByZWZhYikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAoZXJyb3IpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM1NSDmqKHlvI/lr7nlupTpooTliLbkvZPkuI3lrZjlnKjmiJblvILluLgnLCB0aGlzLm1fY3VyckdhbWVNb2RlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fY3VyckdhbWVNb2RlLmN1cnJTY2VuZVByZWZhYk5vZGUgPSBjYy5pbnN0YW50aWF0ZShhc3NldHMpO1xuICAgICAgICAgICAgICAgICAgICBPMUhELkNhbnZhcygpLmFkZENoaWxkKHRoaXMubV9jdXJyR2FtZU1vZGUuY3VyclNjZW5lUHJlZmFiTm9kZSk7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5oaWRlTG9hZGluZygpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDoge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5oaWRlTG9hZGluZygpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM1NiDor7fmjIfnpLrliqDovb3mqKHlvI/nmoTnsbvlnosnKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8v6I635Y+W5Li75Zy65pmv5ZCNXG4gICAgZ2V0TWFpblNjZW5lTmFtZUFuZExvYWRCdW5kbGUoKTogc3RyaW5nIHwgR2FtZU1vZGVEZXRhaWwge1xuICAgICAgICAvL1xuICAgICAgICAvL1xuICAgICAgICAvLyBmb3IgKGxldCBtb2RlIG9mIGdhbWVNb2RlX2pzb24oKSkge1xuICAgICAgICAvLyAgICAgaWYgKG1vZGUuaXNNYWluU2NlbmUpIHtcbiAgICAgICAgLy8gICAgICAgICAvL+aYr+WcuuaZr1xuICAgICAgICAvLyAgICAgICAgIGlmIChtb2RlLnNjZW5lTW9kZSA9PSBTQ0VORV9NT0RFLkZJUkUpIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgdGhpcy5tX2N1cnJHYW1lTW9kZSA9IG1vZGU7XG4gICAgICAgIC8vICAgICAgICAgICAgIC8v5Yqg6L295a2Q5YyFXG4gICAgICAgIC8vICAgICAgICAgICAgIHJldHVybiBtb2RlO1xuICAgICAgICAvLyAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ+WFpeWPo+WcuuaZr+aooeW8j+S4jeWFgeiuuOS4uumihOWItuS9kycsIG1vZGUubmFtZSwgbW9kZSk7XG4gICAgICAgIC8vICAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuICAgICAgICByZXR1cm4gJ2hhbGwnO1xuICAgIH1cblxuICAgIHNldE1haW5Nb2RlTG9hZGVkKG1vZGU6IEdhbWVNb2RlRGV0YWlsKSB7XG4gICAgICAgIHRoaXMubV9jdXJyR2FtZU1vZGUgPSBtb2RlO1xuICAgIH1cblxuICAgIC8v6YCJ5oup5qih5byPXG4gICAgYXN5bmMgc2VsZWN0TW9kZShtb2RlOiBHQU1FX01PREUsaXNTaG93TG9hZGluZzpib29sZWFuKSB7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBjdXJyTW9kZTogR2FtZU1vZGVEZXRhaWwgPSBudWxsO1xuICAgICAgICAvL1xuICAgICAgICBjdXJyTW9kZSA9IGdhbWVNb2RlX2pzb24oKVttb2RlXTtcbiAgICAgICAgaWYgKGN1cnJNb2RlID09IG51bGwpIHtcbiAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChg5pWs6K+35pyf5b6FJHttb2RlfWApO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9jdXJyR2FtZU1vZGUgPSBjdXJyTW9kZTtcbiAgICAgICAgLy9cbiAgICAgICAgLy/lnKjlhbbku5blnLDmlrnlt7Lnu4/liqDovb3lrZDljIVcbiAgICAgICAgaWYgKGN1cnJNb2RlLmJ1bmRsZSA9PSBudWxsKSB7XG4gICAgICAgICAgICBjb25zb2xlLmRlYnVnKCflrZDljIXmmK/lkKblt7LliqDovb0nLCBjdXJyTW9kZS5uYW1lLCBjYy5hc3NldE1hbmFnZXIuYnVuZGxlcy5nZXQoY3Vyck1vZGUubmFtZSkgIT0gbnVsbCk7XG4gICAgICAgICAgICBsZXQgYnVuZGxlID0gY2MuYXNzZXRNYW5hZ2VyLmJ1bmRsZXMuZ2V0KGN1cnJNb2RlLm5hbWUpO1xuICAgICAgICAgICAgaWYgKGJ1bmRsZSkge1xuICAgICAgICAgICAgICAgIGN1cnJNb2RlLmJ1bmRsZSA9IGJ1bmRsZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoY3Vyck1vZGUuYnVuZGxlID09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCfmmL7npLrov5vluqYnKTtcbiAgICAgICAgICAgIC8vIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TG9hZGluZygpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ+i/m+W6puaYvuekuuWujCcsIGN1cnJNb2RlLCBtb2RlKTtcbiAgICAgICAgICAgIGF3YWl0IG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICBjYy5hc3NldE1hbmFnZXIubG9hZEJ1bmRsZShjdXJyTW9kZS5uYW1lLCBhc3luYyAoZXJyLCBidW5kbGU6IGNjLkFzc2V0TWFuYWdlci5CdW5kbGUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ+a4uOaIj+WtkOWMheS4jeWtmOWcqCcsIG1vZGUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGN1cnJNb2RlLmJ1bmRsZSA9IGJ1bmRsZTtcbiAgICAgICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5hZGRPbmVTb3VuZEJ1bmRsZShjdXJyTW9kZS5uYW1lLGJ1bmRsZSk7XG4gICAgICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMubG9hZE1vZGVPdmVyKGlzU2hvd0xvYWRpbmcpO1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBhd2FpdCB0aGlzLmxvYWRNb2RlT3Zlcihpc1Nob3dMb2FkaW5nKTtcbiAgICAgICAgfVxuICAgIH1cblxuXG5cbiAgICBnZXRDdXJyTW9kZSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9jdXJyR2FtZU1vZGU7XG4gICAgfVxuXG4gICAgZ2V0Q3Vyck1vZGVOZWVkUG93ZXIoKSB7XG4gICAgICAgIGxldCB7IHR5cGUgfSA9IHRoaXMubV9jdXJyR2FtZU1vZGU7XG4gICAgICAgIHJldHVybiB0aGlzLmdldE1vZGVOZWVkUG93ZXIodHlwZSk7XG4gICAgfVxuXG4gICAgZ2V0TW9kZU5lZWRQb3dlcihtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgLy9UT0RPOuiOt+WPluWvueW6lOS9k+WKmyDlr7nnhadvc3PmoLnmja50eXBl5pig5bCEXG4gICAgICAgIHJldHVybiAwO1xuICAgIH1cblxuICAgIGdldE1vZGVJbmZvKG1vZGU6IEdBTUVfTU9ERSkge1xuICAgICAgICBsZXQgbWQgPSBnYW1lTW9kZV9qc29uKClbbW9kZV07XG4gICAgICAgIGlmIChtZCAmJiBtZC5sb29rVmlkZUNvdW50ID4gMCkge1xuICAgICAgICAgICAgbWQuY3Vyckxvb2tlZFZpZGVvQ291bnQgPVxuICAgICAgICAgICAgICAgIE51bWJlcihPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UoYG1vZGUtbG9va2VkLSR7bWQudHlwZX1gKSB8fCAnJyk7XG4gICAgICAgICAgICBtZC5sb29rVmlkZW9VbmxvY2tEYXRlID1cbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UoYG1vZGUtbG9va2VkLWRhdGUtJHttZC50eXBlfWApIHx8ICcnO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbWQ7XG4gICAgfVxuXG4gICAgYWRkTW9kZUxvb2tDb3VudChtb2RlOiBHQU1FX01PREUpIHtcbiAgICAgICAgbGV0IG1kID0gZ2FtZU1vZGVfanNvbigpW21vZGVdO1xuICAgICAgICBpZiAobWQubG9va1ZpZGVDb3VudCA+IDApIHtcbiAgICAgICAgICAgIG1kLmN1cnJMb29rZWRWaWRlb0NvdW50Kys7XG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UoYG1vZGUtbG9va2VkLSR7bWQudHlwZX1gLCBtZC5jdXJyTG9va2VkVmlkZW9Db3VudCk7XG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UoYG1vZGUtbG9va2VkLWRhdGUtJHttZC50eXBlfWAsIGRhdGFfY29udHJvbC5nZXRDdXJyRGF0ZURheVN0cmluZygpKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8v6L+U5Zue5aSn5Y6FXG4gICAgYXN5bmMgcmV0dXJuTWFpblNjZW5lKCkge1xuICAgICAgICBhd2FpdCBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0xvYWRpbmcoKTtcbiAgICAgICAgLy9cbiAgICAgICAgc3dpdGNoICh0aGlzLm1fY3VyckdhbWVNb2RlLnNjZW5lTW9kZSkge1xuICAgICAgICAgICAgY2FzZSBTQ0VORV9NT0RFLlBSRUZBQjoge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLm1fY3VyckdhbWVNb2RlLmN1cnJTY2VuZVByZWZhYk5vZGUgJiYgdGhpcy5tX2N1cnJHYW1lTW9kZS5jdXJyU2NlbmVQcmVmYWJOb2RlLmlzVmFsaWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX2N1cnJHYW1lTW9kZS5jdXJyU2NlbmVQcmVmYWJOb2RlLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5tX2N1cnJHYW1lTW9kZS5jdXJyU2NlbmVQcmVmYWJOb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5oaWRlTG9hZGluZygpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBTQ0VORV9NT0RFLkZJUkU6IHtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGF3YWl0IG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5sb2FkU2NlbmUoJ2xvYWRpbmcnLCByZXNvbHZlKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn0iXX0=