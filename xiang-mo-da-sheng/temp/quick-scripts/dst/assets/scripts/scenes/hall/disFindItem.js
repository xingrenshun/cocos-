
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/hall/disFindItem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '560591/yMlBKqm6mEhVeARI', 'disFindItem');
// scripts/scenes/hall/disFindItem.ts

"use strict";
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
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
var disFindItem = /** @class */ (function (_super) {
    __extends(disFindItem, _super);
    function disFindItem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbId = null;
        _this.lbName = null;
        _this.spIcon = null;
        _this.m_data = null;
        return _this;
        // update (dt) {}
    }
    // LIFE-CYCLE CALLBACKS:
    disFindItem.prototype.onLoad = function () {
    };
    disFindItem.prototype.start = function () {
        this.initView();
    };
    disFindItem.prototype.setId = function (id) {
        this.m_data = disPlayConfig_1.Desk.getDisPlayItemList(id);
    };
    disFindItem.prototype.initView = function () {
        var _this = this;
        var _a = this.m_data, id = _a.id, name = _a.name, icon = _a.icon;
        this.lbId.string = "[" + id + "]";
        this.lbName.string = name;
        //
        icon && gameEngine_1.modules().uiControlModule.getFrameBundle().load("preload/hallIcon/" + icon, cc.SpriteFrame, function (error, assets) {
            if (error) {
                console.error('#405511 错误的icon', icon);
                return;
            }
            _this.spIcon.spriteFrame = assets;
        });
    };
    disFindItem.prototype.onBtnClick = function () {
        this.m_data.onClickEvent();
    };
    __decorate([
        property(cc.Label)
    ], disFindItem.prototype, "lbId", void 0);
    __decorate([
        property(cc.Label)
    ], disFindItem.prototype, "lbName", void 0);
    __decorate([
        property(cc.Sprite)
    ], disFindItem.prototype, "spIcon", void 0);
    disFindItem = __decorate([
        ccclass
    ], disFindItem);
    return disFindItem;
}(cc.Component));
exports.default = disFindItem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxoYWxsXFxkaXNGaW5kSXRlbS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsb0JBQW9CO0FBQ3BCLHdFQUF3RTtBQUN4RSxtQkFBbUI7QUFDbkIsa0ZBQWtGO0FBQ2xGLDhCQUE4QjtBQUM5QixrRkFBa0Y7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVsRixpREFBcUM7QUFDckMsdURBQWlEO0FBRTNDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXlDLCtCQUFZO0lBQXJEO1FBQUEscUVBOENDO1FBM0NHLFVBQUksR0FBYSxJQUFJLENBQUM7UUFFdEIsWUFBTSxHQUFhLElBQUksQ0FBQztRQUV4QixZQUFNLEdBQWMsSUFBSSxDQUFDO1FBV2pCLFlBQU0sR0FBcUIsSUFBSSxDQUFDOztRQTJCeEMsaUJBQWlCO0lBQ3JCLENBQUM7SUFyQ0csd0JBQXdCO0lBRWQsNEJBQU0sR0FBaEI7SUFDQSxDQUFDO0lBRVMsMkJBQUssR0FBZjtRQUNJLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNwQixDQUFDO0lBSUQsMkJBQUssR0FBTCxVQUFNLEVBQVU7UUFDWixJQUFJLENBQUMsTUFBTSxHQUFxQixvQkFBSSxDQUFDLGtCQUFrQixDQUFDLEVBQUUsQ0FBQyxDQUFDO0lBQ2hFLENBQUM7SUFFTyw4QkFBUSxHQUFoQjtRQUFBLGlCQWVDO1FBZFMsSUFBQSxLQUFtQixJQUFJLENBQUMsTUFBTSxFQUE3QixFQUFFLFFBQUEsRUFBRSxJQUFJLFVBQUEsRUFBRSxJQUFJLFVBQWUsQ0FBQztRQUNyQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxNQUFJLEVBQUUsTUFBRyxDQUFDO1FBQzdCLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztRQUMxQixFQUFFO1FBQ0YsSUFBSSxJQUFJLG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsY0FBYyxFQUFFLENBQUMsSUFBSSxDQUNuRCxzQkFBb0IsSUFBTSxFQUMxQixFQUFFLENBQUMsV0FBVyxFQUNkLFVBQUMsS0FBSyxFQUFFLE1BQXNCO1lBQzFCLElBQUksS0FBSyxFQUFFO2dCQUNQLE9BQU8sQ0FBQyxLQUFLLENBQUMsaUJBQWlCLEVBQUUsSUFBSSxDQUFDLENBQUM7Z0JBQ3ZDLE9BQU87YUFDVjtZQUNELEtBQUksQ0FBQyxNQUFNLENBQUMsV0FBVyxHQUFHLE1BQU0sQ0FBQztRQUNyQyxDQUFDLENBQUMsQ0FBQztJQUNYLENBQUM7SUFFRCxnQ0FBVSxHQUFWO1FBQ0ksSUFBSSxDQUFDLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUMvQixDQUFDO0lBeENEO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7NkNBQ0c7SUFFdEI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzsrQ0FDSztJQUV4QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDOytDQUNLO0lBUFIsV0FBVztRQUQvQixPQUFPO09BQ2EsV0FBVyxDQThDL0I7SUFBRCxrQkFBQztDQTlDRCxBQThDQyxDQTlDd0MsRUFBRSxDQUFDLFNBQVMsR0E4Q3BEO2tCQTlDb0IsV0FBVyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIExlYXJuIFR5cGVTY3JpcHQ6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL3JlZmVyZW5jZS9hdHRyaWJ1dGVzLmh0bWxcbi8vIExlYXJuIGxpZmUtY3ljbGUgY2FsbGJhY2tzOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvbGlmZS1jeWNsZS1jYWxsYmFja3MuaHRtbFxuXG5pbXBvcnQge0Rlc2t9IGZyb20gXCIuL2Rpc1BsYXlDb25maWdcIjtcbmltcG9ydCB7bW9kdWxlc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGRpc0ZpbmRJdGVtIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsYklkOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiTmFtZTogY2MuTGFiZWwgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TcHJpdGUpXG4gICAgc3BJY29uOiBjYy5TcHJpdGUgPSBudWxsO1xuXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XG5cbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCkge1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5pbml0VmlldygpO1xuICAgIH1cblxuICAgIHByaXZhdGUgbV9kYXRhOiBEZXNrLkRpc3BsYXlJdGVtID0gbnVsbDtcblxuICAgIHNldElkKGlkOiBzdHJpbmcpIHtcbiAgICAgICAgdGhpcy5tX2RhdGEgPSA8RGVzay5EaXNwbGF5SXRlbT5EZXNrLmdldERpc1BsYXlJdGVtTGlzdChpZCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBpbml0VmlldygpIHtcbiAgICAgICAgY29uc3Qge2lkLCBuYW1lLCBpY29ufSA9IHRoaXMubV9kYXRhO1xuICAgICAgICB0aGlzLmxiSWQuc3RyaW5nID0gYFske2lkfV1gO1xuICAgICAgICB0aGlzLmxiTmFtZS5zdHJpbmcgPSBuYW1lO1xuICAgICAgICAvL1xuICAgICAgICBpY29uICYmIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuZ2V0RnJhbWVCdW5kbGUoKS5sb2FkKFxuICAgICAgICAgICAgYHByZWxvYWQvaGFsbEljb24vJHtpY29ufWAsXG4gICAgICAgICAgICBjYy5TcHJpdGVGcmFtZSxcbiAgICAgICAgICAgIChlcnJvciwgYXNzZXRzOiBjYy5TcHJpdGVGcmFtZSkgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChlcnJvcikge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNDA1NTExIOmUmeivr+eahGljb24nLCBpY29uKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLnNwSWNvbi5zcHJpdGVGcmFtZSA9IGFzc2V0cztcbiAgICAgICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uQnRuQ2xpY2soKSB7XG4gICAgICAgIHRoaXMubV9kYXRhLm9uQ2xpY2tFdmVudCgpO1xuICAgIH1cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=