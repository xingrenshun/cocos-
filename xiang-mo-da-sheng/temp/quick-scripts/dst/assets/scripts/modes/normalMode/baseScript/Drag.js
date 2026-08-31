
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/baseScript/Drag.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '702b4VeEuJMopDUi3UTXF+F', 'Drag');
// scripts/modes/normalMode/baseScript/Drag.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var DragBase = /** @class */ (function (_super) {
    __extends(DragBase, _super);
    function DragBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.prePos = null;
        _this.isInArea = false;
        _this.targetPos = null;
        _this.speakLabelPref = null;
        _this.speakLabel = null;
        _this.canMove = true;
        // update (dt) {}
        _this.isSpeak = false;
        return _this;
    }
    DragBase.prototype.setPrePos = function (pos) {
        this.prePos = pos;
    };
    DragBase.prototype.setIsInArea = function (bool) {
        this.isInArea = bool;
    };
    DragBase.prototype.setTargetPos = function (pos) {
        this.targetPos = pos;
    };
    DragBase.prototype.setCanMove = function (bool) {
        this.canMove = bool;
    };
    DragBase.prototype.onLoad = function () {
    };
    DragBase.prototype.start = function () {
        this.node.on(cc.Node.EventType.TOUCH_START, this.moveComponentStart.bind(this));
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.moveComponent.bind(this));
        this.node.on(cc.Node.EventType.TOUCH_END, this.moveComponentEnd.bind(this));
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.moveComponentEnd.bind(this));
    };
    DragBase.prototype.speak = function (word) {
        var _this = this;
        if (this.isSpeak && this.speakLabel) {
            this.speakLabel.removeFromParent();
            this.speakLabel = null;
        }
        this.isSpeak = true;
        this.speakLabel = cc.instantiate(this.speakLabelPref);
        this.node.addChild(this.speakLabel);
        this.speakLabel.getComponent(cc.Label).string = word;
        cc.tween(this.speakLabel).to(0.2, { opacity: 255 }).delay(2).to(0.2, { opacity: 0 }).call(function () {
            _this.isSpeak = false;
            _this.speakLabel.removeFromParent();
            _this.speakLabel = null;
        }).start();
    };
    DragBase.prototype.goTargetPos = function () {
        cc.tween(this.node).to(0.1, { x: this.targetPos.x, y: this.targetPos.y }).start();
        this.node.off(cc.Node.EventType.TOUCH_START);
        this.node.off(cc.Node.EventType.TOUCH_MOVE);
        this.node.off(cc.Node.EventType.TOUCH_END);
        this.node.off(cc.Node.EventType.TOUCH_CANCEL);
    };
    DragBase.prototype.goPrePos = function () {
        cc.tween(this.node).to(0.1, { x: this.prePos.x, y: this.prePos.y }).start();
    };
    DragBase.prototype.moveComponentStart = function (touchEvent) {
        if (!this.canMove)
            return;
    };
    DragBase.prototype.moveComponent = function (touchEvent) {
        if (!this.canMove)
            return;
        var touchPos = touchEvent.getLocation();
        var nextPos = this.node.parent.convertToNodeSpaceAR(touchPos);
        this.node.setPosition(nextPos);
    };
    DragBase.prototype.moveComponentEnd = function (touchEvent) {
        if (!this.canMove)
            return;
        if (!this.isInArea && this.prePos != null) {
            cc.tween(this.node).to(0.2, { x: this.prePos.x, y: this.prePos.y }).start();
        }
        else if (this.isInArea) {
            this.goTargetPos();
        }
    };
    DragBase.prototype.onCollisionEnter = function (other, self) {
    };
    DragBase.prototype.onCollisionStay = function (other, self) {
    };
    DragBase.prototype.onCollisionExit = function (other, self) {
    };
    __decorate([
        property({ type: cc.Prefab, displayName: "说话预制体" })
    ], DragBase.prototype, "speakLabelPref", void 0);
    DragBase = __decorate([
        ccclass
    ], DragBase);
    return DragBase;
}(cc.Component));
exports.default = DragBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGJhc2VTY3JpcHRcXERyYWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQU0sSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUFrR0M7UUFqR1UsWUFBTSxHQUFZLElBQUksQ0FBQztRQUt2QixjQUFRLEdBQVksS0FBSyxDQUFDO1FBSzFCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFNMUIsb0JBQWMsR0FBYyxJQUFJLENBQUM7UUFFakMsZ0JBQVUsR0FBWSxJQUFJLENBQUM7UUFFM0IsYUFBTyxHQUFZLElBQUksQ0FBQztRQWUvQixpQkFBaUI7UUFFVCxhQUFPLEdBQVksS0FBSyxDQUFDOztJQTREckMsQ0FBQztJQWhHRyw0QkFBUyxHQUFULFVBQVUsR0FBWTtRQUNsQixJQUFJLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQztJQUN0QixDQUFDO0lBR0QsOEJBQVcsR0FBWCxVQUFZLElBQWE7UUFDckIsSUFBSSxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUM7SUFDekIsQ0FBQztJQUdELCtCQUFZLEdBQVosVUFBYSxHQUFZO1FBQ3JCLElBQUksQ0FBQyxTQUFTLEdBQUcsR0FBRyxDQUFDO0lBQ3pCLENBQUM7SUFRRCw2QkFBVSxHQUFWLFVBQVcsSUFBYTtRQUNwQixJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztJQUN4QixDQUFDO0lBRUQseUJBQU0sR0FBTjtJQUNBLENBQUM7SUFFRCx3QkFBSyxHQUFMO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsV0FBVyxFQUFFLElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxJQUFJLENBQUMsSUFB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QUFpQjtJQUN0RCxDQUFDO0lBRUQsa0NBQWUsR0FBZixVQUFnQixLQUFrQixFQUFFLElBQWlCO0lBQ3JELENBQUM7SUFFRCxrQ0FBZSxHQUFmLFVBQWdCLEtBQWtCLEVBQUUsSUFBaUI7SUFDckQsQ0FBQztJQWhGRDtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsTUFBTSxFQUFFLFdBQVcsRUFBRSxPQUFPLEVBQUUsQ0FBQztvREFDWjtJQWpCdkIsUUFBUTtRQUQ1QixPQUFPO09BQ2EsUUFBUSxDQWtHNUI7SUFBRCxlQUFDO0NBbEdELEFBa0dDLENBbEdxQyxFQUFFLENBQUMsU0FBUyxHQWtHakQ7a0JBbEdvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIERyYWdCYXNlIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBwdWJsaWMgcHJlUG9zOiBjYy5WZWMyID0gbnVsbDtcbiAgICBzZXRQcmVQb3MocG9zOiBjYy5WZWMyKSB7XG4gICAgICAgIHRoaXMucHJlUG9zID0gcG9zO1xuICAgIH1cblxuICAgIHB1YmxpYyBpc0luQXJlYTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHNldElzSW5BcmVhKGJvb2w6IGJvb2xlYW4pIHtcbiAgICAgICAgdGhpcy5pc0luQXJlYSA9IGJvb2w7XG4gICAgfVxuXG4gICAgcHVibGljIHRhcmdldFBvczogY2MuVmVjMiA9IG51bGw7XG4gICAgc2V0VGFyZ2V0UG9zKHBvczogY2MuVmVjMikge1xuICAgICAgICB0aGlzLnRhcmdldFBvcyA9IHBvcztcbiAgICB9XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5QcmVmYWIsIGRpc3BsYXlOYW1lOiBcIuivtOivnemihOWItuS9k1wiIH0pXG4gICAgcHVibGljIHNwZWFrTGFiZWxQcmVmOiBjYy5QcmVmYWIgPSBudWxsO1xuXG4gICAgcHVibGljIHNwZWFrTGFiZWw6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgcHVibGljIGNhbk1vdmU6IGJvb2xlYW4gPSB0cnVlO1xuICAgIHNldENhbk1vdmUoYm9vbDogYm9vbGVhbikge1xuICAgICAgICB0aGlzLmNhbk1vdmUgPSBib29sO1xuICAgIH1cblxuICAgIG9uTG9hZCgpIHtcbiAgICB9XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULCB0aGlzLm1vdmVDb21wb25lbnRTdGFydC5iaW5kKHRoaXMpKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUsIHRoaXMubW92ZUNvbXBvbmVudC5iaW5kKHRoaXMpKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5tb3ZlQ29tcG9uZW50RW5kLmJpbmQodGhpcykpO1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfQ0FOQ0VMLCB0aGlzLm1vdmVDb21wb25lbnRFbmQuYmluZCh0aGlzKSk7XG4gICAgfVxuXG4gICAgLy8gdXBkYXRlIChkdCkge31cblxuICAgIHByaXZhdGUgaXNTcGVhazogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHNwZWFrKHdvcmQ6IHN0cmluZykge1xuICAgICAgICBpZiAodGhpcy5pc1NwZWFrICYmIHRoaXMuc3BlYWtMYWJlbCkge1xuICAgICAgICAgICAgdGhpcy5zcGVha0xhYmVsLnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICAgICAgICAgIHRoaXMuc3BlYWtMYWJlbCA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5pc1NwZWFrID0gdHJ1ZTtcblxuICAgICAgICB0aGlzLnNwZWFrTGFiZWwgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnNwZWFrTGFiZWxQcmVmKTtcbiAgICAgICAgdGhpcy5ub2RlLmFkZENoaWxkKHRoaXMuc3BlYWtMYWJlbCk7XG5cbiAgICAgICAgdGhpcy5zcGVha0xhYmVsLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gd29yZDtcbiAgICAgICAgY2MudHdlZW4odGhpcy5zcGVha0xhYmVsKS50bygwLjIsIHsgb3BhY2l0eTogMjU1IH0pLmRlbGF5KDIpLnRvKDAuMiwgeyBvcGFjaXR5OiAwIH0pLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5pc1NwZWFrID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLnNwZWFrTGFiZWwucmVtb3ZlRnJvbVBhcmVudCgpO1xuICAgICAgICAgICAgdGhpcy5zcGVha0xhYmVsID0gbnVsbDtcbiAgICAgICAgfSkuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBnb1RhcmdldFBvcygpIHtcbiAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50bygwLjEsIHsgeDogdGhpcy50YXJnZXRQb3MueCwgeTogdGhpcy50YXJnZXRQb3MueSB9KS5zdGFydCgpO1xuICAgICAgICB0aGlzLm5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJUKTtcbiAgICAgICAgdGhpcy5ub2RlLm9mZihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9NT1ZFKTtcbiAgICAgICAgdGhpcy5ub2RlLm9mZihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQpO1xuICAgICAgICB0aGlzLm5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCk7XG4gICAgfVxuXG4gICAgZ29QcmVQb3MoKSB7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkudG8oMC4xLCB7IHg6IHRoaXMucHJlUG9zLngsIHk6IHRoaXMucHJlUG9zLnkgfSkuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBtb3ZlQ29tcG9uZW50U3RhcnQodG91Y2hFdmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCk6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMuY2FuTW92ZSkgcmV0dXJuO1xuICAgIH1cblxuICAgIG1vdmVDb21wb25lbnQodG91Y2hFdmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCk6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMuY2FuTW92ZSkgcmV0dXJuO1xuICAgICAgICBsZXQgdG91Y2hQb3M6IGNjLlZlYzIgPSB0b3VjaEV2ZW50LmdldExvY2F0aW9uKCk7XG4gICAgICAgIGxldCBuZXh0UG9zOiBjYy5WZWMyID0gdGhpcy5ub2RlLnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0b3VjaFBvcyk7XG4gICAgICAgIHRoaXMubm9kZS5zZXRQb3NpdGlvbihuZXh0UG9zKTtcbiAgICB9XG5cbiAgICBtb3ZlQ29tcG9uZW50RW5kKHRvdWNoRXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgaWYgKCF0aGlzLmNhbk1vdmUpIHJldHVybjtcblxuICAgICAgICBpZiAoIXRoaXMuaXNJbkFyZWEgJiYgdGhpcy5wcmVQb3MgIT0gbnVsbCkge1xuICAgICAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50bygwLjIsIHsgeDogdGhpcy5wcmVQb3MueCwgeTogdGhpcy5wcmVQb3MueSB9KS5zdGFydCgpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuaXNJbkFyZWEpIHtcbiAgICAgICAgICAgIHRoaXMuZ29UYXJnZXRQb3MoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQ29sbGlzaW9uRW50ZXIob3RoZXI6IGNjLkNvbGxpZGVyLCBzZWxmOiBjYy5Db2xsaWRlcikge1xuICAgIH1cblxuICAgIG9uQ29sbGlzaW9uU3RheShvdGhlcjogY2MuQ29sbGlkZXIsIHNlbGY6IGNjLkNvbGxpZGVyKSB7XG4gICAgfVxuXG4gICAgb25Db2xsaXNpb25FeGl0KG90aGVyOiBjYy5Db2xsaWRlciwgc2VsZjogY2MuQ29sbGlkZXIpIHtcbiAgICB9XG59XG4iXX0=