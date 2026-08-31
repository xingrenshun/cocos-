
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/PausePage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bbc90JIvkdIL5p5lpKjPG1U', 'PausePage');
// scripts/Game/Page/PausePage.ts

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
var node_component_1 = require("../../engines/libs/node_component");
var PageBase_1 = require("../Base/PageBase");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var PausePage = /** @class */ (function (_super) {
    __extends(PausePage, _super);
    function PausePage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.switchRoot = null;
        return _this;
    }
    PausePage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var index, element;
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                this.switchRoot = this.content.getChildByName("SwitchRoot");
                for (index = 0; index < this.switchRoot.children.length; index++) {
                    element = this.switchRoot.children[index];
                    element.addComponent(SwitchBtn);
                }
                return [2 /*return*/];
            });
        });
    };
    PausePage.prototype.OnRestartBtn = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
        this.ClosePage();
        MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode);
    };
    PausePage = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/暂停页面')
    ], PausePage);
    return PausePage;
}(PageBase_1.default));
exports.default = PausePage;
var SwitchBtn = /** @class */ (function (_super) {
    __extends(SwitchBtn, _super);
    function SwitchBtn() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.noImg = null;
        return _this;
    }
    Object.defineProperty(SwitchBtn.prototype, "open", {
        get: function () {
            switch (this.node.name) {
                case Enum_1.SWITCH_TYPE.SOUND:
                    return gameEngine_1.managers().soundMgr.isSoundEnabled();
                case Enum_1.SWITCH_TYPE.VIBRATE:
                    return gameEngine_1.managers().soundMgr.isVibrateEnabled();
            }
        },
        set: function (value) {
            switch (this.node.name) {
                case Enum_1.SWITCH_TYPE.SOUND:
                    gameEngine_1.managers().soundMgr.setSoundEnabled(value);
                    break;
                case Enum_1.SWITCH_TYPE.VIBRATE:
                    gameEngine_1.managers().soundMgr.setVibrateEnabled(value);
                    break;
            }
        },
        enumerable: false,
        configurable: true
    });
    SwitchBtn.prototype.onLoad = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.node.on(cc.Node.EventType.TOUCH_START, this.DownFun, this);
                        if (!!this.noImg) return [3 /*break*/, 2];
                        this.noImg = new cc.Node();
                        return [4 /*yield*/, node_component_1.default.loadResourcesPicture("Img/Disable", this.noImg)];
                    case 1:
                        _a.sent();
                        this.node.addChild(this.noImg);
                        _a.label = 2;
                    case 2:
                        this.noImg.active = !this.open;
                        return [2 /*return*/];
                }
            });
        });
    };
    SwitchBtn.prototype.DownFun = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
                this.open = !this.open;
                this.noImg.active = !this.open;
                this.node.color = this.open ? cc.color(255, 255, 255) : cc.color(150, 150, 150);
                switch (this.node.name) {
                    case Enum_1.SWITCH_TYPE.SOUND:
                        gameEngine_1.managers().soundMgr.setSoundEnabled(this.open);
                        break;
                    case Enum_1.SWITCH_TYPE.VIBRATE:
                        gameEngine_1.managers().soundMgr.setVibrateEnabled(this.open);
                        break;
                }
                return [2 /*return*/];
            });
        });
    };
    return SwitchBtn;
}(cc.Component));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcUGF1c2VQYWdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUFvRDtBQUNwRCxvRUFBK0Q7QUFDL0QsNkNBQXdDO0FBQ3hDLGdDQUFzQztBQUV0Qyx3Q0FBbUM7QUFFN0IsSUFBQSxLQUE4QyxFQUFFLENBQUMsVUFBVSxFQUExRCxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQUEsRUFBQyxJQUFJLFVBQUEsRUFBRyxnQkFBZ0Isc0JBQWlCLENBQUM7QUFLbEU7SUFBdUMsNkJBQVE7SUFBL0M7UUFBQSxxRUFrQkM7UUFqQlcsZ0JBQVUsR0FBYSxJQUFJLENBQUM7O0lBaUJ4QyxDQUFDO0lBZlMsOEJBQVUsR0FBaEIsVUFBaUIsS0FBb0I7Ozs7Z0JBQ2pDLGlCQUFNLFVBQVUsWUFBQyxLQUFLLENBQUMsQ0FBQztnQkFDeEIsSUFBSSxDQUFDLFVBQVUsR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLGNBQWMsQ0FBQyxZQUFZLENBQUMsQ0FBQztnQkFDNUQsS0FBUyxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsQ0FBQyxNQUFNLEVBQUUsS0FBSyxFQUFFLEVBQUU7b0JBQzVELE9BQU8sR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsQ0FBQyxLQUFLLENBQUMsQ0FBQztvQkFFaEQsT0FBTyxDQUFDLFlBQVksQ0FBQyxTQUFTLENBQUMsQ0FBQztpQkFDbkM7Ozs7S0FDSjtJQUVELGdDQUFZLEdBQVo7UUFDSSxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQ2pELElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztRQUNqQixrQkFBUSxDQUFDLFdBQVcsQ0FBQyxTQUFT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QUMsQ0FBQzt3QkFDL0MsTUFBTTtvQkFDVixLQUFLLGtCQUFXLENBQUMsT0FBTzt3QkFDcEIscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7d0JBQ2pELE1BQU07aUJBQ2I7Ozs7S0FDSjtJQUNMLGdCQUFDO0FBQUQsQ0E1Q0EsQUE0Q0MsQ0E1Q3VCLEVBQUUsQ0FBQyxTQUFTLEdBNENuQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IG1hbmFnZXJzIH0gZnJvbSAnLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lJztcbmltcG9ydCBub2RlX2NvbXBvbmVudCBmcm9tICcuLi8uLi9lbmdpbmVzL2xpYnMvbm9kZV9jb21wb25lbnQnO1xuaW1wb3J0IFBhZ2VCYXNlIGZyb20gJy4uL0Jhc2UvUGFnZUJhc2UnO1xuaW1wb3J0IHsgU1dJVENIX1RZUEUgfSBmcm9tICcuLi9FbnVtJztcbmltcG9ydCB7IElQYWdlUHJhbXNCYXNlIH0gZnJvbSAnLi4vSW50ZXJmYWNlJztcbmltcG9ydCBtYWluUm9vdCBmcm9tICcuLi9NYWluUm9vdCc7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eSxtZW51ICwgZGlzYWxsb3dNdWx0aXBsZX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuQGRpc2FsbG93TXVsdGlwbGVcbkBtZW51KCfmuLjmiI/pobXpnaIv5pqC5YGc6aG16Z2iJylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBhdXNlUGFnZSBleHRlbmRzIFBhZ2VCYXNle1xuICAgIHByaXZhdGUgc3dpdGNoUm9vdCA6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgYXN5bmMgT25QYWdlT3BlbihwcmFtczpJUGFnZVByYW1zQmFzZSl7XG4gICAgICAgIHN1cGVyLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICB0aGlzLnN3aXRjaFJvb3QgPSB0aGlzLmNvbnRlbnQuZ2V0Q2hpbGRCeU5hbWUoXCJTd2l0Y2hSb290XCIpO1xuICAgICAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgdGhpcy5zd2l0Y2hSb290LmNoaWxkcmVuLmxlbmd0aDsgaW5kZXgrKykge1xuICAgICAgICAgICAgY29uc3QgZWxlbWVudCA9IHRoaXMuc3dpdGNoUm9vdC5jaGlsZHJlbltpbmRleF07XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIGVsZW1lbnQuYWRkQ29tcG9uZW50KFN3aXRjaEJ0bik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBPblJlc3RhcnRCdG4oKXtcbiAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9hbk5pdScpO1xuICAgICAgICB0aGlzLkNsb3NlUGFnZSgpO1xuICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKHRoaXMubV9tb2RlKS5idW5kbGVOYW1lLHRoaXMubV9tb2RlKTtcbiAgICB9XG59XG5cbmNsYXNzIFN3aXRjaEJ0biBleHRlbmRzIGNjLkNvbXBvbmVudHtcbiAgICBwdWJsaWMgbm9JbWcgOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcml2YXRlIGdldCBvcGVuKCl7XG4gICAgICAgIHN3aXRjaCh0aGlzLm5vZGUubmFtZSl7XG4gICAgICAgICAgICBjYXNlIFNXSVRDSF9UWVBFLlNPVU5EOlxuICAgICAgICAgICAgICAgIHJldHVybiBtYW5hZ2VycygpLnNvdW5kTWdyLmlzU291bmRFbmFibGVkKCk7XG4gICAgICAgICAgICBjYXNlIFNXSVRDSF9UWVBFLlZJQlJBVEU6XG4gICAgICAgICAgICAgICAgcmV0dXJuIG1hbmFnZXJzKCkuc291bmRNZ3IuaXNWaWJyYXRlRW5hYmxlZCgpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHByaXZhdGUgc2V0IG9wZW4odmFsdWU6Ym9vbGVhbil7XG4gICAgICAgIHN3aXRjaCh0aGlzLm5vZGUubmFtZSl7XG4gICAgICAgICAgICBjYXNlIFNXSVRDSF9UWVBFLlNPVU5EOlxuICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0U291bmRFbmFibGVkKHZhbHVlKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgU1dJVENIX1RZUEUuVklCUkFURTpcbiAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnNldFZpYnJhdGVFbmFibGVkKHZhbHVlKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH1cbiAgICBhc3luYyBvbkxvYWQoKXtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULHRoaXMuRG93bkZ1bix0aGlzKTtcbiAgICAgICAgaWYoIXRoaXMubm9JbWcpe1xuICAgICAgICAgICAgdGhpcy5ub0ltZyA9IG5ldyBjYy5Ob2RlKCk7XG4gICAgICAgICAgICBhd2FpdCBub2RlX2NvbXBvbmVudC5sb2FkUmVzb3VyY2VzUGljdHVyZShcIkltZy9EaXNhYmxlXCIsdGhpcy5ub0ltZyk7XG4gICAgICAgICAgICB0aGlzLm5vZGUuYWRkQ2hpbGQodGhpcy5ub0ltZyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5ub0ltZy5hY3RpdmUgPSAhdGhpcy5vcGVuO1xuICAgIH1cbiAgICBwdWJsaWMgYXN5bmMgRG93bkZ1bigpe1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIHRoaXMub3BlbiA9ICF0aGlzLm9wZW47XG4gICAgICAgIFxuICAgICAgICB0aGlzLm5vSW1nLmFjdGl2ZSA9ICF0aGlzLm9wZW47XG4gICAgICAgIHRoaXMubm9kZS5jb2xvciA9IHRoaXMub3Blbj9jYy5jb2xvcigyNTUsMjU1LDI1NSk6Y2MuY29sb3IoMTUwLDE1MCwxNTApO1xuICAgICAgICBzd2l0Y2godGhpcy5ub2RlLm5hbWUpe1xuICAgICAgICAgICAgY2FzZSBTV0lUQ0hfVFlQRS5TT1VORDpcbiAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCh0aGlzLm9wZW4pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBTV0lUQ0hfVFlQRS5WSUJSQVRFOlxuICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc2V0VmlicmF0ZUVuYWJsZWQodGhpcy5vcGVuKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH1cbn0iXX0=