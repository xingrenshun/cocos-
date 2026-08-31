
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/ModeBtn.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b323bkuEUxGJZnlnRmZg9jj', 'ModeBtn');
// scripts/Game/Obj/ModeBtn.ts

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
var node_component_1 = require("../../engines/libs/node_component");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var Const_1 = require("../Const");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
// const Mode = cc.Enum({
//     NORMAL: 0,
//     MATCHEQUATION: 1,// 移火柴模式
//     CHANGEONEMODE: 2,// 改一笔变字
//     CHARPUZZLE: 3,// 拼字
//     DRAW_LINE_PROTECTED: 4,// 画线保护小人
//     ONE_DRAW: 5,// 一笔画完
//     RED_BLOCK: 6,// 解锁红木
//     DRAG_BLOCK: 7,// 抽积木
//     CORE_BALL: 8,
//     PUSH_BOX: 9,//推箱子
//     GUSS_PLACE: 10,
//     SUROUND: 11,
//     PINZI: 12,
//     FIGHTMODE: 13,
//     FINDWORD: 14,
//     FANTASTIC: 16,//奇思妙想
//     IQ_COMPUTE: 17,//细节计算
//     CONNECT: 18,//连线挑战
//     WONDERFUL: 100,
//     WONDERFUL2: 101
// });
var Mode = cc.Enum(gameMode_json_1.GAME_MODE);
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var ModeBtn = /** @class */ (function (_super) {
    __extends(ModeBtn, _super);
    function ModeBtn() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isOutBtn = false;
        _this.m_mode = Mode.NORMAL;
        _this.contentImg = null;
        _this.titleImg = null;
        _this.AdProgress = null;
        _this.AdIcon = null;
        _this.levelProgress = null;
        _this.autoWidge = false;
        return _this;
    }
    ModeBtn.prototype.BtnInit = function (mode) {
        this.m_mode = mode;
    };
    ModeBtn.prototype.onLoad = function () {
        return __awaiter(this, void 0, void 0, function () {
            var imgPair;
            var _this = this;
            return __generator(this, function (_a) {
                imgPair = MainRoot_1.default.ConfigSerive.ModeImgMap[this.m_mode];
                try {
                    node_component_1.default.loadResourcesPicture("Img/Mode/" + imgPair.titleImg + (this.isOutBtn ? "O" : ""), this.titleImg);
                    node_component_1.default
                        .loadResourcesPicture("Img/Mode/" + imgPair.contentImg + (this.isOutBtn ? "O" : ""), this.contentImg)
                        .then(function (spriteF) {
                        if (_this.autoWidge) {
                            _this.contentImg.node.y =
                                (spriteF.getOriginalSize().height - _this.node.height) * 0.5;
                        }
                    });
                }
                catch (e) { }
                this.RefreshInfo();
                return [2 /*return*/];
            });
        });
    };
    ModeBtn.prototype.OnEnterBtn = function (event, custom) {
        var _this = this;
        gameEngine_1.managers().soundMgr.playSound("mainSound/anNiu");
        var type = Number(custom);
        var mode = this.m_mode;
        // console.log("包名");
        var completeFun = type
            ? function () { return __awaiter(_this, void 0, void 0, function () {
                var bundleName;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            console.info("bundleName", mode);
                            console.warn('重置3');
                            MainRoot_1.default.GotTips = false;
                            MainRoot_1.default.GotAnswer = false;
                            bundleName = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(mode).bundleName;
                            // services().userSrv.setPower(-gameConfig.MODE_POWER[mode], true, true);
                            return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(bundleName, mode)];
                        case 1:
                            // services().userSrv.setPower(-gameConfig.MODE_POWER[mode], true, true);
                            _a.sent();
                            MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.MODEMENU);
                            return [2 /*return*/];
                    }
                });
            }); }
            : function () {
                var levelMenuPrams = {
                    mode: mode,
                };
                // if(mode == Mode.BHMB||mode == Mode.CJTT){
                //   mainRoot.UISystem.OpenPage(PAGE.LEVELSKINMENU, levelMenuPrams);
                // }else{
                MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVELMENU, levelMenuPrams);
                // }
            };
        if (!gameEngine_1.services().userSrv.getModeUnlocked(this.m_mode)) { //如果没解锁
            gameEngine_1.services()
                .miniGameSrv.getAppApiInstance()
                .loadAndShowVideoAd(function () {
                gameEngine_1.services().userSrv.addModeAdCount(_this.m_mode);
            }, function (e) {
                console.error(e);
            }, function () {
                if (gameEngine_1.services().userSrv.getModeAdCount(_this.m_mode) >=
                    gameConfig_1.default.MODE_VIDEO_COUNT[_this.m_mode]) {
                    gameEngine_1.services().userSrv.UnlockMode(_this.m_mode);
                    completeFun();
                }
                _this.RefreshInfo();
            }, "\u770B\u5E7F\u544A\u89E3\u9501" + Const_1.MODE_NAME_MAP[this.m_mode]);
            return;
        }
        if (gameEngine_1.services().userSrv.getPower() - gameConfig_1.default.MODE_POWER[mode] < 0) {
            gameEngine_1.modules().uiControlModule.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
            return;
        }
        gameEngine_1.services().userSrv.setPower(-gameConfig_1.default.MODE_POWER[mode], true, true);
        completeFun();
    };
    ModeBtn.prototype.RefreshInfo = function () {
        // console.log("刷新模式按钮",this.m_mode,services().userSrv.getModeAdCount(this.m_mode));
        this.AdProgress.node.active = !gameEngine_1.services().userSrv.getModeUnlocked(this.m_mode);
        this.AdProgress.string = gameEngine_1.services().userSrv.getModeAdCount(this.m_mode) + ":" + gameConfig_1.default.MODE_VIDEO_COUNT[this.m_mode];
        this.AdIcon.active = !gameEngine_1.services().userSrv.getModeUnlocked(this.m_mode);
        if (this.levelProgress) {
            this.levelProgress.string = MainRoot_1.default.LevelSystem.GetFarLevel(this.m_mode) + ":" + MainRoot_1.default.LevelSystem.GetMaxLevel(this.m_mode);
        }
    };
    __decorate([
        property({ displayName: "是否为在外面展示的按钮" })
    ], ModeBtn.prototype, "isOutBtn", void 0);
    __decorate([
        property({ type: Mode, displayName: "对应的模式" })
    ], ModeBtn.prototype, "m_mode", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "模式内容展示的图标" })
    ], ModeBtn.prototype, "contentImg", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "模式标题的图标" })
    ], ModeBtn.prototype, "titleImg", void 0);
    __decorate([
        property({ type: cc.Label, displayName: "广告进度" })
    ], ModeBtn.prototype, "AdProgress", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "广告图标" })
    ], ModeBtn.prototype, "AdIcon", void 0);
    __decorate([
        property({ type: cc.Label, displayName: "关卡进度" })
    ], ModeBtn.prototype, "levelProgress", void 0);
    __decorate([
        property({ displayName: "是否自动对齐内容图标" })
    ], ModeBtn.prototype, "autoWidge", void 0);
    ModeBtn = __decorate([
        ccclass,
        menu("工具组件/模式按钮")
    ], ModeBtn);
    return ModeBtn;
}(cc.Component));
exports.default = ModeBtn;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxNb2RlQnRuLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLCtEQUEwRDtBQUMxRCx1REFBdUU7QUFDdkUsb0VBQStEO0FBQy9ELGtGQUE2RTtBQUM3RSxrRkFBK0U7QUFDL0Usa0NBQXlDO0FBQ3pDLGdDQUErQjtBQUUvQix3Q0FBbUM7QUFFbkMseUJBQXlCO0FBQ3pCLGlCQUFpQjtBQUNqQixnQ0FBZ0M7QUFDaEMsZ0NBQWdDO0FBQ2hDLDBCQUEwQjtBQUMxQix1Q0FBdUM7QUFDdkMsMEJBQTBCO0FBQzFCLDJCQUEyQjtBQUMzQiwyQkFBMkI7QUFDM0Isb0JBQW9CO0FBQ3BCLHdCQUF3QjtBQUN4QixzQkFBc0I7QUFDdEIsbUJBQW1CO0FBQ25CLGlCQUFpQjtBQUNqQixxQkFBcUI7QUFDckIsb0JBQW9CO0FBQ3BCLDJCQUEyQjtBQUMzQiw0QkFBNEI7QUFDNUIseUJBQXlCO0FBRXpCLHNCQUFzQjtBQUN0QixzQkFBc0I7QUFDdEIsTUFBTTtBQUVOLElBQU0sSUFBSSxHQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMseUJBQVMsQ0FBQyxDQUFDO0FBQzFCLElBQUEsS0FBZ0QsRUFBRSxDQUFDLFVBQVUsRUFBM0QsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFBLEVBQUUsSUFBSSxVQUFBLEVBQUUsZ0JBQWdCLHNCQUFrQixDQUFDO0FBSXBFO0lBQXFDLDJCQUFZO0lBQWpEO1FBQUEscUVBK0hDO1FBN0hTLGNBQVEsR0FBWSxLQUFLLENBQUM7UUFFMUIsWUFBTSxHQUFXLElBQUksQ0FBQyxNQUFNLENBQUM7UUFFN0IsZ0JBQVUsR0FBYyxJQUFJLENBQUM7UUFFN0IsY0FBUSxHQUFjLElBQUksQ0FBQztRQUUzQixnQkFBVSxHQUFhLElBQUksQ0FBQztRQUU1QixZQUFNLEdBQVksSUFBSSxDQUFDO1FBRXZCLG1CQUFhLEdBQWEsSUFBSSxDQUFDO1FBRS9CLGVBQVMsR0FBWSxLQUFLLENBQUM7O0lBK0dyQyxDQUFDO0lBN0dDLHlCQUFPLEdBQVAsVUFBUSxJQUFlO1FBQ3JCLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO0lBQ3JCLENBQUM7SUFFSyx3QkFBTSxHQUFaOzs7OztnQkFDTSxPQUFPLEdBQWEsa0JBQVEsQ0FBQyxZQUFZLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztnQkFDdEUsSUFBSTtvQkFDRix3QkFBYyxDQUFDLG9CQUFvQixDQUNqQyxjQUFZLE9BQU8sQ0FBQyxRQUFRLElBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUUsRUFDekQsSUFBSSxDQUFDLFFBQVEsQ0FDZCxDQUFDO29CQUNGLHdCQUFjO3lCQUNYLG9CQUFvQixDQUNuQixjQUFZLE9BQU8sQ0FBQyxVQUFVLElBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUUsRUFDM0QsSUFBSSxDQUFDLFVBQVUsQ0FDaEI7eUJBQ0EsSUFBSSxDQUFDLFVBQUMsT0FBTzt3QkFDWixJQUFJLEtBQUksQ0FBQyxTQUFTLEVBQUU7NEJBQ2xCLEtBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUM7Z0NBQ3BCLENBQUMsT0FBTyxDQUFDLGVBQWUsRUFBRSxDQUFDLE1BQU0sR0FBRyxLQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLEdBQUcsQ0FBQzt5QkFDL0Q7b0JBQ0gsQ0FBQyxDQUFDLENBQUM7aUJBQ047Z0JBQUMsT0FBTyxDQUFDLEVBQUUsR0FBRTtnQkFDZCxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7Ozs7S0FDcEI7SUFFRCw0QkFBVSxHQUFWLFVBQVcsS0FBSyxFQUFFLE1BQWM7UUFBaEMsaUJBa0VDO1FBakVDLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUM7UUFDakQsSUFBTSxJQUFJLEdBQUcsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQzVCLElBQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUM7UUFFekIscUJBQXFCO1FBRXJCLElBQUksV0FBVyxHQUFHLElBQUk7WUFDcEIsQ0FBQyxDQUFDOzs7Ozs0QkFDQSxPQUFPLENBQUMsSUFBSSxDQUFDLFlBQVksRUFBQyxJQUFJLENBQUMsQ0FBQTs0QkFDL0IsT0FBTyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQzs0QkFDbEIsa0JBQVEsQ0FBQyxPQUFPLEdBQUcsS0FBSyxDQUFDOzRCQUN6QixrQkFBUSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7NEJBQ3ZCLFVBQVUsR0FDWixrQkFBUSxDQUFDLFdBQVcsQ0FBQyxrQkFBa0IsQ0FBQyxJQUFJLENBQUMsQ0FBQyxVQUFVLENBQUM7NEJBQzNELHlFQUF5RTs0QkFFekUscUJBQU0sa0JBQVEsQ0FBQyxXQUFXLENBQUMsU0FBUyxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUMsRUFBQTs7NEJBRnRELHlFQUF5RTs0QkFFekUsU0FBc0QsQ0FBQzs0QkFDdkQsa0JBQVEsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLFdBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQzs7OztpQkFDNUM7WUFDSCxDQUFDLENBQUM7Z0JBQ0UsSUFBSSxjQUFjLEdBQUc7b0JBQ25CLElBQUksRUFBRSxJQUFJO2lCQUNYLENBQUM7Z0JBQ0YsNENBQTRDO2dCQUM1QyxvRUFBb0U7Z0JBQ3BFLFNBQVM7Z0JBQ1Asa0JBQVEsQ0FBQyxRQUFRLENBQUMsUUFBUSxDQUFDLFdBQUksQ0FBQyxTQUFTLEVBQUUsY0FBYyxDQUFDLENBQUM7Z0JBQzdELElBQUk7WUFHTixDQUFDLENBQUM7UUFFTixJQUFJLENBQUMscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxFQUFFLEVBQUUsT0FBTztZQUM3RCxxQkFBUSxFQUFFO2lCQUNQLFdBQVcsQ0FBQyxpQkFBaUIsRUFBRTtpQkFDL0Isa0JBQWtCLENBQ2pCO2dCQUNFLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsY0FBYyxDQUFDLEtBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUNqRCxDQUFDLEVBQ0QsVUFBQyxDQUFDO2dCQUNBLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDbkIsQ0FBQyxFQUNEO2dCQUNFLElBQ0UscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxjQUFjLENBQUMsS0FBSSxDQUFDLE1BQU0sQ0FBQztvQkFDOUMsb0JBQVUsQ0FBQyxnQkFBZ0IsQ0FBQyxLQUFJLENBQUMsTUFBTSxDQUFDLEVBQ3hDO29CQUNBLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLEtBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztvQkFDM0MsV0FBVyxFQUFFLENBQUM7aUJBQ2Y7Z0JBQ0QsS0FBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1lBQ3JCLENBQUMsRUFDRCxtQ0FBUSxxQkFBYSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUcsQ0FDckMsQ0FBQztZQUNKLE9BQU87U0FDUjtRQUNELElBQUkscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxRQUFRLEVBQUUsR0FBRyxvQkFBVSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUU7WUFDbkUsb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyxlQUFlLENBQ3ZDLDJCQUFXLENBQUMsS0FBSyxFQUNqQixvQkFBVSxDQUFDLGNBQWMsQ0FDMUIsQ0FBQztZQUNGLE9BQU87U0FDUjtRQUNELHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUMsb0JBQVUsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLEVBQUUsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQ3RFLFdBQVcsRUFBRSxDQUFDO0lBQ2hCLENBQUM7SUFFRCw2QkFBVyxHQUFYO1FBQ0Usb0ZBQW9GO1FBQ3BGLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxDQUFDLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsZUFBZSxDQUMvRCxJQUFJLENBQUMsTUFBTSxDQUNaLENBQUM7UUFDRixJQUFJLENBQUMsVUFBVSxDQUFDLE1BQU0sR0FBTSxxQkFBUSxFQUFFLENBQUMsT0FBTyxDQUFDLGNBQWMsQ0FDM0QsSUFBSSxDQUFDLE1BQU0sQ0FDWixTQUFJLG9CQUFVLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBRyxDQUFDO1FBQ2hELElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLENBQUMscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQ3RFLElBQUksSUFBSSxDQUFDLGFBQWEsRUFBRTtZQUN0QixJQUFJLENBQUMsYUFBYSxDQUFDLE1BQU0sR0FBTSxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxXQUFXLENBQzdELElBQUksQ0FBQyxNQUFNLENBQ1osU0FBSSxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBRyxDQUFDO1NBQ3REO0lBQ0gsQ0FBQztJQTVIRDtRQURDLFFBQVEsQ0FBQyxFQUFFLFdBQVcsRUFBRSxhQUFhLEVBQUUsQ0FBQzs2Q0FDUDtJQUVsQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsV0FBVyxFQUFFLE9BQU8sRUFBRSxDQUFDOzJDQUNWO0lBRXJDO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxNQUFNLEVBQUUsV0FBVyxFQUFFLFdBQVcsRUFBRSxDQUFDOytDQUNuQjtJQUVyQztRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsTUFBTSxFQUFFLFdBQVcsRUFBRSxTQUFTLEVBQUUsQ0FBQzs2Q0FDbkI7SUFFbkM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLEtBQUssRUFBRSxXQUFXLEVBQUUsTUFBTSxFQUFFLENBQUM7K0NBQ2Q7SUFFcEM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxXQUFXLEVBQUUsTUFBTSxFQUFFLENBQUM7MkNBQ2xCO0lBRS9CO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxLQUFLLEVBQUUsV0FBVyxFQUFFLE1BQU0sRUFBRSxDQUFDO2tEQUNYO0lBRXZDO1FBREMsUUFBUSxDQUFDLEVBQUUsV0FBVyxFQUFFLFlBQVksRUFBRSxDQUFDOzhDQUNMO0lBaEJoQixPQUFPO1FBRjNCLE9BQU87UUFDUCxJQUFJLENBQUMsV0FBVyxDQUFDO09BQ0csT0FBTyxDQStIM0I7SUFBRCxjQUFDO0NBL0hELEFBK0hDLENBL0hvQyxFQUFFLENBQUMsU0FBUyxHQStIaEQ7a0JBL0hvQixPQUFPIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQgeyBzZXJ2aWNlcywgbW9kdWxlcywgbWFuYWdlcnMgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgbm9kZV9jb21wb25lbnQgZnJvbSBcIi4uLy4uL2VuZ2luZXMvbGlicy9ub2RlX2NvbXBvbmVudFwiO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgeyBNT0RFX05BTUVfTUFQIH0gZnJvbSBcIi4uL0NvbnN0XCI7XG5pbXBvcnQgeyBQQUdFIH0gZnJvbSBcIi4uL0VudW1cIjtcbmltcG9ydCB7IElJbWdQYWlyIH0gZnJvbSBcIi4uL0ludGVyZmFjZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9NYWluUm9vdFwiO1xuXG4vLyBjb25zdCBNb2RlID0gY2MuRW51bSh7XG4vLyAgICAgTk9STUFMOiAwLFxuLy8gICAgIE1BVENIRVFVQVRJT046IDEsLy8g56e754Gr5p+05qih5byPXG4vLyAgICAgQ0hBTkdFT05FTU9ERTogMiwvLyDmlLnkuIDnrJTlj5jlrZdcbi8vICAgICBDSEFSUFVaWkxFOiAzLC8vIOaLvOWtl1xuLy8gICAgIERSQVdfTElORV9QUk9URUNURUQ6IDQsLy8g55S757q/5L+d5oqk5bCP5Lq6XG4vLyAgICAgT05FX0RSQVc6IDUsLy8g5LiA56yU55S75a6MXG4vLyAgICAgUkVEX0JMT0NLOiA2LC8vIOino+mUgee6ouacqFxuLy8gICAgIERSQUdfQkxPQ0s6IDcsLy8g5oq956ev5pyoXG4vLyAgICAgQ09SRV9CQUxMOiA4LFxuLy8gICAgIFBVU0hfQk9YOiA5LC8v5o6o566x5a2QXG4vLyAgICAgR1VTU19QTEFDRTogMTAsXG4vLyAgICAgU1VST1VORDogMTEsXG4vLyAgICAgUElOWkk6IDEyLFxuLy8gICAgIEZJR0hUTU9ERTogMTMsXG4vLyAgICAgRklORFdPUkQ6IDE0LFxuLy8gICAgIEZBTlRBU1RJQzogMTYsLy/lpYfmgJ3lppnmg7Ncbi8vICAgICBJUV9DT01QVVRFOiAxNywvL+e7huiKguiuoeeul1xuLy8gICAgIENPTk5FQ1Q6IDE4LC8v6L+e57q/5oyR5oiYXG5cbi8vICAgICBXT05ERVJGVUw6IDEwMCxcbi8vICAgICBXT05ERVJGVUwyOiAxMDFcbi8vIH0pO1xuXG5jb25zdCBNb2RlID0gY2MuRW51bShHQU1FX01PREUpO1xuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSwgZGlzYWxsb3dNdWx0aXBsZSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBtZW51KFwi5bel5YW357uE5Lu2L+aooeW8j+aMiemSrlwiKVxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTW9kZUJ0biBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuaYr+WQpuS4uuWcqOWklumdouWxleekuueahOaMiemSrlwiIH0pXG4gIHByaXZhdGUgaXNPdXRCdG46IGJvb2xlYW4gPSBmYWxzZTtcbiAgQHByb3BlcnR5KHsgdHlwZTogTW9kZSwgZGlzcGxheU5hbWU6IFwi5a+55bqU55qE5qih5byPXCIgfSlcbiAgcHJpdmF0ZSBtX21vZGU6IG51bWJlciA9IE1vZGUuTk9STUFMO1xuICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TcHJpdGUsIGRpc3BsYXlOYW1lOiBcIuaooeW8j+WGheWuueWxleekuueahOWbvuagh1wiIH0pXG4gIHByaXZhdGUgY29udGVudEltZzogY2MuU3ByaXRlID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdHlwZTogY2MuU3ByaXRlLCBkaXNwbGF5TmFtZTogXCLmqKHlvI/moIfpopjnmoTlm77moIdcIiB9KVxuICBwcml2YXRlIHRpdGxlSW1nOiBjYy5TcHJpdGUgPSBudWxsO1xuICBAcHJvcGVydHkoeyB0eXBlOiBjYy5MYWJlbCwgZGlzcGxheU5hbWU6IFwi5bm/5ZGK6L+b5bqmXCIgfSlcbiAgcHJpdmF0ZSBBZFByb2dyZXNzOiBjYy5MYWJlbCA9IG51bGw7XG4gIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIuW5v+WRiuWbvuagh1wiIH0pXG4gIHByaXZhdGUgQWRJY29uOiBjYy5Ob2RlID0gbnVsbDtcbiAgQHByb3BlcnR5KHsgdHlwZTogY2MuTGFiZWwsIGRpc3BsYXlOYW1lOiBcIuWFs+WNoei/m+W6plwiIH0pXG4gIHByaXZhdGUgbGV2ZWxQcm9ncmVzczogY2MuTGFiZWwgPSBudWxsO1xuICBAcHJvcGVydHkoeyBkaXNwbGF5TmFtZTogXCLmmK/lkKboh6rliqjlr7npvZDlhoXlrrnlm77moIdcIiB9KVxuICBwcml2YXRlIGF1dG9XaWRnZTogYm9vbGVhbiA9IGZhbHNlO1xuXG4gIEJ0bkluaXQobW9kZTogR0FNRV9NT0RFKSB7XG4gICAgdGhpcy5tX21vZGUgPSBtb2RlO1xuICB9XG5cbiAgYXN5bmMgb25Mb2FkKCkge1xuICAgIGxldCBpbWdQYWlyOiBJSW1nUGFpciA9IG1haW5Sb290LkNvbmZpZ1Nlcml2ZS5Nb2RlSW1nTWFwW3RoaXMubV9tb2RlXTtcbiAgICB0cnkge1xuICAgICAgbm9kZV9jb21wb25lbnQubG9hZFJlc291cmNlc1BpY3R1cmUoXG4gICAgICAgIGBJbWcvTW9kZS8ke2ltZ1BhaXIudGl0bGVJbWd9JHt0aGlzLmlzT3V0QnRuID8gXCJPXCIgOiBcIlwifWAsXG4gICAgICAgIHRoaXMudGl0bGVJbWdcbiAgICAgICk7XG4gICAgICBub2RlX2NvbXBvbmVudFxuICAgICAgICAubG9hZFJlc291cmNlc1BpY3R1cmUoXG4gICAgICAgICAgYEltZy9Nb2RlLyR7aW1nUGFpci5jb250ZW50SW1nfSR7dGhpcy5pc091dEJ0biA/IFwiT1wiIDogXCJcIn1gLFxuICAgICAgICAgIHRoaXMuY29udGVudEltZ1xuICAgICAgICApXG4gICAgICAgIC50aGVuKChzcHJpdGVGKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMuYXV0b1dpZGdlKSB7XG4gICAgICAgICAgICB0aGlzLmNvbnRlbnRJbWcubm9kZS55ID1cbiAgICAgICAgICAgICAgKHNwcml0ZUYuZ2V0T3JpZ2luYWxTaXplKCkuaGVpZ2h0IC0gdGhpcy5ub2RlLmhlaWdodCkgKiAwLjU7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHRoaXMuUmVmcmVzaEluZm8oKTtcbiAgfVxuXG4gIE9uRW50ZXJCdG4oZXZlbnQsIGN1c3RvbTogc3RyaW5nKSB7XG4gICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7XG4gICAgY29uc3QgdHlwZSA9IE51bWJlcihjdXN0b20pO1xuICAgIGNvbnN0IG1vZGUgPSB0aGlzLm1fbW9kZTtcblxuICAgIC8vIGNvbnNvbGUubG9nKFwi5YyF5ZCNXCIpO1xuXG4gICAgbGV0IGNvbXBsZXRlRnVuID0gdHlwZVxuICAgICAgPyBhc3luYyAoKSA9PiB7XG4gICAgICAgIGNvbnNvbGUuaW5mbyhcImJ1bmRsZU5hbWVcIixtb2RlKVxuICAgICAgICBjb25zb2xlLndhcm4oJ+mHjee9rjMnKTtcbiAgICAgICAgICBtYWluUm9vdC5Hb3RUaXBzID0gZmFsc2U7XG4gICAgICAgICAgbWFpblJvb3QuR290QW5zd2VyID0gZmFsc2U7XG4gICAgICAgICAgbGV0IGJ1bmRsZU5hbWU6IHN0cmluZyA9XG4gICAgICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8obW9kZSkuYnVuZGxlTmFtZTtcbiAgICAgICAgICAvLyBzZXJ2aWNlcygpLnVzZXJTcnYuc2V0UG93ZXIoLWdhbWVDb25maWcuTU9ERV9QT1dFUlttb2RlXSwgdHJ1ZSwgdHJ1ZSk7XG5cbiAgICAgICAgICBhd2FpdCBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwoYnVuZGxlTmFtZSwgbW9kZSk7XG4gICAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VQYWdlKFBBR0UuTU9ERU1FTlUpO1xuICAgICAgICB9XG4gICAgICA6ICgpID0+IHtcbiAgICAgICAgICBsZXQgbGV2ZWxNZW51UHJhbXMgPSB7XG4gICAgICAgICAgICBtb2RlOiBtb2RlLFxuICAgICAgICAgIH07XG4gICAgICAgICAgLy8gaWYobW9kZSA9PSBNb2RlLkJITUJ8fG1vZGUgPT0gTW9kZS5DSlRUKXtcbiAgICAgICAgICAvLyAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuTEVWRUxTS0lOTUVOVSwgbGV2ZWxNZW51UHJhbXMpO1xuICAgICAgICAgIC8vIH1lbHNle1xuICAgICAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5MRVZFTE1FTlUsIGxldmVsTWVudVByYW1zKTtcbiAgICAgICAgICAvLyB9XG5cblxuICAgICAgICB9O1xuXG4gICAgaWYgKCFzZXJ2aWNlcygpLnVzZXJTcnYuZ2V0TW9kZVVubG9ja2VkKHRoaXMubV9tb2RlKSkgeyAvL+WmguaenOayoeino+mUgVxuICAgICAgc2VydmljZXMoKVxuICAgICAgICAubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKVxuICAgICAgICAubG9hZEFuZFNob3dWaWRlb0FkKFxuICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5hZGRNb2RlQWRDb3VudCh0aGlzLm1fbW9kZSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgICAoZSkgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcihlKTtcbiAgICAgICAgICB9LFxuICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgc2VydmljZXMoKS51c2VyU3J2LmdldE1vZGVBZENvdW50KHRoaXMubV9tb2RlKSA+PVxuICAgICAgICAgICAgICBnYW1lQ29uZmlnLk1PREVfVklERU9fQ09VTlRbdGhpcy5tX21vZGVdXG4gICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgc2VydmljZXMoKS51c2VyU3J2LlVubG9ja01vZGUodGhpcy5tX21vZGUpO1xuICAgICAgICAgICAgICBjb21wbGV0ZUZ1bigpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5SZWZyZXNoSW5mbygpO1xuICAgICAgICAgIH0sXG4gICAgICAgICAgYOeci+W5v+WRiuino+mUgSR7TU9ERV9OQU1FX01BUFt0aGlzLm1fbW9kZV19YFxuICAgICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoc2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCkgLSBnYW1lQ29uZmlnLk1PREVfUE9XRVJbbW9kZV0gPCAwKSB7XG4gICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dVc2VyUHJvcEdldChcbiAgICAgICAgUkVXQVJEX1RZUEUuUE9XRVIsXG4gICAgICAgIGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVJcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW21vZGVdLCB0cnVlLCB0cnVlKTtcbiAgICBjb21wbGV0ZUZ1bigpO1xuICB9XG5cbiAgUmVmcmVzaEluZm8oKSB7XG4gICAgLy8gY29uc29sZS5sb2coXCLliLfmlrDmqKHlvI/mjInpkq5cIix0aGlzLm1fbW9kZSxzZXJ2aWNlcygpLnVzZXJTcnYuZ2V0TW9kZUFkQ291bnQodGhpcy5tX21vZGUpKTtcbiAgICB0aGlzLkFkUHJvZ3Jlc3Mubm9kZS5hY3RpdmUgPSAhc2VydmljZXMoKS51c2VyU3J2LmdldE1vZGVVbmxvY2tlZChcbiAgICAgIHRoaXMubV9tb2RlXG4gICAgKTtcbiAgICB0aGlzLkFkUHJvZ3Jlc3Muc3RyaW5nID0gYCR7c2VydmljZXMoKS51c2VyU3J2LmdldE1vZGVBZENvdW50KFxuICAgICAgdGhpcy5tX21vZGVcbiAgICApfToke2dhbWVDb25maWcuTU9ERV9WSURFT19DT1VOVFt0aGlzLm1fbW9kZV19YDtcbiAgICB0aGlzLkFkSWNvbi5hY3RpdmUgPSAhc2VydmljZXMoKS51c2VyU3J2LmdldE1vZGVVbmxvY2tlZCh0aGlzLm1fbW9kZSk7XG4gICAgaWYgKHRoaXMubGV2ZWxQcm9ncmVzcykge1xuICAgICAgdGhpcy5sZXZlbFByb2dyZXNzLnN0cmluZyA9IGAke21haW5Sb290LkxldmVsU3lzdGVtLkdldEZhckxldmVsKFxuICAgICAgICB0aGlzLm1fbW9kZVxuICAgICAgKX06JHttYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRNYXhMZXZlbCh0aGlzLm1fbW9kZSl9YDtcbiAgICB9XG4gIH1cbn1cbiJdfQ==