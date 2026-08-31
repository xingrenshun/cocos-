
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1b254C1aPVGwab2cFAfGHGk', 'LevelLianXian_1');
// scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1.ts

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
var comSpSkeleton_1 = require("../../../../engines/components/comSpSkeleton");
var gameEngine_1 = require("../../../../engines/gameEngine");
var LevelBase_1 = require("../../../../Game/Base/LevelBase");
var LevelLianXian_1Item_1 = require("./LevelLianXian_1Item");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var LevelLianXian_1 = /** @class */ (function (_super) {
    __extends(LevelLianXian_1, _super);
    function LevelLianXian_1() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /** 当前选中的节点 */
        _this.currentSelectNode = null;
        /** 之后选中的节点 */
        _this.afterSelectNode = null;
        /** 当前成功答对的数量 */
        _this.currentYesNum = 0;
        /** 控制画板相应（删除之前的) */
        _this.cishuNum = 1;
        /** 计时 */
        _this.time = 60;
        /** 计时器--计时的 */
        _this.timeDT = 0;
        /** 是否开始计时 */
        _this.isStartTime = false;
        _this.isPlaySound = false;
        _this.errorSubTimeNum = 5;
        /** 画布组件 */
        _this.ctx1 = null;
        /** 计时Label */
        _this.timeLabel = null;
        /** */
        _this.countDownLabel = null;
        /** 画板--用于连续显示直线 */
        _this.DrawingBoard = null;
        /** 画板--用于存储 */
        _this.DrawingBoard1 = null;
        _this.sounds = [];
        _this.leftNode = null;
        _this.rightNode = null;
        _this.isCountDown = true;
        _this.needCount = 8;
        _this.levelName = "";
        _this.isPlaySoundNode = null;
        _this.soundId = null;
        _this.allPointPath = [];
        /** 连线成功之后还能不能继续点击item */
        _this.itemVaildIsClick = true;
        _this.timeDaoJiShi = 5;
        _this.canTouch = true;
        _this.allCheckDone = false;
        return _this;
    }
    /**
     * 添加一个路径点
     */
    LevelLianXian_1.prototype.addOnePointPath = function (Point) {
        this.allPointPath.push(Point);
        // console.log(this.allPointPath,">>>>>>>>>>>>>>>>")
    };
    /**
     * 移除一个路径点
     */
    LevelLianXian_1.prototype.removeOnePointPath = function (point) {
        if (!point)
            return;
        var index = this.checkOnePointInIndex(point);
        // console.log(index,"index????")
        if (index > -1) {
            this.allPointPath.splice(index, 1);
        }
    };
    /**
     * 获取路径点在数组中的索引
     */
    LevelLianXian_1.prototype.checkOnePointInIndex = function (point) {
        return this.allPointPath.findIndex(function (wayPoint) {
            return point.startNode.uuid == wayPoint.startNode.uuid && point.endNode.uuid == wayPoint.endNode.uuid;
        });
    };
    /**
     * 重绘所有路径点
     */
    LevelLianXian_1.prototype.redrawAllPointPath = function () {
        var graphics = this.DrawingBoard1.getComponent(cc.Graphics);
        graphics.clear();
        for (var i = 0; i < this.allPointPath.length; i++) {
            var pointPath = this.allPointPath[i];
            graphics.strokeColor = pointPath.color;
            var startVec = pointPath.startNode.getComponent(LevelLianXian_1Item_1.default).getNodePos(pointPath.startNode);
            var endVec = pointPath.startNode.getComponent(LevelLianXian_1Item_1.default).getNodePos(pointPath.endNode);
            graphics.moveTo(startVec.x, startVec.y);
            graphics.lineTo(endVec.x, endVec.y);
            graphics.stroke();
        }
    };
    LevelLianXian_1.prototype.onLoad = function () {
        _super.prototype.onLoad.call(this);
        gameEngine_1.default.getManagers().soundMgr.loadSoundBundle(this.levelName);
    };
    LevelLianXian_1.prototype.start = function () {
        _super.prototype.start.call(this);
        this.init();
    };
    LevelLianXian_1.prototype.init = function () {
        this.timeLabel.getComponent(cc.Label).string = "" + this.time;
        this.ctx1 = this.DrawingBoard.getComponent(cc.Graphics);
        this.currentSelectNode = null;
        this.afterSelectNode = null;
        this.timeLabel.active = this.isCountDown;
        this.countDownLabel.active = this.isCountDown;
    };
    LevelLianXian_1.prototype.pauseGame = function () {
        this.isStartTime = false;
        if (this.isPlaySoundNode) {
            cc.audioEngine.pauseAllEffects();
            this.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).isStartSoundTime = false;
            this.isPlaySoundNode.getChildByName("BoFang").getComponent(comSpSkeleton_1.default).timeScale = 0;
        }
    };
    LevelLianXian_1.prototype.resumeGame = function () {
        this.isStartTime = true;
        if (this.isPlaySoundNode) {
            cc.audioEngine.resumeAllEffects();
            this.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).isStartSoundTime = true;
            this.isPlaySoundNode.getChildByName("BoFang").getComponent(comSpSkeleton_1.default).timeScale = 1;
        }
    };
    LevelLianXian_1.prototype.touchScene = function (e) {
        var pos = e.getLocation();
        pos = this.node.convertToNodeSpaceAR(pos);
        //    let node = cc.instantiate(this.md);
        //    mainRoot.UIRoot.addChild(node);
        //    node.setPosition(pos);
        //    node.getComponent(comSpSkeleton).playAnimation("animation").start(false).onComplete(1, () => {
        //        node.removeFromParent();
        //    });
    };
    LevelLianXian_1.prototype.stopSound = function () {
        if (this.soundId != null) {
            gameEngine_1.managers().soundMgr.stopSound(this.soundId);
            this.soundId = null;
            this.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).init();
            this.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).stopSoundAni();
            this.isPlaySoundNode = null;
        }
    };
    LevelLianXian_1.prototype.update = function (dt) {
        if (!this.isCountDown)
            return;
        if (this.isStartTime) {
            if (this.allCheckDone)
                return;
            this.timeDT += dt;
            if (this.timeDT >= 1) {
                this.time--;
                this.timeDT = 0;
                this.timeLabel.getComponent(cc.Label).string = "" + this.time;
                if (this.time <= this.timeDaoJiShi && !this.isPlaySoundNode) {
                    gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/daojishi");
                }
            }
            if (this.time <= 0) {
                this.isStartTime = false;
                this.isPlaySound = true;
                this.Lose(3);
            }
        }
    };
    //    Lose(time?: number) {
    //        if (this.hadEnd) { return; }
    //        this.hadEnd = true;
    //        let delayTime: number = 2;
    //        if (time) {
    //            delayTime = time;
    //        }
    //        managers().soundMgr.stopAllSound();
    //        this.timeLabel.getComponent(cc.Label).string ="0";
    //        managers().soundMgr.playSound('mainSound/zaojulose');
    //        // this.ShowObj("Xz_Cw", (node: cc.Node) => {
    //        //     if(position)
    //        //         node.setPosition(position);
    //        // });
    //        this.scheduleOnce(() => {
    //            managers().soundMgr.playSound('mainSound/inLevel');
    //            // let losePrams: ILosePagePrams = {
    //            //     mode: this.m_mode,
    //            //     loseText: this.levelInfo.loseText,
    //            //     tips: this.levelInfo.tips,
    //            //     index: this.levelInfo.level
    //            // };
    //            // mainRoot.UISystem.OpenPage(PAGE.LOSEPAGE, losePrams);
    //            mainRoot.LevelSystem.LoadLevel(mainRoot.LevelSystem.GetSignleLevelInfo(this.m_mode).bundleName, this.m_mode);
    //            mainRoot.UISystem.CloseAllPage();
    //        }, delayTime);
    //    }
    LevelLianXian_1.prototype.errorSubTime = function () {
        if (this.isCountDown) {
            var afterNode = this.afterSelectNode;
            var pos = afterNode.convertToWorldSpaceAR(cc.v2());
            var node_1 = cc.instantiate(this.timeLabel);
            node_1.name = "lb";
            node_1.setParent(this.timeLabel.parent);
            node_1.setPosition(this.timeLabel.parent.convertToNodeSpaceAR(pos));
            var rotation = afterNode.getComponent(LevelLianXian_1Item_1.default).nodeRotation;
            var width = -afterNode.getChildByName("bg").width / 2;
            switch (rotation) {
                case 0: {
                    width = Math.abs(width);
                    break;
                }
            }
            node_1.x += width;
            this.time -= this.errorSubTimeNum;
            node_1.y += 25;
            node_1.getComponent(cc.Label).string = "-" + this.errorSubTimeNum;
            if (this.time <= 0) {
                this.timeLabel.getComponent(cc.Label).string = "0";
            }
            var speed = 1000;
            var time = node_1.getPosition().mag() / speed;
            // console.log(node.getPosition().mag(),speed,time,">>>>>>>>>>>>")
            cc.tween(node_1).by(0.5, { y: 20 }).call(function () {
                node_1.destroy();
                node_1.removeFromParent();
            }).start();
        }
    };
    LevelLianXian_1.prototype.checkWin = function () {
        /** 判断当前答对的数量 达到目标时 调用胜利方法 */
        var leftNodes = this.leftNode.children;
        for (var i = 0; i < leftNodes.length; i++) {
            var n = leftNodes[i];
            if (!n.getComponent(LevelLianXian_1Item_1.default).currentWayPoint) {
                return;
            }
        }
        this.canTouch = false;
        this.Win(2);
        this.isStartTime = false;
        this.isPlaySound = true;
        if (this.currentYesNum >= this.needCount) {
        }
    };
    LevelLianXian_1.prototype.isAllCheckDone = function () {
        var allDone = true;
        var leftNodes = this.leftNode.children;
        for (var i = 0; i < leftNodes.length; i++) {
            var n = leftNodes[i];
            if (!n.getComponent(LevelLianXian_1Item_1.default).currentWayPoint) {
                allDone = false;
            }
        }
        this.allCheckDone = allDone;
    };
    LevelLianXian_1.prototype.binGoAni = function (num) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
    };
    __decorate([
        property({ tooltip: "倒计时" })
    ], LevelLianXian_1.prototype, "time", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "计时Label" })
    ], LevelLianXian_1.prototype, "timeLabel", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "倒计时文本" })
    ], LevelLianXian_1.prototype, "countDownLabel", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "画板-DrawingBoard" })
    ], LevelLianXian_1.prototype, "DrawingBoard", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "画板-DrawingBoard1" })
    ], LevelLianXian_1.prototype, "DrawingBoard1", void 0);
    __decorate([
        property({ type: cc.String })
    ], LevelLianXian_1.prototype, "sounds", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "左边节点" })
    ], LevelLianXian_1.prototype, "leftNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "右边节点" })
    ], LevelLianXian_1.prototype, "rightNode", void 0);
    __decorate([
        property({ displayName: '是否有倒计时' })
    ], LevelLianXian_1.prototype, "isCountDown", void 0);
    __decorate([
        property()
    ], LevelLianXian_1.prototype, "needCount", void 0);
    __decorate([
        property()
    ], LevelLianXian_1.prototype, "levelName", void 0);
    __decorate([
        property()
    ], LevelLianXian_1.prototype, "itemVaildIsClick", void 0);
    LevelLianXian_1 = __decorate([
        ccclass
    ], LevelLianXian_1);
    return LevelLianXian_1;
}(LevelBase_1.default));
exports.default = LevelLianXian_1;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsTGlhblhpYW5cXGJhc2VcXExldmVsTGlhblhpYW5fMS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSw4RUFBeUU7QUFDekUsNkRBQWdFO0FBQ2hFLDZEQUE4RDtBQUU5RCw2REFBd0Q7QUFFbEQsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFTNUM7SUFBNkMsbUNBQWU7SUFBNUQ7UUFBQSxxRUErUkM7UUE5UkcsY0FBYztRQUNkLHVCQUFpQixHQUFZLElBQUksQ0FBQztRQUNsQyxjQUFjO1FBQ2QscUJBQWUsR0FBWSxJQUFJLENBQUM7UUFDaEMsZ0JBQWdCO1FBQ2hCLG1CQUFhLEdBQUcsQ0FBQyxDQUFDO1FBRWxCLG9CQUFvQjtRQUNwQixjQUFRLEdBQUcsQ0FBQyxDQUFDO1FBRWIsQUFDQSxTQURTO1FBQ1QsVUFBSSxHQUFXLEVBQUUsQ0FBQztRQUNsQixlQUFlO1FBQ2YsWUFBTSxHQUFHLENBQUMsQ0FBQztRQUNYLGFBQWE7UUFDYixpQkFBVyxHQUFZLEtBQUssQ0FBQztRQUM3QixpQkFBVyxHQUFZLEtBQUssQ0FBQztRQUU3QixxQkFBZSxHQUFXLENBQUMsQ0FBQztRQUU1QixXQUFXO1FBQ1gsVUFBSSxHQUFnQixJQUFJLENBQUM7UUFFekIsY0FBYztRQUVkLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFDMUIsTUFBTTtRQUVOLG9CQUFjLEdBQVksSUFBSSxDQUFDO1FBQy9CLG1CQUFtQjtRQUVuQixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUM3QixlQUFlO1FBRWYsbUJBQWEsR0FBWSxJQUFJLENBQUM7UUFHOUIsWUFBTSxHQUFhLEVBQUUsQ0FBQztRQUd0QixjQUFRLEdBQVksSUFBSSxDQUFDO1FBRXpCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFHMUIsaUJBQVcsR0FBWSxJQUFJLENBQUM7UUFHNUIsZUFBUyxHQUFXLENBQUMsQ0FBQztRQUd0QixlQUFTLEdBQVcsRUFBRSxDQUFDO1FBRXZCLHFCQUFlLEdBQVksSUFBSSxDQUFDO1FBRWhDLGFBQU8sR0FBVyxJQUFJLENBQUM7UUFFdkIsa0JBQVksR0FBdUIsRUFBRSxDQUFDO1FBRXRDLHlCQUF5QjtRQUV6QixzQkFBZ0IsR0FBWSxJQUFJLENBQUM7UUF5R2pDLGtCQUFZLEdBQVcsQ0FBQyxDQUFDO1FBb0Z6QixjQUFRLEdBQVcsSUFBSSxDQUFDO1FBa0J4QixrQkFBWSxHQUFXLEtBQUssQ0FBQzs7SUFrQmpDLENBQUM7SUEvTkc7O09BRUc7SUFDSCx5Q0FBZSxHQUFmLFVBQWdCLEtBQXVCO1FBQ25DLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQzlCLG9EQUFvRDtJQUN4RCxDQUFDO0lBRUQ7O09BRUc7SUFDSCw0Q0FBa0IsR0FBbEIsVUFBbUIsS0FBdUI7UUFDdEMsSUFBSSxDQUFDLEtBQUs7WUFBRSxPQUFPO1FBQ25CLElBQUksS0FBSyxHQUFHLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUM3QyxpQ0FBaUM7UUFDakMsSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFDLEVBQUU7WUFDWixJQUFJLENBQUMsWUFBWSxDQUFDLE1BQU0sQ0FBQyxLQUFLLEVBQUUsQ0FBQyxDQUFDLENBQUM7U0FDdEM7SUFDTCxDQUFDO0lBRUQ7O09BRUc7SUFDSCw4Q0FBb0IsR0FBcEIsVUFBcUIsS0FBdUI7UUFDeEMsT0FBTyxJQUFJLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxVQUFDLFFBQTBCO1lBQzFELE9BQU8sS0FBSyxDQUFDLFNBQVMsQ0FBQyxJQUFJLElBQUksUUFBUSxDQUFDLFNBQVMsQ0FBQyxJQUFJLElBQUksS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLElBQUksUUFBUSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUM7UUFDMUcsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBRUQ7O09BRUc7SUFDSCw0Q0FBa0IsR0FBbEI7UUFDSSxJQUFJLFFBQVEsR0FBRyxJQUFJLENBQUMsYUFBYSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDNUQsUUFBUSxDQUFDLEtBQUssRUFBRSxDQUFDO1FBQ2pCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUMvQyxJQUFJLFNBQVMsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3JDLFFBQVEsQ0FBQyxXQUFXLEdBQUcsU0FBUyxDQUFDLEtBQUssQ0FBQztZQUN2QyxJQUFJLFFBQVEsR0FBRyxTQUFTLENBQUMsU0FBUyxDQUFDLFlBQVksQ0FBQyw2QkFBbUIsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxTQUFTLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDckcsSUFBSSxNQUFNLEdBQUcsU0FBUyxDQUFDLFNBQVMsQ0FBQyxZQUFZLENBQUMsNkJBQW1CLENBQUMsQ0FBQyxVQUFVLENBQUMsU0FBUyxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQ2pHLFFBQVEsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLENBQUMsRUFBRSxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDeEMsUUFBUSxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNwQyxRQUFRLENBQUMsTUFBTSxFQUFFLENBQUM7U0FDckI7SUFDTCxDQUFDO0lBRUQsZ0NBQU0sR0FBTjtRQUNJLGlCQUFNLE1BQU0sV0FBRSxDQUFDO1FBQ2Ysb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxRQUFRLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQztJQUNoRSxDQUFDO0lBRUQsK0JBQUssR0FBTDtRQUNJLGlCQUFNLEtBQUssV0FBRSxDQUFDO1FBQ2QsSUFBSSxDQUFDLElBQUksRUFBRSxDQUFDO0lBQ2hCLENBQUM7SUFFRCw4QkFBSSxHQUFKO1FBQ0ksSUFBSSxDQUFDLFNBQVMsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDLE1BQU0sR0FBRyxFQUFFLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQztRQUM5RCxJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxRQUFRLENBQUMsQ0FBQztRQUN4RCxJQUFJLENBQUMsaUJBQWlCLEdBQUcsSUFBSSxDQUFDO1FBQzlCLElBQUksQ0FBQyxlQUFlLEdBQUcsSUFBSSxDQUFDO1FBQzVCLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUM7UUFDekMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQztJQUNsRCxDQUFDO0lBRUQsbUNBQVMsR0FBVDtRQUNJLElBQUksQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDO1FBQ3pCLElBQUksSUFBSSxDQUFDLGVBQWUsRUFBRTtZQUN0QixFQUFFLENBQUMsV0FBVyxDQUFDLGVBQWUsRUFBRSxDQUFDO1lBQ2pDLElBQUksQ0FBQyxlQUFlLENBQUMsWUFBWSxDQUFDLDZCQUFtQixDQUFDLENBQUMsZ0JBQWdCLEdBQUcsS0FBSyxDQUFDO1lBQ2hGLElBQUksQ0FBQyxlQUFlLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDLFlBQVksQ0FBQyx1QkFBYSxDQUFDLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQztTQUMzRjtJQUNMLENBQUM7SUFDRCxvQ0FBVSxHQUFWO1FBQ0ksSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7UUFDeEIsSUFBSSxJQUFJLENBQUMsZUFBZSxFQUFFO1lBQ3RCLEVBQUUsQ0FBQyxXQUFXLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQztZQUNsQyxJQUFJLENBQUMsZUFBZSxDQUFDLFlBQVksQ0FBQyw2QkFBbUIsQ0FBQyxDQUFDLGdCQUFnQixHQUFHLElBQUksQ0FBQztZQUMvRSxJQUFJLENBQUMsZUFBZSxDQUFDLGNBQWMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxZQUFZLENBQUMsdUJBQWEsQ0FBQyxDQUFDLFNBQVMsR0FBRyxDQUFDLENBQUM7U0FDM0Y7SUFDTCxDQUFDO0lBRUQsb0NBQVUsR0FBVixVQUFXLENBQXNCO1FBQzdCLElBQUksR0FBRyxHQUFZLENBQUMsQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUNuQyxHQUFHLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUMxQyx5Q0FBeUM7UUFDekMscUNBQXFDO1FBQ3JDLDRCQUE0QjtRQUM1QixvR0FBb0c7UUFDcEcsa0NBQWtDO1FBQ2xDLFNBQVM7SUFDYixDQUFDO0lBRUQsbUNBQVMsR0FBVDtRQUNJLElBQUksSUFBSSxDQUFDLE9BQU8sSUFBSSxJQUFJLEVBQUU7WUFDdEIscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzVDLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDO1lBQ3BCLElBQUksQ0FBQyxlQUFlLENBQUMsWUFBWSxDQUFDLDZCQUFtQixDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7WUFDOUQsSUFBSSxDQUFDLGVBQWUsQ0FBQyxZQUFZLENBQUMsNkJBQW1CLENBQUMsQ0FBQyxZQUFZLEVBQUUsQ0FBQztZQUN0RSxJQUFJLENBQUMsZUFBZSxHQUFHLElBQUksQ0FBQztTQUMvQjtJQUNMLENBQUM7SUFJRCxnQ0FBTSxHQUFOLFVBQU8sRUFBRTtRQUNMLElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVztZQUFFLE9BQU87UUFDOUIsSUFBSSxJQUFJLENBQUMsV0FBVyxFQUFFO1lBQ2xCLElBQUcsSUFBSSxDQUFDLFlBQVk7Z0JBQUMsT0FBTTtZQUMzQixJQUFJLENBQUMsTUFBTSxJQUFJLEVBQUUsQ0FBQztZQUNsQixJQUFJLElBQUksQ0FBQyxNQUFNLElBQUksQ0FBQyxFQUFFO2dCQUNsQixJQUFJLENBQUMsSUFBSSxFQUFFLENBQUM7Z0JBQ1osSUFBSSxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUM7Z0JBQ2hCLElBQUksQ0FBQyxTQUFTLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQyxNQUFNLEdBQUcsRUFBRSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUM7Z0JBQzlELElBQUksSUFBSSxDQUFDLElBQUksSUFBSSxJQUFJLENBQUMsWUFBWSxJQUFJLENBQUMsSUFBSSxDQUFDLGVBQWUsRUFBRTtvQkFDekQsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLG9CQUFvQixDQUFDLENBQUM7aUJBQy9EO2FBQ0o7WUFDRCxJQUFJLElBQUksQ0FBQyxJQUFJLElBQUksQ0FBQyxFQUFFO2dCQUNoQixJQUFJLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQztnQkFDekIsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7Z0JBQ3hCLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7YUFDaEI7U0FDSjtJQUNMLENBQUM7SUFFRCwyQkFBMkI7SUFDM0Isc0NBQXNDO0lBQ3RDLDZCQUE2QjtJQUM3QixvQ0FBb0M7SUFDcEMscUJBQXFCO0lBQ3JCLCtCQUErQjtJQUMvQixXQUFXO0lBQ1gsNkNBQTZDO0lBQzdDLDREQUE0RDtJQUM1RCwrREFBK0Q7SUFDL0QsdURBQXVEO0lBQ3ZELDZCQUE2QjtJQUM3QixnREFBZ0Q7SUFDaEQsZ0JBQWdCO0lBQ2hCLG1DQUFtQztJQUNuQyxpRUFBaUU7SUFDakUsa0RBQWtEO0lBQ2xELHVDQUF1QztJQUN2Qyx1REFBdUQ7SUFDdkQsK0NBQStDO0lBQy9DLGdEQUFnRDtJQUNoRCxtQkFBbUI7SUFDbkIsc0VBQXNFO0lBQ3RFLDJIQUEySDtJQUMzSCwrQ0FBK0M7SUFDL0Msd0JBQXdCO0lBQ3hCLE9BQU87SUFFUCxzQ0FBWSxHQUFaO1FBQ0ksSUFBSSxJQUFJLENBQUMsV0FBVyxFQUFFO1lBQ2xCLElBQUksU0FBUyxHQUFZLElBQUksQ0FBQyxlQUFlLENBQUM7WUFDOUMsSUFBSSxHQUFHLEdBQUcsU0FBUyxDQUFDLHFCQUFxQixDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1lBQ25ELElBQUksTUFBSSxHQUFHLEVBQUUsQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQzFDLE1BQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1lBQ2pCLE1BQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUN0QyxNQUFJLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxDQUFDLG9CQUFvQixDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDbEUsSUFBSSxRQUFRLEdBQVcsU0FBUyxDQUFDLFlBQVksQ0FBQyw2QkFBbUIsQ0FBQyxDQUFDLFlBQVksQ0FBQztZQUNoRixJQUFJLEtBQUssR0FBVyxDQUFDLFNBQVMsQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQztZQUM5RCxRQUFRLFFBQVEsRUFBRTtnQkFDZCxLQUFLLENBQUMsQ0FBQyxDQUFDO29CQUNKLEtBQUssR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFBO29CQUN2QixNQUFNO2lCQUNUO2FBQ0o7WUFDRCxNQUFJLENBQUMsQ0FBQyxJQUFJLEtBQUssQ0FBQztZQUNoQixJQUFJLENBQUMsSUFBSSxJQUFJLElBQUksQ0FBQyxlQUFlLENBQUM7WUFDbEMsTUFBSSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7WUFDYixNQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQyxNQUFNLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUM7WUFDaEUsSUFBSSxJQUFJLENBQUMsSUFBSSxJQUFJLENBQUMsRUFBRTtnQkFDaEIsSUFBSSxDQUFDLFNBQVMsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUM7YUFDdEQ7WUFDRCxJQUFJLEtBQUssR0FBVyxJQUFJLENBQUM7WUFDekIsSUFBSSxJQUFJLEdBQUcsTUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLEdBQUcsRUFBRSxHQUFHLEtBQUssQ0FBQztZQUM1QyxrRUFBa0U7WUFDbEUsRUFBRSxDQUFDLEtBQUssQ0FBQyxNQUFJLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDO2dCQUNuQyxNQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7Z0JBQ2YsTUFBSSxDQUFDLGdCQUFnQixFQUFFLENBQUM7WUFDNUIsQ0FBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7U0FDZDtJQUNMLENBQUM7SUFHRCxrQ0FBUSxHQUFSO1FBQ0ksNkJBQTZCO1FBQzdCLElBQUksU0FBUyxHQUFjLElBQUksQ0FBQyxRQUFRLENBQUMsUUFBUSxDQUFDO1FBQ2xELEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxTQUFTLENBQUMsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ3ZDLElBQUksQ0FBQyxHQUFHLFNBQVMsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNyQixJQUFJLENBQUMsQ0FBQyxDQUFDLFlBQVksQ0FBQyw2QkFBbUIsQ0FBQyxDQUFDLGVBQWUsRUFBRTtnQkFDdEQsT0FBTzthQUNWO1NBQ0o7UUFDRCxJQUFJLENBQUMsUUFBUSxHQUFHLEtBQUssQ0FBQztRQUN0QixJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ1osSUFBSSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUM7UUFDekIsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7UUFFeEIsSUFBSSxJQUFJLENBQUMsYUFBYSxJQUFJLElBQUksQ0FBQyxTQUFTLEVBQUU7U0FDekM7SUFDTCxDQUFDO0lBRUQsd0NBQWMsR0FBZDtRQUNJLElBQUksT0FBTyxHQUFHLElBQUksQ0FBQTtRQUNsQixJQUFJLFNBQVMsR0FBYyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQztRQUNsRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsU0FBUyxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUN2QyxJQUFJLENBQUMsR0FBRyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDckIsSUFBSSxDQUFDLENBQUMsQ0FBQyxZQUFZLENBQUMsNkJBQW1CLENBQUMsQ0FBQyxlQUFlLEVBQUU7Z0JBQ3RELE9BQU8sR0FBRyxLQUFLLENBQUM7YUFDbkI7U0FDSjtRQUVELElBQUksQ0FBQyxZQUFZLEdBQUcsT0FBTyxDQUFDO0lBRWhDLENBQUM7SUFFRCxrQ0FBUSxHQUFSLFVBQVMsR0FBVztRQUFFLGNBQVk7YUFBWixVQUFZLEVBQVoscUJBQVksRUFBWixJQUFZO1lBQVosNkJBQVk7O0lBRWxDLENBQUM7SUFsUkQ7UUFGQyxRQUFRLENBQUMsRUFBQyxPQUFPLEVBQUMsS0FBSyxFQUFDLENBQUM7aURBRVI7SUFjbEI7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxXQUFXLEVBQUUsU0FBUyxFQUFFLENBQUM7c0RBQzFCO0lBRzFCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsV0FBVyxFQUFFLE9BQU8sRUFBRSxDQUFDOzJEQUNuQjtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLFdBQVcsRUFBRSxpQkFBaUIsRUFBRSxDQUFDO3lEQUMvQjtJQUc3QjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLFdBQVcsRUFBRSxrQkFBa0IsRUFBRSxDQUFDOzBEQUMvQjtJQUc5QjtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsTUFBTSxFQUFFLENBQUM7bURBQ1I7SUFHdEI7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxXQUFXLEVBQUUsTUFBTSxFQUFFLENBQUM7cURBQ3hCO0lBRXpCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsV0FBVyxFQUFFLE1BQU0sRUFBRSxDQUFDO3NEQUN2QjtJQUcxQjtRQURDLFFBQVEsQ0FBQyxFQUFFLFdBQVcsRUFBRSxRQUFRLEVBQUUsQ0FBQzt3REFDUjtJQUc1QjtRQURDLFFBQVEsRUFBRTtzREFDVztJQUd0QjtRQURDLFFBQVEsRUFBRTtzREFDWTtJQVV2QjtRQURDLFFBQVEsRUFBRTs2REFDc0I7SUE5RGhCLGVBQWU7UUFEbkMsT0FBTztPQUNhLGVBQWUsQ0ErUm5DO0lBQUQsc0JBQUM7Q0EvUkQsQUErUkMsQ0EvUjRDLG1CQUFlLEdBK1IzRDtrQkEvUm9CLGVBQWUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgY29tU3BTa2VsZXRvbiBmcm9tIFwiLi4vLi4vLi4vLi4vZW5naW5lcy9jb21wb25lbnRzL2NvbVNwU2tlbGV0b25cIjtcbmltcG9ydCBPMUhELCB7IG1hbmFnZXJzIH0gZnJvbSBcIi4uLy4uLy4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IE5vcm1hbExldmVsQmFzZSBmcm9tIFwiLi4vLi4vLi4vLi4vR2FtZS9CYXNlL0xldmVsQmFzZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi8uLi8uLi8uLi9HYW1lL01haW5Sb290XCI7XG5pbXBvcnQgTGV2ZWxMaWFuWGlhbl8xSXRlbSBmcm9tIFwiLi9MZXZlbExpYW5YaWFuXzFJdGVtXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbmV4cG9ydCBpbnRlcmZhY2UgTGlhblhpYW5XYXlQb2ludCB7XG4gICAgc3RhcnROb2RlOiBjYy5Ob2RlLFxuICAgIGVuZE5vZGU6IGNjLk5vZGUsXG4gICAgY29sb3I6IGNjLkNvbG9yXG59XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMZXZlbExpYW5YaWFuXzEgZXh0ZW5kcyBOb3JtYWxMZXZlbEJhc2Uge1xuICAgIC8qKiDlvZPliY3pgInkuK3nmoToioLngrkgKi9cbiAgICBjdXJyZW50U2VsZWN0Tm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgLyoqIOS5i+WQjumAieS4reeahOiKgueCuSAqL1xuICAgIGFmdGVyU2VsZWN0Tm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgLyoqIOW9k+WJjeaIkOWKn+etlOWvueeahOaVsOmHjyAqL1xuICAgIGN1cnJlbnRZZXNOdW0gPSAwO1xuXG4gICAgLyoqIOaOp+WItueUu+adv+ebuOW6lO+8iOWIoOmZpOS5i+WJjeeahCkgKi9cbiAgICBjaXNodU51bSA9IDE7XG4gICAgQHByb3BlcnR5KHt0b29sdGlwOlwi5YCS6K6h5pe2XCJ9KVxuICAgIC8qKiDorqHml7YgKi9cbiAgICB0aW1lOiBudW1iZXIgPSA2MDtcbiAgICAvKiog6K6h5pe25ZmoLS3orqHml7bnmoQgKi9cbiAgICB0aW1lRFQgPSAwO1xuICAgIC8qKiDmmK/lkKblvIDlp4vorqHml7YgKi9cbiAgICBpc1N0YXJ0VGltZTogYm9vbGVhbiA9IGZhbHNlO1xuICAgIGlzUGxheVNvdW5kOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBlcnJvclN1YlRpbWVOdW06IG51bWJlciA9IDU7XG5cbiAgICAvKiog55S75biD57uE5Lu2ICovXG4gICAgY3R4MTogY2MuR3JhcGhpY3MgPSBudWxsO1xuXG4gICAgLyoqIOiuoeaXtkxhYmVsICovXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi6K6h5pe2TGFiZWxcIiB9KVxuICAgIHRpbWVMYWJlbDogY2MuTm9kZSA9IG51bGw7XG4gICAgLyoqICovXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi5YCS6K6h5pe25paH5pysXCIgfSlcbiAgICBjb3VudERvd25MYWJlbDogY2MuTm9kZSA9IG51bGw7XG4gICAgLyoqIOeUu+advy0t55So5LqO6L+e57ut5pi+56S655u057q/ICovXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi55S75p2/LURyYXdpbmdCb2FyZFwiIH0pXG4gICAgRHJhd2luZ0JvYXJkOiBjYy5Ob2RlID0gbnVsbDtcbiAgICAvKiog55S75p2/LS3nlKjkuo7lrZjlgqggKi9cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLnlLvmnb8tRHJhd2luZ0JvYXJkMVwiIH0pXG4gICAgRHJhd2luZ0JvYXJkMTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TdHJpbmcgfSlcbiAgICBzb3VuZHM6IHN0cmluZ1tdID0gW107XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLlt6bovrnoioLngrlcIiB9KVxuICAgIGxlZnROb2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLlj7PovrnoioLngrlcIiB9KVxuICAgIHJpZ2h0Tm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyBkaXNwbGF5TmFtZTogJ+aYr+WQpuacieWAkuiuoeaXticgfSlcbiAgICBpc0NvdW50RG93bjogYm9vbGVhbiA9IHRydWU7XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIG5lZWRDb3VudDogbnVtYmVyID0gODtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgbGV2ZWxOYW1lOiBzdHJpbmcgPSBcIlwiO1xuXG4gICAgaXNQbGF5U291bmROb2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIHNvdW5kSWQ6IG51bWJlciA9IG51bGw7XG5cbiAgICBhbGxQb2ludFBhdGg6IExpYW5YaWFuV2F5UG9pbnRbXSA9IFtdO1xuXG4gICAgLyoqIOi/nue6v+aIkOWKn+S5i+WQjui/mOiDveS4jeiDvee7p+e7reeCueWHu2l0ZW0gKi9cbiAgICBAcHJvcGVydHkoKVxuICAgIGl0ZW1WYWlsZElzQ2xpY2s6IGJvb2xlYW4gPSB0cnVlO1xuXG4gICAgLyoqXG4gICAgICog5re75Yqg5LiA5Liq6Lev5b6E54K5XG4gICAgICovXG4gICAgYWRkT25lUG9pbnRQYXRoKFBvaW50OiBMaWFuWGlhbldheVBvaW50KSB7XG4gICAgICAgIHRoaXMuYWxsUG9pbnRQYXRoLnB1c2goUG9pbnQpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyh0aGlzLmFsbFBvaW50UGF0aCxcIj4+Pj4+Pj4+Pj4+Pj4+Pj5cIilcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDnp7vpmaTkuIDkuKrot6/lvoTngrlcbiAgICAgKi9cbiAgICByZW1vdmVPbmVQb2ludFBhdGgocG9pbnQ6IExpYW5YaWFuV2F5UG9pbnQpIHtcbiAgICAgICAgaWYgKCFwb2ludCkgcmV0dXJuO1xuICAgICAgICBsZXQgaW5kZXggPSB0aGlzLmNoZWNrT25lUG9pbnRJbkluZGV4KHBvaW50KTtcbiAgICAgICAgLy8gY29uc29sZS5sb2coaW5kZXgsXCJpbmRleD8/Pz9cIilcbiAgICAgICAgaWYgKGluZGV4ID4gLTEpIHtcbiAgICAgICAgICAgIHRoaXMuYWxsUG9pbnRQYXRoLnNwbGljZShpbmRleCwgMSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDojrflj5bot6/lvoTngrnlnKjmlbDnu4TkuK3nmoTntKLlvJVcbiAgICAgKi9cbiAgICBjaGVja09uZVBvaW50SW5JbmRleChwb2ludDogTGlhblhpYW5XYXlQb2ludCkge1xuICAgICAgICByZXR1cm4gdGhpcy5hbGxQb2ludFBhdGguZmluZEluZGV4KCh3YXlQb2ludDogTGlhblhpYW5XYXlQb2ludCkgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIHBvaW50LnN0YXJ0Tm9kZS51dWlkID09IHdheVBvaW50LnN0YXJ0Tm9kZS51dWlkICYmIHBvaW50LmVuZE5vZGUudXVpZCA9PSB3YXlQb2ludC5lbmROb2RlLnV1aWQ7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOmHjee7mOaJgOaciei3r+W+hOeCuVxuICAgICAqL1xuICAgIHJlZHJhd0FsbFBvaW50UGF0aCgpIHtcbiAgICAgICAgbGV0IGdyYXBoaWNzID0gdGhpcy5EcmF3aW5nQm9hcmQxLmdldENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIGdyYXBoaWNzLmNsZWFyKCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5hbGxQb2ludFBhdGgubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBwb2ludFBhdGggPSB0aGlzLmFsbFBvaW50UGF0aFtpXTtcbiAgICAgICAgICAgIGdyYXBoaWNzLnN0cm9rZUNvbG9yID0gcG9pbnRQYXRoLmNvbG9yO1xuICAgICAgICAgICAgbGV0IHN0YXJ0VmVjID0gcG9pbnRQYXRoLnN0YXJ0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuZ2V0Tm9kZVBvcyhwb2ludFBhdGguc3RhcnROb2RlKTtcbiAgICAgICAgICAgIGxldCBlbmRWZWMgPSBwb2ludFBhdGguc3RhcnROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5nZXROb2RlUG9zKHBvaW50UGF0aC5lbmROb2RlKTtcbiAgICAgICAgICAgIGdyYXBoaWNzLm1vdmVUbyhzdGFydFZlYy54LCBzdGFydFZlYy55KTtcbiAgICAgICAgICAgIGdyYXBoaWNzLmxpbmVUbyhlbmRWZWMueCwgZW5kVmVjLnkpO1xuICAgICAgICAgICAgZ3JhcGhpY3Muc3Ryb2tlKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHN1cGVyLm9uTG9hZCgpO1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IubG9hZFNvdW5kQnVuZGxlKHRoaXMubGV2ZWxOYW1lKTtcbiAgICB9XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgc3VwZXIuc3RhcnQoKTtcbiAgICAgICAgdGhpcy5pbml0KCk7XG4gICAgfVxuXG4gICAgaW5pdCgpIHtcbiAgICAgICAgdGhpcy50aW1lTGFiZWwuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIlwiICsgdGhpcy50aW1lO1xuICAgICAgICB0aGlzLmN0eDEgPSB0aGlzLkRyYXdpbmdCb2FyZC5nZXRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICB0aGlzLmN1cnJlbnRTZWxlY3ROb2RlID0gbnVsbDtcbiAgICAgICAgdGhpcy5hZnRlclNlbGVjdE5vZGUgPSBudWxsO1xuICAgICAgICB0aGlzLnRpbWVMYWJlbC5hY3RpdmUgPSB0aGlzLmlzQ291bnREb3duO1xuICAgICAgICB0aGlzLmNvdW50RG93bkxhYmVsLmFjdGl2ZSA9IHRoaXMuaXNDb3VudERvd247XG4gICAgfVxuXG4gICAgcGF1c2VHYW1lKCk6IHZvaWQge1xuICAgICAgICB0aGlzLmlzU3RhcnRUaW1lID0gZmFsc2U7XG4gICAgICAgIGlmICh0aGlzLmlzUGxheVNvdW5kTm9kZSkge1xuICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucGF1c2VBbGxFZmZlY3RzKCk7XG4gICAgICAgICAgICB0aGlzLmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaXNTdGFydFNvdW5kVGltZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5pc1BsYXlTb3VuZE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJCb0ZhbmdcIikuZ2V0Q29tcG9uZW50KGNvbVNwU2tlbGV0b24pLnRpbWVTY2FsZSA9IDA7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmVzdW1lR2FtZSgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5pc1N0YXJ0VGltZSA9IHRydWU7XG4gICAgICAgIGlmICh0aGlzLmlzUGxheVNvdW5kTm9kZSkge1xuICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucmVzdW1lQWxsRWZmZWN0cygpO1xuICAgICAgICAgICAgdGhpcy5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmlzU3RhcnRTb3VuZFRpbWUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5pc1BsYXlTb3VuZE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJCb0ZhbmdcIikuZ2V0Q29tcG9uZW50KGNvbVNwU2tlbGV0b24pLnRpbWVTY2FsZSA9IDE7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB0b3VjaFNjZW5lKGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgbGV0IHBvczogY2MuVmVjMiA9IGUuZ2V0TG9jYXRpb24oKTtcbiAgICAgICAgcG9zID0gdGhpcy5ub2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHBvcyk7XG4gICAgICAgIC8vICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5tZCk7XG4gICAgICAgIC8vICAgIG1haW5Sb290LlVJUm9vdC5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgLy8gICAgbm9kZS5zZXRQb3NpdGlvbihwb3MpO1xuICAgICAgICAvLyAgICBub2RlLmdldENvbXBvbmVudChjb21TcFNrZWxldG9uKS5wbGF5QW5pbWF0aW9uKFwiYW5pbWF0aW9uXCIpLnN0YXJ0KGZhbHNlKS5vbkNvbXBsZXRlKDEsICgpID0+IHtcbiAgICAgICAgLy8gICAgICAgIG5vZGUucmVtb3ZlRnJvbVBhcmVudCgpO1xuICAgICAgICAvLyAgICB9KTtcbiAgICB9XG5cbiAgICBzdG9wU291bmQoKSB7XG4gICAgICAgIGlmICh0aGlzLnNvdW5kSWQgIT0gbnVsbCkge1xuICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5zdG9wU291bmQodGhpcy5zb3VuZElkKTtcbiAgICAgICAgICAgIHRoaXMuc291bmRJZCA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaW5pdCgpO1xuICAgICAgICAgICAgdGhpcy5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLnN0b3BTb3VuZEFuaSgpO1xuICAgICAgICAgICAgdGhpcy5pc1BsYXlTb3VuZE5vZGUgPSBudWxsO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgdGltZURhb0ppU2hpOiBudW1iZXIgPSA1O1xuXG4gICAgdXBkYXRlKGR0KSB7XG4gICAgICAgIGlmICghdGhpcy5pc0NvdW50RG93bikgcmV0dXJuO1xuICAgICAgICBpZiAodGhpcy5pc1N0YXJ0VGltZSkge1xuICAgICAgICAgICAgaWYodGhpcy5hbGxDaGVja0RvbmUpcmV0dXJuXG4gICAgICAgICAgICB0aGlzLnRpbWVEVCArPSBkdDtcbiAgICAgICAgICAgIGlmICh0aGlzLnRpbWVEVCA+PSAxKSB7XG4gICAgICAgICAgICAgICAgdGhpcy50aW1lLS07XG4gICAgICAgICAgICAgICAgdGhpcy50aW1lRFQgPSAwO1xuICAgICAgICAgICAgICAgIHRoaXMudGltZUxhYmVsLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gXCJcIiArIHRoaXMudGltZTtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy50aW1lIDw9IHRoaXMudGltZURhb0ppU2hpICYmICF0aGlzLmlzUGxheVNvdW5kTm9kZSkge1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibWFpblNvdW5kL2Rhb2ppc2hpXCIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0aGlzLnRpbWUgPD0gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMuaXNTdGFydFRpbWUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICB0aGlzLmlzUGxheVNvdW5kID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB0aGlzLkxvc2UoMyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAgICBMb3NlKHRpbWU/OiBudW1iZXIpIHtcbiAgICAvLyAgICAgICAgaWYgKHRoaXMuaGFkRW5kKSB7IHJldHVybjsgfVxuICAgIC8vICAgICAgICB0aGlzLmhhZEVuZCA9IHRydWU7XG4gICAgLy8gICAgICAgIGxldCBkZWxheVRpbWU6IG51bWJlciA9IDI7XG4gICAgLy8gICAgICAgIGlmICh0aW1lKSB7XG4gICAgLy8gICAgICAgICAgICBkZWxheVRpbWUgPSB0aW1lO1xuICAgIC8vICAgICAgICB9XG4gICAgLy8gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcEFsbFNvdW5kKCk7XG4gICAgLy8gICAgICAgIHRoaXMudGltZUxhYmVsLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID1cIjBcIjtcbiAgICAvLyAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC96YW9qdWxvc2UnKTtcbiAgICAvLyAgICAgICAgLy8gdGhpcy5TaG93T2JqKFwiWHpfQ3dcIiwgKG5vZGU6IGNjLk5vZGUpID0+IHtcbiAgICAvLyAgICAgICAgLy8gICAgIGlmKHBvc2l0aW9uKVxuICAgIC8vICAgICAgICAvLyAgICAgICAgIG5vZGUuc2V0UG9zaXRpb24ocG9zaXRpb24pO1xuICAgIC8vICAgICAgICAvLyB9KTtcbiAgICAvLyAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgIC8vICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9pbkxldmVsJyk7XG4gICAgLy8gICAgICAgICAgICAvLyBsZXQgbG9zZVByYW1zOiBJTG9zZVBhZ2VQcmFtcyA9IHtcbiAgICAvLyAgICAgICAgICAgIC8vICAgICBtb2RlOiB0aGlzLm1fbW9kZSxcbiAgICAvLyAgICAgICAgICAgIC8vICAgICBsb3NlVGV4dDogdGhpcy5sZXZlbEluZm8ubG9zZVRleHQsXG4gICAgLy8gICAgICAgICAgICAvLyAgICAgdGlwczogdGhpcy5sZXZlbEluZm8udGlwcyxcbiAgICAvLyAgICAgICAgICAgIC8vICAgICBpbmRleDogdGhpcy5sZXZlbEluZm8ubGV2ZWxcbiAgICAvLyAgICAgICAgICAgIC8vIH07XG4gICAgLy8gICAgICAgICAgICAvLyBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkxPU0VQQUdFLCBsb3NlUHJhbXMpO1xuICAgIC8vICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uTG9hZExldmVsKG1haW5Sb290LkxldmVsU3lzdGVtLkdldFNpZ25sZUxldmVsSW5mbyh0aGlzLm1fbW9kZSkuYnVuZGxlTmFtZSwgdGhpcy5tX21vZGUpO1xuICAgIC8vICAgICAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uQ2xvc2VBbGxQYWdlKCk7XG4gICAgLy8gICAgICAgIH0sIGRlbGF5VGltZSk7XG4gICAgLy8gICAgfVxuXG4gICAgZXJyb3JTdWJUaW1lKCkge1xuICAgICAgICBpZiAodGhpcy5pc0NvdW50RG93bikge1xuICAgICAgICAgICAgbGV0IGFmdGVyTm9kZTogY2MuTm9kZSA9IHRoaXMuYWZ0ZXJTZWxlY3ROb2RlO1xuICAgICAgICAgICAgbGV0IHBvcyA9IGFmdGVyTm9kZS5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIoY2MudjIoKSk7XG4gICAgICAgICAgICBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMudGltZUxhYmVsKTtcbiAgICAgICAgICAgIG5vZGUubmFtZSA9IFwibGJcIjtcbiAgICAgICAgICAgIG5vZGUuc2V0UGFyZW50KHRoaXMudGltZUxhYmVsLnBhcmVudCk7XG4gICAgICAgICAgICBub2RlLnNldFBvc2l0aW9uKHRoaXMudGltZUxhYmVsLnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUihwb3MpKTtcbiAgICAgICAgICAgIGxldCByb3RhdGlvbjogbnVtYmVyID0gYWZ0ZXJOb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5ub2RlUm90YXRpb247XG4gICAgICAgICAgICBsZXQgd2lkdGg6IG51bWJlciA9IC1hZnRlck5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJiZ1wiKS53aWR0aCAvIDI7XG4gICAgICAgICAgICBzd2l0Y2ggKHJvdGF0aW9uKSB7XG4gICAgICAgICAgICAgICAgY2FzZSAwOiB7XG4gICAgICAgICAgICAgICAgICAgIHdpZHRoID0gTWF0aC5hYnMod2lkdGgpXG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG5vZGUueCArPSB3aWR0aDtcbiAgICAgICAgICAgIHRoaXMudGltZSAtPSB0aGlzLmVycm9yU3ViVGltZU51bTtcbiAgICAgICAgICAgIG5vZGUueSArPSAyNTtcbiAgICAgICAgICAgIG5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIi1cIiArIHRoaXMuZXJyb3JTdWJUaW1lTnVtO1xuICAgICAgICAgICAgaWYgKHRoaXMudGltZSA8PSAwKSB7XG4gICAgICAgICAgICAgICAgdGhpcy50aW1lTGFiZWwuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIjBcIjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGxldCBzcGVlZDogbnVtYmVyID0gMTAwMDtcbiAgICAgICAgICAgIGxldCB0aW1lID0gbm9kZS5nZXRQb3NpdGlvbigpLm1hZygpIC8gc3BlZWQ7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhub2RlLmdldFBvc2l0aW9uKCkubWFnKCksc3BlZWQsdGltZSxcIj4+Pj4+Pj4+Pj4+PlwiKVxuICAgICAgICAgICAgY2MudHdlZW4obm9kZSkuYnkoMC41LCB7IHk6IDIwIH0pLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgICAgIG5vZGUucmVtb3ZlRnJvbVBhcmVudCgpO1xuICAgICAgICAgICAgfSkuc3RhcnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNhblRvdWNoOmJvb2xlYW4gPSB0cnVlO1xuICAgIGNoZWNrV2luKCkge1xuICAgICAgICAvKiog5Yik5pat5b2T5YmN562U5a+555qE5pWw6YePIOi+vuWIsOebruagh+aXtiDosIPnlKjog5zliKnmlrnms5UgKi9cbiAgICAgICAgbGV0IGxlZnROb2RlczogY2MuTm9kZVtdID0gdGhpcy5sZWZ0Tm9kZS5jaGlsZHJlbjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZWZ0Tm9kZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBuID0gbGVmdE5vZGVzW2ldO1xuICAgICAgICAgICAgaWYgKCFuLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50V2F5UG9pbnQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jYW5Ub3VjaCA9IGZhbHNlO1xuICAgICAgICB0aGlzLldpbigyKTtcbiAgICAgICAgdGhpcy5pc1N0YXJ0VGltZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLmlzUGxheVNvdW5kID0gdHJ1ZTtcblxuICAgICAgICBpZiAodGhpcy5jdXJyZW50WWVzTnVtID49IHRoaXMubmVlZENvdW50KSB7XG4gICAgICAgIH1cbiAgICB9XG4gICAgYWxsQ2hlY2tEb25lOmJvb2xlYW4gPSBmYWxzZTtcbiAgICBpc0FsbENoZWNrRG9uZSgpe1xuICAgICAgICBsZXQgYWxsRG9uZSA9IHRydWVcbiAgICAgICAgbGV0IGxlZnROb2RlczogY2MuTm9kZVtdID0gdGhpcy5sZWZ0Tm9kZS5jaGlsZHJlbjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZWZ0Tm9kZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBuID0gbGVmdE5vZGVzW2ldO1xuICAgICAgICAgICAgaWYgKCFuLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50V2F5UG9pbnQpIHtcbiAgICAgICAgICAgICAgICBhbGxEb25lID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLmFsbENoZWNrRG9uZSA9IGFsbERvbmU7XG5cbiAgICB9XG5cbiAgICBiaW5Hb0FuaShudW06IG51bWJlciwgLi4uYXJnczogYW55KSB7XG5cbiAgICB9XG59XG4iXX0=