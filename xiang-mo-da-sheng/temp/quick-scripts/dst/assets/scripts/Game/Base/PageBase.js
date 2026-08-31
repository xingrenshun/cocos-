
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/PageBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7ab0ddVHThF5qj8BsF0MV6B', 'PageBase');
// scripts/Game/Base/PageBase.ts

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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var gameEngine_1 = require("../../engines/gameEngine");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var PageBase = /** @class */ (function (_super) {
    __extends(PageBase, _super);
    function PageBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_mode = gameMode_json_1.GAME_MODE.NORMAL;
        _this.registed = false;
        _this.content = null;
        _this.btnRoot = null;
        _this.onClose = null;
        _this.onReward = null;
        return _this;
    }
    PageBase.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var labelName, labelName, labelName, _loop_1, this_1, index;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        prams && (this.m_mode = prams.mode);
                        prams && (this.onReward = prams.onReward);
                        prams && (this.onClose = prams.onClose);
                        this.node.opacity = 0;
                        if (!this.registed) {
                            this.AddEvent();
                        }
                        this.content = this.node.getChildByName("Content");
                        this.btnRoot = this.node.getChildByName("ButtonRoot");
                        this.btnRoot && this.btnRoot.children.forEach(function (node) {
                            node.opacity = 0;
                        });
                        if (this.content) {
                            this.content.scale = 0;
                        }
                        if (prams && prams.index == 112 && prams.loseText != undefined) {
                            labelName = "Label" + prams.index;
                            this.content.getChildByName(labelName).getComponentInChildren(cc.Label).string = prams.loseText;
                        }
                        if (prams && prams.index == 113 && prams.loseText != undefined) {
                            labelName = "Label" + prams.index;
                            this.content.getChildByName(labelName).getComponentInChildren(cc.Label).string = prams.loseText;
                        }
                        if (prams && prams.index == 147 && prams.loseText != undefined) {
                            labelName = "Label" + prams.index;
                            this.content.getChildByName(labelName).getComponentInChildren(cc.Label).string = prams.loseText;
                        }
                        cc.tween(this.node).to(0.25, { opacity: 255 }).start();
                        if (!this.content) return [3 /*break*/, 2];
                        return [4 /*yield*/, new Promise(function (resolve) {
                                cc.tween(_this.content).delay(0.2).call(function () {
                                    // O1HD.getManagers().soundMgr.playSound("tanchuang");
                                }).to(0.3, { scale: 1 }, { easing: 'backOut' }).call(resolve).start();
                            })];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        if (!this.btnRoot) return [3 /*break*/, 6];
                        _loop_1 = function (index) {
                            var element;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        element = this_1.btnRoot.children[index];
                                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                                cc.tween(element).to(0.2, { opacity: 255 }).call(resolve).start();
                                            })];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        };
                        this_1 = this;
                        index = 0;
                        _a.label = 3;
                    case 3:
                        if (!(index < this.btnRoot.children.length)) return [3 /*break*/, 6];
                        return [5 /*yield**/, _loop_1(index)];
                    case 4:
                        _a.sent();
                        _a.label = 5;
                    case 5:
                        index++;
                        return [3 /*break*/, 3];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    PageBase.prototype.ShowPage = function () {
        this.node.active = true;
    };
    PageBase.prototype.HidePage = function () {
        this.node.active = false;
        // this.OnPageClose();
        // mainRoot.UISystem.HidePage(this.pageName);
    };
    PageBase.prototype.ClosePage = function () {
        MainRoot_1.default.UISystem.ClosePage(this.pageName);
    };
    PageBase.prototype.OnPageClose = function () {
        var _this = this;
        this.RemoveEvent();
        // this.Log("关闭页面");
        this.onClose && this.onClose();
        this.onClose = null;
        this.onReward = null;
        if (this.node.isValid) {
            cc.tween(this.node).to(0.1, { opacity: 0 }).call(function () {
                _this.node.destroy();
            }).start();
        }
    };
    PageBase.prototype.BackMain = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, gameEngine_1.default.getManagers().gameMgr.returnMainScene()];
                    case 1:
                        _a.sent();
                        MainRoot_1.default.UISystem.CloseAllPage();
                        return [2 /*return*/];
                }
            });
        });
    };
    PageBase.prototype.OnMainBtn = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
                        return [4 /*yield*/, this.BackMain()];
                    case 1:
                        _a.sent();
                        // if(this.m_mode == GAME_MODE.BHMB||this.m_mode == GAME_MODE.CJTT){
                        //     mainRoot.UISystem.OpenPage(PAGE.LEVELSKINMENU,{
                        //         mode:this.m_mode
                        //     });
                        // }
                        // else{
                        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVELMENU, {
                            mode: this.m_mode
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    PageBase.prototype.OnCloseBtn = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
        this.ClosePage();
    };
    PageBase.prototype.AddEvent = function () {
        this.registed = true;
        // this.Log("注册事件");
    };
    PageBase.prototype.RemoveEvent = function () {
        // this.Log("注销事件");
        this.registed = false;
    };
    PageBase.prototype.Log = function () {
        var prams = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            prams[_i] = arguments[_i];
        }
        console.log.apply(console, __spreadArrays([this.pageName + ":--->>[\n"], prams, ["\n]"]));
    };
    PageBase.prototype.Warn = function () {
        var prams = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            prams[_i] = arguments[_i];
        }
        console.warn.apply(console, __spreadArrays([this.pageName + ":---[\n"], prams, ["\n]"]));
    };
    PageBase.prototype.onDestroy = function () {
    };
    /** 防止连续点击 */
    PageBase.isPlaySound = false;
    return PageBase;
}(cc.Component));
exports.default = PageBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcUGFnZUJhc2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUEwRDtBQUMxRCxrRkFBNkU7QUFDN0UsZ0NBQStCO0FBRS9CLHdDQUFtQztBQUVuQztJQUFzQyw0QkFBWTtJQUFsRDtRQUFBLHFFQWtJQztRQWhJYSxZQUFNLEdBQWMseUJBQVMsQ0FBQyxNQUFNLENBQUM7UUFDckMsY0FBUSxHQUFZLEtBQUssQ0FBQztRQUMxQixhQUFPLEdBQVksSUFBSSxDQUFDO1FBQ3hCLGFBQU8sR0FBWSxJQUFJLENBQUM7UUFDeEIsYUFBTyxHQUFlLElBQUksQ0FBQztRQUMzQixjQUFRLEdBQWUsSUFBSSxDQUFDOztJQTJIMUMsQ0FBQztJQXZIUyw2QkFBVSxHQUFoQixVQUFpQixLQUFxQjs7Ozs7Ozt3QkFDbEMsS0FBSyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUMsSUFBSSxDQUFDLENBQUM7d0JBQ3BDLEtBQUssSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDLFFBQVEsQ0FBQyxDQUFDO3dCQUMxQyxLQUFLLElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUMsQ0FBQzt3QkFDeEMsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsQ0FBQyxDQUFDO3dCQUN0QixJQUFJLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBRTs0QkFDaEIsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO3lCQUNuQjt3QkFDRCxJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxDQUFDO3dCQUNuRCxJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQyxJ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LFVBQVEsRUFBUixxQkFBUSxFQUFSLElBQVE7WUFBUiwwQkFBUTs7UUFDVCxPQUFPLENBQUMsSUFBSSxPQUFaLE9BQU8sa0JBQVMsSUFBSSxDQUFDLFFBQVEsWUFBUyxHQUFLLEtBQUssR0FBRSxLQUFLLElBQUU7SUFDN0QsQ0FBQztJQUVELDRCQUFTLEdBQVQ7SUFFQSxDQUFDO0lBekhELGFBQWE7SUFDQyxvQkFBVyxHQUFZLEtBQUssQ0FBQztJQXlIL0MsZUFBQztDQWxJRCxBQWtJQyxDQWxJcUMsRUFBRSxDQUFDLFNBQVMsR0FrSWpEO2tCQWxJb0IsUUFBUSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7IG1hbmFnZXJzIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi9FbnVtXCI7XG5pbXBvcnQgeyBJUGFnZVByYW1zQmFzZSB9IGZyb20gXCIuLi9JbnRlcmZhY2VcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vTWFpblJvb3RcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGFnZUJhc2UgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIHB1YmxpYyBwYWdlTmFtZTogUEFHRTtcbiAgICBwcm90ZWN0ZWQgbV9tb2RlOiBHQU1FX01PREUgPSBHQU1FX01PREUuTk9STUFMO1xuICAgIHByb3RlY3RlZCByZWdpc3RlZDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByb3RlY3RlZCBjb250ZW50OiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcm90ZWN0ZWQgYnRuUm9vdDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJvdGVjdGVkIG9uQ2xvc2U6ICgpID0+IHZvaWQgPSBudWxsO1xuICAgIHByb3RlY3RlZCBvblJld2FyZDogKCkgPT4gdm9pZCA9IG51bGw7XG4gICAgLyoqIOmYsuatoui/nue7reeCueWHuyAqL1xuICAgIHB1YmxpYyBzdGF0aWMgaXNQbGF5U291bmQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIGFzeW5jIE9uUGFnZU9wZW4ocHJhbXM6IElQYWdlUHJhbXNCYXNlKSB7XG4gICAgICAgIHByYW1zICYmICh0aGlzLm1fbW9kZSA9IHByYW1zLm1vZGUpO1xuICAgICAgICBwcmFtcyAmJiAodGhpcy5vblJld2FyZCA9IHByYW1zLm9uUmV3YXJkKTtcbiAgICAgICAgcHJhbXMgJiYgKHRoaXMub25DbG9zZSA9IHByYW1zLm9uQ2xvc2UpO1xuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDA7XG4gICAgICAgIGlmICghdGhpcy5yZWdpc3RlZCkge1xuICAgICAgICAgICAgdGhpcy5BZGRFdmVudCgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY29udGVudCA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkNvbnRlbnRcIik7XG4gICAgICAgIHRoaXMuYnRuUm9vdCA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkJ1dHRvblJvb3RcIik7XG4gICAgICAgIHRoaXMuYnRuUm9vdCAmJiB0aGlzLmJ0blJvb3QuY2hpbGRyZW4uZm9yRWFjaCgobm9kZSkgPT4ge1xuICAgICAgICAgICAgbm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgICAgfSk7XG4gICAgICAgIGlmICh0aGlzLmNvbnRlbnQpIHtcbiAgICAgICAgICAgIHRoaXMuY29udGVudC5zY2FsZSA9IDA7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHByYW1zICYmIHByYW1zLmluZGV4ID09IDExMiAmJiBwcmFtcy5sb3NlVGV4dCAhPSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIGxldCBsYWJlbE5hbWU6IHN0cmluZyA9IFwiTGFiZWxcIiArIHByYW1zLmluZGV4O1xuICAgICAgICAgICAgdGhpcy5jb250ZW50LmdldENoaWxkQnlOYW1lKGxhYmVsTmFtZSkuZ2V0Q29tcG9uZW50SW5DaGlsZHJlbihjYy5MYWJlbCkuc3RyaW5nID0gcHJhbXMubG9zZVRleHQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHByYW1zICYmIHByYW1zLmluZGV4ID09IDExMyAmJiBwcmFtcy5sb3NlVGV4dCAhPSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIGxldCBsYWJlbE5hbWU6IHN0cmluZyA9IFwiTGFiZWxcIiArIHByYW1zLmluZGV4O1xuICAgICAgICAgICAgdGhpcy5jb250ZW50LmdldENoaWxkQnlOYW1lKGxhYmVsTmFtZSkuZ2V0Q29tcG9uZW50SW5DaGlsZHJlbihjYy5MYWJlbCkuc3RyaW5nID0gcHJhbXMubG9zZVRleHQ7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHByYW1zICYmIHByYW1zLmluZGV4ID09IDE0NyAmJiBwcmFtcy5sb3NlVGV4dCAhPSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIGxldCBsYWJlbE5hbWU6IHN0cmluZyA9IFwiTGFiZWxcIiArIHByYW1zLmluZGV4O1xuICAgICAgICAgICAgdGhpcy5jb250ZW50LmdldENoaWxkQnlOYW1lKGxhYmVsTmFtZSkuZ2V0Q29tcG9uZW50SW5DaGlsZHJlbihjYy5MYWJlbCkuc3RyaW5nID0gcHJhbXMubG9zZVRleHQ7XG4gICAgICAgIH1cbiAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50bygwLjI1LCB7IG9wYWNpdHk6IDI1NSB9KS5zdGFydCgpO1xuICAgICAgICAvLyB0aGlzLkxvZyhcIuaJk+W8gFwiKTtcbiAgICAgICAgaWYgKHRoaXMuY29udGVudCkge1xuICAgICAgICAgICAgYXdhaXQgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgICAgICBjYy50d2Vlbih0aGlzLmNvbnRlbnQpLmRlbGF5KDAuMikuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJ0YW5jaHVhbmdcIik7XG4gICAgICAgICAgICAgICAgfSkudG8oMC4zLCB7IHNjYWxlOiAxIH0sIHsgZWFzaW5nOiAnYmFja091dCcgfSkuY2FsbChyZXNvbHZlKS5zdGFydCgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuYnRuUm9vdCkge1xuICAgICAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IHRoaXMuYnRuUm9vdC5jaGlsZHJlbi5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gdGhpcy5idG5Sb290LmNoaWxkcmVuW2luZGV4XTtcbiAgICAgICAgICAgICAgICBhd2FpdCBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNjLnR3ZWVuKGVsZW1lbnQpLnRvKDAuMiwgeyBvcGFjaXR5OiAyNTUgfSkuY2FsbChyZXNvbHZlKS5zdGFydCgpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgU2hvd1BhZ2UoKSB7XG4gICAgICAgIHRoaXMubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgIH1cblxuICAgIEhpZGVQYWdlKCkge1xuICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIC8vIHRoaXMuT25QYWdlQ2xvc2UoKTtcbiAgICAgICAgLy8gbWFpblJvb3QuVUlTeXN0ZW0uSGlkZVBhZ2UodGhpcy5wYWdlTmFtZSk7XG4gICAgfVxuXG4gICAgQ2xvc2VQYWdlKCkge1xuICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5DbG9zZVBhZ2UodGhpcy5wYWdlTmFtZSk7XG4gICAgfVxuXG4gICAgT25QYWdlQ2xvc2UoKSB7XG4gICAgICAgIHRoaXMuUmVtb3ZlRXZlbnQoKTtcbiAgICAgICAgLy8gdGhpcy5Mb2coXCLlhbPpl63pobXpnaJcIik7XG4gICAgICAgIHRoaXMub25DbG9zZSAmJiB0aGlzLm9uQ2xvc2UoKTtcbiAgICAgICAgdGhpcy5vbkNsb3NlID0gbnVsbDtcbiAgICAgICAgdGhpcy5vblJld2FyZCA9IG51bGw7XG4gICAgICAgIGlmICh0aGlzLm5vZGUuaXNWYWxpZCkge1xuICAgICAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50bygwLjEsIHsgb3BhY2l0eTogMCB9KS5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgfSkuc3RhcnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFzeW5jIEJhY2tNYWluKCkge1xuICAgICAgICBhd2FpdCBPMUhELmdldE1hbmFnZXJzKCkuZ2FtZU1nci5yZXR1cm5NYWluU2NlbmUoKTtcbiAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VBbGxQYWdlKCk7XG4gICAgfVxuXG4gICAgYXN5bmMgT25NYWluQnRuKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIGF3YWl0IHRoaXMuQmFja01haW4oKTtcbiAgICAgICAgLy8gaWYodGhpcy5tX21vZGUgPT0gR0FNRV9NT0RFLkJITUJ8fHRoaXMubV9tb2RlID09IEdBTUVfTU9ERS5DSlRUKXtcbiAgICAgICAgLy8gICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuTEVWRUxTS0lOTUVOVSx7XG4gICAgICAgIC8vICAgICAgICAgbW9kZTp0aGlzLm1fbW9kZVxuICAgICAgICAvLyAgICAgfSk7XG4gICAgICAgIC8vIH1cbiAgICAgICAgLy8gZWxzZXtcbiAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5MRVZFTE1FTlUsIHtcbiAgICAgICAgICAgIG1vZGU6IHRoaXMubV9tb2RlXG4gICAgICAgIH0pO1xuICAgICAgICAvLyB9XG5cbiAgICB9XG5cbiAgICBPbkNsb3NlQnRuKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIHRoaXMuQ2xvc2VQYWdlKCk7XG4gICAgfVxuXG4gICAgQWRkRXZlbnQoKSB7XG4gICAgICAgIHRoaXMucmVnaXN0ZWQgPSB0cnVlO1xuICAgICAgICAvLyB0aGlzLkxvZyhcIuazqOWGjOS6i+S7tlwiKTtcbiAgICB9XG4gICAgUmVtb3ZlRXZlbnQoKSB7XG4gICAgICAgIC8vIHRoaXMuTG9nKFwi5rOo6ZSA5LqL5Lu2XCIpO1xuICAgICAgICB0aGlzLnJlZ2lzdGVkID0gZmFsc2U7XG4gICAgfVxuXG4gICAgTG9nKC4uLnByYW1zKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKGAke3RoaXMucGFnZU5hbWV9Oi0tLT4+W1xcbmAsIC4uLnByYW1zLCBcIlxcbl1cIik7XG4gICAgfVxuICAgIFdhcm4oLi4ucHJhbXMpIHtcbiAgICAgICAgY29uc29sZS53YXJuKGAke3RoaXMucGFnZU5hbWV9Oi0tLVtcXG5gLCAuLi5wcmFtcywgXCJcXG5dXCIpO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpIHtcblxuICAgIH1cbn0iXX0=