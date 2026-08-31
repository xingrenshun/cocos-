
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/uiModule/o1DialogBox.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e74172bE7xNIar42zhPq36E', 'o1DialogBox');
// scripts/engines/modules/uiModule/o1DialogBox.ts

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
var gameEngine_1 = require("../../gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var o1DialogBox = /** @class */ (function (_super) {
    __extends(o1DialogBox, _super);
    function o1DialogBox() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.showNode = null;
        _this.ndBg = null;
        _this.lbTitle = null;
        _this.lbMessage = null;
        _this.lbOk = null;
        _this.lbCancel = null;
        _this.lbVideoCount = null;
        _this.lookVideoNode = null;
        _this.btCancel = null;
        _this.m_videoCountInfo = null;
        _this.m_callBack = null;
        _this.m_lookVideoSource = null;
        _this.m_thisClickTween = null;
        _this.m_runIng = false;
        return _this;
        // update (dt) {}
    }
    o1DialogBox.prototype.onLoad = function () {
        var O1HD = window['O1HD'];
        O1HD.getModules().uiControlModule.setGaussianMode(this.ndBg);
    };
    o1DialogBox.prototype.start = function () {
    };
    o1DialogBox.prototype.showAction = function () {
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.showNode, true);
        //
    };
    o1DialogBox.prototype.hideAction = function () {
        var _this = this;
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.showNode, false, function () {
            _this.node.destroy();
        });
        //
    };
    o1DialogBox.prototype.showDialogBox = function (title, message, isCancelOk, clickCallBack, okButtonText, cancelButtonText, lookVideoCount, lookVideoSource) {
        if (okButtonText === void 0) { okButtonText = '确定'; }
        if (cancelButtonText === void 0) { cancelButtonText = '取消'; }
        if (lookVideoCount === void 0) { lookVideoCount = 0; }
        this.m_lookVideoSource = lookVideoSource || '未传递目的';
        this.lbTitle.string = title;
        this.lbMessage.string = message;
        // this.btCancel.active = isCancelOk;
        this.m_callBack = clickCallBack;
        //要看视频次数
        if (lookVideoCount > 0) {
            this.m_videoCountInfo = {
                currLookCount: 0,
                setLookCount: lookVideoCount,
            };
        }
        else {
            this.m_videoCountInfo = null;
        }
        // this.lbOk.string = okButtonText;
        // this.lbCancel.string = cancelButtonText;
        this.onUpdateLookVideoCount();
        this.showAction();
    };
    o1DialogBox.prototype.onBtnOkCancel = function (event, custom) {
        var _this = this;
        if (this.m_videoCountInfo) {
            if (custom == 'ok') {
                //
                var O1HD_1 = window['O1HD'];
                //
                if (O1HD_1 == null) {
                    console.error('#95错误 框架引擎未初始化 || 未添加到全局变量', O1HD_1);
                    return;
                }
                cc.game.pause();
                O1HD_1.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                    cc.game.resume();
                    _this.m_videoCountInfo.currLookCount++;
                }, function (e) {
                    cc.game.resume();
                    O1HD_1.getModules().uiControlModule.showMessageBox('视频观看失败');
                    console.info("快手视频加载失败");
                }, function () {
                    cc.game.resume();
                    _this.onUpdateLookVideoCount();
                    //
                    if (_this.m_videoCountInfo.currLookCount >= _this.m_videoCountInfo.setLookCount) {
                        _this.m_callBack && _this.m_callBack(true);
                        _this.hideAction();
                    }
                }, this.m_lookVideoSource);
            }
            else {
                this.m_callBack && this.m_callBack(false);
                this.hideAction();
            }
        }
        else {
            this.m_callBack && this.m_callBack(custom == 'ok');
            this.hideAction();
        }
    };
    o1DialogBox.prototype.onBtnThis = function () {
        var _this = this;
        var width = 8;
        //
        if (this.m_thisClickTween == null) {
            var once = cc.tween(this.showNode)
                .call(function () {
                _this.m_runIng = true;
            })
                .by(0.02, { x: width, y: width })
                .by(0.02, { x: 0, y: -width })
                .by(0.02, { x: -width, y: -width })
                .by(0.02, { x: -width, y: 0 })
                .by(0.02, { x: 0, y: width })
                .by(0.02, { x: width, y: 0 });
            //
            this.m_thisClickTween = cc.tween(this.showNode)
                .then(once)
                .repeat(3)
                .call(function () {
                _this.m_runIng = false;
            });
        }
        //
        if (this.m_runIng) {
            return;
        }
        this.m_thisClickTween.start();
    };
    o1DialogBox.prototype.onUpdateLookVideoCount = function () {
        if (this.m_videoCountInfo) {
            // this.lookVideoNode.active = true;
            var _a = this.m_videoCountInfo, setLookCount = _a.setLookCount, currLookCount = _a.currLookCount;
            this.lbVideoCount.string = setLookCount > 1 ? "(" + currLookCount + "/" + setLookCount + ")" : '';
        }
        else {
            // this.lookVideoNode.active = false;
            this.lbVideoCount.string = '';
        }
    };
    __decorate([
        property(cc.Node)
    ], o1DialogBox.prototype, "showNode", void 0);
    __decorate([
        property(cc.Node)
    ], o1DialogBox.prototype, "ndBg", void 0);
    __decorate([
        property(cc.Label)
    ], o1DialogBox.prototype, "lbTitle", void 0);
    __decorate([
        property(cc.Label)
    ], o1DialogBox.prototype, "lbMessage", void 0);
    __decorate([
        property(cc.Label)
    ], o1DialogBox.prototype, "lbOk", void 0);
    __decorate([
        property(cc.Label)
    ], o1DialogBox.prototype, "lbCancel", void 0);
    __decorate([
        property(cc.Label)
    ], o1DialogBox.prototype, "lbVideoCount", void 0);
    __decorate([
        property(cc.Node)
    ], o1DialogBox.prototype, "lookVideoNode", void 0);
    __decorate([
        property(cc.Node)
    ], o1DialogBox.prototype, "btCancel", void 0);
    o1DialogBox = __decorate([
        ccclass
    ], o1DialogBox);
    return o1DialogBox;
}(cc.Component));
exports.default = o1DialogBox;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcdWlNb2R1bGVcXG8xRGlhbG9nQm94LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLCtDQUEyQztBQUVyQyxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQVE1QztJQUF5QywrQkFBWTtJQUFyRDtRQUFBLHFFQXFKQztRQW5KRyxjQUFRLEdBQVksSUFBSSxDQUFDO1FBRXpCLFVBQUksR0FBWSxJQUFJLENBQUM7UUFFckIsYUFBTyxHQUFhLElBQUksQ0FBQztRQUV6QixlQUFTLEdBQWEsSUFBSSxDQUFDO1FBRTNCLFVBQUksR0FBYSxJQUFJLENBQUM7UUFFdEIsY0FBUSxHQUFhLElBQUksQ0FBQztRQUUxQixrQkFBWSxHQUFhLElBQUksQ0FBQztRQUU5QixtQkFBYSxHQUFZLElBQUksQ0FBQztRQUU5QixjQUFRLEdBQVksSUFBSSxDQUFDO1FBV2pCLHNCQUFnQixHQUFtQixJQUFJLENBQUM7UUFDeEMsZ0JBQVUsR0FBNEIsSUFBSSxDQUFDO1FBQzNDLHVCQUFpQixHQUFXLElBQUksQ0FBQztRQTBFakMsc0JBQWdCLEdBQWEsSUFBSSxDQUFDO1FBQ2xDLGNBQVEsR0FBWSxLQUFLLENBQUM7O1FBMENsQyxpQkFBaUI7SUFDckIsQ0FBQztJQWpJRyw0QkFBTSxHQUFOO1FBQ0ksSUFBTSxJQUFJLEdBQUcsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQzVCLElBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQyxlQUFlLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUNqRSxDQUFDO0lBRUQsMkJBQUssR0FBTDtJQUVBLENBQUM7SUFNRCxnQ0FBVSxHQUFWO1FBQ0ksb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyx1QkFBdUIsQ0FBQyxJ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Q0FBQyxLQUFLLENBQUM7Z0RBQ007SUFFekI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQztrREFDUTtJQUUzQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDOzZDQUNHO0lBRXRCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7aURBQ087SUFFMUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQztxREFDVztJQUU5QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDO3NEQUNZO0lBRTlCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUM7aURBQ087SUFsQlIsV0FBVztRQUQvQixPQUFPO09BQ2EsV0FBVyxDQXFKL0I7SUFBRCxrQkFBQztDQXJKRCxBQXFKQyxDQXJKd0MsRUFBRSxDQUFDLFNBQVMsR0FxSnBEO2tCQXJKb0IsV0FBVyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IG1vZHVsZXMgfSBmcm9tIFwiLi4vLi4vZ2FtZUVuZ2luZVwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5pbnRlcmZhY2UgVmlkZW9Db3VudFR5cGUge1xuICAgIGN1cnJMb29rQ291bnQ6IG51bWJlcjtcbiAgICBzZXRMb29rQ291bnQ6IG51bWJlcjtcbn1cblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIG8xRGlhbG9nQm94IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBzaG93Tm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgbmRCZzogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiVGl0bGU6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJNZXNzYWdlOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiT2s6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJDYW5jZWw6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJWaWRlb0NvdW50OiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgbG9va1ZpZGVvTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgYnRDYW5jZWw6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICBjb25zdCBPMUhEID0gd2luZG93WydPMUhEJ107XG4gICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zZXRHYXVzc2lhbk1vZGUodGhpcy5uZEJnKTtcbiAgICB9XG5cbiAgICBzdGFydCgpIHtcblxuICAgIH1cblxuICAgIHByaXZhdGUgbV92aWRlb0NvdW50SW5mbzogVmlkZW9Db3VudFR5cGUgPSBudWxsO1xuICAgIHByaXZhdGUgbV9jYWxsQmFjazogKGlzT2s6IGJvb2xlYW4pID0+IHZvaWQgPSBudWxsO1xuICAgIHByaXZhdGUgbV9sb29rVmlkZW9Tb3VyY2U6IHN0cmluZyA9IG51bGw7XG5cbiAgICBzaG93QWN0aW9uKCkge1xuICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dIaWRlRGlhbG9nQW5pbWF0aW9uKHRoaXMuc2hvd05vZGUsIHRydWUpO1xuICAgICAgICAvL1xuXG4gICAgfVxuXG4gICAgaGlkZUFjdGlvbigpIHtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLnNob3dOb2RlLCBmYWxzZSwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICAgICAgfSlcbiAgICAgICAgLy9cbiAgICB9XG5cbiAgICBzaG93RGlhbG9nQm94KHRpdGxlOiBzdHJpbmcsIG1lc3NhZ2U6IHN0cmluZywgaXNDYW5jZWxPazogYm9vbGVhbiwgY2xpY2tDYWxsQmFjazogKGlzT2s6IGJvb2xlYW4pID0+IHZvaWQsXG4gICAgICAgIG9rQnV0dG9uVGV4dDogc3RyaW5nID0gJ+ehruWumicsIGNhbmNlbEJ1dHRvblRleHQ6IHN0cmluZyA9ICflj5bmtognLCBsb29rVmlkZW9Db3VudDogbnVtYmVyID0gMCwgbG9va1ZpZGVvU291cmNlPzogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMubV9sb29rVmlkZW9Tb3VyY2UgPSBsb29rVmlkZW9Tb3VyY2UgfHwgJ+acquS8oOmAkuebrueahCc7XG4gICAgICAgIHRoaXMubGJUaXRsZS5zdHJpbmcgPSB0aXRsZTtcbiAgICAgICAgdGhpcy5sYk1lc3NhZ2Uuc3RyaW5nID0gbWVzc2FnZTtcbiAgICAgICAgLy8gdGhpcy5idENhbmNlbC5hY3RpdmUgPSBpc0NhbmNlbE9rO1xuICAgICAgICB0aGlzLm1fY2FsbEJhY2sgPSBjbGlja0NhbGxCYWNrO1xuICAgICAgICAvL+imgeeci+inhumikeasoeaVsFxuICAgICAgICBpZiAobG9va1ZpZGVvQ291bnQgPiAwKSB7XG4gICAgICAgICAgICB0aGlzLm1fdmlkZW9Db3VudEluZm8gPSB7XG4gICAgICAgICAgICAgICAgY3Vyckxvb2tDb3VudDogMCxcbiAgICAgICAgICAgICAgICBzZXRMb29rQ291bnQ6IGxvb2tWaWRlb0NvdW50LFxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQ291bnRJbmZvID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICAvLyB0aGlzLmxiT2suc3RyaW5nID0gb2tCdXR0b25UZXh0O1xuICAgICAgICAvLyB0aGlzLmxiQ2FuY2VsLnN0cmluZyA9IGNhbmNlbEJ1dHRvblRleHQ7XG4gICAgICAgIHRoaXMub25VcGRhdGVMb29rVmlkZW9Db3VudCgpO1xuICAgICAgICB0aGlzLnNob3dBY3Rpb24oKTtcbiAgICB9XG5cbiAgICBvbkJ0bk9rQ2FuY2VsKGV2ZW50LCBjdXN0b206IHN0cmluZykge1xuICAgICAgICBpZiAodGhpcy5tX3ZpZGVvQ291bnRJbmZvKSB7XG4gICAgICAgICAgICBpZiAoY3VzdG9tID09ICdvaycpIHtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGNvbnN0IE8xSEQgPSB3aW5kb3dbJ08xSEQnXTtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGlmIChPMUhEID09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzk16ZSZ6K+vIOahhuaetuW8leaTjuacquWIneWni+WMliB8fCDmnKrmt7vliqDliLDlhajlsYDlj5jph48nLCBPMUhEKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYy5nYW1lLnBhdXNlKCk7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY2MuZ2FtZS5yZXN1bWUoKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX3ZpZGVvQ291bnRJbmZvLmN1cnJMb29rQ291bnQrKztcbiAgICAgICAgICAgICAgICB9LCAoZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjYy5nYW1lLnJlc3VtZSgpO1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goJ+inhumikeingueci+Wksei0pScpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmluZm8oXCLlv6vmiYvop4bpopHliqDovb3lpLHotKVcIik7XG4gICAgICAgICAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjYy5nYW1lLnJlc3VtZSgpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm9uVXBkYXRlTG9va1ZpZGVvQ291bnQoKTtcbiAgICAgICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMubV92aWRlb0NvdW50SW5mby5jdXJyTG9va0NvdW50ID49IHRoaXMubV92aWRlb0NvdW50SW5mby5zZXRMb29rQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9jYWxsQmFjayAmJiB0aGlzLm1fY2FsbEJhY2sodHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmhpZGVBY3Rpb24oKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0sIHRoaXMubV9sb29rVmlkZW9Tb3VyY2UpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLm1fY2FsbEJhY2sgJiYgdGhpcy5tX2NhbGxCYWNrKGZhbHNlKTtcbiAgICAgICAgICAgICAgICB0aGlzLmhpZGVBY3Rpb24oKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMubV9jYWxsQmFjayAmJiB0aGlzLm1fY2FsbEJhY2soY3VzdG9tID09ICdvaycpO1xuICAgICAgICAgICAgdGhpcy5oaWRlQWN0aW9uKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG1fdGhpc0NsaWNrVHdlZW46IGNjLlR3ZWVuID0gbnVsbDtcbiAgICBwcml2YXRlIG1fcnVuSW5nOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBvbkJ0blRoaXMoKSB7XG4gICAgICAgIGNvbnN0IHdpZHRoID0gODtcbiAgICAgICAgLy9cbiAgICAgICAgaWYgKHRoaXMubV90aGlzQ2xpY2tUd2VlbiA9PSBudWxsKSB7XG4gICAgICAgICAgICBsZXQgb25jZSA9IGNjLnR3ZWVuKHRoaXMuc2hvd05vZGUpXG4gICAgICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fcnVuSW5nID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5ieSgwLjAyLCB7IHg6IHdpZHRoLCB5OiB3aWR0aCB9KVxuICAgICAgICAgICAgICAgIC5ieSgwLjAyLCB7IHg6IDAsIHk6IC13aWR0aCB9KVxuICAgICAgICAgICAgICAgIC5ieSgwLjAyLCB7IHg6IC13aWR0aCwgeTogLXdpZHRoIH0pXG4gICAgICAgICAgICAgICAgLmJ5KDAuMDIsIHsgeDogLXdpZHRoLCB5OiAwIH0pXG4gICAgICAgICAgICAgICAgLmJ5KDAuMDIsIHsgeDogMCwgeTogd2lkdGggfSlcbiAgICAgICAgICAgICAgICAuYnkoMC4wMiwgeyB4OiB3aWR0aCwgeTogMCB9KTtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICB0aGlzLm1fdGhpc0NsaWNrVHdlZW4gPSBjYy50d2Vlbih0aGlzLnNob3dOb2RlKVxuICAgICAgICAgICAgICAgIC50aGVuKG9uY2UpXG4gICAgICAgICAgICAgICAgLnJlcGVhdCgzKVxuICAgICAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX3J1bkluZyA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIGlmICh0aGlzLm1fcnVuSW5nKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tX3RoaXNDbGlja1R3ZWVuLnN0YXJ0KCk7XG4gICAgfVxuXG4gICAgb25VcGRhdGVMb29rVmlkZW9Db3VudCgpIHtcbiAgICAgICAgaWYgKHRoaXMubV92aWRlb0NvdW50SW5mbykge1xuICAgICAgICAgICAgLy8gdGhpcy5sb29rVmlkZW9Ob2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICBjb25zdCB7IHNldExvb2tDb3VudCwgY3Vyckxvb2tDb3VudCB9ID0gdGhpcy5tX3ZpZGVvQ291bnRJbmZvO1xuICAgICAgICAgICAgdGhpcy5sYlZpZGVvQ291bnQuc3RyaW5nID0gc2V0TG9va0NvdW50ID4gMSA/IGAoJHtjdXJyTG9va0NvdW50fS8ke3NldExvb2tDb3VudH0pYCA6ICcnO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gdGhpcy5sb29rVmlkZW9Ob2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5sYlZpZGVvQ291bnQuc3RyaW5nID0gJyc7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=