
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelAvoid/base/levelAvoidPlayer.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3bfc4IdcSFAfJaata5Tazlu', 'levelAvoidPlayer');
// scripts/modes/normalMode/levelAvoid/base/levelAvoidPlayer.ts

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
var gameEngine_1 = require("../../../../engines/gameEngine");
var levelAvoidBase_1 = require("../levelAvoidBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelAvoidPlayer = /** @class */ (function (_super) {
    __extends(levelAvoidPlayer, _super);
    function levelAvoidPlayer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.levelbase = null;
        _this.lifeNum = 3;
        _this.lifeGroup = null;
        _this.isWudi = false;
        _this.nowLifeNum = null;
        _this.isDeathIng = false;
        return _this;
    }
    levelAvoidPlayer.prototype.onLoad = function () {
        this.nowLifeNum = this.lifeNum;
        this.setLifeGroup();
    };
    levelAvoidPlayer.prototype.setLifeGroup = function (ani) {
        if (ani === void 0) { ani = false; }
        if (!this.lifeGroup)
            return;
        for (var i = 0; i < this.lifeGroup.childrenCount; i++) {
            this.lifeGroup.children[i].active = i <= this.nowLifeNum;
        }
        if (ani) {
            var node_1 = this.lifeGroup.children[this.nowLifeNum];
            if (node_1) {
                cc.tween(node_1)
                    .to(0.2, { opacity: 0 })
                    .to(0.2, { opacity: 255 })
                    .to(0.2, { opacity: 0 })
                    .to(0.2, { opacity: 255 })
                    .to(0.2, { opacity: 0 })
                    .call(function () {
                    node_1.opacity = 255;
                    node_1.active = false;
                })
                    .start();
            }
        }
        else {
            this.lifeGroup.children[this.nowLifeNum] && (this.lifeGroup.children[this.nowLifeNum].active = false);
        }
    };
    levelAvoidPlayer.prototype.onCollisionEnter = function (other, self) {
        // console.log('on collision enter');
        if (!this.levelbase.startGame)
            return;
        if (this.levelbase.isPause && this.levelbase.playStopMove)
            return;
        if (this.isWudi)
            return;
        switch (other.tag) {
            case 444:
                this.death();
                break;
        }
    };
    levelAvoidPlayer.prototype.death = function () {
        var _this = this;
        if (this.isDeathIng)
            return;
        this.isDeathIng = true;
        this.nowLifeNum--;
        this.setLifeGroup(true);
        gameEngine_1.default.getManagers().soundMgr.playSound("fontChase/death").then();
        gameEngine_1.default.getManagers().soundMgr.playVibrate();
        if (this.nowLifeNum == 0) {
            this.levelbase.gamePause(true);
            var nowScale = this.node.scale;
            cc.tween(this.node)
                .to(0.2, { scale: nowScale - 0.2, opacity: 255 })
                .to(0.2, { scale: nowScale, opacity: 100 })
                .to(0.2, { scale: nowScale - 0.2, opacity: 255 })
                .to(0.2, { scale: nowScale, opacity: 100 })
                .to(0.2, { scale: nowScale, opacity: 255 })
                .call(function () {
                _this.levelbase.Lose();
            })
                .start();
        }
        else {
            var endscale = 0;
            switch (this.nowLifeNum) {
                case 2:
                    endscale = 0.75;
                    break;
                case 1:
                    endscale = 0.5;
                    break;
            }
            var nowScale = this.node.scale;
            cc.tween(this.node)
                .to(0.2, { scale: endscale, opacity: 255 })
                .to(0.2, { scale: nowScale, opacity: 100 })
                .to(0.2, { scale: endscale, opacity: 255 })
                .to(0.2, { scale: nowScale, opacity: 100 })
                .to(0.2, { scale: endscale, opacity: 255 })
                .call(function () {
                _this.levelbase.playStopMove = true;
            })
                .delay(1)
                .call(function () {
                _this.isDeathIng = false;
                // this.levelbase.gamePause(false)
            })
                .start();
        }
    };
    __decorate([
        property({ type: levelAvoidBase_1.default, displayName: "主节点" })
    ], levelAvoidPlayer.prototype, "levelbase", void 0);
    __decorate([
        property()
    ], levelAvoidPlayer.prototype, "lifeNum", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "剩余生命值" })
    ], levelAvoidPlayer.prototype, "lifeGroup", void 0);
    __decorate([
        property({ displayName: "是否无敌" })
    ], levelAvoidPlayer.prototype, "isWudi", void 0);
    levelAvoidPlayer = __decorate([
        ccclass
    ], levelAvoidPlayer);
    return levelAvoidPlayer;
}(cc.Component));
exports.default = levelAvoidPlayer;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsQXZvaWRcXGJhc2VcXGxldmVsQXZvaWRQbGF5ZXIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkRBQWdFO0FBQ2hFLG9EQUErQztBQUV6QyxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUE4QyxvQ0FBWTtJQUExRDtRQUFBLHFFQXdHQztRQXJHRyxlQUFTLEdBQW1CLElBQUksQ0FBQztRQUVqQyxhQUFPLEdBQVcsQ0FBQyxDQUFDO1FBRXBCLGVBQVMsR0FBWSxJQUFJLENBQUE7UUFFekIsWUFBTSxHQUFZLEtBQUssQ0FBQztRQUV4QixnQkFBVSxHQUFHLElBQUksQ0FBQztRQTRDbEIsZ0JBQVUsR0FBWSxLQUFLLENBQUM7O0lBaURoQyxDQUFDO0lBNUZHLGlDQUFNLEdBQU47UUFDSSxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxPQUFPLENBQUM7UUFFL0IsSUFBSSxDQUFDLFlBQVksRUFBRSxDQUFBO0lBQ3ZCLENBQUM7SUFDRCx1Q0FBWSxHQUFaLFVBQWEsR0FBb0I7UUFBcEIsb0JBQUEsRUFBQSxXQUFvQjtRQUU3QixJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVM7WUFBRSxPQUFPO1FBQzVCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLGFBQWEsRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNuRCxJQUFJLENBQUMsU0FBUyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLElBQUksQ0FBQyxVQUFVLENBQUM7U0FDNUQ7UUFFRCxJQUFJLEdBQUcsRUFBRTtZQUNMLElBQUksTUFBSSxHQUFHLElBQUksQ0FBQyxTQUFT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Q0FBQyxTQUFTLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQztZQUN2QyxDQUFDLENBQUM7aUJBQ0QsS0FBSyxDQUFDLENBQUMsQ0FBQztpQkFDUixJQUFJLENBQUM7Z0JBQ0YsS0FBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7Z0JBQ3hCLGtDQUFrQztZQUN0QyxDQUFDLENBQUM7aUJBQ0QsS0FBSyxFQUFFLENBQUE7U0FDZjtJQUNMLENBQUM7SUFwR0Q7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsd0JBQWMsRUFBRSxXQUFXLEVBQUUsS0FBSyxFQUFFLENBQUM7dURBQ3RCO0lBRWpDO1FBREMsUUFBUSxFQUFFO3FEQUNTO0lBRXBCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsV0FBVyxFQUFFLE9BQU8sRUFBRSxDQUFDO3VEQUN6QjtJQUV6QjtRQURDLFFBQVEsQ0FBQyxFQUFFLFdBQVcsRUFBRSxNQUFNLEVBQUUsQ0FBQztvREFDVjtJQVRQLGdCQUFnQjtRQURwQyxPQUFPO09BQ2EsZ0JBQWdCLENBd0dwQztJQUFELHVCQUFDO0NBeEdELEFBd0dDLENBeEc2QyxFQUFFLENBQUMsU0FBUyxHQXdHekQ7a0JBeEdvQixnQkFBZ0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCwgeyBtYW5hZ2VycyB9IGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBsZXZlbEF2b2lkQmFzZSBmcm9tIFwiLi4vbGV2ZWxBdm9pZEJhc2VcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsQXZvaWRQbGF5ZXIgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogbGV2ZWxBdm9pZEJhc2UsIGRpc3BsYXlOYW1lOiBcIuS4u+iKgueCuVwiIH0pXG4gICAgbGV2ZWxiYXNlOiBsZXZlbEF2b2lkQmFzZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KClcbiAgICBsaWZlTnVtOiBudW1iZXIgPSAzO1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIuWJqeS9meeUn+WRveWAvFwiIH0pXG4gICAgbGlmZUdyb3VwOiBjYy5Ob2RlID0gbnVsbFxuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuaYr+WQpuaXoOaVjFwiIH0pXG4gICAgaXNXdWRpOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBub3dMaWZlTnVtID0gbnVsbDtcbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMubm93TGlmZU51bSA9IHRoaXMubGlmZU51bTtcblxuICAgICAgICB0aGlzLnNldExpZmVHcm91cCgpXG4gICAgfVxuICAgIHNldExpZmVHcm91cChhbmk6IGJvb2xlYW4gPSBmYWxzZSkge1xuXG4gICAgICAgIGlmICghdGhpcy5saWZlR3JvdXApIHJldHVybjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmxpZmVHcm91cC5jaGlsZHJlbkNvdW50OyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMubGlmZUdyb3VwLmNoaWxkcmVuW2ldLmFjdGl2ZSA9IGkgPD0gdGhpcy5ub3dMaWZlTnVtO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGFuaSkge1xuICAgICAgICAgICAgbGV0IG5vZGUgPSB0aGlzLmxpZmVHcm91cC5jaGlsZHJlblt0aGlzLm5vd0xpZmVOdW1dO1xuICAgICAgICAgICAgaWYgKG5vZGUpIHtcbiAgICAgICAgICAgICAgICBjYy50d2Vlbihub2RlKVxuICAgICAgICAgICAgICAgICAgICAudG8oMC4yLCB7IG9wYWNpdHk6IDAgfSlcbiAgICAgICAgICAgICAgICAgICAgLnRvKDAuMiwgeyBvcGFjaXR5OiAyNTUgfSlcbiAgICAgICAgICAgICAgICAgICAgLnRvKDAuMiwgeyBvcGFjaXR5OiAwIH0pXG4gICAgICAgICAgICAgICAgICAgIC50bygwLjIsIHsgb3BhY2l0eTogMjU1IH0pXG4gICAgICAgICAgICAgICAgICAgIC50bygwLjIsIHsgb3BhY2l0eTogMCB9KVxuICAgICAgICAgICAgICAgICAgICAuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBub2RlLm9wYWNpdHkgPSAyNTVcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gZmFsc2VcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMubGlmZUdyb3VwLmNoaWxkcmVuW3RoaXMubm93TGlmZU51bV0gJiYgKHRoaXMubGlmZUdyb3VwLmNoaWxkcmVuW3RoaXMubm93TGlmZU51bV0uYWN0aXZlID0gZmFsc2UpO1xuICAgICAgICB9XG5cbiAgICB9XG4gICAgb25Db2xsaXNpb25FbnRlcihvdGhlcjogY2MuQ29sbGlkZXIsIHNlbGY6IGNjLkNvbGxpZGVyKSB7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCdvbiBjb2xsaXNpb24gZW50ZXInKTtcbiAgICAgICAgaWYoIXRoaXMubGV2ZWxiYXNlLnN0YXJ0R2FtZSlyZXR1cm5cbiAgICAgICAgaWYgKHRoaXMubGV2ZWxiYXNlLmlzUGF1c2UgJiYgdGhpcy5sZXZlbGJhc2UucGxheVN0b3BNb3ZlKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLmlzV3VkaSkgcmV0dXJuXG4gICAgICAgIHN3aXRjaCAob3RoZXIudGFnKSB7XG4gICAgICAgICAgICBjYXNlIDQ0NDpcbiAgICAgICAgICAgICAgICB0aGlzLmRlYXRoKClcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH1cbiAgICBpc0RlYXRoSW5nOiBib29sZWFuID0gZmFsc2U7XG4gICAgZGVhdGgoKSB7XG4gICAgICAgIGlmICh0aGlzLmlzRGVhdGhJbmcpIHJldHVyblxuICAgICAgICB0aGlzLmlzRGVhdGhJbmcgPSB0cnVlO1xuICAgICAgICB0aGlzLm5vd0xpZmVOdW0tLTtcbiAgICAgICAgdGhpcy5zZXRMaWZlR3JvdXAodHJ1ZSlcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImZvbnRDaGFzZS9kZWF0aFwiKS50aGVuKCk7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5VmlicmF0ZSgpO1xuXG4gICAgICAgIGlmICh0aGlzLm5vd0xpZmVOdW0gPT0gMCkge1xuICAgICAgICAgICAgdGhpcy5sZXZlbGJhc2UuZ2FtZVBhdXNlKHRydWUpXG5cbiAgICAgICAgICAgIGxldCBub3dTY2FsZSA9IHRoaXMubm9kZS5zY2FsZTtcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSlcbiAgICAgICAgICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiBub3dTY2FsZSAtIDAuMiwgb3BhY2l0eTogMjU1IH0pXG4gICAgICAgICAgICAgICAgLnRvKDAuMiwgeyBzY2FsZTogbm93U2NhbGUsIG9wYWNpdHk6IDEwMCB9KVxuICAgICAgICAgICAgICAgIC50bygwLjIsIHsgc2NhbGU6IG5vd1NjYWxlIC0gMC4yLCBvcGFjaXR5OiAyNTUgfSlcbiAgICAgICAgICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiBub3dTY2FsZSwgb3BhY2l0eTogMTAwIH0pXG4gICAgICAgICAgICAgICAgLnRvKDAuMiwgeyBzY2FsZTogbm93U2NhbGUsIG9wYWNpdHk6IDI1NSB9KVxuICAgICAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbGJhc2UuTG9zZSgpO1xuXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuc3RhcnQoKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgbGV0IGVuZHNjYWxlOiBudW1iZXIgPSAwO1xuICAgICAgICAgICAgc3dpdGNoICh0aGlzLm5vd0xpZmVOdW0pIHtcbiAgICAgICAgICAgICAgICBjYXNlIDI6IGVuZHNjYWxlID0gMC43NTsgYnJlYWs7XG4gICAgICAgICAgICAgICAgY2FzZSAxOiBlbmRzY2FsZSA9IDAuNTsgYnJlYWs7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGxldCBub3dTY2FsZSA9IHRoaXMubm9kZS5zY2FsZTtcbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSlcbiAgICAgICAgICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiBlbmRzY2FsZSwgb3BhY2l0eTogMjU1IH0pXG4gICAgICAgICAgICAgICAgLnRvKDAuMiwgeyBzY2FsZTogbm93U2NhbGUsIG9wYWNpdHk6IDEwMCB9KVxuICAgICAgICAgICAgICAgIC50bygwLjIsIHsgc2NhbGU6IGVuZHNjYWxlLCBvcGFjaXR5OiAyNTUgfSlcbiAgICAgICAgICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiBub3dTY2FsZSwgb3BhY2l0eTogMTAwIH0pXG4gICAgICAgICAgICAgICAgLnRvKDAuMiwgeyBzY2FsZTogZW5kc2NhbGUsIG9wYWNpdHk6IDI1NSB9KVxuICAgICAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbGJhc2UucGxheVN0b3BNb3ZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5kZWxheSgxKVxuICAgICAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5pc0RlYXRoSW5nID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgIC8vIHRoaXMubGV2ZWxiYXNlLmdhbWVQYXVzZShmYWxzZSlcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5zdGFydCgpXG4gICAgICAgIH1cbiAgICB9XG59Il19