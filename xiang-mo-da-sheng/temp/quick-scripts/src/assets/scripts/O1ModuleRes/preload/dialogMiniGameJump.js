"use strict";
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