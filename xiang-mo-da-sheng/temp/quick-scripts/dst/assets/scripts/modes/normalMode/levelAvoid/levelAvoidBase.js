
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelAvoid/levelAvoidBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3024d6wxGBFTJr9QCZHCLmd', 'levelAvoidBase');
// scripts/modes/normalMode/levelAvoid/levelAvoidBase.ts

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
var gameConfig_1 = require("../../../engines/configs/gameConfig");
var gameEngine_1 = require("../../../engines/gameEngine");
var userInterface_1 = require("../../../engines/services/userContent/userInterface");
var LevelBase_1 = require("../../../Game/Base/LevelBase");
var Enum_1 = require("../../../Game/Enum");
var MainRoot_1 = require("../../../Game/MainRoot");
var levelAvoidEnemy_1 = require("./base/levelAvoidEnemy");
var ScheduleCom_1 = require("./base/ScheduleCom");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelAvoidBase = /** @class */ (function (_super) {
    __extends(levelAvoidBase, _super);
    function levelAvoidBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.player = null;
        _this.touchnode = null;
        _this.moveGroup = null;
        _this.moveSpeed = 2;
        _this.lab_time = null;
        _this.time = 0;
        _this.node_qiong = null;
        _this.com = null;
        _this.openTips = false;
        _this.startGame = false;
        _this.touchStartPos = null;
        _this.playerStartPos = null;
        _this.isPause = false;
        _this.playStopMove = false;
        return _this;
    }
    levelAvoidBase.prototype.onLoad = function () {
        _super.prototype.onLoad.call(this);
        this.touchnode.on(cc.Node.EventType.TOUCH_START, this.touchStart, this);
        this.touchnode.on(cc.Node.EventType.TOUCH_MOVE, this.touchMove, this);
        this.touchnode.on(cc.Node.EventType.TOUCH_CANCEL, this.touchEnd, this);
        this.touchnode.on(cc.Node.EventType.TOUCH_END, this.touchEnd, this);
        this.lab_time.string = Math.ceil(this.time) + "s";
        this.com = new ScheduleCom_1.ScheduleCom();
    };
    levelAvoidBase.prototype.update = function (dt) {
        if (!this.startGame)
            return;
        if (this.openTips)
            return;
        if (this.isPause && this.playStopMove)
            return;
        this.time -= dt;
        if (this.time <= 0) {
            this.time = 0;
            this.startGame = false;
            this.gamePause(true);
            this.Win();
        }
        this.lab_time.string = Math.ceil(this.time) + "s";
        this.com.update(dt);
    };
    levelAvoidBase.prototype.OnTips = function () {
        var _this = this;
        cc.audioEngine.pauseAll();
        // super.OnTips()
        this.openTips = true;
        var rewardFun = null;
        // console.error(this.levelInfo.reward);
        if (this.levelInfo.reward) {
            rewardFun = function () {
                console.warn("!!!没有");
                if (!MainRoot_1.default.GotTips) {
                    gameEngine_1.services().userSrv.setPower(gameConfig_1.default.ADD_ONCE_POWER, true, true);
                    gameEngine_1.modules().uiControlModule.showGetRewarded(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
                }
            };
        }
        var tipsPrams = {
            mode: this.m_mode,
            tips: this.tips,
            onReward: rewardFun,
            onClose: function () {
                _this.openTips = false;
                cc.audioEngine.resumeAll();
            }
        };
        MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.TIPSPAGE, tipsPrams);
    };
    levelAvoidBase.prototype.setGameStart = function () {
        this.startGame = true;
    };
    levelAvoidBase.prototype.touchStart = function (event) {
        if (!this.startGame)
            this.setGameStart();
        if (this.isPause && this.playStopMove)
            return;
        this.touchStartPos = this.player.parent.convertToNodeSpaceAR(event.getLocation());
        this.playerStartPos = this.player.getPosition();
    };
    levelAvoidBase.prototype.touchMove = function (event) {
        if (this.isPause && this.playStopMove)
            return;
        var touchpos = this.player.parent.convertToNodeSpaceAR(event.getLocation());
        var pos = this.playerStartPos.add(touchpos.sub(this.touchStartPos).normalize().mul(touchpos.sub(this.touchStartPos).mag() * this.moveSpeed));
        if (Math.abs(pos.x) > ((this.moveGroup.width / 2) - (this.player.width / 2) * this.player.scaleX)) {
            pos.x = (pos.x / Math.abs(pos.x)) * ((this.moveGroup.width / 2) - (this.player.width / 2) * this.player.scaleX);
        }
        if (Math.abs(pos.y) > (this.moveGroup.height / 2) - (this.player.height / 2) * this.player.scaleY) {
            pos.y = (pos.y / Math.abs(pos.y)) * ((this.moveGroup.height / 2) - (this.player.height / 2) * this.player.scaleY);
        }
        this.touchStartPos = touchpos;
        this.playerStartPos = pos;
        this.player.setPosition(pos);
    };
    levelAvoidBase.prototype.touchEnd = function (event) {
        if (this.isPause && this.playStopMove)
            return;
        this.touchStartPos = null;
        this.playerStartPos = null;
    };
    /**设置游戏暂停 */
    levelAvoidBase.prototype.gamePause = function (bool) {
        this.isPause = bool;
        this.playStopMove = bool;
    };
    levelAvoidBase.prototype.scheduleOn = function (call, time) {
        // let dttime = 0
        // let func = () => {
        //     if (this.isPause) return
        //     if (this.openTips) return
        //     dttime += cc.director.getDeltaTime()
        //     if (dttime >= time) {
        //         this.unschedule(func)
        //         call()
        //     }
        // }
        // this.schedule(func)
        this.com.add(call, time, 1);
    };
    levelAvoidBase.prototype.scheduleAny = function (call, time) {
        // let dttime = 0
        // let func = () => {
        //     if (this.isPause) return
        //     if (this.openTips) return
        //     dttime += cc.director.getDeltaTime()
        //     if (dttime >= time) {
        //         dttime = 0;
        //         call()
        //     }
        // }
        // this.schedule(func)
        if (time === void 0) { time = 0; }
        return this.com.add(call, time);
    };
    levelAvoidBase.prototype.newLabNode = function (colorHEX) {
        if (colorHEX === void 0) { colorHEX = "#e4664f"; }
        var node = cc.instantiate(this.node_qiong.node);
        node.parent = this.node_qiong.node.parent;
        node.getComponent(levelAvoidEnemy_1.default).lab.node.color = new cc.Color().fromHEX(colorHEX);
        return node.getComponent(levelAvoidEnemy_1.default);
    };
    __decorate([
        property({ type: cc.Node, displayName: "操作目标" })
    ], levelAvoidBase.prototype, "player", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "操作界面" })
    ], levelAvoidBase.prototype, "touchnode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "移动范围" })
    ], levelAvoidBase.prototype, "moveGroup", void 0);
    __decorate([
        property({ displayName: "移动速度" })
    ], levelAvoidBase.prototype, "moveSpeed", void 0);
    __decorate([
        property({ type: cc.Label, displayName: "倒计时lab" })
    ], levelAvoidBase.prototype, "lab_time", void 0);
    __decorate([
        property({ displayName: "倒计时" })
    ], levelAvoidBase.prototype, "time", void 0);
    __decorate([
        property({ type: levelAvoidEnemy_1.default, displayName: "穷" })
    ], levelAvoidBase.prototype, "node_qiong", void 0);
    levelAvoidBase = __decorate([
        ccclass
    ], levelAvoidBase);
    return levelAvoidBase;
}(LevelBase_1.default));
exports.default = levelAvoidBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsQXZvaWRcXGxldmVsQXZvaWRCYXNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGtFQUE2RDtBQUM3RCwwREFBZ0U7QUFDaEUscUZBQWtGO0FBQ2xGLDBEQUEyRDtBQUMzRCwyQ0FBMEM7QUFFMUMsbURBQThDO0FBQzlDLDBEQUFxRDtBQUNyRCxrREFBaUQ7QUFFM0MsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBNEMsa0NBQWU7SUFBM0Q7UUFBQSxxRUEwSkM7UUF4SkcsWUFBTSxHQUFZLElBQUksQ0FBQztRQUd2QixlQUFTLEdBQVksSUFBSSxDQUFDO1FBRzFCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFHMUIsZUFBUyxHQUFXLENBQUMsQ0FBQTtRQUdyQixjQUFRLEdBQWEsSUFBSSxDQUFDO1FBRTFCLFVBQUksR0FBVyxDQUFDLENBQUM7UUFFakIsZ0JBQVUsR0FBb0IsSUFBSSxDQUFDO1FBRW5DLFNBQUcsR0FBZ0IsSUFBSSxDQUFDO1FBMkJ4QixjQUFRLEdBQVksS0FBSyxDQUFDO1FBNEIxQixlQUFTLEdBQVksS0FBSyxDQUFDO1FBSTNCLG1CQUFhLEdBQVksSUFBSSxDQUFDO1FBQzlCLG9CQUFjLEdBQVksSUFBSSxDQUFDO1FBNEIvQixhQUFPLEdBQVksS0FBSyxDQUFDO1FBQ3pCLGtCQUFZLEdBQVksS0FBSyxDQUFDOztJQTZDbEMsQ0FBQztJQXJJRywrQkFBTSxHQUFOO1FBQ0ksaUJBQU0sTUFBTSxXQUFFLENBQUM7UUFFZixJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxXQUFXLEVBQUUsSUFBSSxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUMsQ0FBQTtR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QyxNQUFNLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFDLEVBQUU7WUFDL0YsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFBO1NBQ2xIO1FBQ0QsSUFBSSxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEVBQUU7WUFDL0YsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFBO1NBQ3BIO1FBQ0QsSUFBSSxDQUFDLGFBQWEsR0FBRyxRQUFRLENBQUE7UUFDN0IsSUFBSSxDQUFDLGNBQWMsR0FBRyxHQUFHLENBQUE7UUFDekIsSUFBSSxDQUFDLE1BQU0sQ0FBQyxXQUFXLENBQUMsR0FBRyxDQUFDLENBQUE7SUFDaEMsQ0FBQztJQUNELGlDQUFRLEdBQVIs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QTBKMUQ7a0JBMUpvQixjQUFjIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGdhbWVDb25maWcgZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQgeyBtb2R1bGVzLCBzZXJ2aWNlcyB9IGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IFJFV0FSRF9UWVBFIH0gZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZVwiO1xuaW1wb3J0IE5vcm1hbExldmVsQmFzZSBmcm9tIFwiLi4vLi4vLi4vR2FtZS9CYXNlL0xldmVsQmFzZVwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi8uLi8uLi9HYW1lL0VudW1cIjtcbmltcG9ydCB7IElUaXBzUGFnZVByYW1zIH0gZnJvbSBcIi4uLy4uLy4uL0dhbWUvSW50ZXJmYWNlXCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uLy4uLy4uL0dhbWUvTWFpblJvb3RcIjtcbmltcG9ydCBsZXZlbEF2b2lkRW5lbXkgZnJvbSBcIi4vYmFzZS9sZXZlbEF2b2lkRW5lbXlcIjtcbmltcG9ydCB7IFNjaGVkdWxlQ29tIH0gZnJvbSBcIi4vYmFzZS9TY2hlZHVsZUNvbVwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxBdm9pZEJhc2UgZXh0ZW5kcyBOb3JtYWxMZXZlbEJhc2Uge1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIuaTjeS9nOebruagh1wiIH0pXG4gICAgcGxheWVyOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIuaTjeS9nOeVjOmdolwiIH0pXG4gICAgdG91Y2hub2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIuenu+WKqOiMg+WbtFwiIH0pXG4gICAgbW92ZUdyb3VwOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuenu+WKqOmAn+W6plwiIH0pXG4gICAgbW92ZVNwZWVkOiBudW1iZXIgPSAyXG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5MYWJlbCwgZGlzcGxheU5hbWU6IFwi5YCS6K6h5pe2bGFiXCIgfSlcbiAgICBsYWJfdGltZTogY2MuTGFiZWwgPSBudWxsO1xuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuWAkuiuoeaXtlwiIH0pXG4gICAgdGltZTogbnVtYmVyID0gMDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBsZXZlbEF2b2lkRW5lbXksIGRpc3BsYXlOYW1lOiBcIuept1wiIH0pXG4gICAgbm9kZV9xaW9uZzogbGV2ZWxBdm9pZEVuZW15ID0gbnVsbDtcblxuICAgIGNvbTogU2NoZWR1bGVDb20gPSBudWxsO1xuICAgIG9uTG9hZCgpIHtcbiAgICAgICAgc3VwZXIub25Mb2FkKCk7XG5cbiAgICAgICAgdGhpcy50b3VjaG5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMudG91Y2hTdGFydCwgdGhpcylcbiAgICAgICAgdGhpcy50b3VjaG5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgdGhpcy50b3VjaE1vdmUsIHRoaXMpXG4gICAgICAgIHRoaXMudG91Y2hub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgdGhpcy50b3VjaEVuZCwgdGhpcylcbiAgICAgICAgdGhpcy50b3VjaG5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLnRvdWNoRW5kLCB0aGlzKVxuICAgICAgICB0aGlzLmxhYl90aW1lLnN0cmluZyA9IGAke01hdGguY2VpbCh0aGlzLnRpbWUpfXNgXG5cbiAgICAgICAgdGhpcy5jb20gPSBuZXcgU2NoZWR1bGVDb20oKVxuICAgIH1cbiAgICBwcm90ZWN0ZWQgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgaWYgKCF0aGlzLnN0YXJ0R2FtZSkgcmV0dXJuXG4gICAgICAgIGlmICh0aGlzLm9wZW5UaXBzKSByZXR1cm5cbiAgICAgICAgaWYgKHRoaXMuaXNQYXVzZSAmJiB0aGlzLnBsYXlTdG9wTW92ZSkgcmV0dXJuXG4gICAgICAgIHRoaXMudGltZSAtPSBkdDtcbiAgICAgICAgaWYgKHRoaXMudGltZSA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnRpbWUgPSAwXG4gICAgICAgICAgICB0aGlzLnN0YXJ0R2FtZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5nYW1lUGF1c2UodHJ1ZSk7XG4gICAgICAgICAgICB0aGlzLldpbigpXG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5sYWJfdGltZS5zdHJpbmcgPSBgJHtNYXRoLmNlaWwodGhpcy50aW1lKX1zYFxuXG4gICAgICAgIHRoaXMuY29tLnVwZGF0ZShkdClcbiAgICB9XG4gICAgb3BlblRpcHM6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBPblRpcHMoKSB7XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnBhdXNlQWxsKCk7XG4gICAgICAgIC8vIHN1cGVyLk9uVGlwcygpXG4gICAgICAgIHRoaXMub3BlblRpcHMgPSB0cnVlO1xuXG4gICAgICAgIGxldCByZXdhcmRGdW46ICgpID0+IHZvaWQgPSBudWxsO1xuICAgICAgICAvLyBjb25zb2xlLmVycm9yKHRoaXMubGV2ZWxJbmZvLnJld2FyZCk7XG4gICAgICAgIGlmICh0aGlzLmxldmVsSW5mby5yZXdhcmQpIHtcbiAgICAgICAgICAgIHJld2FyZEZ1biA9ICgpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oXCIhISHmsqHmnIlcIik7XG4gICAgICAgICAgICAgICAgaWYgKCFtYWluUm9vdC5Hb3RUaXBzKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcihnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSLCB0cnVlLCB0cnVlKTtcbiAgICAgICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93R2V0UmV3YXJkZWQoUkVXQVJEX1RZUEUuUE9XRVIsIGdhbWVDb25maWcuQUREX09OQ0VfUE9XRVIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHRpcHNQcmFtczogSVRpcHNQYWdlUHJhbXMgPSB7XG4gICAgICAgICAgICBtb2RlOiB0aGlzLm1fbW9kZSxcbiAgICAgICAgICAgIHRpcHM6IHRoaXMudGlwcyxcbiAgICAgICAgICAgIG9uUmV3YXJkOiByZXdhcmRGdW4sXG4gICAgICAgICAgICBvbkNsb3NlOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5vcGVuVGlwcyA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIGNjLmF1ZGlvRW5naW5lLnJlc3VtZUFsbCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuVElQU1BBR0UsIHRpcHNQcmFtcyk7XG4gICAgfVxuICAgIHN0YXJ0R2FtZTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHNldEdhbWVTdGFydCgpIHtcbiAgICAgICAgdGhpcy5zdGFydEdhbWUgPSB0cnVlXG4gICAgfVxuICAgIHRvdWNoU3RhcnRQb3M6IGNjLlZlYzIgPSBudWxsO1xuICAgIHBsYXllclN0YXJ0UG9zOiBjYy5WZWMyID0gbnVsbDtcbiAgICB0b3VjaFN0YXJ0KGV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICghdGhpcy5zdGFydEdhbWUpIHRoaXMuc2V0R2FtZVN0YXJ0KClcbiAgICAgICAgaWYgKHRoaXMuaXNQYXVzZSAmJiB0aGlzLnBsYXlTdG9wTW92ZSkgcmV0dXJuXG4gICAgICAgIHRoaXMudG91Y2hTdGFydFBvcyA9IHRoaXMucGxheWVyLnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUihldmVudC5nZXRMb2NhdGlvbigpKTtcbiAgICAgICAgdGhpcy5wbGF5ZXJTdGFydFBvcyA9IHRoaXMucGxheWVyLmdldFBvc2l0aW9uKCk7XG4gICAgfVxuICAgIHRvdWNoTW92ZShldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkge1xuICAgICAgICBpZiAodGhpcy5pc1BhdXNlICYmIHRoaXMucGxheVN0b3BNb3ZlKSByZXR1cm5cbiAgICAgICAgbGV0IHRvdWNocG9zID0gdGhpcy5wbGF5ZXIucGFyZW50LmNvbnZlcnRUb05vZGVTcGFjZUFSKGV2ZW50LmdldExvY2F0aW9uKCkpO1xuICAgICAgICBsZXQgcG9zID0gdGhpcy5wbGF5ZXJTdGFydFBvcy5hZGQodG91Y2hwb3Muc3ViKHRoaXMudG91Y2hTdGFydFBvcykubm9ybWFsaXplKCkubXVsKHRvdWNocG9zLnN1Yih0aGlzLnRvdWNoU3RhcnRQb3MpLm1hZygpICogdGhpcy5tb3ZlU3BlZWQpKVxuICAgICAgICBpZiAoTWF0aC5hYnMocG9zLngpID4gKCh0aGlzLm1vdmVHcm91cC53aWR0aCAvIDIpIC0gKHRoaXMucGxheWVyLndpZHRoIC8gMikgKiB0aGlzLnBsYXllci5zY2FsZVgpKSB7XG4gICAgICAgICAgICBwb3MueCA9IChwb3MueCAvIE1hdGguYWJzKHBvcy54KSkgKiAoKHRoaXMubW92ZUdyb3VwLndpZHRoIC8gMikgLSAodGhpcy5wbGF5ZXIud2lkdGggLyAyKSAqIHRoaXMucGxheWVyLnNjYWxlWClcbiAgICAgICAgfVxuICAgICAgICBpZiAoTWF0aC5hYnMocG9zLnkpID4gKHRoaXMubW92ZUdyb3VwLmhlaWdodCAvIDIpIC0gKHRoaXMucGxheWVyLmhlaWdodCAvIDIpICogdGhpcy5wbGF5ZXIuc2NhbGVZKSB7XG4gICAgICAgICAgICBwb3MueSA9IChwb3MueSAvIE1hdGguYWJzKHBvcy55KSkgKiAoKHRoaXMubW92ZUdyb3VwLmhlaWdodCAvIDIpIC0gKHRoaXMucGxheWVyLmhlaWdodCAvIDIpICogdGhpcy5wbGF5ZXIuc2NhbGVZKVxuICAgICAgICB9XG4gICAgICAgIHRoaXMudG91Y2hTdGFydFBvcyA9IHRvdWNocG9zXG4gICAgICAgIHRoaXMucGxheWVyU3RhcnRQb3MgPSBwb3NcbiAgICAgICAgdGhpcy5wbGF5ZXIuc2V0UG9zaXRpb24ocG9zKVxuICAgIH1cbiAgICB0b3VjaEVuZChldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkge1xuICAgICAgICBpZiAodGhpcy5pc1BhdXNlICYmIHRoaXMucGxheVN0b3BNb3ZlKSByZXR1cm5cblxuICAgICAgICB0aGlzLnRvdWNoU3RhcnRQb3MgPSBudWxsXG4gICAgICAgIHRoaXMucGxheWVyU3RhcnRQb3MgPSBudWxsXG4gICAgfVxuXG4gICAgaXNQYXVzZTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHBsYXlTdG9wTW92ZTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIC8qKuiuvue9rua4uOaIj+aaguWBnCAqL1xuICAgIGdhbWVQYXVzZShib29sOiBib29sZWFuKSB7XG4gICAgICAgIHRoaXMuaXNQYXVzZSA9IGJvb2w7XG4gICAgICAgIHRoaXMucGxheVN0b3BNb3ZlID0gYm9vbDtcbiAgICB9XG5cbiAgICBzY2hlZHVsZU9uKGNhbGw6ICgpID0+IHZvaWQsIHRpbWU6IG51bWJlcikge1xuICAgICAgICAvLyBsZXQgZHR0aW1lID0gMFxuICAgICAgICAvLyBsZXQgZnVuYyA9ICgpID0+IHtcbiAgICAgICAgLy8gICAgIGlmICh0aGlzLmlzUGF1c2UpIHJldHVyblxuICAgICAgICAvLyAgICAgaWYgKHRoaXMub3BlblRpcHMpIHJldHVyblxuICAgICAgICAvLyAgICAgZHR0aW1lICs9IGNjLmRpcmVjdG9yLmdldERlbHRhVGltZSgpXG4gICAgICAgIC8vICAgICBpZiAoZHR0aW1lID49IHRpbWUpIHtcbiAgICAgICAgLy8gICAgICAgICB0aGlzLnVuc2NoZWR1bGUoZnVuYylcbiAgICAgICAgLy8gICAgICAgICBjYWxsKClcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuICAgICAgICAvLyB0aGlzLnNjaGVkdWxlKGZ1bmMpXG5cbiAgICAgICAgdGhpcy5jb20uYWRkKGNhbGwsIHRpbWUsIDEpXG4gICAgfVxuXG4gICAgc2NoZWR1bGVBbnkoY2FsbDogKCkgPT4gdm9pZCwgdGltZTogbnVtYmVyID0gMCkge1xuICAgICAgICAvLyBsZXQgZHR0aW1lID0gMFxuICAgICAgICAvLyBsZXQgZnVuYyA9ICgpID0+IHtcbiAgICAgICAgLy8gICAgIGlmICh0aGlzLmlzUGF1c2UpIHJldHVyblxuICAgICAgICAvLyAgICAgaWYgKHRoaXMub3BlblRpcHMpIHJldHVyblxuICAgICAgICAvLyAgICAgZHR0aW1lICs9IGNjLmRpcmVjdG9yLmdldERlbHRhVGltZSgpXG4gICAgICAgIC8vICAgICBpZiAoZHR0aW1lID49IHRpbWUpIHtcbiAgICAgICAgLy8gICAgICAgICBkdHRpbWUgPSAwO1xuICAgICAgICAvLyAgICAgICAgIGNhbGwoKVxuICAgICAgICAvLyAgICAgfVxuICAgICAgICAvLyB9XG4gICAgICAgIC8vIHRoaXMuc2NoZWR1bGUoZnVuYylcblxuICAgICAgICByZXR1cm4gdGhpcy5jb20uYWRkKGNhbGwsIHRpbWUpXG4gICAgfVxuXG4gICAgbmV3TGFiTm9kZShjb2xvckhFWDogc3RyaW5nID0gXCIjZTQ2NjRmXCIpOiBsZXZlbEF2b2lkRW5lbXkge1xuICAgICAgICBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMubm9kZV9xaW9uZy5ub2RlKVxuICAgICAgICBub2RlLnBhcmVudCA9IHRoaXMubm9kZV9xaW9uZy5ub2RlLnBhcmVudDtcbiAgICAgICAgbm9kZS5nZXRDb21wb25lbnQobGV2ZWxBdm9pZEVuZW15KS5sYWIubm9kZS5jb2xvciA9IG5ldyBjYy5Db2xvcigpLmZyb21IRVgoY29sb3JIRVgpO1xuICAgICAgICByZXR1cm4gbm9kZS5nZXRDb21wb25lbnQobGV2ZWxBdm9pZEVuZW15KVxuICAgIH1cbn0iXX0=