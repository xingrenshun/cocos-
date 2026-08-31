
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/RewardView.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '30de07vUj1Ckqt6CK40Y8xf', 'RewardView');
// scripts/O1ModuleRes/control/RewardView.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var RewardView = /** @class */ (function (_super) {
    __extends(RewardView, _super);
    function RewardView() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.BgLight = null;
        _this.lbTitle = null;
        _this.lbCount = null;
        _this.spRewardIcon = null;
        _this.spfPower = null;
        _this.spfCoin = null;
        _this.spfDiamond = null;
        return _this;
    }
    RewardView.prototype.onLoad = function () {
        this.spRewardIcon.spriteFrame = null;
        this.lbTitle.string = '恭喜';
        //
        this.OnIn();
        this.node.zIndex = cc.macro.MAX_ZINDEX;
    };
    RewardView.prototype.OnShowReward = function (rewardType, rewardCount, titleString, customSpriteFrame) {
        if (titleString === void 0) { titleString = '恭喜'; }
        this.lbTitle.string = titleString;
        this.lbCount.string = "+" + Math.floor(rewardCount);
        //
        switch (rewardType) {
            case userInterface_1.REWARD_TYPE.POWER: {
                this.spRewardIcon.spriteFrame = this.spfPower;
                break;
            }
            case userInterface_1.REWARD_TYPE.COIN: {
                this.spRewardIcon.spriteFrame = this.spfCoin;
                break;
            }
            case userInterface_1.REWARD_TYPE.DIAMOND: {
                this.spRewardIcon.spriteFrame = this.spfDiamond;
                break;
            }
            case userInterface_1.REWARD_TYPE.CUSTOM: {
                this.spRewardIcon.spriteFrame = customSpriteFrame;
                break;
            }
            default: {
                console.error('错误的奖励类型', rewardType);
                break;
            }
        }
    };
    RewardView.prototype.OnRewardBg = function () {
        //
        cc.tween(this.BgLight)
            .by(1, { angle: 120 })
            .repeatForever()
            .start();
    };
    RewardView.prototype.OnBtnKnow = function () {
        this.OnOut();
    };
    RewardView.prototype.OnIn = function () {
        this.node.scale = 0.1;
        this.OnRewardBg();
        cc.tween(this.node)
            .to(0.3, { scale: 1 }, { easing: 'backOut' })
            .call(function () {
            // this.OnRewardBg();
        })
            .start();
    };
    RewardView.prototype.OnOut = function () {
        var _this = this;
        cc.tween(this.node).to(0.3, { scale: 0.1 }, { easing: "backIn" }).call(function () {
            _this.node.removeFromParent();
            _this.node.destroy();
        }).start();
    };
    __decorate([
        property(cc.Node)
    ], RewardView.prototype, "BgLight", void 0);
    __decorate([
        property(cc.Label)
    ], RewardView.prototype, "lbTitle", void 0);
    __decorate([
        property(cc.Label)
    ], RewardView.prototype, "lbCount", void 0);
    __decorate([
        property(cc.Sprite)
    ], RewardView.prototype, "spRewardIcon", void 0);
    __decorate([
        property(cc.SpriteFrame)
    ], RewardView.prototype, "spfPower", void 0);
    __decorate([
        property(cc.SpriteFrame)
    ], RewardView.prototype, "spfCoin", void 0);
    __decorate([
        property(cc.SpriteFrame)
    ], RewardView.prototype, "spfDiamond", void 0);
    RewardView = __decorate([
        ccclass
    ], RewardView);
    return RewardView;
}(cc.Component));
exports.default = RewardView;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXFJld2FyZFZpZXcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsa0ZBQTZFO0FBRXZFLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXdDLDhCQUFZO0lBQXBEO1FBQUEscUVBa0ZDO1FBL0VHLGFBQU8sR0FBWSxJQUFJLENBQUM7UUFFeEIsYUFBTyxHQUFhLElBQUksQ0FBQztRQUV6QixhQUFPLEdBQWEsSUFBSSxDQUFDO1FBRXpCLGtCQUFZLEdBQWMsSUFBSSxDQUFDO1FBRS9CLGNBQVEsR0FBbUIsSUFBSSxDQUFDO1FBRWhDLGFBQU8sR0FBbUIsSUFBSSxDQUFDO1FBRS9CLGdCQUFVLEdBQW1CLElBQUksQ0FBQzs7SUFtRXRDLENBQUM7SUFqRWEsMkJBQU0sR0FBaEI7UUFDSSxJQUFJLENBQUMsWUFBWSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7UUFDckMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1FBQzNCLEVBQUU7UUFDRixJQUFJLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDWixJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxFQUFFLENBQUMsS0FBSyxDQUFDLFVBQVUsQ0FBQztJQUMzQyxDQUFDO0lBRUQsaUNBQVksR0FBWixVQUFhLFVBQXVCLEVBQUUsV0FBbUIsRUFBRSxXQUEwQixFQUFFLGlCQUFrQztRQUE5RCw0QkFBQSxFQUFBLGtCQUEwQjtRQUNqRixJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU0sR0FBRyxXQUFXLENBQUM7UUFDbEMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxNQUFNLEdBQUcsTUFBSSxJQUFJLENBQUMsS0FBSyxDQUFDLFdBQVcsQ0FBRyxDQUFDO1FBQ3BELEVBQUU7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UyxHQWtGbkQ7a0JBbEZvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtSRVdBUkRfVFlQRX0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJld2FyZFZpZXcgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgQmdMaWdodDogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiVGl0bGU6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJDb3VudDogY2MuTGFiZWwgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TcHJpdGUpXG4gICAgc3BSZXdhcmRJY29uOiBjYy5TcHJpdGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TcHJpdGVGcmFtZSlcbiAgICBzcGZQb3dlcjogY2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TcHJpdGVGcmFtZSlcbiAgICBzcGZDb2luOiBjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLlNwcml0ZUZyYW1lKVxuICAgIHNwZkRpYW1vbmQ6IGNjLlNwcml0ZUZyYW1lID0gbnVsbDtcblxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuc3BSZXdhcmRJY29uLnNwcml0ZUZyYW1lID0gbnVsbDtcbiAgICAgICAgdGhpcy5sYlRpdGxlLnN0cmluZyA9ICfmga3llpwnO1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLk9uSW4oKTtcbiAgICAgICAgdGhpcy5ub2RlLnpJbmRleCA9IGNjLm1hY3JvLk1BWF9aSU5ERVg7XG4gICAgfVxuXG4gICAgT25TaG93UmV3YXJkKHJld2FyZFR5cGU6IFJFV0FSRF9UWVBFLCByZXdhcmRDb3VudDogbnVtYmVyLCB0aXRsZVN0cmluZzogc3RyaW5nID0gJ+aBreWWnCcsIGN1c3RvbVNwcml0ZUZyYW1lPzogY2MuU3ByaXRlRnJhbWUpIHtcbiAgICAgICAgdGhpcy5sYlRpdGxlLnN0cmluZyA9IHRpdGxlU3RyaW5nO1xuICAgICAgICB0aGlzLmxiQ291bnQuc3RyaW5nID0gYCske01hdGguZmxvb3IocmV3YXJkQ291bnQpfWA7XG4gICAgICAgIC8vXG4gICAgICAgIHN3aXRjaCAocmV3YXJkVHlwZSkge1xuICAgICAgICAgICAgY2FzZSBSRVdBUkRfVFlQRS5QT1dFUjoge1xuICAgICAgICAgICAgICAgIHRoaXMuc3BSZXdhcmRJY29uLnNwcml0ZUZyYW1lID0gdGhpcy5zcGZQb3dlcjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgUkVXQVJEX1RZUEUuQ09JTjoge1xuICAgICAgICAgICAgICAgIHRoaXMuc3BSZXdhcmRJY29uLnNwcml0ZUZyYW1lID0gdGhpcy5zcGZDb2luO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBSRVdBUkRfVFlQRS5ESUFNT05EOiB7XG4gICAgICAgICAgICAgICAgdGhpcy5zcFJld2FyZEljb24uc3ByaXRlRnJhbWUgPSB0aGlzLnNwZkRpYW1vbmQ7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFJFV0FSRF9UWVBFLkNVU1RPTToge1xuICAgICAgICAgICAgICAgIHRoaXMuc3BSZXdhcmRJY29uLnNwcml0ZUZyYW1lID0gY3VzdG9tU3ByaXRlRnJhbWU7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcign6ZSZ6K+v55qE5aWW5Yqx57G75Z6LJywgcmV3YXJkVHlwZSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgT25SZXdhcmRCZygpIHtcbiAgICAgICAgLy9cbiAgICAgICAgY2MudHdlZW4odGhpcy5CZ0xpZ2h0KVxuICAgICAgICAgICAgLmJ5KDEsIHthbmdsZTogMTIwfSlcbiAgICAgICAgICAgIC5yZXBlYXRGb3JldmVyKClcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBPbkJ0bktub3coKSB7XG4gICAgICAgIHRoaXMuT25PdXQoKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgT25JbigpIHtcbiAgICAgICAgdGhpcy5ub2RlLnNjYWxlID0gMC4xO1xuICAgICAgICB0aGlzLk9uUmV3YXJkQmcoKTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKVxuICAgICAgICAgICAgLnRvKDAuMywge3NjYWxlOiAxfSwge2Vhc2luZzogJ2JhY2tPdXQnfSlcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAvLyB0aGlzLk9uUmV3YXJkQmcoKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgT25PdXQoKSB7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkudG8oMC4zLCB7c2NhbGU6IDAuMX0sIHtlYXNpbmc6IFwiYmFja0luXCJ9KS5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5yZW1vdmVGcm9tUGFyZW50KClcbiAgICAgICAgICAgIHRoaXMubm9kZS5kZXN0cm95KClcbiAgICAgICAgfSkuc3RhcnQoKVxuICAgIH1cbn1cbiJdfQ==