
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/TweenAnim.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8643bqziE9E5pwwD3C6UvTi', 'TweenAnim');
// scripts/Game/Obj/TweenAnim.ts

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
var ActionType;
(function (ActionType) {
    ActionType[ActionType["rotate"] = 0] = "rotate";
    ActionType[ActionType["shake"] = 1] = "shake";
    ActionType[ActionType["scale"] = 2] = "scale";
    ActionType[ActionType["alpha"] = 3] = "alpha";
})(ActionType || (ActionType = {}));
// enum EaseType{
//     Line = "",
//     Sin = "sineInOut",
// }
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple, executionOrder = _a.executionOrder, requireComponent = _a.requireComponent;
// 这个类用来写动作
var TweenAnim = /** @class */ (function (_super) {
    __extends(TweenAnim, _super);
    function TweenAnim() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.actionType = ActionType.rotate;
        _this.isAutoStart = true;
        _this.maxTime = .5;
        _this.minTime = .5;
        _this.maxScale = 1.1;
        _this.minScale = 0.9;
        _this.maxAlpha = 255;
        _this.minAlpha = 0;
        _this.inverse = false;
        // LIFE-CYCLE CALLBACKS:
        _this.startPosX = 0;
        _this.startPosY = 0;
        _this.startAngle = 0; // 初始角度
        _this.isRun = false;
        return _this;
        // update (dt) {}
    }
    TweenAnim.prototype.onLoad = function () {
        this.startPosX = this.node.x;
        this.startPosY = this.node.y;
        this.startAngle = this.node.angle;
        if (this.isAutoStart) {
            this.runAction();
        }
    };
    TweenAnim.prototype.start = function () {
        if (this.isAutoStart) {
            this.runAction();
        }
    };
    TweenAnim.prototype.onStart = function () {
        this.runAction();
    };
    TweenAnim.prototype.runAction = function () {
        if (this.isRun) {
            return;
        }
        this.isRun = true;
        this.node.stopAllActions();
        var tween = cc.tween(this.node);
        if (this.actionType == ActionType.rotate) {
            this.node.runAction(cc.repeatForever(cc.rotateBy(0.1, this.inverse ? 10 : -10)));
        }
        else if (this.actionType == ActionType.shake) {
            var time = 0.1;
            var offset = 10;
            var action1 = cc.rotateBy(time, offset);
            var action2 = cc.rotateBy(time, -offset * 2);
            var action3 = cc.rotateBy(time, offset * 2);
            var action4 = cc.rotateBy(time, -offset * 2);
            var action5 = cc.rotateBy(time, offset * 2);
            var action6 = cc.rotateBy(time, -offset);
            var action7 = cc.delayTime(0.5);
            var repeat1 = cc.repeatForever(cc.sequence(action1, action2, action3, action4, action5, action6, action7));
            this.node.runAction(repeat1);
        }
        else if (this.actionType == ActionType.scale) {
            tween.repeatForever(tween.sequence(tween.to(this.maxTime, { scale: this.maxScale }, { easing: 'sineInOut' }), tween.to(this.minTime, { scale: this.minScale }, { easing: 'sineInOut' }))).start();
        }
        else if (this.actionType == ActionType.alpha) {
            tween.repeatForever(tween.sequence(tween.to(this.maxTime, { opacity: this.maxAlpha }, { easing: 'sineInOut' }), tween.to(this.minTime, { opacity: this.minAlpha }, { easing: 'sineInOut' }))).start();
        }
    };
    TweenAnim.prototype.onStop = function () {
        this.isRun = false;
        this.node.stopAllActions();
        this.node.x = this.startPosX;
        this.node.y = this.startPosY;
        this.node.angle = this.startAngle;
        this.node.scale = 1;
        this.node.opacity = 255;
    };
    __decorate([
        property({ type: cc.Enum(ActionType), displayName: "动作类型" })
    ], TweenAnim.prototype, "actionType", void 0);
    __decorate([
        property({ displayName: "是否立即开始" })
    ], TweenAnim.prototype, "isAutoStart", void 0);
    __decorate([
        property({ type: cc.Float, displayName: "前往最大值的时间", visible: function () { return this.actionType !== ActionType.shake; } })
    ], TweenAnim.prototype, "maxTime", void 0);
    __decorate([
        property({ type: cc.Float, displayName: "前往最小值的时间", visible: function () { return this.actionType !== ActionType.shake; } })
    ], TweenAnim.prototype, "minTime", void 0);
    __decorate([
        property({ type: cc.Float, displayName: "最大值", visible: function () { return this.actionType == ActionType.scale; } })
    ], TweenAnim.prototype, "maxScale", void 0);
    __decorate([
        property({ type: cc.Float, displayName: "最小值", visible: function () { return this.actionType == ActionType.scale; } })
    ], TweenAnim.prototype, "minScale", void 0);
    __decorate([
        property({ type: cc.Integer, displayName: "透明度最大值", visible: function () { return this.actionType == ActionType.alpha; } })
    ], TweenAnim.prototype, "maxAlpha", void 0);
    __decorate([
        property({ type: cc.Integer, displayName: "透明度最小值", visible: function () { return this.actionType == ActionType.alpha; } })
    ], TweenAnim.prototype, "minAlpha", void 0);
    __decorate([
        property({ displayName: "反向", visible: function () { return this.actionType == ActionType.rotate; } })
    ], TweenAnim.prototype, "inverse", void 0);
    TweenAnim = __decorate([
        ccclass
        //@disallowMultiple() //防止多个相同类型（或子类型）的组件被添加到同一个节点
        ,
        menu('工具组件/TweenAnim')
    ], TweenAnim);
    return TweenAnim;
}(cc.Component));
exports.default = TweenAnim;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxUd2VlbkFuaW0udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBSyxVQUtKO0FBTEQsV0FBSyxVQUFVO0lBQ1gsK0NBQVUsQ0FBQTtJQUNWLDZDQUFTLENBQUE7SUFDVCw2Q0FBUyxDQUFBO0lBQ1QsNkNBQVMsQ0FBQTtBQUNiLENBQUMsRUFMSSxVQUFVLEtBQVYsVUFBVSxRQUtkO0FBRUQsaUJBQWlCO0FBQ2pCLGlCQUFpQjtBQUNqQix5QkFBeUI7QUFFekIsSUFBSTtBQUNFLElBQUEsS0FBa0YsRUFBRSxDQUFDLFVBQVUsRUFBN0YsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFBLEVBQUUsSUFBSSxVQUFBLEVBQUUsZ0JBQWdCLHNCQUFBLEVBQUUsY0FBYyxvQkFBQSxFQUFFLGdCQUFnQixzQkFBa0IsQ0FBQztBQUN0RyxXQUFXO0FBS1g7SUFBdUMsNkJBQVk7SUFBbkQ7UUFBQSxxRUE0RkM7UUF6RkcsZ0JBQVUsR0FBYyxVQUFVLENBQUMsTUFBTSxDQUFDO1FBRzFDLGlCQUFXLEdBQVcsSUFBSSxDQUFDO1FBR25CLGFBQU8sR0FBRyxFQUFFLENBQUM7UUFHYixhQUFPLEdBQUcsRUFBRSxDQUFDO1FBR3JCLGNBQVEsR0FBVSxHQUFHLENBQUM7UUFHdEIsY0FBUSxHQUFVLEdBQUcsQ0FBQztRQUd0QixjQUFRLEdBQVUsR0FBRyxDQUFDO1FBR3RCLGNBQVEsR0FBVSxDQUFDLENBQUM7UUFHWixhQUFPLEdBQWEsS0FBSyxDQUFDO1FBRWxDLHdCQUF3QjtRQUVoQixlQUFTLEdBQUcsQ0FBQyxDQUFBO1FBQ2IsZUFBUyxHQUFHLENBQUMsQ0FBQTtRQUNiLGdCQUFVLEdBQUcsQ0FBQyxDQUFBLENBQUMsT0FBTztRQUN0QixXQUFLLEdBQUcsS0FBSyxDQUFBOztRQXlEckIsaUJBQWlCO0lBQ3JCLENBQUM7SUF6REcsMEJBQU0sR0FBTjtRQUNJLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUE7UUFDNUIsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQTtRQUM1QixJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFBO1FBRWpDLElBQUksSUFBSSxDQUFDLFdBQVcsRUFBQztZQUNqQixJQUFJLENBQUMsU0FBUyxFQUFFLENBQUE7U0FDbkI7SUFDTCxDQUFDO0lBRUQseUJBQUssR0FBTDtRQUNJLElBQUksSUFBSSxDQUFDLFdBQVcsRUFBQztZQUNqQixJQUFJLENBQUMsU0FBUyxFQUFFLENBQUE7U0FDbkI7SUFDTCxDQUFDO0lBRUQsMkJBQU8sR0FBUDtRQUNJLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQTtJQUNwQixDQUFDO0lBRUQsNkJBQVMsR0FBVDtRQUNJLElBQUcsSUFBSSxDQUFDLEtBQUssRUFBQztZQUFDLE9BQU87U0FBQztRQUN2QixJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQztRQUNsQixJQUFJLENBQUMsSUFBSSxDQUFDLGNBQWMsRUFBRSxDQUFBO1FBQzFCLElBQUksS0FBSyxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ2hDLElBQUksSUFBSSxDQUFDLFVBQVUsSUFBSSxVQUFVLENBQUMsTUFBTSxFQUFDO1lBQ3JDLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsQ0FBQyxhQUFhLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxHQUFHLEVBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFBLENBQUMsQ0FBQSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQTtTQUNoRjthQUFLLElBQUcsSUFBSSxDQUFDLFVBQVUsSUFBSSxVQUFVLENBQUMsS0FBSyxFQUFDO1lBQ3pDLElBQUksSUFBSSxHQUFHLEdBQUcsQ0FBQTtZQUNkLElBQUksTUFBTSxHQUFHLEVBQUUsQ0FBQTtZQUNmLElBQUksT0FBTyxHQUFHLEVBQUUsQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFDLE1BQU0sQ0FBQyxDQUFBO1lBQ3RDLElBQUksT0FBTyxHQUFHLEVBQUUsQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFDLENBQUMsTUFBTSxHQUFDLENBQUMsQ0FBQyxDQUFBO1lBQ3pDLElBQUksT0FBTyxHQUFHLEVBQUUsQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFDLE1BQU0sR0FBQyxDQUFDLENBQUMsQ0FBQTtZQUN4QyxJQUFJLE9BQU8sR0FBRyxFQUFFLENBQUMsUUFBUSxDQUFDLElBQUksRUFBQyxDQUFDLE1BQU0sR0FBQyxDQUFDLENBQUMsQ0FBQTtZQUN6QyxJQUFJLE9BQU8sR0FBRyxFQUFFLENBQUMsUUFBUSxDQUFDLElBQUksRUFBQyxNQUFNLEdBQUMsQ0FBQyxDQUFDLENBQUE7WUFDeEMsSUFBSSxPQUFPLEdBQUcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxJQUFJLEVBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQTtZQUN2QyxJQUFJLE9BQU8sR0FBRyxFQUFFLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFBO1lBQy9CLElBQUksT0FBTyxHQUFHLEVBQUUsQ0FBQyxhQUFhLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxPQUFPLEVBQUUsT0FBTyxFQUFDLE9BQU8sRUFBQyxPQUFPLEVBQUMsT0FBTyxFQUFDLE9BQU8sRUFBQyxPQUFPLENBQUMsQ0FBQyxDQUFBO1lBQ3JHLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLE9BQU8sQ0FBQyxDQUFBO1NBQy9CO2FBQUssSUFBSSxJQUFJLENBQUMsVUFBVSxJQUFJLFVBQVUsQ0FBQyxLQUFLLEVBQUM7WUFDMUMsS0FBSyxDQUFDLGFBQWEsQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBQyxFQUFDLEtBQUssRUFBQyxJQUFJLENBQUMsUUFBUSxFQUFDLEVBQUMsRUFBQyxNQUFNLEVBQUMsV0FBVyxFQUFDLENBQUMsRUFBQyxLQUFLLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUMsRUFBQyxLQUFLLEVBQUMsSUFBSSxDQUFDLFFBQVEsRUFBQyxFQUFDLEVBQUMsTUFBTSxFQUFDLFdBQVcsRUFBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO1NBQ3BMO2FBQUssSUFBRyxJQUFJLENBQUMsVUFBVSxJQUFJLFVBQVUsQ0FBQyxLQUFLLEVBQUM7WUFDekMsS0FBSyxDQUFDLGFBQWEsQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBQyxFQUFDLE9BQU8sRUFBQyxJQUFJLENBQUMsUUFBUSxFQUFDLEVBQUMsRUFBQyxNQUFNLEVBQUMsV0FBVyxFQUFDLENBQUMsRUFBQyxLQUFLLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUMsRUFBQyxPQUFPLEVBQUMsSUFBSSxDQUFDLFFBQVEsRUFBQyxFQUFDLEVBQUMsTUFBTSxFQUFDLFdBQVcsRUFBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO1NBQ3hMO0lBQ0wsQ0FBQztJQUVELDBCQUFNLEdBQU47UUFDSSxJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQTtRQUNsQixJQUFJLENBQUMsSUFBSSxDQUFDLGNBQWMsRUFBRSxDQUFBO1FBQzFCLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUE7UUFDNUIsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQTtRQUM1QixJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFBO1FBQ2pDLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQztRQUNwQixJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sR0FBRyxHQUFHLENBQUM7SUFDNUIsQ0FBQztJQXRGRDtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFVBQVUsQ0FBQyxFQUFDLFdBQVcsRUFBQyxNQUFNLEVBQUMsQ0FBQztpREFDZDtJQUcxQztRQURDLFFBQVEsQ0FBQyxFQUFDLFdBQVcsRUFBQyxRQUFRLEVBQUMsQ0FBQztrREFDTjtJQUczQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLFdBQVcsRUFBQyxVQUFVLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLEtBQUssVUFBVSxDQUFDLEtBQUssQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOzhDQUNuRjtJQUdyQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLFdBQVcsRUFBQyxVQUFVLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLEtBQUssVUFBVSxDQUFDLEtBQUssQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOzhDQUNuRjtJQUdyQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLFdBQVcsRUFBQyxLQUFLLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLElBQUksVUFBVSxDQUFDLEtBQUssQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOytDQUM1RTtJQUd0QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLFdBQVcsRUFBQyxLQUFLLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLElBQUksVUFBVSxDQUFDLEtBQUssQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOytDQUM1RTtJQUd0QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsT0FBTyxFQUFDLFdBQVcsRUFBQyxRQUFRLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLElBQUksVUFBVSxDQUFDLEtBQUssQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOytDQUNqRjtJQUd0QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsT0FBTyxFQUFDLFdBQVcsRUFBQyxRQUFRLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLElBQUksVUFBVSxDQUFDLEtBQUssQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOytDQUNuRjtJQUdwQjtRQURDLFFBQVEsQ0FBQyxFQUFDLFdBQVcsRUFBQyxJQUFJLEVBQUMsT0FBTyxnQkFBRyxPQUFPLElBQUksQ0FBQyxVQUFVLElBQUksVUFBVSxDQUFDLE1BQU0sQ0FBQSxDQUFBLENBQUMsRUFBQyxDQUFDOzhDQUNsRDtJQTNCakIsU0FBUztRQUg3QixPQUFPO1FBQ1Isa0RBQWtEOztRQUNqRCxJQUFJLENBQUMsZ0JBQWdCLENBQUM7T0FDRixTQUFTLENBNEY3QjtJQUFELGdCQUFDO0NBNUZELEFBNEZDLENBNUZzQyxFQUFFLENBQUMsU0FBUyxHQTRGbEQ7a0JBNUZvQixTQUFTIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiZW51bSBBY3Rpb25UeXBlIHtcbiAgICByb3RhdGUgPSAwLCAvL+aXi+i9rFxuICAgIHNoYWtlID0gMSAsLy8g5oqW5YqoXG4gICAgc2NhbGUgPSAyICwvLyDlkbzlkLjliqjkvZxcbiAgICBhbHBoYSA9IDMgLC8vIFxufVxuXG4vLyBlbnVtIEVhc2VUeXBle1xuLy8gICAgIExpbmUgPSBcIlwiLFxuLy8gICAgIFNpbiA9IFwic2luZUluT3V0XCIsXG5cbi8vIH1cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHksIG1lbnUsIGRpc2FsbG93TXVsdGlwbGUsIGV4ZWN1dGlvbk9yZGVyLCByZXF1aXJlQ29tcG9uZW50IH0gPSBjYy5fZGVjb3JhdG9yO1xuLy8g6L+Z5Liq57G755So5p2l5YaZ5Yqo5L2cXG5cbkBjY2NsYXNzXG4vL0BkaXNhbGxvd011bHRpcGxlKCkgLy/pmLLmraLlpJrkuKrnm7jlkIznsbvlnovvvIjmiJblrZDnsbvlnovvvInnmoTnu4Tku7booqvmt7vliqDliLDlkIzkuIDkuKroioLngrlcbkBtZW51KCflt6Xlhbfnu4Tku7YvVHdlZW5BbmltJylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFR3ZWVuQW5pbSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuRW51bShBY3Rpb25UeXBlKSxkaXNwbGF5TmFtZTpcIuWKqOS9nOexu+Wei1wifSlcbiAgICBhY3Rpb25UeXBlOkFjdGlvblR5cGUgPSBBY3Rpb25UeXBlLnJvdGF0ZTtcblxuICAgIEBwcm9wZXJ0eSh7ZGlzcGxheU5hbWU6XCLmmK/lkKbnq4vljbPlvIDlp4tcIn0pXG4gICAgaXNBdXRvU3RhcnQ6Ym9vbGVhbiA9IHRydWU7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuRmxvYXQsZGlzcGxheU5hbWU6XCLliY3lvoDmnIDlpKflgLznmoTml7bpl7RcIix2aXNpYmxlKCl7cmV0dXJuIHRoaXMuYWN0aW9uVHlwZSAhPT0gQWN0aW9uVHlwZS5zaGFrZX19KVxuICAgIHByaXZhdGUgbWF4VGltZSA9IC41O1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkZsb2F0LGRpc3BsYXlOYW1lOlwi5YmN5b6A5pyA5bCP5YC855qE5pe26Ze0XCIsdmlzaWJsZSgpe3JldHVybiB0aGlzLmFjdGlvblR5cGUgIT09IEFjdGlvblR5cGUuc2hha2V9fSlcbiAgICBwcml2YXRlIG1pblRpbWUgPSAuNTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5GbG9hdCxkaXNwbGF5TmFtZTpcIuacgOWkp+WAvFwiLHZpc2libGUoKXtyZXR1cm4gdGhpcy5hY3Rpb25UeXBlID09IEFjdGlvblR5cGUuc2NhbGV9fSlcbiAgICBtYXhTY2FsZTpudW1iZXIgPSAxLjE7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuRmxvYXQsZGlzcGxheU5hbWU6XCLmnIDlsI/lgLxcIix2aXNpYmxlKCl7cmV0dXJuIHRoaXMuYWN0aW9uVHlwZSA9PSBBY3Rpb25UeXBlLnNjYWxlfX0pXG4gICAgbWluU2NhbGU6bnVtYmVyID0gMC45O1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkludGVnZXIsZGlzcGxheU5hbWU6XCLpgI/mmI7luqbmnIDlpKflgLxcIix2aXNpYmxlKCl7cmV0dXJuIHRoaXMuYWN0aW9uVHlwZSA9PSBBY3Rpb25UeXBlLmFscGhhfX0pXG4gICAgbWF4QWxwaGE6bnVtYmVyID0gMjU1O1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkludGVnZXIsZGlzcGxheU5hbWU6XCLpgI/mmI7luqbmnIDlsI/lgLxcIix2aXNpYmxlKCl7cmV0dXJuIHRoaXMuYWN0aW9uVHlwZSA9PSBBY3Rpb25UeXBlLmFscGhhfX0pXG4gICAgbWluQWxwaGE6bnVtYmVyID0gMDtcblxuICAgIEBwcm9wZXJ0eSh7ZGlzcGxheU5hbWU6XCLlj43lkJFcIix2aXNpYmxlKCl7cmV0dXJuIHRoaXMuYWN0aW9uVHlwZSA9PSBBY3Rpb25UeXBlLnJvdGF0ZX19KVxuICAgIHByaXZhdGUgaW52ZXJzZSA6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuXG4gICAgcHJpdmF0ZSBzdGFydFBvc1ggPSAwXG4gICAgcHJpdmF0ZSBzdGFydFBvc1kgPSAwXG4gICAgcHJpdmF0ZSBzdGFydEFuZ2xlID0gMCAvLyDliJ3lp4vop5LluqZcbiAgICBwcml2YXRlIGlzUnVuID0gZmFsc2VcbiAgICBvbkxvYWQgKCkge1xuICAgICAgICB0aGlzLnN0YXJ0UG9zWCA9IHRoaXMubm9kZS54XG4gICAgICAgIHRoaXMuc3RhcnRQb3NZID0gdGhpcy5ub2RlLnlcbiAgICAgICAgdGhpcy5zdGFydEFuZ2xlID0gdGhpcy5ub2RlLmFuZ2xlXG5cbiAgICAgICAgaWYgKHRoaXMuaXNBdXRvU3RhcnQpe1xuICAgICAgICAgICAgdGhpcy5ydW5BY3Rpb24oKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgc3RhcnQgKCkge1xuICAgICAgICBpZiAodGhpcy5pc0F1dG9TdGFydCl7XG4gICAgICAgICAgICB0aGlzLnJ1bkFjdGlvbigpXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBvblN0YXJ0KCl7XG4gICAgICAgIHRoaXMucnVuQWN0aW9uKClcbiAgICB9XG5cbiAgICBydW5BY3Rpb24oKXtcbiAgICAgICAgaWYodGhpcy5pc1J1bil7cmV0dXJuO31cbiAgICAgICAgdGhpcy5pc1J1biA9IHRydWU7XG4gICAgICAgIHRoaXMubm9kZS5zdG9wQWxsQWN0aW9ucygpXG4gICAgICAgIGxldCB0d2VlbiA9IGNjLnR3ZWVuKHRoaXMubm9kZSk7XG4gICAgICAgIGlmICh0aGlzLmFjdGlvblR5cGUgPT0gQWN0aW9uVHlwZS5yb3RhdGUpe1xuICAgICAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihjYy5yZXBlYXRGb3JldmVyKGNjLnJvdGF0ZUJ5KDAuMSx0aGlzLmludmVyc2UgPyAxMDotMTApKSlcbiAgICAgICAgfWVsc2UgaWYodGhpcy5hY3Rpb25UeXBlID09IEFjdGlvblR5cGUuc2hha2Upe1xuICAgICAgICAgICAgdmFyIHRpbWUgPSAwLjFcbiAgICAgICAgICAgIHZhciBvZmZzZXQgPSAxMFxuICAgICAgICAgICAgdmFyIGFjdGlvbjEgPSBjYy5yb3RhdGVCeSh0aW1lLG9mZnNldClcbiAgICAgICAgICAgIHZhciBhY3Rpb24yID0gY2Mucm90YXRlQnkodGltZSwtb2Zmc2V0KjIpXG4gICAgICAgICAgICB2YXIgYWN0aW9uMyA9IGNjLnJvdGF0ZUJ5KHRpbWUsb2Zmc2V0KjIpXG4gICAgICAgICAgICB2YXIgYWN0aW9uNCA9IGNjLnJvdGF0ZUJ5KHRpbWUsLW9mZnNldCoyKVxuICAgICAgICAgICAgdmFyIGFjdGlvbjUgPSBjYy5yb3RhdGVCeSh0aW1lLG9mZnNldCoyKVxuICAgICAgICAgICAgdmFyIGFjdGlvbjYgPSBjYy5yb3RhdGVCeSh0aW1lLC1vZmZzZXQpXG4gICAgICAgICAgICB2YXIgYWN0aW9uNyA9IGNjLmRlbGF5VGltZSgwLjUpXG4gICAgICAgICAgICB2YXIgcmVwZWF0MSA9IGNjLnJlcGVhdEZvcmV2ZXIoY2Muc2VxdWVuY2UoYWN0aW9uMSwgYWN0aW9uMixhY3Rpb24zLGFjdGlvbjQsYWN0aW9uNSxhY3Rpb242LGFjdGlvbjcpKVxuICAgICAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihyZXBlYXQxKVxuICAgICAgICB9ZWxzZSBpZiAodGhpcy5hY3Rpb25UeXBlID09IEFjdGlvblR5cGUuc2NhbGUpe1xuICAgICAgICAgICAgdHdlZW4ucmVwZWF0Rm9yZXZlcih0d2Vlbi5zZXF1ZW5jZSh0d2Vlbi50byh0aGlzLm1heFRpbWUse3NjYWxlOnRoaXMubWF4U2NhbGV9LHtlYXNpbmc6J3NpbmVJbk91dCd9KSx0d2Vlbi50byh0aGlzLm1pblRpbWUse3NjYWxlOnRoaXMubWluU2NhbGV9LHtlYXNpbmc6J3NpbmVJbk91dCd9KSkpLnN0YXJ0KCk7XG4gICAgICAgIH1lbHNlIGlmKHRoaXMuYWN0aW9uVHlwZSA9PSBBY3Rpb25UeXBlLmFscGhhKXtcbiAgICAgICAgICAgIHR3ZWVuLnJlcGVhdEZvcmV2ZXIodHdlZW4uc2VxdWVuY2UodHdlZW4udG8odGhpcy5tYXhUaW1lLHtvcGFjaXR5OnRoaXMubWF4QWxwaGF9LHtlYXNpbmc6J3NpbmVJbk91dCd9KSx0d2Vlbi50byh0aGlzLm1pblRpbWUse29wYWNpdHk6dGhpcy5taW5BbHBoYX0se2Vhc2luZzonc2luZUluT3V0J30pKSkuc3RhcnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uU3RvcCgpe1xuICAgICAgICB0aGlzLmlzUnVuID0gZmFsc2VcbiAgICAgICAgdGhpcy5ub2RlLnN0b3BBbGxBY3Rpb25zKClcbiAgICAgICAgdGhpcy5ub2RlLnggPSB0aGlzLnN0YXJ0UG9zWFxuICAgICAgICB0aGlzLm5vZGUueSA9IHRoaXMuc3RhcnRQb3NZXG4gICAgICAgIHRoaXMubm9kZS5hbmdsZSA9IHRoaXMuc3RhcnRBbmdsZVxuICAgICAgICB0aGlzLm5vZGUuc2NhbGUgPSAxO1xuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDI1NTtcbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19