
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/frame/versionNotice.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7409eBY3Z5CYrUytfWiFBM4', 'versionNotice');
// scripts/O1ModuleRes/frame/versionNotice.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var VersionNotice = /** @class */ (function (_super) {
    __extends(VersionNotice, _super);
    function VersionNotice() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbNotice = null;
        _this.detail = null;
        _this.m_scaleTime = 0.3;
        return _this;
        // update (dt) {}
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    VersionNotice.prototype.start = function () {
        //
        this.onShow();
    };
    VersionNotice.prototype.onShow = function (cb) {
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.detail, true);
    };
    VersionNotice.prototype.onHide = function (cb) {
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.detail, false, cb);
    };
    VersionNotice.prototype.setNotice = function (notice) {
        this.lbNotice.string = notice;
    };
    VersionNotice.prototype.onBtnClose = function () {
        var _this = this;
        this.onHide(function () {
            _this.node.destroy();
        });
    };
    __decorate([
        property(cc.Label)
    ], VersionNotice.prototype, "lbNotice", void 0);
    __decorate([
        property(cc.Node)
    ], VersionNotice.prototype, "detail", void 0);
    VersionNotice = __decorate([
        ccclass
    ], VersionNotice);
    return VersionNotice;
}(cc.Component));
exports.default = VersionNotice;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGZyYW1lXFx2ZXJzaW9uTm90aWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUFpRDtBQUUzQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQXFDQztRQWxDRyxjQUFRLEdBQWEsSUFBSSxDQUFDO1FBRTFCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFVZixpQkFBVyxHQUFXLEdBQUcsQ0FBQzs7UUFxQmxDLGlCQUFpQjtJQUNyQixDQUFDO0lBL0JHLHdCQUF3QjtJQUV4QixlQUFlO0lBRWYsNkJBQUssR0FBTDtRQUNJLEVBQUU7UUFDRixJQUFJLENBQUMsTUFBTSxFQUFFLENBQUM7SUFDbEIsQ0FBQztJQUtELDhCQUFNLEdBQU4sVUFBTyxFQUFlO1FBQ2xCLG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsdUJBQXVCLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQztJQUN6RSxDQUFDO0lBRUQsOEJBQU0sR0FBTixVQUFPLEVBQWU7UUFDbEIsb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyx1QkFBdUIsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FBQztJQUM5RSxDQUFDO0lBRUQsaUNBQVMsR0FBVCxVQUFVLE1BQWM7UUFDcEIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLEdBQUcsTUFBTSxDQUFDO0lBQ2xDLENBQUM7SUFFRCxrQ0FBVSxHQUFWO1FBQUEsaUJBSUM7UUFIRyxJQUFJLENBQUMsTUFBTSxDQUFDO1lBQ1IsS0FBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztRQUN4QixDQUFDLENBQUMsQ0FBQTtJQUNOLENBQUM7SUEvQkQ7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzttREFDTztJQUUxQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDO2lEQUNLO0lBTE4sYUFBYTtRQURqQyxPQUFPO09BQ2EsYUFBYSxDQXFDakM7SUFBRCxvQkFBQztDQXJDRCxBQXFDQyxDQXJDMEMsRUFBRSxDQUFDLFNBQVMsR0FxQ3REO2tCQXJDb0IsYUFBYSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7bW9kdWxlc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFZlcnNpb25Ob3RpY2UgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiTm90aWNlOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgZGV0YWlsOiBjYy5Ob2RlID0gbnVsbDtcbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcblxuICAgIC8vIG9uTG9hZCAoKSB7fVxuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMub25TaG93KCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX3NjYWxlVGltZTogbnVtYmVyID0gMC4zO1xuXG5cbiAgICBvblNob3coY2I/OiAoKSA9PiB2b2lkKSB7XG4gICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0hpZGVEaWFsb2dBbmltYXRpb24odGhpcy5kZXRhaWwsIHRydWUpO1xuICAgIH1cblxuICAgIG9uSGlkZShjYj86ICgpID0+IHZvaWQpIHtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLmRldGFpbCwgZmFsc2UsIGNiKTtcbiAgICB9XG5cbiAgICBzZXROb3RpY2Uobm90aWNlOiBzdHJpbmcpIHtcbiAgICAgICAgdGhpcy5sYk5vdGljZS5zdHJpbmcgPSBub3RpY2U7XG4gICAgfVxuXG4gICAgb25CdG5DbG9zZSgpIHtcbiAgICAgICAgdGhpcy5vbkhpZGUoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19