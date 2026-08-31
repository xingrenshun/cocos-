
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '6c2a6dFpRVGKoR9q14stH7K', 'LevelLianXian20');
// scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20.ts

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
var LevelLianXian_1_1 = require("../base/LevelLianXian_1");
var LevelLianXian_1Item_1 = require("../base/LevelLianXian_1Item");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var LevelLianXian11 = /** @class */ (function (_super) {
    __extends(LevelLianXian11, _super);
    function LevelLianXian11() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.time = 100;
        _this.sps = [];
        _this.spNode = null;
        _this.spParamsStr = [
            ["麻烦给我的爱人来一杯Mojito", "我喜欢阅读她微醺时的眼眸", "《Mojito》"],
            ["为什么这样子", "你拉着我说你有些犹豫", "《半岛铁盒》"],
            ["我表情悠哉 跳个大概 动作轻松自在 你学不来", "霓虹的招牌 调整好状态 在华丽的城市 等待醒来", "《本草纲目》"],
            ["躺在你学校的操场看星空", "教室里的灯还亮着你没走", "《等你下课》"],
            ["谁在用琵琶弹奏", "一曲东风破", "《东风破》"],
            ["雨下整夜", "我的爱溢出就像雨水", "《七里香》"],
            ["刮风这天 我试过握着你手", "但偏偏 雨渐渐 大到我看你不见", "《晴天》"]
        ];
        return _this;
    }
    LevelLianXian11.prototype.start = function () {
        if (gameEngine_1.services().ossSrv.getPlatform() != "tt")
            this.isCountDown = false;
        _super.prototype.start.call(this);
    };
    LevelLianXian11.prototype.binGoAni = function (num, index, isLeft) {
        // this.changeTxt(index - 1);
        // this.resetSp();
        // let sp = this.spNode.getChildByName("mask").getChildByName("sp").getComponent(cc.Sprite);
        // let ani = sp.node.getComponent(cc.Animation);
        // // sp.spriteFrame = null;
        // let sps = "";
        // if(isLeft){
        //     sps = index+"_"+num;
        // }else{
        //     sps = num+"_"+index;
        // }
        // let indexNum:number = this.getSpsIndex(index);
        // sp.spriteFrame = this.sps[indexNum];
        // cc.Tween.stopAllByTarget(sp.node);
        // sp.node.opacity = 0;
        // cc.tween(sp.node).to(0.1,{opacity:255}).start();
        // ani.play("spShark");
        // let tween = cc.tween(sp.node).to(0.05,{angle:2,x:20},{easing:cc.easing.backOut}).to(0.05,{angle:x:0},{easing:cc.easing.backIn}).to(0.05,{angle:-2,x:-20},{easing:cc.easing.backOut}).to(0.05,{angle:0,x:0},{easing:cc.easing.backIn}).start();
    };
    LevelLianXian11.prototype.changeTxt = function (index) {
        var label = this.spNode.getChildByName("nameLabel");
        var label1 = this.spNode.getChildByName("nameLabel1");
        var label2 = this.spNode.getChildByName("nameLabel2");
        label.getComponent(cc.Label).string = this.spParamsStr[index][2]; //名字
        var lyric1 = this.spParamsStr[index][0];
        var lyric2 = this.spParamsStr[index][1]; //俩歌词
        label1.getComponent(cc.Label).string = lyric1;
        label2.getComponent(cc.Label).string = lyric2;
    };
    LevelLianXian11.prototype.resetSp = function () {
        var label = this.spNode.getChildByName("nameLabel");
        var label1 = this.spNode.getChildByName("nameLabel1");
        var label2 = this.spNode.getChildByName("nameLabel2");
        label.getComponent(cc.Label).string = ""; //名字置空
        label1.removeAllChildren();
        label2.removeAllChildren();
        // label1.getComponent(cc.Label).string = "";
        // label2.getComponent(cc.Label).string = "";
        // soundGol.getComponent(cc.Label).string = "";
        // soundGo2l.getComponent(cc.Label).string = "";
        // soundGo.width = 0;
        // soundGo2.width = 0;
        cc.Tween.stopAllByTarget(label1);
        cc.Tween.stopAllByTarget(label2);
    };
    LevelLianXian11.prototype.getSpsIndex = function (index) {
        var indexNum = -1;
        // let path: string = this.levelName+"/sound/" + index;
        // managers().soundMgr.stopAllSound();
        // managers().soundMgr.playSound(path);
        switch (index) {
            case "1_3":
                indexNum = 0;
                break;
            case "1_2":
                indexNum = 1;
                break;
            case "2_2":
                indexNum = 2;
                break;
            case "2_1":
                indexNum = 3;
                break;
            case "3_5":
                indexNum = 4;
                break;
            case "3_4":
                indexNum = 5;
                break;
            case "4_1":
                indexNum = 6;
                break;
            case "5_7":
                indexNum = 7;
                break;
            case "5_6":
                indexNum = 8;
                break;
            case "6_6":
                indexNum = 9;
                break;
            case "7_4":
                indexNum = 10;
                break;
        }
        this.changeTxt(indexNum);
        // this.checkWin();
        return indexNum;
    };
    LevelLianXian11.prototype.checkWin = function () {
        console.warn("??????zmhs");
        var leftNodes = this.leftNode.children;
        for (var i = 0; i < leftNodes.length; i++) {
            var n = leftNodes[i];
            if (!n.getComponent(LevelLianXian_1Item_1.default).currentWayPoint) {
                return;
            }
        }
        console.warn("??????zmhs");
        this.canTouch = false;
        this.Win(1);
        this.isStartTime = false;
        this.isPlaySound = true;
    };
    __decorate([
        property({ type: cc.SpriteFrame, displayName: "图片名字" })
    ], LevelLianXian11.prototype, "sps", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "图片节点" })
    ], LevelLianXian11.prototype, "spNode", void 0);
    LevelLianXian11 = __decorate([
        ccclass
    ], LevelLianXian11);
    return LevelLianXian11;
}(LevelLianXian_1_1.default));
exports.default = LevelLianXian11;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsTGlhblhpYW5cXGxldmVsMjBcXExldmVsTGlhblhpYW4yMC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSw2REFBMEU7QUFDMUUsMkRBQXNEO0FBQ3RELG1FQUE4RDtBQUV4RCxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUE2QyxtQ0FBZTtJQUE1RDtRQUFBLHFFQTBJQztRQXpJRyxVQUFJLEdBQVcsR0FBRyxDQUFDO1FBRW5CLFNBQUcsR0FBcUIsRUFBRSxDQUFDO1FBRzNCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFFdkIsaUJBQVcsR0FBZTtZQUN0QixDQUFDLGtCQUFrQixFQUFFLGNBQWMsRUFBRSxVQUFVLENBQUM7WUFDaEQsQ0FBQyxRQUFRLEVBQUUsWUFBWSxFQUFFLFFBQVEsQ0FBQztZQUNsQyxDQUFDLHdCQUF3QixFQUFFLHlCQUF5QixFQUFFLFFBQVEsQ0FBQztZQUMvRCxDQUFDLGFBQWEsRUFBRSxhQUFhLEVBQUUsUUFBUSxDQUFDO1lBQ3hDLENBQUMsU0FBUyxFQUFFLE9BQU8sRUFBRSxPQUFPLENBQUM7WUFDN0IsQ0FBQyxNQUFNLEVBQUUsV0FBVyxFQUFFLE9BQU8sQ0FBQztZQUM5QixDQUFDLGNBQWMsRUFBRSxpQkFBaUIsRUFBRSxNQUFNLENBQUM7U0FBQyxDQUFDOztJQTJIckQsQ0FBQztJQXpIRywrQkFBSyxHQUFMO1FBQ0ksSUFBSSxxQkFBUSxFQUFFLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRSxJQUFJLElBQUk7WUFBRSxJQUFJLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQztRQUN0RSxpQkFBTSxLQUFLLFdBQUUsQ0FBQztJQUNsQixDQUFDO0lBRUQsa0NBQVEsR0FBUixVQUFTLEdBQVcsRUFBRSxLQUFhLEVBQUUsTUFBZTtRQUVoRCw2QkFBNkI7UUFDN0Isa0JBQWtCO1FBQ2xCLDRGQUE0RjtRQUM1RixnREFBZ0Q7UUFDaEQsNEJBQTRCO1FBQzVCLGdCQUFnQjtRQUNoQixjQUFjO1FBQ2QsMkJBQTJCO1FBQzNCLFNBQVM7UUFDVCwyQkFBMkI7UUFDM0IsSUFBSTtRQUNKLGlEQUFpRDtRQUNqRCx1Q0FBdUM7UUFFdkMscUNBQXFDO1FBQ3JDLHVCQUF1QjtRQUN2QixtREFBbUQ7UUFDbkQsdUJBQXVCO1FBQ3ZCLGlQQUFpUDtJQUNyUCxDQUFDO0lBRUQsbUNBQVMsR0FBVCxVQUFVLEtBQWE7UUFDbkIsSUFBSSxLQUFLLEdBQVksSUFBSSxDQUFDLE1BQU0sQ0FBQyxjQUFjLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDN0QsSUFBSSxNQUFNLEdBQVksSUFBSSxDQUFDLE1BQU0sQ0FBQyxjQUFjLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDL0QsSUFBSSxNQUFNLEdBQVksSUFBSSxDQUFDLE1BQU0sQ0FBQyxjQUFjLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDL0QsS0FBSyxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQSxJQUFJO1FBRXJFLElBQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDMUMsSUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFBLEtBQUs7UUFFL0MsTUFBTSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsTUFBTSxHQUFHLE1BQU0sQ0FBQTtRQUM3QyxNQUFNLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQyxNQUFNLEdBQUcsTUFBTSxDQUFBO0lBQ2pELENBQUM7SUFFRCxpQ0FBTyxHQUFQO1FBQ0ksSUFBSSxLQUFLLEdBQVksSUFBSSxDQUFDLE1BQU0sQ0FBQyxjQUFjLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDN0QsSUFBSSxNQUFNLEdBQVksSUFBSSxDQUFDLE1BQU0sQ0FBQyxjQUFjLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDL0QsSUFBSSxNQUFNLEdBQVksSUFBSSxDQUFDLE1BQU0sQ0FBQyxjQUFjLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDL0QsS0FBSyxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsTUFBTSxHQUFHLEVBQUUsQ0FBQyxDQUFBLE1BQU07UUFFL0MsTUFBTSxDQUFDLGlCQUFpQixFQUFFLENBQUM7UUFDM0IsTUFBTSxDQUFDLGlCQUFpQixFQUFFLENBQUM7UUFFM0IsNkNBQTZDO1FBQzdDLDZDQUE2QztRQUM3QywrQ0FBK0M7UUFDL0MsZ0RBQWdEO1FBQ2hELHFCQUFxQjtRQUNyQixzQkFBc0I7UUFFdEIsRUFBRSxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDakMsRUFBRSxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsTUFBTSxDQUFDLENBQUM7SUFDckMsQ0FBQztJQUVELHFDQUFXLEdBQVgsVUFBWSxLQUFhO1FBQ3JCLElBQUksUUFBUSxHQUFXLENBQUMsQ0FBQyxDQUFDO1FBQzFCLHVEQUF1RDtRQUN2RCxzQ0FBc0M7UUFDdEMsdUNBQXVDO1FBQ3ZDLFFBQVEsS0FBSyxFQUFFO1lBQ1gsS0FBSyxLQUFLO2dCQUNOLFFBQVEsR0FBRyxDQUFDLENBQUM7Z0JBQ2IsTUFBTTtZQUNWLEtBQUssS0FBSztnQkFDTixRQUFRLEdBQUcsQ0FBQyxDQUFDO2dCQUNiLE1BQU07WUFDVixLQUFLLEtBQUs7Z0JBQ04sUUFBUSxHQUFHLENBQUMsQ0FBQztnQkFDYixNQUFNO1lBQ1YsS0FBSyxLQUFLO2dCQUNOLFFBQVEsR0FBRyxDQUFDLENBQUM7Z0JBQ2IsTUFBTTtZQUNWLEtBQUssS0FBSztnQkFDTixRQUFRLEdBQUcsQ0FBQyxDQUFDO2dCQUNiLE1BQU07WUFDVixLQUFLLEtBQUs7Z0JBQ04sUUFBUSxHQUFHLENBQUMsQ0FBQztnQkFDYixNQUFNO1lBQ1YsS0FBSyxLQUFLO2dCQUNOLFFBQVEsR0FBRyxDQUFDLENBQUM7Z0JBQ2IsTUFBTTtZQUNWLEtBQUssS0FBSztnQkFDTixRQUFRLEdBQUcsQ0FBQyxDQUFDO2dCQUNiLE1BQU07WUFDVixLQUFLLEtBQUs7Z0JBQ04sUUFBUSxHQUFHLENBQUMsQ0FBQztnQkFDYixNQUFNO1lBQ1YsS0FBSyxLQUFLO2dCQUNOLFFBQVEsR0FBRyxDQUFDLENBQUM7Z0JBQ2IsTUFBTTtZQUNWLEtBQUssS0FBSztnQkFDTixRQUFRLEdBQUcsRUFBRSxDQUFDO2dCQUNkLE1BQU07U0FDYjtRQUNELElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDekIsbUJBQW1CO1FBQ25CLE9BQU8sUUFBUSxDQUFDO0lBQ3BCLENBQUM7SUFFRCxrQ0FBUSxHQUFSO1FBQ0ksT0FBTyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQTtRQUMxQixJQUFJLFNBQVMsR0FBYyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQztRQUNsRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsU0FBUyxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUN2QyxJQUFJLENBQUMsR0FBRyxTQUFTLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDckIsSUFBSSxDQUFDLENBQUMsQ0FBQyxZQUFZLENBQUMsNkJBQW1CLENBQUMsQ0FBQyxlQUFlLEVBQUU7Z0JBQ3RELE9BQU87YUFDVjtTQUNKO1FBQ0QsT0FBTyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQTtRQUMxQixJQUFJLENBQUMsUUFBUSxHQUFHLEtBQUssQ0FBQztRQUN0QixJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ1osSUFBSSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUM7UUFDekIsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUM7SUFDNUIsQ0FBQztJQXRJRDtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsV0FBVyxFQUFFLFdBQVcsRUFBRSxNQUFNLEVBQUUsQ0FBQztnREFDN0I7SUFHM0I7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksRUFBRSxXQUFXLEVBQUUsTUFBTSxFQUFFLENBQUM7bURBQzFCO0lBTk4sZUFBZTtRQURuQyxPQUFPO09BQ2EsZUFBZSxDQTBJbkM7SUFBRCxzQkFBQztDQTFJRCxBQTBJQyxDQTFJNEMseUJBQWUsR0EwSTNEO2tCQTFJb0IsZUFBZSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7IG1hbmFnZXJzLCBzZXJ2aWNlcyB9IGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBMZXZlbExpYW5YaWFuXzEgZnJvbSBcIi4uL2Jhc2UvTGV2ZWxMaWFuWGlhbl8xXCI7XG5pbXBvcnQgTGV2ZWxMaWFuWGlhbl8xSXRlbSBmcm9tIFwiLi4vYmFzZS9MZXZlbExpYW5YaWFuXzFJdGVtXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMZXZlbExpYW5YaWFuMTEgZXh0ZW5kcyBMZXZlbExpYW5YaWFuXzEge1xuICAgIHRpbWU6IG51bWJlciA9IDEwMDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TcHJpdGVGcmFtZSwgZGlzcGxheU5hbWU6IFwi5Zu+54mH5ZCN5a2XXCIgfSlcbiAgICBzcHM6IGNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIuWbvueJh+iKgueCuVwiIH0pXG4gICAgc3BOb2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIHNwUGFyYW1zU3RyOiBzdHJpbmdbXVtdID0gW1xuICAgICAgICBbXCLpurvng6bnu5nmiJHnmoTniLHkurrmnaXkuIDmna9Nb2ppdG9cIiwgXCLmiJHllpzmrKLpmIXor7vlpbnlvq7phrrml7bnmoTnnLznnLhcIiwgXCLjgIpNb2ppdG/jgItcIl0sXG4gICAgICAgIFtcIuS4uuS7gOS5iOi/meagt+WtkFwiLCBcIuS9oOaLieedgOaIkeivtOS9oOacieS6m+eKueixq1wiLCBcIuOAiuWNiuWym+mTgeebkuOAi1wiXSxcbiAgICAgICAgW1wi5oiR6KGo5oOF5oKg5ZOJIOi3s+S4quWkp+amgiDliqjkvZzovbvmnb7oh6rlnKgg5L2g5a2m5LiN5p2lXCIsIFwi6ZyT6Jm555qE5oub54mMIOiwg+aVtOWlveeKtuaAgSDlnKjljY7kuL3nmoTln47luIIg562J5b6F6YaS5p2lXCIsIFwi44CK5pys6I2J57qy55uu44CLXCJdLFxuICAgICAgICBbXCLourrlnKjkvaDlrabmoKHnmoTmk43lnLrnnIvmmJ/nqbpcIiwgXCLmlZnlrqTph4znmoTnga/ov5jkuq7nnYDkvaDmsqHotbBcIiwgXCLjgIrnrYnkvaDkuIvor77jgItcIl0sXG4gICAgICAgIFtcIuiwgeWcqOeUqOeQteeQtuW8ueWlj1wiLCBcIuS4gOabsuS4nOmjjuegtFwiLCBcIuOAiuS4nOmjjuegtOOAi1wiXSxcbiAgICAgICAgW1wi6Zuo5LiL5pW05aScXCIsIFwi5oiR55qE54ix5rqi5Ye65bCx5YOP6Zuo5rC0XCIsIFwi44CK5LiD6YeM6aaZ44CLXCJdLFxuICAgICAgICBbXCLliK7po47ov5nlpKkg5oiR6K+V6L+H5o+h552A5L2g5omLXCIsIFwi5L2G5YGP5YGPIOmbqOa4kOa4kCDlpKfliLDmiJHnnIvkvaDkuI3op4FcIiwgXCLjgIrmmbTlpKnjgItcIl1dO1xuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIGlmIChzZXJ2aWNlcygpLm9zc1Nydi5nZXRQbGF0Zm9ybSgpICE9IFwidHRcIikgdGhpcy5pc0NvdW50RG93biA9IGZhbHNlO1xuICAgICAgICBzdXBlci5zdGFydCgpO1xuICAgIH1cblxuICAgIGJpbkdvQW5pKG51bTogbnVtYmVyLCBpbmRleDogbnVtYmVyLCBpc0xlZnQ6IGJvb2xlYW4pIHtcblxuICAgICAgICAvLyB0aGlzLmNoYW5nZVR4dChpbmRleCAtIDEpO1xuICAgICAgICAvLyB0aGlzLnJlc2V0U3AoKTtcbiAgICAgICAgLy8gbGV0IHNwID0gdGhpcy5zcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJtYXNrXCIpLmdldENoaWxkQnlOYW1lKFwic3BcIikuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgIC8vIGxldCBhbmkgPSBzcC5ub2RlLmdldENvbXBvbmVudChjYy5BbmltYXRpb24pO1xuICAgICAgICAvLyAvLyBzcC5zcHJpdGVGcmFtZSA9IG51bGw7XG4gICAgICAgIC8vIGxldCBzcHMgPSBcIlwiO1xuICAgICAgICAvLyBpZihpc0xlZnQpe1xuICAgICAgICAvLyAgICAgc3BzID0gaW5kZXgrXCJfXCIrbnVtO1xuICAgICAgICAvLyB9ZWxzZXtcbiAgICAgICAgLy8gICAgIHNwcyA9IG51bStcIl9cIitpbmRleDtcbiAgICAgICAgLy8gfVxuICAgICAgICAvLyBsZXQgaW5kZXhOdW06bnVtYmVyID0gdGhpcy5nZXRTcHNJbmRleChpbmRleCk7XG4gICAgICAgIC8vIHNwLnNwcml0ZUZyYW1lID0gdGhpcy5zcHNbaW5kZXhOdW1dO1xuXG4gICAgICAgIC8vIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldChzcC5ub2RlKTtcbiAgICAgICAgLy8gc3Aubm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgICAgLy8gY2MudHdlZW4oc3Aubm9kZSkudG8oMC4xLHtvcGFjaXR5OjI1NX0pLnN0YXJ0KCk7XG4gICAgICAgIC8vIGFuaS5wbGF5KFwic3BTaGFya1wiKTtcbiAgICAgICAgLy8gbGV0IHR3ZWVuID0gY2MudHdlZW4oc3Aubm9kZSkudG8oMC4wNSx7YW5nbGU6Mix4OjIwfSx7ZWFzaW5nOmNjLmVhc2luZy5iYWNrT3V0fSkudG8oMC4wNSx7YW5nbGU6eDowfSx7ZWFzaW5nOmNjLmVhc2luZy5iYWNrSW59KS50bygwLjA1LHthbmdsZTotMix4Oi0yMH0se2Vhc2luZzpjYy5lYXNpbmcuYmFja091dH0pLnRvKDAuMDUse2FuZ2xlOjAseDowfSx7ZWFzaW5nOmNjLmVhc2luZy5iYWNrSW59KS5zdGFydCgpO1xuICAgIH1cblxuICAgIGNoYW5nZVR4dChpbmRleDogbnVtYmVyKSB7XG4gICAgICAgIGxldCBsYWJlbDogY2MuTm9kZSA9IHRoaXMuc3BOb2RlLmdldENoaWxkQnlOYW1lKFwibmFtZUxhYmVsXCIpO1xuICAgICAgICBsZXQgbGFiZWwxOiBjYy5Ob2RlID0gdGhpcy5zcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJuYW1lTGFiZWwxXCIpO1xuICAgICAgICBsZXQgbGFiZWwyOiBjYy5Ob2RlID0gdGhpcy5zcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJuYW1lTGFiZWwyXCIpO1xuICAgICAgICBsYWJlbC5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IHRoaXMuc3BQYXJhbXNTdHJbaW5kZXhdWzJdOy8v5ZCN5a2XXG5cbiAgICAgICAgY29uc3QgbHlyaWMxID0gdGhpcy5zcFBhcmFtc1N0cltpbmRleF1bMF07XG4gICAgICAgIGNvbnN0IGx5cmljMiA9IHRoaXMuc3BQYXJhbXNTdHJbaW5kZXhdWzFdOy8v5L+p5q2M6K+NXG5cbiAgICAgICAgbGFiZWwxLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gbHlyaWMxXG4gICAgICAgIGxhYmVsMi5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IGx5cmljMlxuICAgIH1cblxuICAgIHJlc2V0U3AoKSB7XG4gICAgICAgIGxldCBsYWJlbDogY2MuTm9kZSA9IHRoaXMuc3BOb2RlLmdldENoaWxkQnlOYW1lKFwibmFtZUxhYmVsXCIpO1xuICAgICAgICBsZXQgbGFiZWwxOiBjYy5Ob2RlID0gdGhpcy5zcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJuYW1lTGFiZWwxXCIpO1xuICAgICAgICBsZXQgbGFiZWwyOiBjYy5Ob2RlID0gdGhpcy5zcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJuYW1lTGFiZWwyXCIpO1xuICAgICAgICBsYWJlbC5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IFwiXCI7Ly/lkI3lrZfnva7nqbpcblxuICAgICAgICBsYWJlbDEucmVtb3ZlQWxsQ2hpbGRyZW4oKTtcbiAgICAgICAgbGFiZWwyLnJlbW92ZUFsbENoaWxkcmVuKCk7XG5cbiAgICAgICAgLy8gbGFiZWwxLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gXCJcIjtcbiAgICAgICAgLy8gbGFiZWwyLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gXCJcIjtcbiAgICAgICAgLy8gc291bmRHb2wuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIlwiO1xuICAgICAgICAvLyBzb3VuZEdvMmwuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIlwiO1xuICAgICAgICAvLyBzb3VuZEdvLndpZHRoID0gMDtcbiAgICAgICAgLy8gc291bmRHbzIud2lkdGggPSAwO1xuXG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldChsYWJlbDEpO1xuICAgICAgICBjYy5Ud2Vlbi5zdG9wQWxsQnlUYXJnZXQobGFiZWwyKTtcbiAgICB9XG5cbiAgICBnZXRTcHNJbmRleChpbmRleDogc3RyaW5nKSB7XG4gICAgICAgIGxldCBpbmRleE51bTogbnVtYmVyID0gLTE7XG4gICAgICAgIC8vIGxldCBwYXRoOiBzdHJpbmcgPSB0aGlzLmxldmVsTmFtZStcIi9zb3VuZC9cIiArIGluZGV4O1xuICAgICAgICAvLyBtYW5hZ2VycygpLnNvdW5kTWdyLnN0b3BBbGxTb3VuZCgpO1xuICAgICAgICAvLyBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChwYXRoKTtcbiAgICAgICAgc3dpdGNoIChpbmRleCkge1xuICAgICAgICAgICAgY2FzZSBcIjFfM1wiOlxuICAgICAgICAgICAgICAgIGluZGV4TnVtID0gMDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCIxXzJcIjpcbiAgICAgICAgICAgICAgICBpbmRleE51bSA9IDE7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwiMl8yXCI6XG4gICAgICAgICAgICAgICAgaW5kZXhOdW0gPSAyO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBcIjJfMVwiOlxuICAgICAgICAgICAgICAgIGluZGV4TnVtID0gMztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCIzXzVcIjpcbiAgICAgICAgICAgICAgICBpbmRleE51bSA9IDQ7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwiM180XCI6XG4gICAgICAgICAgICAgICAgaW5kZXhOdW0gPSA1O1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBcIjRfMVwiOlxuICAgICAgICAgICAgICAgIGluZGV4TnVtID0gNjtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCI1XzdcIjpcbiAgICAgICAgICAgICAgICBpbmRleE51bSA9IDc7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwiNV82XCI6XG4gICAgICAgICAgICAgICAgaW5kZXhOdW0gPSA4O1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBcIjZfNlwiOlxuICAgICAgICAgICAgICAgIGluZGV4TnVtID0gOTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCI3XzRcIjpcbiAgICAgICAgICAgICAgICBpbmRleE51bSA9IDEwO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2hhbmdlVHh0KGluZGV4TnVtKTtcbiAgICAgICAgLy8gdGhpcy5jaGVja1dpbigpO1xuICAgICAgICByZXR1cm4gaW5kZXhOdW07XG4gICAgfVxuXG4gICAgY2hlY2tXaW4oKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihcIj8/Pz8/P3ptaHNcIilcbiAgICAgICAgbGV0IGxlZnROb2RlczogY2MuTm9kZVtdID0gdGhpcy5sZWZ0Tm9kZS5jaGlsZHJlbjtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZWZ0Tm9kZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBuID0gbGVmdE5vZGVzW2ldO1xuICAgICAgICAgICAgaWYgKCFuLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50V2F5UG9pbnQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY29uc29sZS53YXJuKFwiPz8/Pz8/em1oc1wiKVxuICAgICAgICB0aGlzLmNhblRvdWNoID0gZmFsc2U7XG4gICAgICAgIHRoaXMuV2luKDEpO1xuICAgICAgICB0aGlzLmlzU3RhcnRUaW1lID0gZmFsc2U7XG4gICAgICAgIHRoaXMuaXNQbGF5U291bmQgPSB0cnVlO1xuICAgIH1cbn1cbiJdfQ==