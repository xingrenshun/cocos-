"use strict";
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