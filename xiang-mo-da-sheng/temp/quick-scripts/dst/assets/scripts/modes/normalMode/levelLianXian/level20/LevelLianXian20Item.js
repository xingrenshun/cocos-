
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20Item.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '725a4lOLatARqR6r3f6EqHJ', 'LevelLianXian20Item');
// scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20Item.ts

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
var LevelLianXian_1Item_1 = require("../base/LevelLianXian_1Item");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var LevelLianXian11Item = /** @class */ (function (_super) {
    __extends(LevelLianXian11Item, _super);
    function LevelLianXian11Item() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LevelLianXian11Item.prototype.moveComponentCancel = function (touchEvent) {
        var _this = this;
        var _a;
        if (!this.level1Script.canTouch)
            return;
        if (!this.level1Script.isPlaySound && this.level1Script.currentSelectNode) {
            // this.level1Script.leftNode.children.forEach((n:cc.Node)=>{
            //     n.scale = 1;
            // });
            // this.level1Script.rightNode.children.forEach((n:cc.Node)=>{
            //     n.scale = 1;
            // });
            this.level1Script.currentSelectNode.scale = 1;
            this.level1Script.redrawAllPointPath();
            var tag = this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1.default).tagNum;
            var isIndexLeft = this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1.default).nodeRotation == 0;
            var currentNum = (_a = this.level1Script.afterSelectNode) === null || _a === void 0 ? void 0 : _a.getComponent(LevelLianXian_1Item_1.default).currentNum;
            if (this.level1Script.afterSelectNode && tag.includes(currentNum) && this.level1Script.afterSelectNode && (this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1.default).currentNum != this.nowLianNum || this.currentNum == -1)) {
                this.level1Script.afterSelectNode.scale = 1;
                this.level1Script.redrawAllPointPath();
                this.currentColors();
                this.bingo(this.getNodePos(this.level1Script.currentSelectNode), this.getNodePos(this.level1Script.afterSelectNode), this.currentColor, this.level1Script.afterSelectNode);
                var index = this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1.default).currentNum;
                this.bingoAni(currentNum, index, isIndexLeft);
                this.changeAniNode(false);
                this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1.default).changeAniNode(false);
                this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1.default).itemBg.color = this.currentColor;
                this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1.default).itemBg.active = true;
                this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1.default).itemBg.color = this.currentColor;
                this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1.default).itemBg.active = true;
                // this.le
                var path = this.level1Script.levelName + "/" + this.level1Script.sounds[currentNum - 1];
                this.level1Script.isAllCheckDone();
                if (this.sigleSound != "") {
                    gameEngine_1.managers().soundMgr.stopAllSound();
                    path = this.level1Script.levelName + "/" + this.sigleSound;
                    gameEngine_1.managers().soundMgr.playSound(path, function () {
                        _this.level1Script.checkWin();
                    });
                }
                else {
                    if (this.level1Script.sounds[currentNum - 1] && this.level1Script.sounds[currentNum - 1] != "") {
                        gameEngine_1.managers().soundMgr.playSound(path, function () {
                            _this.level1Script.checkWin();
                        });
                    }
                    else {
                        // if (this.sigleSound == "" || this.sigleSound == null) {
                        this.level1Script.checkWin();
                        // }
                    }
                }
                // if(this.sigleSound != ""){
                //     managers().soundMgr.stopAllSound();
                //     path = this.level1Script.levelName+"/sound/" + this.sigleSound;
                //     managers().soundMgr.playSound(path,()=>{
                //         // this.level1Script.checkWin();
                //     });
                // }else{
                //     if(this.level1Script.sounds[currentNum - 1] == null || this.level1Script.sounds[currentNum-1] == ""){
                //         // this.level1Script.checkWin();
                //     }
                // }
                if ((this.level1Script.sounds[currentNum - 1] == null || this.level1Script.sounds[currentNum - 1] == "") && (this.level1Script.sounds[currentNum - 1] && this.level1Script.sounds[currentNum - 1] != "")) {
                    // this.level1Script.checkWin();
                }
                /** 答对之后，停止音效 */
                if (this.level1Script.isPlaySoundNode) {
                    gameEngine_1.managers().soundMgr.stopAllSound();
                    this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).isStartSoundTime = false;
                    this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).currentTime = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).oldSoundTime;
                    var num2 = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).currentTime.toFixed(1);
                    this.level1Script.isPlaySoundNode.getChildByName("timeLabel").getComponent(cc.Label).string = "" + num2 + "s";
                    this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1.default).soundAni.play("soundAniIdle");
                }
                this.level1Script.isPlaySound = false;
                this.level1Script.isPlaySoundNode = null;
                this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1.default).isBuNengSelect = true;
                this.level1Script.currentSelectNode = null;
                this.level1Script.afterSelectNode.scale = 1;
                this.level1Script.redrawAllPointPath();
                this.level1Script.afterSelectNode = null;
                return;
            }
            else if (this.level1Script.afterSelectNode) {
                this.level1Script.errorSubTime();
                gameEngine_1.managers().soundMgr.playSound('mainSound/error'); // 错误音效
                this.level1Script.currentSelectNode = null;
                this.level1Script.afterSelectNode.scale = 1;
                this.level1Script.redrawAllPointPath();
                this.level1Script.afterSelectNode = null;
                this.level1Script.ctx1.clear();
                this.level1Script.cishuNum = 1;
                return;
            }
            else {
                this.level1Script.currentSelectNode = null;
                this.level1Script.ctx1.clear();
                this.level1Script.cishuNum = 1;
                return;
            }
        }
    };
    LevelLianXian11Item = __decorate([
        ccclass
    ], LevelLianXian11Item);
    return LevelLianXian11Item;
}(LevelLianXian_1Item_1.default));
exports.default = LevelLianXian11Item;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsTGlhblhpYW5cXGxldmVsMjBcXExldmVsTGlhblhpYW4yMEl0ZW0udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkRBQTBEO0FBQzFELG1FQUE4RDtBQUV4RCxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFpRCx1Q0FBbUI7SUFBcEU7O0lBcUdBLENBQUM7SUFwR0csaURBQW1CLEdBQW5CLFVBQW9CLFVBQStCO1FBQW5ELGlCQW1HQzs7UUFsR0csSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsUUFBUTtZQUFFLE9BQU87UUFDeEMsSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsV0FBVyxJQUFJLElBQUksQ0FBQyxZQUFZLENBQUMsaUJBQWlCLEVBQUU7WUFDdkUsNkRBQTZEO1lBQzdELG1CQUFtQjtZQUNuQixNQUFNO1lBQ04sOERBQThEO1lBQzlELG1CQUFtQjtZQUNuQixNQUFNO1lBQ04sSUFBSSxDQUFDLFlBQVksQ0FBQyxpQkFBaUIsQ0FBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDO1lBQzlDLElBQUksQ0FBQyxZQUFZLENBQUMsa0JBQWtCLEVBQUUsQ0FBQztZQUN2QyxJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLGlCQUFpQixDQUFDLFlBQVksQ0FBQyw2QkFBbUIsQ0FBQyxDQUFDLE1BQU0sQ0FBQztZQUN2RixJQUFJLFdBQVcsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLGlCQUFpQixDQUFDLFlBQVksQ0FBQyw2QkFBbUIsQ0FBQyxDQUFDLFlBQVksSUFBSSxDQUFDLENBQUM7WUFDMUcsSUFBSSxVQUFVLFNBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxlQUFlLDBDQUFFLFlBQVksQ0FBQyw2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QkFBTSxJQUFJLElBQUksQ0FBQyxZQUFZLENBQUMsZUFBZSxFQUFFO2dCQUMxQyxJQUFJLENBQUMsWUFBWSxDQUFDLFlBQVksRUFBRSxDQUFDO2dCQUNqQyxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLENBQUEsT0FBTztnQkFDeEQsSUFBSSxDQUFDLFlBQVksQ0FBQyxpQkFBaUIsR0FBRyxJQUFJLENBQUM7Z0JBQzNDLElBQUksQ0FBQyxZQUFZLENBQUMsZUFBZSxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUM7Z0JBQzVDLElBQUksQ0FBQyxZQUFZLENBQUMsa0JBQWtCLEVBQUUsQ0FBQztnQkFDdkMsSUFBSSxDQUFDLFlBQVksQ0FBQyxlQUFlLEdBQUcsSUFBSSxDQUFDO2dCQUN6QyxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQztnQkFDL0IsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO2dCQUMvQixPQUFPO2FBQ1Y7aUJBQU07Z0JBQ0gsSUFBSSxDQUFDLFlBQVksQ0FBQyxpQkFBaUIsR0FBRyxJQUFJLENBQUM7Z0JBQzNDLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO2dCQUMvQixJQUFJLENBQUMsWUFBWSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUM7Z0JBQy9CLE9BQU87YUFDVjtTQUNKO0lBQ0wsQ0FBQztJQXBHZ0IsbUJBQW1CO1FBRHZDLE9BQU87T0FDYSxtQkFBbUIsQ0FxR3ZDO0lBQUQsMEJBQUM7Q0FyR0QsQUFxR0MsQ0FyR2dELDZCQUFtQixHQXFHbkU7a0JBckdvQixtQkFBbUIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBtYW5hZ2VycyB9IGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBMZXZlbExpYW5YaWFuXzFJdGVtIGZyb20gXCIuLi9iYXNlL0xldmVsTGlhblhpYW5fMUl0ZW1cIjtcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsTGlhblhpYW4xMUl0ZW0gZXh0ZW5kcyBMZXZlbExpYW5YaWFuXzFJdGVtIHtcbiAgICBtb3ZlQ29tcG9uZW50Q2FuY2VsKHRvdWNoRXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgaWYgKCF0aGlzLmxldmVsMVNjcmlwdC5jYW5Ub3VjaCkgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kICYmIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlKSB7XG4gICAgICAgICAgICAvLyB0aGlzLmxldmVsMVNjcmlwdC5sZWZ0Tm9kZS5jaGlsZHJlbi5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICAvLyAgICAgbi5zY2FsZSA9IDE7XG4gICAgICAgICAgICAvLyB9KTtcbiAgICAgICAgICAgIC8vIHRoaXMubGV2ZWwxU2NyaXB0LnJpZ2h0Tm9kZS5jaGlsZHJlbi5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICAvLyAgICAgbi5zY2FsZSA9IDE7XG4gICAgICAgICAgICAvLyB9KTtcbiAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlLnNjYWxlID0gMTtcbiAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LnJlZHJhd0FsbFBvaW50UGF0aCgpO1xuICAgICAgICAgICAgbGV0IHRhZyA9IHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS50YWdOdW07XG4gICAgICAgICAgICBsZXQgaXNJbmRleExlZnQgPSB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkubm9kZVJvdGF0aW9uID09IDA7XG4gICAgICAgICAgICBsZXQgY3VycmVudE51bSA9IHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZT8uZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmN1cnJlbnROdW07XG4gICAgICAgICAgICBpZiAodGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlICYmIHRhZy5pbmNsdWRlcyhjdXJyZW50TnVtKSAmJiB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGUgJiYgKHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuY3VycmVudE51bSAhPSB0aGlzLm5vd0xpYW5OdW0gfHwgdGhpcy5jdXJyZW50TnVtID09IC0xKSkge1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZS5zY2FsZSA9IDE7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQucmVkcmF3QWxsUG9pbnRQYXRoKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3JzKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5iaW5nbyh0aGlzLmdldE5vZGVQb3ModGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUpLCB0aGlzLmdldE5vZGVQb3ModGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlKSwgdGhpcy5jdXJyZW50Q29sb3IsIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSk7XG4gICAgICAgICAgICAgICAgbGV0IGluZGV4ID0gdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmN1cnJlbnROdW07XG4gICAgICAgICAgICAgICAgdGhpcy5iaW5nb0FuaShjdXJyZW50TnVtLCBpbmRleCwgaXNJbmRleExlZnQpO1xuICAgICAgICAgICAgICAgIHRoaXMuY2hhbmdlQW5pTm9kZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jaGFuZ2VBbmlOb2RlKGZhbHNlKTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaXRlbUJnLmNvbG9yID0gdGhpcy5jdXJyZW50Q29sb3I7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLml0ZW1CZy5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaXRlbUJnLmNvbG9yID0gdGhpcy5jdXJyZW50Q29sb3I7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5pdGVtQmcuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAvLyB0aGlzLmxlXG4gICAgICAgICAgICAgICAgbGV0IHBhdGg6IHN0cmluZyA9IHRoaXMubGV2ZWwxU2NyaXB0LmxldmVsTmFtZSArIFwiL1wiICsgdGhpcy5sZXZlbDFTY3JpcHQuc291bmRzW2N1cnJlbnROdW0gLSAxXTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc0FsbENoZWNrRG9uZSgpO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLnNpZ2xlU291bmQgIT0gXCJcIikge1xuXG4gICAgICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcEFsbFNvdW5kKCk7XG4gICAgICAgICAgICAgICAgICAgIHBhdGggPSB0aGlzLmxldmVsMVNjcmlwdC5sZXZlbE5hbWUgKyBcIi9cIiArIHRoaXMuc2lnbGVTb3VuZDtcbiAgICAgICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQocGF0aCwgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY2hlY2tXaW4oKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcblxuICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5sZXZlbDFTY3JpcHQuc291bmRzW2N1cnJlbnROdW0gLSAxXSAmJiB0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bSAtIDFdICE9IFwiXCIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKHBhdGgsICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jaGVja1dpbigpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBpZiAodGhpcy5zaWdsZVNvdW5kID09IFwiXCIgfHwgdGhpcy5zaWdsZVNvdW5kID09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jaGVja1dpbigpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8vIGlmKHRoaXMuc2lnbGVTb3VuZCAhPSBcIlwiKXtcbiAgICAgICAgICAgICAgICAvLyAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5zdG9wQWxsU291bmQoKTtcbiAgICAgICAgICAgICAgICAvLyAgICAgcGF0aCA9IHRoaXMubGV2ZWwxU2NyaXB0LmxldmVsTmFtZStcIi9zb3VuZC9cIiArIHRoaXMuc2lnbGVTb3VuZDtcbiAgICAgICAgICAgICAgICAvLyAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQocGF0aCwoKT0+e1xuICAgICAgICAgICAgICAgIC8vICAgICAgICAgLy8gdGhpcy5sZXZlbDFTY3JpcHQuY2hlY2tXaW4oKTtcbiAgICAgICAgICAgICAgICAvLyAgICAgfSk7XG4gICAgICAgICAgICAgICAgLy8gfWVsc2V7XG4gICAgICAgICAgICAgICAgLy8gICAgIGlmKHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1tjdXJyZW50TnVtIC0gMV0gPT0gbnVsbCB8fCB0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bS0xXSA9PSBcIlwiKXtcbiAgICAgICAgICAgICAgICAvLyAgICAgICAgIC8vIHRoaXMubGV2ZWwxU2NyaXB0LmNoZWNrV2luKCk7XG4gICAgICAgICAgICAgICAgLy8gICAgIH1cbiAgICAgICAgICAgICAgICAvLyB9XG5cbiAgICAgICAgICAgICAgICBpZiAoKHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1tjdXJyZW50TnVtIC0gMV0gPT0gbnVsbCB8fCB0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bSAtIDFdID09IFwiXCIpICYmICh0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bSAtIDFdICYmIHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1tjdXJyZW50TnVtIC0gMV0gIT0gXCJcIikpIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gdGhpcy5sZXZlbDFTY3JpcHQuY2hlY2tXaW4oKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAvKiog562U5a+55LmL5ZCO77yM5YGc5q2i6Z+z5pWIICovXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZSkge1xuICAgICAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnN0b3BBbGxTb3VuZCgpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmlzU3RhcnRTb3VuZFRpbWUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50VGltZSA9IHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkub2xkU291bmRUaW1lO1xuICAgICAgICAgICAgICAgICAgICBsZXQgbnVtMiA9IHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuY3VycmVudFRpbWUudG9GaXhlZCgxKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENoaWxkQnlOYW1lKFwidGltZUxhYmVsXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gXCJcIiArIG51bTIgKyBcInNcIjtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5zb3VuZEFuaS5wbGF5KFwic291bmRBbmlJZGxlXCIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZCA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmlzQnVOZW5nU2VsZWN0ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlLnNjYWxlID0gMTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZWRyYXdBbGxQb2ludFBhdGgoKTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGUgPSBudWxsO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuZXJyb3JTdWJUaW1lKCk7XG4gICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9lcnJvcicpOy8vIOmUmeivr+mfs+aViFxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGUuc2NhbGUgPSAxO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LnJlZHJhd0FsbFBvaW50UGF0aCgpO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3R4MS5jbGVhcigpO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmNpc2h1TnVtID0gMTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLmNsZWFyKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY2lzaHVOdW0gPSAxO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cbiJdfQ==