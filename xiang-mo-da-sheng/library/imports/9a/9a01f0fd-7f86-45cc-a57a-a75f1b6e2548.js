"use strict";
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