
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/uiModule/o1MessageBox.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8bfc2eplPxAMrkDAj/dZbA1', 'o1MessageBox');
// scripts/engines/modules/uiModule/o1MessageBox.ts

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
var o1MessageBox = /** @class */ (function (_super) {
    __extends(o1MessageBox, _super);
    function o1MessageBox() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbMessage = null;
        _this.activeNode = null;
        return _this;
    }
    o1MessageBox.prototype.onLoad = function () {
    };
    o1MessageBox.prototype.start = function () {
    };
    //显示消息
    o1MessageBox.prototype.showMessageBox = function (message, showTime) {
        var _this = this;
        var height = 75;
        //
        this.lbMessage.string = message;
        //动画
        this.activeNode.y -= height;
        this.activeNode.scale = 0;
        cc.tween(this.activeNode)
            .parallel(cc.tween().by(0.2, { y: height }), cc.tween().to(0.2, { scale: 1 }))
            .delay(showTime)
            .to(0.2, { scale: 0.1 })
            .call(function () {
            _this.node.destroy();
        })
            .start();
    };
    o1MessageBox.prototype.update = function (dt) {
    };
    __decorate([
        property(cc.Label)
    ], o1MessageBox.prototype, "lbMessage", void 0);
    __decorate([
        property(cc.Node)
    ], o1MessageBox.prototype, "activeNode", void 0);
    o1MessageBox = __decorate([
        ccclass
    ], o1MessageBox);
    return o1MessageBox;
}(cc.Component));
exports.default = o1MessageBox;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcdWlNb2R1bGVcXG8xTWVzc2FnZUJveC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUEwQyxnQ0FBWTtJQUF0RDtRQUFBLHFFQXNDQztRQXBDRyxlQUFTLEdBQWEsSUFBSSxDQUFDO1FBRTNCLGdCQUFVLEdBQVksSUFBSSxDQUFDOztJQWtDL0IsQ0FBQztJQWhDRyw2QkFBTSxHQUFOO0lBRUEsQ0FBQztJQUVELDRCQUFLLEdBQUw7SUFFQSxDQUFDO0lBRUQsTUFBTTtJQUNOLHFDQUFjLEdBQWQsVUFBZSxPQUFlLEVBQUUsUUFBZ0I7UUFBaEQsaUJBa0JDO1FBakJHLElBQU0sTUFBTSxHQUFHLEVBQUUsQ0FBQztRQUNsQixFQUFFO1FBQ0YsSUFBSSxDQUFDLFNBQVMsQ0FBQyxNQUFNLEdBQUcsT0FBTyxDQUFDO1FBQ2hDLElBQUk7UUFDSixJQUFJLENBQUMsVUFBVSxDQUFDLENBQUMsSUFBSSxNQUFNLENBQUM7UUFDNUIsSUFBSSxDQUFDLFVBQVUsQ0FBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDO1FBQzFCLEVBQUUsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFVBQVUsQ0FBQzthQUNwQixRQUFRLENBQ0wsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBQyxDQUFDLEVBQUUsTUFBTSxFQUFDLENBQUMsRUFDL0IsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBQyxLQUFLLEVBQUUsQ0FBQyxFQUFDLENBQUMsQ0FDakM7YUFDQSxLQUFLLENBQUMsUUFBUSxDQUFDO2FBQ2YsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFDLEtBQUssRUFBRSxHQUFHLEVBQUMsQ0FBQzthQUNyQixJQUFJLENBQUM7WUFDRixLQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ3hCLENBQUMsQ0FBQzthQUNELEtBQUssRUFBRSxDQUFDO0lBQ2pCLENBQUM7SUFFRCw2QkFBTSxHQUFOLFVBQU8sRUFBRTtJQUVULENBQUM7SUFuQ0Q7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzttREFDUTtJQUUzQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDO29EQUNTO0lBSlYsWUFBWTtRQURoQyxPQUFPO09BQ2EsWUFBWSxDQXNDaEM7SUFBRCxtQkFBQztDQXRDRCxBQXNDQyxDQXRDeUMsRUFBRSxDQUFDLFNBQVMsR0FzQ3JEO2tCQXRDb0IsWUFBWSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbzFNZXNzYWdlQm94IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJNZXNzYWdlOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgYWN0aXZlTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBvbkxvYWQoKSB7XG5cbiAgICB9XG5cbiAgICBzdGFydCgpIHtcblxuICAgIH1cblxuICAgIC8v5pi+56S65raI5oGvXG4gICAgc2hvd01lc3NhZ2VCb3gobWVzc2FnZTogc3RyaW5nLCBzaG93VGltZTogbnVtYmVyKSB7XG4gICAgICAgIGNvbnN0IGhlaWdodCA9IDc1O1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLmxiTWVzc2FnZS5zdHJpbmcgPSBtZXNzYWdlO1xuICAgICAgICAvL+WKqOeUu1xuICAgICAgICB0aGlzLmFjdGl2ZU5vZGUueSAtPSBoZWlnaHQ7XG4gICAgICAgIHRoaXMuYWN0aXZlTm9kZS5zY2FsZSA9IDA7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMuYWN0aXZlTm9kZSlcbiAgICAgICAgICAgIC5wYXJhbGxlbChcbiAgICAgICAgICAgICAgICBjYy50d2VlbigpLmJ5KDAuMiwge3k6IGhlaWdodH0pLFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKCkudG8oMC4yLCB7c2NhbGU6IDF9KVxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmRlbGF5KHNob3dUaW1lKVxuICAgICAgICAgICAgLnRvKDAuMiwge3NjYWxlOiAwLjF9KVxuICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLnN0YXJ0KCk7XG4gICAgfVxuXG4gICAgdXBkYXRlKGR0KSB7XG5cbiAgICB9XG59XG4iXX0=