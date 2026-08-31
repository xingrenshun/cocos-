
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/preload/dialogMiniGameJump.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '22eb72VEyRGSbqucDSQFP2U', 'dialogMiniGameJump');
// scripts/O1ModuleRes/preload/dialogMiniGameJump.ts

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
var dialogMiniGameJump = /** @class */ (function (_super) {
    __extends(dialogMiniGameJump, _super);
    function dialogMiniGameJump() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.pbThreeItem = null;
        _this.ndListContent = null;
        return _this;
        // update (dt) {}
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    dialogMiniGameJump.prototype.start = function () {
        this.showAllDialogMiniGameJumpList();
    };
    dialogMiniGameJump.prototype.showAllDialogMiniGameJumpList = function () {
        var _this = this;
        var LIST = gameConfig_1.default.MINI_GAME_JUMP_SIDE_LIST;
        cc.Tween.stopAllByTarget(this.ndListContent);
        for (var i = 0; i < LIST.length; i += 4) {
            var oneData = LIST[i];
            var twoData = LIST[i + 1];
            var threeData = LIST[i + 2];
            var fourData = LIST[i + 3];
            //
            var node = cc.instantiate(this.pbThreeItem);
            this.ndListContent.addChild(node);
            //
            this.controlCellOne(node.children[0], oneData);
            this.controlCellOne(node.children[1], twoData);
            this.controlCellOne(node.children[2], threeData);
            this.controlCellOne(node.children[3], fourData);
        }
        //下一帧轮播
        this.scheduleOnce(function () {
            if (_this.ndListContent.height <= _this.ndListContent.parent.height)
                return;
            var length = _this.ndListContent.height - _this.ndListContent.parent.height;
            //
            cc.tween(_this.ndListContent)
                .then(cc.tween(_this.ndListContent)
                .to(0, { y: 205 })
                .to(_this.ndListContent.height / _this.ndListContent.parent.height * 6, { y: 205 + length }))
                .repeatForever()
                .start();
        });
    };
    dialogMiniGameJump.prototype.controlCellOne = function (node, data) {
        if (data == null) {
            node.active = false;
            return;
        }
        //
        node.getComponent(cellMiniGameJump_1.default).setData(data);
    };
    dialogMiniGameJump.prototype.onBtnClose = function () {
        this.node.destroy();
    };
    __decorate([
        property(cc.Prefab)
    ], dialogMiniGameJump.prototype, "pbThreeItem", void 0);
    __decorate([
        property(cc.Node)
    ], dialogMiniGameJump.prototype, "ndListContent", void 0);
    dialogMiniGameJump = __decorate([
        ccclass
    ], dialogMiniGameJump);
    return dialogMiniGameJump;
}(cc.Component));
exports.default = dialogMiniGameJump;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXHByZWxvYWRcXGRpYWxvZ01pbmlHYW1lSnVtcC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrREFBZ0Y7QUFDaEYsK0RBQTBEO0FBRXBELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQWdELHNDQUFZO0lBQTVEO1FBQUEscUVBNkRDO1FBMURHLGlCQUFXLEdBQWMsSUFBSSxDQUFDO1FBRTlCLG1CQUFhLEdBQVksSUFBSSxDQUFDOztRQXVEOUIsaUJBQWlCO0lBQ3JCLENBQUM7SUF2REcsd0JBQXdCO0lBRXhCLGVBQWU7SUFFTCxrQ0FBSyxHQUFmO1FBQ0ksSUFBSSxDQUFDLDZCQUE2QixFQUFFLENBQUM7SUFDekMsQ0FBQztJQUVELDBEQUE2QixHQUE3QjtRQUFBLGlCQStCQztRQTlCRyxJQUFNLElBQUksR0FBRyxvQkFBVSxDQUFDLHdCQUF3QixDQUFDO1FBQ2pELEVBQUUsQ0FBQyxLQUFLLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxhQUFhLENBQUMsQ0FBQztRQUM3QyxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQ3JDLElBQUksT0FBTyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUN0QixJQUFJLE9BQU8sR0FBRyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1lBQzFCLElBQUksU0FBUyxHQUFHLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDNUIsSUFBSSxRQUFRLEdBQUcsSUFBSSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQztZQUMzQixFQUFFO1lBQ0YsSUFBSSxJQUFJLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7WUFDNUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7WUFDbEMsRUFBRTtZQUNGLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsRUFBRSxPQUFPLENBQUMsQ0FBQztZQUMvQyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLEVBQUUsT0FBTyxDQUFDLENBQUM7WUFDL0MsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDO1lBQ2pELElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsRUFBRSxRQUFRLENBQUMsQ0FBQztTQUNuRDtRQUNELE9BQU87UUFDUCxJQUFJLENBQUMsWUFBWSxDQUFDO1lBQ2QsSUFBSSxLQUFJLENBQUMsYUFBYSxDQUFDLE1BQU0sSUFBSSxLQUFJLENBQUMsYUFBYSxDQUFDLE1BQU0sQ0FBQyxNQUFNO2dCQUFFLE9BQU87WUFDMUUsSUFBSSxNQUFNLEdBQUcsS0FBSSxDQUFDLGFBQWEsQ0FBQyxNQUFNLEdBQUcsS0FBSSxDQUFDLGFBQWEsQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFDO1lBQzFFLEVBQUU7WUFDRixFQUFFLENBQUMsS0FBSyxDQUFDLEtBQUksQ0FBQyxhQUFhLENBQUM7aUJBQ3ZCLElBQUksQ0FDRCxFQUFFLENBQUMsS0FBSyxDQUFDLEtBQUksQ0FBQyxhQUFhLENBQUM7aUJBQ3ZCLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBQyxDQUFDLEVBQUUsR0FBRyxFQUFDLENBQUM7aUJBQ2YsRUFBRSxDQUFDLEtBQUksQ0FBQyxhQUFhLENBQUMsTUFBTSxHQUFHLEtBQUksQ0FBQyxhQUFhLENBQUMsTUFBTSxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUUsRUFBQyxDQUFDLEVBQUUsR0FBRyxHQUFHLE1BQU0sRUFBQyxDQUFDLENBQy9GO2lCQUNBLGFBQWEsRUFBRTtpQkFDZixLQUFLLEVBQUUsQ0FBQztRQUNqQixDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFUywyQ0FBYyxHQUF4QixVQUF5QixJQUFhLEVBQUUsSUFBd0I7UUFDNUQsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFO1lBQ2QsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7WUFDcEIsT0FBTztTQUNWO1FBQ0QsRUFBRTtRQUNGLElBQUksQ0FBQyxZQUFZLENBQUMsMEJBQWdCLENBQUMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7SUFDdEQsQ0FBQztJQUVTLHVDQUFVLEdBQXBCO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBdkREO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUM7MkRBQ1U7SUFFOUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQzs2REFDWTtJQUxiLGtCQUFrQjtRQUR0QyxPQUFPO09BQ2Esa0JBQWtCLENBNkR0QztJQUFELHlCQUFDO0NBN0RELEFBNkRDLENBN0QrQyxFQUFFLENBQUMsU0FBUyxHQTZEM0Q7a0JBN0RvQixrQkFBa0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZ2FtZUNvbmZpZywge0p1bXBNaW5pR2FtZUNvbmZpZ30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvY29uZmlncy9nYW1lQ29uZmlnXCI7XG5pbXBvcnQgY2VsbE1pbmlHYW1lSnVtcCBmcm9tIFwiLi4vcHVibGljL2NlbGxNaW5pR2FtZUp1bXBcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBkaWFsb2dNaW5pR2FtZUp1bXAgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLlByZWZhYilcbiAgICBwYlRocmVlSXRlbTogY2MuUHJlZmFiID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBuZExpc3RDb250ZW50OiBjYy5Ob2RlID0gbnVsbDtcbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcblxuICAgIC8vIG9uTG9hZCAoKSB7fVxuXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLnNob3dBbGxEaWFsb2dNaW5pR2FtZUp1bXBMaXN0KCk7XG4gICAgfVxuXG4gICAgc2hvd0FsbERpYWxvZ01pbmlHYW1lSnVtcExpc3QoKSB7XG4gICAgICAgIGNvbnN0IExJU1QgPSBnYW1lQ29uZmlnLk1JTklfR0FNRV9KVU1QX1NJREVfTElTVDtcbiAgICAgICAgY2MuVHdlZW4uc3RvcEFsbEJ5VGFyZ2V0KHRoaXMubmRMaXN0Q29udGVudCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTElTVC5sZW5ndGg7IGkgKz0gNCkge1xuICAgICAgICAgICAgbGV0IG9uZURhdGEgPSBMSVNUW2ldO1xuICAgICAgICAgICAgbGV0IHR3b0RhdGEgPSBMSVNUW2kgKyAxXTtcbiAgICAgICAgICAgIGxldCB0aHJlZURhdGEgPSBMSVNUW2kgKyAyXTtcbiAgICAgICAgICAgIGxldCBmb3VyRGF0YSA9IExJU1RbaSArIDNdO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5wYlRocmVlSXRlbSk7XG4gICAgICAgICAgICB0aGlzLm5kTGlzdENvbnRlbnQuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgdGhpcy5jb250cm9sQ2VsbE9uZShub2RlLmNoaWxkcmVuWzBdLCBvbmVEYXRhKTtcbiAgICAgICAgICAgIHRoaXMuY29udHJvbENlbGxPbmUobm9kZS5jaGlsZHJlblsxXSwgdHdvRGF0YSk7XG4gICAgICAgICAgICB0aGlzLmNvbnRyb2xDZWxsT25lKG5vZGUuY2hpbGRyZW5bMl0sIHRocmVlRGF0YSk7XG4gICAgICAgICAgICB0aGlzLmNvbnRyb2xDZWxsT25lKG5vZGUuY2hpbGRyZW5bM10sIGZvdXJEYXRhKTtcbiAgICAgICAgfVxuICAgICAgICAvL+S4i+S4gOW4p+i9ruaSrVxuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5uZExpc3RDb250ZW50LmhlaWdodCA8PSB0aGlzLm5kTGlzdENvbnRlbnQucGFyZW50LmhlaWdodCkgcmV0dXJuO1xuICAgICAgICAgICAgbGV0IGxlbmd0aCA9IHRoaXMubmRMaXN0Q29udGVudC5oZWlnaHQgLSB0aGlzLm5kTGlzdENvbnRlbnQucGFyZW50LmhlaWdodDtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBjYy50d2Vlbih0aGlzLm5kTGlzdENvbnRlbnQpXG4gICAgICAgICAgICAgICAgLnRoZW4oXG4gICAgICAgICAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMubmRMaXN0Q29udGVudClcbiAgICAgICAgICAgICAgICAgICAgICAgIC50bygwLCB7eTogMjA1fSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC50byh0aGlzLm5kTGlzdENvbnRlbnQuaGVpZ2h0IC8gdGhpcy5uZExpc3RDb250ZW50LnBhcmVudC5oZWlnaHQgKiA2LCB7eTogMjA1ICsgbGVuZ3RofSlcbiAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgLnJlcGVhdEZvcmV2ZXIoKVxuICAgICAgICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgY29udHJvbENlbGxPbmUobm9kZTogY2MuTm9kZSwgZGF0YTogSnVtcE1pbmlHYW1lQ29uZmlnKSB7XG4gICAgICAgIGlmIChkYXRhID09IG51bGwpIHtcbiAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy9cbiAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2VsbE1pbmlHYW1lSnVtcCkuc2V0RGF0YShkYXRhKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgb25CdG5DbG9zZSgpIHtcbiAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19