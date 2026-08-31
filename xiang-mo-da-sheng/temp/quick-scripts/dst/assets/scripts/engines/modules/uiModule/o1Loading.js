
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/uiModule/o1Loading.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8a0aczl3B1MVa09X9ZRXdn/', 'o1Loading');
// scripts/engines/modules/uiModule/o1Loading.ts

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
var gameEngine_1 = require("../../gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var o1Loading = /** @class */ (function (_super) {
    __extends(o1Loading, _super);
    function o1Loading() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.ndBg = null;
        _this.loadingNodes = [];
        return _this;
        // update (dt) {}
    }
    // LIFE-CYCLE CALLBACKS:
    o1Loading.prototype.onLoad = function () {
        gameEngine_1.modules().uiControlModule.setGaussianMode(this.ndBg);
    };
    o1Loading.prototype.start = function () {
        this.loadingAni();
        // let mask = this.ndIcon.getChildByName('mask');
        // mask.height = 0;
        // cc.tween(mask)
        //     .then(
        //         cc.tween()
        //             .to(1, {height: 256})
        //             .to(0, {height: 0})
        //     )
        //     .repeatForever()
        //     .start();
        // this.schedule(() => {
        //     this.ndIcon.angle -= 22.5;
        // }, 0.1);
    };
    o1Loading.prototype.loadingAni = function () {
        var _this = this;
        this.loadingNodes.forEach(function (n) {
            n.active = false;
        });
        this.loadingNodes.forEach(function (n, index) {
            _this.scheduleOnce(function () {
                n.active = true;
            }, index * 0.2);
        });
        this.scheduleOnce(this.loadingAni, 0.8);
    };
    o1Loading.prototype.showLoading = function (text) {
        // this.lbLoadText.string = text;
    };
    __decorate([
        property(cc.Node)
    ], o1Loading.prototype, "ndBg", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "加载节点" })
    ], o1Loading.prototype, "loadingNodes", void 0);
    o1Loading = __decorate([
        ccclass
    ], o1Loading);
    return o1Loading;
}(cc.Component));
exports.default = o1Loading;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcdWlNb2R1bGVcXG8xTG9hZGluZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrQ0FBMkM7QUFFckMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBdUMsNkJBQVk7SUFBbkQ7UUFBQSxxRUFvREM7UUFsREcsVUFBSSxHQUFZLElBQUksQ0FBQztRQUdyQixrQkFBWSxHQUFhLEVBQUUsQ0FBQzs7UUE4QzVCLGlCQUFpQjtJQUNyQixDQUFDO0lBNUNHLHdCQUF3QjtJQUV4QiwwQkFBTSxHQUFOO1FBQ0ksb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQ3pELENBQUM7SUFFRCx5QkFBSyxHQUFMO1FBRUksSUFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDO1FBQ2xCLGlEQUFpRDtRQUNqRCxtQkFBbUI7UUFDbkIsaUJBQWlCO1FBQ2pCLGFBQWE7UUFDYixxQkFBcUI7UUFDckIsb0NBQW9DO1FBQ3BDLGtDQUFrQztRQUNsQyxRQUFRO1FBQ1IsdUJBQXVCO1FBQ3ZCLGdCQUFnQjtRQUVoQix3QkFBd0I7UUFDeEIsaUNBQWlDO1FBQ2pDLFdBQVc7SUFDZixDQUFDO0lBRUQsOEJBQVUsR0FBVjtRQUFBLGlCQVlDO1FBWEcsSUFBSSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsVUFBQyxDQUFTO1lBQ2hDLENBQUMsQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBQ3JCLENBQUMsQ0FBQyxDQUFDO1FBQ0gsSUFBSSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsVUFBQyxDQUFTLEVBQUMsS0FBWTtZQUM3QyxLQUFJLENBQUMsWUFBWSxDQUFDO2dCQUNkLENBQUMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO1lBQ3BCLENBQUMsRUFBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLENBQUM7UUFDbkIsQ0FBQyxDQUFDLENBQUM7UUFFSCxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxVQUFVLEVBQUMsR0FBRyxDQUFDLENBQUM7SUFFM0MsQ0FBQztJQUVELCtCQUFXLEdBQVgsVUFBWSxJQUFZO1FBQ3BCLGlDQUFpQztJQUNyQyxDQUFDO0lBL0NEO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUM7MkNBQ0c7SUFHckI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7bURBQ1o7SUFMWCxTQUFTO1FBRDdCLE9BQU87T0FDYSxTQUFTLENBb0Q3QjtJQUFELGdCQUFDO0NBcERELEFBb0RDLENBcERzQyxFQUFFLENBQUMsU0FBUyxHQW9EbEQ7a0JBcERvQixTQUFTIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgbW9kdWxlcyB9IGZyb20gXCIuLi8uLi9nYW1lRW5naW5lXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbzFMb2FkaW5nIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBuZEJnOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLliqDovb3oioLngrlcIn0pXG4gICAgbG9hZGluZ05vZGVzOmNjLk5vZGVbXSA9IFtdO1xuXG5cbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcblxuICAgIG9uTG9hZCgpIHtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zZXRHYXVzc2lhbk1vZGUodGhpcy5uZEJnKTtcbiAgICB9XG5cbiAgICBzdGFydCgpIHtcblxuICAgICAgICB0aGlzLmxvYWRpbmdBbmkoKTtcbiAgICAgICAgLy8gbGV0IG1hc2sgPSB0aGlzLm5kSWNvbi5nZXRDaGlsZEJ5TmFtZSgnbWFzaycpO1xuICAgICAgICAvLyBtYXNrLmhlaWdodCA9IDA7XG4gICAgICAgIC8vIGNjLnR3ZWVuKG1hc2spXG4gICAgICAgIC8vICAgICAudGhlbihcbiAgICAgICAgLy8gICAgICAgICBjYy50d2VlbigpXG4gICAgICAgIC8vICAgICAgICAgICAgIC50bygxLCB7aGVpZ2h0OiAyNTZ9KVxuICAgICAgICAvLyAgICAgICAgICAgICAudG8oMCwge2hlaWdodDogMH0pXG4gICAgICAgIC8vICAgICApXG4gICAgICAgIC8vICAgICAucmVwZWF0Rm9yZXZlcigpXG4gICAgICAgIC8vICAgICAuc3RhcnQoKTtcblxuICAgICAgICAvLyB0aGlzLnNjaGVkdWxlKCgpID0+IHtcbiAgICAgICAgLy8gICAgIHRoaXMubmRJY29uLmFuZ2xlIC09IDIyLjU7XG4gICAgICAgIC8vIH0sIDAuMSk7XG4gICAgfVxuXG4gICAgbG9hZGluZ0FuaSgpe1xuICAgICAgICB0aGlzLmxvYWRpbmdOb2Rlcy5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBuLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5sb2FkaW5nTm9kZXMuZm9yRWFjaCgobjpjYy5Ob2RlLGluZGV4Om51bWJlcik9PntcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpPT57XG4gICAgICAgICAgICAgICAgbi5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgfSxpbmRleCAqIDAuMik7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHRoaXMubG9hZGluZ0FuaSwwLjgpO1xuXG4gICAgfVxuXG4gICAgc2hvd0xvYWRpbmcodGV4dDogc3RyaW5nKSB7XG4gICAgICAgIC8vIHRoaXMubGJMb2FkVGV4dC5zdHJpbmcgPSB0ZXh0O1xuICAgIH1cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=