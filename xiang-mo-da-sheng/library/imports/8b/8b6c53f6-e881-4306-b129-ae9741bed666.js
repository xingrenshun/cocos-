"use strict";
cc._RF.push(module, '8b6c5P26IFDBrEprpdBvtZm', 'levelFindSpriteItemBase');
// scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteItemBase.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelFindSpriteItemBase = /** @class */ (function (_super) {
    __extends(levelFindSpriteItemBase, _super);
    function levelFindSpriteItemBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.maskNode = null;
        _this.hasScorll = false;
        _this.isStopScorll = true;
        _this.scorllNode = null;
        _this.sensitivityNum = 0.5;
        _this.oldScale = 0.3;
        _this.touchOne = null;
        _this.touchTwo = null;
        _this.maxScale = 5;
        _this.minScale = 1;
        _this.moveMul = 1;
        _this.scaleMul = 1;
        return _this;
    }
    levelFindSpriteItemBase.prototype.onLoad = function () {
        this.node.on('touchstart', this.onTouchStart, this);
        this.node.on('touchmove', this.onTouchMove, this);
        this.node.on('touchend', this.onTouchEnd, this);
        this.node.on('touchcancel', this.onTouchCancel, this);
        this.node.on(cc.Node.EventType.MOUSE_WHEEL, this.onMapMouseWheeL.bind(this), this);
    };
    levelFindSpriteItemBase.prototype.onMapMouseWheeL = function (event) {
        // return
        //点击node的坐标
        var pos = this.node.convertToNodeSpaceAR(cc.v2(event.getLocationX(), event.getLocationY()));
        //滑轮缩放大小  
        var scX = (this.node.scaleX - (event.getScrollY() / 10000 * -1));
        //当前缩放值与原来缩放值之差
        var disScale = scX - this.node.scaleX;
        //当前点击的坐标与缩放值差像乘 
        var gapPos = pos.scale(cc.v2(disScale, disScale));
        //当前node坐标位置减去点击 点击坐标和缩放值的值
        var mapPos = this.node.getPosition().sub(gapPos);
        // console.log("scX",scX)
        if (this.isMinScale(scX))
            return;
        if (this.isMaxScale(scX))
            return;
        //设放大比列  
        this.node.setScale(scX, scX);
        // NewLBXKuai.node.setScale(scX,scX)
        //移动地图坐标
        this.node.setPosition(mapPos);
        this.fixPos(cc.v2(0, 0));
    };
    levelFindSpriteItemBase.prototype.openScroll = function (open) {
        if (this.hasScorll && this.isStopScorll && this.scorllNode) {
            // this.scorllNode.horizontal = open;
            this.scorllNode.enabled = open;
        }
    };
    levelFindSpriteItemBase.prototype.onTouchStart = function (e) {
        this.openScroll(false);
        if (!this.touchOne)
            this.touchOne = e.touch;
        if (!this.touchTwo)
            this.touchTwo = e.touch;
    };
    levelFindSpriteItemBase.prototype.onTouchMove = function (e) {
        this.openScroll(false);
        e.stopPropagation();
        // if (Normallevel134._instance.isPlaySound) return;
        var touches = e.getTouches();
        var touchPos = e.getLocation();
        // if(this.touchOne){
        //     console.log(this.touchOne.getDelta(),"移动的距离");
        // }
        if (touches.length == 1) {
            // let maxWidth:number = 
            // let scale = this.node.scale == 1?1.1:this.node.scale; 
            // if (this.node.scale > 1) {
            //     // var touches3 = touchEvent.getTouches();
            //     // var w_pos = touches[0].getLocation();
            //     var delta3 = touches[0].getDelta();
            //     var widthMax = 375;
            //     var hightMax = 520;
            //     if (this.node.position.x >= (widthMax * (this.node.scale - 1)) && delta3.x > 0) {
            //         delta3.x = 0;
            //     }
            //     else if (this.node.position.x <= -(widthMax * (this.node.scale - 1)) && delta3.x < 0) {
            //         delta3.x = 0;
            //     }
            //     if (this.node.position.y >= (hightMax * (this.node.scale - 1)) && delta3.y > 0) {
            //         delta3.y = 0;
            //     }
            //     else if (this.node.position.y <= -(hightMax * (this.node.scale - 1)) && delta3.y < 0) {
            //         delta3.y = 0;
            //     }
            //     let newPos = delta3.add(new cc.Vec2(this.node.position.x, this.node.position.y));
            //     this.node.setPosition(newPos);
            // }
            // else if (this.node.scale == 1) {
            // var delta3 = touches[0].getDelta();
            // var widthMax = 375;
            // var hightMax = 163;
            // if (this.node.position.x >= widthMax  && delta3.x > 0) {
            //     delta3.x = 0;
            // }
            // else if (this.node.position.x <= -widthMax && delta3.x < 0) {
            //     delta3.x = 0;
            // }
            // if (this.node.position.y >= hightMax && delta3.y > 0) {
            //     delta3.y = 0;
            // }
            // else if (this.node.position.y <= -hightMax && delta3.y < 0) {
            //     delta3.y = 0;
            // }
            // let newPos = delta3.add(new cc.Vec2(this.node.position.x, this.node.position.y));
            // this.node.setPosition(newPos);
            // }
            // let xMin:number = this.node.x+(-this.node.width/2*this.node.scale);
            // let xMax:number = this.node.x+(this.node.width/2*this.node.scale);
            // let yMin:number = this.node.y+(-this.node.height/2*this.node.scale);
            // let yMax:number = this.node.y+(this.node.height/2*this.node.scale);
            // console.log(xMin,xMax,yMin,yMax,minX,maxX,minY,maxY,"???????怎么回事");
            // if(xMin <= minX || xMax >= maxX){
            // }else{
            //     this.node.x += detal.x * this.node.scale;
            // }
            // if(yMin <= minY || yMax <= maxY){
            // }else{
            //     this.node.y += detal.y * this.node.scale;
            // }
            // if(this.node.y - (this.node.height/2* this.node.scale)<= minY){
            //     this.node.y = minY;
            // }
            // if(this.node.y + (this.node.height/2* this.node.scale)>= maxY){
            //     this.node.y = maxY;
            // }
            var maxXDistance = ((this.node.width * this.node.scale) - this.node.parent.width) / 2;
            var maxYDistance = ((this.node.height * this.node.scale) - this.node.parent.height) / 2;
            var delta = e.getDelta().mulSelf(this.moveMul);
            var dx = delta.x;
            var dy = delta.y;
            // this.node.x += delta.x //* this.node.scale;
            // this.node.y += delta.y //* this.node.scale; 
            if (this.node.x + dx < -maxXDistance) {
                // this.node.x = -maxXDistance;
                dx = 0;
            }
            if (this.node.x + dx > maxXDistance) {
                // this.node.x = maxXDistance;
                dx = 0;
            }
            if (this.node.y + dy < -maxYDistance) {
                // this.node.y = -maxYDistance;
                dy = 0;
            }
            if (this.node.y + dy > maxYDistance) {
                // this.node.y = maxYDistance;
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
    levelFindSpriteItemBase.prototype.onTouchEnd = function (e) {
        this.openScroll(true);
        // console.log("松开节点????????????");
        // if (this.node.scale <= 1) {
        //     this.node.scale = 1;
        //     this.node.setPosition(cc.Vec3.ZERO);
        // }
    };
    levelFindSpriteItemBase.prototype.onTouchCancel = function (e) {
        this.openScroll(true);
        // console.log("离开节点?????????");
        // if (this.node.scale <= 1) {
        //     this.node.scale = 1;
        //     this.node.setPosition(cc.Vec3.ZERO);
        // }
    };
    //修正坐标
    levelFindSpriteItemBase.prototype.fixPos = function (delta) {
        var x = this.node.x + delta.x;
        var y = this.node.y + delta.y;
        var cW = this.node.width * this.node.scaleX;
        var cH = this.node.height * this.node.scaleY;
        var winSize = cc.size(this.node.parent.getContentSize()); //cc.winSize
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
    levelFindSpriteItemBase.prototype.isMaxScale = function (sc) {
        return sc > this.maxScale;
    };
    //是否最小缩放
    levelFindSpriteItemBase.prototype.isMinScale = function (sc) {
        // return false;
        return this.getMinScale() > sc;
    };
    //获取最小缩放比
    levelFindSpriteItemBase.prototype.getMinScale = function () {
        return this.minScale;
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
    ], levelFindSpriteItemBase.prototype, "maskNode", void 0);
    __decorate([
        property({ displayName: "是否有滑动组件" })
    ], levelFindSpriteItemBase.prototype, "hasScorll", void 0);
    __decorate([
        property({ displayName: "是否阻挡滑动", visible: function () { return this.hasScorll; } })
    ], levelFindSpriteItemBase.prototype, "isStopScorll", void 0);
    __decorate([
        property({ type: cc.ScrollView, displayName: "滑动组件", visible: function () { return this.hasScorll; } })
    ], levelFindSpriteItemBase.prototype, "scorllNode", void 0);
    __decorate([
        property({ displayName: "最大缩放倍数" })
    ], levelFindSpriteItemBase.prototype, "maxScale", void 0);
    __decorate([
        property({ displayName: "最小缩放倍数" })
    ], levelFindSpriteItemBase.prototype, "minScale", void 0);
    __decorate([
        property({ type: cc.Float })
    ], levelFindSpriteItemBase.prototype, "moveMul", void 0);
    __decorate([
        property({ type: cc.Float })
    ], levelFindSpriteItemBase.prototype, "scaleMul", void 0);
    levelFindSpriteItemBase = __decorate([
        ccclass
    ], levelFindSpriteItemBase);
    return levelFindSpriteItemBase;
}(cc.Component));
exports.default = levelFindSpriteItemBase;

cc._RF.pop();