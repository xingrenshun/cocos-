"use strict";
cc._RF.push(module, '2e563rjJrxD+pH0qRx54K40', 'levelLianXian1Item');
// scripts/modes/normalMode/levelLianXian/level1/levelLianXian1Item.ts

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
var LevelLianXian_1Item_1 = require("../base/LevelLianXian_1Item");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelLianXian1Item = /** @class */ (function (_super) {
    __extends(levelLianXian1Item, _super);
    function levelLianXian1Item() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.winStr = [];
        return _this;
    }
    levelLianXian1Item.prototype.bingoAni = function (tag, index) {
        this.level1Script.binGoAni(tag, this.winStr[index]);
    };
    __decorate([
        property({ type: cc.String, displayName: "结果文本" })
    ], levelLianXian1Item.prototype, "winStr", void 0);
    levelLianXian1Item = __decorate([
        ccclass
    ], levelLianXian1Item);
    return levelLianXian1Item;
}(LevelLianXian_1Item_1.default));
exports.default = levelLianXian1Item;

cc._RF.pop();