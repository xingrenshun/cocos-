
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/DragBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'daaf9JP2ipLF6+MfHR8pVGV', 'DragBase');
// scripts/Game/Base/DragBase.ts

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
var data_control_1 = require("../../engines/libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var DragBase = /** @class */ (function (_super) {
    __extends(DragBase, _super);
    function DragBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.checkTime = 1;
        _this.origin = null;
        _this.nodePos = null;
        _this.oldPos = null;
        _this.newPos = null;
        _this.limit = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
        _this.ctrlNode = null;
        _this.canMove = true;
        return _this;
    }
    Object.defineProperty(DragBase.prototype, "Limit", {
        get: function () {
            return this.limit;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DragBase.prototype, "NodePos", {
        set: function (value) {
            this.nodePos.x = value.x;
            this.nodePos.y = value.y;
            //console.log("变换了位置");
        },
        enumerable: false,
        configurable: true
    });
    DragBase.prototype.CanMove = function (value) {
        this.canMove = value;
    };
    DragBase.prototype.start = function () {
        var _this = this;
        if (null == this.ctrlNode) {
            this.ctrlNode = this.node;
        }
        if (this.ctrlNode) {
            this.scheduleOnce(this.SetPos);
        }
        this.scheduleOnce(function () {
            var offset = data_control_1.default.GetWorldPos(_this.ctrlNode.parent);
            //console.log("偏移:",offset.x,offset.y);
            _this.limit.maxX = (cc.winSize.width * 0.5 / _this.ctrlNode.parent.scaleX) - offset.x;
            _this.limit.minX = (-cc.winSize.width * 0.5 / _this.ctrlNode.parent.scaleX) - offset.x;
            _this.limit.maxY = (cc.winSize.height * 0.5 / _this.ctrlNode.parent.scaleY) - offset.y;
            _this.limit.minY = (-cc.winSize.height * 0.5 / _this.ctrlNode.parent.scaleY) - offset.y;
        }, .1);
        if (this.ctrlNode) {
            this.RegistEvent();
        }
    };
    DragBase.prototype.SetPos = function () {
        this.origin = this.ctrlNode.getPosition();
        this.nodePos = this.ctrlNode.getPosition();
    };
    DragBase.prototype.RegistEvent = function () {
        this.ctrlNode.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.ctrlNode.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.ctrlNode.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.ctrlNode.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    };
    DragBase.prototype.onDestroy = function () {
        // this.ctrlNode.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        // this.ctrlNode.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        // this.ctrlNode.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        // this.ctrlNode.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    };
    DragBase.prototype.onTouchStart = function () {
        //     cc.tween(this.charSprite).stop();
        //     cc.tween(this.charSprite).to(.1,{scale:1},{easing:'quadIn'}).start();
        //     this.targetFlag = true;
        //     this.inBroad = true;
        //     this.node.width = this.charSprite.width;
        //     this.node.height = this.charSprite.height;
    };
    //触摸移动；
    DragBase.prototype.onTouchMove = function (event) {
        // console.log("????");
        if (!this.canMove) {
            return;
        }
        var self = this;
        var touches = event.getTouches();
        //触摸刚开始的位置
        this.oldPos = self.ctrlNode.parent.convertToNodeSpaceAR(touches[0].getStartLocation());
        //触摸时不断变更的位置
        this.newPos = self.ctrlNode.parent.convertToNodeSpaceAR(touches[0].getLocation());
        var subPos = this.oldPos.sub(this.newPos);
        self.ctrlNode.x = self.nodePos.x - subPos.x;
        self.ctrlNode.y = self.nodePos.y - subPos.y;
        // 控制节点移不出屏幕; 
        var nPos = self.ctrlNode.getPosition(); //节点实时坐标；
        if (nPos.x < this.limit.minX) {
            nPos.x = this.limit.minX;
        }
        ;
        if (nPos.x > this.limit.maxX) {
            nPos.x = this.limit.maxX;
        }
        ;
        if (nPos.y < this.limit.minY) {
            nPos.y = this.limit.minY;
        }
        ;
        if (nPos.y > this.limit.maxY) {
            nPos.y = this.limit.maxY;
        }
        ;
        self.ctrlNode.setPosition(nPos);
    };
    DragBase.prototype.onTouchEnd = function (e) {
        if (!this.canMove) {
            return;
        }
        // this.ctrlNode.setPosition(this.origin);
        this.ctrlNode.getPosition(this.nodePos); //获取触摸结束之后的node坐标；
    };
    DragBase = __decorate([
        ccclass,
        menu('工具组件/可拖动物')
    ], DragBase);
    return DragBase;
}(cc.Component));
exports.default = DragBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcRHJhZ0Jhc2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsZ0VBQTJEO0FBRXJELElBQUEsS0FBK0MsRUFBRSxDQUFDLFVBQVUsRUFBM0QsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFBLEVBQUUsSUFBSSxVQUFBLEVBQUcsZ0JBQWdCLHNCQUFpQixDQUFDO0FBSW5FO0lBQXNDLDRCQUFZO0lBQWxEO1FBQUEscUVBOEdDO1FBN0dhLGVBQVMsR0FBVSxDQUFDLENBQUM7UUFFckIsWUFBTSxHQUFhLElBQUksQ0FBQztRQUN4QixhQUFPLEdBQWEsSUFBSSxDQUFDO1FBQ3pCLFlBQU0sR0FBVyxJQUFJLENBQUM7UUFDdEIsWUFBTSxHQUFXLElBQUksQ0FBQztRQUN0QixXQUFLLEdBQWMsRUFBQyxJQUFJLEVBQUMsQ0FBQyxFQUFDLElBQUksRUFBQyxDQUFDLEVBQUMsSUFBSSxFQUFDLENBQUMsRUFBQyxJQUFJLEVBQUMsQ0FBQyxFQUFDLENBQUM7UUFJakQsY0FBUSxHQUFXLElBQUksQ0FBQztRQVF4QixhQUFPLEdBQWEsSUFBSSxDQUFDOztJQTJGdkMsQ0FBQztJQXRHRyxzQkFBVywyQkFBSzthQUFoQjtZQUNJLE9BQU8sSUFBSSxDQUFDLEtBQUssQ0FBQztRQUN0QixDQUFDOzs7T0FBQTtJQUdELHNCQUFXLDZCQUFPO2FBQWxCLFVBQW1CLEtBQWE7WUFDNUIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLEdBQUcsS0FBSyxDQUFDLENBQUMsQ0FBQztZQUN6QixJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDO1lBQ3pCLHVCQUF1QjtRQUMzQixDQUFDOzs7T0FBQTtJQUdNLDBCQUFPLEdBQWQsVUFBZSxLQUFlO1FBQzFCLElBQUksQ0FBQyxPQUFPLEdBQUcsS0FBSyxDQUFDO0lBQ3pCLENBQUM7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QUM7UUFDRixJQUFJLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUU7WUFDMUIsSUFBSSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQztTQUM1QjtRQUFBLENBQUM7UUFDRixJQUFJLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUU7WUFDMUIsSUFBSSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQztTQUM1QjtRQUFBLENBQUM7UUFDRixJQUFJLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUU7WUFDMUIsSUFBSSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQztTQUM1QjtRQUFBLENBQUM7UUFDRixJQUFJLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUNwQyxDQUFDO0lBQ0QsNkJBQVUsR0FBVixVQUFZLENBQXFCO1FBQzdCLElBQUcsQ0FBQyxJQUFJLENBQUMsT0FBTyxFQUFDO1lBQUMsT0FBTztTQUFDO1FBQzFCLDBDQUEwQztRQUMxQyxJQUFJLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxrQkFBa0I7SUFDL0QsQ0FBQztJQTdHZ0IsUUFBUTtRQUY1QixPQUFPO1FBQ1AsSUFBSSxDQUFDLFdBQVcsQ0FBQztPQUNHLFFBQVEsQ0E4RzVCO0lBQUQsZUFBQztDQTlHRCxBQThHQyxDQTlHcUMsRUFBRSxDQUFDLFNBQVMsR0E4R2pEO2tCQTlHb0IsUUFBUSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uLy4uL2VuZ2luZXMvbGlicy9kYXRhX2NvbnRyb2xcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5LCBtZW51ICwgZGlzYWxsb3dNdWx0aXBsZX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuQG1lbnUoJ+W3peWFt+e7hOS7ti/lj6/mi5bliqjniaknKVxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRHJhZ0Jhc2UgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIHByb3RlY3RlZCBjaGVja1RpbWU6bnVtYmVyID0gMTtcblxuICAgIHByb3RlY3RlZCBvcmlnaW4gOiBjYy5WZWMyID0gbnVsbDtcbiAgICBwcm90ZWN0ZWQgbm9kZVBvcyA6IGNjLlZlYzIgPSBudWxsO1xuICAgIHByb3RlY3RlZCBvbGRQb3M6Y2MuVmVjMiA9IG51bGw7XG4gICAgcHJvdGVjdGVkIG5ld1BvczpjYy5WZWMyID0gbnVsbDtcbiAgICBwcm90ZWN0ZWQgbGltaXQ6QnJvYWRMaW1pdCA9IHttaW5YOjAsbWF4WDowLG1pblk6MCxtYXhZOjB9O1xuICAgIHB1YmxpYyBnZXQgTGltaXQoKXtcbiAgICAgICAgcmV0dXJuIHRoaXMubGltaXQ7XG4gICAgfVxuICAgIHByb3RlY3RlZCBjdHJsTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIHB1YmxpYyBzZXQgTm9kZVBvcyh2YWx1ZTpjYy5WZWMyKXtcbiAgICAgICAgdGhpcy5ub2RlUG9zLnggPSB2YWx1ZS54O1xuICAgICAgICB0aGlzLm5vZGVQb3MueSA9IHZhbHVlLnk7XG4gICAgICAgIC8vY29uc29sZS5sb2coXCLlj5jmjaLkuobkvY3nva5cIik7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGNhbk1vdmUgOiBib29sZWFuID0gdHJ1ZTtcbiAgICBwdWJsaWMgQ2FuTW92ZSh2YWx1ZSA6IGJvb2xlYW4pe1xuICAgICAgICB0aGlzLmNhbk1vdmUgPSB2YWx1ZTtcbiAgICB9XG4gICAgc3RhcnQoKXtcbiAgICAgICAgaWYobnVsbCA9PSB0aGlzLmN0cmxOb2RlKXtcbiAgICAgICAgICAgIHRoaXMuY3RybE5vZGUgPSB0aGlzLm5vZGU7XG4gICAgICAgIH1cbiAgICAgICAgaWYodGhpcy5jdHJsTm9kZSl7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSh0aGlzLlNldFBvcyk7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpPT57XG4gICAgICAgICAgICBsZXQgb2Zmc2V0IDogY2MuVmVjMiA9IGRhdGFfY29udHJvbC5HZXRXb3JsZFBvcyh0aGlzLmN0cmxOb2RlLnBhcmVudCk7XG4gICAgICAgICAgICAvL2NvbnNvbGUubG9nKFwi5YGP56e7OlwiLG9mZnNldC54LG9mZnNldC55KTtcbiAgICBcbiAgICAgICAgICAgIHRoaXMubGltaXQubWF4WCA9IChjYy53aW5TaXplLndpZHRoKjAuNS90aGlzLmN0cmxOb2RlLnBhcmVudC5zY2FsZVgpLW9mZnNldC54O1xuICAgICAgICAgICAgdGhpcy5saW1pdC5taW5YID0gKC1jYy53aW5TaXplLndpZHRoKjAuNS90aGlzLmN0cmxOb2RlLnBhcmVudC5zY2FsZVgpLW9mZnNldC54O1xuICAgICAgICAgICAgdGhpcy5saW1pdC5tYXhZID0gKGNjLndpblNpemUuaGVpZ2h0KjAuNS90aGlzLmN0cmxOb2RlLnBhcmVudC5zY2FsZVkpLW9mZnNldC55O1xuICAgICAgICAgICAgdGhpcy5saW1pdC5taW5ZID0gKC1jYy53aW5TaXplLmhlaWdodCowLjUvdGhpcy5jdHJsTm9kZS5wYXJlbnQuc2NhbGVZKS1vZmZzZXQueTtcbiAgICAgICAgfSwuMSk7XG4gICAgICAgIGlmKHRoaXMuY3RybE5vZGUpe1xuICAgICAgICAgICAgdGhpcy5SZWdpc3RFdmVudCgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgU2V0UG9zKCl7XG4gICAgICAgIHRoaXMub3JpZ2luID0gdGhpcy5jdHJsTm9kZS5nZXRQb3NpdGlvbigpO1xuICAgICAgICB0aGlzLm5vZGVQb3MgPSB0aGlzLmN0cmxOb2RlLmdldFBvc2l0aW9uKCk7XG4gICAgfVxuXG4gICAgUmVnaXN0RXZlbnQoKXtcbiAgICAgICAgdGhpcy5jdHJsTm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9TVEFSVCwgdGhpcy5vblRvdWNoU3RhcnQsIHRoaXMpO1xuICAgICAgICB0aGlzLmN0cmxOb2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUsIHRoaXMub25Ub3VjaE1vdmUsIHRoaXMpO1xuICAgICAgICB0aGlzLmN0cmxOb2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5vblRvdWNoRW5kLCB0aGlzKTtcbiAgICAgICAgdGhpcy5jdHJsTm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9DQU5DRUwsIHRoaXMub25Ub3VjaEVuZCwgdGhpcyk7XG4gICAgfVxuXG4gICAgb25EZXN0cm95KCl7XG4gICAgICAgIC8vIHRoaXMuY3RybE5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULCB0aGlzLm9uVG91Y2hTdGFydCwgdGhpcyk7XG4gICAgICAgIC8vIHRoaXMuY3RybE5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUsIHRoaXMub25Ub3VjaE1vdmUsIHRoaXMpO1xuICAgICAgICAvLyB0aGlzLmN0cmxOb2RlLm9mZihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHRoaXMub25Ub3VjaEVuZCwgdGhpcyk7XG4gICAgICAgIC8vIHRoaXMuY3RybE5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgdGhpcy5vblRvdWNoRW5kLCB0aGlzKTtcbiAgICB9XG5cbiAgICBvblRvdWNoU3RhcnQoKXtcbiAgICAvLyAgICAgY2MudHdlZW4odGhpcy5jaGFyU3ByaXRlKS5zdG9wKCk7XG4gICAgLy8gICAgIGNjLnR3ZWVuKHRoaXMuY2hhclNwcml0ZSkudG8oLjEse3NjYWxlOjF9LHtlYXNpbmc6J3F1YWRJbid9KS5zdGFydCgpO1xuICAgIC8vICAgICB0aGlzLnRhcmdldEZsYWcgPSB0cnVlO1xuICAgIC8vICAgICB0aGlzLmluQnJvYWQgPSB0cnVlO1xuICAgIC8vICAgICB0aGlzLm5vZGUud2lkdGggPSB0aGlzLmNoYXJTcHJpdGUud2lkdGg7XG4gICAgLy8gICAgIHRoaXMubm9kZS5oZWlnaHQgPSB0aGlzLmNoYXJTcHJpdGUuaGVpZ2h0O1xuICAgIH1cbiAgICAvL+inpuaRuOenu+WKqO+8m1xuICAgIG9uVG91Y2hNb3ZlIChldmVudCkge1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIj8/Pz9cIik7XG4gICAgICAgIGlmKCF0aGlzLmNhbk1vdmUpe3JldHVybjt9XG4gICAgICAgIGxldCBzZWxmID0gdGhpcztcbiAgICAgICAgbGV0IHRvdWNoZXMgPSBldmVudC5nZXRUb3VjaGVzKCk7XG4gICAgICAgIC8v6Kem5pG45Yia5byA5aeL55qE5L2N572uXG4gICAgICAgIHRoaXMub2xkUG9zID0gc2VsZi5jdHJsTm9kZS5wYXJlbnQuY29udmVydFRvTm9kZVNwYWNlQVIodG91Y2hlc1swXS5nZXRTdGFydExvY2F0aW9uKCkpO1xuICAgICAgICAvL+inpuaRuOaXtuS4jeaWreWPmOabtOeahOS9jee9rlxuICAgICAgICB0aGlzLm5ld1BvcyA9IHNlbGYuY3RybE5vZGUucGFyZW50LmNvbnZlcnRUb05vZGVTcGFjZUFSKHRvdWNoZXNbMF0uZ2V0TG9jYXRpb24oKSk7XG4gXG4gICAgICAgIGxldCBzdWJQb3MgPSB0aGlzLm9sZFBvcy5zdWIodGhpcy5uZXdQb3MpO1xuIFxuICAgICAgICBzZWxmLmN0cmxOb2RlLnggPSBzZWxmLm5vZGVQb3MueCAtIHN1YlBvcy54O1xuICAgICAgICBzZWxmLmN0cmxOb2RlLnkgPSBzZWxmLm5vZGVQb3MueSAtIHN1YlBvcy55O1xuICAgICAgICBcbiAgICAgICAgLy8g5o6n5Yi26IqC54K556e75LiN5Ye65bGP5bmVOyBcbiAgICAgICAgbGV0IG5Qb3MgPSBzZWxmLmN0cmxOb2RlLmdldFBvc2l0aW9uKCk7IC8v6IqC54K55a6e5pe25Z2Q5qCH77ybXG4gXG4gICAgICAgIGlmIChuUG9zLnggPCB0aGlzLmxpbWl0Lm1pblgpIHtcbiAgICAgICAgICAgIG5Qb3MueCA9IHRoaXMubGltaXQubWluWDtcbiAgICAgICAgfTtcbiAgICAgICAgaWYgKG5Qb3MueCA+IHRoaXMubGltaXQubWF4WCkge1xuICAgICAgICAgICAgblBvcy54ID0gdGhpcy5saW1pdC5tYXhYO1xuICAgICAgICB9O1xuICAgICAgICBpZiAoblBvcy55IDwgdGhpcy5saW1pdC5taW5ZKSB7XG4gICAgICAgICAgICBuUG9zLnkgPSB0aGlzLmxpbWl0Lm1pblk7XG4gICAgICAgIH07XG4gICAgICAgIGlmIChuUG9zLnkgPiB0aGlzLmxpbWl0Lm1heFkpIHtcbiAgICAgICAgICAgIG5Qb3MueSA9IHRoaXMubGltaXQubWF4WTtcbiAgICAgICAgfTtcbiAgICAgICAgc2VsZi5jdHJsTm9kZS5zZXRQb3NpdGlvbihuUG9zKTtcbiAgICB9XG4gICAgb25Ub3VjaEVuZCAoZTpjYy5FdmVudC5FdmVudFRvdWNoKSB7XG4gICAgICAgIGlmKCF0aGlzLmNhbk1vdmUpe3JldHVybjt9XG4gICAgICAgIC8vIHRoaXMuY3RybE5vZGUuc2V0UG9zaXRpb24odGhpcy5vcmlnaW4pO1xuICAgICAgICB0aGlzLmN0cmxOb2RlLmdldFBvc2l0aW9uKHRoaXMubm9kZVBvcyk7IC8v6I635Y+W6Kem5pG457uT5p2f5LmL5ZCO55qEbm9kZeWdkOagh++8m1xuICAgIH1cbn1cblxuZXhwb3J0IGludGVyZmFjZSBCcm9hZExpbWl0e1xuICAgIG1pblg6bnVtYmVyLFxuICAgIG1heFg6bnVtYmVyLFxuICAgIG1pblk6bnVtYmVyLFxuICAgIG1heFk6bnVtYmVyXG59Il19