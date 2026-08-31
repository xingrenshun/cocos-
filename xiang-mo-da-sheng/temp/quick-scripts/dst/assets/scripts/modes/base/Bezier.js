
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/base/Bezier.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'fe6cb4R8otFK7d6Aqscj248', 'Bezier');
// scripts/modes/base/Bezier.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, executeInEditMode = _a.executeInEditMode, property = _a.property;
var Bezier = /** @class */ (function (_super) {
    __extends(Bezier, _super);
    function Bezier() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.p1Tracker = null;
        _this.p2Tracker = null;
        _this.random = false;
        _this.debug = false;
        _this.p1 = null;
        _this.c1 = null;
        _this.c2 = null;
        _this.p2 = null;
        _this.g = null;
        return _this;
    }
    Bezier.prototype.onLoad = function () {
        this.g = this.getComponent(cc.Graphics);
        this.p1 = this.node.getChildByName('p1');
        this.c1 = this.node.getChildByName('c1');
        this.c2 = this.node.getChildByName('c2');
        this.p2 = this.node.getChildByName('p2');
        if (!CC_EDITOR) {
            this.p1.active = false;
            this.c1.active = false;
            this.c2.active = false;
            this.p2.active = false;
        }
    };
    Bezier.prototype.startMove = function (node, time, callback, obsv) {
        if (callback === void 0) { callback = null; }
        if (obsv === void 0) { obsv = null; }
        if (!node)
            return;
        var points = this.getBezierPoints(node);
        node.setPosition(points[0]);
        cc.tween(node)
            .bezierTo(time, points[1], points[2], points[3])
            .call(function () {
            if (callback)
                callback.call(obsv, node);
        })
            .start();
    };
    Bezier.prototype.getBezierPoints = function (node) {
        var p1 = this.convertToNodeSpace(node, this.p1);
        var c1 = this.convertToNodeSpace(node, this.c1);
        var c2 = this.convertToNodeSpace(node, this.c2);
        var p2 = this.convertToNodeSpace(node, this.p2);
        if (this.random) {
            var mc1 = this.calcMirrorD(p1, p2, c1);
            c1 = this.getRandomP(c1, mc1);
            var mc2 = this.calcMirrorD(p1, p2, c2);
            c2 = this.getRandomP(c2, mc2);
        }
        return [cc.v2(p1.x, p1.y), cc.v2(c1.x, c1.y), cc.v2(c2.x, c2.y), cc.v2(p2.x, p2.y)];
    };
    Bezier.prototype.updateTracker = function () {
        if (this.p1Tracker) {
            var nodePos = this.convertToNodeSpace(this.p1, this.p1Tracker);
            this.p1.setPosition(nodePos);
        }
        if (this.p2Tracker) {
            var nodePos = this.convertToNodeSpace(this.p2, this.p2Tracker);
            this.p2.setPosition(nodePos);
        }
    };
    Bezier.prototype.update = function () {
        if (CC_EDITOR) {
            // 编辑器下
            this.updateTracker();
            this.draw();
        }
        else {
            // 运行环境
            if (this.debug) {
                this.draw();
            }
        }
    };
    Bezier.prototype.draw = function () {
        if (!this.debug && !CC_EDITOR)
            return;
        if (!this.p1 || !this.c1 || !this.c2 || !this.p2) {
            this.g.clear();
            return;
        }
        var p1 = this.p1.position;
        var c1 = this.c1.position;
        var c2 = this.c2.position;
        var p2 = this.p2.position;
        this.g.clear();
        this.g.moveTo(p1.x, p1.y);
        this.g.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, p2.x, p2.y);
        this.g.stroke();
    };
    /**
     * 计算p2在p1坐标系中的坐标
     */
    Bezier.prototype.convertToNodeSpace = function (p1, p2) {
        return p1.parent.convertToNodeSpaceAR(p2.parent.convertToWorldSpaceAR(p2.position));
    };
    /**
     * 已知AB构成一个向量，求C在向量AB上的镜像点D
     */
    Bezier.prototype.calcMirrorD = function (A, B, C) {
        var AB = B.sub(A);
        var AC = C.sub(A);
        var NAB = AB.normalize();
        var NAC = AC.normalize();
        var cT = NAB.dot(NAC);
        var tyLen = AC.len() * cT;
        var AE = AB.normalize().mul(tyLen);
        var E = A.add(AE);
        var CE = E.sub(C);
        var CE2 = CE.mul(2);
        var D = C.add(CE2);
        return D;
    };
    /**
     * 从AB两个点构成的一条线段中，随机获取一个点
     */
    Bezier.prototype.getRandomP = function (A, B) {
        var AB = B.sub(A);
        var RAC = AB.mul(Math.random());
        return A.add(RAC);
    };
    __decorate([
        property({ type: cc.Node, tooltip: '起始点追踪器' })
    ], Bezier.prototype, "p1Tracker", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: '终止点追踪器' })
    ], Bezier.prototype, "p2Tracker", void 0);
    __decorate([
        property({ tooltip: '是否随机' })
    ], Bezier.prototype, "random", void 0);
    __decorate([
        property({ tooltip: '运行时显示Bezier曲线' })
    ], Bezier.prototype, "debug", void 0);
    Bezier = __decorate([
        ccclass,
        executeInEditMode
    ], Bezier);
    return Bezier;
}(cc.Component));
exports.default = Bezier;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXGJhc2VcXEJlemllci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXlDLEVBQUUsQ0FBQyxVQUFVLEVBQXJELE9BQU8sYUFBQSxFQUFFLGlCQUFpQix1QkFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUk3RDtJQUFvQywwQkFBWTtJQUFoRDtRQUFBLHFFQXVJQztRQXJJRyxlQUFTLEdBQVksSUFBSSxDQUFDO1FBRzFCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFHMUIsWUFBTSxHQUFHLEtBQUssQ0FBQztRQUdmLFdBQUssR0FBRyxLQUFLLENBQUM7UUFFZCxRQUFFLEdBQVksSUFBSSxDQUFDO1FBQ25CLFFBQUUsR0FBWSxJQUFJLENBQUM7UUFDbkIsUUFBRSxHQUFZLElBQUksQ0FBQztRQUNuQixRQUFFLEdBQVksSUFBSSxDQUFDO1FBRW5CLE9BQUMsR0FBZ0IsSUFBSSxDQUFDOztJQXFIMUIsQ0FBQztJQW5IYSx1QkFBTSxHQUFoQjtRQUNJLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDeEMsSUFBSSxDQUFDLEVBQUUsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUN6QyxJQUFJLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ3pDLElBQUksQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDekMsSUFBSSxDQUFDLEVBQUUsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUN6QyxJQUFJLENBQUMsU0FBUyxFQUFFO1lBQ1osSUFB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TUFBTSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHtjY2NsYXNzLCBleGVjdXRlSW5FZGl0TW9kZSwgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBleGVjdXRlSW5FZGl0TW9kZVxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQmV6aWVyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCB0b29sdGlwOiAn6LW35aeL54K56L+96Liq5ZmoJyB9KVxuICAgIHAxVHJhY2tlcjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCB0b29sdGlwOiAn57uI5q2i54K56L+96Liq5ZmoJyB9KVxuICAgIHAyVHJhY2tlcjogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0b29sdGlwOiAn5piv5ZCm6ZqP5py6JyB9KVxuICAgIHJhbmRvbSA9IGZhbHNlO1xuXG4gICAgQHByb3BlcnR5KHsgdG9vbHRpcDogJ+i/kOihjOaXtuaYvuekukJlemllcuabsue6vycgfSlcbiAgICBkZWJ1ZyA9IGZhbHNlO1xuXG4gICAgcDE6IGNjLk5vZGUgPSBudWxsO1xuICAgIGMxOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBjMjogY2MuTm9kZSA9IG51bGw7XG4gICAgcDI6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgZzogY2MuR3JhcGhpY3MgPSBudWxsO1xuICAgIFxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuZyA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLkdyYXBoaWNzKTtcbiAgICAgICAgdGhpcy5wMSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZSgncDEnKTtcbiAgICAgICAgdGhpcy5jMSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZSgnYzEnKTtcbiAgICAgICAgdGhpcy5jMiA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZSgnYzInKTtcbiAgICAgICAgdGhpcy5wMiA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZSgncDInKTsgICAgICAgIFxuICAgICAgICBpZiAoIUNDX0VESVRPUikge1xuICAgICAgICAgICAgdGhpcy5wMS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuYzEuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLmMyLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5wMi5hY3RpdmUgPSBmYWxzZTsgICAgICAgICAgICBcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHN0YXJ0TW92ZShub2RlOiBjYy5Ob2RlLCB0aW1lOiBudW1iZXIsIGNhbGxiYWNrOiBGdW5jdGlvbiA9IG51bGwsIG9ic3Y6IGFueSA9IG51bGwpIHtcbiAgICAgICAgaWYgKCFub2RlKSByZXR1cm47ICAgICAgICBcbiAgICAgICAgbGV0IHBvaW50cyA9IHRoaXMuZ2V0QmV6aWVyUG9pbnRzKG5vZGUpO1xuICAgICAgICBub2RlLnNldFBvc2l0aW9uKHBvaW50c1swXSk7XG4gICAgICAgIGNjLnR3ZWVuKG5vZGUpXG4gICAgICAgICAgICAuYmV6aWVyVG8odGltZSwgcG9pbnRzWzFdLCBwb2ludHNbMl0sIHBvaW50c1szXSlcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIFxuICAgICAgICAgICAgICAgICAgICBjYWxsYmFjay5jYWxsKG9ic3YsIG5vZGUpO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIGdldEJlemllclBvaW50cyhub2RlOiBjYy5Ob2RlKSB7XG4gICAgICAgIGxldCBwMSA9IHRoaXMuY29udmVydFRvTm9kZVNwYWNlKG5vZGUsIHRoaXMucDEpO1xuICAgICAgICBsZXQgYzEgPSB0aGlzLmNvbnZlcnRUb05vZGVTcGFjZShub2RlLCB0aGlzLmMxKTtcbiAgICAgICAgbGV0IGMyID0gdGhpcy5jb252ZXJ0VG9Ob2RlU3BhY2Uobm9kZSwgdGhpcy5jMik7XG4gICAgICAgIGxldCBwMiA9IHRoaXMuY29udmVydFRvTm9kZVNwYWNlKG5vZGUsIHRoaXMucDIpO1xuICAgICAgICBpZiAodGhpcy5yYW5kb20pIHtcbiAgICAgICAgICAgIGxldCBtYzEgPSB0aGlzLmNhbGNNaXJyb3JEKHAxLCBwMiwgYzEpO1xuICAgICAgICAgICAgYzEgPSB0aGlzLmdldFJhbmRvbVAoYzEsIG1jMSk7XG4gICAgICAgICAgICBsZXQgbWMyID0gdGhpcy5jYWxjTWlycm9yRChwMSwgcDIsIGMyKTtcbiAgICAgICAgICAgIGMyID0gdGhpcy5nZXRSYW5kb21QKGMyLCBtYzIpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBbY2MudjIocDEueCwgcDEueSksIGNjLnYyKGMxLngsIGMxLnkpLCBjYy52MihjMi54LCBjMi55KSwgY2MudjIocDIueCwgcDIueSldO1xuICAgIH1cblxuICAgIHVwZGF0ZVRyYWNrZXIoKSB7XG4gICAgICAgIGlmICh0aGlzLnAxVHJhY2tlcikgeyAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgbGV0IG5vZGVQb3MgPSB0aGlzLmNvbnZlcnRUb05vZGVTcGFjZSh0aGlzLnAxLCB0aGlzLnAxVHJhY2tlcik7XG4gICAgICAgICAgICB0aGlzLnAxLnNldFBvc2l0aW9uKG5vZGVQb3MpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnAyVHJhY2tlcikgeyAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgbGV0IG5vZGVQb3MgPSB0aGlzLmNvbnZlcnRUb05vZGVTcGFjZSh0aGlzLnAyLCB0aGlzLnAyVHJhY2tlcik7XG4gICAgICAgICAgICB0aGlzLnAyLnNldFBvc2l0aW9uKG5vZGVQb3MpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgdXBkYXRlKCkge1xuICAgICAgICBpZiAoQ0NfRURJVE9SKSB7XG4gICAgICAgICAgICAvLyDnvJbovpHlmajkuItcbiAgICAgICAgICAgIHRoaXMudXBkYXRlVHJhY2tlcigpO1xuICAgICAgICAgICAgdGhpcy5kcmF3KCk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAvLyDov5DooYznjq/looNcbiAgICAgICAgICAgIGlmICh0aGlzLmRlYnVnKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kcmF3KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGRyYXcoKSB7XG4gICAgICAgIGlmICghdGhpcy5kZWJ1ZyAmJiAhQ0NfRURJVE9SKSByZXR1cm47ICAgICAgXG4gICAgICAgIGlmICghdGhpcy5wMSB8fCAhdGhpcy5jMSB8fCAhdGhpcy5jMiB8fCAhdGhpcy5wMikge1xuICAgICAgICAgICAgdGhpcy5nLmNsZWFyKCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHAxID0gdGhpcy5wMS5wb3NpdGlvbjsgICAgICAgICAgICAgXG4gICAgICAgIGxldCBjMSA9IHRoaXMuYzEucG9zaXRpb247XG4gICAgICAgIGxldCBjMiA9IHRoaXMuYzIucG9zaXRpb247XG4gICAgICAgIGxldCBwMiA9IHRoaXMucDIucG9zaXRpb247XG4gICAgICAgIHRoaXMuZy5jbGVhcigpO1xuICAgICAgICB0aGlzLmcubW92ZVRvKHAxLngsIHAxLnkpO1xuICAgICAgICB0aGlzLmcuYmV6aWVyQ3VydmVUbyhjMS54LCBjMS55LCBjMi54LCBjMi55LCBwMi54LCBwMi55KTtcbiAgICAgICAgdGhpcy5nLnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiuoeeul3Ay5ZyocDHlnZDmoIfns7vkuK3nmoTlnZDmoIcgICAgIFxuICAgICAqL1xuICAgIHByaXZhdGUgY29udmVydFRvTm9kZVNwYWNlKHAxOiBjYy5Ob2RlLCBwMjogY2MuTm9kZSk6IGNjLlZlYzMge1xuICAgICAgICByZXR1cm4gcDEucGFyZW50LmNvbnZlcnRUb05vZGVTcGFjZUFSKHAyLnBhcmVudC5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIocDIucG9zaXRpb24pKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDlt7Lnn6VBQuaehOaIkOS4gOS4quWQkemHj++8jOaxgkPlnKjlkJHph49BQuS4iueahOmVnOWDj+eCuURcbiAgICAgKi9cbiAgICBwcml2YXRlIGNhbGNNaXJyb3JEKEE6IGNjLlZlYzMsIEI6IGNjLlZlYzMsIEM6IGNjLlZlYzMpOiBjYy5WZWMzIHtcbiAgICAgICAgbGV0IEFCID0gQi5zdWIoQSk7XG4gICAgICAgIGxldCBBQyA9IEMuc3ViKEEpO1xuICAgICAgICBsZXQgTkFCID0gQUIubm9ybWFsaXplKCk7XG4gICAgICAgIGxldCBOQUMgPSBBQy5ub3JtYWxpemUoKTtcbiAgICAgICAgbGV0IGNUID0gTkFCLmRvdChOQUMpOyAgICAgICBcbiAgICAgICAgbGV0IHR5TGVuID0gQUMubGVuKCkgKiBjVDtcbiAgICAgICAgbGV0IEFFID0gQUIubm9ybWFsaXplKCkubXVsKHR5TGVuKTsgICAgICAgIFxuICAgICAgICBsZXQgRSA9IEEuYWRkKEFFKTsgICAgICAgIFxuICAgICAgICBsZXQgQ0UgPSBFLnN1YihDKTsgICAgICAgIFxuICAgICAgICBsZXQgQ0UyID0gQ0UubXVsKDIpOyAgICAgICAgXG4gICAgICAgIGxldCBEID0gQy5hZGQoQ0UyKTsgICAgICAgIFxuICAgICAgICByZXR1cm4gRDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDku45BQuS4pOS4queCueaehOaIkOeahOS4gOadoee6v+auteS4re+8jOmaj+acuuiOt+WPluS4gOS4queCuVxuICAgICAqL1xuICAgIHByaXZhdGUgZ2V0UmFuZG9tUChBOiBjYy5WZWMzLCBCOiBjYy5WZWMzKTogY2MuVmVjMyB7XG4gICAgICAgIGxldCBBQiA9IEIuc3ViKEEpO1xuICAgICAgICBsZXQgUkFDID0gQUIubXVsKE1hdGgucmFuZG9tKCkpO1xuICAgICAgICByZXR1cm4gQS5hZGQoUkFDKTtcbiAgICB9XG59XG4iXX0=