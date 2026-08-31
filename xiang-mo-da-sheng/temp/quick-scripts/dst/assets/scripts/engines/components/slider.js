
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/slider.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7e3fbzzIElCH78dby8CeOg2', 'slider');
// scripts/engines/components/slider.ts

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
var gameEngine_1 = require("../gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var SCROLLTYPE;
(function (SCROLLTYPE) {
    SCROLLTYPE[SCROLLTYPE["HORIZONTAL"] = 0] = "HORIZONTAL";
    SCROLLTYPE[SCROLLTYPE["VERTICAL"] = 1] = "VERTICAL";
})(SCROLLTYPE || (SCROLLTYPE = {}));
var slider = /** @class */ (function (_super) {
    __extends(slider, _super);
    function slider() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.scrollType = SCROLLTYPE.HORIZONTAL;
        _this.itemContent = null;
        _this.item = null;
        _this.showItemCount = 3;
        _this.itemInterval = 0;
        _this.selectSpf = null;
        _this.noSelectSpf = null;
        _this.lockSpf = null;
        _this.curMinIndex = 0;
        _this.curMaxIndex = 0;
        _this.minIndex = 0;
        _this.maxIndex = Number.MAX_VALUE;
        _this._curSelectNode = null;
        return _this;
    }
    slider.prototype.start = function () {
        this.addTouchEvent();
    };
    slider.prototype.loadSlider = function (startIndex, startScroll, minIndex, maxIndex) {
        if (startIndex === void 0) { startIndex = 0; }
        if (startScroll === void 0) { startScroll = 0; }
        if (minIndex === void 0) { minIndex = 0; }
        if (maxIndex === void 0) { maxIndex = Number.MAX_VALUE; }
        this.minIndex = minIndex;
        this.maxIndex = maxIndex;
        var createCount = this.showItemCount * 3;
        this.curMinIndex = startIndex;
        this.curMaxIndex = startIndex + createCount;
        for (var i = 0; i < createCount; i++) {
            var node = cc.instantiate(this.item);
            node.active = true;
            this.itemContent.addChild(node);
            var mPos = this.getPosByIndex(i + startIndex);
            var pos = cc.v2();
            switch (this.scrollType) {
                case SCROLLTYPE.HORIZONTAL: {
                    pos = cc.v2(mPos, 0);
                    break;
                }
                case SCROLLTYPE.VERTICAL: {
                    pos = cc.v2(0, mPos);
                    break;
                }
            }
            node.setPosition(pos);
            this.refrenshOneNodeData();
        }
        this.scrollToIndex(startScroll, 0);
    };
    slider.prototype.addTouchEvent = function () {
        this.node.on('touchstart', this.onTouchStart, this);
        this.node.on("touchmove", this.onTouchMove, this);
        this.node.on('touchend', this.onTouchEnd, this);
        this.node.on('touchcancel', this.onTouchCancel, this);
    };
    slider.prototype.removeTouchEvent = function () {
        this.node.off('touchstart', this.onTouchStart, this);
        this.node.off("touchmove", this.onTouchMove, this);
        this.node.off('touchend', this.onTouchEnd, this);
        this.node.off('touchcancel', this.onTouchCancel, this);
    };
    slider.prototype.scrollToIndex = function (index, time) {
        var _this = this;
        var vec2 = cc.v2(0, 0);
        var pos = this.getPosByIndex(index);
        switch (this.scrollType) {
            case SCROLLTYPE.HORIZONTAL: {
                vec2 = cc.v2(-pos, 0);
                break;
            }
            case SCROLLTYPE.VERTICAL: {
                vec2 = cc.v2(0, -pos);
                break;
            }
        }
        //@ts-ignore
        cc.tween(this.itemContent).to(time, { position: vec2 }).call(function () {
            _this.refrenshSpf();
        }).start();
    };
    slider.prototype.getPosByIndex = function (index) {
        var mPos = index * (this.itemInterval + this.item.width);
        switch (this.scrollType) {
            case SCROLLTYPE.HORIZONTAL: {
                mPos = index * (this.itemInterval + this.item.width);
                break;
            }
            case SCROLLTYPE.VERTICAL: {
                mPos = index * (this.itemInterval + this.item.height);
                break;
            }
        }
        return mPos;
    };
    slider.prototype.getIndexByPos = function (pos) {
        switch (this.scrollType) {
            case SCROLLTYPE.HORIZONTAL: {
                return Math.floor(pos.x / (this.itemInterval + this.item.width));
                break;
            }
            case SCROLLTYPE.VERTICAL: {
                return Math.floor(pos.y / (this.itemInterval + this.item.height));
                break;
            }
        }
    };
    slider.prototype.refrenshItemPos = function (detal) {
        var _this = this;
        if (detal < 0) {
            this.itemContent.children.concat().forEach(function (n) {
                switch (_this.scrollType) {
                    case SCROLLTYPE.HORIZONTAL: {
                        var nPos = n.convertToWorldSpaceAR(cc.v2());
                        var cPos = _this.node.convertToWorldSpaceAR(cc.v2());
                        var distance = nPos.sub(cPos).mag();
                        if (distance > gameEngine_1.default.Canvas().width / 2 + _this.item.width * 2 && nPos.x < cPos.x) {
                            var posX = _this.getPosByIndex(_this.curMaxIndex);
                            n.setPosition(cc.v2(posX, n.y));
                            _this.curMaxIndex++;
                            _this.curMinIndex++;
                        }
                        break;
                    }
                    case SCROLLTYPE.VERTICAL: {
                        if (n.y < _this.node.height + _this.item.height * 1.5) {
                        }
                        break;
                    }
                }
            });
        }
        else {
            this.itemContent.children.concat().forEach(function (n) {
                switch (_this.scrollType) {
                    case SCROLLTYPE.HORIZONTAL: {
                        var nPos = n.convertToWorldSpaceAR(cc.v2());
                        var cPos = _this.node.convertToWorldSpaceAR(cc.v2());
                        var distance = nPos.sub(cPos).mag();
                        if (distance > gameEngine_1.default.Canvas().width / 2 + _this.item.width * 2 && nPos.x > cPos.x) {
                            var posX = _this.getPosByIndex(_this.curMinIndex);
                            n.setPosition(cc.v2(posX, n.y));
                            _this.curMaxIndex--;
                            _this.curMinIndex--;
                        }
                        break;
                    }
                    case SCROLLTYPE.VERTICAL: {
                        if (n.y > _this.node.height + _this.item.height * 1.5) {
                        }
                        break;
                    }
                }
            });
        }
    };
    slider.prototype.onTouchStart = function (e) {
        cc.Tween.stopAllByTarget(this.itemContent);
    };
    slider.prototype.onTouchMove = function (e) {
        var detal = e.getDelta();
        var d = 0;
        switch (this.scrollType) {
            case SCROLLTYPE.HORIZONTAL: {
                // 横向滚动
                var xDetal = detal.x;
                var minX = this.getPosByIndex(this.minIndex);
                var maxX = this.getPosByIndex(this.maxIndex);
                if (this.itemContent.x + xDetal > minX) {
                    xDetal = minX - this.itemContent.x;
                }
                else if (this.itemContent.x + xDetal < -maxX) {
                    xDetal = this.itemContent.x + maxX;
                }
                this.itemContent.x += xDetal;
                d = xDetal;
                break;
            }
            case SCROLLTYPE.VERTICAL: {
                // 竖向滚动
                var yDetal = detal.y;
                if (this.itemContent.x + yDetal > 0) {
                    yDetal = 0 - this.itemContent.x;
                }
                this.itemContent.y += yDetal;
                d = yDetal;
                break;
            }
        }
        this.refrenshItemPos(d);
        this.refrenshSpf();
    };
    slider.prototype.onTouchEnd = function (e) {
        cc.Tween.stopAllByTarget(this.itemContent);
        var minDistanceIndex = this.getMinDistanceItemIndex();
        var mNode = this.itemContent.children[minDistanceIndex];
        this._curSelectNode = mNode;
        var cIndex = this.getIndexByPos(this._curSelectNode.getPosition());
        if (cIndex <= gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel) {
            this._curSelectNode.getComponent(cc.Sprite).spriteFrame = this.selectSpf;
        }
        var pos = this.node.convertToNodeSpaceAR(mNode.convertToWorldSpaceAR(cc.v2()));
        // console.log(minDistanceIndex,"怎么个事",this.curMinIndex,this.getIndexByPos(mNode.getPosition()),mNode);
        // mNode.color = cc.Color.RED;
        //@ts-ignore
        cc.tween(this.itemContent).by(0.2, { position: pos.negate() }).call(function () {
        }).start();
        // this.refrenshSpf();
    };
    slider.prototype.onTouchCancel = function (e) {
        this.onTouchEnd(e);
    };
    slider.prototype.refrenshOneNodeData = function () {
        var _this = this;
        this.itemContent.children.forEach(function (n) {
            var index = _this.getIndexByPos(n.getPosition());
            var label = n.getChildByName("label").getComponent(cc.Label);
            label.string = "\u7B2C" + (index + 1) + "\u5173";
        });
    };
    slider.prototype.refrenshScale = function () {
        var _this = this;
        this.itemContent.children.forEach(function (n) {
            var index = _this.getIndexByPos(n.getPosition());
            if (index < _this.minIndex || index > _this.maxIndex) {
                n.scale = 0;
            }
            else {
                var nPos = n.convertToWorldSpaceAR(cc.v2());
                var cPos = _this.node.convertToWorldSpaceAR(cc.v2());
                var distance = nPos.sub(cPos).mag();
                var scale = (gameEngine_1.default.Canvas().width / 2 - distance) / (gameEngine_1.default.Canvas().width / 2) * 0.2 + 0.8;
                n.scale = scale;
            }
            // let aNode:cc.Node = n.getChildByName("zhujiemianui__9");
            // if(index == this.maxIndex){
            //     aNode.active = false;
            // }else{
            //     aNode.active = true;
            // }
        });
    };
    slider.prototype.refrenshSpf = function () {
        var _this = this;
        this.itemContent.children.forEach(function (n) {
            var index = _this.getIndexByPos(n.getPosition());
            if (index <= gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel) {
                n.getComponent(cc.Sprite).spriteFrame = _this.noSelectSpf;
            }
            else {
                n.getComponent(cc.Sprite).spriteFrame = _this.lockSpf;
            }
            // console.log(index,O1HD.getManagers().peopleArcheryManager.getData().infinityLevel);
        });
        var minDistanceIndex = this.getMinDistanceItemIndex();
        var node = this.itemContent.children[minDistanceIndex];
        this._curSelectNode = node;
        var cIndex = this.getIndexByPos(this._curSelectNode.getPosition());
        if (cIndex <= gameEngine_1.default.getManagers().peopleArcheryManager.getData().infinityLevel) {
            this._curSelectNode.getComponent(cc.Sprite).spriteFrame = this.selectSpf;
        }
    };
    slider.prototype.getMinDistanceItemIndex = function () {
        var _this = this;
        var minDistance = 10000000;
        var minDistanceIndex = 0;
        this.itemContent.children.forEach(function (n, index) {
            var nPos = n.convertToWorldSpaceAR(cc.v2());
            var cPos = _this.node.convertToWorldSpaceAR(cc.v2());
            var distance = nPos.sub(cPos).mag();
            if (distance < minDistance) {
                minDistance = distance;
                minDistanceIndex = index;
            }
        });
        return minDistanceIndex;
    };
    slider.prototype.getCurSelectIndex = function () {
        return this.getIndexByPos(this._curSelectNode.getPosition());
    };
    slider.prototype.update = function (dt) {
        this.refrenshOneNodeData();
        this.refrenshScale();
    };
    __decorate([
        property({ type: cc.Enum(SCROLLTYPE), tooltip: "滚动方向" })
    ], slider.prototype, "scrollType", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "itemContent节点" })
    ], slider.prototype, "itemContent", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "item节点" })
    ], slider.prototype, "item", void 0);
    __decorate([
        property({ tooltip: "显示的节点数量" })
    ], slider.prototype, "showItemCount", void 0);
    __decorate([
        property({ tooltip: "每个节点间隔距离" })
    ], slider.prototype, "itemInterval", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "被选中的节点的图片" })
    ], slider.prototype, "selectSpf", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "未选中的节点的图片" })
    ], slider.prototype, "noSelectSpf", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "未解锁图片" })
    ], slider.prototype, "lockSpf", void 0);
    slider = __decorate([
        ccclass
    ], slider);
    return slider;
}(cc.Component));
exports.default = slider;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcc2xpZGVyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDRDQUFpQztBQUUzQixJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUUxQyxJQUFLLFVBR0o7QUFIRCxXQUFLLFVBQVU7SUFDWCx1REFBVSxDQUFBO0lBQ1YsbURBQVEsQ0FBQTtBQUNaLENBQUMsRUFISSxVQUFVLEtBQVYsVUFBVSxRQUdkO0FBR0Q7SUFBb0MsMEJBQVk7SUFBaEQ7UUFBQSxxRUFxVEM7UUFsVEcsZ0JBQVUsR0FBYyxVQUFVLENBQUMsVUFBVSxDQUFDO1FBRzlDLGlCQUFXLEdBQVcsSUFBSSxDQUFDO1FBRzNCLFVBQUksR0FBVyxJQUFJLENBQUM7UUFHcEIsbUJBQWEsR0FBVSxDQUFDLENBQUM7UUFHekIsa0JBQVksR0FBVSxDQUFDLENBQUM7UUFHeEIsZUFBUyxHQUFrQixJQUFJLENBQUM7UUFHaEMsaUJBQVcsR0FBa0IsSUFBSSxDQUFDO1FBR2xDLGFBQU8sR0FBa0IsSUFBSSxDQUFDO1FBRTlCLGlCQUFXLEdBQVUsQ0FBQyxDQUFDO1FBQ3ZCLGlCQUFXLEdBQVUsQ0FBQyxDQUFDO1FBRXZCLGNBQVEsR0FBVSxDQUFDLENBQUM7UUFDcEIsY0FBUSxHQUFVLE1BQU0sQ0FBQyxTQUFTLENBQUM7UUFFbkMsb0JBQWMsR0FBVyxJQUFJLENBQUM7O0lBcVJsQyxDQUFDO0lBblJHLHNCQUFLLEdBQUw7UUFDSSxJQUFJLENBQUMsYUFBYSxFQUFFLENBQUM7SUFDekIsQ0FBQztJQUVELDJCQUFVLEdBQVYsVUFBVyxVQUFxQixFQUFDLFdBQXNCLEVBQUMsUUFBbUIsRUFBQyxRQUFrQztRQUFuRywyQkFBQSxFQUFBLGNBQXFCO1FBQUMsNEJBQUEsRUFBQSxlQUFzQjtRQUFDLHlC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bUMsRUFBRSxDQUFDLFNBQVMsR0FxVC9DO2tCQXJUb0IsTUFBTSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi9nYW1lRW5naW5lXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5lbnVtIFNDUk9MTFRZUEV7XG4gICAgSE9SSVpPTlRBTCxcbiAgICBWRVJUSUNBTCxcbn1cblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHNsaWRlciBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuRW51bShTQ1JPTExUWVBFKSx0b29sdGlwOlwi5rua5Yqo5pa55ZCRXCJ9KVxuICAgIHNjcm9sbFR5cGU6U0NST0xMVFlQRSA9IFNDUk9MTFRZUEUuSE9SSVpPTlRBTDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCJpdGVtQ29udGVudOiKgueCuVwifSlcbiAgICBpdGVtQ29udGVudDpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCJpdGVt6IqC54K5XCJ9KVxuICAgIGl0ZW06Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3Rvb2x0aXA6XCLmmL7npLrnmoToioLngrnmlbDph49cIn0pXG4gICAgc2hvd0l0ZW1Db3VudDpudW1iZXIgPSAzO1xuXG4gICAgQHByb3BlcnR5KHt0b29sdGlwOlwi5q+P5Liq6IqC54K56Ze06ZqU6Led56a7XCJ9KVxuICAgIGl0ZW1JbnRlcnZhbDpudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLooqvpgInkuK3nmoToioLngrnnmoTlm77niYdcIn0pXG4gICAgc2VsZWN0U3BmOmNjLlNwcml0ZUZyYW1lID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5pyq6YCJ5Lit55qE6IqC54K555qE5Zu+54mHXCJ9KVxuICAgIG5vU2VsZWN0U3BmOmNjLlNwcml0ZUZyYW1lID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5pyq6Kej6ZSB5Zu+54mHXCJ9KVxuICAgIGxvY2tTcGY6Y2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuXG4gICAgY3VyTWluSW5kZXg6bnVtYmVyID0gMDtcbiAgICBjdXJNYXhJbmRleDpudW1iZXIgPSAwO1xuXG4gICAgbWluSW5kZXg6bnVtYmVyID0gMDtcbiAgICBtYXhJbmRleDpudW1iZXIgPSBOdW1iZXIuTUFYX1ZBTFVFO1xuXG4gICAgX2N1clNlbGVjdE5vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBzdGFydCgpe1xuICAgICAgICB0aGlzLmFkZFRvdWNoRXZlbnQoKTtcbiAgICB9XG5cbiAgICBsb2FkU2xpZGVyKHN0YXJ0SW5kZXg6bnVtYmVyID0gMCxzdGFydFNjcm9sbDpudW1iZXIgPSAwLG1pbkluZGV4Om51bWJlciA9IDAsbWF4SW5kZXg6bnVtYmVyID0gTnVtYmVyLk1BWF9WQUxVRSwpe1xuICAgICAgICB0aGlzLm1pbkluZGV4ID0gbWluSW5kZXg7XG4gICAgICAgIHRoaXMubWF4SW5kZXggPSBtYXhJbmRleDtcbiAgICAgICAgbGV0IGNyZWF0ZUNvdW50Om51bWJlciA9IHRoaXMuc2hvd0l0ZW1Db3VudCAqIDM7XG4gICAgICAgIHRoaXMuY3VyTWluSW5kZXggPSBzdGFydEluZGV4O1xuICAgICAgICB0aGlzLmN1ck1heEluZGV4ID0gc3RhcnRJbmRleCArIGNyZWF0ZUNvdW50O1xuICAgICAgICBmb3IobGV0IGkgPTA7IGk8Y3JlYXRlQ291bnQ7IGkrKyl7XG4gICAgICAgICAgICBsZXQgbm9kZTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5pdGVtKTtcbiAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuaXRlbUNvbnRlbnQuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICBsZXQgbVBvczpudW1iZXIgPSB0aGlzLmdldFBvc0J5SW5kZXgoaSArIHN0YXJ0SW5kZXgpO1xuICAgICAgICAgICAgbGV0IHBvczpjYy5WZWMyID0gY2MudjIoKTtcbiAgICAgICAgICAgIHN3aXRjaCh0aGlzLnNjcm9sbFR5cGUpe1xuICAgICAgICAgICAgICAgIGNhc2UgU0NST0xMVFlQRS5IT1JJWk9OVEFMOntcbiAgICAgICAgICAgICAgICAgICAgcG9zID0gY2MudjIobVBvcywwKTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNhc2UgU0NST0xMVFlQRS5WRVJUSUNBTDp7XG4gICAgICAgICAgICAgICAgICAgIHBvcyA9IGNjLnYyKDAsbVBvcyk7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG5vZGUuc2V0UG9zaXRpb24ocG9zKTtcbiAgICAgICAgICAgIHRoaXMucmVmcmVuc2hPbmVOb2RlRGF0YSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2Nyb2xsVG9JbmRleChzdGFydFNjcm9sbCwwKTtcbiAgICB9XG5cbiAgICBhZGRUb3VjaEV2ZW50KCl7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2hzdGFydCcsdGhpcy5vblRvdWNoU3RhcnQsdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbihcInRvdWNobW92ZVwiLHRoaXMub25Ub3VjaE1vdmUsdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbigndG91Y2hlbmQnLHRoaXMub25Ub3VjaEVuZCx0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKCd0b3VjaGNhbmNlbCcsdGhpcy5vblRvdWNoQ2FuY2VsLHRoaXMpO1xuICAgIH1cblxuICAgIHJlbW92ZVRvdWNoRXZlbnQoKXtcbiAgICAgICAgdGhpcy5ub2RlLm9mZigndG91Y2hzdGFydCcsdGhpcy5vblRvdWNoU3RhcnQsdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vZmYoXCJ0b3VjaG1vdmVcIix0aGlzLm9uVG91Y2hNb3ZlLHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub2ZmKCd0b3VjaGVuZCcsdGhpcy5vblRvdWNoRW5kLHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub2ZmKCd0b3VjaGNhbmNlbCcsdGhpcy5vblRvdWNoQ2FuY2VsLHRoaXMpO1xuICAgIH1cblxuICAgIHNjcm9sbFRvSW5kZXgoaW5kZXg6bnVtYmVyLHRpbWU6bnVtYmVyKXtcbiAgICAgICAgbGV0IHZlYzI6Y2MuVmVjMiA9IGNjLnYyKDAsMCk7XG4gICAgICAgIGxldCBwb3M6bnVtYmVyID0gdGhpcy5nZXRQb3NCeUluZGV4KGluZGV4KTtcbiAgICAgICAgc3dpdGNoKHRoaXMuc2Nyb2xsVHlwZSl7XG4gICAgICAgICAgICBjYXNlIFNDUk9MTFRZUEUuSE9SSVpPTlRBTDp7XG4gICAgICAgICAgICAgICAgICAgIHZlYzIgPSBjYy52MigtcG9zLDApO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBTQ1JPTExUWVBFLlZFUlRJQ0FMOntcbiAgICAgICAgICAgICAgICAgICAgdmVjMiA9IGNjLnYyKDAsLXBvcyk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy9AdHMtaWdub3JlXG4gICAgICAgIGNjLnR3ZWVuKHRoaXMuaXRlbUNvbnRlbnQpLnRvKHRpbWUse3Bvc2l0aW9uOnZlYzJ9KS5jYWxsKCgpPT57XG4gICAgICAgICAgICB0aGlzLnJlZnJlbnNoU3BmKCk7XG4gICAgICAgIH0pLnN0YXJ0KCk7XG4gICAgfVxuXG4gICAgZ2V0UG9zQnlJbmRleChpbmRleDpudW1iZXIpe1xuICAgICAgICBsZXQgbVBvczpudW1iZXIgPSBpbmRleCAqICh0aGlzLml0ZW1JbnRlcnZhbCArIHRoaXMuaXRlbS53aWR0aCk7XG4gICAgICAgIHN3aXRjaCh0aGlzLnNjcm9sbFR5cGUpe1xuICAgICAgICAgICAgY2FzZSBTQ1JPTExUWVBFLkhPUklaT05UQUw6e1xuICAgICAgICAgICAgICAgIG1Qb3MgPSBpbmRleCAqICh0aGlzLml0ZW1JbnRlcnZhbCArIHRoaXMuaXRlbS53aWR0aCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFNDUk9MTFRZUEUuVkVSVElDQUw6e1xuICAgICAgICAgICAgICAgIG1Qb3MgPSBpbmRleCAqICh0aGlzLml0ZW1JbnRlcnZhbCArIHRoaXMuaXRlbS5oZWlnaHQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBtUG9zO1xuICAgIH1cblxuICAgIGdldEluZGV4QnlQb3MocG9zOmNjLlZlYzIpe1xuICAgICAgICBzd2l0Y2godGhpcy5zY3JvbGxUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgU0NST0xMVFlQRS5IT1JJWk9OVEFMOntcbiAgICAgICAgICAgICAgICByZXR1cm4gTWF0aC5mbG9vcihwb3MueCAvICh0aGlzLml0ZW1JbnRlcnZhbCArIHRoaXMuaXRlbS53aWR0aCkpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBTQ1JPTExUWVBFLlZFUlRJQ0FMOntcbiAgICAgICAgICAgICAgICByZXR1cm4gTWF0aC5mbG9vcihwb3MueSAvICh0aGlzLml0ZW1JbnRlcnZhbCArIHRoaXMuaXRlbS5oZWlnaHQpKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJlZnJlbnNoSXRlbVBvcyhkZXRhbDpudW1iZXIpe1xuICAgICAgICBpZihkZXRhbCA8IDApe1xuICAgICAgICAgICAgdGhpcy5pdGVtQ29udGVudC5jaGlsZHJlbi5jb25jYXQoKS5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICAgICAgc3dpdGNoKHRoaXMuc2Nyb2xsVHlwZSl7XG4gICAgICAgICAgICAgICAgICAgIGNhc2UgU0NST0xMVFlQRS5IT1JJWk9OVEFMOntcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBuUG9zOmNjLlZlYzIgPSBuLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBjUG9zOmNjLlZlYzIgPSB0aGlzLm5vZGUuY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKCkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGRpc3RhbmNlOm51bWJlciA9IG5Qb3Muc3ViKGNQb3MpLm1hZygpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYoZGlzdGFuY2UgPiBPMUhELkNhbnZhcygpLndpZHRoIC8gMiArIHRoaXMuaXRlbS53aWR0aCAqIDIgJiYgblBvcy54IDwgY1Bvcy54KXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgcG9zWDpudW1iZXIgPSB0aGlzLmdldFBvc0J5SW5kZXgodGhpcy5jdXJNYXhJbmRleCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbi5zZXRQb3NpdGlvbihjYy52Mihwb3NYLG4ueSkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuY3VyTWF4SW5kZXggKys7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jdXJNaW5JbmRleCArKztcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGNhc2UgU0NST0xMVFlQRS5WRVJUSUNBTDp7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZihuLnkgPCB0aGlzLm5vZGUuaGVpZ2h0ICArIHRoaXMuaXRlbS5oZWlnaHQgKiAxLjUpe1xuICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICB0aGlzLml0ZW1Db250ZW50LmNoaWxkcmVuLmNvbmNhdCgpLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgICAgICBzd2l0Y2godGhpcy5zY3JvbGxUeXBlKXtcbiAgICAgICAgICAgICAgICAgICAgY2FzZSBTQ1JPTExUWVBFLkhPUklaT05UQUw6e1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IG5Qb3M6Y2MuVmVjMiA9IG4uY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKCkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGNQb3M6Y2MuVmVjMiA9IHRoaXMubm9kZS5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIoY2MudjIoKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgZGlzdGFuY2U6bnVtYmVyID0gblBvcy5zdWIoY1BvcykubWFnKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZihkaXN0YW5jZSA+IE8xSEQuQ2FudmFzKCkud2lkdGggLyAyICsgdGhpcy5pdGVtLndpZHRoICogMiAmJiBuUG9zLnggPiBjUG9zLngpe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBwb3NYOm51bWJlciA9IHRoaXMuZ2V0UG9zQnlJbmRleCh0aGlzLmN1ck1pbkluZGV4KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBuLnNldFBvc2l0aW9uKGNjLnYyKHBvc1gsbi55KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5jdXJNYXhJbmRleCAtLTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmN1ck1pbkluZGV4IC0tO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgY2FzZSBTQ1JPTExUWVBFLlZFUlRJQ0FMOntcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKG4ueSA+IHRoaXMubm9kZS5oZWlnaHQgICsgdGhpcy5pdGVtLmhlaWdodCAqIDEuNSl7XG4gICAgXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25Ub3VjaFN0YXJ0KGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCl7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLml0ZW1Db250ZW50KTtcbiAgICB9XG5cbiAgICBvblRvdWNoTW92ZShlOmNjLkV2ZW50LkV2ZW50VG91Y2gpe1xuICAgICAgICBsZXQgZGV0YWw6Y2MuVmVjMiA9IGUuZ2V0RGVsdGEoKTtcbiAgICAgICAgbGV0IGQgOiBudW1iZXIgPSAwO1xuICAgICAgICBzd2l0Y2godGhpcy5zY3JvbGxUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgU0NST0xMVFlQRS5IT1JJWk9OVEFMOntcbiAgICAgICAgICAgICAgICAvLyDmqKrlkJHmu5rliqhcbiAgICAgICAgICAgICAgICBsZXQgeERldGFsOm51bWJlciA9IGRldGFsLng7XG4gICAgICAgICAgICAgICAgbGV0IG1pblg6bnVtYmVyID0gdGhpcy5nZXRQb3NCeUluZGV4KHRoaXMubWluSW5kZXgpO1xuICAgICAgICAgICAgICAgIGxldCBtYXhYOm51bWJlciA9IHRoaXMuZ2V0UG9zQnlJbmRleCh0aGlzLm1heEluZGV4KTtcbiAgICAgICAgICAgICAgICBpZih0aGlzLml0ZW1Db250ZW50LnggKyB4RGV0YWwgPiBtaW5YICl7XG4gICAgICAgICAgICAgICAgICAgIHhEZXRhbCA9IG1pblggLSB0aGlzLml0ZW1Db250ZW50Lng7XG4gICAgICAgICAgICAgICAgfWVsc2UgaWYodGhpcy5pdGVtQ29udGVudC54ICsgeERldGFsIDwgLW1heFgpe1xuICAgICAgICAgICAgICAgICAgICB4RGV0YWwgPSB0aGlzLml0ZW1Db250ZW50LnggKyBtYXhYO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLml0ZW1Db250ZW50LnggKz0geERldGFsOyAgICBcbiAgICAgICAgICAgICAgICBkID0geERldGFsO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBTQ1JPTExUWVBFLlZFUlRJQ0FMOntcbiAgICAgICAgICAgICAgICAvLyDnq5blkJHmu5rliqhcbiAgICAgICAgICAgICAgICBsZXQgeURldGFsOm51bWJlciA9IGRldGFsLnk7XG4gICAgICAgICAgICAgICAgaWYodGhpcy5pdGVtQ29udGVudC54ICsgeURldGFsID4gMCl7XG4gICAgICAgICAgICAgICAgICAgIHlEZXRhbCA9IDAgLSB0aGlzLml0ZW1Db250ZW50Lng7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuaXRlbUNvbnRlbnQueSArPSB5RGV0YWw7XG4gICAgICAgICAgICAgICAgZCA9IHlEZXRhbDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlZnJlbnNoSXRlbVBvcyhkKTtcbiAgICAgICAgdGhpcy5yZWZyZW5zaFNwZigpO1xuICAgIH1cblxuICAgIG9uVG91Y2hFbmQoZTpjYy5FdmVudC5FdmVudFRvdWNoKXtcbiAgICAgICAgY2MuVHdlZW4uc3RvcEFsbEJ5VGFyZ2V0KHRoaXMuaXRlbUNvbnRlbnQpO1xuICAgICAgICBsZXQgbWluRGlzdGFuY2VJbmRleDpudW1iZXIgPSB0aGlzLmdldE1pbkRpc3RhbmNlSXRlbUluZGV4KCk7XG4gICAgICAgIGxldCBtTm9kZTpjYy5Ob2RlID0gdGhpcy5pdGVtQ29udGVudC5jaGlsZHJlblttaW5EaXN0YW5jZUluZGV4XTtcbiAgICAgICAgdGhpcy5fY3VyU2VsZWN0Tm9kZSA9IG1Ob2RlO1xuICAgICAgICBsZXQgY0luZGV4Om51bWJlciA9IHRoaXMuZ2V0SW5kZXhCeVBvcyh0aGlzLl9jdXJTZWxlY3ROb2RlLmdldFBvc2l0aW9uKCkpO1xuICAgICAgICBpZihjSW5kZXggPD0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5pbmZpbml0eUxldmVsKXtcbiAgICAgICAgdGhpcy5fY3VyU2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKS5zcHJpdGVGcmFtZSA9IHRoaXMuc2VsZWN0U3BmO1xuICAgICAgICB9XG4gICAgICAgIGxldCBwb3M6Y2MuVmVjMiA9IHRoaXMubm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihtTm9kZS5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIoY2MudjIoKSkpO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhtaW5EaXN0YW5jZUluZGV4LFwi5oCO5LmI5Liq5LqLXCIsdGhpcy5jdXJNaW5JbmRleCx0aGlzLmdldEluZGV4QnlQb3MobU5vZGUuZ2V0UG9zaXRpb24oKSksbU5vZGUpO1xuICAgICAgICAvLyBtTm9kZS5jb2xvciA9IGNjLkNvbG9yLlJFRDtcbiAgICAgICAgLy9AdHMtaWdub3JlXG4gICAgICAgIGNjLnR3ZWVuKHRoaXMuaXRlbUNvbnRlbnQpLmJ5KDAuMix7cG9zaXRpb246cG9zLm5lZ2F0ZSgpfSkuY2FsbCgoKT0+e1xuICAgICAgICB9KS5zdGFydCgpO1xuICAgICAgICAvLyB0aGlzLnJlZnJlbnNoU3BmKCk7XG4gICAgfVxuXG4gICAgb25Ub3VjaENhbmNlbChlOmNjLkV2ZW50LkV2ZW50VG91Y2gpe1xuICAgICAgICB0aGlzLm9uVG91Y2hFbmQoZSk7XG4gICAgfVxuXG4gICAgcmVmcmVuc2hPbmVOb2RlRGF0YSgpe1xuICAgICAgICB0aGlzLml0ZW1Db250ZW50LmNoaWxkcmVuLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgIGxldCBpbmRleDpudW1iZXIgPSB0aGlzLmdldEluZGV4QnlQb3Mobi5nZXRQb3NpdGlvbigpKTtcbiAgICAgICAgICAgIGxldCBsYWJlbDpjYy5MYWJlbCA9IG4uZ2V0Q2hpbGRCeU5hbWUoXCJsYWJlbFwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICAgICAgbGFiZWwuc3RyaW5nID0gYOesrCR7aW5kZXggKyAxfeWFs2A7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHJlZnJlbnNoU2NhbGUoKXtcbiAgICAgICAgdGhpcy5pdGVtQ29udGVudC5jaGlsZHJlbi5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBsZXQgaW5kZXg6bnVtYmVyID0gdGhpcy5nZXRJbmRleEJ5UG9zKG4uZ2V0UG9zaXRpb24oKSk7XG4gICAgICAgICAgICBpZihpbmRleCA8IHRoaXMubWluSW5kZXggfHwgaW5kZXggPiB0aGlzLm1heEluZGV4KXtcbiAgICAgICAgICAgICAgICBuLnNjYWxlID0gMDtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIGxldCBuUG9zOmNjLlZlYzIgPSBuLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigpKTtcbiAgICAgICAgICAgICAgICBsZXQgY1BvczpjYy5WZWMyID0gdGhpcy5ub2RlLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigpKTtcbiAgICAgICAgICAgICAgICBsZXQgZGlzdGFuY2U6bnVtYmVyID0gblBvcy5zdWIoY1BvcykubWFnKCk7XG4gICAgICAgICAgICAgICAgbGV0IHNjYWxlID0gKE8xSEQuQ2FudmFzKCkud2lkdGggLyAyIC0gZGlzdGFuY2UpIC8gKE8xSEQuQ2FudmFzKCkud2lkdGggLyAyKSAqIDAuMiArIDAuODsgXG4gICAgICAgICAgICAgICAgbi5zY2FsZSA9ICBzY2FsZTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gbGV0IGFOb2RlOmNjLk5vZGUgPSBuLmdldENoaWxkQnlOYW1lKFwiemh1amllbWlhbnVpX185XCIpO1xuICAgICAgICAgICAgLy8gaWYoaW5kZXggPT0gdGhpcy5tYXhJbmRleCl7XG4gICAgICAgICAgICAvLyAgICAgYU5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAvLyB9ZWxzZXtcbiAgICAgICAgICAgIC8vICAgICBhTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgLy8gfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICByZWZyZW5zaFNwZigpe1xuICAgICAgICB0aGlzLml0ZW1Db250ZW50LmNoaWxkcmVuLmZvckVhY2goKG46Y2MuTm9kZSk9PntcbiAgICAgICAgICAgIGxldCBpbmRleCA9IHRoaXMuZ2V0SW5kZXhCeVBvcyhuLmdldFBvc2l0aW9uKCkpO1xuICAgICAgICAgICAgaWYoaW5kZXggPD0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldERhdGEoKS5pbmZpbml0eUxldmVsKXtcbiAgICAgICAgICAgICAgICBuLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gdGhpcy5ub1NlbGVjdFNwZjtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIG4uZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSB0aGlzLmxvY2tTcGY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhpbmRleCxPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmluZmluaXR5TGV2ZWwpO1xuICAgICAgICB9KTtcbiAgICAgICAgbGV0IG1pbkRpc3RhbmNlSW5kZXggPSB0aGlzLmdldE1pbkRpc3RhbmNlSXRlbUluZGV4KCk7XG4gICAgICAgIGxldCBub2RlOmNjLk5vZGUgPSB0aGlzLml0ZW1Db250ZW50LmNoaWxkcmVuW21pbkRpc3RhbmNlSW5kZXhdO1xuICAgICAgICB0aGlzLl9jdXJTZWxlY3ROb2RlID0gbm9kZTtcbiAgICAgICAgbGV0IGNJbmRleDpudW1iZXIgPSB0aGlzLmdldEluZGV4QnlQb3ModGhpcy5fY3VyU2VsZWN0Tm9kZS5nZXRQb3NpdGlvbigpKTtcbiAgICAgICAgaWYoY0luZGV4IDw9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuaW5maW5pdHlMZXZlbCl7XG4gICAgICAgICAgICB0aGlzLl9jdXJTZWxlY3ROb2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gdGhpcy5zZWxlY3RTcGY7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBnZXRNaW5EaXN0YW5jZUl0ZW1JbmRleCgpe1xuICAgICAgICBsZXQgbWluRGlzdGFuY2U6bnVtYmVyID0gMTAwMDAwMDA7XG4gICAgICAgIGxldCBtaW5EaXN0YW5jZUluZGV4Om51bWJlciA9IDA7XG4gICAgICAgIHRoaXMuaXRlbUNvbnRlbnQuY2hpbGRyZW4uZm9yRWFjaCgobjpjYy5Ob2RlLGluZGV4Om51bWJlcik9PntcbiAgICAgICAgICAgIGxldCBuUG9zOmNjLlZlYzIgPSBuLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigpKTtcbiAgICAgICAgICAgIGxldCBjUG9zOmNjLlZlYzIgPSB0aGlzLm5vZGUuY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKCkpO1xuICAgICAgICAgICAgbGV0IGRpc3RhbmNlOm51bWJlciA9IG5Qb3Muc3ViKGNQb3MpLm1hZygpO1xuICAgICAgICAgICAgaWYoZGlzdGFuY2UgPCBtaW5EaXN0YW5jZSl7XG4gICAgICAgICAgICAgICAgbWluRGlzdGFuY2UgPSBkaXN0YW5jZTtcbiAgICAgICAgICAgICAgICBtaW5EaXN0YW5jZUluZGV4ID0gaW5kZXg7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gbWluRGlzdGFuY2VJbmRleDtcbiAgICB9XG5cbiAgICBnZXRDdXJTZWxlY3RJbmRleCgpe1xuICAgICAgICByZXR1cm4gdGhpcy5nZXRJbmRleEJ5UG9zKHRoaXMuX2N1clNlbGVjdE5vZGUuZ2V0UG9zaXRpb24oKSk7XG4gICAgfVxuXG4gICAgdXBkYXRlKGR0OiBudW1iZXIpe1xuICAgICAgICB0aGlzLnJlZnJlbnNoT25lTm9kZURhdGEoKTtcbiAgICAgICAgdGhpcy5yZWZyZW5zaFNjYWxlKCk7XG4gICAgfVxuICAgIFxufVxuIl19