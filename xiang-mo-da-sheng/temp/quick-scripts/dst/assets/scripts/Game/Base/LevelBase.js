
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/LevelBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7d4eegx+ZRMBJhrh9HYejy4', 'LevelBase');
// scripts/Game/Base/LevelBase.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var NormalLevelBase = /** @class */ (function (_super) {
    __extends(NormalLevelBase, _super);
    function NormalLevelBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.levelInfo = null;
        _this.title = null;
        _this.tips = null;
        _this.hadEnd = false;
        _this.m_mode = gameMode_json_1.GAME_MODE.NORMAL;
        return _this;
    }
    NormalLevelBase.prototype.onLoad = function () {
        this.node.on(cc.Node.EventType.TOUCH_START, this.touchScene.bind(this));
        gameEngine_1.default.on(Enum_1.GAME_EVENT.GAME_PAUSE, this.pauseGame.bind(this));
        gameEngine_1.default.on(Enum_1.GAME_EVENT.GAME_RESUME, this.resumeGame.bind(this));
        gameEngine_1.default.on(Enum_1.GAME_EVENT.ON_TIPS_GOT, this.onGetTip.bind(this));
        gameEngine_1.default.on(Enum_1.GAME_EVENT.ON_ANSWER_GOT, this.onGetAnswer.bind(this));
    };
    NormalLevelBase.prototype.getLevelInfo = function () {
        return this.levelInfo;
    };
    NormalLevelBase.prototype.onGetAnswer = function () {
    };
    NormalLevelBase.prototype.onGetTip = function () {
    };
    NormalLevelBase.prototype.pauseGame = function () { };
    NormalLevelBase.prototype.resumeGame = function () { };
    NormalLevelBase.prototype.touchScene = function (e) {
        var pos = e.getLocation();
        pos = this.node.convertToNodeSpaceAR(pos);
        // let node = cc.instantiate(this.md);
        // mainRoot.UIRoot.addChild(node);
        // node.setPosition(pos);
        // node.getComponent(comSpSkeleton).playAnimation("animation").start(false).onComplete(1, () => {
        //     node.removeFromParent();
        // });
    };
    NormalLevelBase.prototype.Init = function (info) {
        return __awaiter(this, void 0, void 0, function () {
            var inGamePrams;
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
                        gameEngine_1.default.on(Enum_1.GAME_EVENT.ON_BTN_TIPS, this.OnTips.bind(this));
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.INGAMEPAGE, inGamePrams)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    NormalLevelBase.prototype.start = function () {
        var _this = this;
        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.TIPSPAGE);
        this.scheduleOnce(function () {
            var node = _this.node.getChildByName("GuangGuang");
            cc.tween(node).to(1, { opacity: 0 }).call(function () { node.active = false; }).start();
        }, 0.5);
    };
    NormalLevelBase.prototype.OnTips = function () {
        cc.audioEngine.pauseAll();
        var rewardFun = null;
        // console.error(this.levelInfo.reward);
        if (this.levelInfo.reward) {
            rewardFun = function () {
                console.warn("!!!没有");
                if (!MainRoot_1.default.GotTips) {
                    gameEngine_1.services().userSrv.setCoins(1, true);
                    gameEngine_1.modules().uiControlModule.showGetRewarded(userInterface_1.REWARD_TYPE.COIN, 1);
                }
            };
        }
        var tipsPrams = {
            mode: this.m_mode,
            levelInfo: this.levelInfo,
            tips: this.tips,
            onReward: rewardFun,
            onClose: function () {
                cc.audioEngine.resumeAll();
            }
        };
        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.TIPSPAGE, tipsPrams);
    };
    NormalLevelBase.prototype.OffTouchMove = function (node, event) {
        // console.log("quxiao",node.name);
        switch (event) {
            case cc.Node.EventType.TOUCH_MOVE:
                node.off(cc.Node.EventType.TOUCH_MOVE);
                break;
            case cc.Node.EventType.TOUCH_END:
            case cc.Node.EventType.TOUCH_CANCEL:
                node.off(cc.Node.EventType.TOUCH_END);
                node.off(cc.Node.EventType.TOUCH_CANCEL);
                break;
            default:
                node.off(cc.Node.EventType.TOUCH_MOVE);
                node.off(cc.Node.EventType.TOUCH_END);
                node.off(cc.Node.EventType.TOUCH_CANCEL);
                break;
        }
    };
    NormalLevelBase.prototype.RegisterTouchMove = function (node, registerFun, releaseFun) {
        var touchDir = cc.v2();
        var touchDir1 = cc.v2();
        var lastRatio = 1;
        var moveFun = function (event) {
            var startDir = null;
            var realDir = null;
            var touches = event.getTouches();
            // console.warn(touches.length);
            touchDir = touches[0].getLocation().sub(touches[0].getStartLocation());
            if (touches.length < 2) {
                registerFun(Enum_1.TOUCH_TYPE.SINGLE, touchDir, touches[0].getDelta(), node, event);
                return;
            }
            touchDir1 = touches[1].getLocation().sub(touches[1].getStartLocation());
            var cosAngle = touchDir.dot(touchDir1) / (touchDir.mag() * touchDir1.mag());
            if (cosAngle > 0.5 && cosAngle <= 1) {
                registerFun(Enum_1.TOUCH_TYPE.DOUBLE_SLIDER, touchDir1, touches[0].getDelta().scale(cc.v2(0.8, 0.8)), node, event);
                return;
            }
            startDir = touches[0].getStartLocation().sub(touches[1].getStartLocation());
            realDir = touches[0].getLocation().sub(touches[1].getLocation());
            var ratio = realDir.mag() / startDir.mag();
            registerFun(Enum_1.TOUCH_TYPE.DOUBLE_ZOOM, cc.v2(ratio, ratio), cc.v2(ratio - lastRatio, ratio - lastRatio), node, event);
            lastRatio = ratio;
        };
        var endFun = function (event) {
            lastRatio = 1;
            releaseFun && releaseFun(event);
        };
        node.on(cc.Node.EventType.TOUCH_MOVE, moveFun, this);
        node.on(cc.Node.EventType.TOUCH_END, endFun, this);
        node.on(cc.Node.EventType.TOUCH_CANCEL, endFun, this);
    };
    NormalLevelBase.prototype.Win = function (time, jyIndex, userStr) {
        var _this = this;
        if (this.hadEnd) {
            return;
        }
        this.hadEnd = true;
        // this.ShowObj("Xz_Zq", (node: cc.Node) => {
        //     // managers().soundMgr.playSound("huaquan");
        //     node.setPosition(position);
        // });
        // mainRoot.UISystem.ClosePage(PAGE.TIPSPAGE);
        var delayTime = 3.5;
        if (time) {
            delayTime = time;
        }
        this.scheduleOnce(function () { return __awaiter(_this, void 0, void 0, function () {
            var winTest, winPrams;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.TIPSPAGE);
                        gameEngine_1.managers().soundMgr.playSound('mainSound/win');
                        winTest = null;
                        // if (isUseString) {
                        winTest = this.levelInfo.winText;
                        // }
                        if (userStr) {
                            winTest = userStr;
                        }
                        winPrams = {
                            mode: this.m_mode,
                            levelInfo: this.levelInfo,
                            winText: winTest,
                            index: this.levelInfo.level,
                            jyInde: jyIndex
                        };
                        gameEngine_1.managers().soundMgr.stopAllSound();
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.WINPAGE, winPrams)];
                    case 1:
                        _a.sent();
                        MainRoot_1.default.LevelSystem.AddLevel(this.m_mode);
                        console.warn('重置1');
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        return [2 /*return*/];
                }
            });
        }); }, delayTime);
    };
    NormalLevelBase.prototype.Lose = function (time) {
        var _this = this;
        if (this.hadEnd) {
            return;
        }
        this.hadEnd = true;
        var delayTime = 2;
        if (time) {
            delayTime = time;
        }
        // this.ShowObj("Xz_Cw", (node: cc.Node) => {
        //     if(position)
        //         node.setPosition(position);
        // });
        this.scheduleOnce(function () {
            gameEngine_1.managers().soundMgr.playSound('mainSound/inLevel');
            // let losePrams: ILosePagePrams = {
            //     mode: this.m_mode,
            //     loseText: this.levelInfo.loseText,
            //     tips: this.levelInfo.tips,
            //     index: this.levelInfo.level
            // };
            // mainRoot.UISystem.OpenPage(PAGE.LOSEPAGE, losePrams);
            MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(_this.m_mode).bundleName, _this.m_mode, null, false);
            MainRoot_1.default.UISystem.CloseAllPage();
        }, delayTime);
    };
    NormalLevelBase.prototype.getHasEndGame = function () {
        return this.hadEnd;
    };
    /**
     * 展示一个预制体到场上
     * @param name 预制体的名字，预制体需要位于GameframeBundle/Obj下
     * @param callback 加载完成回调,加载出的节点为参数
     */
    NormalLevelBase.prototype.ShowObj = function (name, callback) {
        var _this = this;
        if (name == "Xz_Cw") {
            // managers().soundMgr.playSound("cuo");
        }
        return new Promise(function (resolve) {
            MainRoot_1.default.frameBundle.load("Obj/" + name, function (err, prefab) { return __awaiter(_this, void 0, void 0, function () {
                var node, _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (err) {
                                console.error(err);
                                return [2 /*return*/];
                            }
                            node = cc.instantiate(prefab);
                            if (node) {
                                this.node && (this.node.addChild(node));
                                node.scale = 0.1;
                                cc.tween(node).to(0.3, { scale: 1 }, { easing: 'backOut' }).start();
                            }
                            // node.setPosition(obj?obj.getPosition():cc.v2());
                            // managers().soundMgr.playSound("huaquan");
                            _a = callback;
                            if (!_a) 
                            // node.setPosition(obj?obj.getPosition():cc.v2());
                            // managers().soundMgr.playSound("huaquan");
                            return [3 /*break*/, 2];
                            return [4 /*yield*/, callback(node)];
                        case 1:
                            _a = (_b.sent());
                            _b.label = 2;
                        case 2:
                            // node.setPosition(obj?obj.getPosition():cc.v2());
                            // managers().soundMgr.playSound("huaquan");
                            _a;
                            resolve(node);
                            return [2 /*return*/];
                    }
                });
            }); });
        });
    };
    /**
     *  更新标题
     * @param title 标题内容
     */
    NormalLevelBase.prototype.reNewTiTle = function (title) {
    };
    NormalLevelBase.prototype.onDestroy = function () {
        cc.audioEngine.stopAllEffects();
    };
    NormalLevelBase = __decorate([
        ccclass
    ], NormalLevelBase);
    return NormalLevelBase;
}(cc.Component));
exports.default = NormalLevelBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcTGV2ZWxCYXNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVBLHVEQUE2RTtBQUM3RSxrRkFBNkU7QUFDN0Usa0ZBQStFO0FBQy9FLGdDQUF1RDtBQUV2RCx3Q0FBbUM7QUFFN0IsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBNkMsbUNBQVk7SUFBekQ7UUFBQSxxRUFnUUM7UUEvUGEsZUFBUyxHQUF1QixJQUFJLENBQUM7UUFDckMsV0FBSyxHQUFXLElBQUksQ0FBQztRQUNyQixVQUFJLEdBQVcsSUFBSSxDQUFDO1FBQ3BCLFlBQU0sR0FBWSxLQUFLLENBQUM7UUFDeEIsWUFBTSxHQUFjLHlCQUFTLENBQUMsTUFBTSxDQUFDOztJQTJQbkQsQ0FBQztJQXpQRyxnQ0FBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsV0FBVyxFQUFFLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDeEUsb0JBQUksQ0FBQyxFQUFFLENBQUMsaUJBQVUsQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztRQUMxRCxvQkFBSSxDQUFDLEVBQUUsQ0FBQyxpQkFBVSxDQUFDLFdBQVcsRUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDO1FBQzVELG9CQUFJLENBQUMsRUFBRSxDQUFDLGlCQUFVLENBQUMsV0FBVyxFQUFFLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDMUQsb0JBQUksQ0FBQyxFQUFFLENBQUMsaUJBQVUsQ0FBQyxhQUFhLEVBQUUsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztJQUNuRSxDQUFDO0lBR0Qsc0NBQVksR0FBWjtRQUNJLE9BQU8sSUFBSSxDQUFDLFNBQVMsQ0FBQztJQUMxQixDQUFDO0lBRUQscUNBQVcsR0FBWDtJQUVBLENBQUM7SUFDRCxrQ0FBUSxHQUFSO0lBRUEsQ0FBQztJQUNELG1DQUFTLEdBQVQsY0FBYyxDQUFDO0lBRWYsb0NBQVUsR0FBVixjQUFlLENBQUM7SUFFaEIsb0NBQVUsR0FBVixVQUFXLENBQXNCO1FBQzdCLElBQUksR0FBRyxHQUFZLENBQUMsQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUNuQyxHQUFHLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUMxQyxzQ0FBc0M7UUFDdEMsa0NBQWtDO1FBQ2xDLHlCQUF5QjtRQUN6QixpR0FBaUc7UUFDakcsK0JBQStCO1FBQy9CLE1BQU07SUFDVixDQUFDO0lBRUssOEJBQUksR0FBVixVQUFXLElBQXdCOzs7Ozs7d0JBQy9CLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDO3dCQUN0QixJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUM7d0JBQ3hCLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQzt3QkFFbEIsV0FBVyxHQUFxQjs0QkFDaEMsSUFBSSxFQUFFLElBQUksQ0FBQyxNQUFNOzRCQUNqQixTQUFTLEVBQUMsSUFBSSxDQUFDLFNBQVM7NEJBQ3hCLEtBQUssRUFBRSxJQUFJLENBQUMsS0FBSzs0QkFDakIsSUFBSSxFQUFFLElBQUksQ0FBQyxJQUFJOzRCQUNmLFNBQVMsRUFBRSxJQUFJLENBQUMsU0FBUzt5QkFDNUIsQ0FBQTt3QkFFRCxvQkFBSSxDQUFDLEVBQUUsQ0FBQyxpQkFBVSxDQUFDLFdBQVcsRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDO3dCQUV4RCxxQkFBTSxrQkFBUSxDQUFDLFFBQVEsQ0FBQyxRQUFRLENBQUMsV0FBSSxDQUFDLFVBQVUsRUFBRSxXQUFXLENBQUMsRUFBQTs7d0JBQTlELFNBQThELENBQUM7Ozs7O0tBQ2xFO0lBRVMsK0JBQUssR0FBZjtRQUFBLGlCQU1DO1FBTEcsa0JBQVEsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLFdBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQztRQUMzQyxJQUFJLENBQUMsWUFBWSxDQUFDO1lBQ2QsSUFBSSxJQUFJLEdBQUcsS0FBSSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsWUFBWSxDQUFDLENBQUM7WUFDbEQsRUFBRSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLGNBQVEsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQztRQUN0RixDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUM7SUFDWixDQUFDO0lBRUQsZ0NBQU0sR0FBTjtRQUNJLEVBQUUsQ0FBQyxXQUFXLENBQUMsUUFBUSxFQUFFLENBQUM7UUFDMUIsSUFBSSxTQUFTLEdBQWUsSUFBSSxDQUFDO1FBQ2pDLHdDQUF3QztRQUN4QyxJQUFJLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxFQUFFO1lBQ3ZCLFNBQVMsR0FBRztnQkFDUixPQUFPLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO2dCQUN0QixJQUFJLENBQUMsa0JBQVEsQ0FBQyxPQUFPLEVBQUU7b0JBQ25CLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsQ0FBQztvQkFDckMsb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyxlQUFlLENBQUMsMkJBQVcsQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDLENBQUM7aUJBQ2xFO1lBQ0wsQ0FBQyxDQUFDO1NBQ0w7UUFDRCxJQUFJLFNBQVMsR0FBbUI7WUFDNUIsSUFBSSxFQUFFLElBQUksQ0FBQyxNQUFNO1lBQ2pCLFNBQVMsRUFBQyxJQUFJLENBQUMsU0FBUztZQUN4QixJQUFJLEVBQUUsSUFBSSxDQUFDLElBQUk7WUFDZixRQUFRLEVBQUUsU0FBUztZQUNuQixPQUFPLEVBQUU7Z0JBQ0wsRUFBRSxDQUFDLFdBQVcsQ0FBQyxTQUFTLEVBQUUsQ0FBQztZQUMvQixDQUFDO1NBQ0osQ0FBQTtRQUNELGtCQUFRLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxXQUFJLENBQUMsUUFBUSxFQUFFLFNBQVMsQ0FBQyxDQUFDO0lBQ3pELENBQUM7SUFFRCxzQ0FBWSxHQUFaLFVBQWEsSUFBYSxFQUFFLEtBQXlCO1FBQ2pELG1DQUFtQztRQUVuQyxRQUFRLEtBQUssRUFBRTtZQUNYLEtBQUssRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsVUFBVTtnQkFDN0IsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxVQUFVLENBQUMsQ0FBQztnQkFDdkMsTUFBTTtZQUNWLEtBQUssRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxDQUFDO1lBQ2pDLEtBQUssRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsWUFBWTtnQkFDL0IsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLENBQUMsQ0FBQztnQkFDdEMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxZQUFZLENBQUMsQ0FBQztnQkFDekMsTUFBTTtZQUNWO2dCQUNJLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsVUFBVSxDQUFDLENBQUM7Z0JBQ3ZDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxDQUFDLENBQUM7Z0JBQ3RDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsWUFBWSxDQUFDLENBQUM7Z0JBQ3pDLE1BQU07U0FDYjtJQUNMLENBQUM7SUFFRCwyQ0FBaUIsR0FBakIsVUFBa0IsSUFBYSxFQUFFLFdBQXlILEVBQ3RKLFVBQWlEO1FBQ2pELElBQUksUUFBUSxHQUFZLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztRQUNoQyxJQUFJLFNBQVMsR0FBWSxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7UUFDakMsSUFBSSxTQUFTLEdBQVcsQ0FBQyxDQUFDO1FBRTFCLElBQUksT0FBTyxHQUFHLFVBQUMsS0FBMEI7WUFDckMsSUFBSSxRQUFRLEdBQVksSUFBSSxDQUFDO1lBQzdCLElBQUksT0FBTyxHQUFZLElBQUksQ0FBQztZQUM1QixJQUFJLE9BQU8sR0FBZSxLQUFLLENBQUMsVUFBVSxFQUFFLENBQUM7WUFDN0MsZ0NBQWdDO1lBQ2hDLFFBQVEsR0FBRyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsV0FBVyxFQUFFLENBQUMsR0FBRyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDLENBQUM7WUFDdkUsSUFBSSxPQUFPLENBQUMsTUFBTSxHQUFHLENBQUMsRUFBRTtnQkFDcEIsV0FBVyxDQUFDLGlCQUFVLENBQUMsTUFBTSxFQUFFLFFBQVEsRUFBRSxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxFQUFFLEVBQUUsSUFBSSxFQUFFLEtBQUssQ0FBQyxDQUFDO2dCQUM3RSxPQUFPO2FBQ1Y7WUFDRCxTQUFTLEdBQUcsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLFdBQVcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQyxDQUFDO1lBRXhFLElBQUksUUFBUSxHQUFHLFFBQVEsQ0FBQyxHQUFHLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxRQUFRLENBQUMsR0FBRyxFQUFFLEdBQUcsU0FBUyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUM7WUFDNUUsSUFBSSxRQUFRLEdBQUcsR0FBRyxJQUFJLFFBQVEsSUFBSSxDQUFDLEVBQUU7Z0JBQ2pDLFdBQVcsQ0FBQyxpQkFBVSxDQUFDLGFBQWEsRUFBRSxTQUFTLEVBQUUsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsRUFBRSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQyxFQUFFLElBQUksRUFBRSxLQUFLLENBQUMsQ0FBQztnQkFDNUcsT0FBTzthQUNWO1lBRUQsUUFBUSxHQUFHLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQyxDQUFDO1lBQzVFLE9BQU8sR0FBRyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsV0FBVyxFQUFFLENBQUMsR0FBRyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEVBQUUsQ0FBQyxDQUFDO1lBQ2pFLElBQUksS0FBSyxHQUFHLE9BQU8sQ0FBQyxHQUFHLEVBQUUsR0FBRyxRQUFRLENBQUMsR0FBRyxFQUFFLENBQUM7WUFDM0MsV0FBVyxDQUFDLGlCQUFVLENBQUMsV0FBVyxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsS0FBSyxFQUFFLEtBQUssQ0FBQyxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsS0FBSyxHQUFHLFNBQVMsRUFBRSxLQUFLLEdBQUcsU0FBUyxDQUFDLEVBQUUsSUFBSSxFQUFFLEtBQUssQ0FBQyxDQUFDO1lBQ25ILFNBQVMsR0FBRyxLQUFLLENBQUM7UUFDdEIsQ0FBQyxDQUFBO1FBQ0QsSUFBSSxNQUFNLEdBQUcsVUFBQyxLQUEwQjtZQUNwQyxTQUFTLEdBQUcsQ0FBQyxDQUFDO1lBQ2QsVUFBVSxJQUFJLFVBQVUsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUNwQyxDQUFDLENBQUM7UUFDRixJQUFJLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFVBQVUsRUFBRSxPQUFPLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDckQsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUUsTUFBTSxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQ25ELElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsWUFBWSxFQUFFLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQztJQUMxRCxDQUFDO0lBRUQsNkJBQUcsR0FBSCxVQUFJLElBQWEsRUFBRSxPQUFnQixFQUFFLE9BQWdCO1FBQXJELGlCQXFDQztRQXBDRyxJQUFJLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFBRSxPQUFPO1NBQUU7UUFDNUIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7UUFFbkIsNkNBQTZDO1FBQzdDLG1EQUFtRDtRQUNuRCxrQ0FBa0M7UUFDbEMsTUFBTTtRQUNOLDhDQUE4QztRQUM5QyxJQUFJLFNBQVMsR0FBVyxHQUFHLENBQUM7UUFDNUIsSUFBSSxJQUFJLEVBQUU7WUFDTixTQUFTLEdBQUcsSUFBSSxDQUFDO1NBQ3BCO1FBQ0QsSUFBSSxDQUFDLFlBQVksQ0FBQzs7Ozs7d0JBQ2Qsa0JBQVEsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLFdBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQzt3QkFDM0MscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsZUFBZSxDQUFDLENBQUM7d0JBQzNDLE9BQU8sR0FBRyxJQUFJLENBQUM7d0JBQ25CLHFCQUFxQjt3QkFDckIsT0FBTyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsT0FBTyxDQUFDO3dCQUNqQyxJQUFJO3dCQUNKLElBQUksT0FBTyxFQUFFOzRCQUNULE9BQU8sR0FBRyxPQUFPLENBQUM7eUJBQ3JCO3dCQUNHLFFBQVEsR0FBa0I7NEJBQzFCLElBQUksRUFBRSxJQUFJLENBQUMsTUFBTTs0QkFDakIsU0FBUyxFQUFDLElBQUksQ0FBQyxTQUFTOzRCQUN4QixPQUFPLEVBQUUsT0FBTzs0QkFDaEIsS0FBSyxFQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsS0FBSzs0QkFDM0IsTUFBTSxFQUFFLE9BQU87eUJBQ2xCLENBQUM7d0JBQ0YscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxZQUFZLEVBQUUsQ0FBQzt3QkFDbkMscUJBQU0sa0JBQVEsQ0FBQyxRQUFRLENBQUMsUUFBUSxDQUFDLFdBQUksQ0FBQyxPQUFPLEVBQUUsUUFBUSxDQUFDLEVBQUE7O3dCQUF4RCxTQUF3RCxDQUFDO3dCQUN6RCxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO3dCQUMzQyxPQUFPLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO3dCQUNwQixrQkFBUSxDQUFDLE9BQU8sR0FBRyxLQUFLLENBQUM7d0JBQ3pCLGtCQUFRLENBQUMsU0FBUyxHQUFHLEtBQUssQ0FBQzs7OzthQUM5QixFQUFFLFNBQVMsQ0FBQyxDQUFDO0lBQ2xCLENBQUM7SUFFRCw4QkFBSSxHQUFKLFVBQUssSUFBYTtRQUFsQixpQkF1QkM7UUF0QkcsSUFBSSxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQUUsT0FBTztTQUFFO1FBQzVCLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1FBQ25CLElBQUksU0FBUyxHQUFXLENBQUMsQ0FBQztRQUMxQixJQUFJLElBQUksRUFBRTtZQUNOLFNBQVMsR0FBRyxJQUFJLENBQUM7U0FDcEI7UUFDRCw2Q0FBNkM7UUFDN0MsbUJBQW1CO1FBQ25CLHNDQUFzQztRQUN0QyxNQUFNO1FBQ04sSUFBSSxDQUFDLFlBQVksQ0FBQztZQUNkLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLG1CQUFtQixDQUFDLENBQUM7WUFDbkQsb0NBQW9DO1lBQ3BDLHlCQUF5QjtZQUN6Qix5Q0FBeUM7WUFDekMsaUNBQWlDO1lBQ2pDLGtDQUFrQztZQUNsQyxLQUFLO1lBQ0wsd0RBQXdEO1lBQ3hELGtCQUFRLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQyxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxrQkFBa0IsQ0FBQyxLQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsVUFBVSxFQUFFLEtBQUksQ0FBQyxNQUFNLEVBQUUsSUFBSSxFQUFFLEtBQUssQ0FBQyxDQUFDO1lBQzFILGtCQUFRLENBQUMsUUFBUSxDQUFDLFlBQVksRUFBRSxDQUFDO1FBQ3JDLENBQUMsRUFBRSxTQUFTLENBQUMsQ0FBQztJQUNsQixDQUFDO0lBRUQsdUNBQWEsR0FBYjtRQUNJLE9BQU8sSUFBSSxDQUFDLE1BQU0sQ0FBQTtJQUN0QixDQUFDO0lBRUQ7Ozs7T0FJRztJQUNILGlDQUFPLEdBQVAsVUFBUSxJQUFZLEVBQUUsUUFBaUM7UUFBdkQsaUJBbUJDO1FBbEJHLElBQUksSUFBSSxJQUFJLE9BQU8sRUFBRTtZQUNqQix3Q0FBd0M7U0FDM0M7UUFDRCxPQUFPLElBQUksT0FBTyxDQUFVLFVBQUMsT0FBTztZQUNoQyxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsU0FBTyxJQUFNLEVBQUUsVUFBTyxHQUFHLEVBQUUsTUFBaUI7Ozs7OzRCQUNsRSxJQUFJLEdBQUcsRUFBRTtnQ0FBRSxPQUFPLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDO2dDQUFDLHNCQUFPOzZCQUFFOzRCQUNwQyxJQUFJLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxNQUFNLENBQUMsQ0FBQzs0QkFDbEMsSUFBSSxJQUFJLEVBQUU7Z0NBQ04sSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7Z0NBQ3hDLElBQUksQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDO2dDQUNqQixFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxLQUFLLEVBQUUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxNQUFNLEVBQUUsU0FBUyxFQUFFLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQzs2QkFDdkU7NEJBQ0QsbURBQW1EOzRCQUNuRCw0Q0FBNEM7NEJBQzVDLEtBQUEsUUFBUSxDQUFBOzs0QkFGUixtREFBbUQ7NEJBQ25ELDRDQUE0Qzs0QkFDNUMsd0JBQVE7NEJBQUsscUJBQU0sUUFBUSxDQUFDLElBQUksQ0FBQyxFQUFBOzs0QkFBckIsS0FBQSxDQUFDLFNBQW9CLENBQUMsQ0FBQTs7OzRCQUZsQyxtREFBbUQ7NEJBQ25ELDRDQUE0Qzs0QkFDNUMsR0FBbUM7NEJBQ25DLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQzs7OztpQkFDakIsQ0FBQyxDQUFDO1FBQ1AsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUQ7OztPQUdHO0lBQ0gsb0NBQVUsR0FBVixVQUFXLEtBQWE7SUFFeEIsQ0FBQztJQUVTLG1DQUFTLEdBQW5CO1FBQ0ksRUFBRSxDQUFDLFdBQVcsQ0FBQyxjQUFjLEVBQUUsQ0FBQztJQUNwQyxDQUFDO0lBL1BnQixlQUFlO1FBRG5DLE9BQU87T0FDYSxlQUFlLENBZ1FuQztJQUFELHNCQUFDO0NBaFFELEFBZ1FDLENBaFE0QyxFQUFFLENBQUMsU0FBUyxHQWdReEQ7a0JBaFFvQixlQUFlIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGNvbVNwU2tlbGV0b24gZnJvbSBcIi4uLy4uL2VuZ2luZXMvY29tcG9uZW50cy9jb21TcFNrZWxldG9uXCI7XG5pbXBvcnQgZ2FtZUNvbmZpZyBmcm9tIFwiLi4vLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBPMUhELCB7IG1hbmFnZXJzLCBtb2R1bGVzLCBzZXJ2aWNlcyB9IGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IEdBTUVfTU9ERSB9IGZyb20gXCIuLi8uLi9lbmdpbmVzL21hbmFnZXJzL2dhbWVDb250ZW50L2dhbWVNb2RlX2pzb25cIjtcbmltcG9ydCB7IFJFV0FSRF9UWVBFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZVwiO1xuaW1wb3J0IHsgR0FNRV9FVkVOVCwgUEFHRSwgVE9VQ0hfVFlQRSB9IGZyb20gXCIuLi9FbnVtXCI7XG5pbXBvcnQgeyBJSW5HYW1lUGFnZVByYW1zLCBJTG9zZVBhZ2VQcmFtcywgSU5vcm1hbExldmVsU3RydWN0LCBJVGlwc1BhZ2VQcmFtcywgSVdpblBhZ2VQcmFtcyB9IGZyb20gXCIuLi9JbnRlcmZhY2VcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vTWFpblJvb3RcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE5vcm1hbExldmVsQmFzZSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgcHJvdGVjdGVkIGxldmVsSW5mbzogSU5vcm1hbExldmVsU3RydWN0ID0gbnVsbDtcbiAgICBwcm90ZWN0ZWQgdGl0bGU6IHN0cmluZyA9IG51bGw7XG4gICAgcHJvdGVjdGVkIHRpcHM6IHN0cmluZyA9IG51bGw7XG4gICAgcHJvdGVjdGVkIGhhZEVuZDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByb3RlY3RlZCBtX21vZGU6IEdBTUVfTU9ERSA9IEdBTUVfTU9ERS5OT1JNQUw7XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9TVEFSVCwgdGhpcy50b3VjaFNjZW5lLmJpbmQodGhpcykpO1xuICAgICAgICBPMUhELm9uKEdBTUVfRVZFTlQuR0FNRV9QQVVTRSwgdGhpcy5wYXVzZUdhbWUuYmluZCh0aGlzKSk7XG4gICAgICAgIE8xSEQub24oR0FNRV9FVkVOVC5HQU1FX1JFU1VNRSwgdGhpcy5yZXN1bWVHYW1lLmJpbmQodGhpcykpO1xuICAgICAgICBPMUhELm9uKEdBTUVfRVZFTlQuT05fVElQU19HT1QsIHRoaXMub25HZXRUaXAuYmluZCh0aGlzKSk7XG4gICAgICAgIE8xSEQub24oR0FNRV9FVkVOVC5PTl9BTlNXRVJfR09ULCB0aGlzLm9uR2V0QW5zd2VyLmJpbmQodGhpcykpO1xuICAgIH1cblxuICAgIFxuICAgIGdldExldmVsSW5mbygpe1xuICAgICAgICByZXR1cm4gdGhpcy5sZXZlbEluZm87XG4gICAgfVxuXG4gICAgb25HZXRBbnN3ZXIoKSB7XG5cbiAgICB9XG4gICAgb25HZXRUaXAoKSB7XG5cbiAgICB9XG4gICAgcGF1c2VHYW1lKCkgeyB9XG5cbiAgICByZXN1bWVHYW1lKCkgeyB9XG5cbiAgICB0b3VjaFNjZW5lKGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgbGV0IHBvczogY2MuVmVjMiA9IGUuZ2V0TG9jYXRpb24oKTtcbiAgICAgICAgcG9zID0gdGhpcy5ub2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHBvcyk7XG4gICAgICAgIC8vIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5tZCk7XG4gICAgICAgIC8vIG1haW5Sb290LlVJUm9vdC5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgLy8gbm9kZS5zZXRQb3NpdGlvbihwb3MpO1xuICAgICAgICAvLyBub2RlLmdldENvbXBvbmVudChjb21TcFNrZWxldG9uKS5wbGF5QW5pbWF0aW9uKFwiYW5pbWF0aW9uXCIpLnN0YXJ0KGZhbHNlKS5vbkNvbXBsZXRlKDEsICgpID0+IHtcbiAgICAgICAgLy8gICAgIG5vZGUucmVtb3ZlRnJvbVBhcmVudCgpO1xuICAgICAgICAvLyB9KTtcbiAgICB9XG5cbiAgICBhc3luYyBJbml0KGluZm86IElOb3JtYWxMZXZlbFN0cnVjdCkge1xuICAgICAgICB0aGlzLmxldmVsSW5mbyA9IGluZm87XG4gICAgICAgIHRoaXMubV9tb2RlID0gaW5mby5tb2RlO1xuICAgICAgICB0aGlzLnRpcHMgPSBpbmZvLnRpcHM7XG4gICAgICAgIC8vIGNvbnNvbGUud2FybihcIuWFs+WNoeWIneWni+WMllwiLCB0aGlzLmxldmVsSW5mbyk7XG4gICAgICAgIGxldCBpbkdhbWVQcmFtczogSUluR2FtZVBhZ2VQcmFtcyA9IHtcbiAgICAgICAgICAgIG1vZGU6IHRoaXMubV9tb2RlLFxuICAgICAgICAgICAgbGV2ZWxJbmZvOnRoaXMubGV2ZWxJbmZvLFxuICAgICAgICAgICAgdGl0bGU6IGluZm8udGl0bGUsXG4gICAgICAgICAgICB0aXBzOiBpbmZvLnRpcHMsXG4gICAgICAgICAgICBoaWRlVGl0bGU6IGluZm8uaGlkZVRpdGxlXG4gICAgICAgIH1cblxuICAgICAgICBPMUhELm9uKEdBTUVfRVZFTlQuT05fQlROX1RJUFMsIHRoaXMuT25UaXBzLmJpbmQodGhpcykpO1xuXG4gICAgICAgIGF3YWl0IG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuSU5HQU1FUEFHRSwgaW5HYW1lUHJhbXMpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcbiAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VQYWdlKFBBR0UuVElQU1BBR0UpO1xuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICBsZXQgbm9kZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkd1YW5nR3VhbmdcIik7XG4gICAgICAgICAgICBjYy50d2Vlbihub2RlKS50bygxLCB7IG9wYWNpdHk6IDAgfSkuY2FsbCgoKSA9PiB7IG5vZGUuYWN0aXZlID0gZmFsc2U7IH0pLnN0YXJ0KCk7XG4gICAgICAgIH0sIDAuNSk7XG4gICAgfVxuXG4gICAgT25UaXBzKCkge1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5wYXVzZUFsbCgpO1xuICAgICAgICBsZXQgcmV3YXJkRnVuOiAoKSA9PiB2b2lkID0gbnVsbDtcbiAgICAgICAgLy8gY29uc29sZS5lcnJvcih0aGlzLmxldmVsSW5mby5yZXdhcmQpO1xuICAgICAgICBpZiAodGhpcy5sZXZlbEluZm8ucmV3YXJkKSB7XG4gICAgICAgICAgICByZXdhcmRGdW4gPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS53YXJuKFwiISEh5rKh5pyJXCIpO1xuICAgICAgICAgICAgICAgIGlmICghbWFpblJvb3QuR290VGlwcykge1xuICAgICAgICAgICAgICAgICAgICBzZXJ2aWNlcygpLnVzZXJTcnYuc2V0Q29pbnMoMSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0dldFJld2FyZGVkKFJFV0FSRF9UWVBFLkNPSU4sIDEpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHRpcHNQcmFtczogSVRpcHNQYWdlUHJhbXMgPSB7XG4gICAgICAgICAgICBtb2RlOiB0aGlzLm1fbW9kZSxcbiAgICAgICAgICAgIGxldmVsSW5mbzp0aGlzLmxldmVsSW5mbyxcbiAgICAgICAgICAgIHRpcHM6IHRoaXMudGlwcyxcbiAgICAgICAgICAgIG9uUmV3YXJkOiByZXdhcmRGdW4sXG4gICAgICAgICAgICBvbkNsb3NlOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucmVzdW1lQWxsKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5USVBTUEFHRSwgdGlwc1ByYW1zKTtcbiAgICB9XG5cbiAgICBPZmZUb3VjaE1vdmUobm9kZTogY2MuTm9kZSwgZXZlbnQ/OiBjYy5Ob2RlLkV2ZW50VHlwZSkge1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcInF1eGlhb1wiLG5vZGUubmFtZSk7XG5cbiAgICAgICAgc3dpdGNoIChldmVudCkge1xuICAgICAgICAgICAgY2FzZSBjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9NT1ZFOlxuICAgICAgICAgICAgICAgIG5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQ6XG4gICAgICAgICAgICBjYXNlIGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTDpcbiAgICAgICAgICAgICAgICBub2RlLm9mZihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQpO1xuICAgICAgICAgICAgICAgIG5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgIG5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUpO1xuICAgICAgICAgICAgICAgIG5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCk7XG4gICAgICAgICAgICAgICAgbm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfQ0FOQ0VMKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH1cblxuICAgIFJlZ2lzdGVyVG91Y2hNb3ZlKG5vZGU6IGNjLk5vZGUsIHJlZ2lzdGVyRnVuOiAodHlwZTogVE9VQ0hfVFlQRSwgb3V0VmVjOiBjYy5WZWMyLCBkZWx0YVZlYz86IGNjLlZlYzIsIG5vZGU/OiBjYy5Ob2RlLCBldmVudD86IGNjLkV2ZW50LkV2ZW50VG91Y2gpID0+IHZvaWQsXG4gICAgICAgIHJlbGVhc2VGdW4/OiAoZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpID0+IHZvaWQpIHtcbiAgICAgICAgbGV0IHRvdWNoRGlyOiBjYy5WZWMyID0gY2MudjIoKTtcbiAgICAgICAgbGV0IHRvdWNoRGlyMTogY2MuVmVjMiA9IGNjLnYyKCk7XG4gICAgICAgIGxldCBsYXN0UmF0aW86IG51bWJlciA9IDE7XG5cbiAgICAgICAgbGV0IG1vdmVGdW4gPSAoZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpID0+IHtcbiAgICAgICAgICAgIGxldCBzdGFydERpcjogY2MuVmVjMiA9IG51bGw7XG4gICAgICAgICAgICBsZXQgcmVhbERpcjogY2MuVmVjMiA9IG51bGw7XG4gICAgICAgICAgICBsZXQgdG91Y2hlczogY2MuVG91Y2hbXSA9IGV2ZW50LmdldFRvdWNoZXMoKTtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUud2Fybih0b3VjaGVzLmxlbmd0aCk7XG4gICAgICAgICAgICB0b3VjaERpciA9IHRvdWNoZXNbMF0uZ2V0TG9jYXRpb24oKS5zdWIodG91Y2hlc1swXS5nZXRTdGFydExvY2F0aW9uKCkpO1xuICAgICAgICAgICAgaWYgKHRvdWNoZXMubGVuZ3RoIDwgMikge1xuICAgICAgICAgICAgICAgIHJlZ2lzdGVyRnVuKFRPVUNIX1RZUEUuU0lOR0xFLCB0b3VjaERpciwgdG91Y2hlc1swXS5nZXREZWx0YSgpLCBub2RlLCBldmVudCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdG91Y2hEaXIxID0gdG91Y2hlc1sxXS5nZXRMb2NhdGlvbigpLnN1Yih0b3VjaGVzWzFdLmdldFN0YXJ0TG9jYXRpb24oKSk7XG5cbiAgICAgICAgICAgIGxldCBjb3NBbmdsZSA9IHRvdWNoRGlyLmRvdCh0b3VjaERpcjEpIC8gKHRvdWNoRGlyLm1hZygpICogdG91Y2hEaXIxLm1hZygpKTtcbiAgICAgICAgICAgIGlmIChjb3NBbmdsZSA+IDAuNSAmJiBjb3NBbmdsZSA8PSAxKSB7XG4gICAgICAgICAgICAgICAgcmVnaXN0ZXJGdW4oVE9VQ0hfVFlQRS5ET1VCTEVfU0xJREVSLCB0b3VjaERpcjEsIHRvdWNoZXNbMF0uZ2V0RGVsdGEoKS5zY2FsZShjYy52MigwLjgsIDAuOCkpLCBub2RlLCBldmVudCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBzdGFydERpciA9IHRvdWNoZXNbMF0uZ2V0U3RhcnRMb2NhdGlvbigpLnN1Yih0b3VjaGVzWzFdLmdldFN0YXJ0TG9jYXRpb24oKSk7XG4gICAgICAgICAgICByZWFsRGlyID0gdG91Y2hlc1swXS5nZXRMb2NhdGlvbigpLnN1Yih0b3VjaGVzWzFdLmdldExvY2F0aW9uKCkpO1xuICAgICAgICAgICAgbGV0IHJhdGlvID0gcmVhbERpci5tYWcoKSAvIHN0YXJ0RGlyLm1hZygpO1xuICAgICAgICAgICAgcmVnaXN0ZXJGdW4oVE9VQ0hfVFlQRS5ET1VCTEVfWk9PTSwgY2MudjIocmF0aW8sIHJhdGlvKSwgY2MudjIocmF0aW8gLSBsYXN0UmF0aW8sIHJhdGlvIC0gbGFzdFJhdGlvKSwgbm9kZSwgZXZlbnQpO1xuICAgICAgICAgICAgbGFzdFJhdGlvID0gcmF0aW87XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGVuZEZ1biA9IChldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkgPT4ge1xuICAgICAgICAgICAgbGFzdFJhdGlvID0gMTtcbiAgICAgICAgICAgIHJlbGVhc2VGdW4gJiYgcmVsZWFzZUZ1bihldmVudCk7XG4gICAgICAgIH07XG4gICAgICAgIG5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgbW92ZUZ1biwgdGhpcyk7XG4gICAgICAgIG5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCBlbmRGdW4sIHRoaXMpO1xuICAgICAgICBub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgZW5kRnVuLCB0aGlzKTtcbiAgICB9XG5cbiAgICBXaW4odGltZT86IG51bWJlciwganlJbmRleD86IG51bWJlciwgdXNlclN0cj86IHN0cmluZykge1xuICAgICAgICBpZiAodGhpcy5oYWRFbmQpIHsgcmV0dXJuOyB9XG4gICAgICAgIHRoaXMuaGFkRW5kID0gdHJ1ZTtcblxuICAgICAgICAvLyB0aGlzLlNob3dPYmooXCJYel9acVwiLCAobm9kZTogY2MuTm9kZSkgPT4ge1xuICAgICAgICAvLyAgICAgLy8gbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJodWFxdWFuXCIpO1xuICAgICAgICAvLyAgICAgbm9kZS5zZXRQb3NpdGlvbihwb3NpdGlvbik7XG4gICAgICAgIC8vIH0pO1xuICAgICAgICAvLyBtYWluUm9vdC5VSVN5c3RlbS5DbG9zZVBhZ2UoUEFHRS5USVBTUEFHRSk7XG4gICAgICAgIGxldCBkZWxheVRpbWU6IG51bWJlciA9IDMuNTtcbiAgICAgICAgaWYgKHRpbWUpIHtcbiAgICAgICAgICAgIGRlbGF5VGltZSA9IHRpbWU7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VQYWdlKFBBR0UuVElQU1BBR0UpO1xuICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC93aW4nKTtcbiAgICAgICAgICAgIGxldCB3aW5UZXN0ID0gbnVsbDtcbiAgICAgICAgICAgIC8vIGlmIChpc1VzZVN0cmluZykge1xuICAgICAgICAgICAgd2luVGVzdCA9IHRoaXMubGV2ZWxJbmZvLndpblRleHQ7XG4gICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICBpZiAodXNlclN0cikge1xuICAgICAgICAgICAgICAgIHdpblRlc3QgPSB1c2VyU3RyO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGV0IHdpblByYW1zOiBJV2luUGFnZVByYW1zID0ge1xuICAgICAgICAgICAgICAgIG1vZGU6IHRoaXMubV9tb2RlLFxuICAgICAgICAgICAgICAgIGxldmVsSW5mbzp0aGlzLmxldmVsSW5mbyxcbiAgICAgICAgICAgICAgICB3aW5UZXh0OiB3aW5UZXN0LFxuICAgICAgICAgICAgICAgIGluZGV4OiB0aGlzLmxldmVsSW5mby5sZXZlbCxcbiAgICAgICAgICAgICAgICBqeUluZGU6IGp5SW5kZXhcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnN0b3BBbGxTb3VuZCgpO1xuICAgICAgICAgICAgYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5XSU5QQUdFLCB3aW5QcmFtcyk7XG4gICAgICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5BZGRMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ+mHjee9rjEnKTtcbiAgICAgICAgICAgIG1haW5Sb290LkdvdFRpcHMgPSBmYWxzZTtcbiAgICAgICAgICAgIG1haW5Sb290LkdvdEFuc3dlciA9IGZhbHNlO1xuICAgICAgICB9LCBkZWxheVRpbWUpO1xuICAgIH1cblxuICAgIExvc2UodGltZT86IG51bWJlcikge1xuICAgICAgICBpZiAodGhpcy5oYWRFbmQpIHsgcmV0dXJuOyB9XG4gICAgICAgIHRoaXMuaGFkRW5kID0gdHJ1ZTtcbiAgICAgICAgbGV0IGRlbGF5VGltZTogbnVtYmVyID0gMjtcbiAgICAgICAgaWYgKHRpbWUpIHtcbiAgICAgICAgICAgIGRlbGF5VGltZSA9IHRpbWU7XG4gICAgICAgIH1cbiAgICAgICAgLy8gdGhpcy5TaG93T2JqKFwiWHpfQ3dcIiwgKG5vZGU6IGNjLk5vZGUpID0+IHtcbiAgICAgICAgLy8gICAgIGlmKHBvc2l0aW9uKVxuICAgICAgICAvLyAgICAgICAgIG5vZGUuc2V0UG9zaXRpb24ocG9zaXRpb24pO1xuICAgICAgICAvLyB9KTtcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9pbkxldmVsJyk7XG4gICAgICAgICAgICAvLyBsZXQgbG9zZVByYW1zOiBJTG9zZVBhZ2VQcmFtcyA9IHtcbiAgICAgICAgICAgIC8vICAgICBtb2RlOiB0aGlzLm1fbW9kZSxcbiAgICAgICAgICAgIC8vICAgICBsb3NlVGV4dDogdGhpcy5sZXZlbEluZm8ubG9zZVRleHQsXG4gICAgICAgICAgICAvLyAgICAgdGlwczogdGhpcy5sZXZlbEluZm8udGlwcyxcbiAgICAgICAgICAgIC8vICAgICBpbmRleDogdGhpcy5sZXZlbEluZm8ubGV2ZWxcbiAgICAgICAgICAgIC8vIH07XG4gICAgICAgICAgICAvLyBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkxPU0VQQUdFLCBsb3NlUHJhbXMpO1xuICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uTG9hZExldmVsKG1haW5Sb290LkxldmVsU3lzdGVtLkdldFNpZ25sZUxldmVsSW5mbyh0aGlzLm1fbW9kZSkuYnVuZGxlTmFtZSwgdGhpcy5tX21vZGUsIG51bGwsIGZhbHNlKTtcbiAgICAgICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlQWxsUGFnZSgpO1xuICAgICAgICB9LCBkZWxheVRpbWUpO1xuICAgIH1cblxuICAgIGdldEhhc0VuZEdhbWUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmhhZEVuZFxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWxleekuuS4gOS4qumihOWItuS9k+WIsOWcuuS4ilxuICAgICAqIEBwYXJhbSBuYW1lIOmihOWItuS9k+eahOWQjeWtl++8jOmihOWItuS9k+mcgOimgeS9jeS6jkdhbWVmcmFtZUJ1bmRsZS9PYmrkuItcbiAgICAgKiBAcGFyYW0gY2FsbGJhY2sg5Yqg6L295a6M5oiQ5Zue6LCDLOWKoOi9veWHuueahOiKgueCueS4uuWPguaVsFxuICAgICAqL1xuICAgIFNob3dPYmoobmFtZTogc3RyaW5nLCBjYWxsYmFjazogKG5vZGU6IGNjLk5vZGUpID0+IHZvaWQpOiBQcm9taXNlPGNjLk5vZGU+IHtcbiAgICAgICAgaWYgKG5hbWUgPT0gXCJYel9Dd1wiKSB7XG4gICAgICAgICAgICAvLyBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImN1b1wiKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8Y2MuTm9kZT4oKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIG1haW5Sb290LmZyYW1lQnVuZGxlLmxvYWQoYE9iai8ke25hbWV9YCwgYXN5bmMgKGVyciwgcHJlZmFiOiBjYy5QcmVmYWIpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXJyKSB7IGNvbnNvbGUuZXJyb3IoZXJyKTsgcmV0dXJuOyB9XG4gICAgICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZShwcmVmYWIpO1xuICAgICAgICAgICAgICAgIGlmIChub2RlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubm9kZSAmJiAodGhpcy5ub2RlLmFkZENoaWxkKG5vZGUpKTtcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5zY2FsZSA9IDAuMTtcbiAgICAgICAgICAgICAgICAgICAgY2MudHdlZW4obm9kZSkudG8oMC4zLCB7IHNjYWxlOiAxIH0sIHsgZWFzaW5nOiAnYmFja091dCcgfSkuc3RhcnQoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgLy8gbm9kZS5zZXRQb3NpdGlvbihvYmo/b2JqLmdldFBvc2l0aW9uKCk6Y2MudjIoKSk7XG4gICAgICAgICAgICAgICAgLy8gbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJodWFxdWFuXCIpO1xuICAgICAgICAgICAgICAgIGNhbGxiYWNrICYmIChhd2FpdCBjYWxsYmFjayhub2RlKSk7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZShub2RlKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiAg5pu05paw5qCH6aKYXG4gICAgICogQHBhcmFtIHRpdGxlIOagh+mimOWGheWuuVxuICAgICAqL1xuICAgIHJlTmV3VGlUbGUodGl0bGU6IHN0cmluZykge1xuXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uRGVzdHJveSgpOiB2b2lkIHtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc3RvcEFsbEVmZmVjdHMoKTtcbiAgICB9XG59Il19