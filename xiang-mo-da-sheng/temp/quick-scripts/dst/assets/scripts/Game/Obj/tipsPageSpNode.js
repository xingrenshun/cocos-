
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/tipsPageSpNode.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'dfdec/ubdRPTqT73DOzLK8b', 'tipsPageSpNode');
// scripts/Game/Obj/tipsPageSpNode.ts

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
var TipsPage_1 = require("../Page/TipsPage");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var tipsPageSpNode = /** @class */ (function (_super) {
    __extends(tipsPageSpNode, _super);
    function tipsPageSpNode() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.maskNode = null;
        _this.sensitivityNum = 0.5;
        _this.oldScale = 0.3;
        _this.touchOne = null;
        _this.touchTwo = null;
        _this.tipsPage = null;
        _this.maxScale = 2;
        _this.moveMul = 1;
        _this.scaleMul = 1;
        _this.isTouchTwo = false;
        _this.isAni = false;
        _this.clickCount = 0;
        return _this;
    }
    tipsPageSpNode.prototype.onLoad = function () {
        this.node.on('touchstart', this.onTouchStart, this);
        this.node.on('touchmove', this.onTouchMove, this);
        this.node.on('touchend', this.onTouchEnd, this);
        this.node.on('touchcancel', this.onTouchCancel, this);
    };
    tipsPageSpNode.prototype.onTouchStart = function (e) {
        if (!this.touchTwo && this.touchOne)
            this.touchTwo = e.touch;
        if (!this.touchOne)
            this.touchOne = e.touch;
        this.isTouchTwo = false;
    };
    tipsPageSpNode.prototype.onTouchMove = function (e) {
        e.stopPropagation();
        // if (Normallevel134._instance.isPlaySound) return;
        var touches = e.getTouches();
        var touchPos = e.getLocation();
        var startTouchPos = e.getStartLocation();
        if (touchPos.sub(startTouchPos).mag() > 20) {
            this.isTouchTwo = true;
        }
        if (touches.length == 1) {
            var maxXDistance = ((this.node.width * this.node.scale) - this.node.width) / 2;
            var maxYDistance = ((this.node.height * this.node.scale) - this.node.height) / 2;
            var delta = e.getDelta().mulSelf(this.moveMul);
            var dx = delta.x;
            var dy = delta.y;
            if (this.node.x + dx < -maxXDistance) {
                dx = 0;
            }
            if (this.node.x + dx > maxXDistance) {
                dx = 0;
            }
            if (this.node.y + dy < -maxYDistance) {
                dy = 0;
            }
            if (this.node.y + dy > maxYDistance) {
                dy = 0;
            }
            this.node.x += dx;
            this.node.y += dy;
        }
        if (touches.length == 2) {
            var touch1 = touches[0], touch2 = touches[1];
            var delta1 = touch1.getDelta();
            var delta2 = touch2.getDelta();
            var touchPoint1 = this.node.convertToNodeSpaceAR(touch1.getLocation());
            var touchPoint2 = this.node.convertToNodeSpaceAR(touch2.getLocation());
            var distance = touchPoint1.sub(touchPoint2);
            var delta = delta1.sub(delta2).mulSelf(this.scaleMul);
            var scale = 1;
            if (Math.abs(distance.x) > Math.abs(distance.y)) {
                scale = (distance.x + delta.x) / distance.x * this.node.scaleX;
            }
            else {
                scale = (distance.y + delta.y) / distance.y * this.node.scaleY;
            }
            var pos = touchPoint2.add(cc.v2(distance.x / 2, distance.y / 2));
            //console.log("pos:",Math.floor(pos.x),Math.floor(pos.y));
            //滑轮缩放大小
            var scX = scale;
            //当前缩放值与原来缩放值之差
            var disScale = scX - this.node.scaleX;
            //当前点击的坐标与缩放值差像乘 
            var gapPos = pos.scale(cc.v2(disScale, disScale));
            //当前node坐标位置减去点击 点击坐标和缩放值的值
            var mapPos = this.node.getPosition().sub(gapPos);
            //console.log("mapPos:",Math.floor(mapPos.x),Math.floor(mapPos.y));
            //放大缩小
            if (this.isMinScale(scale))
                return;
            if (this.isMaxScale(scale))
                return;
            this.node.setScale(scale, scale);
            // let pre3 = cc.instantiate(this.redPre)
            // this.pre3 = pre3;
            // pre3.setPosition(pos)
            // pre3.scaleX = 2
            // pre3.scaleY = 2
            // this.node.addChild(pre3);
            //移动地图坐标
            this.node.setPosition(mapPos);
            this.fixPos(cc.v2(0, 0));
        }
    };
    tipsPageSpNode.prototype.onTouchEnd = function (e) {
        var _this = this;
        // let touchs = e.getTouches();
        if (this.isTouchTwo)
            return;
        // console.log(touchs.length,"?????????????????")
        // console.log("松开节点????????????");
        // if (this.node.scale <= 1) {
        //     this.node.scale = 1;
        //     this.node.setPosition(cc.Vec3.ZERO);
        // }
        if (this.isAni)
            return;
        this.clickCount++;
        if (this.clickCount == 1) {
            this.scheduleOnce(this.hideSp, 0.2);
            // this.clickCount = 0;
        }
        else {
            this.unschedule(this.hideSp);
            this.isAni = true;
            this.clickCount = 0;
            if (this.node.scale > 1) {
                cc.tween(this.node).to(0.2, { scale: 1, x: 0, y: 0 }).call(function () {
                    _this.isAni = false;
                }).start();
            }
            else {
                cc.tween(this.node).to(0.2, { scale: 1.5 }).call(function () {
                    _this.isAni = false;
                }).start();
            }
        }
    };
    tipsPageSpNode.prototype.onDisable = function () {
        this.node.scale = 1;
        this.isAni = false;
        this.isTouchTwo = false;
    };
    tipsPageSpNode.prototype.hideSp = function () {
        var _a, _b;
        this.clickCount = 0;
        (_a = this.tipsPage) === null || _a === void 0 ? void 0 : _a.closeSpScale();
        (_b = this.tipsPage) === null || _b === void 0 ? void 0 : _b.closeAnswerScale();
    };
    tipsPageSpNode.prototype.onTouchCancel = function (e) {
        // console.log("离开节点?????????");
        // if (this.node.scale <= 1) {
        //     this.node.scale = 1;
        //     this.node.setPosition(cc.Vec3.ZERO);
        // }
    };
    //修正坐标
    tipsPageSpNode.prototype.fixPos = function (delta) {
        var x = this.node.x + delta.x;
        var y = this.node.y + delta.y;
        var cW = this.node.width * this.node.scaleX;
        var cH = this.node.height * this.node.scaleY;
        var winSize = cc.size(this.node.getContentSize()); //cc.winSize
        var xMin = -cW / 2 + winSize.width / 2;
        var xMax = cW / 2 - winSize.width / 2;
        var yMin = -cH / 2 + winSize.height / 2;
        var yMax = cH / 2 - winSize.height / 2;
        x = x > xMax ? xMax : x;
        x = x < xMin ? xMin : x;
        y = y > yMax ? yMax : y;
        y = y < yMin ? yMin : y;
        //console.log("移动",x,y);
        // cc.vv.mapPos = cc.v2(x, y);
        // cc.vv.mapScale = this.node.scaleX;
        this.node.setPosition(cc.v2(x, y));
    };
    //是否最大缩放
    tipsPageSpNode.prototype.isMaxScale = function (sc) {
        return sc > this.maxScale;
    };
    //是否最小缩放
    tipsPageSpNode.prototype.isMinScale = function (sc) {
        // return false;
        return this.getMinScale() > sc;
    };
    //获取最小缩放比
    tipsPageSpNode.prototype.getMinScale = function () {
        return 1;
        //console.log(cc.view.getCanvasSize().width,cc.view.getCanvasSize().height)
        //console.log(cc.winSize.width,cc.winSize.height)
        var windowSize = cc.size(this.node.parent.getContentSize()); //cc.winSize;
        var mapRect = this.node;
        var scaleX = windowSize.width / mapRect.width;
        var scaleY = windowSize.height / mapRect.height;
        var scale = scaleX > scaleY ? scaleX : scaleY;
        //console.log("scale",scale)
        return scale;
    };
    __decorate([
        property({ type: cc.Node, displayName: "mask节点" })
    ], tipsPageSpNode.prototype, "maskNode", void 0);
    __decorate([
        property({ type: TipsPage_1.default, displayName: "提示界面" })
    ], tipsPageSpNode.prototype, "tipsPage", void 0);
    __decorate([
        property({ displayName: "最大缩放倍数" })
    ], tipsPageSpNode.prototype, "maxScale", void 0);
    __decorate([
        property({ type: cc.Float })
    ], tipsPageSpNode.prototype, "moveMul", void 0);
    __decorate([
        property({ type: cc.Float })
    ], tipsPageSpNode.prototype, "scaleMul", void 0);
    tipsPageSpNode = __decorate([
        ccclass
    ], tipsPageSpNode);
    return tipsPageSpNode;
}(cc.Component));
exports.default = tipsPageSpNode;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFx0aXBzUGFnZVNwTm9kZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSw2Q0FBd0M7QUFFbEMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBNEMsa0NBQVk7SUFBeEQ7UUFBQSxxRUE4TkM7UUEzTkcsY0FBUSxHQUFXLElBQUksQ0FBQztRQVN4QixvQkFBYyxHQUFXLEdBQUcsQ0FBQztRQUU3QixjQUFRLEdBQVcsR0FBRyxDQUFDO1FBRXZCLGNBQVEsR0FBWSxJQUFJLENBQUM7UUFDekIsY0FBUSxHQUFZLElBQUksQ0FBQztRQUd6QixjQUFRLEdBQVksSUFBSSxDQUFDO1FBR3pCLGNBQVEsR0FBVSxDQUFDLENBQUM7UUFHcEIsYUFBTyxHQUFTLENBQUMsQ0FBQztRQUdsQixjQUFRLEdBQVUsQ0FBQyxDQUFDO1FBU3BCLGdCQUFVLEdBQVcsS0FBSyxDQUFDO1FBa0YzQixXQUFLLEdBQVcsS0FBSyxDQUFDO1FBRXRCLGdCQUFVLEdBQVUsQ0FBQyxDQUFDOztJQW9HMUIsQ0FBQztJQXpOYSwrQkFBTSxHQUFoQjtRQUNJLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLFlBQVksRUFBQyxJQUFJLENBQUMsWUFBWSxFQUFDLElBQUksQ0FBQyxDQUFDO1FBQ2xELElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLFdBQVcsRUFBQyxJQUFJLENBQUMsV0FBVyxFQUFDLElBQUksQ0FBQyxDQUFDO1FBQ2hELElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLFVBQVUsRUFBQyxJQUFJLENBQUMsVUFBVSxFQUFDLElBQUksQ0FBQyxDQUFDO1FBQzlDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLGFBQWEsRUFBQyxJQUFJLENBQUMsYUFBYSxFQUFDLElBQUksQ0FBQyxDQUFDO0lBQ3hELENBQUM7SUFxQkQscUNBQVksR0FBWixVQUFhLENBQXFCO1FBQzlCLElBQUcsQ0FBQyxJQUFJLENBQUMsUUFBUSxJQUFFLElBQUksQ0FBQyxRQUFRO1lBQUUsSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUMsS0FBSyxDQUFDO1FBQzFELElBQUcsQ0FBQyxJQUFJLENBQUMsUUFBUTtZQUFFLElBQUksQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDLEtBQUssQ0FBQztRQUUzQyxJQUFJLENBQUMsVUFBVSxHQUFHLEtBQUssQ0FBQztJQUM1QixDQUFDO0lBSUQsb0NBQVcsR0FBWCxVQUFZLENBQXFCO1FBQzdCLENBQUMsQ0FBQyxlQUFlLEVBQUUsQ0FBQztRQUNwQixvREFBb0Q7UUFDcEQsSUFBSSxPQUFPLEdBQUcsQ0FBQyxDQUFDLFVBQVUsRUFBRSxDQUFDO1FBQzdCLElBQUksUUFBUSxHQUFZLENBQUMsQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUN4QyxJQUFJLGFBQWEsR0FBRyxDQUFDLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQztRQUN6QyxJQUFHLFFBQVEsQ0FBQyxHQUFHLENBQUMsYUFBYSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUMsRUFBRSxFQUFDO1lBQ3BDLElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDO1NBQzFCO1FBQ0QsSUFBSSxPQUFPLENBQUMsTUFBTSxJQUFJLENBQUMsRUFBRTtZQUNyQixJQUFJLFlBQVksR0FBVSxDQUFDLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEdBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxHQUFDLENBQUMsQ0FBQztZQUNsRixJQUFJLFlBQVksR0FBVSxDQUFDLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFDLENBQUMsQ0FBQztZQUNwRixJQUFJLEtBQUssR0FBRyxDQUFDLENBQUMsUUFBUSxFQUFFLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztZQUUvQyxJQUFJLEVBQUUsR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDO1lBQ2pCLElBQUksRUFBRSxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUM7WUFFakIsSUFBRyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxZQUFZLEVBQUM7Z0JBQ2hDLEVBQUUsR0FBRyxDQUFDLENBQUM7YUFDVjtZQUNELElBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsRUFBRSxHQUFFLFlBQVksRUFBQztnQkFDOUIsRUFBRSxHQUFHLENBQUMsQ0FBQzthQUNWO1lBRUQsSUFBRyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxZQUFZLEVBQUM7Z0JBQ2hDLEVBQUUsR0FBRyxDQUFDLENBQUM7YUFDVjtZQUNELElBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsRUFBRSxHQUFFLFlBQVksRUFBQztnQkFDOUIsRUFBRSxHQUFHLENBQUMsQ0FBQzthQUNWO1lBRUQsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDO1lBQ2xCLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQztTQUNyQjtRQUVELElBQUksT0FBTyxDQUFDLE1BQU0sSUFBSSxDQUFDLEVBQUU7WUFDckIsSUFBSSxNQUFNLEdBQUcsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLE1BQU0sR0FBRyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDN0MsSUFBSSxNQUFNLEdBQUcsTUFBTSxDQUFDLFFBQVEsRUFBRSxDQUFDO1lBQy9CLElBQUksTUFBTSxHQUFHLE1BQU0sQ0FBQyxRQUFRLEVBQUUsQ0FBQztZQUMvQixJQUFJLFdBQVcsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLG9CQUFvQixDQUFDLE1BQU0sQ0FBQyxXQUFXLEVBQUUsQ0FBQyxDQUFBO1lBQ3RFLElBQUksV0FBVyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsb0JBQW9CLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRSxDQUFDLENBQUE7WUFDdEUsSUFBSSxRQUFRLEdBQUcsV0FBVyxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQTtZQUMzQyxJQUFJLEtBQUssR0FBRyxNQUFNLENBQUMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7WUFDdEQsSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFDO1lBQ2QsSUFBSSxJQUFJLENBQUMsR0FBRyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsRUFBRTtnQkFDN0MsS0FBSyxHQUFHLENBQUMsUUFBUSxDQUFDLENBQUMsR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcsUUFBUSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQzthQUNsRTtpQkFDSTtnQkFDRCxLQUFLLEdBQUcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUMsR0FBRyxRQUFRLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDO2FBQ2xFO1lBRUQsSUFBSSxHQUFHLEdBQUcsV0FBVyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxFQUFFLFFBQVEsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQTtZQUNoRSwwREFBMEQ7WUFDMUQsUUFBUTtZQUNSLElBQUksR0FBRyxHQUFHLEtBQUssQ0FBQztZQUNoQixlQUFlO1lBQ2YsSUFBSSxRQUFRLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDO1lBQ3RDLGlCQUFpQjtZQUNqQixJQUFJLE1BQU0sR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsUUFBUSxFQUFFLFFBQVEsQ0FBQyxDQUFDLENBQUM7WUFDbEQsMkJBQTJCO1lBQzNCLElBQUksTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsR0FBRyxDQUFDLE1BQU0sQ0FBQyxDQUFDO1lBQ2pELG1FQUFtRTtZQUVuRSxNQUFNO1lBQ04sSUFBSSxJQUFJLENBQUMsVUFBVSxDQUFDLEtBQUssQ0FBQztnQkFBRSxPQUFPO1lBQ25DLElBQUksSUFBSSxDQUFDLFVBQVUsQ0FBQyxLQUFLLENBQUM7Z0JBQUUsT0FBTztZQUNuQyxJQUFJLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUE7WUFFaEMseUNBQXlDO1lBQ3pDLG9CQUFvQjtZQUNwQix3QkFBd0I7WUFDeEIsa0JBQWtCO1lBQ2xCLGtCQUFrQjtZQUNsQiw0QkFBNEI7WUFDNUIsUUFBUTtZQUNSLElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQyxDQUFBO1lBQzdCLElBQUksQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQTtTQUMzQjtJQUNMLENBQUM7SUFNRCxtQ0FBVSxHQUFWLFVBQVcsQ0FBcUI7UUFBaEMsaUJBNEJDO1FBM0JHLCtCQUErQjtRQUMvQixJQUFHLElBQUksQ0FBQyxVQUFVO1lBQUUsT0FBTztRQUMzQixpREFBaUQ7UUFDakQsbUNBQW1DO1FBQ25DLDhCQUE4QjtRQUM5QiwyQkFBMkI7UUFDM0IsMkNBQTJDO1FBQzNDLElBQUk7UUFDSixJQUFHLElBQUksQ0FBQyxLQUFLO1lBQUUsT0FBTztRQUN0QixJQUFJLENBQUMsVUFBVSxFQUFHLENBQUM7UUFDbkIsSUFBRyxJQUFJLENBQUMsVUFBVSxJQUFFLENBQUMsRUFBQztZQUNsQixJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUMsR0FBRyxDQUFDLENBQUM7WUFDbkMsdUJBQXVCO1NBQzFCO2FBQUk7WUFDRCxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUM3QixJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQztZQUNsQixJQUFJLENBQUMsVUFBVSxHQUFFLENBQUMsQ0FBQztZQUNuQixJQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFDLENBQUMsRUFBQztnQkFDakIsRUFBRSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBQyxFQUFDLEtBQUssRUFBQyxDQUFDLEVBQUMsQ0FBQyxFQUFDLENBQUMsRUFBQyxDQUFDLEVBQUMsQ0FBQyxFQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7b0JBQy9DLEtBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSyxDQUFDO2dCQUN2QixDQUFDLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQzthQUNkO2lCQUFJO2dCQUNELEVBQUUsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUMsRUFBQyxLQUFLLEVBQUMsR0FBRyxFQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7b0JBQ3pDLEtBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSyxDQUFDO2dCQUN2QixDQUFDLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQzthQUNkO1NBQ0o7SUFDTCxDQUFDO0lBRVMsa0NBQVMsR0FBbkI7UUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUM7UUFDcEIsSUFBSSxDQUFDLEtBQUssR0FBRyxLQUFLLENBQUM7UUFDbkIsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7SUFDNUIsQ0FBQztJQUVELCtCQUFNLEdBQU47O1FBQ0ksSUFBSSxDQUFDLFVBQVUsR0FBRyxDQUFDLENBQUM7UUFDcEIsTUFBQSxJQUFJLENBQUMsUUFBUSwwQ0FBRSxZQUFZLEdBQUc7UUFDOUIsTUFBQSxJQUFJLENBQUMsUUFBUSwwQ0FBRSxnQkFBZ0IsR0FBRztJQUN0QyxDQUFDO0lBRUQsc0NBQWEsR0FBYixVQUFjLENBQXFCO1FBQy9CLGdDQUFnQztRQUNoQyw4QkFBOEI7UUFDOUIsMkJBQTJCO1FBQzNCLDJDQUEyQztRQUMzQyxJQUFJO0lBQ1IsQ0FBQztJQUVELE1BQU07SUFDTiwrQkFBTSxHQUFOLFVBQU8sS0FBSztRQUNSLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUM7UUFDOUIsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsS0FBSyxDQUFDLENBQUMsQ0FBQztRQUM5QixJQUFJLEVBQUUsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQTtRQUMzQyxJQUFJLEVBQUUsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQTtRQUU1QyxJQUFJLE9BQU8sR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxFQUFFLENBQUMsQ0FBQSxDQUFBLFlBQVk7UUFFN0QsSUFBSSxJQUFJLEdBQUcsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDO1FBQ3ZDLElBQUksSUFBSSxHQUFHLEVBQUUsR0FBRyxDQUFDLEdBQUcsT0FBTyxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUM7UUFDdEMsSUFBSSxJQUFJLEdBQUcsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDO1FBQ3hDLElBQUksSUFBSSxHQUFHLEVBQUUsR0FBRyxDQUFDLEdBQUcsT0FBTyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUM7UUFFdkMsQ0FBQyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFBO1FBQ3ZCLENBQUMsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUN4QixDQUFDLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDeEIsQ0FBQyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBRXhCLHdCQUF3QjtRQUN4Qiw4QkFBOEI7UUFDOUIscUNBQXFDO1FBQ3JDLElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUE7SUFDdEMsQ0FBQztJQUVELFFBQVE7SUFDUixtQ0FBVSxHQUFWLFVBQVcsRUFBRTtRQUNULE9BQU8sRUFBRSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUM7SUFDOUIsQ0FBQztJQUNELFFBQVE7SUFDUixtQ0FBVSxHQUFWLFVBQVcsRUFBRTtRQUNULGdCQUFnQjtRQUNoQixPQUFPLElBQUksQ0FBQyxXQUFXLEVBQUUsR0FBRyxFQUFFLENBQUM7SUFDbkMsQ0FBQztJQUVELFNBQVM7SUFDVCxvQ0FBVyxHQUFYO1FBQ0ksT0FBTyxDQUFDLENBQUM7UUFDVCwyRUFBMkU7UUFDM0UsaURBQWlEO1FBQ2pELElBQUksVUFBVSxHQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsY0FBYyxFQUFFLENBQUMsQ0FBQSxDQUFBLGFBQWE7UUFDekUsSUFBSSxPQUFPLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQTtRQUN2QixJQUFJLE1BQU0sR0FBRyxVQUFVLENBQUMsS0FBSyxHQUFHLE9BQU8sQ0FBQyxLQUFLLENBQUM7UUFDOUMsSUFBSSxNQUFNLEdBQUcsVUFBVSxDQUFDLE1BQU0sR0FBRyxPQUFPLENBQUMsTUFBTSxDQUFDO1FBQ2hELElBQUksS0FBSyxHQUFHLE1BQU0sR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDO1FBQzlDLDRCQUE0QjtRQUM1QixPQUFPLEtBQUssQ0FBQztJQUNqQixDQUFDO0lBMU5EO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsV0FBVyxFQUFDLFFBQVEsRUFBQyxDQUFDO29EQUN0QjtJQWlCeEI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsa0JBQVEsRUFBQyxXQUFXLEVBQUMsTUFBTSxFQUFDLENBQUM7b0RBQ3BCO0lBR3pCO1FBREMsUUFBUSxDQUFDLEVBQUMsV0FBVyxFQUFDLFFBQVEsRUFBQyxDQUFDO29EQUNiO0lBR3BCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsQ0FBQzttREFDUjtJQUdsQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLENBQUM7b0RBQ047SUE3QkgsY0FBYztRQURsQyxPQUFPO09BQ2EsY0FBYyxDQThObEM7SUFBRCxxQkFBQztDQTlORCxBQThOQyxDQTlOMkMsRUFBRSxDQUFDLFNBQVMsR0E4TnZEO2tCQTlOb0IsY0FBYyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBUaXBzUGFnZSBmcm9tIFwiLi4vUGFnZS9UaXBzUGFnZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHRpcHNQYWdlU3BOb2RlIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLGRpc3BsYXlOYW1lOlwibWFza+iKgueCuVwifSlcbiAgICBtYXNrTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2hzdGFydCcsdGhpcy5vblRvdWNoU3RhcnQsdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2htb3ZlJyx0aGlzLm9uVG91Y2hNb3ZlLHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub24oJ3RvdWNoZW5kJyx0aGlzLm9uVG91Y2hFbmQsdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2hjYW5jZWwnLHRoaXMub25Ub3VjaENhbmNlbCx0aGlzKTtcbiAgICB9XG5cbiAgICBzZW5zaXRpdml0eU51bTogbnVtYmVyID0gMC41O1xuXG4gICAgb2xkU2NhbGU6IG51bWJlciA9IDAuMztcblxuICAgIHRvdWNoT25lOmNjLlRvdWNoID0gbnVsbDtcbiAgICB0b3VjaFR3bzpjYy5Ub3VjaCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6VGlwc1BhZ2UsZGlzcGxheU5hbWU6XCLmj5DnpLrnlYzpnaJcIn0pXG4gICAgdGlwc1BhZ2U6VGlwc1BhZ2UgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHtkaXNwbGF5TmFtZTpcIuacgOWkp+e8qeaUvuWAjeaVsFwifSlcbiAgICBtYXhTY2FsZTpudW1iZXIgPSAyO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkZsb2F0fSlcbiAgICBtb3ZlTXVsOm51bWJlciA9MTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5GbG9hdH0pXG4gICAgc2NhbGVNdWw6bnVtYmVyID0gMTtcblxuICAgIG9uVG91Y2hTdGFydChlOmNjLkV2ZW50LkV2ZW50VG91Y2gpe1xuICAgICAgICBpZighdGhpcy50b3VjaFR3byYmdGhpcy50b3VjaE9uZSkgdGhpcy50b3VjaFR3byA9IGUudG91Y2g7XG4gICAgICAgIGlmKCF0aGlzLnRvdWNoT25lKSB0aGlzLnRvdWNoT25lID0gZS50b3VjaDtcblxuICAgICAgICB0aGlzLmlzVG91Y2hUd28gPSBmYWxzZTtcbiAgICB9XG5cbiAgICBpc1RvdWNoVHdvOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIG9uVG91Y2hNb3ZlKGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCl7XG4gICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIC8vIGlmIChOb3JtYWxsZXZlbDEzNC5faW5zdGFuY2UuaXNQbGF5U291bmQpIHJldHVybjtcbiAgICAgICAgbGV0IHRvdWNoZXMgPSBlLmdldFRvdWNoZXMoKTtcbiAgICAgICAgbGV0IHRvdWNoUG9zOiBjYy5WZWMyID0gZS5nZXRMb2NhdGlvbigpO1xuICAgICAgICBsZXQgc3RhcnRUb3VjaFBvcyA9IGUuZ2V0U3RhcnRMb2NhdGlvbigpO1xuICAgICAgICBpZih0b3VjaFBvcy5zdWIoc3RhcnRUb3VjaFBvcykubWFnKCk+MjApe1xuICAgICAgICAgICAgdGhpcy5pc1RvdWNoVHdvID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodG91Y2hlcy5sZW5ndGggPT0gMSkge1xuICAgICAgICAgICAgbGV0IG1heFhEaXN0YW5jZTpudW1iZXIgPSAoKHRoaXMubm9kZS53aWR0aCp0aGlzLm5vZGUuc2NhbGUpIC0gdGhpcy5ub2RlLndpZHRoKS8yO1xuICAgICAgICAgICAgbGV0IG1heFlEaXN0YW5jZTpudW1iZXIgPSAoKHRoaXMubm9kZS5oZWlnaHQqdGhpcy5ub2RlLnNjYWxlKSAtIHRoaXMubm9kZS5oZWlnaHQpLzI7XG4gICAgICAgICAgICBsZXQgZGVsdGEgPSBlLmdldERlbHRhKCkubXVsU2VsZih0aGlzLm1vdmVNdWwpO1xuXG4gICAgICAgICAgICBsZXQgZHggPSBkZWx0YS54O1xuICAgICAgICAgICAgbGV0IGR5ID0gZGVsdGEueTtcblxuICAgICAgICAgICAgaWYodGhpcy5ub2RlLnggKyBkeCA8IC1tYXhYRGlzdGFuY2Upe1xuICAgICAgICAgICAgICAgIGR4ID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmKHRoaXMubm9kZS54ICsgZHggPm1heFhEaXN0YW5jZSl7XG4gICAgICAgICAgICAgICAgZHggPSAwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZih0aGlzLm5vZGUueSArIGR5IDwgLW1heFlEaXN0YW5jZSl7XG4gICAgICAgICAgICAgICAgZHkgPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYodGhpcy5ub2RlLnkgKyBkeSA+bWF4WURpc3RhbmNlKXtcbiAgICAgICAgICAgICAgICBkeSA9IDA7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMubm9kZS54ICs9IGR4O1xuICAgICAgICAgICAgdGhpcy5ub2RlLnkgKz0gZHk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodG91Y2hlcy5sZW5ndGggPT0gMikge1xuICAgICAgICAgICAgbGV0IHRvdWNoMSA9IHRvdWNoZXNbMF0sIHRvdWNoMiA9IHRvdWNoZXNbMV07XG4gICAgICAgICAgICBsZXQgZGVsdGExID0gdG91Y2gxLmdldERlbHRhKCk7XG4gICAgICAgICAgICBsZXQgZGVsdGEyID0gdG91Y2gyLmdldERlbHRhKCk7XG4gICAgICAgICAgICBsZXQgdG91Y2hQb2ludDEgPSB0aGlzLm5vZGUuY29udmVydFRvTm9kZVNwYWNlQVIodG91Y2gxLmdldExvY2F0aW9uKCkpXG4gICAgICAgICAgICBsZXQgdG91Y2hQb2ludDIgPSB0aGlzLm5vZGUuY29udmVydFRvTm9kZVNwYWNlQVIodG91Y2gyLmdldExvY2F0aW9uKCkpXG4gICAgICAgICAgICBsZXQgZGlzdGFuY2UgPSB0b3VjaFBvaW50MS5zdWIodG91Y2hQb2ludDIpXG4gICAgICAgICAgICBsZXQgZGVsdGEgPSBkZWx0YTEuc3ViKGRlbHRhMikubXVsU2VsZih0aGlzLnNjYWxlTXVsKTtcbiAgICAgICAgICAgIGxldCBzY2FsZSA9IDE7XG4gICAgICAgICAgICBpZiAoTWF0aC5hYnMoZGlzdGFuY2UueCkgPiBNYXRoLmFicyhkaXN0YW5jZS55KSkge1xuICAgICAgICAgICAgICAgIHNjYWxlID0gKGRpc3RhbmNlLnggKyBkZWx0YS54KSAvIGRpc3RhbmNlLnggKiB0aGlzLm5vZGUuc2NhbGVYO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgc2NhbGUgPSAoZGlzdGFuY2UueSArIGRlbHRhLnkpIC8gZGlzdGFuY2UueSAqIHRoaXMubm9kZS5zY2FsZVk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGxldCBwb3MgPSB0b3VjaFBvaW50Mi5hZGQoY2MudjIoZGlzdGFuY2UueCAvIDIsIGRpc3RhbmNlLnkgLyAyKSlcbiAgICAgICAgICAgIC8vY29uc29sZS5sb2coXCJwb3M6XCIsTWF0aC5mbG9vcihwb3MueCksTWF0aC5mbG9vcihwb3MueSkpO1xuICAgICAgICAgICAgLy/mu5Hova7nvKnmlL7lpKflsI9cbiAgICAgICAgICAgIGxldCBzY1ggPSBzY2FsZTtcbiAgICAgICAgICAgIC8v5b2T5YmN57yp5pS+5YC85LiO5Y6f5p2l57yp5pS+5YC85LmL5beuXG4gICAgICAgICAgICBsZXQgZGlzU2NhbGUgPSBzY1ggLSB0aGlzLm5vZGUuc2NhbGVYO1xuICAgICAgICAgICAgLy/lvZPliY3ngrnlh7vnmoTlnZDmoIfkuI7nvKnmlL7lgLzlt67lg4/kuZggXG4gICAgICAgICAgICBsZXQgZ2FwUG9zID0gcG9zLnNjYWxlKGNjLnYyKGRpc1NjYWxlLCBkaXNTY2FsZSkpO1xuICAgICAgICAgICAgLy/lvZPliY1ub2Rl5Z2Q5qCH5L2N572u5YeP5Y6754K55Ye7IOeCueWHu+WdkOagh+WSjOe8qeaUvuWAvOeahOWAvFxuICAgICAgICAgICAgbGV0IG1hcFBvcyA9IHRoaXMubm9kZS5nZXRQb3NpdGlvbigpLnN1YihnYXBQb3MpO1xuICAgICAgICAgICAgLy9jb25zb2xlLmxvZyhcIm1hcFBvczpcIixNYXRoLmZsb29yKG1hcFBvcy54KSxNYXRoLmZsb29yKG1hcFBvcy55KSk7XG5cbiAgICAgICAgICAgIC8v5pS+5aSn57yp5bCPXG4gICAgICAgICAgICBpZiAodGhpcy5pc01pblNjYWxlKHNjYWxlKSkgcmV0dXJuO1xuICAgICAgICAgICAgaWYgKHRoaXMuaXNNYXhTY2FsZShzY2FsZSkpIHJldHVybjtcbiAgICAgICAgICAgIHRoaXMubm9kZS5zZXRTY2FsZShzY2FsZSwgc2NhbGUpXG5cbiAgICAgICAgICAgIC8vIGxldCBwcmUzID0gY2MuaW5zdGFudGlhdGUodGhpcy5yZWRQcmUpXG4gICAgICAgICAgICAvLyB0aGlzLnByZTMgPSBwcmUzO1xuICAgICAgICAgICAgLy8gcHJlMy5zZXRQb3NpdGlvbihwb3MpXG4gICAgICAgICAgICAvLyBwcmUzLnNjYWxlWCA9IDJcbiAgICAgICAgICAgIC8vIHByZTMuc2NhbGVZID0gMlxuICAgICAgICAgICAgLy8gdGhpcy5ub2RlLmFkZENoaWxkKHByZTMpO1xuICAgICAgICAgICAgLy/np7vliqjlnLDlm77lnZDmoIdcbiAgICAgICAgICAgIHRoaXMubm9kZS5zZXRQb3NpdGlvbihtYXBQb3MpXG4gICAgICAgICAgICB0aGlzLmZpeFBvcyhjYy52MigwLCAwKSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlzQW5pOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIGNsaWNrQ291bnQ6bnVtYmVyID0gMDtcblxuICAgIG9uVG91Y2hFbmQoZTpjYy5FdmVudC5FdmVudFRvdWNoKXtcbiAgICAgICAgLy8gbGV0IHRvdWNocyA9IGUuZ2V0VG91Y2hlcygpO1xuICAgICAgICBpZih0aGlzLmlzVG91Y2hUd28pIHJldHVybjtcbiAgICAgICAgLy8gY29uc29sZS5sb2codG91Y2hzLmxlbmd0aCxcIj8/Pz8/Pz8/Pz8/Pz8/Pz8/XCIpXG4gICAgICAgIC8vIGNvbnNvbGUubG9nKFwi5p2+5byA6IqC54K5Pz8/Pz8/Pz8/Pz8/XCIpO1xuICAgICAgICAvLyBpZiAodGhpcy5ub2RlLnNjYWxlIDw9IDEpIHtcbiAgICAgICAgLy8gICAgIHRoaXMubm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIC8vICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24oY2MuVmVjMy5aRVJPKTtcbiAgICAgICAgLy8gfVxuICAgICAgICBpZih0aGlzLmlzQW5pKSByZXR1cm47XG4gICAgICAgIHRoaXMuY2xpY2tDb3VudCArKztcbiAgICAgICAgaWYodGhpcy5jbGlja0NvdW50PT0xKXtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMuaGlkZVNwLDAuMik7XG4gICAgICAgICAgICAvLyB0aGlzLmNsaWNrQ291bnQgPSAwO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIHRoaXMudW5zY2hlZHVsZSh0aGlzLmhpZGVTcCk7XG4gICAgICAgICAgICB0aGlzLmlzQW5pID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuY2xpY2tDb3VudCA9MDtcbiAgICAgICAgICAgIGlmKHRoaXMubm9kZS5zY2FsZT4xKXtcbiAgICAgICAgICAgICAgICBjYy50d2Vlbih0aGlzLm5vZGUpLnRvKDAuMix7c2NhbGU6MSx4OjAseTowfSkuY2FsbCgoKT0+e1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmlzQW5pID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgfSkuc3RhcnQoKTtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkudG8oMC4yLHtzY2FsZToxLjV9KS5jYWxsKCgpPT57XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuaXNBbmkgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICB9KS5zdGFydCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSAgICBcblxuICAgIHByb3RlY3RlZCBvbkRpc2FibGUoKTogdm9pZCB7XG4gICAgICAgIHRoaXMubm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIHRoaXMuaXNBbmkgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5pc1RvdWNoVHdvID0gZmFsc2U7XG4gICAgfVxuXG4gICAgaGlkZVNwKCl7XG4gICAgICAgIHRoaXMuY2xpY2tDb3VudCA9IDA7XG4gICAgICAgIHRoaXMudGlwc1BhZ2U/LmNsb3NlU3BTY2FsZSgpO1xuICAgICAgICB0aGlzLnRpcHNQYWdlPy5jbG9zZUFuc3dlclNjYWxlKCk7XG4gICAgfVxuXG4gICAgb25Ub3VjaENhbmNlbChlOmNjLkV2ZW50LkV2ZW50VG91Y2gpe1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIuemu+W8gOiKgueCuT8/Pz8/Pz8/P1wiKTtcbiAgICAgICAgLy8gaWYgKHRoaXMubm9kZS5zY2FsZSA8PSAxKSB7XG4gICAgICAgIC8vICAgICB0aGlzLm5vZGUuc2NhbGUgPSAxO1xuICAgICAgICAvLyAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKGNjLlZlYzMuWkVSTyk7XG4gICAgICAgIC8vIH1cbiAgICB9XG5cbiAgICAvL+S/ruato+WdkOagh1xuICAgIGZpeFBvcyhkZWx0YSkge1xuICAgICAgICBsZXQgeCA9IHRoaXMubm9kZS54ICsgZGVsdGEueDtcbiAgICAgICAgbGV0IHkgPSB0aGlzLm5vZGUueSArIGRlbHRhLnk7XG4gICAgICAgIGxldCBjVyA9IHRoaXMubm9kZS53aWR0aCAqIHRoaXMubm9kZS5zY2FsZVhcbiAgICAgICAgbGV0IGNIID0gdGhpcy5ub2RlLmhlaWdodCAqIHRoaXMubm9kZS5zY2FsZVlcblxuICAgICAgICBsZXQgd2luU2l6ZSA9IGNjLnNpemUodGhpcy5ub2RlLmdldENvbnRlbnRTaXplKCkpLy9jYy53aW5TaXplXG5cbiAgICAgICAgbGV0IHhNaW4gPSAtY1cgLyAyICsgd2luU2l6ZS53aWR0aCAvIDI7XG4gICAgICAgIGxldCB4TWF4ID0gY1cgLyAyIC0gd2luU2l6ZS53aWR0aCAvIDI7XG4gICAgICAgIGxldCB5TWluID0gLWNIIC8gMiArIHdpblNpemUuaGVpZ2h0IC8gMjtcbiAgICAgICAgbGV0IHlNYXggPSBjSCAvIDIgLSB3aW5TaXplLmhlaWdodCAvIDI7XG5cbiAgICAgICAgeCA9IHggPiB4TWF4ID8geE1heCA6IHhcbiAgICAgICAgeCA9IHggPCB4TWluID8geE1pbiA6IHg7XG4gICAgICAgIHkgPSB5ID4geU1heCA/IHlNYXggOiB5O1xuICAgICAgICB5ID0geSA8IHlNaW4gPyB5TWluIDogeTtcblxuICAgICAgICAvL2NvbnNvbGUubG9nKFwi56e75YqoXCIseCx5KTtcbiAgICAgICAgLy8gY2MudnYubWFwUG9zID0gY2MudjIoeCwgeSk7XG4gICAgICAgIC8vIGNjLnZ2Lm1hcFNjYWxlID0gdGhpcy5ub2RlLnNjYWxlWDtcbiAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKGNjLnYyKHgsIHkpKVxuICAgIH1cblxuICAgIC8v5piv5ZCm5pyA5aSn57yp5pS+XG4gICAgaXNNYXhTY2FsZShzYykge1xuICAgICAgICByZXR1cm4gc2MgPiB0aGlzLm1heFNjYWxlO1xuICAgIH1cbiAgICAvL+aYr+WQpuacgOWwj+e8qeaUvlxuICAgIGlzTWluU2NhbGUoc2MpIHtcbiAgICAgICAgLy8gcmV0dXJuIGZhbHNlO1xuICAgICAgICByZXR1cm4gdGhpcy5nZXRNaW5TY2FsZSgpID4gc2M7XG4gICAgfVxuXG4gICAgLy/ojrflj5bmnIDlsI/nvKnmlL7mr5RcbiAgICBnZXRNaW5TY2FsZSgpIHtcbiAgICAgICAgcmV0dXJuIDE7XG4gICAgICAgIC8vY29uc29sZS5sb2coY2Mudmlldy5nZXRDYW52YXNTaXplKCkud2lkdGgsY2Mudmlldy5nZXRDYW52YXNTaXplKCkuaGVpZ2h0KVxuICAgICAgICAvL2NvbnNvbGUubG9nKGNjLndpblNpemUud2lkdGgsY2Mud2luU2l6ZS5oZWlnaHQpXG4gICAgICAgIGxldCB3aW5kb3dTaXplID0gIGNjLnNpemUodGhpcy5ub2RlLnBhcmVudC5nZXRDb250ZW50U2l6ZSgpKS8vY2Mud2luU2l6ZTtcbiAgICAgICAgbGV0IG1hcFJlY3QgPSB0aGlzLm5vZGVcbiAgICAgICAgbGV0IHNjYWxlWCA9IHdpbmRvd1NpemUud2lkdGggLyBtYXBSZWN0LndpZHRoO1xuICAgICAgICBsZXQgc2NhbGVZID0gd2luZG93U2l6ZS5oZWlnaHQgLyBtYXBSZWN0LmhlaWdodDtcbiAgICAgICAgbGV0IHNjYWxlID0gc2NhbGVYID4gc2NhbGVZID8gc2NhbGVYIDogc2NhbGVZO1xuICAgICAgICAvL2NvbnNvbGUubG9nKFwic2NhbGVcIixzY2FsZSlcbiAgICAgICAgcmV0dXJuIHNjYWxlO1xuICAgIH1cbn1cbiJdfQ==