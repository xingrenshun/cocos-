"use strict";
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