
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/preload/scrollMiniGameJump.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '4b44eCIqpRNZrQ9xEjkX8Xu', 'scrollMiniGameJump');
// scripts/O1ModuleRes/preload/scrollMiniGameJump.ts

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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var cellMiniGameJump_1 = require("../public/cellMiniGameJump");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var scrollMiniGameJump = /** @class */ (function (_super) {
    __extends(scrollMiniGameJump, _super);
    function scrollMiniGameJump() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.pbTwoItem = null;
        _this.ndListContent = null;
        return _this;
        // update (dt) {}
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    scrollMiniGameJump.prototype.start = function () {
        this.showAllMiniGameJumpList();
    };
    scrollMiniGameJump.prototype.showAllMiniGameJumpList = function () {
        var _this = this;
        var LIST = gameConfig_1.default.MINI_GAME_JUMP_SCROLL_LIST;
        cc.Tween.stopAllByTarget(this.ndListContent);
        for (var i = 0; i < LIST.length; i += 2) {
            var oneData = LIST[i];
            var twoData = LIST[i + 1];
            //
            var node = cc.instantiate(this.pbTwoItem);
            this.ndListContent.addChild(node);
            //
            this.controlCellOne(node.getChildByName('cellUp'), oneData);
            this.controlCellOne(node.getChildByName('cellDown'), twoData);
        }
        //下一帧轮播
        this.scheduleOnce(function () {
            if (_this.ndListContent.width <= _this.node.width)
                return;
            var length = _this.ndListContent.width - _this.node.width;
            //
            cc.tween(_this.ndListContent)
                .then(cc.tween(_this.ndListContent)
                .to(0, { x: -375 })
                .to(_this.ndListContent.width / _this.node.width * 5, { x: -375 - length }))
                .repeatForever()
                .start();
        });
    };
    scrollMiniGameJump.prototype.controlCellOne = function (node, data) {
        if (data == null) {
            node.active = false;
            return;
        }
        //
        node.getComponent(cellMiniGameJump_1.default).setData(data);
    };
    scrollMiniGameJump.prototype.onBtnClose = function () {
        this.ndListContent.destroyAllChildren();
        this.node.destroy();
    };
    __decorate([
        property(cc.Prefab)
    ], scrollMiniGameJump.prototype, "pbTwoItem", void 0);
    __decorate([
        property(cc.Node)
    ], scrollMiniGameJump.prototype, "ndListContent", void 0);
    scrollMiniGameJump = __decorate([
        ccclass
    ], scrollMiniGameJump);
    return scrollMiniGameJump;
}(cc.Component));
exports.default = scrollMiniGameJump;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXHByZWxvYWRcXHNjcm9sbE1pbmlHYW1lSnVtcC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrREFBZ0Y7QUFDaEYsK0RBQTBEO0FBRXBELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQWdELHNDQUFZO0lBQTVEO1FBQUEscUVBMkRDO1FBeERHLGVBQVMsR0FBYyxJQUFJLENBQUM7UUFFNUIsbUJBQWEsR0FBWSxJQUFJLENBQUM7O1FBcUQ5QixpQkFBaUI7SUFDckIsQ0FBQztJQXBERyx3QkFBd0I7SUFFeEIsZUFBZTtJQUVMLGtDQUFLLEdBQWY7UUFDSSxJQUFJLENBQUMsdUJBQXVCLEVBQUUsQ0FBQztJQUNuQyxDQUFDO0lBRUQsb0RBQXVCLEdBQXZCO1FBQUEsaUJBMkJDO1FBMUJHLElBQU0sSUFBSSxHQUFHLG9CQUFVLENBQUMsMEJBQTBCLENBQUM7UUFDbkQsRUFBRSxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQzdDLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUU7WUFDckMsSUFBSSxPQUFPLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3RCLElBQUksT0FBTyxHQUFHLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDMUIsRUFBRTtZQUNGLElBQUksSUFBSSxHQUFHLEVBQUUsQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQzFDLElBQUksQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxDQUFDO1lBQ2xDLEVBQUU7WUFDRixJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsUUFBUSxDQUFDLEVBQUUsT0FBTyxDQUFDLENBQUM7WUFDNUQsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFVBQVUsQ0FBQyxFQUFFLE9BQU8sQ0FBQyxDQUFDO1NBQ2pFO1FBQ0QsT0FBTztRQUNQLElBQUksQ0FBQyxZQUFZLENBQUM7WUFDZCxJQUFJLEtBQUksQ0FBQyxhQUFhLENBQUMsS0FBSyxJQUFJLEtBQUksQ0FBQyxJQUFJLENBQUMsS0FBSztnQkFBRSxPQUFPO1lBQ3hELElBQUksTUFBTSxHQUFHLEtBQUksQ0FBQyxhQUFhLENBQUMsS0FBSyxHQUFHLEtBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDO1lBQ3hELEVBQUU7WUFDRixFQUFFLENBQUMsS0FBSyxDQUFDLEtBQUksQ0FBQyxhQUFhLENBQUM7aUJBQ3ZCLElBQUksQ0FDRCxFQUFFLENBQUMsS0FBSyxDQUFDLEtBQUksQ0FBQyxhQUFhLENBQUM7aUJBQ3ZCLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBQyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUMsQ0FBQztpQkFDaEIsRUFBRSxDQUFDLEtBQUksQ0FBQyxhQUFhLENBQUMsS0FBSyxHQUFHLEtBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxHQUFHLENBQUMsRUFBRSxFQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsR0FBRyxNQUFNLEVBQUMsQ0FBQyxDQUM5RTtpQkFDQSxhQUFhLEVBQUU7aUJBQ2YsS0FBSyxFQUFFLENBQUM7UUFDakIsQ0FBQyxDQUFDLENBQUE7SUFDTixDQUFDO0lBRVMsMkNBQWMsR0FBeEIsVUFBeUIsSUFBYSxFQUFFLElBQXdCO1FBQzVELElBQUksSUFBSSxJQUFJLElBQUksRUFBRTtZQUNkLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1lBQ3BCLE9BQU87U0FDVjtRQUNELEVBQUU7UUFDRixJQUFJLENBQUMsWUFBWSxDQUFDLDBCQUFnQixDQUFDLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQ3RELENBQUM7SUFFUyx1Q0FBVSxHQUFwQjtRQUNJLElBQUksQ0FBQyxhQUFhLENBQUMsa0JBQWtCLEVBQUUsQ0FBQztRQUN4QyxJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO0lBQ3hCLENBQUM7SUFyREQ7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQzt5REFDUTtJQUU1QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzZEQUNZO0lBTGIsa0JBQWtCO1FBRHRDLE9BQU87T0FDYSxrQkFBa0IsQ0EyRHRDO0lBQUQseUJBQUM7Q0EzREQsQUEyREMsQ0EzRCtDLEVBQUUsQ0FBQyxTQUFTLEdBMkQzRDtrQkEzRG9CLGtCQUFrQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYW1lQ29uZmlnLCB7SnVtcE1pbmlHYW1lQ29uZmlnfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBjZWxsTWluaUdhbWVKdW1wIGZyb20gXCIuLi9wdWJsaWMvY2VsbE1pbmlHYW1lSnVtcFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHNjcm9sbE1pbmlHYW1lSnVtcCBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoY2MuUHJlZmFiKVxuICAgIHBiVHdvSXRlbTogY2MuUHJlZmFiID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBuZExpc3RDb250ZW50OiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuXG4gICAgLy8gb25Mb2FkICgpIHt9XG5cbiAgICBwcm90ZWN0ZWQgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMuc2hvd0FsbE1pbmlHYW1lSnVtcExpc3QoKTtcbiAgICB9XG5cbiAgICBzaG93QWxsTWluaUdhbWVKdW1wTGlzdCgpIHtcbiAgICAgICAgY29uc3QgTElTVCA9IGdhbWVDb25maWcuTUlOSV9HQU1FX0pVTVBfU0NST0xMX0xJU1Q7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLm5kTGlzdENvbnRlbnQpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IExJU1QubGVuZ3RoOyBpICs9IDIpIHtcbiAgICAgICAgICAgIGxldCBvbmVEYXRhID0gTElTVFtpXTtcbiAgICAgICAgICAgIGxldCB0d29EYXRhID0gTElTVFtpICsgMV07XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnBiVHdvSXRlbSk7XG4gICAgICAgICAgICB0aGlzLm5kTGlzdENvbnRlbnQuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgdGhpcy5jb250cm9sQ2VsbE9uZShub2RlLmdldENoaWxkQnlOYW1lKCdjZWxsVXAnKSwgb25lRGF0YSk7XG4gICAgICAgICAgICB0aGlzLmNvbnRyb2xDZWxsT25lKG5vZGUuZ2V0Q2hpbGRCeU5hbWUoJ2NlbGxEb3duJyksIHR3b0RhdGEpO1xuICAgICAgICB9XG4gICAgICAgIC8v5LiL5LiA5bin6L2u5pKtXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLm5kTGlzdENvbnRlbnQud2lkdGggPD0gdGhpcy5ub2RlLndpZHRoKSByZXR1cm47XG4gICAgICAgICAgICBsZXQgbGVuZ3RoID0gdGhpcy5uZExpc3RDb250ZW50LndpZHRoIC0gdGhpcy5ub2RlLndpZHRoO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubmRMaXN0Q29udGVudClcbiAgICAgICAgICAgICAgICAudGhlbihcbiAgICAgICAgICAgICAgICAgICAgY2MudHdlZW4odGhpcy5uZExpc3RDb250ZW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnRvKDAsIHt4OiAtMzc1fSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC50byh0aGlzLm5kTGlzdENvbnRlbnQud2lkdGggLyB0aGlzLm5vZGUud2lkdGggKiA1LCB7eDogLTM3NSAtIGxlbmd0aH0pXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIC5yZXBlYXRGb3JldmVyKClcbiAgICAgICAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgY29udHJvbENlbGxPbmUobm9kZTogY2MuTm9kZSwgZGF0YTogSnVtcE1pbmlHYW1lQ29uZmlnKSB7XG4gICAgICAgIGlmIChkYXRhID09IG51bGwpIHtcbiAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy9cbiAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2VsbE1pbmlHYW1lSnVtcCkuc2V0RGF0YShkYXRhKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgb25CdG5DbG9zZSgpIHtcbiAgICAgICAgdGhpcy5uZExpc3RDb250ZW50LmRlc3Ryb3lBbGxDaGlsZHJlbigpO1xuICAgICAgICB0aGlzLm5vZGUuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=