
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/gameEngine.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1b48cGCTZdCZZCQRqG55qLY', 'gameEngine');
// scripts/engines/gameEngine.ts

"use strict";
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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.modules = exports.managers = exports.services = void 0;
var localStorageService_1 = require("./services/localStorageService");
var soundManager_1 = require("./managers/soundManager");
var ossService_1 = require("./services/ossService");
var miniGameService_1 = require("./services/miniGameService");
var userService_1 = require("./services/userService");
var gameManager_1 = require("./managers/gameManager");
var uiModule_1 = require("./modules/uiModule");
var gameHttpModule_1 = require("./modules/gameHttpModule");
var gameWebSocketModule_1 = require("./modules/gameWebSocketModule");
var logService_1 = require("./services/logService");
var engineConfig_1 = require("./configs/engineConfig");
var MainRoot_1 = require("../Game/MainRoot");
var ziManager_1 = require("./managers/ziManager");
var peopleArcheryManage_1 = require("./managers/peopleArcheryManage");
var CsvDataManage_1 = require("./managers/CsvDataManage");
var goldMinerManager_1 = require("./managers/goldMinerManager");
function services() {
    return O1HD.getServices();
}
exports.services = services;
function managers() {
    return O1HD.getManagers();
}
exports.managers = managers;
function modules() {
    return O1HD.getModules();
}
exports.modules = modules;
var gameEngine = /** @class */ (function () {
    function gameEngine() {
        //模块
        this.m_modules = {
            uiControlModule: new uiModule_1.default(),
            gameHttpModule: new gameHttpModule_1.default(),
            gameWebsocketModule: new gameWebSocketModule_1.default(),
        };
        //服务
        this.services = {
            localStorageSrv: new localStorageService_1.default(),
            ossSrv: new ossService_1.default(),
            miniGameSrv: new miniGameService_1.default(),
            userSrv: new userService_1.default(),
            logSrv: new logService_1.default(),
        };
        //管理
        this.managers = {
            soundMgr: new soundManager_1.default(),
            gameMgr: new gameManager_1.default(),
            ziMgr: new ziManager_1.default(),
            csvDataManager: new CsvDataManage_1.default(),
            peopleArcheryManager: new peopleArcheryManage_1.default(),
            goldMinerManager: new goldMinerManager_1.default(),
        };
        // console.log('<游戏主框架>');
        //重写部分API
        this.reDefinedApi();
    }
    gameEngine.prototype.getModules = function () {
        return this.m_modules;
    };
    gameEngine.prototype.getManagers = function () {
        return this.managers;
    };
    gameEngine.prototype.getServices = function () {
        return this.services;
    };
    gameEngine.prototype.loadAll = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: 
                    // console.log('■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■');
                    // console.log(COMPANY_COPY);
                    // console.log('@version', CODE_VERSION);
                    // console.log('@time', FRAME_TIME);
                    // console.log('@copy', COMPANY_NAME);
                    // console.log('■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■');
                    //加载
                    // const startTime = Date.now();
                    // let t = startTime;
                    // console.log('★★★★★框架载入★★★★★');
                    //模块
                    // console.log(`${LINE_SPLIT_START_LEFT}加载所有模块${LINE_SPLIT_START_RIGHT}`);
                    return [4 /*yield*/, O1HD.loadAllModules()];
                    case 1:
                        // console.log('■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■');
                        // console.log(COMPANY_COPY);
                        // console.log('@version', CODE_VERSION);
                        // console.log('@time', FRAME_TIME);
                        // console.log('@copy', COMPANY_NAME);
                        // console.log('■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■');
                        //加载
                        // const startTime = Date.now();
                        // let t = startTime;
                        // console.log('★★★★★框架载入★★★★★');
                        //模块
                        // console.log(`${LINE_SPLIT_START_LEFT}加载所有模块${LINE_SPLIT_START_RIGHT}`);
                        _a.sent();
                        // console.log(`${LINE_SPLIT_END_LEFT}所有模块已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        // t = Date.now();
                        //先加载oss服务 因为配置在里面
                        // console.log(`${LINE_SPLIT_START_LEFT}加载OSS服务${LINE_SPLIT_START_RIGHT}`);
                        return [4 /*yield*/, this.getServices().ossSrv.loadService()];
                    case 2:
                        // console.log(`${LINE_SPLIT_END_LEFT}所有模块已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        // t = Date.now();
                        //先加载oss服务 因为配置在里面
                        // console.log(`${LINE_SPLIT_START_LEFT}加载OSS服务${LINE_SPLIT_START_RIGHT}`);
                        _a.sent();
                        // console.log(`${LINE_SPLIT_END_LEFT}OSS服务已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        return [4 /*yield*/, this.getServices().ossSrv.onLoadedService()];
                    case 3:
                        // console.log(`${LINE_SPLIT_END_LEFT}OSS服务已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        _a.sent();
                        // t = Date.now();
                        //服务
                        // console.log(`${LINE_SPLIT_START_LEFT}加载所有服务${LINE_SPLIT_START_RIGHT}`);
                        return [4 /*yield*/, this.loadServices()];
                    case 4:
                        // t = Date.now();
                        //服务
                        // console.log(`${LINE_SPLIT_START_LEFT}加载所有服务${LINE_SPLIT_START_RIGHT}`);
                        _a.sent();
                        // console.log(`${LINE_SPLIT_END_LEFT}所有服务已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        // t = Date.now();
                        //管理
                        // console.log(`${LINE_SPLIT_START_LEFT}加载所有管理${LINE_SPLIT_START_RIGHT}`);
                        return [4 /*yield*/, this.loadManagers()];
                    case 5:
                        // console.log(`${LINE_SPLIT_END_LEFT}所有服务已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        // t = Date.now();
                        //管理
                        // console.log(`${LINE_SPLIT_START_LEFT}加载所有管理${LINE_SPLIT_START_RIGHT}`);
                        _a.sent();
                        // console.log(`${LINE_SPLIT_END_LEFT}所有管理已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        // t = Date.now();
                        // console.log('★★★★★框架完毕★★★★★', Date.now() - startTime, 'ms (总耗时)');
                        return [4 /*yield*/, MainRoot_1.default.GameInit()];
                    case 6:
                        // console.log(`${LINE_SPLIT_END_LEFT}所有管理已载${LINE_SPLIT_END_RIGHT}`, Date.now() - t, 'ms');
                        // t = Date.now();
                        // console.log('★★★★★框架完毕★★★★★', Date.now() - startTime, 'ms (总耗时)');
                        _a.sent();
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    gameEngine.prototype.emit = function (event) {
        var _a;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        (_a = this.Canvas()).emit.apply(_a, __spreadArrays([event], args));
    };
    gameEngine.prototype.on = function (event, callback, target) {
        this.Canvas().on(event, callback, target);
    };
    gameEngine.prototype.off = function (event, callBack, target) {
        this.Canvas().off(event, callBack, target);
    };
    gameEngine.prototype.once = function (event, callback) {
        var _a;
        var args = [];
        for (var _i = 2; _i < arguments.length; _i++) {
            args[_i - 2] = arguments[_i];
        }
        (_a = this.Canvas()).once.apply(_a, __spreadArrays([event, callback], args));
    };
    /**
     * return {cc.Component} 当前场景画布挂载的脚本
     * */
    gameEngine.prototype.Component = function () {
        return this.Canvas().getComponent(cc.Component);
    };
    /**
     * @return {cc.Node} 当前场景的画布节点
     * */
    gameEngine.prototype.Canvas = function () {
        return cc.find('Canvas');
    };
    /**
     * 释放没使用资源
     */
    gameEngine.prototype.releaseUnusedAssets = function () {
        try {
            //@ts-ignore
            cc.resources.releaseUnusedAssets();
        }
        catch (e) {
            console.warn('#498 警告 res unused release', e);
        }
    };
    //切换场景
    gameEngine.prototype.changeScene = function (sceneName, successCallback) {
        this.loadScene(sceneName, successCallback);
    };
    //加载并切换场景
    gameEngine.prototype.loadScene = function (sceneName, successCallback) {
        var _this = this;
        // console.error("更换场景")
        O1HD.emit(engineConfig_1.GameEvent.CHANGE_SCENE_BEFORE);
        cc.director.loadScene(sceneName, function () {
            O1HD.emit(engineConfig_1.GameEvent.CHANGE_SCENE_AFTER);
            _this.services && _this.services.miniGameSrv.getAppApiInstance && _this.services.miniGameSrv.getAppApiInstance() && _this.services.miniGameSrv.getAppApiInstance().WidgetfullScreen && _this.services.miniGameSrv.getAppApiInstance().WidgetfullScreen(); //屏幕适配
            successCallback && successCallback();
        });
    };
    gameEngine.prototype.loadAllModules = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, _i, key, _c, _d, _e, key;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        _a = [];
                        for (_b in this.m_modules)
                            _a.push(_b);
                        _i = 0;
                        _f.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        key = _a[_i];
                        return [4 /*yield*/, this.m_modules[key].preLoadModules()];
                    case 2:
                        _f.sent();
                        _f.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4:
                        _c = [];
                        for (_d in this.m_modules)
                            _c.push(_d);
                        _e = 0;
                        _f.label = 5;
                    case 5:
                        if (!(_e < _c.length)) return [3 /*break*/, 9];
                        key = _c[_e];
                        return [4 /*yield*/, this.m_modules[key].loadModule()];
                    case 6:
                        _f.sent();
                        return [4 /*yield*/, this.m_modules[key].onLoadedModule()];
                    case 7:
                        _f.sent();
                        _f.label = 8;
                    case 8:
                        _e++;
                        return [3 /*break*/, 5];
                    case 9: return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    gameEngine.prototype.reDefinedApi = function () {
    };
    gameEngine.prototype.loadManagers = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, _i, k, mgr;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = [];
                        for (_b in this.managers)
                            _a.push(_b);
                        _i = 0;
                        _c.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        k = _a[_i];
                        mgr = this.managers[k];
                        return [4 /*yield*/, mgr.loadManager()];
                    case 2:
                        _c.sent();
                        return [4 /*yield*/, mgr.onLoadedManager()];
                    case 3:
                        _c.sent();
                        _c.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 1];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    gameEngine.prototype.loadServices = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, _i, k, srv;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = [];
                        for (_b in this.services)
                            _a.push(_b);
                        _i = 0;
                        _c.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        k = _a[_i];
                        srv = this.services[k];
                        if (!!srv.isLoaded()) return [3 /*break*/, 4];
                        return [4 /*yield*/, srv.loadService()];
                    case 2:
                        _c.sent();
                        return [4 /*yield*/, srv.onLoadedService()];
                    case 3:
                        _c.sent();
                        _c.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 1];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    return gameEngine;
}());
//引擎主入口
function main() {
    try {
        window['O1HD'] = new gameEngine();
        return window['O1HD'];
    }
    catch (e) {
        console.error('主引擎创建失败', e);
    }
}
var O1HD = main();
exports.default = O1HD;
// export function main() {
//     try {
//         if (null == O1HD) {
//             O1HD = new gameEngine();
//         }
//     } catch (e) {
//         console.error('游戏主引擎创建失败', e);
//     }
// }
//
// let O1HD: gameEngine = null;
//
// export default O1HD;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcZ2FtZUVuZ2luZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0Esc0VBQWlFO0FBRWpFLHdEQUFtRDtBQUNuRCxvREFBK0M7QUFDL0MsOERBQXlEO0FBQ3pELHNEQUFpRDtBQUVqRCxzREFBaUQ7QUFDakQsK0NBQTBDO0FBQzFDLDJEQUFzRDtBQUN0RCxxRUFBZ0U7QUFDaEUsb0RBQStDO0FBQy9DLHVEQUFpRDtBQUNqRCw2Q0FBd0M7QUFDeEMsa0RBQTZDO0FBQzdDLHNFQUFpRTtBQUNqRSwwREFBcUQ7QUFDckQsZ0VBQTJEO0FBMEIzRCxTQUFnQixRQUFRO0lBQ3BCLE9BQU8sSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO0FBQzlCLENBQUM7QUFGRCw0QkFFQztBQUVELFNBQWdCLFFBQVE7SUFDcEIsT0FBTyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7QUFDOUIsQ0FBQztBQUZELDRCQUVDO0FBRUQsU0FBZ0IsT0FBTztJQUNuQixPQUFPLElBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQztBQUM3QixDQUFDO0FBRkQsMEJBRUM7QUFFRDtJQUtJO1FBQ0ksSUFBSTtRQUNKLElBQUksQ0FBQyxTQUFTLEdBQUc7WUFDYixlQUFlLEVBQUUsSUFBSSxrQkFBUSxFQUFFO1lBQy9CLGNBQWMsRUFBRSxJQUFJLHdCQUFjLEVBQUU7WUFDcEMsbUJBQW1CLEVBQUUsSUFBSSw2QkFBbUIsRUFBRTtTQUNqRCxDQUFDO1FBQ0YsSUFBSTtRQUNKLElBQUksQ0FBQyxRQUFRLEdBQUc7WUFDWixlQUFlLEVBQUUsSUFBSSw2QkFBbUIsRUFBRTtZQUMxQyxNQUFNLEVBQUUsSUFBSSxvQkFBVSxFQUFFO1lBQ3hCLFdBQVcsRUFBRSxJQUFJLHlCQUFlLEVBQUU7WUFDbEMsT0FBTyxFQUFFLElBQUkscUJBQVcsRUFBRTtZQUMxQixNQUFNLEVBQUUsSUFBSSxvQkFBVSxFQUFFO1NBQzNCLENBQUE7UUFDRCxJQUFJO1FBQ0osSUFBSSxDQUFDLFFBQVEsR0FBRztZQUNaLFFBQVEsRUFBRSxJQUFJLHNCQUFZLEVBQUU7WUFDNUIsT0FBTyxFQUFFLElBQUkscUJBQVcsRUFBRTtZQUMxQixLQUFLLEVBQUMsSUFBSSxtQkFBUyxFQUFFO1lBQ3JCLGNBQWMsRUFBQyxJQUFJLHVCQUFhLEVBQUU7WUFDbEMsb0JBQW9CLEVBQUMsSUFBSSw2QkFBbUIsRUFBRTtZQUM5QyxnQkFBZ0IsRUFBQyxJQUFJLDBCQUFnQixFQUFFO1NBQzFDLENBQUE7UUFDRCwwQkFBMEI7UUFDMUIsU0FBUztRQUNULElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBRUQsK0JBQVUsR0FBVjtRQUNJLE9BQU8sSUFBSSxDQUFDLFNBQVMsQ0FBQztJQUMxQixDQUFDO0lBRUQsZ0NBQVcsR0FBWDtRQUNJLE9BQU8sSUFBSSxDQUFDLFFBQVEsQ0FBQztJQUN6QixDQUFDO0lBRUQsZ0NBQVcsR0FBWDtRQUNJLE9BQU8sSUFBSSxDQUFDLFFBQVEsQ0FBQztJQUN6QixDQUFDO0lBRUssNEJBQU8sR0FBYjt1Q0FBaUIsT0FBTzs7OztvQkFDcEIseURBQXlEO29CQUN6RCw2QkFBNkI7b0JBQzdCLHlDQUF5QztvQkFDekMsb0NBQW9DO29CQUNwQyxzQ0FBc0M7b0JBQ3RDLHlEQUF5RDtvQkFFekQsSUFBSTtvQkFDSixnQ0FBZ0M7b0JBQ2hDLHFCQUFxQjtvQkFDckIsaUNBQWlDO29CQUVqQyxJQUFJO29CQUNKLDBFQUEwRTtvQkFDMUUscUJBQU0sSUFBSSxDQUFDLGNBQWMsRUFBRSxFQUFBOzt3QkFkM0IseURBQXlEO3dCQUN6RCw2QkFBNkI7d0JBQzdCLHlDQUF5Qzt3QkFDekMsb0NBQW9DO3dCQUNwQyxzQ0FBc0M7d0JBQ3RDLHlEQUF5RDt3QkFFekQsSUFBSTt3QkFDSixnQ0FBZ0M7d0JBQ2hDLHFCQUFxQjt3QkFDckIsaUNBQWlDO3dCQUVqQyxJQUFJO3dCQUNKLDBFQUEwRTt3QkFDMUUsU0FBMkIsQ0FBQzt3QkFDNUIsNEZBQTRGO3dCQUM1RixrQkFBa0I7d0JBRWxCLGtCQUFrQjt3QkFDbEIsMkVBQTJFO3dCQUMzRSxxQkFBTSxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRSxFQUFBOzt3QkFMN0MsNEZBQTRGO3dCQUM1RixrQkFBa0I7d0JBRWxCLGtCQUFrQjt3QkFDbEIsMkVBQTJFO3dCQUMzRSxTQUE2QyxDQUFDO3dCQUM5Qyw2RkFBNkY7d0JBQzdGLHFCQUFNLElBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxNQUFNLENBQUMsZUFBZSxFQUFFLEVBQUE7O3dCQURqRCw2RkFBNkY7d0JBQzdGLFNBQWlELENBQUM7d0JBQ2xELGtCQUFrQjt3QkFFbEIsSUFBSTt3QkFDSiwwRUFBMEU7d0JBQzFFLHFCQUFNLElBQUksQ0FBQyxZQUFZLEVBQUUsRUFBQTs7d0JBSnpCLGtCQUFrQjt3QkFFbEIsSUFBSTt3QkFDSiwwRUFBMEU7d0JBQzFFLFNBQXlCLENBQUM7d0JBQzFCLDRGQUE0Rjt3QkFDNUYsa0JBQWtCO3dCQUVsQixJQUFJO3dCQUNKLDBFQUEwRTt3QkFDMUUscUJBQU0sSUFBSSxDQUFDLFlBQVksRUFBRSxFQUFBOzt3QkFMekIsNEZBQTRGO3dCQUM1RixrQkFBa0I7d0JBRWxCLElBQUk7d0JBQ0osMEVBQTBFO3dCQUMxRSxTQUF5QixDQUFDO3dCQUMxQiw0RkFBNEY7d0JBQzVGLGtCQUFrQjt3QkFFbEIscUVBQXFFO3dCQUNyRSxxQkFBTSxrQkFBUSxDQUFDLFFBQVEsRUFBRSxFQUFBOzt3QkFKekIsNEZBQTRGO3dCQUM1RixrQkFBa0I7d0JBRWxCLHFFQUFxRTt3QkFDckUsU0FBeUIsQ0FBQzt3QkFDMUIsc0JBQU8sT0FBTyxDQUFDLE9BQU8sRUFBRSxFQUFDOzs7O0tBQzVCO0lBRUQseUJBQUksR0FBSixVQUFLLEtBQWE7O1FBQUUsY0FBTzthQUFQLFVBQU8sRUFBUCxxQkFBTyxFQUFQLElBQU87WUFBUCw2QkFBTzs7UUFDdkIsQ0FBQSxLQUFBLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQSxDQUFDLElBQUksMkJBQUMsS0FBSyxHQUFLLElBQUksR0FBRTtJQUN2QyxDQUFDO0lBR0QsdUJBQUUsR0FBRixVQUFHLEtBQWEsRUFBRSxRQUFrQyxFQUFFLE1BQWE7UUFDL0QsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUUsUUFBUSxFQUFFLE1BQU0sQ0FBQyxDQUFDO0lBQzlDLENBQUM7SUFFRCx3QkFBRyxHQUFILFVBQUksS0FBYSxFQUFFLFFBQTRCLEVBQUUsTUFBYTtRQUMxRCxJQUFJLENBQUMsTUFBTSxFQUFFLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBQyxRQUFRLEVBQUMsTUFBTSxDQUFDLENBQUM7SUFDN0MsQ0FBQztJQUNELHlCQUFJLEdBQUosVUFBSyxLQUFhLEVBQUUsUUFBb0I7O1FBQUUsY0FBTzthQUFQLFVBQU8sRUFBUCxxQkFBTyxFQUFQLElBQU87WUFBUCw2QkFBTzs7UUFDN0MsQ0FBQSxLQUFBLElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQSxDQUFDLElBQUksMkJBQUMsS0FBSyxFQUFFLFFBQVEsR0FBSyxJQUFJLEdBQUU7SUFDakQsQ0FBQztJQUVEOztTQUVLO0lBQ0wsOEJBQVMsR0FBVDtRQUNJLE9BQU8sSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsU0FBUyxDQUFDLENBQUM7SUFDcEQsQ0FBQztJQUVEOztTQUVLO0lBQ0wsMkJBQU0sR0FBTjtRQUNJLE9BQU8sRUFBRSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQztJQUM3QixDQUFDO0lBRUQ7O09BRUc7SUFDSCx3Q0FBbUIsR0FBbkI7UUFDSSxJQUFJO1lBQ0EsWUFBWTtZQUNaLEVBQUUsQ0FBQyxTQUFTLENBQUMsbUJBQW1CLEVBQUUsQ0FBQztTQUN0QztRQUFDLE9BQU8sQ0FBQyxFQUFFO1lBQ1IsT0FBTyxDQUFDLElBQUksQ0FBQyw0QkFBNEIsRUFBRSxDQUFDLENBQUMsQ0FBQztTQUNqRDtJQUNMLENBQUM7SUFFRCxNQUFNO0lBQ04sZ0NBQVcsR0FBWCxVQUFZLFNBQWlCLEVBQUUsZUFBNEI7UUFDdkQsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUUsZUFBZSxDQUFDLENBQUM7SUFDL0MsQ0FBQztJQUVELFNBQVM7SUFDVCw4QkFBUyxHQUFULFVBQVUsU0FBaUIsRUFBRSxlQUE0QjtRQUF6RCxpQkFRQztRQVBHLHdCQUF3QjtRQUN4QixJQUFJLENBQUMsSUFBSSxDQUFDLHdCQUFTLENBQUMsbUJBQW1CLENBQUMsQ0FBQztRQUN6QyxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUU7WUFDN0IsSUFBSSxDQUFDLElBQUksQ0FBQyx3QkFBUyxDQUFDLGtCQUFrQixDQUFDLENBQUM7WUFDeEMsS0FBSSxDQUFDLFFBQVEsSUFBSSxLQUFJLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsSUFBSSxLQUFJLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsRUFBRSxJQUFJLEtBQUksQ0FBQyxRQUFRLENBQUMsV0FBVyxDQUFDLGlCQUFpQixFQUFFLENBQUMsZ0JBQWdCLElBQUksS0FBSSxDQUFDLFFBQVEsQ0FBQyxXQUFXLENBQUMsaUJBQWlCLEVBQUUsQ0FBQyxnQkFBZ0IsRUFBRSxDQUFBLENBQUUsTUFBTTtZQUMzUCxlQUFlLElBQUksZUFBZSxFQUFFLENBQUM7UUFDekMsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRWEsbUNBQWMsR0FBNUI7Ozs7Ozs7bUNBRW9CLElBQUksQ0FBQyxTQUFTOzs7Ozs7O3dCQUMxQixxQkFBTSxJQUFJLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLGNBQWMsRUFBRSxFQUFBOzt3QkFBMUMsU0FBMEMsQ0FBQzs7Ozs7OzttQ0FHL0IsSUFBSSxDQUFDLFNBQVM7Ozs7Ozs7d0JBQzFCLHFCQUFNLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLENBQUMsVUFBVSxFQUFFLEVBQUE7O3dCQUF0QyxTQUFzQyxDQUFDO3dCQUN2QyxxQkFBTSxJQUFJLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLGNBQWMsRUFBRSxFQUFBOzt3QkFBMUMsU0FBMEMsQ0FBQzs7Ozs7NEJBRS9DLHNCQUFPLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBQzs7OztLQUM1QjtJQUVPLGlDQUFZLEdBQXBCO0lBQ0EsQ0FBQztJQUVhLGlDQUFZLEdBQTFCOzs7Ozs7O21DQUNrQixJQUFJLENBQUMsUUFBUTs7Ozs7Ozt3QkFDbkIsR0FBRyxHQUFpQixJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDO3dCQUN6QyxxQkFBTSxHQUFHLENBQUMsV0FBVyxFQUFFLEVBQUE7O3dCQUF2QixTQUF1QixDQUFDO3dCQUN4QixxQkFBTSxHQUFHLENBQUMsZUFBZSxFQUFFLEVBQUE7O3dCQUEzQixTQUEyQixDQUFDOzs7Ozs7Ozs7S0FFbkM7SUFFYSxpQ0FBWSxHQUExQjs7Ozs7OzttQ0FDa0IsSUFBSSxDQUFDLFFBQVE7Ozs7Ozs7d0JBQ25CLEdBQUcsR0FBaUIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQzs2QkFDckMsQ0FBQyxHQUFHLENBQUMsUUFBUSxFQUFFLEVBQWYsd0JBQWU7d0JBQ2YscUJBQU0sR0FBRyxDQUFDLFdBQVcsRUFBRSxFQUFBOzt3QkFBdkIsU0FBdUIsQ0FBQzt3QkFDeEIscUJBQU0sR0FBRyxDQUFDLGVBQWUsRUFBRSxFQUFBOzt3QkFBM0IsU0FBMkIsQ0FBQzs7Ozs7Ozs7O0tBR3ZDO0lBQ0wsaUJBQUM7QUFBRCxDQXBMQSxBQW9MQyxJQUFBO0FBRUQsT0FBTztBQUNQLFNBQVMsSUFBSTtJQUNULElBQUk7UUFDQSxNQUFNLENBQUMsTUFBTSxDQUFDLEdBQUcsSUFBSSxVQUFVLEVBQUUsQ0FBQztRQUNsQyxPQUFPLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQztLQUN6QjtJQUFDLE9BQU8sQ0FBQyxFQUFFO1FBQ1IsT0FBTyxDQUFDLEtBQUssQ0FBQyxTQUFTLEVBQUUsQ0FBQyxDQUFDLENBQUM7S0FDL0I7QUFDTCxDQUFDO0FBRUQsSUFBSSxJQUFJLEdBQWUsSUFBSSxFQUFFLENBQUM7QUFFOUIsa0JBQWUsSUFBSSxDQUFDO0FBRXBCLDJCQUEyQjtBQUMzQixZQUFZO0FBQ1osOEJBQThCO0FBQzlCLHVDQUF1QztBQUN2QyxZQUFZO0FBQ1osb0JBQW9CO0FBQ3BCLHlDQUF5QztBQUN6QyxRQUFRO0FBQ1IsSUFBSTtBQUNKLEVBQUU7QUFDRiwrQkFBK0I7QUFDL0IsRUFBRTtBQUNGLHVCQUF1QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBzdXBlclNlcnZpY2UgZnJvbSBcIi4vc2VydmljZXMvc3VwZXJTZXJ2aWNlXCI7XG5pbXBvcnQgbG9jYWxTdG9yYWdlU2VydmljZSBmcm9tIFwiLi9zZXJ2aWNlcy9sb2NhbFN0b3JhZ2VTZXJ2aWNlXCI7XG5pbXBvcnQgc3VwZXJNYW5hZ2VyIGZyb20gXCIuL21hbmFnZXJzL3N1cGVyTWFuYWdlclwiO1xuaW1wb3J0IHNvdW5kTWFuYWdlciBmcm9tIFwiLi9tYW5hZ2Vycy9zb3VuZE1hbmFnZXJcIjtcbmltcG9ydCBvc3NTZXJ2aWNlIGZyb20gXCIuL3NlcnZpY2VzL29zc1NlcnZpY2VcIjtcbmltcG9ydCBtaW5pR2FtZVNlcnZpY2UgZnJvbSBcIi4vc2VydmljZXMvbWluaUdhbWVTZXJ2aWNlXCI7XG5pbXBvcnQgdXNlclNlcnZpY2UgZnJvbSBcIi4vc2VydmljZXMvdXNlclNlcnZpY2VcIjtcbmltcG9ydCBnYW1lTWFuYWdlciBmcm9tIFwiLi9tYW5hZ2Vycy9nYW1lTWFuYWdlclwiO1xuaW1wb3J0IEdhbWVNYW5hZ2VyIGZyb20gXCIuL21hbmFnZXJzL2dhbWVNYW5hZ2VyXCI7XG5pbXBvcnQgdWlNb2R1bGUgZnJvbSBcIi4vbW9kdWxlcy91aU1vZHVsZVwiO1xuaW1wb3J0IEdhbWVIdHRwTW9kdWxlIGZyb20gXCIuL21vZHVsZXMvZ2FtZUh0dHBNb2R1bGVcIjtcbmltcG9ydCBnYW1lV2ViU29ja2V0TW9kdWxlIGZyb20gXCIuL21vZHVsZXMvZ2FtZVdlYlNvY2tldE1vZHVsZVwiO1xuaW1wb3J0IExvZ1NlcnZpY2UgZnJvbSBcIi4vc2VydmljZXMvbG9nU2VydmljZVwiO1xuaW1wb3J0IHtHYW1lRXZlbnR9IGZyb20gXCIuL2NvbmZpZ3MvZW5naW5lQ29uZmlnXCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uL0dhbWUvTWFpblJvb3RcIjtcbmltcG9ydCB6aU1hbmFnZXIgZnJvbSBcIi4vbWFuYWdlcnMvemlNYW5hZ2VyXCI7XG5pbXBvcnQgcGVvcGxlQXJjaGVyeU1hbmFnZSBmcm9tIFwiLi9tYW5hZ2Vycy9wZW9wbGVBcmNoZXJ5TWFuYWdlXCI7XG5pbXBvcnQgQ3N2RGF0YU1hbmFnZSBmcm9tIFwiLi9tYW5hZ2Vycy9Dc3ZEYXRhTWFuYWdlXCI7XG5pbXBvcnQgZ29sZE1pbmVyTWFuYWdlciBmcm9tIFwiLi9tYW5hZ2Vycy9nb2xkTWluZXJNYW5hZ2VyXCI7XG5cblxuaW50ZXJmYWNlIE1vZHVsZXMge1xuICAgIHVpQ29udHJvbE1vZHVsZTogdWlNb2R1bGUsXG4gICAgZ2FtZUh0dHBNb2R1bGU6IEdhbWVIdHRwTW9kdWxlLFxuICAgIGdhbWVXZWJzb2NrZXRNb2R1bGU6IGdhbWVXZWJTb2NrZXRNb2R1bGUsXG59XG5cbmludGVyZmFjZSBTZXJ2aWNlcyB7XG4gICAgbG9jYWxTdG9yYWdlU3J2OiBsb2NhbFN0b3JhZ2VTZXJ2aWNlLFxuICAgIGxvZ1NydjogTG9nU2VydmljZSxcbiAgICBvc3NTcnY6IG9zc1NlcnZpY2UsXG4gICAgbWluaUdhbWVTcnY6IG1pbmlHYW1lU2VydmljZSxcbiAgICB1c2VyU3J2OiB1c2VyU2VydmljZSxcbn1cblxuaW50ZXJmYWNlIE1hbmFnZXJzIHtcbiAgICBzb3VuZE1ncjogc291bmRNYW5hZ2VyLFxuICAgIGdhbWVNZ3I6IGdhbWVNYW5hZ2VyLFxuICAgIHppTWdyOnppTWFuYWdlcixcbiAgICBjc3ZEYXRhTWFuYWdlcjpDc3ZEYXRhTWFuYWdlLFxuICAgIHBlb3BsZUFyY2hlcnlNYW5hZ2VyOnBlb3BsZUFyY2hlcnlNYW5hZ2UsXG4gICAgZ29sZE1pbmVyTWFuYWdlcjpnb2xkTWluZXJNYW5hZ2VyLFxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2VydmljZXMoKSB7XG4gICAgcmV0dXJuIE8xSEQuZ2V0U2VydmljZXMoKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG1hbmFnZXJzKCkge1xuICAgIHJldHVybiBPMUhELmdldE1hbmFnZXJzKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtb2R1bGVzKCkge1xuICAgIHJldHVybiBPMUhELmdldE1vZHVsZXMoKTtcbn1cblxuY2xhc3MgZ2FtZUVuZ2luZSB7XG4gICAgcHJvdGVjdGVkIHNlcnZpY2VzOiBTZXJ2aWNlcztcbiAgICBwcm90ZWN0ZWQgbWFuYWdlcnM6IE1hbmFnZXJzO1xuICAgIHByb3RlY3RlZCBtX21vZHVsZXM6IE1vZHVsZXM7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgLy/mqKHlnZdcbiAgICAgICAgdGhpcy5tX21vZHVsZXMgPSB7XG4gICAgICAgICAgICB1aUNvbnRyb2xNb2R1bGU6IG5ldyB1aU1vZHVsZSgpLFxuICAgICAgICAgICAgZ2FtZUh0dHBNb2R1bGU6IG5ldyBHYW1lSHR0cE1vZHVsZSgpLFxuICAgICAgICAgICAgZ2FtZVdlYnNvY2tldE1vZHVsZTogbmV3IGdhbWVXZWJTb2NrZXRNb2R1bGUoKSxcbiAgICAgICAgfTtcbiAgICAgICAgLy/mnI3liqFcbiAgICAgICAgdGhpcy5zZXJ2aWNlcyA9IHtcbiAgICAgICAgICAgIGxvY2FsU3RvcmFnZVNydjogbmV3IGxvY2FsU3RvcmFnZVNlcnZpY2UoKSxcbiAgICAgICAgICAgIG9zc1NydjogbmV3IG9zc1NlcnZpY2UoKSxcbiAgICAgICAgICAgIG1pbmlHYW1lU3J2OiBuZXcgbWluaUdhbWVTZXJ2aWNlKCksXG4gICAgICAgICAgICB1c2VyU3J2OiBuZXcgdXNlclNlcnZpY2UoKSxcbiAgICAgICAgICAgIGxvZ1NydjogbmV3IExvZ1NlcnZpY2UoKSxcbiAgICAgICAgfVxuICAgICAgICAvL+euoeeQhlxuICAgICAgICB0aGlzLm1hbmFnZXJzID0ge1xuICAgICAgICAgICAgc291bmRNZ3I6IG5ldyBzb3VuZE1hbmFnZXIoKSxcbiAgICAgICAgICAgIGdhbWVNZ3I6IG5ldyBHYW1lTWFuYWdlcigpLFxuICAgICAgICAgICAgemlNZ3I6bmV3IHppTWFuYWdlcigpLFxuICAgICAgICAgICAgY3N2RGF0YU1hbmFnZXI6bmV3IENzdkRhdGFNYW5hZ2UoKSxcbiAgICAgICAgICAgIHBlb3BsZUFyY2hlcnlNYW5hZ2VyOm5ldyBwZW9wbGVBcmNoZXJ5TWFuYWdlKCksXG4gICAgICAgICAgICBnb2xkTWluZXJNYW5hZ2VyOm5ldyBnb2xkTWluZXJNYW5hZ2VyKCksXG4gICAgICAgIH1cbiAgICAgICAgLy8gY29uc29sZS5sb2coJzzmuLjmiI/kuLvmoYbmnrY+Jyk7XG4gICAgICAgIC8v6YeN5YaZ6YOo5YiGQVBJXG4gICAgICAgIHRoaXMucmVEZWZpbmVkQXBpKCk7XG4gICAgfVxuXG4gICAgZ2V0TW9kdWxlcygpOiBNb2R1bGVzIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubV9tb2R1bGVzO1xuICAgIH1cblxuICAgIGdldE1hbmFnZXJzKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5tYW5hZ2VycztcbiAgICB9XG5cbiAgICBnZXRTZXJ2aWNlcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc2VydmljZXM7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZEFsbCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ+KWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoCcpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhDT01QQU5ZX0NPUFkpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnQHZlcnNpb24nLCBDT0RFX1ZFUlNJT04pO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnQHRpbWUnLCBGUkFNRV9USU1FKTtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ0Bjb3B5JywgQ09NUEFOWV9OQU1FKTtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ+KWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoOKWoCcpO1xuXG4gICAgICAgIC8v5Yqg6L29XG4gICAgICAgIC8vIGNvbnN0IHN0YXJ0VGltZSA9IERhdGUubm93KCk7XG4gICAgICAgIC8vIGxldCB0ID0gc3RhcnRUaW1lO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygn4piF4piF4piF4piF4piF5qGG5p626L295YWl4piF4piF4piF4piF4piFJyk7XG5cbiAgICAgICAgLy/mqKHlnZdcbiAgICAgICAgLy8gY29uc29sZS5sb2coYCR7TElORV9TUExJVF9TVEFSVF9MRUZUfeWKoOi9veaJgOacieaooeWdlyR7TElORV9TUExJVF9TVEFSVF9SSUdIVH1gKTtcbiAgICAgICAgYXdhaXQgTzFIRC5sb2FkQWxsTW9kdWxlcygpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHtMSU5FX1NQTElUX0VORF9MRUZUfeaJgOacieaooeWdl+W3sui9vSR7TElORV9TUExJVF9FTkRfUklHSFR9YCwgRGF0ZS5ub3coKSAtIHQsICdtcycpO1xuICAgICAgICAvLyB0ID0gRGF0ZS5ub3coKTtcblxuICAgICAgICAvL+WFiOWKoOi9vW9zc+acjeWKoSDlm6DkuLrphY3nva7lnKjph4zpnaJcbiAgICAgICAgLy8gY29uc29sZS5sb2coYCR7TElORV9TUExJVF9TVEFSVF9MRUZUfeWKoOi9vU9TU+acjeWKoSR7TElORV9TUExJVF9TVEFSVF9SSUdIVH1gKTtcbiAgICAgICAgYXdhaXQgdGhpcy5nZXRTZXJ2aWNlcygpLm9zc1Nydi5sb2FkU2VydmljZSgpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHtMSU5FX1NQTElUX0VORF9MRUZUfU9TU+acjeWKoeW3sui9vSR7TElORV9TUExJVF9FTkRfUklHSFR9YCwgRGF0ZS5ub3coKSAtIHQsICdtcycpO1xuICAgICAgICBhd2FpdCB0aGlzLmdldFNlcnZpY2VzKCkub3NzU3J2Lm9uTG9hZGVkU2VydmljZSgpO1xuICAgICAgICAvLyB0ID0gRGF0ZS5ub3coKTtcblxuICAgICAgICAvL+acjeWKoVxuICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHtMSU5FX1NQTElUX1NUQVJUX0xFRlR95Yqg6L295omA5pyJ5pyN5YqhJHtMSU5FX1NQTElUX1NUQVJUX1JJR0hUfWApO1xuICAgICAgICBhd2FpdCB0aGlzLmxvYWRTZXJ2aWNlcygpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHtMSU5FX1NQTElUX0VORF9MRUZUfeaJgOacieacjeWKoeW3sui9vSR7TElORV9TUExJVF9FTkRfUklHSFR9YCwgRGF0ZS5ub3coKSAtIHQsICdtcycpO1xuICAgICAgICAvLyB0ID0gRGF0ZS5ub3coKTtcblxuICAgICAgICAvL+euoeeQhlxuICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHtMSU5FX1NQTElUX1NUQVJUX0xFRlR95Yqg6L295omA5pyJ566h55CGJHtMSU5FX1NQTElUX1NUQVJUX1JJR0hUfWApO1xuICAgICAgICBhd2FpdCB0aGlzLmxvYWRNYW5hZ2VycygpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHtMSU5FX1NQTElUX0VORF9MRUZUfeaJgOacieeuoeeQhuW3sui9vSR7TElORV9TUExJVF9FTkRfUklHSFR9YCwgRGF0ZS5ub3coKSAtIHQsICdtcycpO1xuICAgICAgICAvLyB0ID0gRGF0ZS5ub3coKTtcblxuICAgICAgICAvLyBjb25zb2xlLmxvZygn4piF4piF4piF4piF4piF5qGG5p625a6M5q+V4piF4piF4piF4piF4piFJywgRGF0ZS5ub3coKSAtIHN0YXJ0VGltZSwgJ21zICjmgLvogJfml7YpJyk7XG4gICAgICAgIGF3YWl0IG1haW5Sb290LkdhbWVJbml0KCk7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICB9XG5cbiAgICBlbWl0KGV2ZW50OiBzdHJpbmcsIC4uLmFyZ3MpIHtcbiAgICAgICAgdGhpcy5DYW52YXMoKS5lbWl0KGV2ZW50LCAuLi5hcmdzKTtcbiAgICB9XG5cblxuICAgIG9uKGV2ZW50OiBzdHJpbmcsIGNhbGxiYWNrOiAoLi4uYXJnczogYW55W10pID0+IHZvaWQsIHRhcmdldD8gOiBhbnkpIHtcbiAgICAgICAgdGhpcy5DYW52YXMoKS5vbihldmVudCwgY2FsbGJhY2ssIHRhcmdldCk7XG4gICAgfVxuXG4gICAgb2ZmKGV2ZW50OiBzdHJpbmcsIGNhbGxCYWNrPzogKC4uLnByYW0pID0+IHZvaWQsIHRhcmdldCA/OiBhbnkpIHtcbiAgICAgICAgdGhpcy5DYW52YXMoKS5vZmYoZXZlbnQsY2FsbEJhY2ssdGFyZ2V0KTtcbiAgICB9XG4gICAgb25jZShldmVudDogc3RyaW5nLCBjYWxsYmFjazogKCkgPT4gdm9pZCwgLi4uYXJncykge1xuICAgICAgICB0aGlzLkNhbnZhcygpLm9uY2UoZXZlbnQsIGNhbGxiYWNrLCAuLi5hcmdzKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiByZXR1cm4ge2NjLkNvbXBvbmVudH0g5b2T5YmN5Zy65pmv55S75biD5oyC6L2955qE6ISa5pysXG4gICAgICogKi9cbiAgICBDb21wb25lbnQoKTogY2MuQ29tcG9uZW50IHtcbiAgICAgICAgcmV0dXJuIHRoaXMuQ2FudmFzKCkuZ2V0Q29tcG9uZW50KGNjLkNvbXBvbmVudCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQHJldHVybiB7Y2MuTm9kZX0g5b2T5YmN5Zy65pmv55qE55S75biD6IqC54K5XG4gICAgICogKi9cbiAgICBDYW52YXMoKTogY2MuTm9kZSB7XG4gICAgICAgIHJldHVybiBjYy5maW5kKCdDYW52YXMnKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDph4rmlL7msqHkvb/nlKjotYTmupBcbiAgICAgKi9cbiAgICByZWxlYXNlVW51c2VkQXNzZXRzKCkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgLy9AdHMtaWdub3JlXG4gICAgICAgICAgICBjYy5yZXNvdXJjZXMucmVsZWFzZVVudXNlZEFzc2V0cygpO1xuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJyM0OTgg6K2m5ZGKIHJlcyB1bnVzZWQgcmVsZWFzZScsIGUpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy/liIfmjaLlnLrmma9cbiAgICBjaGFuZ2VTY2VuZShzY2VuZU5hbWU6IHN0cmluZywgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCkge1xuICAgICAgICB0aGlzLmxvYWRTY2VuZShzY2VuZU5hbWUsIHN1Y2Nlc3NDYWxsYmFjayk7XG4gICAgfVxuXG4gICAgLy/liqDovb3lubbliIfmjaLlnLrmma9cbiAgICBsb2FkU2NlbmUoc2NlbmVOYW1lOiBzdHJpbmcsIHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQpIHtcbiAgICAgICAgLy8gY29uc29sZS5lcnJvcihcIuabtOaNouWcuuaZr1wiKVxuICAgICAgICBPMUhELmVtaXQoR2FtZUV2ZW50LkNIQU5HRV9TQ0VORV9CRUZPUkUpO1xuICAgICAgICBjYy5kaXJlY3Rvci5sb2FkU2NlbmUoc2NlbmVOYW1lLCAoKSA9PiB7XG4gICAgICAgICAgICBPMUhELmVtaXQoR2FtZUV2ZW50LkNIQU5HRV9TQ0VORV9BRlRFUik7XG4gICAgICAgICAgICB0aGlzLnNlcnZpY2VzICYmIHRoaXMuc2VydmljZXMubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UgJiYgdGhpcy5zZXJ2aWNlcy5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpICYmIHRoaXMuc2VydmljZXMubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5XaWRnZXRmdWxsU2NyZWVuICYmIHRoaXMuc2VydmljZXMubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5XaWRnZXRmdWxsU2NyZWVuKCkgIC8v5bGP5bmV6YCC6YWNXG4gICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2sgJiYgc3VjY2Vzc0NhbGxiYWNrKCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgbG9hZEFsbE1vZHVsZXMoKSB7XG4gICAgICAgIC8v5YWI6aKE5Yqg6L29XG4gICAgICAgIGZvciAobGV0IGtleSBpbiB0aGlzLm1fbW9kdWxlcykge1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5tX21vZHVsZXNba2V5XS5wcmVMb2FkTW9kdWxlcygpO1xuICAgICAgICB9XG4gICAgICAgIC8v5YaN5Yqg6L29XG4gICAgICAgIGZvciAobGV0IGtleSBpbiB0aGlzLm1fbW9kdWxlcykge1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5tX21vZHVsZXNba2V5XS5sb2FkTW9kdWxlKCk7XG4gICAgICAgICAgICBhd2FpdCB0aGlzLm1fbW9kdWxlc1trZXldLm9uTG9hZGVkTW9kdWxlKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgcmVEZWZpbmVkQXBpKCkge1xuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgbG9hZE1hbmFnZXJzKCkge1xuICAgICAgICBmb3IgKGxldCBrIGluIHRoaXMubWFuYWdlcnMpIHtcbiAgICAgICAgICAgIGxldCBtZ3I6IHN1cGVyTWFuYWdlciA9IHRoaXMubWFuYWdlcnNba107XG4gICAgICAgICAgICBhd2FpdCBtZ3IubG9hZE1hbmFnZXIoKTtcbiAgICAgICAgICAgIGF3YWl0IG1nci5vbkxvYWRlZE1hbmFnZXIoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgbG9hZFNlcnZpY2VzKCkge1xuICAgICAgICBmb3IgKGxldCBrIGluIHRoaXMuc2VydmljZXMpIHtcbiAgICAgICAgICAgIGxldCBzcnY6IHN1cGVyU2VydmljZSA9IHRoaXMuc2VydmljZXNba107XG4gICAgICAgICAgICBpZiAoIXNydi5pc0xvYWRlZCgpKSB7XG4gICAgICAgICAgICAgICAgYXdhaXQgc3J2LmxvYWRTZXJ2aWNlKCk7XG4gICAgICAgICAgICAgICAgYXdhaXQgc3J2Lm9uTG9hZGVkU2VydmljZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxufVxuXG4vL+W8leaTjuS4u+WFpeWPo1xuZnVuY3Rpb24gbWFpbigpOiBnYW1lRW5naW5lIHtcbiAgICB0cnkge1xuICAgICAgICB3aW5kb3dbJ08xSEQnXSA9IG5ldyBnYW1lRW5naW5lKCk7XG4gICAgICAgIHJldHVybiB3aW5kb3dbJ08xSEQnXTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ+S4u+W8leaTjuWIm+W7uuWksei0pScsIGUpO1xuICAgIH1cbn1cblxubGV0IE8xSEQ6IGdhbWVFbmdpbmUgPSBtYWluKCk7XG5cbmV4cG9ydCBkZWZhdWx0IE8xSEQ7XG5cbi8vIGV4cG9ydCBmdW5jdGlvbiBtYWluKCkge1xuLy8gICAgIHRyeSB7XG4vLyAgICAgICAgIGlmIChudWxsID09IE8xSEQpIHtcbi8vICAgICAgICAgICAgIE8xSEQgPSBuZXcgZ2FtZUVuZ2luZSgpO1xuLy8gICAgICAgICB9XG4vLyAgICAgfSBjYXRjaCAoZSkge1xuLy8gICAgICAgICBjb25zb2xlLmVycm9yKCfmuLjmiI/kuLvlvJXmk47liJvlu7rlpLHotKUnLCBlKTtcbi8vICAgICB9XG4vLyB9XG4vL1xuLy8gbGV0IE8xSEQ6IGdhbWVFbmdpbmUgPSBudWxsO1xuLy9cbi8vIGV4cG9ydCBkZWZhdWx0IE8xSEQ7Il19