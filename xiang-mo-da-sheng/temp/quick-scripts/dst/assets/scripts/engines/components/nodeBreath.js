
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/nodeBreath.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3a1ecSnQjFMi6xHg3VOtkhi', 'nodeBreath');
// scripts/engines/components/nodeBreath.ts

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
var nodeBreath = /** @class */ (function (_super) {
    __extends(nodeBreath, _super);
    function nodeBreath() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.scaleY = 1.02;
        _this.time = 1;
        _this.startScale = 0;
        _this.endScale = 0;
        return _this;
    }
    nodeBreath.prototype.onLoad = function () {
        this.startScale = this.node.scaleY;
        this.endScale = this.node.scaleY * this.scaleY;
        this.breathAni();
    };
    nodeBreath.prototype.breathAni = function () {
        var onceTime = this.time / 2;
        var tween = cc.tween(this.node).to(onceTime, { scaleY: this.startScale }).to(onceTime, { scaleY: this.endScale });
        cc.tween(this.node).repeatForever(tween).start();
    };
    __decorate([
        property()
    ], nodeBreath.prototype, "scaleY", void 0);
    __decorate([
        property()
    ], nodeBreath.prototype, "time", void 0);
    nodeBreath = __decorate([
        ccclass
    ], nodeBreath);
    return nodeBreath;
}(cc.Component));
exports.default = nodeBreath;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcbm9kZUJyZWF0aC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF3Qyw4QkFBWTtJQUFwRDtRQUFBLHFFQXdCQztRQXJCRyxZQUFNLEdBQVUsSUFBSSxDQUFDO1FBR3JCLFVBQUksR0FBVSxDQUFDLENBQUM7UUFFaEIsZ0JBQVUsR0FBVSxDQUFDLENBQUM7UUFFdEIsY0FBUSxHQUFVLENBQUMsQ0FBQzs7SUFjeEIsQ0FBQztJQVpHLDJCQUFNLEdBQU47UUFDSSxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDO1FBQ25DLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQztRQUMvQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7SUFDckIsQ0FBQztJQUVELDhCQUFTLEdBQVQ7UUFDSSxJQUFJLFFBQVEsR0FBVSxJQUFJLENBQUMsSUFBSSxHQUFHLENBQUMsQ0FBQztRQUNwQyxJQUFJLEtBQUssR0FBRyxFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLENBQUMsUUFBUSxFQUFDLEVBQUMsTUFBTSxFQUFDLElBQUksQ0FBQyxVQUFVLEVBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxRQUFRLEVBQUMsRUFBQyxNQUFNLEVBQUMsSUFBSSxDQUFDLFFBQVEsRUFBQyxDQUFDLENBQUM7UUFDMUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsYUFBYSxDQUFDLEtBQUssQ0FBQyxDQUFDLEtBQUssRUFBRSxDQUFDO0lBQ3JELENBQUM7SUFuQkQ7UUFEQyxRQUFRLEVBQUU7OENBQ1U7SUFHckI7UUFEQyxRQUFRLEVBQUU7NENBQ0s7SUFOQyxVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBd0I5QjtJQUFELGlCQUFDO0NBeEJELEFBd0JDLENBeEJ1QyxFQUFFLENBQUMsU0FBUyxHQXdCbkQ7a0JBeEJvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBub2RlQnJlYXRoIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eSgpXG4gICAgc2NhbGVZOm51bWJlciA9IDEuMDI7XG4gICAgXG4gICAgQHByb3BlcnR5KClcbiAgICB0aW1lOm51bWJlciA9IDE7XG5cbiAgICBzdGFydFNjYWxlOm51bWJlciA9IDA7XG5cbiAgICBlbmRTY2FsZTpudW1iZXIgPSAwO1xuXG4gICAgb25Mb2FkKCl7XG4gICAgICAgIHRoaXMuc3RhcnRTY2FsZSA9IHRoaXMubm9kZS5zY2FsZVk7XG4gICAgICAgIHRoaXMuZW5kU2NhbGUgPSB0aGlzLm5vZGUuc2NhbGVZICogdGhpcy5zY2FsZVk7XG4gICAgICAgIHRoaXMuYnJlYXRoQW5pKCk7XG4gICAgfVxuXG4gICAgYnJlYXRoQW5pKCl7XG4gICAgICAgIGxldCBvbmNlVGltZTpudW1iZXIgPSB0aGlzLnRpbWUgLyAyO1xuICAgICAgICBsZXQgdHdlZW4gPSBjYy50d2Vlbih0aGlzLm5vZGUpLnRvKG9uY2VUaW1lLHtzY2FsZVk6dGhpcy5zdGFydFNjYWxlfSkudG8ob25jZVRpbWUse3NjYWxlWTp0aGlzLmVuZFNjYWxlfSk7XG4gICAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSkucmVwZWF0Rm9yZXZlcih0d2Vlbikuc3RhcnQoKTtcbiAgICB9XG5cbn1cbiJdfQ==