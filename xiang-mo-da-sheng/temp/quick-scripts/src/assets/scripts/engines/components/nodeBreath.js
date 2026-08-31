"use strict";
cc._RF.push(module, '3a1ecSnQjFMi6xHg3VOtkhi', 'nodeBreath');
// scripts/engines/components/nodeBreath.ts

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
var nodeBreath = /** @class */ (function (_super) {
    __extends(nodeBreath, _super);
    function nodeBreath() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.scaleY = 1.02;
        _this.time = 1;
        _this.startScale = 0;
        _this.endScale = 0;
        return _this;
    }
    nodeBreath.prototype.onLoad = function () {
        this.startScale = this.node.scaleY;
        this.endScale = this.node.scaleY * this.scaleY;
        this.breathAni();
    };
    nodeBreath.prototype.breathAni = function () {
        var onceTime = this.time / 2;
        var tween = cc.tween(this.node).to(onceTime, { scaleY: this.startScale }).to(onceTime, { scaleY: this.endScale });
        cc.tween(this.node).repeatForever(tween).start();
    };
    __decorate([
        property()
    ], nodeBreath.prototype, "scaleY", void 0);
    __decorate([
        property()
    ], nodeBreath.prototype, "time", void 0);
    nodeBreath = __decorate([
        ccclass
    ], nodeBreath);
    return nodeBreath;
}(cc.Component));
exports.default = nodeBreath;

cc._RF.pop();