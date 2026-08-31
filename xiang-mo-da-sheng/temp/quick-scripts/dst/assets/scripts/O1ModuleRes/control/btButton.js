
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/btButton.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bdc91QO3ddAt5nQfZr9K2G3', 'btButton');
// scripts/O1ModuleRes/control/btButton.ts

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
exports.BT_BODY_COLOR = exports.BT_LINE_COLOR = void 0;
/**
 * {class} 框架按钮
 */
var executeInEditMode = cc._decorator.executeInEditMode;
var playOnFocus = cc._decorator.playOnFocus;
var gameEngine_1 = require("../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, requireComponent = _a.requireComponent;
//描边颜色
var BT_LINE_COLOR;
(function (BT_LINE_COLOR) {
    BT_LINE_COLOR[BT_LINE_COLOR["WHITE"] = 0] = "WHITE";
    BT_LINE_COLOR[BT_LINE_COLOR["BLACK"] = 1] = "BLACK";
})(BT_LINE_COLOR = exports.BT_LINE_COLOR || (exports.BT_LINE_COLOR = {}));
var BT_BODY_COLOR;
(function (BT_BODY_COLOR) {
    BT_BODY_COLOR[BT_BODY_COLOR["NORMAL"] = 0] = "NORMAL";
    BT_BODY_COLOR[BT_BODY_COLOR["OUTSTANDING"] = 1] = "OUTSTANDING";
    BT_BODY_COLOR[BT_BODY_COLOR["OBVIOUS"] = 2] = "OBVIOUS";
})(BT_BODY_COLOR = exports.BT_BODY_COLOR || (exports.BT_BODY_COLOR = {}));
var btButton = /** @class */ (function (_super) {
    __extends(btButton, _super);
    function btButton() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lineColor = BT_LINE_COLOR.WHITE;
        _this.bodyColor = BT_BODY_COLOR.NORMAL;
        _this.textColor = BT_LINE_COLOR.WHITE;
        _this.strButton = '按钮事件';
        return _this;
    }
    btButton.prototype.onLoad = function () {
        this.OnUpdateLineColor();
        this.OnUpdateBodyColor();
        this.OnUpdateTextColor();
        this.node.on('click', function () {
            gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu').then();
            gameEngine_1.managers().soundMgr.playVibrate();
        });
    };
    btButton.prototype.start = function () {
    };
    btButton.prototype.getButtonText = function () {
        return this.strButton;
    };
    btButton.prototype.setButtonText = function (text) {
        this.strButton = text;
        var bgNode = this.node.getChildByName('Background');
        if (bgNode) {
            var lbLabel = bgNode.getChildByName('Label');
            if (lbLabel) {
                lbLabel.getComponent(cc.Label).string = this.strButton;
            }
        }
    };
    btButton.prototype.OnUpdateLineColor = function () {
        switch (this.lineColor) {
            case BT_LINE_COLOR.WHITE: {
                this.node.color = cc.Color.WHITE;
                break;
            }
            case BT_LINE_COLOR.BLACK: {
                this.node.color = cc.Color.BLACK;
                break;
            }
        }
    };
    btButton.prototype.OnUpdateBodyColor = function () {
        var bgNode = this.node.getChildByName('Background');
        if (!bgNode) {
            console.error('#57错误 不存在的背景节点');
            return;
        }
        switch (this.bodyColor) {
            case BT_BODY_COLOR.NORMAL: {
                bgNode.color = cc.color(140, 208, 255);
                break;
            }
            case BT_BODY_COLOR.OUTSTANDING: {
                bgNode.color = cc.color(255, 211, 48);
                break;
            }
            case BT_BODY_COLOR.OBVIOUS: {
                bgNode.color = cc.color(230, 100, 76);
                break;
            }
        }
        var lbLabel = bgNode.getChildByName('Label');
        if (!lbLabel) {
            return;
        }
        lbLabel.getComponent(cc.Label).string = this.strButton;
    };
    btButton.prototype.OnUpdateTextColor = function () {
        var lbTextNode = cc.find('Background/Label', this.node);
        switch (this.textColor) {
            case BT_LINE_COLOR.WHITE: {
                lbTextNode.color = cc.Color.WHITE;
                break;
            }
            case BT_LINE_COLOR.BLACK: {
                lbTextNode.color = cc.Color.BLACK;
                break;
            }
        }
    };
    btButton.prototype.update = function (dt) {
        if (CC_EDITOR) {
            this.OnUpdateLineColor();
            this.OnUpdateBodyColor();
            this.OnUpdateTextColor();
        }
    };
    __decorate([
        property({ type: cc.Enum(BT_LINE_COLOR), displayName: '按钮描边色', tooltip: '固定黑白' }) //
    ], btButton.prototype, "lineColor", void 0);
    __decorate([
        property({ type: cc.Enum(BT_BODY_COLOR), displayName: '按钮颜色', tooltip: 'NORMAL(普通按钮)\nOUTSTANDING(突出按钮)\nOBVIOUS(更突出、明显按钮)' }) //
    ], btButton.prototype, "bodyColor", void 0);
    __decorate([
        property({ type: cc.Enum(BT_LINE_COLOR), displayName: '按钮文本颜色', tooltip: '固定黑白' }) //
    ], btButton.prototype, "textColor", void 0);
    __decorate([
        property({ displayName: '按钮文本', multiline: true })
    ], btButton.prototype, "strButton", void 0);
    btButton = __decorate([
        ccclass,
        requireComponent(cc.Button),
        executeInEditMode(),
        playOnFocus()
    ], btButton);
    return btButton;
}(cc.Component));
exports.default = btButton;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXGJ0QnV0dG9uLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7R0FFRztBQUNILElBQU8saUJBQWlCLEdBQUcsRUFBRSxDQUFDLFVBQVUsQ0FBQyxpQkFBaUIsQ0FBQztBQUMzRCxJQUFPLFdBQVcsR0FBRyxFQUFFLENBQUMsVUFBVSxDQUFDLFdBQVcsQ0FBQztBQUMvQyx1REFBd0Q7QUFHbEQsSUFBQSxLQUF3QyxFQUFFLENBQUMsVUFBVSxFQUFwRCxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQUEsRUFBRSxnQkFBZ0Isc0JBQWlCLENBQUM7QUFFNUQsTUFBTTtBQUNOLElBQVksYUFHWDtBQUhELFdBQVksYUFBYTtJQUNyQixtREFBUyxDQUFBO0lBQ1QsbURBQUssQ0FBQTtBQUNULENBQUMsRUFIVyxhQUFhLEdBQWIscUJBQWEsS0FBYixxQkFBYSxRQUd4QjtBQUVELElBQVksYUFJWDtBQUpELFdBQVksYUFBYTtJQUNyQixxREFBTSxDQUFBO0lBQ04sK0RBQVcsQ0FBQTtJQUNYLHVEQUFPLENBQUE7QUFDWCxDQUFDLEVBSlcsYUFBYSxHQUFiLHFCQUFhLEtBQWIscUJBQWEsUUFJeEI7QUFNRDtJQUFzQyw0QkFBWTtJQUFsRDtRQUFBLHFFQXdHQztRQXJHRyxlQUFTLEdBQWtCLGFBQWEsQ0FBQyxLQUFLLENBQUM7UUFHL0MsZUFBUyxHQUFrQixhQUFhLENBQUMsTUFBTSxDQUFDO1FBR2hELGVBQVMsR0FBa0IsYUFBYSxDQUFDLEtBQUssQ0FBQztRQUcvQyxlQUFTLEdBQVcsTUFBTSxDQUFDOztJQTRGL0IsQ0FBQztJQTFGRyx5QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLGlCQUFpQixFQUFFLENBQUM7UUFDekIsSUFBSSxDQUFDLGlCQUFpQixFQUFFLENBQUM7UUFDekIsSUFBSSxDQUFDLGlCQUFpQixFQUFFLENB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Q3RCO0lBWlYsUUFBUTtRQUo1QixPQUFPO1FBQ1AsZ0JBQWdCLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQztRQUMzQixpQkFBaUIsRUFBRTtRQUNuQixXQUFXLEVBQUU7T0FDTyxRQUFRLENBd0c1QjtJQUFELGVBQUM7Q0F4R0QsQUF3R0MsQ0F4R3FDLEVBQUUsQ0FBQyxTQUFTLEdBd0dqRDtrQkF4R29CLFFBQVEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIHtjbGFzc30g5qGG5p625oyJ6ZKuXG4gKi9cbmltcG9ydCBleGVjdXRlSW5FZGl0TW9kZSA9IGNjLl9kZWNvcmF0b3IuZXhlY3V0ZUluRWRpdE1vZGU7XG5pbXBvcnQgcGxheU9uRm9jdXMgPSBjYy5fZGVjb3JhdG9yLnBsYXlPbkZvY3VzO1xuaW1wb3J0IE8xSEQsIHttYW5hZ2Vyc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHtWSUJSQVRFX1RZUEV9IGZyb20gXCIuLi8uLi9lbmdpbmVzL3NlcnZpY2VzL21pbmlHYW1lQ29udGVudC9taW5pQXBwXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eSwgcmVxdWlyZUNvbXBvbmVudH0gPSBjYy5fZGVjb3JhdG9yO1xuXG4vL+aPj+i+ueminOiJslxuZXhwb3J0IGVudW0gQlRfTElORV9DT0xPUiB7XG4gICAgV0hJVEUgPSAwLFxuICAgIEJMQUNLLFxufVxuXG5leHBvcnQgZW51bSBCVF9CT0RZX0NPTE9SIHtcbiAgICBOT1JNQUwsXG4gICAgT1VUU1RBTkRJTkcsXG4gICAgT0JWSU9VUyxcbn1cblxuQGNjY2xhc3NcbkByZXF1aXJlQ29tcG9uZW50KGNjLkJ1dHRvbilcbkBleGVjdXRlSW5FZGl0TW9kZSgpXG5AcGxheU9uRm9jdXMoKVxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgYnRCdXR0b24gZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOiBjYy5FbnVtKEJUX0xJTkVfQ09MT1IpLCBkaXNwbGF5TmFtZTogJ+aMiemSruaPj+i+ueiJsicsIHRvb2x0aXA6ICflm7rlrprpu5Hnmb0nfSkvL1xuICAgIGxpbmVDb2xvcjogQlRfTElORV9DT0xPUiA9IEJUX0xJTkVfQ09MT1IuV0hJVEU7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6IGNjLkVudW0oQlRfQk9EWV9DT0xPUiksIGRpc3BsYXlOYW1lOiAn5oyJ6ZKu6aKc6ImyJywgdG9vbHRpcDogJ05PUk1BTCjmma7pgJrmjInpkq4pXFxuT1VUU1RBTkRJTkco56qB5Ye65oyJ6ZKuKVxcbk9CVklPVVMo5pu056qB5Ye644CB5piO5pi+5oyJ6ZKuKSd9KS8vXG4gICAgYm9keUNvbG9yOiBCVF9CT0RZX0NPTE9SID0gQlRfQk9EWV9DT0xPUi5OT1JNQUw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6IGNjLkVudW0oQlRfTElORV9DT0xPUiksIGRpc3BsYXlOYW1lOiAn5oyJ6ZKu5paH5pys6aKc6ImyJywgdG9vbHRpcDogJ+WbuuWumum7keeZvSd9KS8vXG4gICAgdGV4dENvbG9yOiBCVF9MSU5FX0NPTE9SID0gQlRfTElORV9DT0xPUi5XSElURTtcblxuICAgIEBwcm9wZXJ0eSh7ZGlzcGxheU5hbWU6ICfmjInpkq7mlofmnKwnLCBtdWx0aWxpbmU6IHRydWV9KVxuICAgIHN0ckJ1dHRvbjogc3RyaW5nID0gJ+aMiemSruS6i+S7tic7XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMuT25VcGRhdGVMaW5lQ29sb3IoKTtcbiAgICAgICAgdGhpcy5PblVwZGF0ZUJvZHlDb2xvcigpO1xuICAgICAgICB0aGlzLk9uVXBkYXRlVGV4dENvbG9yKCk7XG4gICAgICAgIHRoaXMubm9kZS5vbignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5VmlicmF0ZSgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBzdGFydCgpIHtcblxuICAgIH1cblxuICAgIGdldEJ1dHRvblRleHQoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnN0ckJ1dHRvbjtcbiAgICB9XG5cbiAgICBzZXRCdXR0b25UZXh0KHRleHQ6IHN0cmluZykge1xuICAgICAgICB0aGlzLnN0ckJ1dHRvbiA9IHRleHQ7XG4gICAgICAgIGxldCBiZ05vZGUgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoJ0JhY2tncm91bmQnKTtcbiAgICAgICAgaWYgKGJnTm9kZSkge1xuICAgICAgICAgICAgbGV0IGxiTGFiZWwgPSBiZ05vZGUuZ2V0Q2hpbGRCeU5hbWUoJ0xhYmVsJyk7XG4gICAgICAgICAgICBpZiAobGJMYWJlbCkge1xuICAgICAgICAgICAgICAgIGxiTGFiZWwuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSB0aGlzLnN0ckJ1dHRvbjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIE9uVXBkYXRlTGluZUNvbG9yKCkge1xuICAgICAgICBzd2l0Y2ggKHRoaXMubGluZUNvbG9yKSB7XG4gICAgICAgICAgICBjYXNlIEJUX0xJTkVfQ09MT1IuV0hJVEU6IHtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuY29sb3IgPSBjYy5Db2xvci5XSElURTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgQlRfTElORV9DT0xPUi5CTEFDSzoge1xuICAgICAgICAgICAgICAgIHRoaXMubm9kZS5jb2xvciA9IGNjLkNvbG9yLkJMQUNLO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgT25VcGRhdGVCb2R5Q29sb3IoKSB7XG4gICAgICAgIGxldCBiZ05vZGUgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoJ0JhY2tncm91bmQnKTtcbiAgICAgICAgaWYgKCFiZ05vZGUpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM1N+mUmeivryDkuI3lrZjlnKjnmoTog4zmma/oioLngrknKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzd2l0Y2ggKHRoaXMuYm9keUNvbG9yKSB7XG4gICAgICAgICAgICBjYXNlIEJUX0JPRFlfQ09MT1IuTk9STUFMOiB7XG4gICAgICAgICAgICAgICAgYmdOb2RlLmNvbG9yID0gY2MuY29sb3IoMTQwLCAyMDgsIDI1NSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIEJUX0JPRFlfQ09MT1IuT1VUU1RBTkRJTkc6IHtcbiAgICAgICAgICAgICAgICBiZ05vZGUuY29sb3IgPSBjYy5jb2xvcigyNTUsIDIxMSwgNDgpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBCVF9CT0RZX0NPTE9SLk9CVklPVVM6IHtcbiAgICAgICAgICAgICAgICBiZ05vZGUuY29sb3IgPSBjYy5jb2xvcigyMzAsIDEwMCwgNzYpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGxldCBsYkxhYmVsID0gYmdOb2RlLmdldENoaWxkQnlOYW1lKCdMYWJlbCcpO1xuICAgICAgICBpZiAoIWxiTGFiZWwpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsYkxhYmVsLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gdGhpcy5zdHJCdXR0b247XG4gICAgfVxuXG4gICAgT25VcGRhdGVUZXh0Q29sb3IoKSB7XG4gICAgICAgIGxldCBsYlRleHROb2RlID0gY2MuZmluZCgnQmFja2dyb3VuZC9MYWJlbCcsIHRoaXMubm9kZSk7XG4gICAgICAgIHN3aXRjaCAodGhpcy50ZXh0Q29sb3IpIHtcbiAgICAgICAgICAgIGNhc2UgQlRfTElORV9DT0xPUi5XSElURToge1xuICAgICAgICAgICAgICAgIGxiVGV4dE5vZGUuY29sb3IgPSBjYy5Db2xvci5XSElURTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgQlRfTElORV9DT0xPUi5CTEFDSzoge1xuICAgICAgICAgICAgICAgIGxiVGV4dE5vZGUuY29sb3IgPSBjYy5Db2xvci5CTEFDSztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZShkdCkge1xuICAgICAgICBpZiAoQ0NfRURJVE9SKSB7XG4gICAgICAgICAgICB0aGlzLk9uVXBkYXRlTGluZUNvbG9yKCk7XG4gICAgICAgICAgICB0aGlzLk9uVXBkYXRlQm9keUNvbG9yKCk7XG4gICAgICAgICAgICB0aGlzLk9uVXBkYXRlVGV4dENvbG9yKCk7XG4gICAgICAgIH1cbiAgICB9XG59XG4iXX0=