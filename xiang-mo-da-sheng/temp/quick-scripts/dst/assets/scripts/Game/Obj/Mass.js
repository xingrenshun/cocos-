
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/Mass.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b7ff1HrJAxFk6Ti9Epxw4mg', 'Mass');
// scripts/Game/Obj/Mass.ts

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
var data_control_1 = require("../../engines/libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var Mass = /** @class */ (function (_super) {
    __extends(Mass, _super);
    function Mass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // private target : cc.Node = null;
        _this.iMass = 1;
        _this.position = new cc.Vec2();
        _this.velocity = new cc.Vec2();
        _this.allForce = [];
        _this.airRatio = 0;
        _this.setTime = false;
        _this.force = null;
        _this.onTouched = null;
        return _this;
    }
    Mass.prototype.onLoad = function () {
        this.position = this.node.getPosition();
    };
    Mass.prototype.update = function (dt) {
        // if(this.setTime){
        //     this.AddForce(this.position.sub(this.target.getPosition()).normalize().scale(this.force))
        // }
        var totalForce = data_control_1.default.AllArraySum(this.allForce);
        var airFri = this.velocity.normalize().mul(-1);
        var airFriRatio = this.velocity.mag() * Math.pow(this.airRatio, 2);
        airFri.scaleSelf(cc.v2(airFriRatio, airFriRatio));
        totalForce.addSelf(airFri);
        this.velocity = this.velocity.add(totalForce.scale(cc.v2(this.iMass, this.iMass)).mul(dt));
        // this.node.angle = -data_control.GetAngle(this.velocity);
        this.position.addSelf(this.velocity.mul(dt));
        // console.warn(this.velocity.x,this.velocity.y);
        this.node.setPosition(this.position);
    };
    Mass.prototype.lateUpdate = function (dt) {
        // if(this.target.getPosition().sub(this.position).mag()<=50){
        //     this.onTouched && this.onTouched();
        //     this.node.destroy();
        // }
        this.allForce = [];
    };
    Mass.prototype.AddForce = function (force) {
        this.allForce.push(force);
    };
    Mass.prototype.SetVelocity = function (value) {
        this.velocity = value;
    };
    Mass.prototype.SetPosition = function (value) {
        this.position = value;
        this.node.setPosition(value);
    };
    Mass = __decorate([
        ccclass,
        menu('工具组件/质点')
    ], Mass);
    return Mass;
}(cc.Component));
exports.default = Mass;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxNYXNzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGdFQUEyRDtBQUVyRCxJQUFBLEtBQStDLEVBQUUsQ0FBQyxVQUFVLEVBQTNELE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBQSxFQUFHLGdCQUFnQixzQkFBaUIsQ0FBQztBQUluRTtJQUFrQyx3QkFBWTtJQUE5QztRQUFBLHFFQXlEQztRQXhERyxtQ0FBbUM7UUFDM0IsV0FBSyxHQUFZLENBQUMsQ0FBQztRQUVwQixjQUFRLEdBQWEsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDbkMsY0FBUSxHQUFhLElBQUksRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO1FBRWxDLGNBQVEsR0FBZSxFQUFFLENBQUM7UUFDMUIsY0FBUSxHQUFVLENBQUMsQ0FBQztRQUVyQixhQUFPLEdBQWEsS0FBSyxDQUFDO1FBRXpCLFdBQUssR0FBYSxJQUFJLENBQUM7UUFFdkIsZUFBUyxHQUFjLElBQUksQ0FBQzs7SUEyQ3hDLENBQUM7SUF6Q0cscUJBQU0sR0FBTjtRQUNJLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQztJQUM1QyxDQUFDO0lBRUQscUJBQU0sR0FBTixVQUFPLEVBQUU7UUFDTCxvQkFBb0I7UUFDcEIsZ0dBQWdHO1FBQ2hHLElBQUk7UUFFSixJQUFJLFVBQVUsR0FBRyxzQkFBWSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDekQsSUFBSSxNQUFNLEdBQWEsSUFBSSxDQUFDLFFBQVEsQ0FBQyxTQUFTLEVBQUUsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUN6RCxJQUFJLFdBQVcsR0FBWSxJQUFJLENBQUMsUUFBUSxDQUFDLEdBQUcsRUFBRSxHQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLFFBQVEsRUFBQyxDQUFDLENBQUMsQ0FBQztRQUN6RSxNQUFNLENBQUMsU0FBUyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxFQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUM7UUFFakQsVUFBVSxDQUFDLE9BQU8sQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUMzQixJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsR0FBRyxDQUFDLFVBQVUsQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsS0FBSyxFQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBQzFGLDJEQUEyRDtRQUMzRCxJQUFJLENBQUMsUUFBUSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBQzdDLGlEQUFpRDtRQUNqRCxJQUFJLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7SUFDekMsQ0FBQztJQUVELHlCQUFVLEdBQVYsVUFBVyxFQUFFO1FBQ1QsOERBQThEO1FBQzlELDBDQUEwQztRQUMxQywyQkFBMkI7UUFDM0IsSUFBSTtRQUNKLElBQUksQ0FBQyxRQUFRLEdBQUcsRUFBRSxDQUFDO0lBQ3ZCLENBQUM7SUFFRCx1QkFBUSxHQUFSLFVBQVMsS0FBYTtRQUNsQixJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUM5QixDQUFDO0lBRUQsMEJBQVcsR0FBWCxVQUFZLEtBQWE7UUFDckIsSUFBSSxDQUFDLFFBQVEsR0FBRyxLQUFLLENBQUM7SUFDMUIsQ0FBQztJQUNELDBCQUFXLEdBQVgsVUFBWSxLQUFhO1FBQ3JCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQ3RCLElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQ2pDLENBQUM7SUF4RGdCLElBQUk7UUFGeEIsT0FBTztRQUNQLElBQUksQ0FBQyxTQUFTLENBQUM7T0FDSyxJQUFJLENBeUR4QjtJQUFELFdBQUM7Q0F6REQsQUF5REMsQ0F6RGlDLEVBQUUsQ0FBQyxTQUFTLEdBeUQ3QztrQkF6RG9CLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi8uLi9lbmdpbmVzL2xpYnMvZGF0YV9jb250cm9sXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSAsIGRpc2FsbG93TXVsdGlwbGV9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBtZW51KCflt6Xlhbfnu4Tku7Yv6LSo54K5JylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1hc3MgZXh0ZW5kcyBjYy5Db21wb25lbnR7XG4gICAgLy8gcHJpdmF0ZSB0YXJnZXQgOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcml2YXRlIGlNYXNzIDogbnVtYmVyID0gMTtcbiAgICBcbiAgICBwdWJsaWMgcG9zaXRpb24gOiBjYy5WZWMyID0gbmV3IGNjLlZlYzIoKTtcbiAgICBwdWJsaWMgdmVsb2NpdHkgOiBjYy5WZWMyID0gbmV3IGNjLlZlYzIoKTtcblxuICAgIHByaXZhdGUgYWxsRm9yY2UgOiBjYy5WZWMyW10gPSBbXTtcbiAgICBwcml2YXRlIGFpclJhdGlvOm51bWJlciA9IDA7XG5cbiAgICBwdWJsaWMgc2V0VGltZSA6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHByaXZhdGUgZm9yY2UgOiBjYy5WZWMyID0gbnVsbDtcblxuICAgIHByaXZhdGUgb25Ub3VjaGVkIDogKCk9PnZvaWQgPSBudWxsO1xuXG4gICAgb25Mb2FkKCl7XG4gICAgICAgIHRoaXMucG9zaXRpb24gPSB0aGlzLm5vZGUuZ2V0UG9zaXRpb24oKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoZHQpe1xuICAgICAgICAvLyBpZih0aGlzLnNldFRpbWUpe1xuICAgICAgICAvLyAgICAgdGhpcy5BZGRGb3JjZSh0aGlzLnBvc2l0aW9uLnN1Yih0aGlzLnRhcmdldC5nZXRQb3NpdGlvbigpKS5ub3JtYWxpemUoKS5zY2FsZSh0aGlzLmZvcmNlKSlcbiAgICAgICAgLy8gfVxuICAgICAgICBcbiAgICAgICAgbGV0IHRvdGFsRm9yY2UgPSBkYXRhX2NvbnRyb2wuQWxsQXJyYXlTdW0odGhpcy5hbGxGb3JjZSk7XG4gICAgICAgIGxldCBhaXJGcmkgOiBjYy5WZWMyID0gdGhpcy52ZWxvY2l0eS5ub3JtYWxpemUoKS5tdWwoLTEpO1xuICAgICAgICBsZXQgYWlyRnJpUmF0aW8gOiBudW1iZXIgPSB0aGlzLnZlbG9jaXR5Lm1hZygpKk1hdGgucG93KHRoaXMuYWlyUmF0aW8sMik7XG4gICAgICAgIGFpckZyaS5zY2FsZVNlbGYoY2MudjIoYWlyRnJpUmF0aW8sYWlyRnJpUmF0aW8pKTtcbiAgICBcbiAgICAgICAgdG90YWxGb3JjZS5hZGRTZWxmKGFpckZyaSk7XG4gICAgICAgIHRoaXMudmVsb2NpdHkgPSB0aGlzLnZlbG9jaXR5LmFkZCh0b3RhbEZvcmNlLnNjYWxlKGNjLnYyKHRoaXMuaU1hc3MsdGhpcy5pTWFzcykpLm11bChkdCkpO1xuICAgICAgICAvLyB0aGlzLm5vZGUuYW5nbGUgPSAtZGF0YV9jb250cm9sLkdldEFuZ2xlKHRoaXMudmVsb2NpdHkpO1xuICAgICAgICB0aGlzLnBvc2l0aW9uLmFkZFNlbGYodGhpcy52ZWxvY2l0eS5tdWwoZHQpKTtcbiAgICAgICAgLy8gY29uc29sZS53YXJuKHRoaXMudmVsb2NpdHkueCx0aGlzLnZlbG9jaXR5LnkpO1xuICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24odGhpcy5wb3NpdGlvbik7XG4gICAgfVxuXG4gICAgbGF0ZVVwZGF0ZShkdCl7XG4gICAgICAgIC8vIGlmKHRoaXMudGFyZ2V0LmdldFBvc2l0aW9uKCkuc3ViKHRoaXMucG9zaXRpb24pLm1hZygpPD01MCl7XG4gICAgICAgIC8vICAgICB0aGlzLm9uVG91Y2hlZCAmJiB0aGlzLm9uVG91Y2hlZCgpO1xuICAgICAgICAvLyAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICAgICAgLy8gfVxuICAgICAgICB0aGlzLmFsbEZvcmNlID0gW107XG4gICAgfVxuXG4gICAgQWRkRm9yY2UoZm9yY2U6Y2MuVmVjMil7XG4gICAgICAgIHRoaXMuYWxsRm9yY2UucHVzaChmb3JjZSk7XG4gICAgfVxuXG4gICAgU2V0VmVsb2NpdHkodmFsdWU6Y2MuVmVjMil7XG4gICAgICAgIHRoaXMudmVsb2NpdHkgPSB2YWx1ZTtcbiAgICB9XG4gICAgU2V0UG9zaXRpb24odmFsdWU6Y2MuVmVjMil7XG4gICAgICAgIHRoaXMucG9zaXRpb24gPSB2YWx1ZTtcbiAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKHZhbHVlKTtcbiAgICB9XG59Il19