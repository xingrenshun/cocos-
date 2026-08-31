
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/GuassianBlur.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '913d1Tx6kBNc55dbviJqI3d', 'GuassianBlur');
// scripts/Game/Base/GuassianBlur.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu;
var GuassianBlur = /** @class */ (function (_super) {
    __extends(GuassianBlur, _super);
    function GuassianBlur() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._bluraMount = 0.012;
        return _this;
    }
    Object.defineProperty(GuassianBlur.prototype, "bluraMount", {
        get: function () {
            return this._bluraMount;
        },
        set: function (n) {
            this._bluraMount = n;
            this.previwe();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GuassianBlur.prototype, "sprite", {
        get: function () {
            if (!this._sprite)
                this._sprite = this.node.getComponent(cc.Sprite);
            return this._sprite;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GuassianBlur.prototype, "blur", {
        set: function (n) {
            if (n) {
                this.previwe();
            }
            else {
                this.sprite.setMaterial(0, cc.Material.getBuiltinMaterial('2d-sprite'));
            }
        },
        enumerable: false,
        configurable: true
    });
    GuassianBlur.prototype.previwe = function () {
        var _this = this;
        if (this.bluraMount > 0) {
            cc.resources.load("effect/Mat/gaussianBlur", cc.Material, function (err, res) {
                if (err) {
                    cc.error(err);
                    return;
                }
                _this.sprite.setMaterial(0, res);
                _this.sprite.getMaterial(0).setProperty('bluramount', _this.bluraMount);
            });
        }
        else {
            this.sprite.setMaterial(0, cc.Material.getBuiltinMaterial('2d-sprite'));
        }
    };
    __decorate([
        property
    ], GuassianBlur.prototype, "_bluraMount", void 0);
    __decorate([
        property(cc.Float)
    ], GuassianBlur.prototype, "bluraMount", null);
    GuassianBlur = __decorate([
        ccclass,
        menu("自定义组件/GuassianBlur")
    ], GuassianBlur);
    return GuassianBlur;
}(cc.Component));
exports.default = GuassianBlur;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcR3Vhc3NpYW5CbHVyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFNLElBQUEsS0FBMkIsRUFBRSxDQUFDLFVBQVUsRUFBdkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFBLEVBQUMsSUFBSSxVQUFpQixDQUFDO0FBSS9DO0lBQTBDLGdDQUFZO0lBQXREO1FBQUEscUVBeUNDO1FBdkNHLGlCQUFXLEdBQVUsS0FBSyxDQUFDOztJQXVDL0IsQ0FBQztJQXJDRyxzQkFBSSxvQ0FBVTthQUlkO1lBQ0ksT0FBTyxJQUFJLENBQUMsV0FBVyxDQUFDO1FBQzVCLENBQUM7YUFORCxVQUFlLENBQUM7WUFDWixJQUFJLENBQUMsV0FBVyxHQUFHLENBQUMsQ0FBQztZQUNyQixJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDbkIsQ0FBQzs7O09BQUE7SUFLRCxzQkFBSSxnQ0FBTTthQUFWO1lBQ0ksSUFBRyxDQUFDLElBQUksQ0FBQyxPQUFPO2dCQUNaLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1lBQ3JELE9BQU8sSUFBSSxDQUFDLE9BQU8sQ0FBQztRQUN4QixDQUFDOzs7T0FBQTtJQUVELHNCQUFJLDhCQUFJO2FBQVIsVUFBUyxDQUFDO1lBQ04sSUFBRyxDQUFDLEVBQUM7Z0JBQ0QsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO2FBQ2xCO2lCQUFJO2dCQUNELElBQUksQ0FBQyxNQUFNLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBQyxFQUFFLENBQUMsUUFBUSxDQUFDLGtCQUFrQixDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUM7YUFDMUU7UUFDTCxDQUFDOzs7T0FBQTtJQUVELDhCQUFPLEdBQVA7UUFBQSxpQkFjQztRQWJHLElBQUcsSUFBSSxDQUFDLFVBQVUsR0FBQyxDQUFDLEVBQUM7WUFDakIsRUFBRSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMseUJBQXlCLEVBQUUsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFDLEdBQUcsRUFBRSxHQUFHO2dCQUMvRCxJQUFJLEdBQUcsRUFBRTtvQkFDTCxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFBO29CQUNiLE9BQU07aUJBQ1Q7Z0JBQ0QsS0FBSSxDQUFDLE1BQU0sQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFlLEdBQUcsQ0FBQyxDQUFDO2dCQUM3QyxLQUFJLENBQUMsTUFBTSxDQUFDLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLENBQUMsWUFBWSxFQUFDLEtBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQztZQUN6RSxDQUFDLENBQUMsQ0FBQztTQUNOO2FBQUk7WUFDRCxJQUFJLENBQUMsTUFBTSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0IsQ0FBQyxXQUFXLENBQUMsQ0FBQyxDQUFDO1NBQzFFO0lBRUwsQ0FBQztJQXRDRDtRQURDLFFBQVE7cURBQ2tCO0lBRTNCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7a0RBSWxCO0lBUGdCLFlBQVk7UUFGaEMsT0FBTztRQUNQLElBQUksQ0FBQyxvQkFBb0IsQ0FBQztPQUNOLFlBQVksQ0F5Q2hDO0lBQUQsbUJBQUM7Q0F6Q0QsQUF5Q0MsQ0F6Q3lDLEVBQUUsQ0FBQyxTQUFTLEdBeUNyRDtrQkF6Q29CLFlBQVkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCB7Y2NjbGFzcywgcHJvcGVydHksbWVudX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuQG1lbnUoXCLoh6rlrprkuYnnu4Tku7YvR3Vhc3NpYW5CbHVyXCIpXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHdWFzc2lhbkJsdXIgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eVxuICAgIF9ibHVyYU1vdW50Om51bWJlciA9IDAuMDEyO1xuICAgIEBwcm9wZXJ0eShjYy5GbG9hdClcbiAgICBzZXQgYmx1cmFNb3VudChuKXtcbiAgICAgICAgdGhpcy5fYmx1cmFNb3VudCA9IG47XG4gICAgICAgIHRoaXMucHJldml3ZSgpO1xuICAgIH1cbiAgICBnZXQgYmx1cmFNb3VudCgpe1xuICAgICAgICByZXR1cm4gdGhpcy5fYmx1cmFNb3VudDtcbiAgICB9XG4gICAgcHJpdmF0ZSBfc3ByaXRlOmNjLlNwcml0ZVxuICAgIGdldCBzcHJpdGUoKXtcbiAgICAgICAgaWYoIXRoaXMuX3Nwcml0ZSlcbiAgICAgICAgICAgIHRoaXMuX3Nwcml0ZSA9IHRoaXMubm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3Nwcml0ZTtcbiAgICB9XG5cbiAgICBzZXQgYmx1cihuKXtcbiAgICAgICAgaWYobil7XG4gICAgICAgICAgICB0aGlzLnByZXZpd2UoKTtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICB0aGlzLnNwcml0ZS5zZXRNYXRlcmlhbCgwLGNjLk1hdGVyaWFsLmdldEJ1aWx0aW5NYXRlcmlhbCgnMmQtc3ByaXRlJykpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJldml3ZSgpe1xuICAgICAgICBpZih0aGlzLmJsdXJhTW91bnQ+MCl7XG4gICAgICAgICAgICBjYy5yZXNvdXJjZXMubG9hZChcImVmZmVjdC9NYXQvZ2F1c3NpYW5CbHVyXCIsIGNjLk1hdGVyaWFsLCAoZXJyLCByZXMpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgIGNjLmVycm9yKGVycilcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlLnNldE1hdGVyaWFsKDAsIDxjYy5NYXRlcmlhbD5yZXMpO1xuICAgICAgICAgICAgICAgIHRoaXMuc3ByaXRlLmdldE1hdGVyaWFsKDApLnNldFByb3BlcnR5KCdibHVyYW1vdW50Jyx0aGlzLmJsdXJhTW91bnQpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgdGhpcy5zcHJpdGUuc2V0TWF0ZXJpYWwoMCxjYy5NYXRlcmlhbC5nZXRCdWlsdGluTWF0ZXJpYWwoJzJkLXNwcml0ZScpKTtcbiAgICAgICAgfVxuICAgICAgICBcbiAgICB9XG59XG4iXX0=