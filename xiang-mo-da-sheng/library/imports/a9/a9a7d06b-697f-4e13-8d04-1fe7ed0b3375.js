"use strict";
cc._RF.push(module, 'a9a7dBraX9OE40EH+ftCzN1', 'modal');
// scripts/modal.ts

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
var douyin_1 = require("./douyin");
var gameEngine_1 = require("./engines/gameEngine");
var NewClass = /** @class */ (function (_super) {
    __extends(NewClass, _super);
    function NewClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.Modal = null;
        return _this;
        // update (dt) {}
    }
    NewClass.prototype.start = function () {
    };
    // 关闭弹窗
    NewClass.prototype.closeModal = function () {
        this.Modal.active = false;
    };
    // 打开弹窗
    NewClass.prototype.openModal = function () {
        this.Modal.active = true;
    };
    // 打开排行榜
    NewClass.prototype.openBankModal = function () {
        // 发生排行榜打开消息
        // douyin.postMessage()
        // this.openModal()
        // 获取通关数量
        douyin_1.default.setBankData(gameEngine_1.default.getManagers().peopleArcheryManager.getData().curInfinityLevel);
        douyin_1.default.openBank({ rankTitle: "通关总榜", suffix: "关" });
    };
    // 打开侧边栏
    NewClass.prototype.openScene = function () {
        douyin_1.default.openScene();
    };
    NewClass.prototype.share = function () {
        douyin_1.default.shareAppMessage();
    };
    __decorate([
        property(cc.Node)
    ], NewClass.prototype, "Modal", void 0);
    NewClass = __decorate([
        ccclass
    ], NewClass);
    return NewClass;
}(cc.Component));
exports.default = NewClass;

cc._RF.pop();