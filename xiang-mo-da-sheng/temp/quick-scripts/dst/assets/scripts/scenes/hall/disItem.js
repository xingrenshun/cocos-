
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/hall/disItem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'f5967bjIxlK2KjjXKeP/xe3', 'disItem');
// scripts/scenes/hall/disItem.ts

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
var disPlayConfig_1 = require("./disPlayConfig");
var gameEngine_1 = require("../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var disItem = /** @class */ (function (_super) {
    __extends(disItem, _super);
    function disItem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbName = null;
        _this.spIcon = null;
        _this.m_data = null;
        _this.m_parentCallback = null;
        return _this;
        // update (dt) {}
    }
    disItem_1 = disItem;
    // LIFE-CYCLE CALLBACKS:
    disItem.prototype.onLoad = function () {
    };
    disItem.prototype.start = function () {
        this.initView();
    };
    disItem.prototype.setId = function (id) {
        this.m_data = disPlayConfig_1.Desk.getDisPlayItemList(id);
    };
    disItem.prototype.initView = function () {
        var _this = this;
        if (this.m_data == null) {
            console.error('#29152544 未初始化数据', disItem_1);
            return;
        }
        if (this.m_data && this.m_data.icon) {
            gameEngine_1.modules().uiControlModule.getFrameBundle().load("preload/hallIcon/" + this.m_data.icon, cc.SpriteFrame, function (error, assets) {
                if (error) {
                    console.error('#405511 错误的icon', _this.m_data.icon);
                    return;
                }
                _this.spIcon.spriteFrame = assets;
            });
        }
        //
        this.lbName.string = this.m_data.name;
    };
    disItem.prototype.addParentClick = function (callback) {
        this.m_parentCallback = callback;
    };
    disItem.prototype.onBtnClick = function (event, custom) {
        this.m_parentCallback && this.m_parentCallback();
        this.m_data.onClickEvent && this.m_data.onClickEvent(event, custom);
    };
    var disItem_1;
    __decorate([
        property(cc.Label)
    ], disItem.prototype, "lbName", void 0);
    __decorate([
        property(cc.Sprite)
    ], disItem.prototype, "spIcon", void 0);
    disItem = disItem_1 = __decorate([
        ccclass
    ], disItem);
    return disItem;
}(cc.Component));
exports.default = disItem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxoYWxsXFxkaXNJdGVtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGlEQUFxQztBQUNyQyx1REFBaUQ7QUFFM0MsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBcUMsMkJBQVk7SUFBakQ7UUFBQSxxRUF1REM7UUFwREcsWUFBTSxHQUFhLElBQUksQ0FBQztRQUV4QixZQUFNLEdBQWMsSUFBSSxDQUFDO1FBWWpCLFlBQU0sR0FBcUIsSUFBSSxDQUFDO1FBQ2hDLHNCQUFnQixHQUFlLElBQUksQ0FBQzs7UUFvQzVDLGlCQUFpQjtJQUNyQixDQUFDO2dCQXZEb0IsT0FBTztJQU94Qix3QkFBd0I7SUFFZCx3QkFBTSxHQUFoQjtJQUVBLENBQUM7SUFFUyx1QkFBSyxHQUFmO1FBQ0ksSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO0lBQ3BCLENBQUM7SUFLRCx1QkFBSyxHQUFMLFVBQU0sRUFBVTtRQUNaLElBQUksQ0FBQyxNQUFNLEdBQXFCLG9CQUFJLENBQUMsa0JBQWtCLENBQUMsRUFBRSxDQUFDLENBQUM7SUFDaEUsQ0FBQztJQUVELDBCQUFRLEdBQVI7UUFBQSxpQkFtQkM7UUFsQkcsSUFBSSxJQUFJLENBQUMsTUFBTSxJQUFJLElBQUksRUFBRTtZQUNyQixPQUFPLENBQUMsS0FBSyxDQUFDLGtCQUFrQixFQUFFLFNBQU8sQ0FBQyxDQUFDO1lBQzNDLE9BQU87U0FDVjtRQUNELElBQUksSUFBSSxDQUFDLE1BQU0sSUFBSSxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRTtZQUNqQyxvQkFBTyxFQUFFLENBQUMsZUFBZSxDQUFDLGNBQWMsRUFBRSxDQUFDLElBQUksQ0FDM0Msc0JBQW9CLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBTSxFQUN0QyxFQUFFLENBQUMsV0FBVyxFQUNkLFVBQUMsS0FBSyxFQUFFLE1BQXNCO2dCQUMxQixJQUFJLEtBQUssRUFBRTtvQkFDUCxPQUFPLENBQUMsS0FBSyxDQUFDLGlCQUFpQixFQUFFLEtBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUM7b0JBQ25ELE9BQU87aUJBQ1Y7Z0JBQ0QsS0FBSSxDQUFDLE1BQU0sQ0FBQyxXQUFXLEdBQUcsTUFBTSxDQUFDO1lBQ3JDLENBQUMsQ0FBQyxDQUFDO1NBQ1Y7UUFDRCxFQUFFO1FBQ0YsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUM7SUFDMUMsQ0FBQztJQUVELGdDQUFjLEdBQWQsVUFBZSxRQUFxQjtRQUNoQyxJQUFJLENBQUMsZ0JBQWdCLEdBQUcsUUFBUSxDQUFDO0lBQ3JDLENBQUM7SUFFRCw0QkFBVSxHQUFWLFVBQVcsS0FBSyxFQUFFLE1BQWM7UUFDNUIsSUFBSSxDQUFDLGdCQUFnQixJQUFJLElBQUksQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDO1FBQ2pELElBQUksQ0FBQyxNQUFNLENBQUMsWUFBWSxJQUFJLElBQUksQ0FBQyxNQUFNLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxNQUFNLENBQUMsQ0FBQztJQUN4RSxDQUFDOztJQWpERDtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDOzJDQUNLO0lBRXhCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUM7MkNBQ0s7SUFMUixPQUFPO1FBRDNCLE9BQU87T0FDYSxPQUFPLENBdUQzQjtJQUFELGNBQUM7Q0F2REQsQUF1REMsQ0F2RG9DLEVBQUUsQ0FBQyxTQUFTLEdBdURoRDtrQkF2RG9CLE9BQU8iLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge0Rlc2t9IGZyb20gXCIuL2Rpc1BsYXlDb25maWdcIjtcbmltcG9ydCB7bW9kdWxlc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGRpc0l0ZW0gZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiTmFtZTogY2MuTGFiZWwgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TcHJpdGUpXG4gICAgc3BJY29uOiBjYy5TcHJpdGUgPSBudWxsO1xuXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XG5cbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCkge1xuXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLmluaXRWaWV3KCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX2RhdGE6IERlc2suRGlzcGxheUl0ZW0gPSBudWxsO1xuICAgIHByaXZhdGUgbV9wYXJlbnRDYWxsYmFjazogKCkgPT4gdm9pZCA9IG51bGw7XG5cbiAgICBzZXRJZChpZDogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMubV9kYXRhID0gPERlc2suRGlzcGxheUl0ZW0+RGVzay5nZXREaXNQbGF5SXRlbUxpc3QoaWQpO1xuICAgIH1cblxuICAgIGluaXRWaWV3KCkge1xuICAgICAgICBpZiAodGhpcy5tX2RhdGEgPT0gbnVsbCkge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzI5MTUyNTQ0IOacquWIneWni+WMluaVsOaNricsIGRpc0l0ZW0pO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLm1fZGF0YSAmJiB0aGlzLm1fZGF0YS5pY29uKSB7XG4gICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmdldEZyYW1lQnVuZGxlKCkubG9hZChcbiAgICAgICAgICAgICAgICBgcHJlbG9hZC9oYWxsSWNvbi8ke3RoaXMubV9kYXRhLmljb259YCxcbiAgICAgICAgICAgICAgICBjYy5TcHJpdGVGcmFtZSxcbiAgICAgICAgICAgICAgICAoZXJyb3IsIGFzc2V0czogY2MuU3ByaXRlRnJhbWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGVycm9yKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNDA1NTExIOmUmeivr+eahGljb24nLCB0aGlzLm1fZGF0YS5pY29uKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0aGlzLnNwSWNvbi5zcHJpdGVGcmFtZSA9IGFzc2V0cztcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICAvL1xuICAgICAgICB0aGlzLmxiTmFtZS5zdHJpbmcgPSB0aGlzLm1fZGF0YS5uYW1lO1xuICAgIH1cblxuICAgIGFkZFBhcmVudENsaWNrKGNhbGxiYWNrPzogKCkgPT4gdm9pZCkge1xuICAgICAgICB0aGlzLm1fcGFyZW50Q2FsbGJhY2sgPSBjYWxsYmFjaztcbiAgICB9XG5cbiAgICBvbkJ0bkNsaWNrKGV2ZW50LCBjdXN0b206IHN0cmluZykge1xuICAgICAgICB0aGlzLm1fcGFyZW50Q2FsbGJhY2sgJiYgdGhpcy5tX3BhcmVudENhbGxiYWNrKCk7XG4gICAgICAgIHRoaXMubV9kYXRhLm9uQ2xpY2tFdmVudCAmJiB0aGlzLm1fZGF0YS5vbkNsaWNrRXZlbnQoZXZlbnQsIGN1c3RvbSk7XG4gICAgfVxuXG4gICAgLy8gdXBkYXRlIChkdCkge31cbn1cbiJdfQ==