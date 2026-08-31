"use strict";
cc._RF.push(module, 'e71d5xGI5FO/49dqAk3rDDp', 'cellMiniGameJump');
// scripts/O1ModuleRes/public/cellMiniGameJump.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var cellMiniGameJump = /** @class */ (function (_super) {
    __extends(cellMiniGameJump, _super);
    function cellMiniGameJump() {
        // LIFE-CYCLE CALLBACKS:
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_data = null;
        return _this;
        // update (dt) {}
    }
    // onLoad () {}
    cellMiniGameJump.prototype.start = function () {
        this.initView();
    };
    cellMiniGameJump.prototype.setData = function (data) {
        this.m_data = data;
    };
    cellMiniGameJump.prototype.initView = function () {
        var data = this.m_data;
        this.node.getChildByName('name').getComponent(cc.Label).string = data.name;
        var sp = this.node.getChildByName('icon').getComponent(cc.Sprite);
        gameEngine_1.default.getServices().ossSrv.showOssPathMiniGameJumpIcon(data.iconId, sp);
        this.node.on('click', function () {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().navigateToMiniGame(data.appId);
        });
    };
    cellMiniGameJump = __decorate([
        ccclass
    ], cellMiniGameJump);
    return cellMiniGameJump;
}(cc.Component));
exports.default = cellMiniGameJump;

cc._RF.pop();