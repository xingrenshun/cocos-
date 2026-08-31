
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteClickObj.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3e5d4gaiyxFSYw2M7D+dMRw', 'levelFindSpriteClickObj');
// scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteClickObj.ts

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
var gameEngine_1 = require("../../../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var FindSpriteObjState;
(function (FindSpriteObjState) {
    FindSpriteObjState[FindSpriteObjState["NORMAL"] = 0] = "NORMAL";
    FindSpriteObjState[FindSpriteObjState["CLICK"] = 1] = "CLICK";
})(FindSpriteObjState || (FindSpriteObjState = {}));
var levelFindSpriteClickObj = /** @class */ (function (_super) {
    __extends(levelFindSpriteClickObj, _super);
    function levelFindSpriteClickObj() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.normalSp = null;
        _this.clickSp = null;
        _this.clickShowNode = [];
        _this.nodeState = FindSpriteObjState.NORMAL;
        return _this;
    }
    levelFindSpriteClickObj.prototype.onLoad = function () {
        this.node.on('touchend', this.onTouchEnd, this);
        this.init();
    };
    levelFindSpriteClickObj.prototype.onTouchEnd = function (e) {
        if (this.nodeState == FindSpriteObjState.NORMAL) {
            this.node.off('touchend', this.onTouchEnd, this);
            this.nodeState = FindSpriteObjState.CLICK;
            // O1HD.getManagers().soundMgr.playSound("mainSound/hcy1");
            gameEngine_1.default.getManagers().soundMgr.playVibrate();
            this.onChangeState();
        }
        else {
            this.nodeState = FindSpriteObjState.NORMAL;
            this.onChangeState();
        }
    };
    levelFindSpriteClickObj.prototype.onChangeState = function () {
        if (this.nodeState == FindSpriteObjState.CLICK) {
            this.clickSp.active = true;
            this.normalSp.active = false;
            this.showClickObjs();
        }
        else {
            this.hideClickObjs();
            this.normalSp.active = true;
            this.clickSp.active = false;
        }
    };
    levelFindSpriteClickObj.prototype.init = function () {
        this.onChangeState();
    };
    levelFindSpriteClickObj.prototype.showClickObjs = function () {
        this.clickShowNode.forEach(function (n) {
            n.active = true;
        });
    };
    levelFindSpriteClickObj.prototype.hideClickObjs = function () {
        this.clickShowNode.forEach(function (n) {
            n.active = false;
        });
    };
    __decorate([
        property({ type: cc.Node, displayName: "正常状态下显示的图片" })
    ], levelFindSpriteClickObj.prototype, "normalSp", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "被点击之后显示的图片" })
    ], levelFindSpriteClickObj.prototype, "clickSp", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "非正常状态下需要显示的图片" })
    ], levelFindSpriteClickObj.prototype, "clickShowNode", void 0);
    levelFindSpriteClickObj = __decorate([
        ccclass
    ], levelFindSpriteClickObj);
    return levelFindSpriteClickObj;
}(cc.Component));
exports.default = levelFindSpriteClickObj;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsRmluZFNwcml0ZVxcYmFzZVxcbGV2ZWxGaW5kU3ByaXRlQ2xpY2tPYmoudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkRBQWtEO0FBRTVDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRTFDLElBQUssa0JBR0o7QUFIRCxXQUFLLGtCQUFrQjtJQUNuQiwrREFBTSxDQUFBO0lBQ04sNkRBQUssQ0FBQTtBQUNULENBQUMsRUFISSxrQkFBa0IsS0FBbEIsa0JBQWtCLFFBR3RCO0FBR0Q7SUFBcUQsMkNBQVk7SUFBakU7UUFBQSxxRUEyREM7UUF4REcsY0FBUSxHQUFXLElBQUksQ0FBQztRQUd4QixhQUFPLEdBQVcsSUFBSSxDQUFDO1FBR3ZCLG1CQUFhLEdBQWEsRUFBRSxDQUFDO1FBRTdCLGVBQVMsR0FBc0Isa0JBQWtCLENBQUMsTUFBTSxDQUFDOztJQWdEN0QsQ0FBQztJQTlDYSx3Q0FBTSxHQUFoQjtRQUNJLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLFVBQVUsRUFBQyxJQUFJLENBQUMsVUFBVSxFQUFDLElBQUksQ0FBQyxDQUFDO1FBQzlDLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQztJQUNoQixDQUFDO0lBRUQsNENBQVUsR0FBVixVQUFXLENBQXFCO1FBQzVCLElBQUcsSUFBSSxDQUFDLFNBQVMsSUFBSSxrQkFBa0IsQ0FBQyxNQUFNLEVBQUM7WUFDM0MsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsVUFBVSxFQUFDLElBQUksQ0FBQyxVQUFVLEVBQUMsSUFBSSxDQUFDLENBQUM7WUFDL0MsSUFBSSxDQUFDLFNBQVMsR0FBRyxrQkFBa0IsQ0FBQyxLQUFLLENBQUM7WUFDMUMsMkRBQTJEO1lBQzNELG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsUUFBUSxDQUFDLFdBQVcsRUFBRSxDQUFDO1lBQzFDLElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQztTQUN4QjthQUFJO1lBQ0QsSUFBSSxDQUFDLFNBQVMsR0FBRyxrQkFBa0IsQ0FBQyxNQUFNLENBQUM7WUFDM0MsSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO1NBQ3hCO0lBQ0wsQ0FBQztJQUVELCtDQUFhLEdBQWI7UUFDSSxJQUFHLElBQUksQ0FBQyxTQUFTLElBQUksa0JBQWtCLENBQUMsS0FBSyxFQUFDO1lBQzFDLElBQUksQ0FBQyxPQUFPLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztZQUMzQixJQUFJLENBQUMsUUFBUSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7WUFDN0IsSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO1NBQ3hCO2FBQUk7WUFDRCxJQUFJLENBQUMsYUFBYSxFQUFFLENBQUM7WUFDckIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1lBQzVCLElBQUksQ0FBQyxPQUFPLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztTQUMvQjtJQUNMLENBQUM7SUFFRCxzQ0FBSSxHQUFKO1FBQ0ksSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO0lBQ3pCLENBQUM7SUFFRCwrQ0FBYSxHQUFiO1FBQ0ksSUFBSSxDQUFDLGFBQWEsQ0FBQyxPQUFPLENBQUMsVUFBQyxDQUFTO1lBQ2pDLENBQUMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1FBQ3BCLENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUVELCtDQUFhLEdBQWI7UUFDSSxJQUFJLENBQUMsYUFBYSxDQUFDLE9BQU8sQ0FBQyxVQUFDLENBQVM7WUFDakMsQ0FBQyxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7UUFDckIsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBdEREO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsV0FBVyxFQUFDLFlBQVksRUFBQyxDQUFDOzZEQUMxQjtJQUd4QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLFdBQVcsRUFBQyxZQUFZLEVBQUMsQ0FBQzs0REFDM0I7SUFHdkI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxXQUFXLEVBQUMsZUFBZSxFQUFDLENBQUM7a0VBQ3hCO0lBVFosdUJBQXVCO1FBRDNDLE9BQU87T0FDYSx1QkFBdUIsQ0EyRDNDO0lBQUQsOEJBQUM7Q0EzREQsQUEyREMsQ0EzRG9ELEVBQUUsQ0FBQyxTQUFTLEdBMkRoRTtrQkEzRG9CLHVCQUF1QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbmVudW0gRmluZFNwcml0ZU9ialN0YXRle1xuICAgIE5PUk1BTCxcbiAgICBDTElDS1xufVxuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxGaW5kU3ByaXRlQ2xpY2tPYmogZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCLmraPluLjnirbmgIHkuIvmmL7npLrnmoTlm77niYdcIn0pXG4gICAgbm9ybWFsU3A6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSxkaXNwbGF5TmFtZTpcIuiiq+eCueWHu+S5i+WQjuaYvuekuueahOWbvueJh1wifSlcbiAgICBjbGlja1NwOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCLpnZ7mraPluLjnirbmgIHkuIvpnIDopoHmmL7npLrnmoTlm77niYdcIn0pXG4gICAgY2xpY2tTaG93Tm9kZTpjYy5Ob2RlW10gPSBbXTtcblxuICAgIG5vZGVTdGF0ZTpGaW5kU3ByaXRlT2JqU3RhdGUgPSBGaW5kU3ByaXRlT2JqU3RhdGUuTk9STUFMO1xuXG4gICAgcHJvdGVjdGVkIG9uTG9hZCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5ub2RlLm9uKCd0b3VjaGVuZCcsdGhpcy5vblRvdWNoRW5kLHRoaXMpO1xuICAgICAgICB0aGlzLmluaXQoKTtcbiAgICB9XG5cbiAgICBvblRvdWNoRW5kKGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCl7XG4gICAgICAgIGlmKHRoaXMubm9kZVN0YXRlID09IEZpbmRTcHJpdGVPYmpTdGF0ZS5OT1JNQUwpe1xuICAgICAgICAgICAgdGhpcy5ub2RlLm9mZigndG91Y2hlbmQnLHRoaXMub25Ub3VjaEVuZCx0aGlzKTtcbiAgICAgICAgICAgIHRoaXMubm9kZVN0YXRlID0gRmluZFNwcml0ZU9ialN0YXRlLkNMSUNLO1xuICAgICAgICAgICAgLy8gTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcIm1haW5Tb3VuZC9oY3kxXCIpO1xuICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlWaWJyYXRlKCk7XG4gICAgICAgICAgICB0aGlzLm9uQ2hhbmdlU3RhdGUoKTtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICB0aGlzLm5vZGVTdGF0ZSA9IEZpbmRTcHJpdGVPYmpTdGF0ZS5OT1JNQUw7XG4gICAgICAgICAgICB0aGlzLm9uQ2hhbmdlU3RhdGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQ2hhbmdlU3RhdGUoKXtcbiAgICAgICAgaWYodGhpcy5ub2RlU3RhdGUgPT0gRmluZFNwcml0ZU9ialN0YXRlLkNMSUNLKXtcbiAgICAgICAgICAgIHRoaXMuY2xpY2tTcC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5ub3JtYWxTcC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuc2hvd0NsaWNrT2JqcygpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIHRoaXMuaGlkZUNsaWNrT2JqcygpO1xuICAgICAgICAgICAgdGhpcy5ub3JtYWxTcC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5jbGlja1NwLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgaW5pdCgpe1xuICAgICAgICB0aGlzLm9uQ2hhbmdlU3RhdGUoKTtcbiAgICB9XG5cbiAgICBzaG93Q2xpY2tPYmpzKCl7XG4gICAgICAgIHRoaXMuY2xpY2tTaG93Tm9kZS5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBuLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBcbiAgICBoaWRlQ2xpY2tPYmpzKCl7XG4gICAgICAgIHRoaXMuY2xpY2tTaG93Tm9kZS5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBuLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9KTtcbiAgICB9XG5cbn1cbiJdfQ==