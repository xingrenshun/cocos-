
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_exitPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b5074bQuP9Jmo4KaY9zjxSH', 'level_peopleArchery_exitPage');
// scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_exitPage.ts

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
var PageBase_1 = require("../../../Game/Base/PageBase");
var Enum_1 = require("../../../Game/Enum");
var MainRoot_1 = require("../../../Game/MainRoot");
var gameEngine_1 = require("../../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArchery_exitPage = /** @class */ (function (_super) {
    __extends(level_peopleArchery_exitPage, _super);
    function level_peopleArchery_exitPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.level = null;
        return _this;
    }
    level_peopleArchery_exitPage.prototype.bindLevel = function (level) {
        this.level = level;
        this.level.gamePauseFlag = true;
    };
    level_peopleArchery_exitPage.prototype.onBtnClose = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        if (!this.level.btnStart.active) {
            this.level.gamePauseFlag = false;
        }
        this.BackMain();
    };
    level_peopleArchery_exitPage.prototype.onBtnContinue = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/anNiu");
        if (!this.level.btnStart.active) {
            this.level.gamePauseFlag = false;
        }
        this.ClosePage();
    };
    level_peopleArchery_exitPage.prototype.OnMainBtn = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
                        return [4 /*yield*/, this.BackMain()];
                    case 1:
                        _a.sent();
                        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_START_PAGE);
                        return [2 /*return*/];
                }
            });
        });
    };
    level_peopleArchery_exitPage = __decorate([
        ccclass
    ], level_peopleArchery_exitPage);
    return level_peopleArchery_exitPage;
}(PageBase_1.default));
exports.default = level_peopleArchery_exitPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxwYWdlXFxsZXZlbF9wZW9wbGVBcmNoZXJ5X2V4aXRQYWdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHdEQUFtRDtBQUNuRCwyQ0FBMEM7QUFDMUMsbURBQThDO0FBQzlDLDBEQUE2RDtBQUd2RCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUEwRCxnREFBUTtJQUFsRTtRQUFBLHFFQStCQztRQTdCRyxXQUFLLEdBQXVCLElBQUksQ0FBQzs7SUE2QnJDLENBQUM7SUE1QkcsZ0RBQVMsR0FBVCxVQUFVLEtBQXlCO1FBQy9CLElBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSyxDQUFDO1FBQ25CLElBQUksQ0FBQyxLQUFLLENBQUMsYUFBYSxHQUFHLElBQUksQ0FBQztJQUNwQyxDQUFDO0lBRUQsaURBQVUsR0FBVjtRQUNJLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQ3pELElBQUcsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsQ0FBQyxNQUFNLEVBQUM7WUFDM0IsSUFBSSxDQUFDLEtBQUssQ0FBQyxhQUFhLEdBQUcsS0FBSyxDQUFDO1NBQ3BDO1FBQ0QsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO0lBQ3BCLENBQUM7SUFFRCxvREFBYSxHQUFiO1FBQ0ksb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUM7UUFDekQsSUFBRyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLE1BQU0sRUFBQztZQUMzQixJQUFJLENBQUMsS0FBSyxDQUFDLGFBQWEsR0FBRyxLQUFLLENBQUM7U0FDcEM7UUFDRCxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7SUFDckIsQ0FBQztJQUVLLGdEQUFTLEdBQWY7Ozs7O3dCQUNJLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUM7d0JBQ2pELHFCQUFNLElBQUksQ0FBQyxRQUFRLEVBQUUsRUFBQTs7d0JBQXJCLFNBQXFCLENBQUM7d0JBRXRCLGtCQUFRLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxXQUFJLENBQUMseUJBQXlCLENBQUMsQ0FBQzs7Ozs7S0FDOUQ7SUE3QmdCLDRCQUE0QjtRQURoRCxPQUFPO09BQ2EsNEJBQTRCLENBK0JoRDtJQUFELG1DQUFDO0NBL0JELEFBK0JDLENBL0J5RCxrQkFBUSxHQStCakU7a0JBL0JvQiw0QkFBNEIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUGFnZUJhc2UgZnJvbSBcIi4uLy4uLy4uL0dhbWUvQmFzZS9QYWdlQmFzZVwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi8uLi8uLi9HYW1lL0VudW1cIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMgfSBmcm9tIFwiLi4vLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeSBmcm9tIFwiLi4vbGV2ZWxfcGVvcGxlQXJjaGVyeVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsX3Blb3BsZUFyY2hlcnlfZXhpdFBhZ2UgZXh0ZW5kcyBQYWdlQmFzZSB7XG5cbiAgICBsZXZlbDpsZXZlbF9wZW9wbGVBcmNoZXJ5ID0gbnVsbDtcbiAgICBiaW5kTGV2ZWwobGV2ZWw6bGV2ZWxfcGVvcGxlQXJjaGVyeSl7XG4gICAgICAgIHRoaXMubGV2ZWwgPSBsZXZlbDtcbiAgICAgICAgdGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBvbkJ0bkNsb3NlKCl7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7XG4gICAgICAgIGlmKCF0aGlzLmxldmVsLmJ0blN0YXJ0LmFjdGl2ZSl7XG4gICAgICAgICAgICB0aGlzLmxldmVsLmdhbWVQYXVzZUZsYWcgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLkJhY2tNYWluKCk7XG4gICAgfVxuXG4gICAgb25CdG5Db250aW51ZSgpe1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2FuTml1XCIpO1xuICAgICAgICBpZighdGhpcy5sZXZlbC5idG5TdGFydC5hY3RpdmUpe1xuICAgICAgICAgICAgdGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5DbG9zZVBhZ2UoKTtcbiAgICB9XG5cbiAgICBhc3luYyBPbk1haW5CdG4oKSB7XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvYW5OaXUnKTtcbiAgICAgICAgYXdhaXQgdGhpcy5CYWNrTWFpbigpO1xuXG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuUEVPUExFX0FSQ0hFUllfU1RBUlRfUEFHRSk7XG4gICAgfVxuICAgIFxufVxuIl19