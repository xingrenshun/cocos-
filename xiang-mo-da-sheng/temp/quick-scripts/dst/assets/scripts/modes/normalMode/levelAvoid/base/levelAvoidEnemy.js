
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelAvoid/base/levelAvoidEnemy.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '648d9QrXgpAkoV6lH8rhWxC', 'levelAvoidEnemy');
// scripts/modes/normalMode/levelAvoid/base/levelAvoidEnemy.ts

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
exports.EnemyMoveType = void 0;
var data_control_1 = require("../../../../engines/libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelAvoidEnemy = /** @class */ (function (_super) {
    __extends(levelAvoidEnemy, _super);
    function levelAvoidEnemy() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.scaleLabFontSize = 40;
        _this.player = null;
        _this.moveData = null;
        _this.levelbase = null;
        _this.isMove = false;
        _this.time = 0;
        _this.lab = null;
        _this.targetIndex = 0;
        _this.targetPos = null;
        _this.berziTime = null;
        _this.startBorn = false;
        _this.isBreath = false;
        _this.initScale = null;
        _this.scaleWay = 1;
        _this.targetCall = null;
        _this._scale = 1;
        return _this;
    }
    levelAvoidEnemy_1 = levelAvoidEnemy;
    levelAvoidEnemy.prototype.onLoad = function () {
        this.lab = this.node.getChildByName("lab").getComponent(cc.Label);
    };
    levelAvoidEnemy.prototype.update = function (dt) {
        if (!this.moveData)
            return;
        if (!this.isMove)
            return;
        if (!this.startBorn)
            return;
        if (this.levelbase.isPause)
            return;
        if (this.levelbase.openTips)
            return;
        // this.time += dt;
        // if (this.time < 0.016) return;
        // this.time = 0;
        this.breath();
        switch (this.moveData.moveType) {
            case EnemyMoveType.one:
                var pos = this.node.getPosition().add(this.player.node.getPosition().sub(this.node.getPosition()).normalize().mul(this.moveData.moveSpeed * dt / 0.016));
                this.node.setPosition(pos);
                break;
            case EnemyMoveType.two:
                var postwo = this.node.getPosition().add(this.moveData.moveDirection.mul(this.moveData.moveSpeed * dt / 0.016));
                this.node.setPosition(postwo);
                break;
            case EnemyMoveType.three:
                var mag = this.player.node.getPosition();
                if (Math.abs(mag.y - this.moveData.startPos.y) < this.moveData.attRanglePos.y && Math.abs(mag.x - this.moveData.startPos.x) < this.moveData.attRanglePos.x && !this.player.isDeathIng) {
                    var pos_1 = this.node.getPosition().add(this.player.node.getPosition().sub(this.node.getPosition()).normalize().mul(this.moveData.moveSpeed * dt / 0.016));
                    this.node.setPosition(pos_1);
                }
                else {
                    var startPosMag = this.moveData.startPos.sub(this.node.getPosition());
                    var pos_2 = this.node.getPosition().add(startPosMag.normalize().mul(this.moveData.moveSpeed * dt / 0.016));
                    if (startPosMag.mag() < this.moveData.moveSpeed * dt / 0.016)
                        pos_2 = this.moveData.startPos;
                    this.node.setPosition(pos_2);
                }
                break;
            case EnemyMoveType.four:
                if (this.moveData.targetPos[this.targetIndex] == null)
                    break;
                var targetMag = this.moveData.targetPos[this.targetIndex].sub(this.node.getPosition());
                var targetpos = this.node.getPosition().add(targetMag.normalize().mul(this.moveData.moveSpeed * dt / 0.016));
                if (targetMag.mag() < this.moveData.moveSpeed * dt / 0.016) {
                    targetpos = this.moveData.targetPos[this.targetIndex];
                    this.targetIndex++;
                    if (this.targetIndex >= this.moveData.targetPos.length) {
                        this.targetCall && this.targetCall();
                        // this.targetCall = null;
                        this.targetIndex = 0;
                        break;
                    }
                }
                // console.error(this.node.y,targetpos.x,targetpos.y)
                this.node.setPosition(targetpos);
                break;
            case EnemyMoveType.five:
                if (this.targetPos == null) {
                    this.targetPos = cc.v2(data_control_1.default.getRandNumberOfArrayTwo([this.moveData.rangleV4.x, this.moveData.rangleV4.y]), data_control_1.default.getRandNumberOfArrayTwo([this.moveData.rangleV4.z, this.moveData.rangleV4.w]));
                }
                var fivetargetMag = this.targetPos.sub(this.node.getPosition());
                var fivetargetpos = this.node.getPosition().add(fivetargetMag.normalize().mul(this.moveData.moveSpeed));
                if (fivetargetMag.mag() < this.moveData.moveSpeed) {
                    // fivetargetpos = this.targetPos
                    this.targetPos = cc.v2(data_control_1.default.getRandNumberOfArrayTwo([this.moveData.rangleV4.x, this.moveData.rangleV4.y]), data_control_1.default.getRandNumberOfArrayTwo([this.moveData.rangleV4.z, this.moveData.rangleV4.w]));
                }
                this.node.setPosition(fivetargetpos);
                break;
            case EnemyMoveType.six:
                if (this.berziTime == null)
                    this.berziTime = dt;
                else
                    this.berziTime += dt;
                var targetPos = null;
                if (this.berziTime > this.moveData.beiziTime)
                    targetPos = this.moveData.routePosList[this.moveData.routePosList.length - 1];
                else {
                    targetPos = data_control_1.default.getBerziPos(this.moveData.routePosList, this.berziTime / this.moveData.beiziTime);
                }
                this.node.setPosition(targetPos);
                break;
        }
    };
    levelAvoidEnemy.prototype.init = function (showlab, player, moveData, levelbase, scaleNum, needBornAni) {
        var _this = this;
        if (scaleNum === void 0) { scaleNum = 1; }
        if (needBornAni === void 0) { needBornAni = true; }
        showlab && (this.lab.string = showlab);
        this.levelbase = levelbase;
        this.player = player;
        this.moveData = moveData;
        if (moveData.startPos)
            this.node.setPosition(moveData.startPos);
        // this.scheduleOnce(() => {
        //     this.node.width = this.lab.node.width;
        //     this.node.height = this.lab.node.height;
        //     this.node.getComponent(cc.BoxCollider).size.width = this.node.width
        //     this.node.getComponent(cc.BoxCollider).size.height = this.node.height
        // })
        if (needBornAni) {
            this.scale = 0;
            cc.tween(this.node.getComponent(levelAvoidEnemy_1))
                .to(0.3, { scale: scaleNum })
                .call(function () {
                _this.startBorn = true;
            })
                .start();
            // this.levelbase.scheduleAny(() => {
            //     this.scale += scaleNum / 0.3;
            // })
        }
        else {
            this.scale = scaleNum;
            this.startBorn = true;
            this.scheduleOnce(function () {
                _this.node.width = _this.lab.node.width;
                _this.node.height = _this.lab.node.height;
                _this.node.getComponent(cc.BoxCollider).size.width = _this.node.width - 40;
                _this.node.getComponent(cc.BoxCollider).size.height = _this.node.height - 40;
            });
        }
        this.initScale = scaleNum;
    };
    levelAvoidEnemy.prototype.startAvoid = function (move) {
        if (move === void 0) { move = true; }
        this.isMove = move;
    };
    levelAvoidEnemy.prototype.changeMoveData = function (moveData) {
        this.moveData = moveData;
    };
    levelAvoidEnemy.prototype.setBreath = function () {
        this.isBreath = true;
        // this.breath()
    };
    levelAvoidEnemy.prototype.breath = function () {
        if (!this.isBreath)
            return;
        var minScale = 0.7 * this.initScale;
        var maxScale = 1.3 * this.initScale;
        // this.player.levelbase.scheduleAny(() => {
        if (!this.isBreath)
            return;
        if (this.scale > maxScale) {
            this.scaleWay = -1;
        }
        else if (this.scale < minScale) {
            this.scaleWay = 1;
        }
        this.scale += this.scaleWay * cc.director.getDeltaTime() / 1;
        // })
    };
    levelAvoidEnemy.prototype.setTargetCallBack = function (call, isDelCall) {
        var _this = this;
        if (isDelCall === void 0) { isDelCall = true; }
        this.targetCall = function () {
            call && call();
            if (isDelCall)
                _this.targetCall = null;
        };
    };
    Object.defineProperty(levelAvoidEnemy.prototype, "scale", {
        get: function () {
            return this._scale;
        },
        set: function (v) {
            var _this = this;
            this._scale = v;
            this.lab.fontSize = (this._scale * this.scaleLabFontSize) || 1;
            this.lab.lineHeight = (this._scale * this.scaleLabFontSize) || 1;
            this.scheduleOnce(function () {
                _this.node.width = _this.lab.node.width;
                _this.node.height = _this.lab.node.height;
                _this.node.getComponent(cc.BoxCollider).size.width = _this.node.width - 20;
                _this.node.getComponent(cc.BoxCollider).size.height = _this.node.height - 20;
            });
        },
        enumerable: false,
        configurable: true
    });
    var levelAvoidEnemy_1;
    __decorate([
        property({ displayName: "一倍大小下字体大小" })
    ], levelAvoidEnemy.prototype, "scaleLabFontSize", void 0);
    levelAvoidEnemy = levelAvoidEnemy_1 = __decorate([
        ccclass
    ], levelAvoidEnemy);
    return levelAvoidEnemy;
}(cc.Component));
exports.default = levelAvoidEnemy;
var EnemyMoveType;
(function (EnemyMoveType) {
    /**直线追踪 */
    EnemyMoveType[EnemyMoveType["one"] = 0] = "one";
    /**直行 */
    EnemyMoveType[EnemyMoveType["two"] = 1] = "two";
    /**范围追踪 */
    EnemyMoveType[EnemyMoveType["three"] = 2] = "three";
    /**目标到达 */
    EnemyMoveType[EnemyMoveType["four"] = 3] = "four";
    /**范围内移动 */
    EnemyMoveType[EnemyMoveType["five"] = 4] = "five";
    /**贝塞尔曲线 */
    EnemyMoveType[EnemyMoveType["six"] = 5] = "six";
})(EnemyMoveType = exports.EnemyMoveType || (exports.EnemyMoveType = {}));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsQXZvaWRcXGJhc2VcXGxldmVsQXZvaWRFbmVteS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsc0VBQWlFO0FBSTNELElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQTZDLG1DQUFZO0lBQXpEO1FBQUEscUVBdU1DO1FBck1HLHNCQUFnQixHQUFXLEVBQUUsQ0FBQztRQUN0QixZQUFNLEdBQXFCLElBQUksQ0FBQztRQUNoQyxjQUFRLEdBQWtCLElBQUksQ0FBQTtRQUM5QixlQUFTLEdBQW1CLElBQUksQ0FBQTtRQUN4QyxZQUFNLEdBQVksS0FBSyxDQUFDO1FBQ2hCLFVBQUksR0FBRyxDQUFDLENBQUM7UUFDakIsU0FBRyxHQUFhLElBQUksQ0FBQztRQUlyQixpQkFBVyxHQUFXLENBQUMsQ0FBQztRQUN4QixlQUFTLEdBQVksSUFBSSxDQUFBO1FBMEZ6QixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBQ3pCLGVBQVMsR0FBRyxLQUFLLENBQUM7UUFpRFYsY0FBUSxHQUFZLEtBQUssQ0FBQztRQUMxQixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBS3pCLGNBQVEsR0FBRyxDQUFDLENBQUM7UUFnQmIsZ0JBQVUsR0FBZSxJQUFJLENBQUE7UUFRN0IsWUFBTSxHQUFXLENBQUMsQ0FBQzs7SUFnQi9CLENBQUM7d0JBdk1vQixlQUFlO0lBU2hDLGdDQUFNLEdBQU47UUFDSSxJQUFJLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLEtBQUssQ0FBQyxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUE7SUFDckUsQ0FBQztJQUdTLGdDQUFNLEdBQWhCLFVBQWlCLEVBQVU7UUFDdkIsSUFBSSxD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QUFLLEdBQUcsS0FBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO2dCQUN0QyxLQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFJLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUM7Z0JBQ3hDLEtBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxXQUFXLENBQUMsQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFFLEVBQUUsQ0FBQztnQkFDeEUsS0FBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUUsRUFBRSxDQUFDO1lBQzlFLENBQUMsQ0FBQyxDQUFBO1FBQ04sQ0FBQzs7O09BQUE7O0lBak1EO1FBREMsUUFBUSxDQUFDLEVBQUUsV0FBVyxFQUFFLFdBQVcsRUFBRSxDQUFDOzZEQUNUO0lBRmIsZUFBZTtRQURuQyxPQUFPO09BQ2EsZUFBZSxDQXVNbkM7SUFBRCxzQkFBQztDQXZNRCxBQXVNQyxDQXZNNEMsRUFBRSxDQUFDLFNBQVMsR0F1TXhEO2tCQXZNb0IsZUFBZTtBQThOcEMsSUFBWSxhQWFYO0FBYkQsV0FBWSxhQUFhO0lBQ3JCLFVBQVU7SUFDViwrQ0FBRyxDQUFBO0lBQ0gsUUFBUTtJQUNSLCtDQUFHLENBQUE7SUFDSCxVQUFVO0lBQ1YsbURBQUssQ0FBQTtJQUNMLFVBQVU7SUFDVixpREFBSSxDQUFBO0lBQ0osV0FBVztJQUNYLGlEQUFJLENBQUE7SUFDSixXQUFXO0lBQ1gsK0NBQUcsQ0FBQTtBQUNQLENBQUMsRUFiVyxhQUFhLEdBQWIscUJBQWEsS0FBYixxQkFBYSxRQWF4QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uLy4uLy4uLy4uL2VuZ2luZXMvbGlicy9kYXRhX2NvbnRyb2xcIjtcbmltcG9ydCBsZXZlbEF2b2lkQmFzZSBmcm9tIFwiLi4vbGV2ZWxBdm9pZEJhc2VcIjtcbmltcG9ydCBsZXZlbEF2b2lkUGxheWVyIGZyb20gXCIuL2xldmVsQXZvaWRQbGF5ZXJcIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsQXZvaWRFbmVteSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi5LiA5YCN5aSn5bCP5LiL5a2X5L2T5aSn5bCPXCIgfSlcbiAgICBzY2FsZUxhYkZvbnRTaXplOiBudW1iZXIgPSA0MDtcbiAgICBwcml2YXRlIHBsYXllcjogbGV2ZWxBdm9pZFBsYXllciA9IG51bGw7XG4gICAgcHJpdmF0ZSBtb3ZlRGF0YTogRW5lbXlNb3ZlRGF0YSA9IG51bGxcbiAgICBwcml2YXRlIGxldmVsYmFzZTogbGV2ZWxBdm9pZEJhc2UgPSBudWxsXG4gICAgaXNNb3ZlOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJpdmF0ZSB0aW1lID0gMDtcbiAgICBsYWI6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMubGFiID0gdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwibGFiXCIpLmdldENvbXBvbmVudChjYy5MYWJlbClcbiAgICB9XG4gICAgdGFyZ2V0SW5kZXg6IG51bWJlciA9IDA7XG4gICAgdGFyZ2V0UG9zOiBjYy5WZWMyID0gbnVsbFxuICAgIHByb3RlY3RlZCB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMubW92ZURhdGEpIHJldHVyblxuICAgICAgICBpZiAoIXRoaXMuaXNNb3ZlKSByZXR1cm47XG4gICAgICAgIGlmICghdGhpcy5zdGFydEJvcm4pIHJldHVybjtcbiAgICAgICAgaWYgKHRoaXMubGV2ZWxiYXNlLmlzUGF1c2UpIHJldHVybjtcbiAgICAgICAgaWYgKHRoaXMubGV2ZWxiYXNlLm9wZW5UaXBzKSByZXR1cm47XG4gICAgICAgIC8vIHRoaXMudGltZSArPSBkdDtcbiAgICAgICAgLy8gaWYgKHRoaXMudGltZSA8IDAuMDE2KSByZXR1cm47XG5cbiAgICAgICAgLy8gdGhpcy50aW1lID0gMDtcbiAgICAgICAgdGhpcy5icmVhdGgoKVxuICAgICAgICBzd2l0Y2ggKHRoaXMubW92ZURhdGEubW92ZVR5cGUpIHtcbiAgICAgICAgICAgIGNhc2UgRW5lbXlNb3ZlVHlwZS5vbmU6XG4gICAgICAgICAgICAgICAgbGV0IHBvcyA9IHRoaXMubm9kZS5nZXRQb3NpdGlvbigpLmFkZCh0aGlzLnBsYXllci5ub2RlLmdldFBvc2l0aW9uKCkuc3ViKHRoaXMubm9kZS5nZXRQb3NpdGlvbigpKS5ub3JtYWxpemUoKS5tdWwodGhpcy5tb3ZlRGF0YS5tb3ZlU3BlZWQgKiBkdCAvIDAuMDE2KSlcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24ocG9zKVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBFbmVteU1vdmVUeXBlLnR3bzpcbiAgICAgICAgICAgICAgICBsZXQgcG9zdHdvID0gdGhpcy5ub2RlLmdldFBvc2l0aW9uKCkuYWRkKHRoaXMubW92ZURhdGEubW92ZURpcmVjdGlvbi5tdWwodGhpcy5tb3ZlRGF0YS5tb3ZlU3BlZWQgKiBkdCAvIDAuMDE2KSlcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24ocG9zdHdvKVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBFbmVteU1vdmVUeXBlLnRocmVlOlxuICAgICAgICAgICAgICAgIGxldCBtYWcgPSB0aGlzLnBsYXllci5ub2RlLmdldFBvc2l0aW9uKClcblxuICAgICAgICAgICAgICAgIGlmIChNYXRoLmFicyhtYWcueSAtIHRoaXMubW92ZURhdGEuc3RhcnRQb3MueSkgPCB0aGlzLm1vdmVEYXRhLmF0dFJhbmdsZVBvcy55ICYmIE1hdGguYWJzKG1hZy54IC0gdGhpcy5tb3ZlRGF0YS5zdGFydFBvcy54KSA8IHRoaXMubW92ZURhdGEuYXR0UmFuZ2xlUG9zLnggJiYgIXRoaXMucGxheWVyLmlzRGVhdGhJbmcpIHtcblxuICAgICAgICAgICAgICAgICAgICBsZXQgcG9zID0gdGhpcy5ub2RlLmdldFBvc2l0aW9uKCkuYWRkKHRoaXMucGxheWVyLm5vZGUuZ2V0UG9zaXRpb24oKS5zdWIodGhpcy5ub2RlLmdldFBvc2l0aW9uKCkpLm5vcm1hbGl6ZSgpLm11bCh0aGlzLm1vdmVEYXRhLm1vdmVTcGVlZCAqIGR0IC8gMC4wMTYpKVxuICAgICAgICAgICAgICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24ocG9zKVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBzdGFydFBvc01hZyA9IHRoaXMubW92ZURhdGEuc3RhcnRQb3Muc3ViKHRoaXMubm9kZS5nZXRQb3NpdGlvbigpKVxuICAgICAgICAgICAgICAgICAgICBsZXQgcG9zID0gdGhpcy5ub2RlLmdldFBvc2l0aW9uKCkuYWRkKHN0YXJ0UG9zTWFnLm5vcm1hbGl6ZSgpLm11bCh0aGlzLm1vdmVEYXRhLm1vdmVTcGVlZCAqIGR0IC8gMC4wMTYpKVxuXG4gICAgICAgICAgICAgICAgICAgIGlmIChzdGFydFBvc01hZy5tYWcoKSA8IHRoaXMubW92ZURhdGEubW92ZVNwZWVkICogZHQgLyAwLjAxNikgcG9zID0gdGhpcy5tb3ZlRGF0YS5zdGFydFBvc1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24ocG9zKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSBFbmVteU1vdmVUeXBlLmZvdXI6XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMubW92ZURhdGEudGFyZ2V0UG9zW3RoaXMudGFyZ2V0SW5kZXhdID09IG51bGwpIGJyZWFrO1xuICAgICAgICAgICAgICAgIGxldCB0YXJnZXRNYWcgPSB0aGlzLm1vdmVEYXRhLnRhcmdldFBvc1t0aGlzLnRhcmdldEluZGV4XS5zdWIodGhpcy5ub2RlLmdldFBvc2l0aW9uKCkpXG4gICAgICAgICAgICAgICAgbGV0IHRhcmdldHBvcyA9IHRoaXMubm9kZS5nZXRQb3NpdGlvbigpLmFkZCh0YXJnZXRNYWcubm9ybWFsaXplKCkubXVsKHRoaXMubW92ZURhdGEubW92ZVNwZWVkICogZHQgLyAwLjAxNikpXG5cbiAgICAgICAgICAgICAgICBpZiAodGFyZ2V0TWFnLm1hZygpIDwgdGhpcy5tb3ZlRGF0YS5tb3ZlU3BlZWQgKiBkdCAvIDAuMDE2KSB7XG4gICAgICAgICAgICAgICAgICAgIHRhcmdldHBvcyA9IHRoaXMubW92ZURhdGEudGFyZ2V0UG9zW3RoaXMudGFyZ2V0SW5kZXhdXG4gICAgICAgICAgICAgICAgICAgIHRoaXMudGFyZ2V0SW5kZXgrKztcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMudGFyZ2V0SW5kZXggPj0gdGhpcy5tb3ZlRGF0YS50YXJnZXRQb3MubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnRhcmdldENhbGwgJiYgdGhpcy50YXJnZXRDYWxsKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyB0aGlzLnRhcmdldENhbGwgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy50YXJnZXRJbmRleCA9IDBcbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUuZXJyb3IodGhpcy5ub2RlLnksdGFyZ2V0cG9zLngsdGFyZ2V0cG9zLnkpXG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKHRhcmdldHBvcylcblxuICAgICAgICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgICAgICBjYXNlIEVuZW15TW92ZVR5cGUuZml2ZTpcbiAgICAgICAgICAgICAgICBpZiAodGhpcy50YXJnZXRQb3MgPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnRhcmdldFBvcyA9IGNjLnYyKFxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFt0aGlzLm1vdmVEYXRhLnJhbmdsZVY0LngsIHRoaXMubW92ZURhdGEucmFuZ2xlVjQueV0pLFxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFt0aGlzLm1vdmVEYXRhLnJhbmdsZVY0LnosIHRoaXMubW92ZURhdGEucmFuZ2xlVjQud10pXG4gICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGV0IGZpdmV0YXJnZXRNYWcgPSB0aGlzLnRhcmdldFBvcy5zdWIodGhpcy5ub2RlLmdldFBvc2l0aW9uKCkpXG4gICAgICAgICAgICAgICAgbGV0IGZpdmV0YXJnZXRwb3MgPSB0aGlzLm5vZGUuZ2V0UG9zaXRpb24oKS5hZGQoZml2ZXRhcmdldE1hZy5ub3JtYWxpemUoKS5tdWwodGhpcy5tb3ZlRGF0YS5tb3ZlU3BlZWQpKVxuXG4gICAgICAgICAgICAgICAgaWYgKGZpdmV0YXJnZXRNYWcubWFnKCkgPCB0aGlzLm1vdmVEYXRhLm1vdmVTcGVlZCkge1xuICAgICAgICAgICAgICAgICAgICAvLyBmaXZldGFyZ2V0cG9zID0gdGhpcy50YXJnZXRQb3NcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50YXJnZXRQb3MgPSBjYy52MihcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbdGhpcy5tb3ZlRGF0YS5yYW5nbGVWNC54LCB0aGlzLm1vdmVEYXRhLnJhbmdsZVY0LnldKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbdGhpcy5tb3ZlRGF0YS5yYW5nbGVWNC56LCB0aGlzLm1vdmVEYXRhLnJhbmdsZVY0LnddKVxuICAgICAgICAgICAgICAgICAgICApXG5cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKGZpdmV0YXJnZXRwb3MpXG5cbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgRW5lbXlNb3ZlVHlwZS5zaXg6XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuYmVyemlUaW1lID09IG51bGwpIHRoaXMuYmVyemlUaW1lID0gZHQ7XG4gICAgICAgICAgICAgICAgZWxzZSB0aGlzLmJlcnppVGltZSArPSBkdDtcbiAgICAgICAgICAgICAgICBsZXQgdGFyZ2V0UG9zOiBjYy5WZWMyID0gbnVsbFxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmJlcnppVGltZSA+IHRoaXMubW92ZURhdGEuYmVpemlUaW1lKSB0YXJnZXRQb3MgPSB0aGlzLm1vdmVEYXRhLnJvdXRlUG9zTGlzdFt0aGlzLm1vdmVEYXRhLnJvdXRlUG9zTGlzdC5sZW5ndGggLSAxXTtcbiAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGFyZ2V0UG9zID0gZGF0YV9jb250cm9sLmdldEJlcnppUG9zKHRoaXMubW92ZURhdGEucm91dGVQb3NMaXN0LCB0aGlzLmJlcnppVGltZSAvIHRoaXMubW92ZURhdGEuYmVpemlUaW1lKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24odGFyZ2V0UG9zKVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgfVxuICAgIGJlcnppVGltZTogbnVtYmVyID0gbnVsbDtcbiAgICBzdGFydEJvcm4gPSBmYWxzZTtcbiAgICBwdWJsaWMgaW5pdChzaG93bGFiOiBzdHJpbmcsIHBsYXllcjogbGV2ZWxBdm9pZFBsYXllciwgbW92ZURhdGE6IEVuZW15TW92ZURhdGEsIGxldmVsYmFzZTogbGV2ZWxBdm9pZEJhc2UsIHNjYWxlTnVtOiBudW1iZXIgPSAxLCBuZWVkQm9ybkFuaTogYm9vbGVhbiA9IHRydWUpIHtcbiAgICAgICAgc2hvd2xhYiAmJiAodGhpcy5sYWIuc3RyaW5nID0gc2hvd2xhYik7XG4gICAgICAgIHRoaXMubGV2ZWxiYXNlID0gbGV2ZWxiYXNlO1xuICAgICAgICB0aGlzLnBsYXllciA9IHBsYXllcjtcbiAgICAgICAgdGhpcy5tb3ZlRGF0YSA9IG1vdmVEYXRhO1xuICAgICAgICBpZiAobW92ZURhdGEuc3RhcnRQb3MpIHRoaXMubm9kZS5zZXRQb3NpdGlvbihtb3ZlRGF0YS5zdGFydFBvcylcblxuICAgICAgICAvLyB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgIC8vICAgICB0aGlzLm5vZGUud2lkdGggPSB0aGlzLmxhYi5ub2RlLndpZHRoO1xuICAgICAgICAvLyAgICAgdGhpcy5ub2RlLmhlaWdodCA9IHRoaXMubGFiLm5vZGUuaGVpZ2h0O1xuICAgICAgICAvLyAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Cb3hDb2xsaWRlcikuc2l6ZS53aWR0aCA9IHRoaXMubm9kZS53aWR0aFxuICAgICAgICAvLyAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Cb3hDb2xsaWRlcikuc2l6ZS5oZWlnaHQgPSB0aGlzLm5vZGUuaGVpZ2h0XG4gICAgICAgIC8vIH0pXG4gICAgICAgIGlmIChuZWVkQm9ybkFuaSkge1xuICAgICAgICAgICAgdGhpcy5zY2FsZSA9IDA7XG5cbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZS5nZXRDb21wb25lbnQobGV2ZWxBdm9pZEVuZW15KSlcbiAgICAgICAgICAgICAgICAudG8oMC4zLCB7IHNjYWxlOiBzY2FsZU51bSB9KVxuICAgICAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zdGFydEJvcm4gPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgLnN0YXJ0KClcblxuXG4gICAgICAgICAgICAvLyB0aGlzLmxldmVsYmFzZS5zY2hlZHVsZUFueSgoKSA9PiB7XG4gICAgICAgICAgICAvLyAgICAgdGhpcy5zY2FsZSArPSBzY2FsZU51bSAvIDAuMztcblxuICAgICAgICAgICAgLy8gfSlcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc2NhbGUgPSBzY2FsZU51bTtcbiAgICAgICAgICAgIHRoaXMuc3RhcnRCb3JuID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUud2lkdGggPSB0aGlzLmxhYi5ub2RlLndpZHRoO1xuICAgICAgICAgICAgICAgIHRoaXMubm9kZS5oZWlnaHQgPSB0aGlzLmxhYi5ub2RlLmhlaWdodDtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KGNjLkJveENvbGxpZGVyKS5zaXplLndpZHRoID0gdGhpcy5ub2RlLndpZHRoIC0gNDA7XG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Cb3hDb2xsaWRlcikuc2l6ZS5oZWlnaHQgPSB0aGlzLm5vZGUuaGVpZ2h0IC0gNDA7XG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5pbml0U2NhbGUgPSBzY2FsZU51bTtcbiAgICB9XG4gICAgcHVibGljIHN0YXJ0QXZvaWQobW92ZTogYm9vbGVhbiA9IHRydWUpIHtcbiAgICAgICAgdGhpcy5pc01vdmUgPSBtb3ZlO1xuICAgIH1cblxuICAgIHB1YmxpYyBjaGFuZ2VNb3ZlRGF0YShtb3ZlRGF0YTogRW5lbXlNb3ZlRGF0YSkge1xuICAgICAgICB0aGlzLm1vdmVEYXRhID0gbW92ZURhdGE7XG4gICAgfVxuICAgIHByaXZhdGUgaXNCcmVhdGg6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBwcml2YXRlIGluaXRTY2FsZTogbnVtYmVyID0gbnVsbDtcbiAgICBwdWJsaWMgc2V0QnJlYXRoKCkge1xuICAgICAgICB0aGlzLmlzQnJlYXRoID0gdHJ1ZTtcbiAgICAgICAgLy8gdGhpcy5icmVhdGgoKVxuICAgIH1cbiAgICBwcml2YXRlIHNjYWxlV2F5ID0gMTtcbiAgICBwcml2YXRlIGJyZWF0aCgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmlzQnJlYXRoKSByZXR1cm47XG4gICAgICAgIGxldCBtaW5TY2FsZSA9IDAuNyAqIHRoaXMuaW5pdFNjYWxlO1xuICAgICAgICBsZXQgbWF4U2NhbGUgPSAxLjMgKiB0aGlzLmluaXRTY2FsZTtcbiAgICAgICAgLy8gdGhpcy5wbGF5ZXIubGV2ZWxiYXNlLnNjaGVkdWxlQW55KCgpID0+IHtcbiAgICAgICAgaWYgKCF0aGlzLmlzQnJlYXRoKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLnNjYWxlID4gbWF4U2NhbGUpIHtcbiAgICAgICAgICAgIHRoaXMuc2NhbGVXYXkgPSAtMTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh0aGlzLnNjYWxlIDwgbWluU2NhbGUpIHtcbiAgICAgICAgICAgIHRoaXMuc2NhbGVXYXkgPSAxO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2NhbGUgKz0gdGhpcy5zY2FsZVdheSAqIGNjLmRpcmVjdG9yLmdldERlbHRhVGltZSgpIC8gMTtcbiAgICAgICAgLy8gfSlcbiAgICB9XG4gICAgcHJpdmF0ZSB0YXJnZXRDYWxsOiAoKSA9PiB2b2lkID0gbnVsbFxuICAgIHB1YmxpYyBzZXRUYXJnZXRDYWxsQmFjayhjYWxsOiAoKSA9PiB2b2lkLCBpc0RlbENhbGw6IGJvb2xlYW4gPSB0cnVlKSB7XG4gICAgICAgIHRoaXMudGFyZ2V0Q2FsbCA9ICgpID0+IHtcbiAgICAgICAgICAgIGNhbGwgJiYgY2FsbCgpXG4gICAgICAgICAgICBpZiAoaXNEZWxDYWxsKSB0aGlzLnRhcmdldENhbGwgPSBudWxsO1xuICAgICAgICB9O1xuICAgIH1cblxuICAgIHByaXZhdGUgX3NjYWxlOiBudW1iZXIgPSAxO1xuICAgIHNldCBzY2FsZSh2OiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5fc2NhbGUgPSB2O1xuXG4gICAgICAgIHRoaXMubGFiLmZvbnRTaXplID0gKHRoaXMuX3NjYWxlICogdGhpcy5zY2FsZUxhYkZvbnRTaXplKSB8fCAxO1xuICAgICAgICB0aGlzLmxhYi5saW5lSGVpZ2h0ID0gKHRoaXMuX3NjYWxlICogdGhpcy5zY2FsZUxhYkZvbnRTaXplKSB8fCAxO1xuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm5vZGUud2lkdGggPSB0aGlzLmxhYi5ub2RlLndpZHRoO1xuICAgICAgICAgICAgdGhpcy5ub2RlLmhlaWdodCA9IHRoaXMubGFiLm5vZGUuaGVpZ2h0O1xuICAgICAgICAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Cb3hDb2xsaWRlcikuc2l6ZS53aWR0aCA9IHRoaXMubm9kZS53aWR0aCAtMjA7XG4gICAgICAgICAgICB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KGNjLkJveENvbGxpZGVyKS5zaXplLmhlaWdodCA9IHRoaXMubm9kZS5oZWlnaHQgLTIwO1xuICAgICAgICB9KVxuICAgIH1cbiAgICBnZXQgc2NhbGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2FsZTtcbiAgICB9XG59XG5leHBvcnQgaW50ZXJmYWNlIEVuZW15TW92ZURhdGEge1xuICAgIC8qKuenu+WKqOaWueW8jyAqL1xuICAgIG1vdmVUeXBlOiBFbmVteU1vdmVUeXBlLFxuICAgIC8qKuenu+WKqOmAn+W6piAqL1xuICAgIG1vdmVTcGVlZDogbnVtYmVyLFxuICAgIC8qKuWIneWni+S9jee9riAqL1xuICAgIHN0YXJ0UG9zOiBjYy5WZWMyLFxuICAgIC8qKuW9k+WJjeenu+WKqOaWueW8j+S4uuebtOihjOaXtiDnp7vliqjmlrnlkJEgKi9cbiAgICBtb3ZlRGlyZWN0aW9uPzogY2MuVmVjMlxuICAgIC8qKuW9k+WJjeenu+WKqOaWueW8j+S4uuiMg+WbtOi/vei4quaXtiDliKTmlq3ojIPlm7Qg5Zyo5qiq5Z2Q5qCH6Lef57q15Z2Q5qCH55u46Led5Zyo5q2k5Yy66Ze05pe2IOOAkOS7peiHqui6q+S4uumVv+aWueW9ouiMg+WbtOWGheOAkSovXG4gICAgYXR0UmFuZ2xlUG9zPzogY2MuVmVjMlxuICAgIC8qKuW9k+WJjeenu+WKqOaWueW8j+S4uuebruagh+WIsOi+vuaXtiDnm67moIfkvY3nva4gKi9cbiAgICB0YXJnZXRQb3M/OiBjYy5WZWMyW11cblxuICAgIC8qKuW9k+WJjeenu+WKqOaWueW8j+S4uuiMg+WbtOWGhemaj+acuuenu+WKqCDpmo/mnLrojIPlm7QgKi9cbiAgICByYW5nbGVWND86IGNjLlZlYzRcblxuICAgIC8qKuW9k+WJjeenu+WKqOaWueW8j+S4uui0neWhnuWwlOabsue6v+aXtiDotbfkuK3nu4jkuInkuKrngrkgKi9cbiAgICByb3V0ZVBvc0xpc3Q/OiBjYy5WZWMyW11cbiAgICAvKirlvZPliY3np7vliqjmlrnlvI/kuLrotJ3loZ7lsJTmm7Lnur/ml7Yg5oC756e75Yqo5pe26Ze0ICovXG4gICAgYmVpemlUaW1lPzogbnVtYmVyXG59XG5leHBvcnQgZW51bSBFbmVteU1vdmVUeXBlIHtcbiAgICAvKirnm7Tnur/ov73ouKogKi9cbiAgICBvbmUsXG4gICAgLyoq55u06KGMICovXG4gICAgdHdvLFxuICAgIC8qKuiMg+WbtOi/vei4qiAqL1xuICAgIHRocmVlLFxuICAgIC8qKuebruagh+WIsOi+viAqL1xuICAgIGZvdXIsXG4gICAgLyoq6IyD5Zu05YaF56e75YqoICovXG4gICAgZml2ZSxcbiAgICAvKirotJ3loZ7lsJTmm7Lnur8gKi9cbiAgICBzaXhcbn0iXX0=