"use strict";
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