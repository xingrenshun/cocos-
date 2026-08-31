
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteItemBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsRmluZFNwcml0ZVxcYmFzZVxcbGV2ZWxGaW5kU3ByaXRlSXRlbUJhc2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQU0sSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBcUQsMkNBQVk7SUFBakU7UUFBQSxxRUE0U0M7UUF6U0csY0FBUSxHQUFZLElBQUksQ0FBQztRQUV6QixlQUFTLEdBQVksS0FBSyxDQUFDO1FBRTNCLGtCQUFZLEdBQVksSUFBSSxDQUFDO1FBRTdCLGdCQUFVLEdBQWtCLElBQUksQ0FBQztRQWtDakMsb0JBQWMsR0FBVyxHQUFHLENBQUM7UUFFN0IsY0FBUSxHQUFXLEdBQUcsQ0FBQztRQUV2QixjQUFRLEdBQWEsSUFBSSxDQUFDO1FBQzFCLGNBQVEsR0FBYSxJQUFJLENBQUM7UUFHMUIsY0FBUSxHQUFXLENBQUMsQ0FBQztRQUdyQixjQUFRLEdBQVcsQ0FBQyxDQUFDO1FBRXJCLGFBQU8sR0FBVyxDQUFDLENBQUM7UUFHcEIsY0FBUSxHQUFXLENBQUMsQ0FBQzs7SUFpUHpCLENBQUM7SUFoU2Esd0NBQU0sR0FBaEI7UUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxZQUFZLEVBQUUsSUFBSSxDQUFDLFlBQVksRUFBRSxJQUFJLENBQUMsQ0FBQztRQUNwRCxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxXQUFXLEVBQUUsSUFBSSxDQUFDLFdBQVcsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUNsRCxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUNoRCxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FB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LEVBQUUsQ0FBQzs2REFDUjtJQTNESix1QkFBdUI7UUFEM0MsT0FBTztPQUNhLHVCQUF1QixDQTRTM0M7SUFBRCw4QkFBQztDQTVTRCxBQTRTQyxDQTVTb0QsRUFBRSxDQUFDLFNBQVMsR0E0U2hFO2tCQTVTb0IsdUJBQXVCIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsRmluZFNwcml0ZUl0ZW1CYXNlIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIm1hc2voioLngrlcIiB9KVxuICAgIG1hc2tOb2RlOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyBkaXNwbGF5TmFtZTogXCLmmK/lkKbmnInmu5Hliqjnu4Tku7ZcIiB9KVxuICAgIGhhc1Njb3JsbDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuaYr+WQpumYu+aMoea7keWKqFwiLCB2aXNpYmxlKCkgeyByZXR1cm4gdGhpcy5oYXNTY29ybGwgfSB9KVxuICAgIGlzU3RvcFNjb3JsbDogYm9vbGVhbiA9IHRydWU7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuU2Nyb2xsVmlldywgZGlzcGxheU5hbWU6IFwi5ruR5Yqo57uE5Lu2XCIsIHZpc2libGUoKSB7IHJldHVybiB0aGlzLmhhc1Njb3JsbCB9IH0pXG4gICAgc2NvcmxsTm9kZTogY2MuU2Nyb2xsVmlldyA9IG51bGw7XG5cblxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2hzdGFydCcsIHRoaXMub25Ub3VjaFN0YXJ0LCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKCd0b3VjaG1vdmUnLCB0aGlzLm9uVG91Y2hNb3ZlLCB0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKCd0b3VjaGVuZCcsIHRoaXMub25Ub3VjaEVuZCwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2hjYW5jZWwnLCB0aGlzLm9uVG91Y2hDYW5jZWwsIHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuTU9VU0VfV0hFRUwsIHRoaXMub25NYXBNb3VzZVdoZWVMLmJpbmQodGhpcyksIHRoaXMpXG4gICAgfVxuXG4gICAgb25NYXBNb3VzZVdoZWVMKGV2ZW50OiBjYy5FdmVudC5FdmVudE1vdXNlKSB7XG4gICAgICAgIC8vIHJldHVyblxuICAgICAgICAvL+eCueWHu25vZGXnmoTlnZDmoIdcbiAgICAgICAgbGV0IHBvcyA9IHRoaXMubm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihjYy52MihldmVudC5nZXRMb2NhdGlvblgoKSwgZXZlbnQuZ2V0TG9jYXRpb25ZKCkpKTtcbiAgICAgICAgLy/mu5Hova7nvKnmlL7lpKflsI8gIFxuICAgICAgICBsZXQgc2NYID0gKHRoaXMubm9kZS5zY2FsZVggLSAoZXZlbnQuZ2V0U2Nyb2xsWSgpIC8gMTAwMDAgKiAtMSkpO1xuICAgICAgICAvL+W9k+WJjee8qeaUvuWAvOS4juWOn+adpee8qeaUvuWAvOS5i+W3rlxuICAgICAgICBsZXQgZGlzU2NhbGUgPSBzY1ggLSB0aGlzLm5vZGUuc2NhbGVYO1xuICAgICAgICAvL+W9k+WJjeeCueWHu+eahOWdkOagh+S4jue8qeaUvuWAvOW3ruWDj+S5mCBcbiAgICAgICAgbGV0IGdhcFBvcyA9IHBvcy5zY2FsZShjYy52MihkaXNTY2FsZSwgZGlzU2NhbGUpKTtcbiAgICAgICAgLy/lvZPliY1ub2Rl5Z2Q5qCH5L2N572u5YeP5Y6754K55Ye7IOeCueWHu+WdkOagh+WSjOe8qeaUvuWAvOeahOWAvFxuICAgICAgICBsZXQgbWFwUG9zID0gdGhpcy5ub2RlLmdldFBvc2l0aW9uKCkuc3ViKGdhcFBvcyk7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKFwic2NYXCIsc2NYKVxuICAgICAgICBpZiAodGhpcy5pc01pblNjYWxlKHNjWCkpIHJldHVybjtcbiAgICAgICAgaWYgKHRoaXMuaXNNYXhTY2FsZShzY1gpKSByZXR1cm47XG4gICAgICAgIC8v6K6+5pS+5aSn5q+U5YiXICBcbiAgICAgICAgdGhpcy5ub2RlLnNldFNjYWxlKHNjWCwgc2NYKVxuXG4gICAgICAgIC8vIE5ld0xCWEt1YWkubm9kZS5zZXRTY2FsZShzY1gsc2NYKVxuICAgICAgICAvL+enu+WKqOWcsOWbvuWdkOagh1xuICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24obWFwUG9zKVxuICAgICAgICB0aGlzLmZpeFBvcyhjYy52MigwLCAwKSlcbiAgICB9XG4gICAgc2Vuc2l0aXZpdHlOdW06IG51bWJlciA9IDAuNTtcblxuICAgIG9sZFNjYWxlOiBudW1iZXIgPSAwLjM7XG5cbiAgICB0b3VjaE9uZTogY2MuVG91Y2ggPSBudWxsO1xuICAgIHRvdWNoVHdvOiBjYy5Ub3VjaCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyBkaXNwbGF5TmFtZTogXCLmnIDlpKfnvKnmlL7lgI3mlbBcIiB9KVxuICAgIG1heFNjYWxlOiBudW1iZXIgPSA1O1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi5pyA5bCP57yp5pS+5YCN5pWwXCIgfSlcbiAgICBtaW5TY2FsZTogbnVtYmVyID0gMTtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5GbG9hdCB9KVxuICAgIG1vdmVNdWw6IG51bWJlciA9IDE7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5GbG9hdCB9KVxuICAgIHNjYWxlTXVsOiBudW1iZXIgPSAxO1xuICAgIG9wZW5TY3JvbGwob3BlbjogYm9vbGVhbikge1xuICAgICAgICBpZiAodGhpcy5oYXNTY29ybGwgJiYgdGhpcy5pc1N0b3BTY29ybGwgJiYgdGhpcy5zY29ybGxOb2RlKSB7XG4gICAgICAgICAgICAvLyB0aGlzLnNjb3JsbE5vZGUuaG9yaXpvbnRhbCA9IG9wZW47XG4gICAgICAgICAgICB0aGlzLnNjb3JsbE5vZGUuZW5hYmxlZCA9IG9wZW47XG4gICAgICAgIH1cbiAgICB9XG4gICAgb25Ub3VjaFN0YXJ0KGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgdGhpcy5vcGVuU2Nyb2xsKGZhbHNlKVxuICAgICAgICBpZiAoIXRoaXMudG91Y2hPbmUpIHRoaXMudG91Y2hPbmUgPSBlLnRvdWNoO1xuICAgICAgICBpZiAoIXRoaXMudG91Y2hUd28pIHRoaXMudG91Y2hUd28gPSBlLnRvdWNoO1xuICAgIH1cblxuICAgIG9uVG91Y2hNb3ZlKGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgdGhpcy5vcGVuU2Nyb2xsKGZhbHNlKVxuICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAvLyBpZiAoTm9ybWFsbGV2ZWwxMzQuX2luc3RhbmNlLmlzUGxheVNvdW5kKSByZXR1cm47XG4gICAgICAgIGxldCB0b3VjaGVzID0gZS5nZXRUb3VjaGVzKCk7XG4gICAgICAgIGxldCB0b3VjaFBvczogY2MuVmVjMiA9IGUuZ2V0TG9jYXRpb24oKTtcblxuICAgICAgICAvLyBpZih0aGlzLnRvdWNoT25lKXtcbiAgICAgICAgLy8gICAgIGNvbnNvbGUubG9nKHRoaXMudG91Y2hPbmUuZ2V0RGVsdGEoKSxcIuenu+WKqOeahOi3neemu1wiKTtcbiAgICAgICAgLy8gfVxuXG4gICAgICAgIGlmICh0b3VjaGVzLmxlbmd0aCA9PSAxKSB7XG5cbiAgICAgICAgICAgIC8vIGxldCBtYXhXaWR0aDpudW1iZXIgPSBcblxuICAgICAgICAgICAgLy8gbGV0IHNjYWxlID0gdGhpcy5ub2RlLnNjYWxlID09IDE/MS4xOnRoaXMubm9kZS5zY2FsZTsgXG4gICAgICAgICAgICAvLyBpZiAodGhpcy5ub2RlLnNjYWxlID4gMSkge1xuICAgICAgICAgICAgLy8gICAgIC8vIHZhciB0b3VjaGVzMyA9IHRvdWNoRXZlbnQuZ2V0VG91Y2hlcygpO1xuICAgICAgICAgICAgLy8gICAgIC8vIHZhciB3X3BvcyA9IHRvdWNoZXNbMF0uZ2V0TG9jYXRpb24oKTtcbiAgICAgICAgICAgIC8vICAgICB2YXIgZGVsdGEzID0gdG91Y2hlc1swXS5nZXREZWx0YSgpO1xuICAgICAgICAgICAgLy8gICAgIHZhciB3aWR0aE1heCA9IDM3NTtcbiAgICAgICAgICAgIC8vICAgICB2YXIgaGlnaHRNYXggPSA1MjA7XG4gICAgICAgICAgICAvLyAgICAgaWYgKHRoaXMubm9kZS5wb3NpdGlvbi54ID49ICh3aWR0aE1heCAqICh0aGlzLm5vZGUuc2NhbGUgLSAxKSkgJiYgZGVsdGEzLnggPiAwKSB7XG4gICAgICAgICAgICAvLyAgICAgICAgIGRlbHRhMy54ID0gMDtcbiAgICAgICAgICAgIC8vICAgICB9XG4gICAgICAgICAgICAvLyAgICAgZWxzZSBpZiAodGhpcy5ub2RlLnBvc2l0aW9uLnggPD0gLSh3aWR0aE1heCAqICh0aGlzLm5vZGUuc2NhbGUgLSAxKSkgJiYgZGVsdGEzLnggPCAwKSB7XG4gICAgICAgICAgICAvLyAgICAgICAgIGRlbHRhMy54ID0gMDtcbiAgICAgICAgICAgIC8vICAgICB9XG4gICAgICAgICAgICAvLyAgICAgaWYgKHRoaXMubm9kZS5wb3NpdGlvbi55ID49IChoaWdodE1heCAqICh0aGlzLm5vZGUuc2NhbGUgLSAxKSkgJiYgZGVsdGEzLnkgPiAwKSB7XG4gICAgICAgICAgICAvLyAgICAgICAgIGRlbHRhMy55ID0gMDtcbiAgICAgICAgICAgIC8vICAgICB9XG4gICAgICAgICAgICAvLyAgICAgZWxzZSBpZiAodGhpcy5ub2RlLnBvc2l0aW9uLnkgPD0gLShoaWdodE1heCAqICh0aGlzLm5vZGUuc2NhbGUgLSAxKSkgJiYgZGVsdGEzLnkgPCAwKSB7XG4gICAgICAgICAgICAvLyAgICAgICAgIGRlbHRhMy55ID0gMDtcbiAgICAgICAgICAgIC8vICAgICB9XG4gICAgICAgICAgICAvLyAgICAgbGV0IG5ld1BvcyA9IGRlbHRhMy5hZGQobmV3IGNjLlZlYzIodGhpcy5ub2RlLnBvc2l0aW9uLngsIHRoaXMubm9kZS5wb3NpdGlvbi55KSk7XG4gICAgICAgICAgICAvLyAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKG5ld1Bvcyk7XG4gICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAvLyBlbHNlIGlmICh0aGlzLm5vZGUuc2NhbGUgPT0gMSkge1xuICAgICAgICAgICAgLy8gdmFyIGRlbHRhMyA9IHRvdWNoZXNbMF0uZ2V0RGVsdGEoKTtcbiAgICAgICAgICAgIC8vIHZhciB3aWR0aE1heCA9IDM3NTtcbiAgICAgICAgICAgIC8vIHZhciBoaWdodE1heCA9IDE2MztcbiAgICAgICAgICAgIC8vIGlmICh0aGlzLm5vZGUucG9zaXRpb24ueCA+PSB3aWR0aE1heCAgJiYgZGVsdGEzLnggPiAwKSB7XG4gICAgICAgICAgICAvLyAgICAgZGVsdGEzLnggPSAwO1xuICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgLy8gZWxzZSBpZiAodGhpcy5ub2RlLnBvc2l0aW9uLnggPD0gLXdpZHRoTWF4ICYmIGRlbHRhMy54IDwgMCkge1xuICAgICAgICAgICAgLy8gICAgIGRlbHRhMy54ID0gMDtcbiAgICAgICAgICAgIC8vIH1cbiAgICAgICAgICAgIC8vIGlmICh0aGlzLm5vZGUucG9zaXRpb24ueSA+PSBoaWdodE1heCAmJiBkZWx0YTMueSA+IDApIHtcbiAgICAgICAgICAgIC8vICAgICBkZWx0YTMueSA9IDA7XG4gICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAvLyBlbHNlIGlmICh0aGlzLm5vZGUucG9zaXRpb24ueSA8PSAtaGlnaHRNYXggJiYgZGVsdGEzLnkgPCAwKSB7XG4gICAgICAgICAgICAvLyAgICAgZGVsdGEzLnkgPSAwO1xuICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgLy8gbGV0IG5ld1BvcyA9IGRlbHRhMy5hZGQobmV3IGNjLlZlYzIodGhpcy5ub2RlLnBvc2l0aW9uLngsIHRoaXMubm9kZS5wb3NpdGlvbi55KSk7XG4gICAgICAgICAgICAvLyB0aGlzLm5vZGUuc2V0UG9zaXRpb24obmV3UG9zKTtcbiAgICAgICAgICAgIC8vIH1cblxuXG4gICAgICAgICAgICAvLyBsZXQgeE1pbjpudW1iZXIgPSB0aGlzLm5vZGUueCsoLXRoaXMubm9kZS53aWR0aC8yKnRoaXMubm9kZS5zY2FsZSk7XG4gICAgICAgICAgICAvLyBsZXQgeE1heDpudW1iZXIgPSB0aGlzLm5vZGUueCsodGhpcy5ub2RlLndpZHRoLzIqdGhpcy5ub2RlLnNjYWxlKTtcbiAgICAgICAgICAgIC8vIGxldCB5TWluOm51bWJlciA9IHRoaXMubm9kZS55KygtdGhpcy5ub2RlLmhlaWdodC8yKnRoaXMubm9kZS5zY2FsZSk7XG4gICAgICAgICAgICAvLyBsZXQgeU1heDpudW1iZXIgPSB0aGlzLm5vZGUueSsodGhpcy5ub2RlLmhlaWdodC8yKnRoaXMubm9kZS5zY2FsZSk7XG5cbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKHhNaW4seE1heCx5TWluLHlNYXgsbWluWCxtYXhYLG1pblksbWF4WSxcIj8/Pz8/Pz/mgI7kuYjlm57kuotcIik7XG5cbiAgICAgICAgICAgIC8vIGlmKHhNaW4gPD0gbWluWCB8fCB4TWF4ID49IG1heFgpe1xuXG4gICAgICAgICAgICAvLyB9ZWxzZXtcbiAgICAgICAgICAgIC8vICAgICB0aGlzLm5vZGUueCArPSBkZXRhbC54ICogdGhpcy5ub2RlLnNjYWxlO1xuICAgICAgICAgICAgLy8gfVxuXG4gICAgICAgICAgICAvLyBpZih5TWluIDw9IG1pblkgfHwgeU1heCA8PSBtYXhZKXtcblxuICAgICAgICAgICAgLy8gfWVsc2V7XG5cbiAgICAgICAgICAgIC8vICAgICB0aGlzLm5vZGUueSArPSBkZXRhbC55ICogdGhpcy5ub2RlLnNjYWxlO1xuICAgICAgICAgICAgLy8gfVxuXG4gICAgICAgICAgICAvLyBpZih0aGlzLm5vZGUueSAtICh0aGlzLm5vZGUuaGVpZ2h0LzIqIHRoaXMubm9kZS5zY2FsZSk8PSBtaW5ZKXtcbiAgICAgICAgICAgIC8vICAgICB0aGlzLm5vZGUueSA9IG1pblk7XG4gICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAvLyBpZih0aGlzLm5vZGUueSArICh0aGlzLm5vZGUuaGVpZ2h0LzIqIHRoaXMubm9kZS5zY2FsZSk+PSBtYXhZKXtcbiAgICAgICAgICAgIC8vICAgICB0aGlzLm5vZGUueSA9IG1heFk7XG4gICAgICAgICAgICAvLyB9XG5cbiAgICAgICAgICAgIGxldCBtYXhYRGlzdGFuY2U6IG51bWJlciA9ICgodGhpcy5ub2RlLndpZHRoICogdGhpcy5ub2RlLnNjYWxlKSAtIHRoaXMubm9kZS5wYXJlbnQud2lkdGgpIC8gMjtcbiAgICAgICAgICAgIGxldCBtYXhZRGlzdGFuY2U6IG51bWJlciA9ICgodGhpcy5ub2RlLmhlaWdodCAqIHRoaXMubm9kZS5zY2FsZSkgLSB0aGlzLm5vZGUucGFyZW50LmhlaWdodCkgLyAyO1xuICAgICAgICAgICAgbGV0IGRlbHRhID0gZS5nZXREZWx0YSgpLm11bFNlbGYodGhpcy5tb3ZlTXVsKTtcblxuICAgICAgICAgICAgbGV0IGR4ID0gZGVsdGEueDtcbiAgICAgICAgICAgIGxldCBkeSA9IGRlbHRhLnk7XG5cbiAgICAgICAgICAgIC8vIHRoaXMubm9kZS54ICs9IGRlbHRhLnggLy8qIHRoaXMubm9kZS5zY2FsZTtcbiAgICAgICAgICAgIC8vIHRoaXMubm9kZS55ICs9IGRlbHRhLnkgLy8qIHRoaXMubm9kZS5zY2FsZTsgXG5cbiAgICAgICAgICAgIGlmICh0aGlzLm5vZGUueCArIGR4IDwgLW1heFhEaXN0YW5jZSkge1xuICAgICAgICAgICAgICAgIC8vIHRoaXMubm9kZS54ID0gLW1heFhEaXN0YW5jZTtcbiAgICAgICAgICAgICAgICBkeCA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy5ub2RlLnggKyBkeCA+IG1heFhEaXN0YW5jZSkge1xuICAgICAgICAgICAgICAgIC8vIHRoaXMubm9kZS54ID0gbWF4WERpc3RhbmNlO1xuICAgICAgICAgICAgICAgIGR4ID0gMDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHRoaXMubm9kZS55ICsgZHkgPCAtbWF4WURpc3RhbmNlKSB7XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5ub2RlLnkgPSAtbWF4WURpc3RhbmNlO1xuICAgICAgICAgICAgICAgIGR5ID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0aGlzLm5vZGUueSArIGR5ID4gbWF4WURpc3RhbmNlKSB7XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5ub2RlLnkgPSBtYXhZRGlzdGFuY2U7XG4gICAgICAgICAgICAgICAgZHkgPSAwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB0aGlzLm5vZGUueCArPSBkeDtcbiAgICAgICAgICAgIHRoaXMubm9kZS55ICs9IGR5O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRvdWNoZXMubGVuZ3RoID09IDIpIHtcbiAgICAgICAgICAgIGxldCB0b3VjaDEgPSB0b3VjaGVzWzBdLCB0b3VjaDIgPSB0b3VjaGVzWzFdO1xuICAgICAgICAgICAgbGV0IGRlbHRhMSA9IHRvdWNoMS5nZXREZWx0YSgpO1xuICAgICAgICAgICAgbGV0IGRlbHRhMiA9IHRvdWNoMi5nZXREZWx0YSgpO1xuICAgICAgICAgICAgbGV0IHRvdWNoUG9pbnQxID0gdGhpcy5ub2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHRvdWNoMS5nZXRMb2NhdGlvbigpKVxuICAgICAgICAgICAgbGV0IHRvdWNoUG9pbnQyID0gdGhpcy5ub2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHRvdWNoMi5nZXRMb2NhdGlvbigpKVxuICAgICAgICAgICAgbGV0IGRpc3RhbmNlID0gdG91Y2hQb2ludDEuc3ViKHRvdWNoUG9pbnQyKTtcbiAgICAgICAgICAgIGxldCBkZWx0YSA9IGRlbHRhMS5zdWIoZGVsdGEyKS5tdWxTZWxmKHRoaXMuc2NhbGVNdWwpO1xuICAgICAgICAgICAgbGV0IHNjYWxlID0gMTtcbiAgICAgICAgICAgIGlmIChNYXRoLmFicyhkaXN0YW5jZS54KSA+IE1hdGguYWJzKGRpc3RhbmNlLnkpKSB7XG4gICAgICAgICAgICAgICAgc2NhbGUgPSAoZGlzdGFuY2UueCArIGRlbHRhLngpIC8gZGlzdGFuY2UueCAqIHRoaXMubm9kZS5zY2FsZVg7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBzY2FsZSA9IChkaXN0YW5jZS55ICsgZGVsdGEueSkgLyBkaXN0YW5jZS55ICogdGhpcy5ub2RlLnNjYWxlWTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbGV0IHBvcyA9IHRvdWNoUG9pbnQyLmFkZChjYy52MihkaXN0YW5jZS54IC8gMiwgZGlzdGFuY2UueSAvIDIpKVxuICAgICAgICAgICAgLy9jb25zb2xlLmxvZyhcInBvczpcIixNYXRoLmZsb29yKHBvcy54KSxNYXRoLmZsb29yKHBvcy55KSk7XG4gICAgICAgICAgICAvL+a7kei9rue8qeaUvuWkp+Wwj1xuICAgICAgICAgICAgbGV0IHNjWCA9IHNjYWxlO1xuICAgICAgICAgICAgLy/lvZPliY3nvKnmlL7lgLzkuI7ljp/mnaXnvKnmlL7lgLzkuYvlt65cbiAgICAgICAgICAgIGxldCBkaXNTY2FsZSA9IHNjWCAtIHRoaXMubm9kZS5zY2FsZVg7XG4gICAgICAgICAgICAvL+W9k+WJjeeCueWHu+eahOWdkOagh+S4jue8qeaUvuWAvOW3ruWDj+S5mCBcbiAgICAgICAgICAgIGxldCBnYXBQb3MgPSBwb3Muc2NhbGUoY2MudjIoZGlzU2NhbGUsIGRpc1NjYWxlKSk7XG4gICAgICAgICAgICAvL+W9k+WJjW5vZGXlnZDmoIfkvY3nva7lh4/ljrvngrnlh7sg54K55Ye75Z2Q5qCH5ZKM57yp5pS+5YC855qE5YC8XG4gICAgICAgICAgICBsZXQgbWFwUG9zID0gdGhpcy5ub2RlLmdldFBvc2l0aW9uKCkuc3ViKGdhcFBvcyk7XG4gICAgICAgICAgICAvL2NvbnNvbGUubG9nKFwibWFwUG9zOlwiLE1hdGguZmxvb3IobWFwUG9zLngpLE1hdGguZmxvb3IobWFwUG9zLnkpKTtcblxuICAgICAgICAgICAgLy/mlL7lpKfnvKnlsI9cbiAgICAgICAgICAgIGlmICh0aGlzLmlzTWluU2NhbGUoc2NhbGUpKSByZXR1cm47XG4gICAgICAgICAgICBpZiAodGhpcy5pc01heFNjYWxlKHNjYWxlKSkgcmV0dXJuO1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNldFNjYWxlKHNjYWxlLCBzY2FsZSlcblxuICAgICAgICAgICAgLy8gbGV0IHByZTMgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnJlZFByZSlcbiAgICAgICAgICAgIC8vIHRoaXMucHJlMyA9IHByZTM7XG4gICAgICAgICAgICAvLyBwcmUzLnNldFBvc2l0aW9uKHBvcylcbiAgICAgICAgICAgIC8vIHByZTMuc2NhbGVYID0gMlxuICAgICAgICAgICAgLy8gcHJlMy5zY2FsZVkgPSAyXG4gICAgICAgICAgICAvLyB0aGlzLm5vZGUuYWRkQ2hpbGQocHJlMyk7XG4gICAgICAgICAgICAvL+enu+WKqOWcsOWbvuWdkOagh1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKG1hcFBvcylcbiAgICAgICAgICAgIHRoaXMuZml4UG9zKGNjLnYyKDAsIDApKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25Ub3VjaEVuZChlOiBjYy5FdmVudC5FdmVudFRvdWNoKSB7XG4gICAgICAgIHRoaXMub3BlblNjcm9sbCh0cnVlKVxuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIuadvuW8gOiKgueCuT8/Pz8/Pz8/Pz8/P1wiKTtcbiAgICAgICAgLy8gaWYgKHRoaXMubm9kZS5zY2FsZSA8PSAxKSB7XG4gICAgICAgIC8vICAgICB0aGlzLm5vZGUuc2NhbGUgPSAxO1xuICAgICAgICAvLyAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKGNjLlZlYzMuWkVSTyk7XG4gICAgICAgIC8vIH1cbiAgICB9XG5cbiAgICBvblRvdWNoQ2FuY2VsKGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgdGhpcy5vcGVuU2Nyb2xsKHRydWUpXG4gICAgICAgIC8vIGNvbnNvbGUubG9nKFwi56a75byA6IqC54K5Pz8/Pz8/Pz8/XCIpO1xuICAgICAgICAvLyBpZiAodGhpcy5ub2RlLnNjYWxlIDw9IDEpIHtcbiAgICAgICAgLy8gICAgIHRoaXMubm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIC8vICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24oY2MuVmVjMy5aRVJPKTtcbiAgICAgICAgLy8gfVxuICAgIH1cblxuICAgIC8v5L+u5q2j5Z2Q5qCHXG4gICAgZml4UG9zKGRlbHRhKSB7XG4gICAgICAgIGxldCB4ID0gdGhpcy5ub2RlLnggKyBkZWx0YS54O1xuICAgICAgICBsZXQgeSA9IHRoaXMubm9kZS55ICsgZGVsdGEueTtcbiAgICAgICAgbGV0IGNXID0gdGhpcy5ub2RlLndpZHRoICogdGhpcy5ub2RlLnNjYWxlWFxuICAgICAgICBsZXQgY0ggPSB0aGlzLm5vZGUuaGVpZ2h0ICogdGhpcy5ub2RlLnNjYWxlWVxuXG4gICAgICAgIGxldCB3aW5TaXplID0gY2Muc2l6ZSh0aGlzLm5vZGUucGFyZW50LmdldENvbnRlbnRTaXplKCkpLy9jYy53aW5TaXplXG5cbiAgICAgICAgbGV0IHhNaW4gPSAtY1cgLyAyICsgd2luU2l6ZS53aWR0aCAvIDI7XG4gICAgICAgIGxldCB4TWF4ID0gY1cgLyAyIC0gd2luU2l6ZS53aWR0aCAvIDI7XG4gICAgICAgIGxldCB5TWluID0gLWNIIC8gMiArIHdpblNpemUuaGVpZ2h0IC8gMjtcbiAgICAgICAgbGV0IHlNYXggPSBjSCAvIDIgLSB3aW5TaXplLmhlaWdodCAvIDI7XG5cbiAgICAgICAgeCA9IHggPiB4TWF4ID8geE1heCA6IHhcbiAgICAgICAgeCA9IHggPCB4TWluID8geE1pbiA6IHg7XG4gICAgICAgIHkgPSB5ID4geU1heCA/IHlNYXggOiB5O1xuICAgICAgICB5ID0geSA8IHlNaW4gPyB5TWluIDogeTtcblxuICAgICAgICAvL2NvbnNvbGUubG9nKFwi56e75YqoXCIseCx5KTtcbiAgICAgICAgLy8gY2MudnYubWFwUG9zID0gY2MudjIoeCwgeSk7XG4gICAgICAgIC8vIGNjLnZ2Lm1hcFNjYWxlID0gdGhpcy5ub2RlLnNjYWxlWDtcbiAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKGNjLnYyKHgsIHkpKVxuICAgIH1cblxuICAgIC8v5piv5ZCm5pyA5aSn57yp5pS+XG4gICAgaXNNYXhTY2FsZShzYykge1xuICAgICAgICByZXR1cm4gc2MgPiB0aGlzLm1heFNjYWxlO1xuICAgIH1cbiAgICAvL+aYr+WQpuacgOWwj+e8qeaUvlxuICAgIGlzTWluU2NhbGUoc2MpIHtcbiAgICAgICAgLy8gcmV0dXJuIGZhbHNlO1xuICAgICAgICByZXR1cm4gdGhpcy5nZXRNaW5TY2FsZSgpID4gc2M7XG4gICAgfVxuXG4gICAgLy/ojrflj5bmnIDlsI/nvKnmlL7mr5RcbiAgICBnZXRNaW5TY2FsZSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubWluU2NhbGU7XG4gICAgICAgIC8vY29uc29sZS5sb2coY2Mudmlldy5nZXRDYW52YXNTaXplKCkud2lkdGgsY2Mudmlldy5nZXRDYW52YXNTaXplKCkuaGVpZ2h0KVxuICAgICAgICAvL2NvbnNvbGUubG9nKGNjLndpblNpemUud2lkdGgsY2Mud2luU2l6ZS5oZWlnaHQpXG4gICAgICAgIGxldCB3aW5kb3dTaXplID0gY2Muc2l6ZSh0aGlzLm5vZGUucGFyZW50LmdldENvbnRlbnRTaXplKCkpLy9jYy53aW5TaXplO1xuICAgICAgICBsZXQgbWFwUmVjdCA9IHRoaXMubm9kZVxuICAgICAgICBsZXQgc2NhbGVYID0gd2luZG93U2l6ZS53aWR0aCAvIG1hcFJlY3Qud2lkdGg7XG4gICAgICAgIGxldCBzY2FsZVkgPSB3aW5kb3dTaXplLmhlaWdodCAvIG1hcFJlY3QuaGVpZ2h0O1xuICAgICAgICBsZXQgc2NhbGUgPSBzY2FsZVggPiBzY2FsZVkgPyBzY2FsZVggOiBzY2FsZVk7XG4gICAgICAgIC8vY29uc29sZS5sb2coXCJzY2FsZVwiLHNjYWxlKVxuICAgICAgICByZXR1cm4gc2NhbGU7XG4gICAgfVxufVxuIl19