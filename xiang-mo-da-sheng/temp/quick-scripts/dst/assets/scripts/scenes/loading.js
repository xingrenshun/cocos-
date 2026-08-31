
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/loading.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '603a3rAJkNDyosE9QpKwHRN', 'loading');
// scripts/scenes/loading.ts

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
var gameEngine_1 = require("../engines/gameEngine");
var loadConfig_json_1 = require("./loading/loadConfig_json");
var gameConfig_1 = require("../engines/configs/gameConfig");
var logScreen_1 = require("../O1ModuleRes/frame/logScreen");
var MainRoot_1 = require("../Game/MainRoot");
var Enum_1 = require("../Game/Enum");
var CsvDataManage_1 = require("../engines/managers/CsvDataManage");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var loading = /** @class */ (function (_super) {
    __extends(loading, _super);
    function loading() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.pmPreLoadScenes = true;
        _this.pmLoadBar = null;
        _this.isShowSonBar = true;
        _this.sonLoadCount = 100;
        _this.m_allPreloadResources = [];
        return _this;
    }
    loading_1 = loading;
    loading.prototype.start = function () {
    };
    loading.prototype.onLoad = function () {
        new CsvDataManage_1.default();
        if (loading_1.isLoaded) {
            var mainSceneName = gameEngine_1.managers().gameMgr.getMainSceneNameAndLoadBundle();
            if (typeof mainSceneName === 'string') {
                this.preLoadSceneOver(mainSceneName);
            }
            else {
                this.preLoadSceneOver(mainSceneName.sceneName);
            }
        }
        else {
            //
            this.pmLoadBar.progress = 0;
            this.loadPackages();
        }
    };
    loading.prototype.onEnable = function () {
    };
    loading.prototype.loadPackages = function () {
        var _this = this;
        //
        this.loadSubpackages().then(function () {
            //
            var mainSceneName = gameEngine_1.managers().gameMgr.getMainSceneNameAndLoadBundle();
            if (typeof mainSceneName === 'string') {
                _this.preLoadSceneOver(mainSceneName);
            }
            else {
                _this.preLoadSceneOver(mainSceneName.sceneName);
            }
        });
    };
    loading.prototype.onAddLogServiceNode = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        if (gameConfig_1.default.LOG_SERVICE_OPEN &&
                            gameConfig_1.default.SCREEN_LOG_SWITCH) {
                            gameEngine_1.modules().uiControlModule.showFramePrefab('preload/frame/logScreen', gameEngine_1.default.Canvas().parent, false, function (node) {
                                gameEngine_1.services().logSrv.addScreenPrint(node.getComponent(logScreen_1.default));
                                resolve();
                            });
                        }
                        else {
                            resolve();
                        }
                    })];
            });
        });
    };
    loading.prototype.loadSubpackages = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: 
                    //
                    return [4 /*yield*/, gameEngine_1.default.loadAll()];
                    case 1:
                        //
                        _a.sent();
                        //
                        return [4 /*yield*/, this.loadAllPreloadResources()];
                    case 2:
                        //
                        _a.sent();
                        //
                        return [4 /*yield*/, this.onAddLogServiceNode()];
                    case 3:
                        //
                        _a.sent();
                        //
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    //初始化要加载的数据
    loading.prototype.initPreloadResources = function () {
        // O1HD.getManagers().soundMgr.loadSoundBundle();
        //配置
        this.m_allPreloadResources = [];
        //框架包
        this.m_allPreloadResources.push({
            resourcesType: loadConfig_json_1.RESOURCES_TYPE.BUNDLE,
            resPathOrName: gameEngine_1.modules().uiControlModule.getFrameBundlePath(),
            loadText: '加载框架资源',
            onBundleLoaded: function (bundle) {
                gameEngine_1.modules().uiControlModule.setFrameBundle(bundle);
            },
        });
        //框架资源
        this.m_allPreloadResources.push({
            resourcesType: loadConfig_json_1.RESOURCES_TYPE.ASSETS,
            resPathOrName: gameEngine_1.modules().uiControlModule.getFrameBundlePreloadResPath(),
            loadText: '加载框架资源',
            bundle: function () {
                return gameEngine_1.modules().uiControlModule.getFrameBundle();
            },
        });
        //游戏包
        this.m_allPreloadResources.push({
            resourcesType: loadConfig_json_1.RESOURCES_TYPE.BUNDLE,
            resPathOrName: gameEngine_1.modules().uiControlModule.getGameBundlePath(),
            loadText: '加载游戏公共资源',
            onBundleLoaded: function (bundle) {
                gameEngine_1.modules().uiControlModule.setGameBundle(bundle);
            },
        });
        //游戏资源
        this.m_allPreloadResources.push({
            resourcesType: loadConfig_json_1.RESOURCES_TYPE.ASSETS,
            resPathOrName: gameEngine_1.modules().uiControlModule.getGameBundlePreloadResPath(),
            loadText: '加载游戏资源',
            bundle: function () {
                return gameEngine_1.modules().uiControlModule.getGameBundle();
            },
        });
        //游戏主音效
        // this.m_allPreloadResources.push({
        //     resourcesType: RESOURCES_TYPE.BUNDLE,
        //     resPathOrName: "mainSound",
        //     loadText: "加载游戏音效",
        //     onBundleLoaded: bundle => {
        //         managers().soundMgr.addOneSoundBundle("mainSound", bundle);
        //     },
        // });
        //hall分包
        this.m_allPreloadResources.push({
            resourcesType: loadConfig_json_1.RESOURCES_TYPE.BUNDLE,
            resPathOrName: 'hall',
            loadText: '加载总场景资源',
        });
        //主场景资源
        var mainSceneBundle = gameEngine_1.managers().gameMgr.getMainSceneNameAndLoadBundle();
        if (null == mainSceneBundle) {
            console.error('#69 主场景配置错误');
        }
        //主场景 为 hall
        if (mainSceneBundle === 'hall') {
            this.m_allPreloadResources.push({
                resourcesType: loadConfig_json_1.RESOURCES_TYPE.SCENE,
                resPathOrName: mainSceneBundle,
                loadText: '加载主场景'
            });
            //否则就调用其他子包
        }
        else {
            var bundleInfo_1 = mainSceneBundle;
            //先加载子包
            this.m_allPreloadResources.push({
                resourcesType: loadConfig_json_1.RESOURCES_TYPE.BUNDLE,
                resPathOrName: bundleInfo_1.name,
                loadText: '加载场景资源',
                onBundleLoaded: function (bundle) {
                    bundleInfo_1.bundle = bundle;
                    gameEngine_1.managers().gameMgr.setMainModeLoaded(bundleInfo_1);
                }
            });
            //
            this.m_allPreloadResources.push({
                resourcesType: loadConfig_json_1.RESOURCES_TYPE.SCENE,
                resPathOrName: bundleInfo_1.sceneName,
                loadText: '加载主场景资源',
            });
        }
    };
    loading.prototype.loadAllPreloadResources = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        //
                        this.initPreloadResources();
                        //
                        return [4 /*yield*/, this.startPreloadResources()];
                    case 1:
                        //
                        _a.sent();
                        return [4 /*yield*/, gameEngine_1.default.getManagers().csvDataManager.initCsvList()];
                    case 2:
                        _a.sent();
                        //
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    //开始加载数据
    loading.prototype.startPreloadResources = function () {
        return __awaiter(this, void 0, Promise, function () {
            var length, i, time1, currLoad, startProgress, time2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        length = this.m_allPreloadResources.length;
                        i = 0;
                        _a.label = 1;
                    case 1:
                        if (!(i < length)) return [3 /*break*/, 4];
                        time1 = Date.now();
                        currLoad = this.m_allPreloadResources[i];
                        startProgress = i / length;
                        this.setLoadProgress(startProgress, currLoad.loadText);
                        //
                        return [4 /*yield*/, this.preloadOneResources(currLoad, startProgress)];
                    case 2:
                        //
                        _a.sent();
                        time2 = Date.now();
                        console.log("\u52A0\u8F7D" + currLoad.loadText + "\u8017\u65F6" + (time2 - time1));
                        _a.label = 3;
                    case 3:
                        i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    //加载一个
    loading.prototype.preloadOneResources = function (currLoad, startProgress) {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        var resourcesType = currLoad.resourcesType, resPathOrName = currLoad.resPathOrName, bundle = currLoad.bundle, onBundleLoaded = currLoad.onBundleLoaded, onComplete = currLoad.onComplete;
                        //资源类型
                        switch (resourcesType) {
                            //分包
                            case loadConfig_json_1.RESOURCES_TYPE.BUNDLE: {
                                cc.assetManager.loadBundle(resPathOrName, function (err, bundle) {
                                    onBundleLoaded && onBundleLoaded(bundle);
                                    resolve();
                                });
                                break;
                            }
                            case loadConfig_json_1.RESOURCES_TYPE.ASSETS: {
                                bundle().loadDir(resPathOrName, function (finish, total) {
                                    _this.setSonLoadProgress(finish / total, startProgress);
                                }, function (error, assets) {
                                    onComplete && onComplete(error, assets);
                                    resolve();
                                });
                                break;
                            }
                            case loadConfig_json_1.RESOURCES_TYPE.SCENE: {
                                cc.director.preloadScene(resPathOrName, function (completedCount, totalCount) {
                                    _this.setSonLoadProgress(completedCount / totalCount, startProgress);
                                }, function (error) {
                                    resolve();
                                });
                                break;
                            }
                        }
                    })];
            });
        });
    };
    loading.prototype.preLoadSceneOver = function (mainSceneName) {
        gameEngine_1.default.getManagers().gameMgr.onGameRun();
        loading_1.isLoaded = true;
        gameEngine_1.default.getServices() && gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance && gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance() && gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().WidgetfullScreen && gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().WidgetfullScreen(); //屏幕适配
        gameEngine_1.default.getManagers().peopleArcheryManager.loadConfig().then(function () {
            MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_START_PAGE);
        });
    };
    loading.prototype.setSonLoadProgress = function (progress, startProgress) {
        var length = this.m_allPreloadResources.length;
        this.setLoadProgress(startProgress + progress / length);
    };
    loading.prototype.setLoadProgress = function (progress, text) {
        // console.log(progress,"进度>>>>>>>>>")
        this.pmLoadBar.progress = progress;
    };
    loading.prototype.onBtnStart = function (e, custom) {
        if (loading_1.isLoaded) {
            gameEngine_1.managers().soundMgr.playSound("mainSound/anNiu");
            gameEngine_1.managers().soundMgr.playVibrate();
            var mode = Number(custom);
            var levelMenuPrams = {
                mode: mode
            };
            MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVELMENU, levelMenuPrams);
        }
        else {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("游戏正在加载中...");
        }
    };
    var loading_1;
    loading.isLoaded = false;
    __decorate([
        property({ displayName: '预加载场景', tooltip: '是否预先加载大厅和游戏场景' })
    ], loading.prototype, "pmPreLoadScenes", void 0);
    __decorate([
        property({ type: cc.ProgressBar, displayName: '进度条' })
    ], loading.prototype, "pmLoadBar", void 0);
    __decorate([
        property({ displayName: '是否显示子进度条' })
    ], loading.prototype, "isShowSonBar", void 0);
    __decorate([
        property({ displayName: '子进度条加载条数' })
    ], loading.prototype, "sonLoadCount", void 0);
    loading = loading_1 = __decorate([
        ccclass
    ], loading);
    return loading;
}(cc.Component));
exports.default = loading;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxsb2FkaW5nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9EQUEwRTtBQUMxRSw2REFBK0U7QUFHL0UsNERBQXVEO0FBQ3ZELDREQUF1RDtBQUV2RCw2Q0FBd0M7QUFDeEMscUNBQW9DO0FBQ3BDLG1FQUE4RDtBQUUxRCxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUcxQztJQUFxQywyQkFBWTtJQUFqRDtRQUFBLHFFQTJRQztRQXhRRyxxQkFBZSxHQUFHLElBQUksQ0FBQztRQUd2QixlQUFTLEdBQW1CLElBQUksQ0FBQztRQUdqQyxrQkFBWSxHQUFZLElBQUksQ0FBQztRQUc3QixrQkFBWSxHQUFXLEdBQUcsQ0FBQztRQXNDbkIsMkJBQXFCLEdBQXlCLEVBQUUsQ0FBQzs7SUF5TjdELENBQUM7Z0JBM1FvQixPQUFPO0lBY2QsdUJBQUssR0FBZjtJQUNBLENBQUM7SUFFRCx3QkFBTSxHQUFOO1FBQ0ksSUFBSSx1QkFBYSxFQUFFLENBQUM7UUFDcEIsSUFBSSxTQUFPLENBQUMsUUFBUSxFQUFFO1lBQ2xCLElBQUksYUFBYSxHQUFHLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsNkJBQTZCLEVBQUUsQ0FBQztZQUN2RSxJQUFJLE9BQU8sYUFBYSxLQUFLLFFBQVEsRUFBRTtnQkFDbkMsSUFBSSxDQUFDLGdCQUFnQixDQUFDLGFBQWEsQ0FBQyxDQUFDO2FBQ3hDO2lCQUFNO2dCQUNILElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxhQUFhLENBQUMsU0FBUyxDQUFDLENBQUM7YUFDbEQ7U0FDSjthQUFNO1lBQ0gsRUFBRTtZQUNGLElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxHQUFHLENBQUMsQ0FBQztZQUM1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QyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUM7WUFDakQscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxXQUFXLEVBQUUsQ0FBQztZQUNsQyxJQUFNLElBQUksR0FBRyxNQUFNLENBQUMsTUFBTSxDQUFDLENBQUM7WUFDNUIsSUFBSSxjQUFjLEdBQUc7Z0JBQ2pCLElBQUksRUFBRSxJQUFJO2FBQ2IsQ0FBQTtZQUNELGtCQUFRLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxXQUFJLENBQUMsU0FBUyxFQUFFLGNBQWMsQ0FBQyxDQUFDO1NBQzlEO2FBQU07WUFDSCxvQkFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDLGVBQWUsQ0FBQyxjQUFjLENBQUMsWUFBWSxDQUFDLENBQUM7U0FDbEU7SUFDTCxDQUFDOztJQWRNLGdCQUFRLEdBQVksS0FBSyxDQUFDO0lBeFBqQztRQURDLFFBQVEsQ0FBQyxFQUFFLFdBQVcsRUFBRSxPQUFPLEVBQUUsT0FBTyxFQUFFLGVBQWUsRUFBRSxDQUFDO29EQUN0QztJQUd2QjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsV0FBVyxFQUFFLFdBQVcsRUFBRSxLQUFLLEVBQUUsQ0FBQzs4Q0FDdEI7SUFHakM7UUFEQyxRQUFRLENBQUMsRUFBRSxXQUFXLEVBQUUsVUFBVSxFQUFFLENBQUM7aURBQ1Q7SUFHN0I7UUFEQyxRQUFRLENBQUMsRUFBRSxXQUFXLEVBQUUsVUFBVSxFQUFFLENBQUM7aURBQ1g7SUFaVixPQUFPO1FBRDNCLE9BQU87T0FDYSxPQUFPLENBMlEzQjtJQUFELGNBQUM7Q0EzUUQsQUEyUUMsQ0EzUW9DLEVBQUUsQ0FBQyxTQUFTLEdBMlFoRDtrQkEzUW9CLE9BQU8iLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCwgeyBtYW5hZ2VycywgbW9kdWxlcywgc2VydmljZXMgfSBmcm9tIFwiLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgeyBvbmVTb25Mb2FkUHJvZ3Jlc3MsIFJFU09VUkNFU19UWVBFIH0gZnJvbSBcIi4vbG9hZGluZy9sb2FkQ29uZmlnX2pzb25cIjtcbmltcG9ydCB7IEdhbWVNb2RlRGV0YWlsIH0gZnJvbSBcIi4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZU1hbmFnZXJcIjtcbmltcG9ydCB7IEdBTUVfTU9ERSB9IGZyb20gXCIuLi9lbmdpbmVzL21hbmFnZXJzL2dhbWVDb250ZW50L2dhbWVNb2RlX2pzb25cIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IGxvZ1NjcmVlbiBmcm9tIFwiLi4vTzFNb2R1bGVSZXMvZnJhbWUvbG9nU2NyZWVuXCI7XG5pbXBvcnQgcmVhbE5hbWVBVFQgZnJvbSBcIi4vc3RhcnQvcmVhbE5hbWVBVFRcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vR2FtZS9NYWluUm9vdFwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi9HYW1lL0VudW1cIjtcbmltcG9ydCBDc3ZEYXRhTWFuYWdlIGZyb20gXCIuLi9lbmdpbmVzL21hbmFnZXJzL0NzdkRhdGFNYW5hZ2VcIjtcblxubGV0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBsb2FkaW5nIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiAn6aKE5Yqg6L295Zy65pmvJywgdG9vbHRpcDogJ+aYr+WQpumihOWFiOWKoOi9veWkp+WOheWSjOa4uOaIj+WcuuaZrycgfSlcbiAgICBwbVByZUxvYWRTY2VuZXMgPSB0cnVlO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuUHJvZ3Jlc3NCYXIsIGRpc3BsYXlOYW1lOiAn6L+b5bqm5p2hJyB9KVxuICAgIHBtTG9hZEJhcjogY2MuUHJvZ3Jlc3NCYXIgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6ICfmmK/lkKbmmL7npLrlrZDov5vluqbmnaEnIH0pXG4gICAgaXNTaG93U29uQmFyOiBib29sZWFuID0gdHJ1ZTtcblxuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiAn5a2Q6L+b5bqm5p2h5Yqg6L295p2h5pWwJyB9KVxuICAgIHNvbkxvYWRDb3VudDogbnVtYmVyID0gMTAwO1xuXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCkge1xuICAgIH1cblxuICAgIG9uTG9hZCgpIHtcbiAgICAgICAgbmV3IENzdkRhdGFNYW5hZ2UoKTtcbiAgICAgICAgaWYgKGxvYWRpbmcuaXNMb2FkZWQpIHtcbiAgICAgICAgICAgIGxldCBtYWluU2NlbmVOYW1lID0gbWFuYWdlcnMoKS5nYW1lTWdyLmdldE1haW5TY2VuZU5hbWVBbmRMb2FkQnVuZGxlKCk7XG4gICAgICAgICAgICBpZiAodHlwZW9mIG1haW5TY2VuZU5hbWUgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5wcmVMb2FkU2NlbmVPdmVyKG1haW5TY2VuZU5hbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLnByZUxvYWRTY2VuZU92ZXIobWFpblNjZW5lTmFtZS5zY2VuZU5hbWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMucG1Mb2FkQmFyLnByb2dyZXNzID0gMDtcbiAgICAgICAgICAgIHRoaXMubG9hZFBhY2thZ2VzKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgb25FbmFibGUoKTogdm9pZCB7XG5cbiAgICB9XG5cbiAgICBsb2FkUGFja2FnZXMoKSB7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMubG9hZFN1YnBhY2thZ2VzKCkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgbGV0IG1haW5TY2VuZU5hbWUgPSBtYW5hZ2VycygpLmdhbWVNZ3IuZ2V0TWFpblNjZW5lTmFtZUFuZExvYWRCdW5kbGUoKTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgbWFpblNjZW5lTmFtZSA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnByZUxvYWRTY2VuZU92ZXIobWFpblNjZW5lTmFtZSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMucHJlTG9hZFNjZW5lT3ZlcihtYWluU2NlbmVOYW1lLnNjZW5lTmFtZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByaXZhdGUgbV9hbGxQcmVsb2FkUmVzb3VyY2VzOiBvbmVTb25Mb2FkUHJvZ3Jlc3NbXSA9IFtdO1xuXG4gICAgYXN5bmMgb25BZGRMb2dTZXJ2aWNlTm9kZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgaWYgKGdhbWVDb25maWcuTE9HX1NFUlZJQ0VfT1BFTiAmJlxuICAgICAgICAgICAgICAgIGdhbWVDb25maWcuU0NSRUVOX0xPR19TV0lUQ0gpIHtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9mcmFtZS9sb2dTY3JlZW4nLCBPMUhELkNhbnZhcygpLnBhcmVudCwgZmFsc2UsIG5vZGUgPT4ge1xuICAgICAgICAgICAgICAgICAgICBzZXJ2aWNlcygpLmxvZ1Nydi5hZGRTY3JlZW5QcmludChub2RlLmdldENvbXBvbmVudChsb2dTY3JlZW4pKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGFzeW5jIGxvYWRTdWJwYWNrYWdlcygpIHtcbiAgICAgICAgLy9cbiAgICAgICAgYXdhaXQgTzFIRC5sb2FkQWxsKCk7XG4gICAgICAgIC8vXG4gICAgICAgIGF3YWl0IHRoaXMubG9hZEFsbFByZWxvYWRSZXNvdXJjZXMoKTtcbiAgICAgICAgLy9cbiAgICAgICAgYXdhaXQgdGhpcy5vbkFkZExvZ1NlcnZpY2VOb2RlKCk7XG4gICAgICAgIC8vXG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICB9XG5cbiAgICAvL+WIneWni+WMluimgeWKoOi9veeahOaVsOaNrlxuICAgIGluaXRQcmVsb2FkUmVzb3VyY2VzKCkge1xuICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IubG9hZFNvdW5kQnVuZGxlKCk7XG4gICAgICAgIC8v6YWN572uXG4gICAgICAgIHRoaXMubV9hbGxQcmVsb2FkUmVzb3VyY2VzID0gW107XG4gICAgICAgIC8v5qGG5p625YyFXG4gICAgICAgIHRoaXMubV9hbGxQcmVsb2FkUmVzb3VyY2VzLnB1c2goe1xuICAgICAgICAgICAgcmVzb3VyY2VzVHlwZTogUkVTT1VSQ0VTX1RZUEUuQlVORExFLFxuICAgICAgICAgICAgcmVzUGF0aE9yTmFtZTogbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5nZXRGcmFtZUJ1bmRsZVBhdGgoKSxcbiAgICAgICAgICAgIGxvYWRUZXh0OiAn5Yqg6L295qGG5p626LWE5rqQJyxcbiAgICAgICAgICAgIG9uQnVuZGxlTG9hZGVkOiBidW5kbGUgPT4ge1xuICAgICAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2V0RnJhbWVCdW5kbGUoYnVuZGxlKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgICAvL+ahhuaetui1hOa6kFxuICAgICAgICB0aGlzLm1fYWxsUHJlbG9hZFJlc291cmNlcy5wdXNoKHtcbiAgICAgICAgICAgIHJlc291cmNlc1R5cGU6IFJFU09VUkNFU19UWVBFLkFTU0VUUyxcbiAgICAgICAgICAgIHJlc1BhdGhPck5hbWU6IG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuZ2V0RnJhbWVCdW5kbGVQcmVsb2FkUmVzUGF0aCgpLFxuICAgICAgICAgICAgbG9hZFRleHQ6ICfliqDovb3moYbmnrbotYTmupAnLFxuICAgICAgICAgICAgYnVuZGxlOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuZ2V0RnJhbWVCdW5kbGUoKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgICAvL+a4uOaIj+WMhVxuICAgICAgICB0aGlzLm1fYWxsUHJlbG9hZFJlc291cmNlcy5wdXNoKHtcbiAgICAgICAgICAgIHJlc291cmNlc1R5cGU6IFJFU09VUkNFU19UWVBFLkJVTkRMRSxcbiAgICAgICAgICAgIHJlc1BhdGhPck5hbWU6IG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuZ2V0R2FtZUJ1bmRsZVBhdGgoKSxcbiAgICAgICAgICAgIGxvYWRUZXh0OiAn5Yqg6L295ri45oiP5YWs5YWx6LWE5rqQJyxcbiAgICAgICAgICAgIG9uQnVuZGxlTG9hZGVkOiBidW5kbGUgPT4ge1xuICAgICAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2V0R2FtZUJ1bmRsZShidW5kbGUpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICAgIC8v5ri45oiP6LWE5rqQXG4gICAgICAgIHRoaXMubV9hbGxQcmVsb2FkUmVzb3VyY2VzLnB1c2goe1xuICAgICAgICAgICAgcmVzb3VyY2VzVHlwZTogUkVTT1VSQ0VTX1RZUEUuQVNTRVRTLFxuICAgICAgICAgICAgcmVzUGF0aE9yTmFtZTogbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5nZXRHYW1lQnVuZGxlUHJlbG9hZFJlc1BhdGgoKSxcbiAgICAgICAgICAgIGxvYWRUZXh0OiAn5Yqg6L295ri45oiP6LWE5rqQJyxcbiAgICAgICAgICAgIGJ1bmRsZTogKCkgPT4ge1xuICAgICAgICAgICAgICAgIHJldHVybiBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmdldEdhbWVCdW5kbGUoKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgICAvL+a4uOaIj+S4u+mfs+aViFxuICAgICAgICAvLyB0aGlzLm1fYWxsUHJlbG9hZFJlc291cmNlcy5wdXNoKHtcbiAgICAgICAgLy8gICAgIHJlc291cmNlc1R5cGU6IFJFU09VUkNFU19UWVBFLkJVTkRMRSxcbiAgICAgICAgLy8gICAgIHJlc1BhdGhPck5hbWU6IFwibWFpblNvdW5kXCIsXG4gICAgICAgIC8vICAgICBsb2FkVGV4dDogXCLliqDovb3muLjmiI/pn7PmlYhcIixcbiAgICAgICAgLy8gICAgIG9uQnVuZGxlTG9hZGVkOiBidW5kbGUgPT4ge1xuICAgICAgICAvLyAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IuYWRkT25lU291bmRCdW5kbGUoXCJtYWluU291bmRcIiwgYnVuZGxlKTtcbiAgICAgICAgLy8gICAgIH0sXG4gICAgICAgIC8vIH0pO1xuXG4gICAgICAgIC8vaGFsbOWIhuWMhVxuICAgICAgICB0aGlzLm1fYWxsUHJlbG9hZFJlc291cmNlcy5wdXNoKHtcbiAgICAgICAgICAgIHJlc291cmNlc1R5cGU6IFJFU09VUkNFU19UWVBFLkJVTkRMRSxcbiAgICAgICAgICAgIHJlc1BhdGhPck5hbWU6ICdoYWxsJyxcbiAgICAgICAgICAgIGxvYWRUZXh0OiAn5Yqg6L295oC75Zy65pmv6LWE5rqQJyxcbiAgICAgICAgfSlcbiAgICAgICAgLy/kuLvlnLrmma/otYTmupBcbiAgICAgICAgbGV0IG1haW5TY2VuZUJ1bmRsZSA9IG1hbmFnZXJzKCkuZ2FtZU1nci5nZXRNYWluU2NlbmVOYW1lQW5kTG9hZEJ1bmRsZSgpO1xuICAgICAgICBpZiAobnVsbCA9PSBtYWluU2NlbmVCdW5kbGUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM2OSDkuLvlnLrmma/phY3nva7plJnor68nKTtcbiAgICAgICAgfVxuICAgICAgICAvL+S4u+WcuuaZryDkuLogaGFsbFxuICAgICAgICBpZiAobWFpblNjZW5lQnVuZGxlID09PSAnaGFsbCcpIHtcbiAgICAgICAgICAgIHRoaXMubV9hbGxQcmVsb2FkUmVzb3VyY2VzLnB1c2goe1xuICAgICAgICAgICAgICAgIHJlc291cmNlc1R5cGU6IFJFU09VUkNFU19UWVBFLlNDRU5FLFxuICAgICAgICAgICAgICAgIHJlc1BhdGhPck5hbWU6IG1haW5TY2VuZUJ1bmRsZSxcbiAgICAgICAgICAgICAgICBsb2FkVGV4dDogJ+WKoOi9veS4u+WcuuaZrydcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAvL+WQpuWImeWwseiwg+eUqOWFtuS7luWtkOWMhVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgbGV0IGJ1bmRsZUluZm8gPSA8R2FtZU1vZGVEZXRhaWw+bWFpblNjZW5lQnVuZGxlO1xuICAgICAgICAgICAgLy/lhYjliqDovb3lrZDljIVcbiAgICAgICAgICAgIHRoaXMubV9hbGxQcmVsb2FkUmVzb3VyY2VzLnB1c2goe1xuICAgICAgICAgICAgICAgIHJlc291cmNlc1R5cGU6IFJFU09VUkNFU19UWVBFLkJVTkRMRSxcbiAgICAgICAgICAgICAgICByZXNQYXRoT3JOYW1lOiBidW5kbGVJbmZvLm5hbWUsXG4gICAgICAgICAgICAgICAgbG9hZFRleHQ6ICfliqDovb3lnLrmma/otYTmupAnLFxuICAgICAgICAgICAgICAgIG9uQnVuZGxlTG9hZGVkOiAoYnVuZGxlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGJ1bmRsZUluZm8uYnVuZGxlID0gYnVuZGxlO1xuICAgICAgICAgICAgICAgICAgICBtYW5hZ2VycygpLmdhbWVNZ3Iuc2V0TWFpbk1vZGVMb2FkZWQoYnVuZGxlSW5mbyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICB0aGlzLm1fYWxsUHJlbG9hZFJlc291cmNlcy5wdXNoKHtcbiAgICAgICAgICAgICAgICByZXNvdXJjZXNUeXBlOiBSRVNPVVJDRVNfVFlQRS5TQ0VORSxcbiAgICAgICAgICAgICAgICByZXNQYXRoT3JOYW1lOiBidW5kbGVJbmZvLnNjZW5lTmFtZSxcbiAgICAgICAgICAgICAgICBsb2FkVGV4dDogJ+WKoOi9veS4u+WcuuaZr+i1hOa6kCcsXG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZEFsbFByZWxvYWRSZXNvdXJjZXMoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMuaW5pdFByZWxvYWRSZXNvdXJjZXMoKTtcbiAgICAgICAgLy9cbiAgICAgICAgYXdhaXQgdGhpcy5zdGFydFByZWxvYWRSZXNvdXJjZXMoKTtcbiAgICAgICAgYXdhaXQgTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmluaXRDc3ZMaXN0KCk7XG5cbiAgICAgICAgLy9cbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgIH1cblxuICAgIC8v5byA5aeL5Yqg6L295pWw5o2uXG4gICAgYXN5bmMgc3RhcnRQcmVsb2FkUmVzb3VyY2VzKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBjb25zdCB7IGxlbmd0aCB9ID0gdGhpcy5tX2FsbFByZWxvYWRSZXNvdXJjZXM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCB0aW1lMTogbnVtYmVyID0gRGF0ZS5ub3coKTtcbiAgICAgICAgICAgIGxldCBjdXJyTG9hZCA9IHRoaXMubV9hbGxQcmVsb2FkUmVzb3VyY2VzW2ldO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIGxldCBzdGFydFByb2dyZXNzID0gaSAvIGxlbmd0aDtcbiAgICAgICAgICAgIHRoaXMuc2V0TG9hZFByb2dyZXNzKHN0YXJ0UHJvZ3Jlc3MsIGN1cnJMb2FkLmxvYWRUZXh0KTtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBhd2FpdCB0aGlzLnByZWxvYWRPbmVSZXNvdXJjZXMoY3VyckxvYWQsIHN0YXJ0UHJvZ3Jlc3MpO1xuICAgICAgICAgICAgbGV0IHRpbWUyOiBudW1iZXIgPSBEYXRlLm5vdygpO1xuICAgICAgICAgICAgY29uc29sZS5sb2coYOWKoOi9vSR7Y3VyckxvYWQubG9hZFRleHR96ICX5pe2JHt0aW1lMiAtIHRpbWUxfWApO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgIH1cblxuICAgIC8v5Yqg6L295LiA5LiqXG4gICAgYXN5bmMgcHJlbG9hZE9uZVJlc291cmNlcyhjdXJyTG9hZDogb25lU29uTG9hZFByb2dyZXNzLCBzdGFydFByb2dyZXNzOiBudW1iZXIpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgY29uc3QgeyByZXNvdXJjZXNUeXBlLCByZXNQYXRoT3JOYW1lLCBidW5kbGUsIG9uQnVuZGxlTG9hZGVkLCBvbkNvbXBsZXRlIH0gPSBjdXJyTG9hZDtcbiAgICAgICAgICAgIC8v6LWE5rqQ57G75Z6LXG4gICAgICAgICAgICBzd2l0Y2ggKHJlc291cmNlc1R5cGUpIHtcbiAgICAgICAgICAgICAgICAvL+WIhuWMhVxuICAgICAgICAgICAgICAgIGNhc2UgUkVTT1VSQ0VTX1RZUEUuQlVORExFOiB7XG4gICAgICAgICAgICAgICAgICAgIGNjLmFzc2V0TWFuYWdlci5sb2FkQnVuZGxlKHJlc1BhdGhPck5hbWUsIChlcnIsIGJ1bmRsZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgb25CdW5kbGVMb2FkZWQgJiYgb25CdW5kbGVMb2FkZWQoYnVuZGxlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlIFJFU09VUkNFU19UWVBFLkFTU0VUUzoge1xuICAgICAgICAgICAgICAgICAgICBidW5kbGUoKS5sb2FkRGlyKHJlc1BhdGhPck5hbWUsIChmaW5pc2gsIHRvdGFsKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnNldFNvbkxvYWRQcm9ncmVzcyhmaW5pc2ggLyB0b3RhbCwgc3RhcnRQcm9ncmVzcyk7XG4gICAgICAgICAgICAgICAgICAgIH0sIChlcnJvciwgYXNzZXRzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBvbkNvbXBsZXRlICYmIG9uQ29tcGxldGUoZXJyb3IsIGFzc2V0cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlIFJFU09VUkNFU19UWVBFLlNDRU5FOiB7XG4gICAgICAgICAgICAgICAgICAgIGNjLmRpcmVjdG9yLnByZWxvYWRTY2VuZShyZXNQYXRoT3JOYW1lLCAoY29tcGxldGVkQ291bnQsIHRvdGFsQ291bnQpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2V0U29uTG9hZFByb2dyZXNzKGNvbXBsZXRlZENvdW50IC8gdG90YWxDb3VudCwgc3RhcnRQcm9ncmVzcyk7XG4gICAgICAgICAgICAgICAgICAgIH0sIGVycm9yID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KVxuICAgIH1cblxuICAgIHByZUxvYWRTY2VuZU92ZXIobWFpblNjZW5lTmFtZTogc3RyaW5nKSB7XG4gICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuZ2FtZU1nci5vbkdhbWVSdW4oKTtcbiAgICAgICAgICAgIGxvYWRpbmcuaXNMb2FkZWQgPSB0cnVlO1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpICYmIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSAmJiBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKSAmJiBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5XaWRnZXRmdWxsU2NyZWVuICYmIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLldpZGdldGZ1bGxTY3JlZW4oKTsgIC8v5bGP5bmV6YCC6YWNXG4gICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIubG9hZENvbmZpZygpLnRoZW4oZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuUEVPUExFX0FSQ0hFUllfU1RBUlRfUEFHRSk7XG4gICAgICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNldFNvbkxvYWRQcm9ncmVzcyhwcm9ncmVzczogbnVtYmVyLCBzdGFydFByb2dyZXNzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3QgbGVuZ3RoID0gdGhpcy5tX2FsbFByZWxvYWRSZXNvdXJjZXMubGVuZ3RoO1xuICAgICAgICB0aGlzLnNldExvYWRQcm9ncmVzcyhzdGFydFByb2dyZXNzICsgcHJvZ3Jlc3MgLyBsZW5ndGgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgc2V0TG9hZFByb2dyZXNzKHByb2dyZXNzOiBudW1iZXIsIHRleHQ/OiBzdHJpbmcpIHtcbiAgICAgICAgLy8gY29uc29sZS5sb2cocHJvZ3Jlc3MsXCLov5vluqY+Pj4+Pj4+Pj5cIilcbiAgICAgICAgdGhpcy5wbUxvYWRCYXIucHJvZ3Jlc3MgPSBwcm9ncmVzcztcbiAgICB9XG5cbiAgICBzdGF0aWMgaXNMb2FkZWQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIG9uQnRuU3RhcnQoZSwgY3VzdG9tOiBzdHJpbmcpIHtcbiAgICAgICAgaWYgKGxvYWRpbmcuaXNMb2FkZWQpIHtcbiAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5VmlicmF0ZSgpO1xuICAgICAgICAgICAgY29uc3QgbW9kZSA9IE51bWJlcihjdXN0b20pO1xuICAgICAgICAgICAgbGV0IGxldmVsTWVudVByYW1zID0ge1xuICAgICAgICAgICAgICAgIG1vZGU6IG1vZGVcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuTEVWRUxNRU5VLCBsZXZlbE1lbnVQcmFtcyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLmuLjmiI/mraPlnKjliqDovb3kuK0uLi5cIik7XG4gICAgICAgIH1cbiAgICB9XG5cbn1cblxuIl19