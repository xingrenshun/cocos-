
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/Ipha_SimpleAni_icon.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7718eZi1ndFT62S91GZqVkQ', 'Ipha_SimpleAni_icon');
// scripts/O1ModuleRes/control/Ipha_SimpleAni_icon.ts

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
var ANI_TYPE;
(function (ANI_TYPE) {
    ANI_TYPE[ANI_TYPE["NULL"] = 0] = "NULL";
    /** 轻微左右震动 */
    ANI_TYPE[ANI_TYPE["SLIGHT_WAGGLE"] = 1] = "SLIGHT_WAGGLE";
    /** 呼吸缩放 */
    ANI_TYPE[ANI_TYPE["SCALE"] = 2] = "SCALE";
})(ANI_TYPE || (ANI_TYPE = {}));
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu;
var Ipha_SlimpleAniIcon = /** @class */ (function (_super) {
    __extends(Ipha_SlimpleAniIcon, _super);
    function Ipha_SlimpleAniIcon() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.aniType = ANI_TYPE.NULL;
        _this.isAutoStart = true;
        _this.isLoop = true;
        _this._scaleDelay = 1;
        _this._scaleSpeed = 0.3;
        _this._xScaleMax = 0.1;
        _this._xScaleMin = 0.1;
        _this._yScaleMax = 0.1;
        _this._yScaleMin = 0.1;
        _this.repeatCnt = 0;
        _this.tag = 1001;
        return _this;
    }
    Ipha_SlimpleAniIcon.prototype.start = function () {
        if (this.isAutoStart) {
            this.playAni();
        }
    };
    Ipha_SlimpleAniIcon.prototype.playAni = function () {
        this.aniType != ANI_TYPE.NULL && this.aniList()[this.aniType]();
    };
    Ipha_SlimpleAniIcon.prototype.aniList = function () {
        var aL = [
            null,
            this.slightWaggle.bind(this),
            this.scale.bind(this),
        ];
        return aL;
    };
    Ipha_SlimpleAniIcon.prototype.slightWaggle = function () {
        if (this.isLoop) {
            cc.tween(this.node).tag(this.tag).sequence(cc.tween().to(0.1, { angle: 5 }).to(0.1, { angle: -5 }), cc.tween().to(0.1, { angle: 5 }).to(0.1, { angle: -5 })).repeatForever().start();
        }
        else {
            this.repeatCnt = this.repeatCnt ? this.repeatCnt : 1;
            cc.tween(this.node).tag(this.tag).sequence(cc.tween().to(0.1, { angle: 5 }).to(0.1, { angle: -5 }), cc.tween().to(0.1, { angle: 5 }).to(0.1, { angle: -5 })).repeat(this.repeatCnt).start();
        }
    };
    Ipha_SlimpleAniIcon.prototype.scale = function () {
        var nodeScaleX = this.node.scaleX;
        var nodeScaleY = this.node.scaleY;
        if (this.isLoop) {
            cc.tween(this.node).sequence(cc.tween().to(this._scaleSpeed, { scaleX: nodeScaleX + this._xScaleMax, scaleY: nodeScaleY + this._yScaleMax }), cc.tween().to(this._scaleSpeed, { scaleX: nodeScaleX - this._xScaleMin, scaleY: nodeScaleY - this._yScaleMin }).delay(this._scaleDelay)).repeatForever().start();
        }
        else {
            cc.tween(this.node).sequence(cc.tween().to(this._scaleSpeed, { scaleX: nodeScaleX + this._xScaleMax, scaleY: nodeScaleY + this._yScaleMax }), cc.tween().to(this._scaleSpeed, { scaleX: nodeScaleX - this._xScaleMin, scaleY: nodeScaleY - this._yScaleMin })).repeat(this.repeatCnt).start();
        }
    };
    Ipha_SlimpleAniIcon.prototype.stopAni = function () {
        this.node.stopActionByTag(this.tag);
    };
    __decorate([
        property({
            type: cc.Enum(ANI_TYPE),
            displayName: "动画类型",
            tooltip: "\u7A7A\n        \u8F7B\u5FAE\u5DE6\u53F3\u6643\u52A8\n        \u547C\u5438\u7F29\u653E",
        })
    ], Ipha_SlimpleAniIcon.prototype, "aniType", void 0);
    __decorate([
        property({ displayName: "自动开始" })
    ], Ipha_SlimpleAniIcon.prototype, "isAutoStart", void 0);
    __decorate([
        property({
            displayName: "是否循环播放",
            visible: function () {
                return this.aniType == ANI_TYPE.SLIGHT_WAGGLE
                    || this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "isLoop", void 0);
    __decorate([
        property({
            displayName: "呼吸缩放 延迟",
            visible: function () {
                return this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "_scaleDelay", void 0);
    __decorate([
        property({
            displayName: "呼吸缩放 速度",
            visible: function () {
                return this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "_scaleSpeed", void 0);
    __decorate([
        property({
            displayName: "横轴缩放MAX",
            visible: function () {
                return this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "_xScaleMax", void 0);
    __decorate([
        property({
            displayName: "横轴缩放MIN",
            visible: function () {
                return this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "_xScaleMin", void 0);
    __decorate([
        property({
            displayName: "竖轴缩放MAX",
            visible: function () {
                return this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "_yScaleMax", void 0);
    __decorate([
        property({
            displayName: "竖轴缩放MIN",
            visible: function () {
                return this.aniType == ANI_TYPE.SCALE;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "_yScaleMin", void 0);
    __decorate([
        property({
            displayName: "循环次数",
            visible: function () {
                return !this.isLoop;
            }
        })
    ], Ipha_SlimpleAniIcon.prototype, "repeatCnt", void 0);
    Ipha_SlimpleAniIcon = __decorate([
        ccclass,
        menu("ipha/slimpleAni_icon")
    ], Ipha_SlimpleAniIcon);
    return Ipha_SlimpleAniIcon;
}(cc.Component));
exports.default = Ipha_SlimpleAniIcon;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXElwaGFfU2ltcGxlQW5pX2ljb24udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0EsSUFBSyxRQU1KO0FBTkQsV0FBSyxRQUFRO0lBQ1QsdUNBQUksQ0FBQTtJQUNKLGFBQWE7SUFDYix5REFBYSxDQUFBO0lBQ2IsV0FBVztJQUNYLHlDQUFLLENBQUE7QUFDVCxDQUFDLEVBTkksUUFBUSxLQUFSLFFBQVEsUUFNWjtBQUVLLElBQUEsS0FBOEIsRUFBRSxDQUFDLFVBQVUsRUFBekMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFBLEVBQUUsSUFBSSxVQUFrQixDQUFDO0FBSWxEO0lBQWlELHVDQUFZO0lBQTdEO1FBQUEscUVBdUlDO1FBOUhXLGFBQU8sR0FBYSxRQUFRLENBQUMsSUFBSSxDQUFDO1FBR2xDLGlCQUFXLEdBQVksSUFBSSxDQUFDO1FBUzVCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFRdkIsaUJBQVcsR0FBVyxDQUFDLENBQUM7UUFReEIsaUJBQVcsR0FBVyxHQUFHLENBQUM7UUFRMUIsZ0JBQVUsR0FBVyxHQUFHLENBQUM7UUFRekIsZ0JBQVUsR0FBVyxHQUFHLENBQUM7UUFRekIsZ0JBQVUsR0FBVyxHQUFHLENBQUM7UUFRekIsZ0JBQVUsR0FBVyxHQUFHLENBQUM7UUFRekIsZUFBUyxHQUFXLENBQUMsQ0FBQztRQUV0QixTQUFHLEdBQVcsSUFBSSxDQUFDOztJQXdEL0IsQ0FBQztJQXRERyxtQ0FBSyxHQUFMO1FBQ0ksSUFBSSxJQUFJLENBQUMsV0FBVyxFQUFFO1lBQ2xCLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztTQUNsQjtJQUNMLENBQUM7SUFFRCxxQ0FBTyxHQUFQO1FBQ0ksSUFBSSxDQUFDLE9BQU8sSUFBSSxRQUFRLENBQUMsSUFBSSxJQUFJLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztJQUNwRSxDQUFDO0lBRUQscUNBQU8sR0FBUDtRQUNJLElBQUksRUFBRSxHQUFlO1lBQ2pCLElBQUk7WUFDSixJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7WUFDNUIsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDO1NBQ3hCLENBQUM7UUFDRixPQUFPLEVBQUUsQ0FBQztJQUNkLENBQUM7SUFFUywwQ0FBWSxHQUF0QjtRQUNJLElBQUksSUFBSSxDQUFDLE1BQU0sRUFBRTtZQUNiLEVBQUUsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsUUFBUSxDQUN0QyxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUN2RCxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUMxRCxDQUFDLGFBQWEsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO1NBQzdCO2FBQU07WUFDSCxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNyRCxFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLFFBQVEsQ0FDdEMsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxLQUFLLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsS0FBSyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFDdkQsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxLQUFLLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsS0FBSyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FDMUQsQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO1NBQ3BDO0lBQ0wsQ0FBQztJQUVTLG1DQUFLLEdBQWY7UUFDSSxJQUFJLFVBQVUsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQztRQUNsQyxJQUFJLFVBQVUsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQztRQUNsQyxJQUFJLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDYixFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxRQUFRLENBQ3hCLEVBQUUsQ0FBQyxLQUFLLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxFQUFFLE1BQU0sRUFBRSxVQUFVLEdBQUcsSUFBSSxDQUFDLFVBQVUsRUFBRSxNQUFNLEVBQUUsVUFBVSxHQUFHLElBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQyxFQUMvRyxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxXQUFXLEVBQUUsRUFBRSxNQUFNLEVBQUUsVUFBVSxHQUFHLElBQUksQ0FBQyxVQUFVLEVBQUUsTUFBTSxFQUFFLFVBQVUsR0FBRyxJQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUMxSSxDQUFDLGFBQWEsRUFBRSxDQUFDLEtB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NEI7SUE3RWIsbUJBQW1CO1FBRnZDLE9BQU87UUFDUCxJQUFJLENBQUMsc0JBQXNCLENBQUM7T0FDUixtQkFBbUIsQ0F1SXZDO0lBQUQsMEJBQUM7Q0F2SUQsQUF1SUMsQ0F2SWdELEVBQUUsQ0FBQyxTQUFTLEdBdUk1RDtrQkF2SW9CLG1CQUFtQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIlxuZW51bSBBTklfVFlQRSB7XG4gICAgTlVMTCxcbiAgICAvKiog6L275b6u5bem5Y+z6ZyH5YqoICovXG4gICAgU0xJR0hUX1dBR0dMRSxcbiAgICAvKiog5ZG85ZC457yp5pS+ICovXG4gICAgU0NBTEUsXG59XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHksIG1lbnUgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5AbWVudShcImlwaGEvc2xpbXBsZUFuaV9pY29uXCIpXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJcGhhX1NsaW1wbGVBbmlJY29uIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIHR5cGU6IGNjLkVudW0oQU5JX1RZUEUpLFxuICAgICAgICBkaXNwbGF5TmFtZTogXCLliqjnlLvnsbvlnotcIixcbiAgICAgICAgdG9vbHRpcDogYOepulxuICAgICAgICDovbvlvq7lt6blj7PmmYPliqhcbiAgICAgICAg5ZG85ZC457yp5pS+YCxcbiAgICB9KVxuICAgIHByaXZhdGUgYW5pVHlwZTogQU5JX1RZUEUgPSBBTklfVFlQRS5OVUxMO1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi6Ieq5Yqo5byA5aeLXCIgfSlcbiAgICBwcml2YXRlIGlzQXV0b1N0YXJ0OiBib29sZWFuID0gdHJ1ZTtcblxuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIGRpc3BsYXlOYW1lOiBcIuaYr+WQpuW+queOr+aSreaUvlwiLFxuICAgICAgICB2aXNpYmxlKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuYW5pVHlwZSA9PSBBTklfVFlQRS5TTElHSFRfV0FHR0xFXG4gICAgICAgICAgICAgICAgfHwgdGhpcy5hbmlUeXBlID09IEFOSV9UWVBFLlNDQUxFO1xuICAgICAgICB9XG4gICAgfSlcbiAgICBwcml2YXRlIGlzTG9vcDogYm9vbGVhbiA9IHRydWU7XG5cbiAgICBAcHJvcGVydHkoe1xuICAgICAgICBkaXNwbGF5TmFtZTogXCLlkbzlkLjnvKnmlL4g5bu26L+fXCIsXG4gICAgICAgIHZpc2libGUoKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5hbmlUeXBlID09IEFOSV9UWVBFLlNDQUxFO1xuICAgICAgICB9XG4gICAgfSlcbiAgICBwcml2YXRlIF9zY2FsZURlbGF5OiBudW1iZXIgPSAxO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgZGlzcGxheU5hbWU6IFwi5ZG85ZC457yp5pS+IOmAn+W6plwiLFxuICAgICAgICB2aXNpYmxlKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuYW5pVHlwZSA9PSBBTklfVFlQRS5TQ0FMRTtcbiAgICAgICAgfVxuICAgIH0pXG4gICAgcHJpdmF0ZSBfc2NhbGVTcGVlZDogbnVtYmVyID0gMC4zO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgZGlzcGxheU5hbWU6IFwi5qiq6L2057yp5pS+TUFYXCIsXG4gICAgICAgIHZpc2libGUoKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5hbmlUeXBlID09IEFOSV9UWVBFLlNDQUxFO1xuICAgICAgICB9XG4gICAgfSlcbiAgICBwcml2YXRlIF94U2NhbGVNYXg6IG51bWJlciA9IDAuMTtcblxuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIGRpc3BsYXlOYW1lOiBcIuaoqui9tOe8qeaUvk1JTlwiLFxuICAgICAgICB2aXNpYmxlKCkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuYW5pVHlwZSA9PSBBTklfVFlQRS5TQ0FMRTtcbiAgICAgICAgfVxuICAgIH0pXG4gICAgcHJpdmF0ZSBfeFNjYWxlTWluOiBudW1iZXIgPSAwLjE7XG5cbiAgICBAcHJvcGVydHkoe1xuICAgICAgICBkaXNwbGF5TmFtZTogXCLnq5bovbTnvKnmlL5NQVhcIixcbiAgICAgICAgdmlzaWJsZSgpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLmFuaVR5cGUgPT0gQU5JX1RZUEUuU0NBTEU7XG4gICAgICAgIH1cbiAgICB9KVxuICAgIHByaXZhdGUgX3lTY2FsZU1heDogbnVtYmVyID0gMC4xO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgZGlzcGxheU5hbWU6IFwi56uW6L2057yp5pS+TUlOXCIsXG4gICAgICAgIHZpc2libGUoKSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5hbmlUeXBlID09IEFOSV9UWVBFLlNDQUxFO1xuICAgICAgICB9XG4gICAgfSlcbiAgICBwcml2YXRlIF95U2NhbGVNaW46IG51bWJlciA9IDAuMTtcblxuICAgIEBwcm9wZXJ0eSh7XG4gICAgICAgIGRpc3BsYXlOYW1lOiBcIuW+queOr+asoeaVsFwiLFxuICAgICAgICB2aXNpYmxlKCkge1xuICAgICAgICAgICAgcmV0dXJuICF0aGlzLmlzTG9vcDtcbiAgICAgICAgfVxuICAgIH0pXG4gICAgcHJpdmF0ZSByZXBlYXRDbnQ6IG51bWJlciA9IDA7XG5cbiAgICBwcml2YXRlIHRhZzogbnVtYmVyID0gMTAwMTtcblxuICAgIHN0YXJ0KCkge1xuICAgICAgICBpZiAodGhpcy5pc0F1dG9TdGFydCkge1xuICAgICAgICAgICAgdGhpcy5wbGF5QW5pKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwbGF5QW5pKCkge1xuICAgICAgICB0aGlzLmFuaVR5cGUgIT0gQU5JX1RZUEUuTlVMTCAmJiB0aGlzLmFuaUxpc3QoKVt0aGlzLmFuaVR5cGVdKCk7XG4gICAgfVxuXG4gICAgYW5pTGlzdCgpIHtcbiAgICAgICAgbGV0IGFMOiBGdW5jdGlvbltdID0gW1xuICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgIHRoaXMuc2xpZ2h0V2FnZ2xlLmJpbmQodGhpcyksXG4gICAgICAgICAgICB0aGlzLnNjYWxlLmJpbmQodGhpcyksXG4gICAgICAgIF07XG4gICAgICAgIHJldHVybiBhTDtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgc2xpZ2h0V2FnZ2xlKCkge1xuICAgICAgICBpZiAodGhpcy5pc0xvb3ApIHtcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkudGFnKHRoaXMudGFnKS5zZXF1ZW5jZShcbiAgICAgICAgICAgICAgICBjYy50d2VlbigpLnRvKDAuMSwgeyBhbmdsZTogNSB9KS50bygwLjEsIHsgYW5nbGU6IC01IH0pLFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKCkudG8oMC4xLCB7IGFuZ2xlOiA1IH0pLnRvKDAuMSwgeyBhbmdsZTogLTUgfSksXG4gICAgICAgICAgICApLnJlcGVhdEZvcmV2ZXIoKS5zdGFydCgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5yZXBlYXRDbnQgPSB0aGlzLnJlcGVhdENudCA/IHRoaXMucmVwZWF0Q250IDogMTtcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkudGFnKHRoaXMudGFnKS5zZXF1ZW5jZShcbiAgICAgICAgICAgICAgICBjYy50d2VlbigpLnRvKDAuMSwgeyBhbmdsZTogNSB9KS50bygwLjEsIHsgYW5nbGU6IC01IH0pLFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKCkudG8oMC4xLCB7IGFuZ2xlOiA1IH0pLnRvKDAuMSwgeyBhbmdsZTogLTUgfSksXG4gICAgICAgICAgICApLnJlcGVhdCh0aGlzLnJlcGVhdENudCkuc3RhcnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByb3RlY3RlZCBzY2FsZSgpIHtcbiAgICAgICAgbGV0IG5vZGVTY2FsZVggPSB0aGlzLm5vZGUuc2NhbGVYO1xuICAgICAgICBsZXQgbm9kZVNjYWxlWSA9IHRoaXMubm9kZS5zY2FsZVk7XG4gICAgICAgIGlmICh0aGlzLmlzTG9vcCkge1xuICAgICAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS5zZXF1ZW5jZShcbiAgICAgICAgICAgICAgICBjYy50d2VlbigpLnRvKHRoaXMuX3NjYWxlU3BlZWQsIHsgc2NhbGVYOiBub2RlU2NhbGVYICsgdGhpcy5feFNjYWxlTWF4LCBzY2FsZVk6IG5vZGVTY2FsZVkgKyB0aGlzLl95U2NhbGVNYXggfSksXG4gICAgICAgICAgICAgICAgY2MudHdlZW4oKS50byh0aGlzLl9zY2FsZVNwZWVkLCB7IHNjYWxlWDogbm9kZVNjYWxlWCAtIHRoaXMuX3hTY2FsZU1pbiwgc2NhbGVZOiBub2RlU2NhbGVZIC0gdGhpcy5feVNjYWxlTWluIH0pLmRlbGF5KHRoaXMuX3NjYWxlRGVsYXkpLFxuICAgICAgICAgICAgKS5yZXBlYXRGb3JldmVyKCkuc3RhcnQoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkuc2VxdWVuY2UoXG4gICAgICAgICAgICAgICAgY2MudHdlZW4oKS50byh0aGlzLl9zY2FsZVNwZWVkLCB7IHNjYWxlWDogbm9kZVNjYWxlWCArIHRoaXMuX3hTY2FsZU1heCwgc2NhbGVZOiBub2RlU2NhbGVZICsgdGhpcy5feVNjYWxlTWF4IH0pLFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKCkudG8odGhpcy5fc2NhbGVTcGVlZCwgeyBzY2FsZVg6IG5vZGVTY2FsZVggLSB0aGlzLl94U2NhbGVNaW4sIHNjYWxlWTogbm9kZVNjYWxlWSAtIHRoaXMuX3lTY2FsZU1pbiB9KSxcbiAgICAgICAgICAgICkucmVwZWF0KHRoaXMucmVwZWF0Q250KS5zdGFydCgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc3RvcEFuaSgpIHtcbiAgICAgICAgdGhpcy5ub2RlLnN0b3BBY3Rpb25CeVRhZyh0aGlzLnRhZyk7XG4gICAgfVxuXG59XG4iXX0=