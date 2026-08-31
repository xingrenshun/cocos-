
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/res/nineSpace.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '0caeaaqodVKDqEnEe7ohNog', 'nineSpace');
// scripts/res/nineSpace.ts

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
var gameEngine_1 = require("../engines/gameEngine");
var shouShi_database_1 = require("./shouShi_database");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var gdiLayer = /** @class */ (function (_super) {
    __extends(gdiLayer, _super);
    function gdiLayer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.gdiShadow = null;
        _this.gdi = null;
        _this.lbTopic = null;
        _this.lbDesc = null;
        _this.lbAnswer = null;
        _this.lbAnswerPy = null;
        _this.m_maxWidth = 50;
        _this.m_minWidth = null;
        // LIFE-CYCLE CALLBACKS:
        _this.lastPos = null;
        _this.allPos = [];
        //
        _this.waitSkillId = null;
        _this.m_writeCallBack = null;
        _this.m_touchIngWidth = null;
        return _this;
    }
    gdiLayer.prototype.onLoad = function () {
        this.node.on('touchstart', this.onTouchStart.bind(this));
        this.node.on('touchmove', this.onTouchMove.bind(this));
        this.node.on('touchend', this.onTouchEnd.bind(this));
        this.node.on('touchcancel', this.onTouchCancel.bind(this));
    };
    gdiLayer.prototype.start = function () {
        this.m_minWidth = this.gdi.lineWidth;
    };
    gdiLayer.prototype.setTopic = function (ziId) {
        this.m_ziId = ziId;
        this.m_ziInfo = gameEngine_1.default.getManagers().ziMgr.getZiDiInfo(ziId);
        this.gdi.clear();
        this.gdiShadow.clear();
        if (!this.m_ziInfo) {
            console.error('#48未知错误 字不存在', ziId);
            return;
        }
        this.lbTopic.string = this.m_ziInfo.name;
        this.lbTopic.node.opacity = 255;
        this.lbAnswer.string = '';
        this.lbAnswer.node.opacity = 0;
        this.lbAnswerPy.string = '';
        this.gdi.node.opacity = 255;
        this.gdiShadow.node.opacity = 255;
    };
    gdiLayer.prototype.setAnswer = function (ziId) {
        var answer = gameEngine_1.default.getManagers().ziMgr.getZiDiInfo(ziId);
        this.lbAnswer.string = "" + answer.name;
        this.lbAnswerPy.string = "[ " + answer.py + " ]";
    };
    gdiLayer.prototype.showOver = function (answerZiId, overCallBack) {
        var _this = this;
        var answer = gameEngine_1.default.getManagers().ziMgr.getZiDiInfo(answerZiId);
        this.lbAnswer.string = answer.name;
        this.lbAnswer.node.opacity = 0;
        var showTime = 1.5;
        cc.tween(this.gdiShadow.node)
            .to(showTime * 0.5, { opacity: 0 })
            .start();
        cc.tween(this.gdi.node)
            .to(showTime * 0.5, { opacity: 0 })
            .start();
        cc.tween(this.lbTopic.node)
            .to(showTime, { opacity: 0 })
            .start();
        cc.tween(this.lbAnswer.node)
            .to(showTime, { opacity: 255 })
            .call(function () {
            _this.lbAnswerPy.string = "[ " + answer.py + " ]";
            overCallBack();
        })
            .start();
    };
    gdiLayer.prototype.clearGdi = function () {
        this.gdi.clear();
        this.gdiShadow.clear();
    };
    gdiLayer.prototype.setWriteOverFunction = function (writeCallBack) {
        this.m_writeCallBack = writeCallBack;
    };
    gdiLayer.prototype.onTouchStart = function (event) {
        console.log('onTouchstart');
        this.allPos = [];
        this.gdi.clear();
        this.gdiShadow.clear();
        //
        this.lastPos = event.touch.getLocation();
        this.allPos.push(this.lastPos);
        var _a = this.touchPosToScenePos(this.lastPos), x = _a.x, y = _a.y;
        // this.gdi.circle(x, y, this.gdi.lineWidth * 0.1);
        // this.gdi.stroke();
        this.gdi.moveTo(x, y);
        // this.gdiShadow.circle(x, y, this.gdiShadow.lineWidth * 0.01);
        // this.gdiShadow.stroke();
        this.gdiShadow.moveTo(x, y);
        this.onTouchStarted();
    };
    gdiLayer.prototype.onTouchMove = function (event) {
        this.lastPos = event.touch.getLocation();
        this.allPos.push(this.lastPos);
        var _a = this.touchPosToScenePos(this.lastPos), x = _a.x, y = _a.y;
        var pos = this.touchPosToScenePos(event.getPreviousLocation());
        // this.gdi.moveTo(x,y);
        this.gdi.moveTo(pos.x, pos.y);
        this.gdi.lineTo(x, y);
        // this.gdi.moveTo(x,y);
        this.gdi.stroke();
        this.gdiShadow.moveTo(pos.x, pos.y);
        this.gdiShadow.lineTo(x, y);
        this.gdiShadow.stroke();
        this.onTouchMoved();
    };
    gdiLayer.prototype.onTouchEnd = function (event) {
        console.log("touchEndDDDDD");
        this.onTouchOver();
    };
    gdiLayer.prototype.onTouchCancel = function (event) {
        console.log("touchCancel");
        this.onTouchOver();
    };
    gdiLayer.prototype.onTouchStarted = function () {
        // if (this.m_touchIngWidth == null) {
        //     this.m_touchIngWidth = () => {
        //         this.gdi.lineWidth = Math.min(this.gdi.lineWidth + 1, this.m_maxWidth);
        //     }
        // }
        // this.schedule(this.m_touchIngWidth, 0.3);
    };
    gdiLayer.prototype.onTouchMoved = function () {
        // this.gdi.lineWidth = Math.max(this.gdi.lineWidth - 1, this.m_minWidth);
    };
    gdiLayer.prototype.onTouchOver = function () {
        // this.unschedule(this.m_touchIngWidth);
        console.log("笔画画完");
        var skillId = shouShi_database_1.default.getCalcSkillIdOfMap(this.allPos);
        console.log(skillId, "skillId");
        //笔划信息
        var bf = gameEngine_1.default.getManagers().ziMgr.getZiBiInfo(skillId);
        console.debug('笔划信息', bf);
        //位置信息
        var posInfo = this.getPosStartEndInfo();
        //获取合成的字
        var makeZiId = gameEngine_1.default.getManagers().ziMgr.getMakeZi(this.m_ziId, bf.id, posInfo);
        console.debug('合成的字', makeZiId);
        if (makeZiId == null) {
            this.lbDesc.string = '完全不对';
        }
        else {
            if (makeZiId == 'have') {
                this.lbDesc.string = '笔划对了';
            }
            else {
                this.lbDesc.string = '你写的是:' + gameEngine_1.default.getManagers().ziMgr.getZiDiInfo(makeZiId).name;
            }
        }
        this.m_writeCallBack && this.m_writeCallBack(makeZiId);
    };
    gdiLayer.prototype.getPosStartEndInfo = function () {
        var startPos = this.touchPosToScenePos(this.allPos[0]);
        var start = gameEngine_1.default.getManagers().ziMgr.getMakePosOfVec2(startPos, this.node.getContentSize());
        console.debug('开始信息', startPos, start);
        var endPos = this.touchPosToScenePos(this.allPos[this.allPos.length - 1]);
        var end = gameEngine_1.default.getManagers().ziMgr.getMakePosOfVec2(endPos, this.node.getContentSize());
        console.debug('结束信息', endPos, end);
        return { start: start, end: end };
    };
    gdiLayer.prototype.touchPosToScenePos = function (touchPos) {
        return cc.v2(touchPos.x - this.node.parent.width / 2 - this.node.x, touchPos.y - this.node.parent.height / 2 - this.node.y);
    };
    gdiLayer.prototype.getStartEndPos = function () {
    };
    __decorate([
        property(cc.Graphics)
    ], gdiLayer.prototype, "gdiShadow", void 0);
    __decorate([
        property(cc.Graphics)
    ], gdiLayer.prototype, "gdi", void 0);
    __decorate([
        property(cc.Label)
    ], gdiLayer.prototype, "lbTopic", void 0);
    __decorate([
        property(cc.Label)
    ], gdiLayer.prototype, "lbDesc", void 0);
    __decorate([
        property(cc.Label)
    ], gdiLayer.prototype, "lbAnswer", void 0);
    __decorate([
        property({ type: cc.Label })
    ], gdiLayer.prototype, "lbAnswerPy", void 0);
    gdiLayer = __decorate([
        ccclass
    ], gdiLayer);
    return gdiLayer;
}(cc.Component));
exports.default = gdiLayer;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xccmVzXFxuaW5lU3BhY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0Esb0RBQXlDO0FBQ3pDLHVEQUFrRDtBQUU1QyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFzQyw0QkFBWTtJQUFsRDtRQUFBLHFFQXlNQztRQXRNRyxlQUFTLEdBQWdCLElBQUksQ0FBQztRQUU5QixTQUFHLEdBQWdCLElBQUksQ0FBQztRQUV4QixhQUFPLEdBQWEsSUFBSSxDQUFDO1FBRXpCLFlBQU0sR0FBYSxJQUFJLENBQUM7UUFFeEIsY0FBUSxHQUFhLElBQUksQ0FBQztRQUUxQixnQkFBVSxHQUFhLElBQUksQ0FBQztRQWFwQixnQkFBVSxHQUFHLEVBQUUsQ0FBQztRQUNoQixnQkFBVSxHQUFHLElBQUksQ0FBQztRQUUxQix3QkFBd0I7UUFDeEIsYUFBTyxHQUFZLElBQUksQ0FBQztRQUN4QixZQUFNLEdBQWMsRUFBRSxDQUFDO1FBRXZCLEVBQUU7UUFDRixpQkFBVyxHQUFXLElBQUksQ0FBQztRQUluQixxQkFBZSxHQUF5QixJQUFJLENBQUM7UUF1RzdDLHFCQUFlLEdBQVEsSUFBSSxDQUFDOztJQTREeEMsQ0FBQztJQTFMRyx5QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsWUFBWSxFQUFFLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDekQsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsV0FBVyxFQUFFLElBQUksQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDdkQsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQyxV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QUFRLENBeU01QjtJQUFELGVBQUM7Q0F6TUQsQUF5TUMsQ0F6TXFDLEVBQUUsQ0FBQyxTQUFTLEdBeU1qRDtrQkF6TW9CLFFBQVEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge21ha2VQb3MsIHppRGl9IGZyb20gXCIuLi9lbmdpbmVzL21hbmFnZXJzL3ppTWFuYWdlclwiO1xuaW1wb3J0IE8xSEQgZnJvbSBcIi4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHNob3VTaGlfZGF0YWJhc2UgZnJvbSBcIi4vc2hvdVNoaV9kYXRhYmFzZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGdkaUxheWVyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eShjYy5HcmFwaGljcylcbiAgICBnZGlTaGFkb3c6IGNjLkdyYXBoaWNzID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuR3JhcGhpY3MpXG4gICAgZ2RpOiBjYy5HcmFwaGljcyA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiVG9waWM6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJEZXNjOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiQW5zd2VyOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KHt0eXBlOiBjYy5MYWJlbH0pXG4gICAgbGJBbnN3ZXJQeTogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICB0aGlzLm5vZGUub24oJ3RvdWNoc3RhcnQnLCB0aGlzLm9uVG91Y2hTdGFydC5iaW5kKHRoaXMpKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKCd0b3VjaG1vdmUnLCB0aGlzLm9uVG91Y2hNb3ZlLmJpbmQodGhpcykpO1xuICAgICAgICB0aGlzLm5vZGUub24oJ3RvdWNoZW5kJywgdGhpcy5vblRvdWNoRW5kLmJpbmQodGhpcykpO1xuICAgICAgICB0aGlzLm5vZGUub24oJ3RvdWNoY2FuY2VsJywgdGhpcy5vblRvdWNoQ2FuY2VsLmJpbmQodGhpcykpO1xuICAgIH1cblxuICAgIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLm1fbWluV2lkdGggPSB0aGlzLmdkaS5saW5lV2lkdGg7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX21heFdpZHRoID0gNTA7XG4gICAgcHJpdmF0ZSBtX21pbldpZHRoID0gbnVsbDtcblxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuICAgIGxhc3RQb3M6IGNjLlZlYzIgPSBudWxsO1xuICAgIGFsbFBvczogY2MuVmVjMltdID0gW107XG5cbiAgICAvL1xuICAgIHdhaXRTa2lsbElkOiBzdHJpbmcgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSBtX3ppSWQ6IHN0cmluZztcbiAgICBwcml2YXRlIG1femlJbmZvOiB6aURpO1xuICAgIHByaXZhdGUgbV93cml0ZUNhbGxCYWNrOiAoemk6IHN0cmluZykgPT4gdm9pZCA9IG51bGw7XG5cbiAgICBzZXRUb3BpYyh6aUlkOiBzdHJpbmcpIHtcbiAgICAgICAgdGhpcy5tX3ppSWQgPSB6aUlkO1xuICAgICAgICB0aGlzLm1femlJbmZvID0gTzFIRC5nZXRNYW5hZ2VycygpLnppTWdyLmdldFppRGlJbmZvKHppSWQpO1xuICAgICAgICB0aGlzLmdkaS5jbGVhcigpO1xuICAgICAgICB0aGlzLmdkaVNoYWRvdy5jbGVhcigpO1xuICAgICAgICBpZiAoIXRoaXMubV96aUluZm8pIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyM0OOacquefpemUmeivryDlrZfkuI3lrZjlnKgnLCB6aUlkKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmxiVG9waWMuc3RyaW5nID0gdGhpcy5tX3ppSW5mby5uYW1lO1xuICAgICAgICB0aGlzLmxiVG9waWMubm9kZS5vcGFjaXR5ID0gMjU1O1xuICAgICAgICB0aGlzLmxiQW5zd2VyLnN0cmluZyA9ICcnO1xuICAgICAgICB0aGlzLmxiQW5zd2VyLm5vZGUub3BhY2l0eSA9IDA7XG4gICAgICAgIHRoaXMubGJBbnN3ZXJQeS5zdHJpbmcgPSAnJztcbiAgICAgICAgdGhpcy5nZGkubm9kZS5vcGFjaXR5ID0gMjU1O1xuICAgICAgICB0aGlzLmdkaVNoYWRvdy5ub2RlLm9wYWNpdHkgPSAyNTU7XG4gICAgfVxuXG4gICAgc2V0QW5zd2VyKHppSWQ6IHN0cmluZykge1xuICAgICAgICBsZXQgYW5zd2VyID0gTzFIRC5nZXRNYW5hZ2VycygpLnppTWdyLmdldFppRGlJbmZvKHppSWQpO1xuICAgICAgICB0aGlzLmxiQW5zd2VyLnN0cmluZyA9IGAke2Fuc3dlci5uYW1lfWA7XG4gICAgICAgIHRoaXMubGJBbnN3ZXJQeS5zdHJpbmcgPSBgWyAke2Fuc3dlci5weX0gXWA7XG4gICAgfVxuXG4gICAgc2hvd092ZXIoYW5zd2VyWmlJZDogc3RyaW5nLCBvdmVyQ2FsbEJhY2s6ICgpID0+IHZvaWQpIHtcbiAgICAgICAgbGV0IGFuc3dlciA9IE8xSEQuZ2V0TWFuYWdlcnMoKS56aU1nci5nZXRaaURpSW5mbyhhbnN3ZXJaaUlkKTtcbiAgICAgICAgdGhpcy5sYkFuc3dlci5zdHJpbmcgPSBhbnN3ZXIubmFtZTtcbiAgICAgICAgdGhpcy5sYkFuc3dlci5ub2RlLm9wYWNpdHkgPSAwO1xuICAgICAgICBjb25zdCBzaG93VGltZTogbnVtYmVyID0gMS41O1xuICAgICAgICBjYy50d2Vlbih0aGlzLmdkaVNoYWRvdy5ub2RlKVxuICAgICAgICAgICAgLnRvKHNob3dUaW1lICogMC41LCB7b3BhY2l0eTogMH0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5nZGkubm9kZSlcbiAgICAgICAgICAgIC50byhzaG93VGltZSAqIDAuNSwge29wYWNpdHk6IDB9KVxuICAgICAgICAgICAgLnN0YXJ0KCk7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMubGJUb3BpYy5ub2RlKVxuICAgICAgICAgICAgLnRvKHNob3dUaW1lLCB7b3BhY2l0eTogMH0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5sYkFuc3dlci5ub2RlKVxuICAgICAgICAgICAgLnRvKHNob3dUaW1lLCB7b3BhY2l0eTogMjU1fSlcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmxiQW5zd2VyUHkuc3RyaW5nID0gYFsgJHthbnN3ZXIucHl9IF1gO1xuICAgICAgICAgICAgICAgIG92ZXJDYWxsQmFjaygpO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIGNsZWFyR2RpKCkge1xuICAgICAgICB0aGlzLmdkaS5jbGVhcigpO1xuICAgICAgICB0aGlzLmdkaVNoYWRvdy5jbGVhcigpO1xuICAgIH1cblxuICAgIHNldFdyaXRlT3ZlckZ1bmN0aW9uKHdyaXRlQ2FsbEJhY2s6ICh6aUlkOiBzdHJpbmcpID0+IHZvaWQpIHtcbiAgICAgICAgdGhpcy5tX3dyaXRlQ2FsbEJhY2sgPSB3cml0ZUNhbGxCYWNrO1xuICAgIH1cblxuICAgIG9uVG91Y2hTdGFydChldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkge1xuICAgICAgICBjb25zb2xlLmxvZygnb25Ub3VjaHN0YXJ0Jyk7XG4gICAgICAgIFxuICAgICAgICB0aGlzLmFsbFBvcyA9IFtdO1xuICAgICAgICB0aGlzLmdkaS5jbGVhcigpO1xuICAgICAgICB0aGlzLmdkaVNoYWRvdy5jbGVhcigpO1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLmxhc3RQb3MgPSBldmVudC50b3VjaC5nZXRMb2NhdGlvbigpO1xuICAgICAgICB0aGlzLmFsbFBvcy5wdXNoKHRoaXMubGFzdFBvcyk7XG4gICAgICAgIGxldCB7eCwgeX0gPSB0aGlzLnRvdWNoUG9zVG9TY2VuZVBvcyh0aGlzLmxhc3RQb3MpO1xuICAgICAgICAvLyB0aGlzLmdkaS5jaXJjbGUoeCwgeSwgdGhpcy5nZGkubGluZVdpZHRoICogMC4xKTtcbiAgICAgICAgLy8gdGhpcy5nZGkuc3Ryb2tlKCk7XG4gICAgICAgIHRoaXMuZ2RpLm1vdmVUbyh4LCB5KTtcbiAgICAgICAgLy8gdGhpcy5nZGlTaGFkb3cuY2lyY2xlKHgsIHksIHRoaXMuZ2RpU2hhZG93LmxpbmVXaWR0aCAqIDAuMDEpO1xuICAgICAgICAvLyB0aGlzLmdkaVNoYWRvdy5zdHJva2UoKTtcbiAgICAgICAgdGhpcy5nZGlTaGFkb3cubW92ZVRvKHgsIHkpO1xuICAgICAgICB0aGlzLm9uVG91Y2hTdGFydGVkKCk7XG4gICAgfVxuXG4gICAgb25Ub3VjaE1vdmUoZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgdGhpcy5sYXN0UG9zID0gZXZlbnQudG91Y2guZ2V0TG9jYXRpb24oKTtcbiAgICAgICAgdGhpcy5hbGxQb3MucHVzaCh0aGlzLmxhc3RQb3MpO1xuICAgICAgICBsZXQge3gsIHl9ID0gdGhpcy50b3VjaFBvc1RvU2NlbmVQb3ModGhpcy5sYXN0UG9zKTtcbiAgICAgICAgbGV0IHBvczpjYy5WZWMyID0gdGhpcy50b3VjaFBvc1RvU2NlbmVQb3MoZXZlbnQuZ2V0UHJldmlvdXNMb2NhdGlvbigpKTtcbiAgICAgICAgLy8gdGhpcy5nZGkubW92ZVRvKHgseSk7XG4gICAgICAgIHRoaXMuZ2RpLm1vdmVUbyhwb3MueCxwb3MueSk7XG4gICAgICAgIHRoaXMuZ2RpLmxpbmVUbyh4LCB5KTtcbiAgICAgICAgLy8gdGhpcy5nZGkubW92ZVRvKHgseSk7XG4gICAgICAgIHRoaXMuZ2RpLnN0cm9rZSgpO1xuICAgICAgICB0aGlzLmdkaVNoYWRvdy5tb3ZlVG8ocG9zLngscG9zLnkpO1xuICAgICAgICB0aGlzLmdkaVNoYWRvdy5saW5lVG8oeCwgeSk7XG4gICAgICAgIHRoaXMuZ2RpU2hhZG93LnN0cm9rZSgpO1xuICAgICAgICB0aGlzLm9uVG91Y2hNb3ZlZCgpO1xuICAgIH1cblxuICAgIG9uVG91Y2hFbmQoZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJ0b3VjaEVuZEREREREXCIpO1xuICAgICAgICB0aGlzLm9uVG91Y2hPdmVyKCk7XG4gICAgfVxuXG4gICAgb25Ub3VjaENhbmNlbChldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcInRvdWNoQ2FuY2VsXCIpO1xuICAgICAgICB0aGlzLm9uVG91Y2hPdmVyKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX3RvdWNoSW5nV2lkdGg6IGFueSA9IG51bGw7XG5cbiAgICBwcml2YXRlIG9uVG91Y2hTdGFydGVkKCkge1xuICAgICAgICAvLyBpZiAodGhpcy5tX3RvdWNoSW5nV2lkdGggPT0gbnVsbCkge1xuICAgICAgICAvLyAgICAgdGhpcy5tX3RvdWNoSW5nV2lkdGggPSAoKSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgdGhpcy5nZGkubGluZVdpZHRoID0gTWF0aC5taW4odGhpcy5nZGkubGluZVdpZHRoICsgMSwgdGhpcy5tX21heFdpZHRoKTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuICAgICAgICAvLyB0aGlzLnNjaGVkdWxlKHRoaXMubV90b3VjaEluZ1dpZHRoLCAwLjMpO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25Ub3VjaE1vdmVkKCkge1xuICAgICAgICAvLyB0aGlzLmdkaS5saW5lV2lkdGggPSBNYXRoLm1heCh0aGlzLmdkaS5saW5lV2lkdGggLSAxLCB0aGlzLm1fbWluV2lkdGgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25Ub3VjaE92ZXIoKSB7XG4gICAgICAgIC8vIHRoaXMudW5zY2hlZHVsZSh0aGlzLm1fdG91Y2hJbmdXaWR0aCk7XG4gICAgICAgIGNvbnNvbGUubG9nKFwi56yU55S755S75a6MXCIpXG4gICAgICAgIGxldCBza2lsbElkID0gc2hvdVNoaV9kYXRhYmFzZS5nZXRDYWxjU2tpbGxJZE9mTWFwKHRoaXMuYWxsUG9zKTtcbiAgICAgICAgY29uc29sZS5sb2coc2tpbGxJZCxcInNraWxsSWRcIilcbiAgICAgICAgLy/nrJTliJLkv6Hmga9cbiAgICAgICAgbGV0IGJmID0gTzFIRC5nZXRNYW5hZ2VycygpLnppTWdyLmdldFppQmlJbmZvKHNraWxsSWQpO1xuICAgICAgICBjb25zb2xlLmRlYnVnKCfnrJTliJLkv6Hmga8nLCBiZik7XG4gICAgICAgIC8v5L2N572u5L+h5oGvXG4gICAgICAgIGxldCBwb3NJbmZvOiBtYWtlUG9zID0gdGhpcy5nZXRQb3NTdGFydEVuZEluZm8oKTtcbiAgICAgICAgLy/ojrflj5blkIjmiJDnmoTlrZdcbiAgICAgICAgbGV0IG1ha2VaaUlkOiBzdHJpbmcgPSBPMUhELmdldE1hbmFnZXJzKCkuemlNZ3IuZ2V0TWFrZVppKHRoaXMubV96aUlkLCBiZi5pZCwgcG9zSW5mbyk7XG4gICAgICAgIGNvbnNvbGUuZGVidWcoJ+WQiOaIkOeahOWtlycsIG1ha2VaaUlkKTtcbiAgICAgICAgaWYgKG1ha2VaaUlkID09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMubGJEZXNjLnN0cmluZyA9ICflrozlhajkuI3lr7knO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKG1ha2VaaUlkID09ICdoYXZlJykge1xuICAgICAgICAgICAgICAgIHRoaXMubGJEZXNjLnN0cmluZyA9ICfnrJTliJLlr7nkuoYnO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLmxiRGVzYy5zdHJpbmcgPSAn5L2g5YaZ55qE5pivOicgKyBPMUhELmdldE1hbmFnZXJzKCkuemlNZ3IuZ2V0WmlEaUluZm8obWFrZVppSWQpLm5hbWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tX3dyaXRlQ2FsbEJhY2sgJiYgdGhpcy5tX3dyaXRlQ2FsbEJhY2sobWFrZVppSWQpO1xuICAgIH1cblxuICAgIHByaXZhdGUgZ2V0UG9zU3RhcnRFbmRJbmZvKCkge1xuICAgICAgICBsZXQgc3RhcnRQb3MgPSB0aGlzLnRvdWNoUG9zVG9TY2VuZVBvcyh0aGlzLmFsbFBvc1swXSk7XG4gICAgICAgIGxldCBzdGFydCA9IE8xSEQuZ2V0TWFuYWdlcnMoKS56aU1nci5nZXRNYWtlUG9zT2ZWZWMyKHN0YXJ0UG9zLCB0aGlzLm5vZGUuZ2V0Q29udGVudFNpemUoKSk7XG4gICAgICAgIGNvbnNvbGUuZGVidWcoJ+W8gOWni+S/oeaBrycsIHN0YXJ0UG9zLCBzdGFydCk7XG4gICAgICAgIGxldCBlbmRQb3MgPSB0aGlzLnRvdWNoUG9zVG9TY2VuZVBvcyh0aGlzLmFsbFBvc1t0aGlzLmFsbFBvcy5sZW5ndGggLSAxXSk7XG4gICAgICAgIGxldCBlbmQgPSBPMUhELmdldE1hbmFnZXJzKCkuemlNZ3IuZ2V0TWFrZVBvc09mVmVjMihlbmRQb3MsIHRoaXMubm9kZS5nZXRDb250ZW50U2l6ZSgpKTtcbiAgICAgICAgY29uc29sZS5kZWJ1Zygn57uT5p2f5L+h5oGvJywgZW5kUG9zLCBlbmQpO1xuICAgICAgICByZXR1cm4ge3N0YXJ0LCBlbmR9O1xuICAgIH1cblxuICAgIHByaXZhdGUgdG91Y2hQb3NUb1NjZW5lUG9zKHRvdWNoUG9zOiBjYy5WZWMyKSB7XG4gICAgICAgIHJldHVybiBjYy52MihcbiAgICAgICAgICAgIHRvdWNoUG9zLnggLSB0aGlzLm5vZGUucGFyZW50LndpZHRoIC8gMiAtIHRoaXMubm9kZS54LFxuICAgICAgICAgICAgdG91Y2hQb3MueSAtIHRoaXMubm9kZS5wYXJlbnQuaGVpZ2h0IC8gMiAtIHRoaXMubm9kZS55XG4gICAgICAgICk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBnZXRTdGFydEVuZFBvcygpIHtcblxuICAgIH1cbn1cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==