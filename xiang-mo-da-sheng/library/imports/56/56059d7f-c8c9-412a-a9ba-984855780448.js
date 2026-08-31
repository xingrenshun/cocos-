"use strict";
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