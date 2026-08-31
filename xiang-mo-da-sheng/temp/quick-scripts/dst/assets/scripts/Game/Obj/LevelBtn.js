
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/LevelBtn.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b48e3F1HZFDlLlDB11eczyr', 'LevelBtn');
// scripts/Game/Obj/LevelBtn.ts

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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var gameEngine_1 = require("../../engines/gameEngine");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var ClickBase_1 = require("../Base/ClickBase");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var LevelBtn = /** @class */ (function (_super) {
    __extends(LevelBtn, _super);
    function LevelBtn() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_levelNum = 1;
        _this.lockBg = null;
        _this.selcetSp = null;
        _this.m_numLabel = null;
        _this.m_mode = gameMode_json_1.GAME_MODE.NORMAL;
        _this.lastBtn = null;
        _this.levelObj = null;
        _this.ShowImg = null;
        _this.isStartGame = false;
        _this.subPowerLb = null;
        _this.powerNode = null;
        _this.lb_level = null;
        _this.levelLayout = null;
        _this.levelLb = null;
        _this.imgStr = '';
        return _this;
    }
    Object.defineProperty(LevelBtn.prototype, "locked", {
        get: function () {
            // return this.m_levelNum>mainRoot.LevelSystem.GetFarLevel(this.m_mode);
            return MainRoot_1.default.LevelSystem.GetUnlockLevel(this.m_mode).indexOf(this.m_levelNum) < 0 && !gameEngine_1.default.getServices().userSrv.getLevelAllUnlockFlag();
        },
        enumerable: false,
        configurable: true
    });
    LevelBtn.prototype.onLoad = function () {
        var _this = this;
        this.node.on(cc.Node.EventType.TOUCH_START, this.ClickDown, this);
        // this.node.on(cc.Node.EventType.TOUCH_END, this.ClickUp, this);
        this.node.on(cc.Node.EventType.TOUCH_START, this.OnDown, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.OnUp, this);
        // this.node.on(cc.Node.EventType.TOUCH_END, this.OnUp, this);
        gameEngine_1.default.on('refrashAll', function () {
            _this.Refresh();
        }, this);
    };
    LevelBtn.prototype.Init = function (levelNum, mode, obj) {
        return __awaiter(this, void 0, void 0, function () {
            var flag2;
            return __generator(this, function (_a) {
                this.m_mode = mode;
                this.levelObj = obj;
                // console.log("关卡:",obj);
                this.m_levelNum = levelNum;
                this.ShowImg = this.node.getChildByName("Layer").getChildByName("showImg").getComponent(cc.Sprite);
                this.m_numLabel = this.node.getChildByName("Layer").getChildByName("LevelNum").getComponent(cc.Label);
                this.lb_level = this.node.getChildByName("Layer").getChildByName("lbLevel").getComponent(cc.Label);
                this.levelLayout = this.node.getChildByName("level");
                this.levelLb = this.levelLayout.getChildByName("labelLevel").getComponent(cc.Label);
                switch (mode) {
                    case gameMode_json_1.GAME_MODE.NORMAL: {
                        this.levelLb.string = (gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel + 1).toString() + "关";
                        break;
                    }
                }
                // this.lb_level.string = this.m_levelNum.toString();
                this.m_numLabel.string = obj["levelTitle"]; //levelNum.toString();
                this.imgStr = obj["levelImg"];
                if (this.imgStr != null && this.imgStr != '') {
                    this.LoadImg();
                }
                this.powerNode = this.node.getChildByName("power");
                this.lockBg = this.node.getChildByName("lockBg");
                this.selcetSp = this.node.getChildByName("select");
                this.subPowerLb = this.powerNode.getChildByName("subPowerLb").getComponent(cc.Label);
                this.subPowerLb.string = "-" + obj["subPower"];
                this.levelLayout.active = this.levelObj["infinityFlag"];
                if (this.locked) {
                    this.lockBg.active = true;
                    this.powerNode.active = false;
                    this.levelLayout.active = false;
                }
                flag2 = this.m_levelNum == MainRoot_1.default.LevelSystem.GetFarLevel(this.m_mode);
                if (flag2) {
                    this.selcetSp.active = true;
                }
                return [2 /*return*/];
            });
        });
    };
    LevelBtn.prototype.LoadImg = function () {
        var _this = this;
        MainRoot_1.default.frameBundle.load("Img/Page/LevelMenu/showImg/" + this.imgStr, cc.Texture2D, function (e, Ass) {
            if (e) {
                return;
            }
            var spriteFrame = new cc.SpriteFrame(Ass);
            _this.ShowImg.node.active = true;
            _this.ShowImg.spriteFrame = spriteFrame;
        });
    };
    LevelBtn.prototype.Refresh = function () {
        // console.log("!!!!!!!!!刷新");
        // let flag = this.m_levelNum<=mainRoot.LevelSystem.GetFarLevel(this.m_mode);
        this.isStartGame = false;
        var flag = MainRoot_1.default.LevelSystem.GetUnlockLevel(this.m_mode).indexOf(this.m_levelNum) >= 0 || gameEngine_1.default.getServices().userSrv.getLevelAllUnlockFlag();
        var flag2 = this.m_levelNum == MainRoot_1.default.LevelSystem.GetFarLevel(this.m_mode); //|| (mainRoot.LevelSystem.GetUnlockLevel(this.m_mode).indexOf(this.m_levelNum + 1) < 0 && !this.locked);//this.m_levelNum==mainRoot.LevelSystem.GetFarLevel(this.m_mode);
        // console.log(this.m_levelNum, mainRoot.LevelSystem.GetFarLevel(this.m_mode));
        // this.m_numLabel.node.parent.active = flag;
        this.powerNode.active = false;
        if (flag) {
            this.lockBg.active = false;
            this.powerNode.active = true;
            this.levelLayout.active = this.levelObj["infinityFlag"];
            // node_component.loadResourcesPicture(`Img/Page/LevelMenu/${flag2?'farLevel':'unlock'}`,this.node,mainRoot.frameBundle);
        }
        else {
            this.lockBg.active = true;
            this.powerNode.active = false;
            this.levelLayout.active = false;
        }
        if (flag2) {
            this.selcetSp.active = true;
        }
    };
    LevelBtn.prototype.ClickDown = function () {
        // this.node.scale = 1.1;
    };
    LevelBtn.prototype.ClickUp = function () {
        return __awaiter(this, void 0, void 0, function () {
            var prams, needPower;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
                        gameEngine_1.default.getManagers().soundMgr.playVibrate();
                        if (!!this.isStartGame) return [3 /*break*/, 2];
                        // if(this.m_levelNum == mainRoot.LevelSystem.GetFarLevel(this.m_mode)+1){
                        if (MainRoot_1.default.LevelSystem.GetUnlockLevel(this.m_mode).indexOf(this.m_levelNum) < 0 && !gameEngine_1.default.getServices().userSrv.getLevelAllUnlockFlag()) {
                            prams = {
                                mode: this.m_mode,
                                unlockCall: function () {
                                    MainRoot_1.default.LevelSystem.ChangeLevel(_this.m_levelNum, _this.m_mode);
                                    _this.Refresh();
                                    _this.lastBtn && _this.lastBtn.Refresh();
                                    MainRoot_1.default.UIModel.showMessageBox("\u7B2C" + _this.m_levelNum + "\u5173\u5DF2\u89E3\u9501");
                                },
                                isShowOne: true,
                                allCall: function () {
                                    MainRoot_1.default.UIModel.showMessageBox("\u6240\u6709\u5173\u5361\u5DF2\u89E3\u9501");
                                    MainRoot_1.default.LevelSystem.unAllLock(_this.m_mode);
                                    gameEngine_1.default.emit('refrashAll');
                                },
                                cancel: function () {
                                    _this.isStartGame = false;
                                }
                            };
                            MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.UNLOCKPAGE, prams);
                            // modules().uiControlModule.showDialogBox("解锁关卡", "欣赏小视频解锁这一关", true, (ok) => {
                            // if (ok) {
                            //     mainRoot.LevelSystem.ChangeLevel(this.m_levelNum, this.m_mode);
                            //     this.Refresh();
                            //     this.lastBtn && this.lastBtn.Refresh();
                            //     mainRoot.UIModel.showMessageBox(`第${this.m_levelNum}关已解锁`);
                            // } else {
                            //     this.isStartGame = false;
                            // }
                            // }, null, "欣赏", "不了", 1, 0, "看视频提前解锁关卡");
                            return [2 /*return*/];
                        }
                        needPower = this.levelObj["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - needPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        this.isStartGame = true;
                        // if(this.locked){
                        //     mainRoot.UIModel.showMessageBox("请解锁前面的关卡");
                        //     return;
                        // }
                        // mainRoot.LevelSystem.ChangeLevel(this.m_levelNum);
                        // console.warn('重置2');
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        // managers().soundMgr.stopMusic();
                        // O1HD.getManagers().soundMgr.playSound('mainSound/inLevel').then();
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode, this.m_levelNum).bundleName, this.m_mode, this.m_levelNum, true, this.levelObj["infinityFlag"] ? this.levelObj : null)];
                    case 1:
                        // managers().soundMgr.stopMusic();
                        // O1HD.getManagers().soundMgr.playSound('mainSound/inLevel').then();
                        _a.sent();
                        // console.info("#记录按钮操作");
                        gameEngine_1.services().userSrv.setPower(-needPower, true, true);
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.LEVELMENU);
                        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.MODEMENU);
                        this.scheduleOnce(function () {
                            _this.isStartGame = false;
                        }, 1);
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    LevelBtn.prototype.OnDowning = function (dt) {
    };
    LevelBtn = __decorate([
        ccclass,
        menu('工具组件/选关按钮')
    ], LevelBtn);
    return LevelBtn;
}(ClickBase_1.default));
exports.default = LevelBtn;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxMZXZlbEJ0bi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrREFBMEQ7QUFDMUQsdURBQTZFO0FBRTdFLGtGQUE2RTtBQUM3RSxrRkFBK0U7QUFDL0UsK0NBQTBDO0FBQzFDLGdDQUErQjtBQUUvQix3Q0FBbUM7QUFFN0IsSUFBQSxLQUFnRCxFQUFFLENBQUMsVUFBVSxFQUEzRCxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQUEsRUFBRSxJQUFJLFVBQUEsRUFBRSxnQkFBZ0Isc0JBQWtCLENBQUM7QUFJcEU7SUFBc0MsNEJBQVM7SUFBL0M7UUFBQSxxRUFnTUM7UUEvTFcsZ0JBQVUsR0FBVyxDQUFDLENBQUM7UUFDdkIsWUFBTSxHQUFZLElBQUksQ0FBQztRQUN2QixjQUFRLEdBQVcsSUFBSSxDQUFDO1FBQ3hCLGdCQUFVLEdBQWEsSUFBSSxDQUFDO1FBQzVCLFlBQU0sR0FBYyx5QkFBUyxDQUFDLE1BQU0sQ0FBQztRQUV0QyxhQUFPLEdBQWEsSUFBSSxDQUFDO1FBRXpCLGNBQVEsR0FBUSxJQUFJLENBQUM7UUFFcEIsYUFBTyxHQUFjLElBQUksQ0FBQTtRQUV6QixpQkFBVyxHQUFZLEtBQUssQ0FBQztRQUU3QixnQkFBVSxHQUFZLElBQUksQ0FBQztRQUUzQixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBRXpCLGNBQVEsR0FBWSxJQUFJLENBQUM7UUFFekIsaUJBQVcsR0FBVyxJQUFJLENBQUM7UUFFM0IsYUFBTyxHQUFZLElBQUksQ0FBQztRQUV4QixZQUFNLEdBQVcsRUFBRSxDQUFBOztJQXVLL0IsQ0FBQztJQXRLRyxzQkFBWSw0QkFBTTthQUFsQjtZQUNJLHdFQUF3RTtZQUN4RSxPQUFPLGtCQUFRLENBQUMsV0FBVyxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsTUFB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SUFDcEIsQ0FBQztJQS9MZ0IsUUFBUTtRQUY1QixPQUFPO1FBQ1AsSUFBSSxDQUFDLFdBQVcsQ0FBQztPQUNHLFFBQVEsQ0FnTTVCO0lBQUQsZUFBQztDQWhNRCxBQWdNQyxDQWhNcUMsbUJBQVMsR0FnTTlDO2tCQWhNb0IsUUFBUSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi8uLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMsIG1vZHVsZXMsIHNlcnZpY2VzIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IG5vZGVfY29tcG9uZW50IGZyb20gXCIuLi8uLi9lbmdpbmVzL2xpYnMvbm9kZV9jb21wb25lbnRcIjtcbmltcG9ydCB7IEdBTUVfTU9ERSB9IGZyb20gXCIuLi8uLi9lbmdpbmVzL21hbmFnZXJzL2dhbWVDb250ZW50L2dhbWVNb2RlX2pzb25cIjtcbmltcG9ydCB7IFJFV0FSRF9UWVBFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZVwiO1xuaW1wb3J0IENsaWNrQmFzZSBmcm9tIFwiLi4vQmFzZS9DbGlja0Jhc2VcIjtcbmltcG9ydCB7IFBBR0UgfSBmcm9tIFwiLi4vRW51bVwiO1xuaW1wb3J0IHsgSVVubG9ja1BhZ2VQcmFtcyB9IGZyb20gXCIuLi9JbnRlcmZhY2VcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vTWFpblJvb3RcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSwgZGlzYWxsb3dNdWx0aXBsZSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBtZW51KCflt6Xlhbfnu4Tku7Yv6YCJ5YWz5oyJ6ZKuJylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsQnRuIGV4dGVuZHMgQ2xpY2tCYXNlIHtcbiAgICBwcml2YXRlIG1fbGV2ZWxOdW06IG51bWJlciA9IDE7XG4gICAgcHJpdmF0ZSBsb2NrQmc6IGNjLk5vZGUgPSBudWxsO1xuICAgIHByaXZhdGUgc2VsY2V0U3A6Y2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtX251bUxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBtX21vZGU6IEdBTUVfTU9ERSA9IEdBTUVfTU9ERS5OT1JNQUw7XG5cbiAgICBwdWJsaWMgbGFzdEJ0bjogTGV2ZWxCdG4gPSBudWxsO1xuXG4gICAgcHVibGljIGxldmVsT2JqOiBhbnkgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBTaG93SW1nOiBjYy5TcHJpdGUgPSBudWxsXG5cbiAgICBwcml2YXRlIGlzU3RhcnRHYW1lOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBwcml2YXRlIHN1YlBvd2VyTGI6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBwb3dlck5vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBwcml2YXRlIGxiX2xldmVsOmNjLkxhYmVsID0gbnVsbDtcblxuICAgIHByaXZhdGUgbGV2ZWxMYXlvdXQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBwcml2YXRlIGxldmVsTGI6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBpbWdTdHI6IHN0cmluZyA9ICcnXG4gICAgcHJpdmF0ZSBnZXQgbG9ja2VkKCkge1xuICAgICAgICAvLyByZXR1cm4gdGhpcy5tX2xldmVsTnVtPm1haW5Sb290LkxldmVsU3lzdGVtLkdldEZhckxldmVsKHRoaXMubV9tb2RlKTtcbiAgICAgICAgcmV0dXJuIG1haW5Sb290LkxldmVsU3lzdGVtLkdldFVubG9ja0xldmVsKHRoaXMubV9tb2RlKS5pbmRleE9mKHRoaXMubV9sZXZlbE51bSkgPCAwICYmICFPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRMZXZlbEFsbFVubG9ja0ZsYWcoKTtcbiAgICB9XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9TVEFSVCwgdGhpcy5DbGlja0Rvd24sIHRoaXMpO1xuICAgICAgICAvLyB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLkNsaWNrVXAsIHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMuT25Eb3duLCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgdGhpcy5PblVwLCB0aGlzKTtcbiAgICAgICAgLy8gdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5PblVwLCB0aGlzKTtcbiAgICAgICAgTzFIRC5vbigncmVmcmFzaEFsbCcsKCk9PntcbiAgICAgICAgICAgIHRoaXMuUmVmcmVzaCgpO1xuICAgICAgICB9LHRoaXMpO1xuICAgIH1cblxuICAgIGFzeW5jIEluaXQobGV2ZWxOdW06IG51bWJlciwgbW9kZTogR0FNRV9NT0RFLCBvYmo/OiBhbnkpIHtcbiAgICAgICAgdGhpcy5tX21vZGUgPSBtb2RlO1xuICAgICAgICB0aGlzLmxldmVsT2JqID0gb2JqO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIuWFs+WNoTpcIixvYmopO1xuICAgICAgICB0aGlzLm1fbGV2ZWxOdW0gPSBsZXZlbE51bTtcbiAgICAgICAgdGhpcy5TaG93SW1nID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiTGF5ZXJcIikuZ2V0Q2hpbGRCeU5hbWUoXCJzaG93SW1nXCIpLmdldENvbXBvbmVudChjYy5TcHJpdGUpXG4gICAgICAgIHRoaXMubV9udW1MYWJlbCA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkxheWVyXCIpLmdldENoaWxkQnlOYW1lKFwiTGV2ZWxOdW1cIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgdGhpcy5sYl9sZXZlbCA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkxheWVyXCIpLmdldENoaWxkQnlOYW1lKFwibGJMZXZlbFwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICB0aGlzLmxldmVsTGF5b3V0ID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwibGV2ZWxcIik7XG4gICAgICAgIHRoaXMubGV2ZWxMYiA9IHRoaXMubGV2ZWxMYXlvdXQuZ2V0Q2hpbGRCeU5hbWUoXCJsYWJlbExldmVsXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIHN3aXRjaChtb2RlKXtcbiAgICAgICAgICAgIGNhc2UgR0FNRV9NT0RFLk5PUk1BTDp7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbExiLnN0cmluZyA9IChPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmluZmluaXR5TGV2ZWwgKyAxKS50b1N0cmluZygpICsgXCLlhbNcIjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyB0aGlzLmxiX2xldmVsLnN0cmluZyA9IHRoaXMubV9sZXZlbE51bS50b1N0cmluZygpO1xuICAgICAgICB0aGlzLm1fbnVtTGFiZWwuc3RyaW5nID0gb2JqW1wibGV2ZWxUaXRsZVwiXTsgLy9sZXZlbE51bS50b1N0cmluZygpO1xuICAgICAgICB0aGlzLmltZ1N0ciA9IG9ialtcImxldmVsSW1nXCJdO1xuICAgICAgICBpZiAodGhpcy5pbWdTdHIgIT0gbnVsbCAmJiB0aGlzLmltZ1N0ciAhPSAnJykge1xuICAgICAgICAgICAgdGhpcy5Mb2FkSW1nKCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5wb3dlck5vZGUgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJwb3dlclwiKTtcbiAgICAgICAgdGhpcy5sb2NrQmcgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJsb2NrQmdcIik7XG4gICAgICAgIHRoaXMuc2VsY2V0U3AgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJzZWxlY3RcIik7XG4gICAgICAgIHRoaXMuc3ViUG93ZXJMYiA9IHRoaXMucG93ZXJOb2RlLmdldENoaWxkQnlOYW1lKFwic3ViUG93ZXJMYlwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICB0aGlzLnN1YlBvd2VyTGIuc3RyaW5nID0gYC0ke29ialtcInN1YlBvd2VyXCJdfWA7XG4gICAgICAgIHRoaXMubGV2ZWxMYXlvdXQuYWN0aXZlID0gdGhpcy5sZXZlbE9ialtcImluZmluaXR5RmxhZ1wiXTtcbiAgICAgICAgaWYgKHRoaXMubG9ja2VkKSB7XG4gICAgICAgICAgICB0aGlzLmxvY2tCZy5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5wb3dlck5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLmxldmVsTGF5b3V0LmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGxldCBmbGFnMiA9IHRoaXMubV9sZXZlbE51bSA9PSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRGYXJMZXZlbCh0aGlzLm1fbW9kZSlcbiAgICAgICAgaWYoZmxhZzIpe1xuICAgICAgICAgICAgdGhpcy5zZWxjZXRTcC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIC8vIGlmKHRoaXMubV9sZXZlbE51bSA9PSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRGYXJMZXZlbCh0aGlzLm1fbW9kZSkgfHwgKG1haW5Sb290LkxldmVsU3lzdGVtLkdldFVubG9ja0xldmVsKHRoaXMubV9tb2RlKS5pbmRleE9mKHRoaXMubV9sZXZlbE51bSsxKTwwICYmICF0aGlzLmxvY2tlZCkpe1xuICAgICAgICAvLyAgICAgbm9kZV9jb21wb25lbnQubG9hZFJlc291cmNlc1BpY3R1cmUoXCJJbWcvUGFnZS9MZXZlbE1lbnUvZmFyTGV2ZWxcIix0aGlzLm5vZGUsbWFpblJvb3QuZnJhbWVCdW5kbGUpO1xuICAgICAgICAvLyB9XG4gICAgfVxuXG4gICAgTG9hZEltZygpIHtcbiAgICAgICAgbWFpblJvb3QuZnJhbWVCdW5kbGUubG9hZChcIkltZy9QYWdlL0xldmVsTWVudS9zaG93SW1nL1wiICsgdGhpcy5pbWdTdHIsIGNjLlRleHR1cmUyRCwgKGUsIEFzczogY2MuVGV4dHVyZTJEKSA9PiB7XG4gICAgICAgICAgICBpZiAoZSkge1xuICAgICAgICAgICAgICAgIHJldHVyblxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3Qgc3ByaXRlRnJhbWUgPSBuZXcgY2MuU3ByaXRlRnJhbWUoQXNzKTtcbiAgICAgICAgICAgIHRoaXMuU2hvd0ltZy5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLlNob3dJbWcuc3ByaXRlRnJhbWUgPSBzcHJpdGVGcmFtZTtcbiAgICAgICAgfSk7XG5cbiAgICB9XG5cblxuICAgIFJlZnJlc2goKSB7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKFwiISEhISEhISEh5Yi35pawXCIpO1xuICAgICAgICAvLyBsZXQgZmxhZyA9IHRoaXMubV9sZXZlbE51bTw9bWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0RmFyTGV2ZWwodGhpcy5tX21vZGUpO1xuICAgICAgICB0aGlzLmlzU3RhcnRHYW1lID0gZmFsc2U7XG4gICAgICAgIGxldCBmbGFnID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0VW5sb2NrTGV2ZWwodGhpcy5tX21vZGUpLmluZGV4T2YodGhpcy5tX2xldmVsTnVtKSA+PSAwIHx8IE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldExldmVsQWxsVW5sb2NrRmxhZygpO1xuICAgICAgICBsZXQgZmxhZzIgPSB0aGlzLm1fbGV2ZWxOdW0gPT0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0RmFyTGV2ZWwodGhpcy5tX21vZGUpIC8vfHwgKG1haW5Sb290LkxldmVsU3lzdGVtLkdldFVubG9ja0xldmVsKHRoaXMubV9tb2RlKS5pbmRleE9mKHRoaXMubV9sZXZlbE51bSArIDEpIDwgMCAmJiAhdGhpcy5sb2NrZWQpOy8vdGhpcy5tX2xldmVsTnVtPT1tYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRGYXJMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKHRoaXMubV9sZXZlbE51bSwgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0RmFyTGV2ZWwodGhpcy5tX21vZGUpKTtcbiAgICAgICAgLy8gdGhpcy5tX251bUxhYmVsLm5vZGUucGFyZW50LmFjdGl2ZSA9IGZsYWc7XG4gICAgICAgIHRoaXMucG93ZXJOb2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBpZiAoZmxhZykge1xuICAgICAgICAgICAgdGhpcy5sb2NrQmcuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLnBvd2VyTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5sZXZlbExheW91dC5hY3RpdmUgPSB0aGlzLmxldmVsT2JqW1wiaW5maW5pdHlGbGFnXCJdO1xuICAgICAgICAgICAgLy8gbm9kZV9jb21wb25lbnQubG9hZFJlc291cmNlc1BpY3R1cmUoYEltZy9QYWdlL0xldmVsTWVudS8ke2ZsYWcyPydmYXJMZXZlbCc6J3VubG9jayd9YCx0aGlzLm5vZGUsbWFpblJvb3QuZnJhbWVCdW5kbGUpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIHRoaXMubG9ja0JnLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnBvd2VyTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMubGV2ZWxMYXlvdXQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYoZmxhZzIpe1xuICAgICAgICAgICAgdGhpcy5zZWxjZXRTcC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB9XG4gICAgfVxuICAgIENsaWNrRG93bigpIHtcbiAgICAgICAgLy8gdGhpcy5ub2RlLnNjYWxlID0gMS4xO1xuICAgIH1cblxuICAgIFxuICAgIGFzeW5jIENsaWNrVXAoKSB7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9hbk5pdScpLnRoZW4oKTtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlWaWJyYXRlKCk7XG4gICAgICAgIGlmICghdGhpcy5pc1N0YXJ0R2FtZSkge1xuICAgICAgICAgICAgLy8gaWYodGhpcy5tX2xldmVsTnVtID09IG1haW5Sb290LkxldmVsU3lzdGVtLkdldEZhckxldmVsKHRoaXMubV9tb2RlKSsxKXtcbiAgICAgICAgICAgIGlmIChtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRVbmxvY2tMZXZlbCh0aGlzLm1fbW9kZSkuaW5kZXhPZih0aGlzLm1fbGV2ZWxOdW0pIDwgMCAmJiAhTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0TGV2ZWxBbGxVbmxvY2tGbGFnKCkpIHtcblxuICAgICAgICAgICAgICAgIGNvbnN0IHByYW1zOklVbmxvY2tQYWdlUHJhbXM9e1xuICAgICAgICAgICAgICAgICAgICBtb2RlOiB0aGlzLm1fbW9kZSxcbiAgICAgICAgICAgICAgICAgICAgdW5sb2NrQ2FsbDooKT0+e1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uQ2hhbmdlTGV2ZWwodGhpcy5tX2xldmVsTnVtLCB0aGlzLm1fbW9kZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLlJlZnJlc2goKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGFzdEJ0biAmJiB0aGlzLmxhc3RCdG4uUmVmcmVzaCgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgbWFpblJvb3QuVUlNb2RlbC5zaG93TWVzc2FnZUJveChg56ysJHt0aGlzLm1fbGV2ZWxOdW195YWz5bey6Kej6ZSBYCk7XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIGlzU2hvd09uZTp0cnVlLFxuICAgICAgICAgICAgICAgICAgICBhbGxDYWxsOigpPT57XG4gICAgICAgICAgICAgICAgICAgICAgICBtYWluUm9vdC5VSU1vZGVsLnNob3dNZXNzYWdlQm94KGDmiYDmnInlhbPljaHlt7Lop6PplIFgKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1haW5Sb290LkxldmVsU3lzdGVtLnVuQWxsTG9jayh0aGlzLm1fbW9kZSlcbiAgICAgICAgICAgICAgICAgICAgICAgIE8xSEQuZW1pdCgncmVmcmFzaEFsbCcpXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIGNhbmNlbDooKT0+e1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5pc1N0YXJ0R2FtZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuVU5MT0NLUEFHRSwgcHJhbXMpXG4gICAgICAgICAgICAgICAgLy8gbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93RGlhbG9nQm94KFwi6Kej6ZSB5YWz5Y2hXCIsIFwi5qyj6LWP5bCP6KeG6aKR6Kej6ZSB6L+Z5LiA5YWzXCIsIHRydWUsIChvaykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAvLyBpZiAob2spIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gICAgIG1haW5Sb290LkxldmVsU3lzdGVtLkNoYW5nZUxldmVsKHRoaXMubV9sZXZlbE51bSwgdGhpcy5tX21vZGUpO1xuICAgICAgICAgICAgICAgICAgICAvLyAgICAgdGhpcy5SZWZyZXNoKCk7XG4gICAgICAgICAgICAgICAgICAgIC8vICAgICB0aGlzLmxhc3RCdG4gJiYgdGhpcy5sYXN0QnRuLlJlZnJlc2goKTtcbiAgICAgICAgICAgICAgICAgICAgLy8gICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd01lc3NhZ2VCb3goYOesrCR7dGhpcy5tX2xldmVsTnVtfeWFs+W3suino+mUgWApO1xuICAgICAgICAgICAgICAgICAgICAvLyB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAvLyAgICAgdGhpcy5pc1N0YXJ0R2FtZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAgICAgLy8gfSwgbnVsbCwgXCLmrKPotY9cIiwgXCLkuI3kuoZcIiwgMSwgMCwgXCLnnIvop4bpopHmj5DliY3op6PplIHlhbPljaFcIik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGV0IG5lZWRQb3dlcjpudW1iZXIgPSB0aGlzLmxldmVsT2JqW1wic3ViUG93ZXJcIl0gfHwgMTtcbiAgICAgICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCktIG5lZWRQb3dlciA8IDApe1xuICAgICAgICAgICAgICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIFxuICAgICAgICAgICAgdGhpcy5pc1N0YXJ0R2FtZSA9IHRydWU7XG4gICAgICAgICAgICAvLyBpZih0aGlzLmxvY2tlZCl7XG4gICAgICAgICAgICAvLyAgICAgbWFpblJvb3QuVUlNb2RlbC5zaG93TWVzc2FnZUJveChcIuivt+ino+mUgeWJjemdoueahOWFs+WNoVwiKTtcbiAgICAgICAgICAgIC8vICAgICByZXR1cm47XG4gICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAvLyBtYWluUm9vdC5MZXZlbFN5c3RlbS5DaGFuZ2VMZXZlbCh0aGlzLm1fbGV2ZWxOdW0pO1xuICAgICAgICAgICAgLy8gY29uc29sZS53YXJuKCfph43nva4yJyk7XG4gICAgICAgICAgICBtYWluUm9vdC5Hb3RUaXBzID0gZmFsc2U7XG4gICAgICAgICAgICBtYWluUm9vdC5Hb3RBbnN3ZXIgPSBmYWxzZTtcbiAgICAgICAgICAgIC8vIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcE11c2ljKCk7XG4gICAgICAgICAgICAvLyBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvaW5MZXZlbCcpLnRoZW4oKTtcbiAgICAgICAgICAgIGF3YWl0IG1haW5Sb290LkxldmVsU3lzdGVtLkxvYWRMZXZlbChtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUsIHRoaXMubV9sZXZlbE51bSkuYnVuZGxlTmFtZSwgdGhpcy5tX21vZGUsIHRoaXMubV9sZXZlbE51bSx0cnVlLHRoaXMubGV2ZWxPYmpbXCJpbmZpbml0eUZsYWdcIl0gPyB0aGlzLmxldmVsT2JqIDogbnVsbCk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmluZm8oXCIj6K6w5b2V5oyJ6ZKu5pON5L2cXCIpO1xuICAgICAgICAgICAgc2VydmljZXMoKS51c2VyU3J2LnNldFBvd2VyKC1uZWVkUG93ZXIsdHJ1ZSx0cnVlKTtcbiAgICAgICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLkxFVkVMTUVOVSk7XG4gICAgICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5DbG9zZVBhZ2UoUEFHRS5NT0RFTUVOVSk7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5pc1N0YXJ0R2FtZSA9IGZhbHNlO1xuICAgICAgICAgICAgfSwgMSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgT25Eb3duaW5nKGR0OiBudW1iZXIpIHtcbiAgICB9XG59Il19