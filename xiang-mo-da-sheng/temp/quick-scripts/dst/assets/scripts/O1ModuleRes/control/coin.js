
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/coin.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXGNvaW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdURBQXVEO0FBQ3ZELGtGQUE2RTtBQUM3RSxnRUFBMkQ7QUFDM0QsK0RBQTBEO0FBRXBELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQWtDLHdCQUFZO0lBQTlDO1FBQUEscUVBb0JDO1FBakJHLFlBQU0sR0FBYSxJQUFJLENBQUM7O0lBaUI1QixDQUFDO0lBZkcscUJBQU0sR0FBTjtJQUVBLENBQUM7SUFFRCxvQkFBSyxHQUFMO0lBRUEsQ0FBQztJQUVELDRCQUFhLEdBQWI7UUFDSSxvQkFBTyxFQUFFLENBQUMsZUFBZSxDQUFDLGVBQWUsQ0FBQywyQkFBVyxDQUFDLElBQUksRUFBRSxvQkFBVSxDQUFDLGNBQWMsQ0FBQyxDQUFDO0lBQzNGLENBQUM7SUFFRCxxQkFBTSxHQUFOLFVBQU8sRUFBRTtRQUNMLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLHNCQUFZLENBQUMsZUFBZSxDQUFDLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ2hHLENBQUM7SUFoQkQ7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzt3Q0FDSztJQUhQLElBQUk7UUFEeEIsT0FBTztPQUNhLElBQUksQ0FvQnhCO0lBQUQsV0FBQztDQXBCRCxBQW9CQyxDQXBCaUMsRUFBRSxDQUFDLFNBQVMsR0FvQjdDO2tCQXBCb0IsSUFBSSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7bW9kdWxlc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHtSRVdBUkRfVFlQRX0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZVwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vLi4vZW5naW5lcy9saWJzL2RhdGFfY29udHJvbFwiO1xuaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgY29pbiBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJDb2luOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBvbkxvYWQoKSB7XG5cbiAgICB9XG5cbiAgICBzdGFydCgpIHtcblxuICAgIH1cblxuICAgIE9uQnRuQWRkQ29pbnMoKSB7XG4gICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLkNPSU4sIGdhbWVDb25maWcuQUREX09OQ0VfQ09JTlMpO1xuICAgIH1cblxuICAgIHVwZGF0ZShkdCkge1xuICAgICAgICB0aGlzLmxiQ29pbi5zdHJpbmcgPSBkYXRhX2NvbnRyb2wuZ2V0TnVtYmVyRm9ybWF0KE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldENvaW5zKCksIDApO1xuICAgIH1cbn1cbiJdfQ==