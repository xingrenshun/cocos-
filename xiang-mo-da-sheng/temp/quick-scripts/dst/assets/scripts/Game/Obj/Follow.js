
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/Follow.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '92105w09rBJAI4tYSZgteAS', 'Follow');
// scripts/Game/Obj/Follow.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var Follow = /** @class */ (function (_super) {
    __extends(Follow, _super);
    function Follow() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.target = null;
        _this.old = true;
        _this.offset = null;
        return _this;
    }
    Object.defineProperty(Follow.prototype, "Target", {
        set: function (value) {
            this.target = value;
            this.offset = this.target.getPosition().sub(this.node.getPosition());
        },
        enumerable: false,
        configurable: true
    });
    Follow.prototype.onLoad = function () {
        if (!this.target) {
            return;
        }
        this.offset = this.target.getPosition().sub(this.node.getPosition());
    };
    Follow.prototype.update = function () {
        if (!this.target) {
            return;
        }
        if (this.old) {
            this.node.setPosition(this.target.getPosition().add(this.offset)); //ToFixed
        }
        else {
            this.node.setPosition(this.target.getPosition().sub(this.offset));
        }
    };
    __decorate([
        property({ type: cc.Node, displayName: "跟随者" })
    ], Follow.prototype, "target", void 0);
    __decorate([
        property({ displayName: "是否老版" })
    ], Follow.prototype, "old", void 0);
    Follow = __decorate([
        ccclass,
        menu('工具组件/跟随')
    ], Follow);
    return Follow;
}(cc.Component));
exports.default = Follow;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxGb2xsb3cudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQU0sSUFBQSxLQUErQyxFQUFFLENBQUMsVUFBVSxFQUEzRCxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQUEsRUFBRSxJQUFJLFVBQUEsRUFBRyxnQkFBZ0Isc0JBQWlCLENBQUM7QUFJbkU7SUFBb0MsMEJBQVk7SUFBaEQ7UUFBQSxxRUF5QkM7UUF2QlUsWUFBTSxHQUFhLElBQUksQ0FBQztRQUV2QixTQUFHLEdBQVcsSUFBSSxDQUFDO1FBRW5CLFlBQU0sR0FBYSxJQUFJLENBQUM7O0lBbUJwQyxDQUFDO0lBbEJHLHNCQUFXLDBCQUFNO2FBQWpCLFVBQWtCLEtBQUs7WUFDbkIsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7WUFDcEIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLENBQUM7UUFDekUsQ0FBQzs7O09BQUE7SUFFRCx1QkFBTSxHQUFOO1FBQ0ksSUFBRyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUM7WUFBQyxPQUFPO1NBQUM7UUFDekIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLENBQUM7SUFDekUsQ0FBQztJQUVELHVCQUFNLEdBQU47UUFDSSxJQUFHLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBQztZQUFDLE9BQU87U0FBQztRQUN6QixJQUFHLElBQUksQ0FBQyxHQUFHLEVBQUM7WUFDUixJQUFJLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFBLFNBQVM7U0FDOUU7YUFBSTtZQUNELElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsV0FBVyxFQUFFLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO1NBQ3JFO0lBQ0wsQ0FBQztJQXRCRDtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLFdBQVcsRUFBQyxLQUFLLEVBQUMsQ0FBQzswQ0FDWjtJQUUvQjtRQURDLFFBQVEsQ0FBQyxFQUFDLFdBQVcsRUFBQyxNQUFNLEVBQUMsQ0FBQzt1Q0FDSjtJQUpWLE1BQU07UUFGMUIsT0FBTztRQUNQLElBQUksQ0FBQyxTQUFTLENBQUM7T0FDSyxNQUFNLENBeUIxQjtJQUFELGFBQUM7Q0F6QkQsQUF5QkMsQ0F6Qm1DLEVBQUUsQ0FBQyxTQUFTLEdBeUIvQztrQkF6Qm9CLE1BQU0iLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCB7Y2NjbGFzcywgcHJvcGVydHksIG1lbnUgLCBkaXNhbGxvd011bHRpcGxlfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5AbWVudSgn5bel5YW357uE5Lu2L+i3n+majycpXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBGb2xsb3cgZXh0ZW5kcyBjYy5Db21wb25lbnR7XG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCLot5/pmo/ogIVcIn0pXG4gICAgcHVibGljIHRhcmdldCA6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eSh7ZGlzcGxheU5hbWU6XCLmmK/lkKbogIHniYhcIn0pXG4gICAgcHJpdmF0ZSBvbGQ6Ym9vbGVhbiA9IHRydWU7XG5cbiAgICBwcml2YXRlIG9mZnNldCA6IGNjLlZlYzIgPSBudWxsO1xuICAgIHB1YmxpYyBzZXQgVGFyZ2V0KHZhbHVlKXtcbiAgICAgICAgdGhpcy50YXJnZXQgPSB2YWx1ZTtcbiAgICAgICAgdGhpcy5vZmZzZXQgPSB0aGlzLnRhcmdldC5nZXRQb3NpdGlvbigpLnN1Yih0aGlzLm5vZGUuZ2V0UG9zaXRpb24oKSk7XG4gICAgfVxuXG4gICAgb25Mb2FkKCl7XG4gICAgICAgIGlmKCF0aGlzLnRhcmdldCl7cmV0dXJuO31cbiAgICAgICAgdGhpcy5vZmZzZXQgPSB0aGlzLnRhcmdldC5nZXRQb3NpdGlvbigpLnN1Yih0aGlzLm5vZGUuZ2V0UG9zaXRpb24oKSk7XG4gICAgfVxuXG4gICAgdXBkYXRlKCl7XG4gICAgICAgIGlmKCF0aGlzLnRhcmdldCl7cmV0dXJuO31cbiAgICAgICAgaWYodGhpcy5vbGQpe1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKHRoaXMudGFyZ2V0LmdldFBvc2l0aW9uKCkuYWRkKHRoaXMub2Zmc2V0KSk7Ly9Ub0ZpeGVkXG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKHRoaXMudGFyZ2V0LmdldFBvc2l0aW9uKCkuc3ViKHRoaXMub2Zmc2V0KSk7XG4gICAgICAgIH1cbiAgICB9XG59Il19