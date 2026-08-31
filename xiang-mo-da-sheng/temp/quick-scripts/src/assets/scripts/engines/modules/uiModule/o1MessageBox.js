"use strict";
cc._RF.push(module, '8bfc2eplPxAMrkDAj/dZbA1', 'o1MessageBox');
// scripts/engines/modules/uiModule/o1MessageBox.ts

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
var o1MessageBox = /** @class */ (function (_super) {
    __extends(o1MessageBox, _super);
    function o1MessageBox() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbMessage = null;
        _this.activeNode = null;
        return _this;
    }
    o1MessageBox.prototype.onLoad = function () {
    };
    o1MessageBox.prototype.start = function () {
    };
    //显示消息
    o1MessageBox.prototype.showMessageBox = function (message, showTime) {
        var _this = this;
        var height = 75;
        //
        this.lbMessage.string = message;
        //动画
        this.activeNode.y -= height;
        this.activeNode.scale = 0;
        cc.tween(this.activeNode)
            .parallel(cc.tween().by(0.2, { y: height }), cc.tween().to(0.2, { scale: 1 }))
            .delay(showTime)
            .to(0.2, { scale: 0.1 })
            .call(function () {
            _this.node.destroy();
        })
            .start();
    };
    o1MessageBox.prototype.update = function (dt) {
    };
    __decorate([
        property(cc.Label)
    ], o1MessageBox.prototype, "lbMessage", void 0);
    __decorate([
        property(cc.Node)
    ], o1MessageBox.prototype, "activeNode", void 0);
    o1MessageBox = __decorate([
        ccclass
    ], o1MessageBox);
    return o1MessageBox;
}(cc.Component));
exports.default = o1MessageBox;

cc._RF.pop();