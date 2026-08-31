"use strict";
cc._RF.push(module, '2fb66VjpotJY7nsB+Fh/zCY', 'WinPage');
// scripts/Game/Page/WinPage.ts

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
var PageBase_1 = require("../Base/PageBase");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var WinPage = /** @class */ (function (_super) {
    __extends(WinPage, _super);
    function WinPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.winLabel = null;
        _this.showImg = null;
        _this.kuangSp = null;
        _this.nextPowerLb = null;
        return _this;
    }
    WinPage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var levelNum, realNum, content, subPower;
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                levelNum = MainRoot_1.default.LevelSystem.GetCurrLevel(this.m_mode);
                realNum = MainRoot_1.default.LevelSystem.realNum(levelNum, this.m_mode);
                content = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode, realNum);
                subPower = content["subPower"] || 1;
                this.nextPowerLb.string = "-" + subPower;
                if (this.m_mode == gameMode_json_1.GAME_MODE.LIANXIAN) {
                    this.showImg.spriteFrame = this.kuangSp;
                }
                this.winLabel.string = prams.winText;
                gameEngine_1.services().miniGameSrv.getAppApiInstance().gameRecordStop();
                return [2 /*return*/];
            });
        });
    };
    WinPage.prototype.OnRestartBtn = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
                        // if (O1HD.getServices().userSrv.getPower() - gameConfig.MODE_POWER[this.m_mode] < 0) {
                        //     mainRoot.UIModel.showUserPropGet(REWARD_TYPE.POWER, gameConfig.ADD_ONCE_POWER);
                        //     return false;
                        // }
                        MainRoot_1.default.LevelSystem.AddLevel(this.m_mode, -1);
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode)];
                    case 1:
                        _a.sent();
                        gameEngine_1.services().userSrv.setPower(-gameConfig_1.default.MODE_POWER[this.m_mode], true, true);
                        this.ClosePage();
                        return [2 /*return*/];
                }
            });
        });
    };
    WinPage.prototype.OnNextBtn = function () {
        return __awaiter(this, void 0, void 0, function () {
            var levelNum, realNum, content, subPower;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
                        levelNum = MainRoot_1.default.LevelSystem.GetCurrLevel(this.m_mode);
                        realNum = MainRoot_1.default.LevelSystem.realNum(levelNum, this.m_mode);
                        content = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode, realNum);
                        subPower = content["subPower"] || 1;
                        if (gameEngine_1.default.getServices().userSrv.getPower() - subPower < 0) {
                            MainRoot_1.default.UIModel.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                            return [2 /*return*/];
                        }
                        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/inLevel').then();
                        return [4 /*yield*/, MainRoot_1.default.UISystem.CloseAllPage()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode)];
                    case 2:
                        _a.sent();
                        gameEngine_1.services().userSrv.setPower(-subPower, true, true);
                        console.warn('重置5');
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        this.ClosePage();
                        return [2 /*return*/];
                }
            });
        });
    };
    WinPage.prototype.OnShareBtn = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
        if (MainRoot_1.default.platName == "novelapp") {
            return;
        }
        // if(services().ossSrv.getPlatform()=="ks"){  //避免回调失败拒审
        //     this.shareBtn.node.active = false;
        // }
        gameEngine_1.services().miniGameSrv.getAppApiInstance().shareGameRecordVideo(function () {
            // this.shareBtn.node.active = false;;
        });
    };
    __decorate([
        property({ type: cc.Label, displayName: "过关文字显示" })
    ], WinPage.prototype, "winLabel", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "过关显示图片" })
    ], WinPage.prototype, "showImg", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "矿工模式胜利图片" })
    ], WinPage.prototype, "kuangSp", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "下一关需要的体力数量" })
    ], WinPage.prototype, "nextPowerLb", void 0);
    WinPage = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/胜利结算页')
    ], WinPage);
    return WinPage;
}(PageBase_1.default));
exports.default = WinPage;

cc._RF.pop();