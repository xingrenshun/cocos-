
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/level_InputReply/level_InputReply.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '6cab1aIx4xDX5M+gENmyknw', 'level_InputReply');
// scripts/modes/normalMode/level_InputReply/level_InputReply.ts

"use strict";
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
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
var gameEngine_1 = require("../../../engines/gameEngine");
var LevelBase_1 = require("../../../Game/Base/LevelBase");
var Enum_1 = require("../../../Game/Enum");
var MainRoot_1 = require("../../../Game/MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Level_InputReply = /** @class */ (function (_super) {
    __extends(Level_InputReply, _super);
    function Level_InputReply() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.Reply = ['这个就叫专业', '不愧是职场精英', '情商高了', '要不你来当老板吧'];
        _this.InputEditor = null;
        _this.ShowLabel = null;
        return _this;
        // update (dt) {}
    }
    Level_InputReply.prototype.init = function () {
    };
    Level_InputReply.prototype.OnBtnConfim = function () {
        if (this.InputEditor.textLabel.string == '') {
            return;
        }
        this.Win(1);
    };
    Level_InputReply.prototype.OnBtnInput = function () {
        this.InputEditor.node.height = 0.1;
        this.InputEditor.focus();
    };
    Level_InputReply.prototype.update = function (dt) {
        if (this.InputEditor.textLabel.string != this.ShowLabel.string) {
            console.warn(this.InputEditor.textLabel.string, "????");
            this.ShowLabel.string = this.InputEditor.textLabel.string;
        }
    };
    Level_InputReply.prototype.Win = function (time) {
        var _this = this;
        if (this.hadEnd) {
            return;
        }
        this.hadEnd = true;
        // this.ShowObj("Xz_Zq", (node: cc.Node) => {
        //     // managers().soundMgr.playSound("huaquan");
        //     node.setPosition(position);
        // });
        MainRoot_1.default.UISystem.ClosePage(Enum_1.PAGE.TIPSPAGE);
        var delayTime = 3.5;
        if (time) {
            delayTime = time;
        }
        this.scheduleOnce(function () { return __awaiter(_this, void 0, void 0, function () {
            var show, winPrams;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.managers().soundMgr.playSound('mainSound/win');
                        show = this.Reply[Math.floor(Math.random() * this.Reply.length)];
                        winPrams = {
                            mode: this.m_mode,
                            winText: show,
                            index: this.levelInfo.level
                        };
                        return [4 /*yield*/, MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.WINPAGE, winPrams)];
                    case 1:
                        _a.sent();
                        MainRoot_1.default.LevelSystem.AddLevel(this.m_mode);
                        console.warn('重置6');
                        MainRoot_1.default.GotTips = false;
                        MainRoot_1.default.GotAnswer = false;
                        return [2 /*return*/];
                }
            });
        }); }, delayTime);
    };
    __decorate([
        property({ type: cc.EditBox, displayName: "输入框" })
    ], Level_InputReply.prototype, "InputEditor", void 0);
    __decorate([
        property({ type: cc.Label, displayName: '显示label' })
    ], Level_InputReply.prototype, "ShowLabel", void 0);
    Level_InputReply = __decorate([
        ccclass
    ], Level_InputReply);
    return Level_InputReply;
}(LevelBase_1.default));
exports.default = Level_InputReply;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsX0lucHV0UmVwbHlcXGxldmVsX0lucHV0UmVwbHkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9CQUFvQjtBQUNwQix3RUFBd0U7QUFDeEUsbUJBQW1CO0FBQ25CLGtGQUFrRjtBQUNsRiw4QkFBOEI7QUFDOUIsa0ZBQWtGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFbEYsMERBQTZEO0FBQzdELDBEQUEyRDtBQUMzRCwyQ0FBMEM7QUFFMUMsbURBQThDO0FBR3hDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQThDLG9DQUFlO0lBQTdEO1FBQUEscUVBa0VDO1FBaEVhLFdBQUssR0FBVSxDQUFDLFFBQVEsRUFBQyxTQUFTLEVBQUMsTUFBTSxFQUFDLFVBQVUsQ0FBQyxDQUFBO1FBSXZELGlCQUFXLEdBQVksSUFBSSxDQUFDO1FBRzVCLGVBQVMsR0FBVSxJQUFJLENBQUM7O1FBd0RoQyxpQkFBaUI7SUFDckIsQ0FBQztJQXhERywrQkFBSSxHQUFKO0lBRUEsQ0FBQztJQUVELHNDQUFXLEdBQVg7UUFFSSxJQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsU0FBUyxDQUFDLE1BQU0sSUFBRSxFQUFFLEVBQ3hDO1lBRUksT0FBTTtTQUNUO1FBQ0QsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQTtJQUNmLENBQUM7SUFFRCxxQ0FBVSxHQUFWO1FBRUksSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQztRQUNuQyxJQUFJLENBQUMsV0FBVyxDQUFDLEtBQUssRUFBRSxDQUFDO0lBQzdCLENBQUM7SUFFUyxpQ0FBTSxHQUFoQixVQUFpQixFQUFVO1FBQ3ZCLElBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsTUFBTSxJQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxFQUMzRDtZQUNJLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsTUFBTSxFQUFDLE1BQU0sQ0FBQyxDQUFBO1lBQ3RELElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsU0FBUyxDQUFDLE1BQU0sQ0FBQTtTQUMxRDtJQUNMLENBQUM7SUFDRCw4QkFBRyxHQUFILFVBQUksSUFBWTtRQUFoQixpQkEyQkM7UUExQkcsSUFBSSxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQUUsT0FBTztTQUFFO1FBQzVCLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1FBRW5CLDZDQUE2QztRQUN6QyxtREFBbUQ7UUFDbkQsa0NBQWtDO1FBQ2xDLE1BQU07UUFDVixrQkFBUSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsV0FBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQzNDLElBQUksU0FBUyxHQUFVLEdBQUcsQ0FBQztRQUMzQixJQUFHLElBQUksRUFBQztZQUNKLFNBQVMsR0FBRyxJQUFJLENBQUM7U0FDcEI7UUFDRCxJQUFJLENBQUMsWUFBWSxDQUFDOzs7Ozt3QkFDZCxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxlQUFlLENBQUMsQ0FBQzt3QkFDekMsSUFBSSxHQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO3dCQUMvRCxRQUFRLEdBQWtCOzRCQUMxQixJQUFJLEVBQUUsSUFBSSxDQUFDLE1BQU07NEJBQ2pCLE9BQU8sRUFBRSxJQUFJOzRCQUNiLEtBQUssRUFBRSxJQUFJLENBQUMsU0FBUyxDQUFDLEtBQUs7eUJBQzlCLENBQUM7d0JBQ0YscUJBQU0sa0JBQVEsQ0FBQyxRQUFRLENBQUMsUUFBUSxDQUFDLFdBQUksQ0FBQyxPQUFPLEVBQUUsUUFBUSxDQUFDLEVBQUE7O3dCQUF4RCxTQUF3RCxDQUFDO3dCQUN6RCxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO3dCQUMzQyxPQUFPLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO3dCQUNwQixrQkFBUSxDQUFDLE9BQU8sR0FBRyxLQUFLLENBQUM7d0JBQ3pCLGtCQUFRLENBQUMsU0FBUyxHQUFHLEtBQUssQ0FBQzs7OzthQUM5QixFQUFFLFNBQVMsQ0FBQyxDQUFDO0lBQ2xCLENBQUM7SUExREQ7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLE9BQU8sRUFBQyxXQUFXLEVBQUMsS0FBSyxFQUFDLENBQUM7eURBQ1Y7SUFHcEM7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLEtBQUssRUFBQyxXQUFXLEVBQUMsU0FBUyxFQUFDLENBQUM7dURBQ2hCO0lBVGYsZ0JBQWdCO1FBRHBDLE9BQU87T0FDYSxnQkFBZ0IsQ0FrRXBDO0lBQUQsdUJBQUM7Q0FsRUQsQUFrRUMsQ0FsRTZDLG1CQUFlLEdBa0U1RDtrQkFsRW9CLGdCQUFnQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIExlYXJuIFR5cGVTY3JpcHQ6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL3JlZmVyZW5jZS9hdHRyaWJ1dGVzLmh0bWxcbi8vIExlYXJuIGxpZmUtY3ljbGUgY2FsbGJhY2tzOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvbGlmZS1jeWNsZS1jYWxsYmFja3MuaHRtbFxuXG5pbXBvcnQgTzFIRCwgeyBtYW5hZ2VycyB9IGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBOb3JtYWxMZXZlbEJhc2UgZnJvbSBcIi4uLy4uLy4uL0dhbWUvQmFzZS9MZXZlbEJhc2VcIjtcbmltcG9ydCB7IFBBR0UgfSBmcm9tIFwiLi4vLi4vLi4vR2FtZS9FbnVtXCI7XG5pbXBvcnQgeyBJV2luUGFnZVByYW1zIH0gZnJvbSBcIi4uLy4uLy4uL0dhbWUvSW50ZXJmYWNlXCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uLy4uLy4uL0dhbWUvTWFpblJvb3RcIjtcblxuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsX0lucHV0UmVwbHkgZXh0ZW5kcyBOb3JtYWxMZXZlbEJhc2Uge1xuXG4gICAgcHJvdGVjdGVkIFJlcGx5OnN0cmluZ1tdPVsn6L+Z5Liq5bCx5Y+r5LiT5LiaJywn5LiN5oSn5piv6IGM5Zy657K+6IuxJywn5oOF5ZWG6auY5LqGJywn6KaB5LiN5L2g5p2l5b2T6ICB5p2/5ZCnJ11cblxuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkVkaXRCb3gsZGlzcGxheU5hbWU6XCLovpPlhaXmoYZcIn0pXG4gICAgcHJpdmF0ZSBJbnB1dEVkaXRvcjpjYy5FZGl0Qm94PW51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsZGlzcGxheU5hbWU6J+aYvuekumxhYmVsJ30pXG4gICAgcHJpdmF0ZSBTaG93TGFiZWw6Y2MuTGFiZWw9bnVsbDtcbiAgICBpbml0KCk6IHZvaWQge1xuXG4gICAgfVxuXG4gICAgT25CdG5Db25maW0oKVxuICAgIHtcbiAgICAgICAgaWYodGhpcy5JbnB1dEVkaXRvci50ZXh0TGFiZWwuc3RyaW5nPT0nJylcbiAgICAgICAge1xuXG4gICAgICAgICAgICByZXR1cm5cbiAgICAgICAgfVxuICAgICAgICB0aGlzLldpbigxKVxuICAgIH1cblxuICAgIE9uQnRuSW5wdXQoKVxuICAgIHtcbiAgICAgICAgdGhpcy5JbnB1dEVkaXRvci5ub2RlLmhlaWdodCA9IDAuMTtcbiAgICAgICAgdGhpcy5JbnB1dEVkaXRvci5mb2N1cygpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBpZih0aGlzLklucHV0RWRpdG9yLnRleHRMYWJlbC5zdHJpbmchPXRoaXMuU2hvd0xhYmVsLnN0cmluZylcbiAgICAgICAge1xuICAgICAgICAgICAgY29uc29sZS53YXJuKHRoaXMuSW5wdXRFZGl0b3IudGV4dExhYmVsLnN0cmluZyxcIj8/Pz9cIilcbiAgICAgICAgICAgIHRoaXMuU2hvd0xhYmVsLnN0cmluZz10aGlzLklucHV0RWRpdG9yLnRleHRMYWJlbC5zdHJpbmdcbiAgICAgICAgfVxuICAgIH1cbiAgICBXaW4odGltZT86bnVtYmVyKSB7XG4gICAgICAgIGlmICh0aGlzLmhhZEVuZCkgeyByZXR1cm47IH1cbiAgICAgICAgdGhpcy5oYWRFbmQgPSB0cnVlO1xuXG4gICAgICAgIC8vIHRoaXMuU2hvd09iaihcIlh6X1pxXCIsIChub2RlOiBjYy5Ob2RlKSA9PiB7XG4gICAgICAgICAgICAvLyAgICAgLy8gbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJodWFxdWFuXCIpO1xuICAgICAgICAgICAgLy8gICAgIG5vZGUuc2V0UG9zaXRpb24ocG9zaXRpb24pO1xuICAgICAgICAgICAgLy8gfSk7XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLkNsb3NlUGFnZShQQUdFLlRJUFNQQUdFKTtcbiAgICAgICAgbGV0IGRlbGF5VGltZTpudW1iZXIgPSAzLjU7XG4gICAgICAgIGlmKHRpbWUpe1xuICAgICAgICAgICAgZGVsYXlUaW1lID0gdGltZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZShhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL3dpbicpO1xuICAgICAgICAgICAgY29uc3Qgc2hvdz10aGlzLlJlcGx5W01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSp0aGlzLlJlcGx5Lmxlbmd0aCldO1xuICAgICAgICAgICAgbGV0IHdpblByYW1zOiBJV2luUGFnZVByYW1zID0ge1xuICAgICAgICAgICAgICAgIG1vZGU6IHRoaXMubV9tb2RlLFxuICAgICAgICAgICAgICAgIHdpblRleHQ6IHNob3csXG4gICAgICAgICAgICAgICAgaW5kZXg6IHRoaXMubGV2ZWxJbmZvLmxldmVsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgYXdhaXQgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5XSU5QQUdFLCB3aW5QcmFtcyk7XG4gICAgICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5BZGRMZXZlbCh0aGlzLm1fbW9kZSk7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJ+mHjee9rjYnKTtcbiAgICAgICAgICAgIG1haW5Sb290LkdvdFRpcHMgPSBmYWxzZTtcbiAgICAgICAgICAgIG1haW5Sb290LkdvdEFuc3dlciA9IGZhbHNlO1xuICAgICAgICB9LCBkZWxheVRpbWUpO1xuICAgIH1cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19