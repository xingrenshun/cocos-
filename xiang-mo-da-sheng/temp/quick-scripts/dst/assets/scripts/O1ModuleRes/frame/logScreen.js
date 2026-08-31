
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/frame/logScreen.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '69cdetEISRLoYxGWYk51AP6', 'logScreen');
// scripts/O1ModuleRes/frame/logScreen.ts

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
var btButton_1 = require("../control/btButton");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var logScreen = /** @class */ (function (_super) {
    __extends(logScreen, _super);
    function logScreen() {
        // LIFE-CYCLE CALLBACKS:
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.ndUiLayer = null;
        _this.btShowHide = null;
        _this.ndList = null;
        _this.ndText = null;
        _this.sOpacity = null;
        _this.maxCount = 1000;
        _this.m_newFps = false;
        return _this;
    }
    //
    logScreen.prototype.addLog = function (text, colorLoop) {
        var _this = this;
        //
        var str = text;
        var newText = cc.instantiate(this.ndText);
        this.ndList.addChild(newText);
        newText.color = colorLoop;
        newText.getComponent(cc.Label).string = str;
        //
        if (this.ndList.childrenCount > this.maxCount) {
            for (var i = 0; i < this.maxCount / 2; i++) {
                this.ndList.children[i].destroy();
            }
        }
        this.m_newFps = true;
        //
        this.unscheduleAllCallbacks();
        this.scheduleOnce(function () {
            _this.onScrollDown();
        });
    };
    logScreen.prototype.onLoad = function () {
    };
    logScreen.prototype.start = function () {
        cc.game.addPersistRootNode(this.node);
    };
    logScreen.prototype.onScrollUp = function (isOnce) {
        if (this.ndList.height < this.node.height)
            return;
        //
        var top = this.node.height / 2;
        //
        if (isOnce) {
            top = Math.max(top, this.ndList.y - this.node.height * 0.15);
        }
        //
        cc.tween(this.ndList)
            .to(0.5, { y: top }, { easing: 'cubicOut' /*'cubicOut'*/ })
            .start();
    };
    logScreen.prototype.onScrollDown = function (isOnce) {
        if (this.ndList.height < this.node.height)
            return;
        //
        var top = this.node.height / 2;
        var down = top + (this.ndList.height - this.node.height);
        //
        if (isOnce) {
            down = Math.min(down, this.ndList.y + this.node.height * 0.15);
        }
        //
        cc.tween(this.ndList)
            .to(0.5, { y: down }, { easing: 'cubicOut' })
            .start();
        //
    };
    logScreen.prototype.onBtnUp = function () {
        if (this.ndList.height < this.node.height)
            return;
        this.onScrollUp(true);
    };
    logScreen.prototype.onBtnDown = function () {
        if (this.ndList.height < this.node.height)
            return;
        this.onScrollDown(true);
    };
    logScreen.prototype.onBtnShowHide = function () {
        this.ndList.active = !this.ndList.active;
        this.ndUiLayer.active = !this.ndUiLayer.active;
        this.btShowHide.setButtonText(this.ndList.active ? '隐' : '显');
        if (this.ndList.active) {
            this.onScrollDown();
        }
    };
    logScreen.prototype.onBtnClear = function () {
        this.ndList.destroyAllChildren();
    };
    logScreen.prototype.onSetOpacity = function () {
        this.ndList.opacity = 20 + this.sOpacity.progress * (255 - 20);
    };
    logScreen.prototype.update = function (dt) {
        if (this.m_newFps) {
            this.onScrollDown();
        }
        this.m_newFps = false;
    };
    __decorate([
        property(cc.Node)
    ], logScreen.prototype, "ndUiLayer", void 0);
    __decorate([
        property(btButton_1.default)
    ], logScreen.prototype, "btShowHide", void 0);
    __decorate([
        property(cc.Node)
    ], logScreen.prototype, "ndList", void 0);
    __decorate([
        property(cc.Node)
    ], logScreen.prototype, "ndText", void 0);
    __decorate([
        property(cc.Slider)
    ], logScreen.prototype, "sOpacity", void 0);
    __decorate([
        property()
    ], logScreen.prototype, "maxCount", void 0);
    logScreen = __decorate([
        ccclass
    ], logScreen);
    return logScreen;
}(cc.Component));
exports.default = logScreen;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGZyYW1lXFxsb2dTY3JlZW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0EsZ0RBQTJDO0FBRXJDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXVDLDZCQUFZO0lBQW5EO1FBQ0ksd0JBQXdCO1FBRDVCLHFFQStHQztRQTNHRyxlQUFTLEdBQVksSUFBSSxDQUFDO1FBRTFCLGdCQUFVLEdBQWEsSUFBSSxDQUFDO1FBRTVCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFFdkIsWUFBTSxHQUFZLElBQUksQ0FBQztRQUV2QixjQUFRLEdBQWMsSUFBSSxDQUFDO1FBRTNCLGNBQVEsR0FBVyxJQUFJLENBQUM7UUFnQ2hCLGNBQVEsR0FBWSxLQUFLLENBQUM7O0lBaUV0QyxDQUFDO0lBL0ZHLEVBQUU7SUFDRiwwQkFBTSxHQUFOLFVBQU8sSUFBWSxFQUFFLFNBQW1CO1FBQXhDLGlCQW1CQztRQWxCRyxFQUFFO1FBQ0YsSUFBSSxHQUFHLEdBQUcsSUFBSSxDQUFDO1FBQ2YsSUFBSSxPQUFPLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDOUIsT0FBTyxDQUFDLEtBQUssR0FBRyxTQUFTLENBQUM7UUFDMUIsT0FBTyxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQztRQUM1QyxFQUFFO1FBQ0YsSUFBSSxJQUFJLENBQUMsTUFBTSxDQUFDLGFBQWEsR0FBRyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQzNDLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMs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Q0FDSztJQUV2QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDOytDQUNPO0lBRTNCO1FBREMsUUFBUSxFQUFFOytDQUNhO0lBZFAsU0FBUztRQUQ3QixPQUFPO09BQ2EsU0FBUyxDQStHN0I7SUFBRCxnQkFBQztDQS9HRCxBQStHQyxDQS9Hc0MsRUFBRSxDQUFDLFNBQVMsR0ErR2xEO2tCQS9Hb0IsU0FBUyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBidEJ1dHRvbiBmcm9tIFwiLi4vY29udHJvbC9idEJ1dHRvblwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxvZ1NjcmVlbiBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBuZFVpTGF5ZXI6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShidEJ1dHRvbilcbiAgICBidFNob3dIaWRlOiBidEJ1dHRvbiA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgbmRMaXN0OiBjYy5Ob2RlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBuZFRleHQ6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TbGlkZXIpXG4gICAgc09wYWNpdHk6IGNjLlNsaWRlciA9IG51bGw7XG4gICAgQHByb3BlcnR5KClcbiAgICBtYXhDb3VudDogbnVtYmVyID0gMTAwMDtcblxuICAgIC8vXG4gICAgYWRkTG9nKHRleHQ6IHN0cmluZywgY29sb3JMb29wOiBjYy5Db2xvcikge1xuICAgICAgICAvL1xuICAgICAgICBsZXQgc3RyID0gdGV4dDtcbiAgICAgICAgbGV0IG5ld1RleHQgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLm5kVGV4dCk7XG4gICAgICAgIHRoaXMubmRMaXN0LmFkZENoaWxkKG5ld1RleHQpO1xuICAgICAgICBuZXdUZXh0LmNvbG9yID0gY29sb3JMb29wO1xuICAgICAgICBuZXdUZXh0LmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gc3RyO1xuICAgICAgICAvL1xuICAgICAgICBpZiAodGhpcy5uZExpc3QuY2hpbGRyZW5Db3VudCA+IHRoaXMubWF4Q291bnQpIHtcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5tYXhDb3VudCAvIDI7IGkrKykge1xuICAgICAgICAgICAgICAgIHRoaXMubmRMaXN0LmNoaWxkcmVuW2ldLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1fbmV3RnBzID0gdHJ1ZTtcbiAgICAgICAgLy9cbiAgICAgICAgdGhpcy51bnNjaGVkdWxlQWxsQ2FsbGJhY2tzKCk7XG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMub25TY3JvbGxEb3duKCk7XG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgb25Mb2FkKCkge1xuXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCkge1xuICAgICAgICBjYy5nYW1lLmFkZFBlcnNpc3RSb290Tm9kZSh0aGlzLm5vZGUpO1xuICAgIH1cblxuICAgIHByaXZhdGUgbV9uZXdGcHM6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHByb3RlY3RlZCBvblNjcm9sbFVwKGlzT25jZT86IGJvb2xlYW4pIHtcbiAgICAgICAgaWYgKHRoaXMubmRMaXN0LmhlaWdodCA8IHRoaXMubm9kZS5oZWlnaHQpIHJldHVybjtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IHRvcCA9IHRoaXMubm9kZS5oZWlnaHQgLyAyO1xuICAgICAgICAvL1xuICAgICAgICBpZiAoaXNPbmNlKSB7XG4gICAgICAgICAgICB0b3AgPSBNYXRoLm1heCh0b3AsIHRoaXMubmRMaXN0LnkgLSB0aGlzLm5vZGUuaGVpZ2h0ICogMC4xNSk7XG4gICAgICAgIH1cbiAgICAgICAgLy9cbiAgICAgICAgY2MudHdlZW4odGhpcy5uZExpc3QpXG4gICAgICAgICAgICAudG8oMC41LCB7eTogdG9wfSwge2Vhc2luZzogJ2N1YmljT3V0Jy8qJ2N1YmljT3V0JyovfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvblNjcm9sbERvd24oaXNPbmNlPzogYm9vbGVhbikge1xuICAgICAgICBpZiAodGhpcy5uZExpc3QuaGVpZ2h0IDwgdGhpcy5ub2RlLmhlaWdodCkgcmV0dXJuO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgdG9wID0gdGhpcy5ub2RlLmhlaWdodCAvIDI7XG4gICAgICAgIGxldCBkb3duID0gdG9wICsgKHRoaXMubmRMaXN0LmhlaWdodCAtIHRoaXMubm9kZS5oZWlnaHQpO1xuICAgICAgICAvL1xuICAgICAgICBpZiAoaXNPbmNlKSB7XG4gICAgICAgICAgICBkb3duID0gTWF0aC5taW4oZG93biwgdGhpcy5uZExpc3QueSArIHRoaXMubm9kZS5oZWlnaHQgKiAwLjE1KVxuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIGNjLnR3ZWVuKHRoaXMubmRMaXN0KVxuICAgICAgICAgICAgLnRvKDAuNSwge3k6IGRvd259LCB7ZWFzaW5nOiAnY3ViaWNPdXQnfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgICAvL1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvbkJ0blVwKCkge1xuICAgICAgICBpZiAodGhpcy5uZExpc3QuaGVpZ2h0IDwgdGhpcy5ub2RlLmhlaWdodCkgcmV0dXJuO1xuICAgICAgICB0aGlzLm9uU2Nyb2xsVXAodHJ1ZSk7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uQnRuRG93bigpIHtcbiAgICAgICAgaWYgKHRoaXMubmRMaXN0LmhlaWdodCA8IHRoaXMubm9kZS5oZWlnaHQpIHJldHVybjtcbiAgICAgICAgdGhpcy5vblNjcm9sbERvd24odHJ1ZSk7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uQnRuU2hvd0hpZGUoKSB7XG4gICAgICAgIHRoaXMubmRMaXN0LmFjdGl2ZSA9ICF0aGlzLm5kTGlzdC5hY3RpdmU7XG4gICAgICAgIHRoaXMubmRVaUxheWVyLmFjdGl2ZSA9ICF0aGlzLm5kVWlMYXllci5hY3RpdmU7XG4gICAgICAgIHRoaXMuYnRTaG93SGlkZS5zZXRCdXR0b25UZXh0KHRoaXMubmRMaXN0LmFjdGl2ZSA/ICfpmpAnIDogJ+aYvicpO1xuICAgICAgICBpZiAodGhpcy5uZExpc3QuYWN0aXZlKSB7XG4gICAgICAgICAgICB0aGlzLm9uU2Nyb2xsRG93bigpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uQnRuQ2xlYXIoKSB7XG4gICAgICAgIHRoaXMubmRMaXN0LmRlc3Ryb3lBbGxDaGlsZHJlbigpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvblNldE9wYWNpdHkoKSB7XG4gICAgICAgIHRoaXMubmRMaXN0Lm9wYWNpdHkgPSAyMCArIHRoaXMuc09wYWNpdHkucHJvZ3Jlc3MgKiAoMjU1IC0gMjApO1xuICAgIH1cblxuICAgIHVwZGF0ZShkdCkge1xuICAgICAgICBpZiAodGhpcy5tX25ld0Zwcykge1xuICAgICAgICAgICAgdGhpcy5vblNjcm9sbERvd24oKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1fbmV3RnBzID0gZmFsc2U7XG4gICAgfVxufVxuIl19