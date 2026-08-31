
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteAnswerNode.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '975e2GeUTlPT4Fhoh9nSW/X', 'levelFindSpriteAnswerNode');
// scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteAnswerNode.ts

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
var Drag_1 = require("../../baseScript/Drag");
var levelFindSpriteBase_1 = require("./levelFindSpriteBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelFindSpriteAnswerNode = /** @class */ (function (_super) {
    __extends(levelFindSpriteAnswerNode, _super);
    function levelFindSpriteAnswerNode() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.levelScript = null;
        _this.nameNode = null;
        _this.circleNode = null;
        _this.isAnswer = false;
        _this.minMultiple = 0.9;
        _this.isneedScale = true;
        _this.sound = "";
        /** 对应标签 */
        _this.tagNum = 0;
        /** 是否已经回答 */
        _this.isOk = false;
        _this.startCount = false;
        _this.startTouchTime = 0;
        _this.startTouchPos = cc.Vec2.ZERO;
        return _this;
    }
    levelFindSpriteAnswerNode.prototype.onLoad = function () {
        _super.prototype.onLoad.call(this);
        var answer = this.node.getChildByName("answer");
        this.nameNode = answer.getChildByName("nameFrame");
        this.circleNode = answer.getChildByName("quan");
        this.init();
    };
    levelFindSpriteAnswerNode.prototype.init = function () {
        this.circleNode.active = false;
        this.nameNode.active = false;
    };
    levelFindSpriteAnswerNode.prototype.update = function (dt) {
        var _this = this;
        if (this.startCount) {
            this.startTouchTime += dt;
            if (this.startTouchTime >= 1) {
                this.startTouchTime = 0;
                if (this.sound != "") {
                    gameEngine_1.default.getManagers().soundMgr.playSound(this.sound);
                }
                if (this.isOk) {
                    return;
                }
                this.levelScript.currentOkNum++;
                this.isOk = true;
                gameEngine_1.managers().soundMgr.playSound('mainSound/hcy1'); // 正确音效
                gameEngine_1.managers().soundMgr.playVibrate();
                // 显示答案节点
                this.levelScript.addOneAnswer(this.tagNum);
                // let daanString: string = "daan_" + this.tagNum;
                // this.levelScript.DaAnNode.getChildByName(daanString).active = true;
                // this.node.getChildByName("daan_quan").active = true;
                this.circleNode.active = true;
                this.nameNode.active = true;
                this.scheduleOnce(function () {
                    _this.nameNode.active = false;
                }, 2);
                this.startCount = false;
                console.log("数量：", this.levelScript.currentOkNum, "需求数量：", this.levelScript.needCount);
                if (this.levelScript.currentOkNum == this.levelScript.needCount) {
                    this.levelScript.isPlaySound = true;
                    this.levelScript.winAni().then(function () {
                        _this.levelScript.Win(2);
                    });
                }
            }
        }
    };
    levelFindSpriteAnswerNode.prototype.moveComponentStart = function (touchEvent) {
        if (!this.isAnswer)
            return;
        if (this.levelScript.AMPNode.scale < this.minMultiple)
            return;
        gameEngine_1.managers().soundMgr.playVibrate();
        touchEvent.stopPropagation();
        if (this.isneedScale)
            this.node.scale = 1.2;
        this.startCount = true;
        if (this.levelScript.isPlaySound)
            return;
        if (this.isOk)
            return;
        if (!this.isAnswer)
            return;
        this.startTouchPos = touchEvent.getLocation();
        var nextPos = this.node.parent.convertToNodeSpaceAR(this.startTouchPos);
        /** 跟随移动 */
        // this.node.setPosition(cc.v2(nextPos.x, nextPos.y));
    };
    levelFindSpriteAnswerNode.prototype.moveComponent = function (touchEvent) {
        // touchEvent.stopPropagation();
        // if (this.levelScript.isPlaySound) return;
        // if (this.isOk) return;
        // let touches = touchEvent.getTouches();
        // let touchPos: cc.Vec2 = touchEvent.getLocation();
        // let distance = Math.sqrt((touchPos.y - this.startTouchPos.y) * (touchPos.y - this.startTouchPos.y) + (touchPos.x - this.startTouchPos.x) * (touchPos.x - this.startTouchPos.x));
        // let nextPos: cc.Vec2 = this.node.parent.convertToNodeSpaceAR(touchPos);
        // if (this.startTouchTime > 1) {
        //     this.levelScript.currentOkNum++;
        //     let daanString: string = "daan_" + this.tagNum;
        //     this.levelScript.DaAnNode.getChildByName(daanString).active = true;
        //     this.levelScript.DaAnNode.getChildByName(daanString).getChildByName("daan_quan").active = true;
        // }
        /** 跟随移动 */
        // this.node.setPosition(cc.v2(nextPos.x, nextPos.y));
    };
    levelFindSpriteAnswerNode.prototype.moveComponentEnd = function (touchEvent) {
        if (this.isneedScale)
            this.node.scale = 1;
        touchEvent.stopPropagation();
        this.startCount = false;
        this.startTouchTime = 0;
        if (this.levelScript.isPlaySound)
            return;
        if (this.isOk)
            return;
        if (!this.isAnswer)
            return;
        var touchPos = touchEvent.getLocation();
        var nextPos = this.node.parent.convertToNodeSpaceAR(touchPos);
        var distance = Math.sqrt((touchPos.y - this.startTouchPos.y) * (touchPos.y - this.startTouchPos.y) + (touchPos.x - this.startTouchPos.x) * (touchPos.x - this.startTouchPos.x));
    };
    __decorate([
        property({ type: levelFindSpriteBase_1.default, displayName: "关卡脚本" })
    ], levelFindSpriteAnswerNode.prototype, "levelScript", void 0);
    __decorate([
        property({ displayName: "是否是答案节点" })
    ], levelFindSpriteAnswerNode.prototype, "isAnswer", void 0);
    __decorate([
        property({ displayName: "需要放大多少倍才能被点击" })
    ], levelFindSpriteAnswerNode.prototype, "minMultiple", void 0);
    __decorate([
        property({ displayName: "是否需要点击放大" })
    ], levelFindSpriteAnswerNode.prototype, "isneedScale", void 0);
    __decorate([
        property()
    ], levelFindSpriteAnswerNode.prototype, "sound", void 0);
    __decorate([
        property({ type: cc.Integer, displayName: "对应标签" })
    ], levelFindSpriteAnswerNode.prototype, "tagNum", void 0);
    levelFindSpriteAnswerNode = __decorate([
        ccclass
    ], levelFindSpriteAnswerNode);
    return levelFindSpriteAnswerNode;
}(Drag_1.default));
exports.default = levelFindSpriteAnswerNode;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsRmluZFNwcml0ZVxcYmFzZVxcbGV2ZWxGaW5kU3ByaXRlQW5zd2VyTm9kZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSw2REFBZ0U7QUFDaEUsOENBQTZDO0FBQzdDLDZEQUF1RDtBQUVqRCxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUF1RCw2Q0FBUTtJQUEvRDtRQUFBLHFFQXNJQztRQW5JRyxpQkFBVyxHQUF1QixJQUFJLENBQUM7UUFFdkMsY0FBUSxHQUFZLElBQUksQ0FBQztRQUV6QixnQkFBVSxHQUFZLElBQUksQ0FBQztRQUczQixjQUFRLEdBQVksS0FBSyxDQUFDO1FBRzFCLGlCQUFXLEdBQVcsR0FBRyxDQUFDO1FBRTFCLGlCQUFXLEdBQVksSUFBSSxDQUFBO1FBRzNCLFdBQUssR0FBVyxFQUFFLENBQUM7UUFtRG5CLFdBQVc7UUFFWCxZQUFNLEdBQVcsQ0FBQyxDQUFDO1FBRW5CLGFBQWE7UUFDYixVQUFJLEdBQVksS0FBSyxDQUFDO1FBRXRCLGdCQUFVLEdBQVksS0FBSyxDQUFDO1FBQzVCLG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBQ2pCLG1CQUFhLEdBQVksRUFBRSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7O0lBd0RwRCxDQUFDO0lBbEhHLDBDQUFNLEdBQU47UUFDSSxpQkFBTSxNQUFNLFdBQUUsQ0FBQztRQUNmLElBQUksTUFBTSxHQUFZLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ3pELElBQUksQ0FBQyxRQUFRLEdBQUcsTUFBTSxDQUFDLGNBQWMsQ0FBQyxXQUFXLENBQUMsQ0FBQztRQUNuRCxJQUFJLENBQUMsVUFBVSxHQUFHLE1BQU0sQ0FBQyxjQUFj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IG1hbmFnZXJzIH0gZnJvbSBcIi4uLy4uLy4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IERyYWdCYXNlIGZyb20gXCIuLi8uLi9iYXNlU2NyaXB0L0RyYWdcIjtcbmltcG9ydCBsZXZlbEZpbmRTcHJpZUJhc2UgZnJvbSBcIi4vbGV2ZWxGaW5kU3ByaXRlQmFzZVwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxGaW5kU3ByaXRlQW5zd2VyTm9kZSBleHRlbmRzIERyYWdCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGxldmVsRmluZFNwcmllQmFzZSwgZGlzcGxheU5hbWU6IFwi5YWz5Y2h6ISa5pysXCIgfSlcbiAgICBsZXZlbFNjcmlwdDogbGV2ZWxGaW5kU3ByaWVCYXNlID0gbnVsbDtcblxuICAgIG5hbWVOb2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIGNpcmNsZU5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi5piv5ZCm5piv562U5qGI6IqC54K5XCIgfSlcbiAgICBpc0Fuc3dlcjogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi6ZyA6KaB5pS+5aSn5aSa5bCR5YCN5omN6IO96KKr54K55Ye7XCIgfSlcbiAgICBtaW5NdWx0aXBsZTogbnVtYmVyID0gMC45O1xuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuaYr+WQpumcgOimgeeCueWHu+aUvuWkp1wiIH0pXG4gICAgaXNuZWVkU2NhbGU6IGJvb2xlYW4gPSB0cnVlXG5cbiAgICBAcHJvcGVydHkoKVxuICAgIHNvdW5kOiBzdHJpbmcgPSBcIlwiO1xuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICBzdXBlci5vbkxvYWQoKTtcbiAgICAgICAgbGV0IGFuc3dlcjogY2MuTm9kZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImFuc3dlclwiKTtcbiAgICAgICAgdGhpcy5uYW1lTm9kZSA9IGFuc3dlci5nZXRDaGlsZEJ5TmFtZShcIm5hbWVGcmFtZVwiKTtcbiAgICAgICAgdGhpcy5jaXJjbGVOb2RlID0gYW5zd2VyLmdldENoaWxkQnlOYW1lKFwicXVhblwiKTtcbiAgICAgICAgdGhpcy5pbml0KCk7XG4gICAgfVxuXG4gICAgaW5pdCgpIHtcbiAgICAgICAgdGhpcy5jaXJjbGVOb2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLm5hbWVOb2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIHVwZGF0ZShkdCkge1xuICAgICAgICBpZiAodGhpcy5zdGFydENvdW50KSB7XG4gICAgICAgICAgICB0aGlzLnN0YXJ0VG91Y2hUaW1lICs9IGR0O1xuICAgICAgICAgICAgaWYgKHRoaXMuc3RhcnRUb3VjaFRpbWUgPj0gMSkge1xuICAgICAgICAgICAgICAgIHRoaXMuc3RhcnRUb3VjaFRpbWUgPSAwO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLnNvdW5kICE9IFwiXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCh0aGlzLnNvdW5kKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuaXNPaykge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWxTY3JpcHQuY3VycmVudE9rTnVtKys7XG4gICAgICAgICAgICAgICAgdGhpcy5pc09rID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2hjeTEnKTsgLy8g5q2j56Gu6Z+z5pWIXG4gICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5VmlicmF0ZSgpO1xuICAgICAgICAgICAgICAgIC8vIOaYvuekuuetlOahiOiKgueCuVxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWxTY3JpcHQuYWRkT25lQW5zd2VyKHRoaXMudGFnTnVtKTtcbiAgICAgICAgICAgICAgICAvLyBsZXQgZGFhblN0cmluZzogc3RyaW5nID0gXCJkYWFuX1wiICsgdGhpcy50YWdOdW07XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5sZXZlbFNjcmlwdC5EYUFuTm9kZS5nZXRDaGlsZEJ5TmFtZShkYWFuU3RyaW5nKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIC8vIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImRhYW5fcXVhblwiKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMuY2lyY2xlTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMubmFtZU5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubmFtZU5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgfSwgMik7XG4gICAgICAgICAgICAgICAgdGhpcy5zdGFydENvdW50ID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLmlbDph4/vvJpcIix0aGlzLmxldmVsU2NyaXB0LmN1cnJlbnRPa051bSxcIumcgOaxguaVsOmHj++8mlwiLCB0aGlzLmxldmVsU2NyaXB0Lm5lZWRDb3VudClcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5sZXZlbFNjcmlwdC5jdXJyZW50T2tOdW0gPT0gdGhpcy5sZXZlbFNjcmlwdC5uZWVkQ291bnQpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbFNjcmlwdC5pc1BsYXlTb3VuZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWxTY3JpcHQud2luQW5pKCkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsU2NyaXB0LldpbigyKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIC8qKiDlr7nlupTmoIfnrb4gKi9cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5JbnRlZ2VyLCBkaXNwbGF5TmFtZTogXCLlr7nlupTmoIfnrb5cIiB9KVxuICAgIHRhZ051bTogbnVtYmVyID0gMDtcblxuICAgIC8qKiDmmK/lkKblt7Lnu4/lm57nrZQgKi9cbiAgICBpc09rOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICBzdGFydENvdW50OiBib29sZWFuID0gZmFsc2U7XG4gICAgc3RhcnRUb3VjaFRpbWU6IG51bWJlciA9IDA7XG4gICAgcHJvdGVjdGVkIHN0YXJ0VG91Y2hQb3M6IGNjLlZlYzIgPSBjYy5WZWMyLlpFUk87XG4gICAgbW92ZUNvbXBvbmVudFN0YXJ0KHRvdWNoRXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgaWYgKCF0aGlzLmlzQW5zd2VyKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLmxldmVsU2NyaXB0LkFNUE5vZGUuc2NhbGUgPCB0aGlzLm1pbk11bHRpcGxlKSByZXR1cm47XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVZpYnJhdGUoKTtcbiAgICAgICAgdG91Y2hFdmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgaWYgKHRoaXMuaXNuZWVkU2NhbGUpIHRoaXMubm9kZS5zY2FsZSA9IDEuMjtcbiAgICAgICAgdGhpcy5zdGFydENvdW50ID0gdHJ1ZTtcbiAgICAgICAgaWYgKHRoaXMubGV2ZWxTY3JpcHQuaXNQbGF5U291bmQpIHJldHVybjtcbiAgICAgICAgaWYgKHRoaXMuaXNPaykgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMuaXNBbnN3ZXIpIHJldHVybjtcbiAgICAgICAgdGhpcy5zdGFydFRvdWNoUG9zID0gdG91Y2hFdmVudC5nZXRMb2NhdGlvbigpO1xuICAgICAgICBsZXQgbmV4dFBvczogY2MuVmVjMiA9IHRoaXMubm9kZS5wYXJlbnQuY29udmVydFRvTm9kZVNwYWNlQVIodGhpcy5zdGFydFRvdWNoUG9zKTtcbiAgICAgICAgLyoqIOi3n+maj+enu+WKqCAqL1xuICAgICAgICAvLyB0aGlzLm5vZGUuc2V0UG9zaXRpb24oY2MudjIobmV4dFBvcy54LCBuZXh0UG9zLnkpKTtcbiAgICB9XG5cbiAgICBtb3ZlQ29tcG9uZW50KHRvdWNoRXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgLy8gdG91Y2hFdmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgLy8gaWYgKHRoaXMubGV2ZWxTY3JpcHQuaXNQbGF5U291bmQpIHJldHVybjtcbiAgICAgICAgLy8gaWYgKHRoaXMuaXNPaykgcmV0dXJuO1xuICAgICAgICAvLyBsZXQgdG91Y2hlcyA9IHRvdWNoRXZlbnQuZ2V0VG91Y2hlcygpO1xuICAgICAgICAvLyBsZXQgdG91Y2hQb3M6IGNjLlZlYzIgPSB0b3VjaEV2ZW50LmdldExvY2F0aW9uKCk7XG4gICAgICAgIC8vIGxldCBkaXN0YW5jZSA9IE1hdGguc3FydCgodG91Y2hQb3MueSAtIHRoaXMuc3RhcnRUb3VjaFBvcy55KSAqICh0b3VjaFBvcy55IC0gdGhpcy5zdGFydFRvdWNoUG9zLnkpICsgKHRvdWNoUG9zLnggLSB0aGlzLnN0YXJ0VG91Y2hQb3MueCkgKiAodG91Y2hQb3MueCAtIHRoaXMuc3RhcnRUb3VjaFBvcy54KSk7XG4gICAgICAgIC8vIGxldCBuZXh0UG9zOiBjYy5WZWMyID0gdGhpcy5ub2RlLnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0b3VjaFBvcyk7XG5cbiAgICAgICAgLy8gaWYgKHRoaXMuc3RhcnRUb3VjaFRpbWUgPiAxKSB7XG4gICAgICAgIC8vICAgICB0aGlzLmxldmVsU2NyaXB0LmN1cnJlbnRPa051bSsrO1xuICAgICAgICAvLyAgICAgbGV0IGRhYW5TdHJpbmc6IHN0cmluZyA9IFwiZGFhbl9cIiArIHRoaXMudGFnTnVtO1xuICAgICAgICAvLyAgICAgdGhpcy5sZXZlbFNjcmlwdC5EYUFuTm9kZS5nZXRDaGlsZEJ5TmFtZShkYWFuU3RyaW5nKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAvLyAgICAgdGhpcy5sZXZlbFNjcmlwdC5EYUFuTm9kZS5nZXRDaGlsZEJ5TmFtZShkYWFuU3RyaW5nKS5nZXRDaGlsZEJ5TmFtZShcImRhYW5fcXVhblwiKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAvLyB9XG5cbiAgICAgICAgLyoqIOi3n+maj+enu+WKqCAqL1xuICAgICAgICAvLyB0aGlzLm5vZGUuc2V0UG9zaXRpb24oY2MudjIobmV4dFBvcy54LCBuZXh0UG9zLnkpKTtcblxuICAgIH1cbiAgICBtb3ZlQ29tcG9uZW50RW5kKHRvdWNoRXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuaXNuZWVkU2NhbGUpIHRoaXMubm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIHRvdWNoRXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIHRoaXMuc3RhcnRDb3VudCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnN0YXJ0VG91Y2hUaW1lID0gMDtcbiAgICAgICAgaWYgKHRoaXMubGV2ZWxTY3JpcHQuaXNQbGF5U291bmQpIHJldHVybjtcbiAgICAgICAgaWYgKHRoaXMuaXNPaykgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMuaXNBbnN3ZXIpIHJldHVybjtcbiAgICAgICAgbGV0IHRvdWNoUG9zOiBjYy5WZWMyID0gdG91Y2hFdmVudC5nZXRMb2NhdGlvbigpO1xuXG4gICAgICAgIGxldCBuZXh0UG9zOiBjYy5WZWMyID0gdGhpcy5ub2RlLnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0b3VjaFBvcyk7XG4gICAgICAgIGxldCBkaXN0YW5jZSA9IE1hdGguc3FydCgodG91Y2hQb3MueSAtIHRoaXMuc3RhcnRUb3VjaFBvcy55KSAqICh0b3VjaFBvcy55IC0gdGhpcy5zdGFydFRvdWNoUG9zLnkpICsgKHRvdWNoUG9zLnggLSB0aGlzLnN0YXJ0VG91Y2hQb3MueCkgKiAodG91Y2hQb3MueCAtIHRoaXMuc3RhcnRUb3VjaFBvcy54KSk7XG5cblxuXG4gICAgfVxuXG4gICAgXG5cbn1cbiJdfQ==