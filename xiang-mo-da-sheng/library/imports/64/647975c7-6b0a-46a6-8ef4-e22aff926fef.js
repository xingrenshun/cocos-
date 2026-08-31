"use strict";
cc._RF.push(module, '64797XHawpGpo704ir/km/v', 'coin');
// scripts/O1ModuleRes/control/coin.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var data_control_1 = require("../../engines/libs/data_control");
var gameConfig_1 = require("../../engines/configs/gameConfig");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var coin = /** @class */ (function (_super) {
    __extends(coin, _super);
    function coin() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbCoin = null;
        return _this;
    }
    coin.prototype.onLoad = function () {
    };
    coin.prototype.start = function () {
    };
    coin.prototype.OnBtnAddCoins = function () {
        gameEngine_1.modules().uiControlModule.showUserPropGet(userInterface_1.REWARD_TYPE.COIN, gameConfig_1.default.ADD_ONCE_COINS);
    };
    coin.prototype.update = function (dt) {
        this.lbCoin.string = data_control_1.default.getNumberFormat(gameEngine_1.default.getServices().userSrv.getCoins(), 0);
    };
    __decorate([
        property(cc.Label)
    ], coin.prototype, "lbCoin", void 0);
    coin = __decorate([
        ccclass
    ], coin);
    return coin;
}(cc.Component));
exports.default = coin;

cc._RF.pop();