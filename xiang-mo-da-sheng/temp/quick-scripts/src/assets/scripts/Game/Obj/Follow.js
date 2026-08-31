"use strict";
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