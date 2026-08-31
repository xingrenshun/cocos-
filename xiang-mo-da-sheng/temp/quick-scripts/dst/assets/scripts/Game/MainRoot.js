
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/MainRoot.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '112c6MMhp5NzIk74/dfawwI', 'MainRoot');
// scripts/Game/MainRoot.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var gameEngine_1 = require("../engines/gameEngine");
var data_control_1 = require("../engines/libs/data_control");
var Enum_1 = require("./Enum");
var ConfigService_1 = require("./Services/ConfigService");
var LevelSystem_1 = require("./System/LevelSystem");
var UISystem_1 = require("./System/UISystem");
var MainRoot = /** @class */ (function () {
    function MainRoot() {
        this.uiRoot = null;
        this.systemes = null;
        this.services = null;
        this.configTable = null;
        this.configNewestTable = null;
        this.levelSystem = null;
        this.uiSystem = null;
        this.gameBundleName = 'gameBundle';
        this.frameBundleName = 'GameFrameBundle';
        this.gotTips = false;
        this.gotAnswer = false;
        this.gameEnd = false;
        this.curLoadBundleName = null;
        this.platName = null;
    }
    Object.defineProperty(MainRoot.prototype, "GotTips", {
        get: function () {
            return this.gotTips;
        },
        set: function (value) {
            // console.warn("改动了提示获取", value);
            this.gotTips = value;
        },
        enumerable: false,
        configurable: true
    });
    ;
    Object.defineProperty(MainRoot.prototype, "GotAnswer", {
        get: function () {
            return this.gotAnswer;
        },
        set: function (value) {
            // console.warn("改动了答案获取", value);
            this.gotAnswer = value;
        },
        enumerable: false,
        configurable: true
    });
    ;
    Object.defineProperty(MainRoot.prototype, "UIRoot", {
        get: function () {
            return this.uiRoot;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MainRoot.prototype, "Data_Cont", {
        get: function () {
            return data_control_1.default;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MainRoot.prototype, "UIModel", {
        get: function () {
            return gameEngine_1.default.getModules().uiControlModule;
        },
        enumerable: false,
        configurable: true
    });
    MainRoot.prototype.GetBundle = function (bundle) {
        // console.info("GetBundle", bundle)
        this.curLoadBundleName = bundle;
        return cc.assetManager.getBundle(bundle);
    };
    Object.defineProperty(MainRoot.prototype, "frameBundle", {
        get: function () {
            return cc.assetManager.getBundle(this.frameBundleName);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MainRoot.prototype, "gameBundle", {
        get: function () {
            return cc.assetManager.getBundle(this.gameBundleName);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MainRoot.prototype, "ConfigSerive", {
        get: function () { return this.configTable; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MainRoot.prototype, "LevelSystem", {
        get: function () { return this.levelSystem; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(MainRoot.prototype, "UISystem", {
        get: function () { return this.uiSystem; },
        enumerable: false,
        configurable: true
    });
    MainRoot.prototype.GameInit = function () {
        return __awaiter(this, void 0, void 0, function () {
            var before, tt;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        before = Date.now();
                        // console.log("---<<<<<<游戏逻辑框架初始化>>>>>>---");
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                cc.assetManager.loadBundle(_this.frameBundleName, function (err) {
                                    if (err) {
                                        console.error("逻辑框架分包加载错误", err);
                                        reject();
                                        return;
                                    }
                                    // console.log("---<<<<<<游戏逻辑框架分包加载完毕>>>>>>---");
                                    resolve();
                                });
                            })];
                    case 1:
                        // console.log("---<<<<<<游戏逻辑框架初始化>>>>>>---");
                        _a.sent();
                        cc.assetManager.loadBundle("normalMode", function (err) {
                            if (err) {
                                // console.error("normal游戏包加载错误");
                                return;
                            }
                        });
                        return [4 /*yield*/, this.ServiceInit()];
                    case 2:
                        _a.sent();
                        this.SystemInit();
                        tt = window['tt'];
                        if (tt) {
                            tt.getSystemInfo({
                                complete: (function (res) {
                                    if (res) {
                                        _this.platName = res.appName;
                                        // console.warn("app名称", this.platName);
                                    }
                                })
                            });
                        }
                        // console.log("--->>>>>>>>>>游戏逻辑框架初始化完毕,耗时:", Date.now() - before, "ms");
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    /**是否能开启添加桌面  */
    MainRoot.prototype.isShortcutOpen = function () {
        if (this.platName == "Toutiao"
            || this.platName == "XiGua"
            || this.platName == "news_article_lite") {
            return false;
        }
        return true;
    };
    MainRoot.prototype.ServiceInit = function () {
        return __awaiter(this, void 0, void 0, function () {
            var array, index, element;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.configTable = new ConfigService_1.default();
                        this.services = [this.configTable];
                        array = this.services;
                        index = 0;
                        _a.label = 1;
                    case 1:
                        if (!(index < array.length)) return [3 /*break*/, 4];
                        element = array[index];
                        return [4 /*yield*/, element.ServiceInit()];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        index++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    MainRoot.prototype.SystemInit = function () {
        this.levelSystem = new LevelSystem_1.default();
        this.uiSystem = new UISystem_1.default();
        this.systemes = [this.levelSystem, this.uiSystem];
        var array = this.systemes;
        for (var index = 0; index < array.length; index++) {
            var element = array[index];
            element.SystemInit();
        }
    };
    MainRoot.prototype.SetUIRoot = function (node) {
        this.uiRoot = node;
    };
    MainRoot.prototype.GameEnd = function (win) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (this.gameEnd) {
                    return [2 /*return*/];
                }
                this.gameEnd = true;
                gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_GAME_END, win);
                this.uiSystem.ClosePage(Enum_1.PAGE.INGAMEPAGE);
                return [2 /*return*/];
            });
        });
    };
    return MainRoot;
}());
function Gen() {
    try {
        window["mainRoot"] = new MainRoot();
        return window["mainRoot"];
    }
    catch (e) {
        console.error(e, "主模式引擎创建失败");
    }
}
var mainRoot = Gen();
exports.default = mainRoot;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcTWFpblJvb3QudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxvREFBdUQ7QUFDdkQsNkRBQXdEO0FBR3hELCtCQUEwQztBQUMxQywwREFBcUQ7QUFFckQsb0RBQStDO0FBQy9DLDhDQUF5QztBQUV6QztJQUFBO1FBQ1ksV0FBTSxHQUFZLElBQUksQ0FBQztRQUV2QixhQUFRLEdBQWlCLElBQUksQ0FBQztRQUM5QixhQUFRLEdBQW1CLElBQUksQ0FBQztRQUVoQyxnQkFBVyxHQUFrQixJQUFJLENBQUM7UUFDbEMsc0JBQWlCLEdBQWtCLElBQUksQ0FBQztRQUV4QyxnQkFBVyxHQUFnQixJQUFJLENBQUM7UUFDaEMsYUFBUSxHQUFhLElBQUksQ0FBQztRQUNqQixtQkFBYyxHQUFXLFlBQVksQ0FBQztRQUN0QyxvQkFBZSxHQUFXLGlCQUFpQixDQUFDO1FBRXJELFlBQU8sR0FBWSxLQUFLLENBQUM7UUFDekIsY0FBUyxHQUFZLEtBQUssQ0FBQztRQUM1QixZQUFPLEdBQVksS0FBSyxDQUFDO1FBRXpCLHNCQUFpQixHQUFXLElBQUksQ0FBQTtRQStDaEMsYUFBUSxHQUFXLElBQUksQ0FBQztJQStFbkMsQ0FBQztJQTdIRyxzQkFBVyw2QkFBTzthQUlsQjtZQUNJLE9BQU8sSUFBSSxDQUFDLE9BQU8sQ0FBQztRQUN4QixDQUFDO2FBTkQsVUFBbUIsS0FBSztZQUNwQixrQ0FBa0M7WUFDbEMsSUFBSSxDQUFDLE9BQU8sR0FBRyxLQUFLLENBQUM7UUFDekIsQ0FBQzs7O09BQUE7SUFBQSxDQUFDO0lBS0Ysc0JBQVcsK0JBQVM7YUFJcEI7WUFDSSxPQUFPLElBQUksQ0FBQyxTQUFTLENBQUM7UUFDMUIsQ0FBQzthQU5ELFVBQXFCLEtBQUs7WUFDdEIsa0NBQWtDO1lBQ2xDLElBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxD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Q3hCO0lBQ0wsQ0FBQztJQUVELDRCQUFTLEdBQVQsVUFBVSxJQUFhO1FBQ25CLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO0lBQ3ZCLENBQUM7SUFDSywwQkFBTyxHQUFiLFVBQWMsR0FBWTs7O2dCQUN0QixJQUFJLElBQUksQ0FBQyxPQUFPLEVBQUU7b0JBQUUsc0JBQU87aUJBQUU7Z0JBQzdCLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDO2dCQUNwQixvQkFBSSxDQUFDLElBQUksQ0FBQyxpQkFBVSxDQUFDLFdBQVcsRUFBRSxHQUFHLENBQUMsQ0FBQztnQkFDdkMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsV0FBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDOzs7O0tBQzVDO0lBQ0wsZUFBQztBQUFELENBaEpBLEFBZ0pDLElBQUE7QUFFRCxTQUFTLEdBQUc7SUFDUixJQUFJO1FBQ0EsTUFBTSxDQUFDLFVBQVUsQ0FBQyxHQUFHLElBQUksUUFBUSxFQUFFLENBQUM7UUFDcEMsT0FBTyxNQUFNLENBQUMsVUFBVSxDQUFDLENBQUM7S0FDN0I7SUFBQyxPQUFPLENBQUMsRUFBRTtRQUNSLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLFdBQVcsQ0FBQyxDQUFDO0tBQ2pDO0FBQ0wsQ0FBQztBQUdELElBQUksUUFBUSxHQUFhLEdBQUcsRUFBRSxDQUFDO0FBQy9CLGtCQUFlLFFBQVEsQ0FBQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7IHNlcnZpY2VzIH0gZnJvbSBcIi4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vZW5naW5lcy9saWJzL2RhdGFfY29udHJvbFwiO1xuaW1wb3J0IFNlcnZpY2VzQmFzZSBmcm9tIFwiLi9CYXNlL1NlcnZpY2VzQmFzZVwiO1xuaW1wb3J0IFN5c3RlbUJhc2UgZnJvbSBcIi4vQmFzZS9TeXN0ZW1CYXNlXCI7XG5pbXBvcnQgeyBHQU1FX0VWRU5ULCBQQUdFIH0gZnJvbSBcIi4vRW51bVwiO1xuaW1wb3J0IENvbmZpZ1NlcnZpY2UgZnJvbSBcIi4vU2VydmljZXMvQ29uZmlnU2VydmljZVwiO1xuaW1wb3J0IElucHV0U3lzdGVtIGZyb20gXCIuL1N5c3RlbS9JbnB1dFN5c3RlbVwiO1xuaW1wb3J0IExldmVsU3lzdGVtIGZyb20gXCIuL1N5c3RlbS9MZXZlbFN5c3RlbVwiO1xuaW1wb3J0IFVJU3lzdGVtIGZyb20gXCIuL1N5c3RlbS9VSVN5c3RlbVwiO1xuXG5jbGFzcyBNYWluUm9vdCB7XG4gICAgcHJpdmF0ZSB1aVJvb3Q6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBzeXN0ZW1lczogU3lzdGVtQmFzZVtdID0gbnVsbDtcbiAgICBwcml2YXRlIHNlcnZpY2VzOiBTZXJ2aWNlc0Jhc2VbXSA9IG51bGw7XG5cbiAgICBwcml2YXRlIGNvbmZpZ1RhYmxlOiBDb25maWdTZXJ2aWNlID0gbnVsbDtcbiAgICBwcml2YXRlIGNvbmZpZ05ld2VzdFRhYmxlOiBDb25maWdTZXJ2aWNlID0gbnVsbDtcblxuICAgIHByaXZhdGUgbGV2ZWxTeXN0ZW06IExldmVsU3lzdGVtID0gbnVsbDtcbiAgICBwcml2YXRlIHVpU3lzdGVtOiBVSVN5c3RlbSA9IG51bGw7XG4gICAgcHJpdmF0ZSByZWFkb25seSBnYW1lQnVuZGxlTmFtZTogc3RyaW5nID0gJ2dhbWVCdW5kbGUnO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgZnJhbWVCdW5kbGVOYW1lOiBzdHJpbmcgPSAnR2FtZUZyYW1lQnVuZGxlJztcblxuICAgIHByaXZhdGUgZ290VGlwczogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgZ290QW5zd2VyOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHVibGljIGdhbWVFbmQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHB1YmxpYyBjdXJMb2FkQnVuZGxlTmFtZTogc3RyaW5nID0gbnVsbFxuICAgIHB1YmxpYyBzZXQgR290VGlwcyh2YWx1ZSkge1xuICAgICAgICAvLyBjb25zb2xlLndhcm4oXCLmlLnliqjkuobmj5DnpLrojrflj5ZcIiwgdmFsdWUpO1xuICAgICAgICB0aGlzLmdvdFRpcHMgPSB2YWx1ZTtcbiAgICB9O1xuICAgIHB1YmxpYyBnZXQgR290VGlwcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuZ290VGlwcztcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0IEdvdEFuc3dlcih2YWx1ZSkge1xuICAgICAgICAvLyBjb25zb2xlLndhcm4oXCLmlLnliqjkuobnrZTmoYjojrflj5ZcIiwgdmFsdWUpO1xuICAgICAgICB0aGlzLmdvdEFuc3dlciA9IHZhbHVlO1xuICAgIH07XG4gICAgcHVibGljIGdldCBHb3RBbnN3ZXIoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmdvdEFuc3dlcjtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IFVJUm9vdCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMudWlSb290O1xuICAgIH1cblxuICAgIHB1YmxpYyBnZXQgRGF0YV9Db250KCkge1xuICAgICAgICByZXR1cm4gZGF0YV9jb250cm9sO1xuICAgIH1cblxuICAgIHB1YmxpYyBnZXQgVUlNb2RlbCgpIHtcbiAgICAgICAgcmV0dXJuIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgR2V0QnVuZGxlKGJ1bmRsZTogc3RyaW5nKTogY2MuQXNzZXRNYW5hZ2VyLkJ1bmRsZSB7XG4gICAgICAgIC8vIGNvbnNvbGUuaW5mbyhcIkdldEJ1bmRsZVwiLCBidW5kbGUpXG4gICAgICAgIHRoaXMuY3VyTG9hZEJ1bmRsZU5hbWUgPSBidW5kbGVcbiAgICAgICAgcmV0dXJuIGNjLmFzc2V0TWFuYWdlci5nZXRCdW5kbGUoYnVuZGxlKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IGZyYW1lQnVuZGxlKCkge1xuICAgICAgICByZXR1cm4gY2MuYXNzZXRNYW5hZ2VyLmdldEJ1bmRsZSh0aGlzLmZyYW1lQnVuZGxlTmFtZSk7XG4gICAgfVxuXG4gICAgcHVibGljIGdldCBnYW1lQnVuZGxlKCkge1xuICAgICAgICByZXR1cm4gY2MuYXNzZXRNYW5hZ2VyLmdldEJ1bmRsZSh0aGlzLmdhbWVCdW5kbGVOYW1lKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IENvbmZpZ1Nlcml2ZSgpIHsgcmV0dXJuIHRoaXMuY29uZmlnVGFibGU7IH1cblxuICAgIHB1YmxpYyBnZXQgTGV2ZWxTeXN0ZW0oKSB7IHJldHVybiB0aGlzLmxldmVsU3lzdGVtOyB9XG4gICAgcHVibGljIGdldCBVSVN5c3RlbSgpIHsgcmV0dXJuIHRoaXMudWlTeXN0ZW07IH1cbiAgICBwdWJsaWMgcGxhdE5hbWU6IHN0cmluZyA9IG51bGw7XG5cbiAgICBwdWJsaWMgYXN5bmMgR2FtZUluaXQoKSB7XG4gICAgICAgIGxldCBiZWZvcmUgPSBEYXRlLm5vdygpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIi0tLTw8PDw8POa4uOaIj+mAu+i+keahhuaetuWIneWni+WMlj4+Pj4+Pi0tLVwiKTtcbiAgICAgICAgYXdhaXQgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgY2MuYXNzZXRNYW5hZ2VyLmxvYWRCdW5kbGUodGhpcy5mcmFtZUJ1bmRsZU5hbWUsIChlcnIpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXJyKSB7IGNvbnNvbGUuZXJyb3IoXCLpgLvovpHmoYbmnrbliIbljIXliqDovb3plJnor69cIiwgZXJyKTsgcmVqZWN0KCk7IHJldHVybjsgfVxuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKFwiLS0tPDw8PDw85ri45oiP6YC76L6R5qGG5p625YiG5YyF5Yqg6L295a6M5q+VPj4+Pj4+LS0tXCIpO1xuICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcblxuICAgICAgICBjYy5hc3NldE1hbmFnZXIubG9hZEJ1bmRsZShcIm5vcm1hbE1vZGVcIiwgKGVycikgPT4ge1xuICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUuZXJyb3IoXCJub3JtYWzmuLjmiI/ljIXliqDovb3plJnor69cIik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KVxuXG4gICAgICAgIGF3YWl0IHRoaXMuU2VydmljZUluaXQoKTtcbiAgICAgICAgdGhpcy5TeXN0ZW1Jbml0KCk7XG4gICAgICAgIGxldCB0dCA9IHdpbmRvd1sndHQnXTtcbiAgICAgICAgaWYgKHR0KSB7XG4gICAgICAgICAgICB0dC5nZXRTeXN0ZW1JbmZvKHtcbiAgICAgICAgICAgICAgICBjb21wbGV0ZTogKChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5wbGF0TmFtZSA9IHJlcy5hcHBOYW1lO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gY29uc29sZS53YXJuKFwiYXBw5ZCN56ewXCIsIHRoaXMucGxhdE5hbWUpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICAgICAgLy8gY29uc29sZS5sb2coXCItLS0+Pj4+Pj4+Pj4+5ri45oiP6YC76L6R5qGG5p625Yid5aeL5YyW5a6M5q+VLOiAl+aXtjpcIiwgRGF0ZS5ub3coKSAtIGJlZm9yZSwgXCJtc1wiKTtcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgIH1cbiAgICAvKirmmK/lkKbog73lvIDlkK/mt7vliqDmoYzpnaIgICovXG4gICAgaXNTaG9ydGN1dE9wZW4oKSB7IC8v5a2X6IqC6Lez5YqoIOWtl+iKgui3s+WKqGxpdGUg5ZKM6KW/55Oc5ouS5a6hIOWFs+mXrVxuICAgICAgICBpZiAodGhpcy5wbGF0TmFtZSA9PSBcIlRvdXRpYW9cIlxuICAgICAgICAgICAgfHwgdGhpcy5wbGF0TmFtZSA9PSBcIlhpR3VhXCJcbiAgICAgICAgICAgIHx8IHRoaXMucGxhdE5hbWUgPT0gXCJuZXdzX2FydGljbGVfbGl0ZVwiXG4gICAgICAgICkge1xuXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhc3luYyBTZXJ2aWNlSW5pdCgpIHtcbiAgICAgICAgdGhpcy5jb25maWdUYWJsZSA9IG5ldyBDb25maWdTZXJ2aWNlKCk7XG4gICAgICAgIHRoaXMuc2VydmljZXMgPSBbdGhpcy5jb25maWdUYWJsZV07XG4gICAgICAgIGxldCBhcnJheSA9IHRoaXMuc2VydmljZXM7XG4gICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheS5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG4gICAgICAgICAgICBhd2FpdCBlbGVtZW50LlNlcnZpY2VJbml0KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIFN5c3RlbUluaXQoKSB7XG4gICAgICAgIHRoaXMubGV2ZWxTeXN0ZW0gPSBuZXcgTGV2ZWxTeXN0ZW0oKTtcbiAgICAgICAgdGhpcy51aVN5c3RlbSA9IG5ldyBVSVN5c3RlbSgpO1xuICAgICAgICB0aGlzLnN5c3RlbWVzID0gW3RoaXMubGV2ZWxTeXN0ZW0sIHRoaXMudWlTeXN0ZW1dO1xuICAgICAgICBsZXQgYXJyYXkgPSB0aGlzLnN5c3RlbWVzO1xuICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXkubGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdO1xuICAgICAgICAgICAgZWxlbWVudC5TeXN0ZW1Jbml0KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBTZXRVSVJvb3Qobm9kZTogY2MuTm9kZSkge1xuICAgICAgICB0aGlzLnVpUm9vdCA9IG5vZGU7XG4gICAgfVxuICAgIGFzeW5jIEdhbWVFbmQod2luOiBib29sZWFuKSB7XG4gICAgICAgIGlmICh0aGlzLmdhbWVFbmQpIHsgcmV0dXJuOyB9XG4gICAgICAgIHRoaXMuZ2FtZUVuZCA9IHRydWU7XG4gICAgICAgIE8xSEQuZW1pdChHQU1FX0VWRU5ULk9OX0dBTUVfRU5ELCB3aW4pO1xuICAgICAgICB0aGlzLnVpU3lzdGVtLkNsb3NlUGFnZShQQUdFLklOR0FNRVBBR0UpO1xuICAgIH1cbn1cblxuZnVuY3Rpb24gR2VuKCkge1xuICAgIHRyeSB7XG4gICAgICAgIHdpbmRvd1tcIm1haW5Sb290XCJdID0gbmV3IE1haW5Sb290KCk7XG4gICAgICAgIHJldHVybiB3aW5kb3dbXCJtYWluUm9vdFwiXTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoZSwgXCLkuLvmqKHlvI/lvJXmk47liJvlu7rlpLHotKVcIik7XG4gICAgfVxufVxuXG5cbmxldCBtYWluUm9vdDogTWFpblJvb3QgPSBHZW4oKTtcbmV4cG9ydCBkZWZhdWx0IG1haW5Sb290OyJdfQ==