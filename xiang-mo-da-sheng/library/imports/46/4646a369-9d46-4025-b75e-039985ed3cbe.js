"use strict";
cc._RF.push(module, '4646aNpnUZAJbdeA5mF7Ty+', 'videoBtn');
// scripts/Game/Obj/videoBtn.ts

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
var videoBtn = /** @class */ (function (_super) {
    __extends(videoBtn, _super);
    function videoBtn() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.iconSprite = null;
        return _this;
    }
    videoBtn_1 = videoBtn;
    videoBtn.prototype.onLoad = function () {
        this.loadSprite();
        this.iconSprite = this.node.getChildByName("icon").getComponent(cc.Sprite);
    };
    videoBtn.prototype.loadSprite = function () {
        if (!videoBtn_1.coinIcon) {
            gameEngine_1.default.getModules().uiControlModule.getFrameBundle().load("public/image/mad", cc.SpriteFrame, function (err, spr) {
                if (err) {
                    console.log(err);
                    return;
                }
                videoBtn_1.coinIcon = spr;
            });
        }
        if (!videoBtn_1.coinIcon) {
            gameEngine_1.default.getModules().uiControlModule.getFrameBundle().load("public/image/videoRed", cc.SpriteFrame, function (err, spr) {
                if (err) {
                    console.log(err);
                    return;
                }
                videoBtn_1.videoIcon = spr;
            });
        }
    };
    videoBtn.prototype.update = function (dt) {
        var coin = gameEngine_1.default.getServices().userSrv.getCoins();
        this.iconSprite.spriteFrame = coin > 0 ? videoBtn_1.coinIcon : videoBtn_1.videoIcon;
    };
    var videoBtn_1;
    videoBtn.coinIcon = null;
    videoBtn.videoIcon = null;
    videoBtn = videoBtn_1 = __decorate([
        ccclass
    ], videoBtn);
    return videoBtn;
}(cc.Component));
exports.default = videoBtn;

cc._RF.pop();