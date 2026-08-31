
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/preload/cellLayerMiniGameJump.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a3cabW5JqRBn7PAwWbJRknU', 'cellLayerMiniGameJump');
// scripts/O1ModuleRes/preload/cellLayerMiniGameJump.ts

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
var cellLayerMiniGameJump = /** @class */ (function (_super) {
    __extends(cellLayerMiniGameJump, _super);
    function cellLayerMiniGameJump() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    cellLayerMiniGameJump.prototype.start = function () {
        this.onShowMiniJumpCellList();
    };
    //设置位置
    cellLayerMiniGameJump.prototype.setPosition = function () {
        var position = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            position[_i] = arguments[_i];
        }
        for (var i = 0; i < position.length && i < this.node.childrenCount; i++) {
            this.node.children[i].setPosition(position[i]);
        }
    };
    cellLayerMiniGameJump.prototype.onShowMiniJumpCellList = function () {
        var ary = gameConfig_1.default.MINI_GAME_JUMP_CELL_LIST;
        //
        for (var i = 0; i < this.node.childrenCount; i++) {
            if (ary[i] == null) {
                this.node.children[i].active = false;
                continue;
            }
            this.node.children[i].active = true;
            //
            this.showCellData(this.node.children[i], ary[i]);
        }
    };
    cellLayerMiniGameJump.prototype.showCellData = function (node, data) {
        node.getComponent(cellMiniGameJump_1.default).setData(data);
    };
    cellLayerMiniGameJump = __decorate([
        ccclass
    ], cellLayerMiniGameJump);
    return cellLayerMiniGameJump;
}(cc.Component));
exports.default = cellLayerMiniGameJump;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXHByZWxvYWRcXGNlbGxMYXllck1pbmlHYW1lSnVtcC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrREFBZ0Y7QUFDaEYsK0RBQTBEO0FBRXBELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQW1ELHlDQUFZO0lBQS9EOztJQW9DQSxDQUFDO0lBbENHLHdCQUF3QjtJQUV4QixlQUFlO0lBRWYscUNBQUssR0FBTDtRQUNJLElBQUksQ0FBQyxzQkFBc0IsRUFBRSxDQUFDO0lBQ2xDLENBQUM7SUFFRCxNQUFNO0lBQ04sMkNBQVcsR0FBWDtRQUFZLGtCQUFzQjthQUF0QixVQUFzQixFQUF0QixxQkFBc0IsRUFBdEIsSUFBc0I7WUFBdEIsNkJBQXNCOztRQUM5QixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsUUFBUSxDQUFDLE1BQU0sSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDckUsSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1NBQ2xEO0lBQ0wsQ0FBQztJQUVTLHNEQUFzQixHQUFoQztRQUNJLElBQUksR0FBRyxHQUFHLG9CQUFVLENBQUMsd0JBQXdCLENBQUM7UUFDOUMsRUFBRTtRQUNGLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUM5QyxJQUFJLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSSxJQUFJLEVBQUU7Z0JBQ2hCLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7Z0JBQ3JDLFNBQVM7YUFDWjtZQUNELElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7WUFDcEMsRUFBRTtZQUNGLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDcEQ7SUFDTCxDQUFDO0lBRVMsNENBQVksR0FBdEIsVUFBdUIsSUFBYSxFQUFFLElBQXdCO1FBQzFELElBQUksQ0FBQyxZQUFZLENBQUMsMEJBQWdCLENBQUMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7SUFDdEQsQ0FBQztJQWpDZ0IscUJBQXFCO1FBRHpDLE9BQU87T0FDYSxxQkFBcUIsQ0FvQ3pDO0lBQUQsNEJBQUM7Q0FwQ0QsQUFvQ0MsQ0FwQ2tELEVBQUUsQ0FBQyxTQUFTLEdBb0M5RDtrQkFwQ29CLHFCQUFxQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYW1lQ29uZmlnLCB7SnVtcE1pbmlHYW1lQ29uZmlnfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBjZWxsTWluaUdhbWVKdW1wIGZyb20gXCIuLi9wdWJsaWMvY2VsbE1pbmlHYW1lSnVtcFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGNlbGxMYXllck1pbmlHYW1lSnVtcCBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcblxuICAgIC8vIG9uTG9hZCAoKSB7fVxuXG4gICAgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMub25TaG93TWluaUp1bXBDZWxsTGlzdCgpO1xuICAgIH1cblxuICAgIC8v6K6+572u5L2N572uXG4gICAgc2V0UG9zaXRpb24oLi4ucG9zaXRpb246IGNjLlZlYzJbXSkge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBvc2l0aW9uLmxlbmd0aCAmJiBpIDwgdGhpcy5ub2RlLmNoaWxkcmVuQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgdGhpcy5ub2RlLmNoaWxkcmVuW2ldLnNldFBvc2l0aW9uKHBvc2l0aW9uW2ldKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByb3RlY3RlZCBvblNob3dNaW5pSnVtcENlbGxMaXN0KCkge1xuICAgICAgICBsZXQgYXJ5ID0gZ2FtZUNvbmZpZy5NSU5JX0dBTUVfSlVNUF9DRUxMX0xJU1Q7XG4gICAgICAgIC8vXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5ub2RlLmNoaWxkcmVuQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgaWYgKGFyeVtpXSA9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLmNoaWxkcmVuW2ldLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5ub2RlLmNoaWxkcmVuW2ldLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgdGhpcy5zaG93Q2VsbERhdGEodGhpcy5ub2RlLmNoaWxkcmVuW2ldLCBhcnlbaV0pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIHNob3dDZWxsRGF0YShub2RlOiBjYy5Ob2RlLCBkYXRhOiBKdW1wTWluaUdhbWVDb25maWcpIHtcbiAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2VsbE1pbmlHYW1lSnVtcCkuc2V0RGF0YShkYXRhKTtcbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19