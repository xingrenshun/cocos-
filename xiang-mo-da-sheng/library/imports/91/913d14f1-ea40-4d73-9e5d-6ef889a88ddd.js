"use strict";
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