
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/ClickBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '96293gM6rZEcIjGTqSuNop0', 'ClickBase');
// scripts/Game/Base/ClickBase.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var ClickBase = /** @class */ (function (_super) {
    __extends(ClickBase, _super);
    function ClickBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.canClick = true;
        _this.down = false;
        return _this;
    }
    ClickBase.prototype.OnDown = function () {
        this.down = true;
    };
    ClickBase.prototype.OnUp = function () {
        this.down = false;
    };
    ClickBase.prototype.onLoad = function () {
        this.node.on(cc.Node.EventType.TOUCH_START, this.ClickDown, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.ClickUp, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this.ClickUp, this);
        this.node.on(cc.Node.EventType.TOUCH_START, this.OnDown, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.OnUp, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this.OnUp, this);
    };
    ClickBase.prototype.lateUpdate = function (dt) {
        if (!this.down) {
            return;
        }
        this.OnDowning(dt);
    };
    return ClickBase;
}(cc.Component));
exports.default = ClickBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcQ2xpY2tCYXNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0lBQWdELDZCQUFZO0lBQTVEO1FBQUEscUVBNEJDO1FBM0JhLGNBQVEsR0FBYSxJQUFJLENBQUM7UUFDMUIsVUFBSSxHQUFXLEtBQUssQ0FBQzs7SUEwQm5DLENBQUM7SUFwQmEsMEJBQU0sR0FBaEI7UUFDSSxJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQztJQUNyQixDQUFDO0lBQ1Msd0JBQUksR0FBZDtRQUNJLElBQUksQ0FBQyxJQUFJLEdBQUcsS0FBSyxDQUFDO0lBQ3RCLENBQUM7SUFFRCwwQkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsV0FBVyxFQUFDLElBQUksQ0FBQyxTQUFTLEVBQUMsSUFBSSxDQUFDLENBQUM7UUFDaEUsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsWUFBWSxFQUFDLElBQUksQ0FBQyxPQUFPLEVBQUMsSUFBSSxDQUFDLENBQUM7UUFDL0QsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFDLElBQUksQ0FBQyxPQUFPLEVBQUMsSUFBSSxDQUFDLENBQUM7UUFDNUQsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsV0FBVyxFQUFDLElBQUksQ0FBQyxNQUFNLEVBQUMsSUFBSSxDQUFDLENBQUM7UUFDN0QsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsWUFBWSxFQUFDLElBQUksQ0FBQyxJQUFJLEVBQUMsSUFBSSxDQUFDLENBQUM7UUFDNUQsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFDLElBQUksQ0FBQyxJQUFJLEVBQUMsSUFBSSxDQUFDLENBQUM7SUFDN0QsQ0FBQztJQUVELDhCQUFVLEdBQVYsVUFBVyxFQUFTO1FBQ2hCLElBQUcsQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFDO1lBQUMsT0FBTztTQUFDO1FBQ3ZCLElBQUksQ0FBQyxTQUFTLENBQUMsRUFBRSxDQUFDLENBQUM7SUFDdkIsQ0FBQztJQUNMLGdCQUFDO0FBQUQsQ0E1QkEsQUE0QkMsQ0E1QitDLEVBQUUsQ0FBQyxTQUFTLEdBNEIzRCIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBkZWZhdWx0IGFic3RyYWN0IGNsYXNzIENsaWNrQmFzZSBleHRlbmRzIGNjLkNvbXBvbmVudHtcbiAgICBwcm90ZWN0ZWQgY2FuQ2xpY2sgOiBib29sZWFuID0gdHJ1ZTtcbiAgICBwcm90ZWN0ZWQgZG93bjpib29sZWFuID0gZmFsc2U7XG5cbiAgICBhYnN0cmFjdCBDbGlja0Rvd24oKTtcbiAgICBhYnN0cmFjdCBDbGlja1VwKCk7XG4gICAgYWJzdHJhY3QgT25Eb3duaW5nKGR0Om51bWJlcik7XG5cbiAgICBwcm90ZWN0ZWQgT25Eb3duKCl7XG4gICAgICAgIHRoaXMuZG93biA9IHRydWU7XG4gICAgfVxuICAgIHByb3RlY3RlZCBPblVwKCl7XG4gICAgICAgIHRoaXMuZG93biA9IGZhbHNlO1xuICAgIH1cblxuICAgIG9uTG9hZCgpe1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsdGhpcy5DbGlja0Rvd24sdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9DQU5DRUwsdGhpcy5DbGlja1VwLHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELHRoaXMuQ2xpY2tVcCx0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULHRoaXMuT25Eb3duLHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfQ0FOQ0VMLHRoaXMuT25VcCx0aGlzKTtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCx0aGlzLk9uVXAsdGhpcyk7XG4gICAgfVxuXG4gICAgbGF0ZVVwZGF0ZShkdDpudW1iZXIpe1xuICAgICAgICBpZighdGhpcy5kb3duKXtyZXR1cm47fVxuICAgICAgICB0aGlzLk9uRG93bmluZyhkdCk7XG4gICAgfVxufSJdfQ==