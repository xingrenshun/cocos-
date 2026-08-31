"use strict";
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