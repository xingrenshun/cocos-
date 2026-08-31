
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/nodeLight.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9a01fD9f4ZFzKV6p18bbiVI', 'nodeLight');
// scripts/engines/components/nodeLight.ts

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
var data_control_1 = require("../libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var nodeLight = /** @class */ (function (_super) {
    __extends(nodeLight, _super);
    function nodeLight() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.minTime = 0.5;
        _this.maxTime = 1;
        return _this;
    }
    nodeLight.prototype.start = function () {
        this.ani();
    };
    nodeLight.prototype.ani = function () {
        this.node.scale = 0;
        this.node.opacity = 255;
        this.node.angle = 0;
        var delayTime = data_control_1.default.getRandNumberOfArrayTwo([this.minTime, this.maxTime]);
        cc.tween(this.node).delay(delayTime).by(1, { scale: 1, angle: 360 }).to(0.3, { opacity: 0, angle: 270 }).call(this.ani.bind(this)).start();
    };
    __decorate([
        property()
    ], nodeLight.prototype, "minTime", void 0);
    __decorate([
        property()
    ], nodeLight.prototype, "maxTime", void 0);
    nodeLight = __decorate([
        ccclass
    ], nodeLight);
    return nodeLight;
}(cc.Component));
exports.default = nodeLight;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcbm9kZUxpZ2h0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHFEQUFnRDtBQUUxQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF1Qyw2QkFBWTtJQUFuRDtRQUFBLHFFQW9CQztRQWpCRyxhQUFPLEdBQVUsR0FBRyxDQUFDO1FBR3JCLGFBQU8sR0FBVSxDQUFDLENBQUM7O0lBY3ZCLENBQUM7SUFaRyx5QkFBSyxHQUFMO1FBQ0ksSUFBSSxDQUFDLEdBQUcsRUFBRSxDQUFDO0lBQ2YsQ0FBQztJQUVELHVCQUFHLEdBQUg7UUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUM7UUFDcEIsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDO1FBQ3hCLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQztRQUNwQixJQUFJLFNBQVMsR0FBVSxzQkFBWSxDQUFDLHVCQUF1QixDQUFDLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQztRQUN6RixFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxLQUFLLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBQyxFQUFDLEtBQUssRUFBQyxDQUFDLEVBQUMsS0FBSyxFQUFDLEdBQUcsRUFBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBQyxFQUFDLE9BQU8sRUFBQyxDQUFDLEVBQUMsS0FBSyxFQUFDLEdBQUcsRUFBQyxDQUFDLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7SUFDbkksQ0FBQztJQWZEO1FBREMsUUFBUSxFQUFFOzhDQUNVO0lBR3JCO1FBREMsUUFBUSxFQUFFOzhDQUNRO0lBTkYsU0FBUztRQUQ3QixPQUFPO09BQ2EsU0FBUyxDQW9CN0I7SUFBRCxnQkFBQztDQXBCRCxBQW9CQyxDQXBCc0MsRUFBRSxDQUFDLFNBQVMsR0FvQmxEO2tCQXBCb0IsU0FBUyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uL2xpYnMvZGF0YV9jb250cm9sXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3Mgbm9kZUxpZ2h0IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgbWluVGltZTpudW1iZXIgPSAwLjU7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIG1heFRpbWU6bnVtYmVyID0gMTtcblxuICAgIHN0YXJ0KCk6IHZvaWQge1xuICAgICAgICB0aGlzLmFuaSgpO1xuICAgIH1cblxuICAgIGFuaSgpe1xuICAgICAgICB0aGlzLm5vZGUuc2NhbGUgPSAwO1xuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgdGhpcy5ub2RlLmFuZ2xlID0gMDtcbiAgICAgICAgbGV0IGRlbGF5VGltZTpudW1iZXIgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oW3RoaXMubWluVGltZSx0aGlzLm1heFRpbWVdKTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS5kZWxheShkZWxheVRpbWUpLmJ5KDEse3NjYWxlOjEsYW5nbGU6MzYwfSkudG8oMC4zLHtvcGFjaXR5OjAsYW5nbGU6MjcwfSkuY2FsbCh0aGlzLmFuaS5iaW5kKHRoaXMpKS5zdGFydCgpO1xuICAgIH1cblxufVxuIl19