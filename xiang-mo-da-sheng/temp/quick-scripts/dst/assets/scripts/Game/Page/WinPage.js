
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/WinPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcV2luUGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrREFBMEQ7QUFDMUQsdURBQW9FO0FBQ3BFLGtGQUE2RTtBQUM3RSxrRkFBK0U7QUFDL0UsNkNBQXdDO0FBRXhDLHdDQUFtQztBQUU3QixJQUFBLEtBQWdELEVBQUUsQ0FBQyxVQUFVLEVBQTNELE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBQSxFQUFFLGdCQUFnQixzQkFBa0IsQ0FBQztBQUtwRTtJQUFxQywyQkFBUTtJQUE3QztRQUFBLHFFQTRGQztRQTFGVyxjQUFRLEdBQWEsSUFBSSxDQUFDO1FBRTFCLGFBQU8sR0FBYyxJQUFJLENBQUM7UUFHbEMsYUFBTyxHQUFrQixJQUFJLENBQUM7UUFHOUIsaUJBQVcsR0FBWSxJQUFJLENBQUM7O0lBa0ZoQyxDQUFDO0lBaEZTLDRCQUFVLEdBQWhCLFVBQWlCLEtBQW9COzs7O2dCQUNqQyxpQkFBTSxVQUFVLFlBQUMsS0FBSyxDQUFDLENBQUM7Z0JBZ0JwQixRQUFRLEdBQUcsa0JBQVEsQ0FBQyxXQUFXLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztnQkFDMUQsT0FBTyxHQUFHLGtCQUFRLENBQUMsV0FBVyxDQUFDLE9BQU8sQ0FBQyxRQUFRLEVBQUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO2dCQUM1RCxPQUFPLEdBQXVCLGtCQUFRLENBQUMsV0FBVyxDQUFDLGtCQUFrQixDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsT0FBTyxDQUFDLENBQUM7Z0JBQzlGLFFBQVEsR0FBVSxPQUFPLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDO2dCQUMvQyxJQUFJLENBQUMsV0FBVyxDQUFDLE1BQU0sR0FBRyxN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OlsiaW1wb3J0IGdhbWVDb25maWcgZnJvbSAnLi4vLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWcnO1xuaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMsIHNlcnZpY2VzIH0gZnJvbSAnLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lJztcbmltcG9ydCB7IEdBTUVfTU9ERSB9IGZyb20gJy4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvbic7XG5pbXBvcnQgeyBSRVdBUkRfVFlQRSB9IGZyb20gJy4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZSc7XG5pbXBvcnQgUGFnZUJhc2UgZnJvbSAnLi4vQmFzZS9QYWdlQmFzZSc7XG5pbXBvcnQgeyBJTm9ybWFsTGV2ZWxTdHJ1Y3QsIElXaW5QYWdlUHJhbXMgfSBmcm9tICcuLi9JbnRlcmZhY2UnO1xuaW1wb3J0IG1haW5Sb290IGZyb20gJy4uL01haW5Sb290JztcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSwgZGlzYWxsb3dNdWx0aXBsZSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBkaXNhbGxvd011bHRpcGxlXG5AbWVudSgn5ri45oiP6aG16Z2iL+iDnOWIqee7k+eul+mhtScpXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBXaW5QYWdlIGV4dGVuZHMgUGFnZUJhc2Uge1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkxhYmVsLCBkaXNwbGF5TmFtZTogXCLov4flhbPmloflrZfmmL7npLpcIiB9KVxuICAgIHByaXZhdGUgd2luTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TcHJpdGUsIGRpc3BsYXlOYW1lOiBcIui/h+WFs+aYvuekuuWbvueJh1wiIH0pXG4gICAgcHJpdmF0ZSBzaG93SW1nOiBjYy5TcHJpdGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLnn7/lt6XmqKHlvI/og5zliKnlm77niYdcIn0pXG4gICAga3VhbmdTcDpjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsdG9vbHRpcDpcIuS4i+S4gOWFs+mcgOimgeeahOS9k+WKm+aVsOmHj1wifSlcbiAgICBuZXh0UG93ZXJMYjpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBhc3luYyBPblBhZ2VPcGVuKHByYW1zOiBJV2luUGFnZVByYW1zKSB7XG4gICAgICAgIHN1cGVyLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICAvLyBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImd1emhhbmdcIik7XG4gICAgICAgIC8vIGNjLmxvZyhwcmFtcylcbiAgICAgICAgLy8gbGV0IGxldmVsOm51bWJlciA9IHByYW1zLmluZGV4O1xuICAgICAgICAvLyBsZXQgbGFiZWxOb2RlID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiQ29udGVudFwiKS5nZXRDaGlsZEJ5TmFtZShcIkxhYmVsXCIrbGV2ZWwpO1xuICAgICAgICAvLyBpZihsYWJlbE5vZGUpXG4gICAgICAgIC8vIHtcbiAgICAgICAgLy8gICAgIGxhYmVsTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAvLyAgICAgaWYocHJhbXMuanlJbmRlIHx8IHByYW1zLmp5SW5kZSA9PSAwKXtcbiAgICAgICAgLy8gICAgICAgICBsYWJlbE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJqeV9cIitwcmFtcy5qeUluZGUpLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIC8vICAgICB9ZWxzZSBpZihwcmFtcy53aW5UZXh0IT1udWxsJiZwcmFtcy53aW5UZXh0IT0nJylcbiAgICAgICAgLy8gICAgIHtcbiAgICAgICAgLy8gICAgICAgICBsYWJlbE5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmc9cHJhbXMud2luVGV4dDtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuXG4gICAgICAgIGxldCBsZXZlbE51bSA9IG1haW5Sb290LkxldmVsU3lzdGVtLkdldEN1cnJMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgIGxldCByZWFsTnVtID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0ucmVhbE51bShsZXZlbE51bSwgdGhpcy5tX21vZGUpO1xuICAgICAgICBjb25zdCBjb250ZW50OiBJTm9ybWFsTGV2ZWxTdHJ1Y3QgPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUsIHJlYWxOdW0pO1xuICAgICAgICBsZXQgc3ViUG93ZXI6bnVtYmVyID0gY29udGVudFtcInN1YlBvd2VyXCJdIHx8IDE7XG4gICAgICAgIHRoaXMubmV4dFBvd2VyTGIuc3RyaW5nID0gYC0ke3N1YlBvd2VyfWA7XG5cbiAgICAgICAgaWYodGhpcy5tX21vZGUgPT0gR0FNRV9NT0RFLkxJQU5YSUFOKXtcbiAgICAgICAgICAgIHRoaXMuc2hvd0ltZy5zcHJpdGVGcmFtZSA9IHRoaXMua3VhbmdTcDtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMud2luTGFiZWwuc3RyaW5nID0gcHJhbXMud2luVGV4dDtcbiAgICAgICAgc2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmdhbWVSZWNvcmRTdG9wKCk7XG4gICAgfVxuXG4gICAgYXN5bmMgT25SZXN0YXJ0QnRuKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIC8vIGlmIChPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRQb3dlcigpIC0gZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW3RoaXMubV9tb2RlXSA8IDApIHtcbiAgICAgICAgLy8gICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLCBnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSKTtcbiAgICAgICAgLy8gICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgLy8gfVxuICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5BZGRMZXZlbCh0aGlzLm1fbW9kZSwgLTEpO1xuICAgICAgICBhd2FpdCBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLCB0aGlzLm1fbW9kZSk7XG4gICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW3RoaXMubV9tb2RlXSwgdHJ1ZSwgdHJ1ZSk7XG4gICAgICAgIHRoaXMuQ2xvc2VQYWdlKCk7XG4gICAgfVxuXG4gICAgYXN5bmMgT25OZXh0QnRuKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIC8vIGlmIChPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRQb3dlcigpIC0gZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW3RoaXMubV9tb2RlXSA8IDApIHtcbiAgICAgICAgLy8gICAgIG1haW5Sb290LlVJTW9kZWwuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLCBnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSKTtcbiAgICAgICAgLy8gICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgLy8gfVxuICAgICAgICBsZXQgbGV2ZWxOdW0gPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRDdXJyTGV2ZWwodGhpcy5tX21vZGUpO1xuICAgICAgICBsZXQgcmVhbE51bSA9IG1haW5Sb290LkxldmVsU3lzdGVtLnJlYWxOdW0obGV2ZWxOdW0sIHRoaXMubV9tb2RlKTtcbiAgICAgICAgY29uc3QgY29udGVudDogSU5vcm1hbExldmVsU3RydWN0ID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlLCByZWFsTnVtKTtcbiAgICAgICAgbGV0IHN1YlBvd2VyOm51bWJlciA9IGNvbnRlbnRbXCJzdWJQb3dlclwiXSB8fCAxO1xuICAgICAgICBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRQb3dlcigpLSBzdWJQb3dlciA8IDApe1xuICAgICAgICAgICAgbWFpblJvb3QuVUlNb2RlbC5zaG93VXNlclByb3BHZXQoUkVXQVJEX1RZUEUuUE9XRVIsZ2FtZUNvbmZpZy5BRERfT05DRV9QT1dFUik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2luTGV2ZWwnKS50aGVuKCk7XG4gICAgICAgIGF3YWl0IG1haW5Sb290LlVJU3lzdGVtLkNsb3NlQWxsUGFnZSgpO1xuICAgICAgICBhd2FpdCBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLCB0aGlzLm1fbW9kZSk7XG4gICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtc3ViUG93ZXIsIHRydWUsIHRydWUpO1xuICAgICAgICBjb25zb2xlLndhcm4oJ+mHjee9rjUnKTtcbiAgICAgICAgbWFpblJvb3QuR290VGlwcyA9IGZhbHNlXG4gICAgICAgIG1haW5Sb290LkdvdEFuc3dlciA9IGZhbHNlO1xuICAgICAgICB0aGlzLkNsb3NlUGFnZSgpO1xuICAgIH1cbiAgICBPblNoYXJlQnRuKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIGlmIChtYWluUm9vdC5wbGF0TmFtZSA9PSBcIm5vdmVsYXBwXCIpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmKHNlcnZpY2VzKCkub3NzU3J2LmdldFBsYXRmb3JtKCk9PVwia3NcIil7ICAvL+mBv+WFjeWbnuiwg+Wksei0peaLkuWuoVxuICAgICAgICAvLyAgICAgdGhpcy5zaGFyZUJ0bi5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAvLyB9XG4gICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5zaGFyZUdhbWVSZWNvcmRWaWRlbygoKSA9PiB7XG4gICAgICAgICAgICAvLyB0aGlzLnNoYXJlQnRuLm5vZGUuYWN0aXZlID0gZmFsc2U7O1xuICAgICAgICB9KTtcblxuICAgIH1cbn0iXX0=