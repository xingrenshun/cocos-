
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/videoBtn.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFx2aWRlb0J0bi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1REFBNEM7QUFFdEMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBc0MsNEJBQVk7SUFBbEQ7UUFBQSxxRUF1Q0M7UUFyQ0csZ0JBQVUsR0FBYSxJQUFJLENBQUM7O0lBcUNoQyxDQUFDO2lCQXZDb0IsUUFBUTtJQVF6Qix5QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDO1FBQ2xCLElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsTUFBTSxDQUFDLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUMvRSxDQUFDO0lBRUQsNkJBQVUsR0FBVjtRQUNJLElBQUcsQ0FBQyxVQUFRLENBQUMsUUFBUSxFQUFDO1lBQ2xCLG9CQUFJLENBQUMsVUFBVSxFQUFFLENBQUMsZUFBZSxDQUFDLGNBQWMsRUFBRSxDQUFDLElBQUksQ0FBQyxrQkFBa0IsRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLFVBQUMsR0FBRyxFQUFDLEdBQWtCO2dCQUM3RyxJQUFHLEdBQUcsRUFBQztvQkFDSCxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO29CQUNqQixPQUFPO2lCQUNWO2dCQUNELFVBQVEsQ0FBQyxRQUFRLEdBQUcsR0FBRyxDQUFDO1lBQzVCLENBQUMsQ0FBQyxDQUFDO1NBQ047UUFDRCxJQUFHLENBQUMsVUFBUSxDQUFDLFFBQVEsRUFBQztZQUNsQixvQkFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDLGVBQWUsQ0FBQyxjQUFjLEVBQUUsQ0FBQyxJQUFJLENBQUMsdUJBQXVCLEVBQUMsRUFBRSxDQUFDLFdBQVcsRUFBQyxVQUFDLEdBQUcsRUFBQyxHQUFrQjtnQkFDbEgsSUFBRyxHQUFHLEVBQUM7b0JBQ0gsT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQztvQkFDakIsT0FBTztpQkFDVjtnQkFDRCxVQUFRLENBQUMsU0FBUyxHQUFHLEdBQUcsQ0FBQztZQUM3QixDQUFDLENBQUMsQ0FBQztTQUNOO0lBQ0wsQ0FBQztJQUVELHlCQUFNLEdBQU4sVUFBTyxFQUFVO1FBQ2IsSUFBSSxJQUFJLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLENBQUM7UUFDakQsSUFBSSxDQUFDLFVBQVUsQ0FBQyxXQUFXLEdBQUcsSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsVUFBUSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsVUFBUSxDQUFDLFNBQVMsQ0FBQztJQUNwRixDQUFDOztJQWpDTSxpQkFBUSxHQUFrQixJQUFJLENBQUM7SUFFL0Isa0JBQVMsR0FBa0IsSUFBSSxDQUFDO0lBTnRCLFFBQVE7UUFENUIsT0FBTztPQUNhLFFBQVEsQ0F1QzVCO0lBQUQsZUFBQztDQXZDRCxBQXVDQyxDQXZDcUMsRUFBRSxDQUFDLFNBQVMsR0F1Q2pEO2tCQXZDb0IsUUFBUSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyB2aWRlb0J0biBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBpY29uU3ByaXRlOmNjLlNwcml0ZSA9IG51bGw7XG5cbiAgICBzdGF0aWMgY29pbkljb246Y2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuXG4gICAgc3RhdGljIHZpZGVvSWNvbjpjYy5TcHJpdGVGcmFtZSA9IG51bGw7XG5cbiAgICBvbkxvYWQoKXtcbiAgICAgICAgdGhpcy5sb2FkU3ByaXRlKCk7XG4gICAgICAgIHRoaXMuaWNvblNwcml0ZSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImljb25cIikuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgfVxuXG4gICAgbG9hZFNwcml0ZSgpe1xuICAgICAgICBpZighdmlkZW9CdG4uY29pbkljb24pe1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmdldEZyYW1lQnVuZGxlKCkubG9hZChgcHVibGljL2ltYWdlL21hZGAsY2MuU3ByaXRlRnJhbWUsKGVycixzcHI6Y2MuU3ByaXRlRnJhbWUpPT57XG4gICAgICAgICAgICAgICAgaWYoZXJyKXtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB2aWRlb0J0bi5jb2luSWNvbiA9IHNwcjtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGlmKCF2aWRlb0J0bi5jb2luSWNvbil7XG4gICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuZ2V0RnJhbWVCdW5kbGUoKS5sb2FkKGBwdWJsaWMvaW1hZ2UvdmlkZW9SZWRgLGNjLlNwcml0ZUZyYW1lLChlcnIsc3ByOmNjLlNwcml0ZUZyYW1lKT0+e1xuICAgICAgICAgICAgICAgIGlmKGVycil7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGVycik7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdmlkZW9CdG4udmlkZW9JY29uID0gc3ByO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgXG4gICAgdXBkYXRlKGR0OiBudW1iZXIpe1xuICAgICAgICBsZXQgY29pbiA9IE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldENvaW5zKCk7XG4gICAgICAgIHRoaXMuaWNvblNwcml0ZS5zcHJpdGVGcmFtZSA9IGNvaW4gPiAwID8gdmlkZW9CdG4uY29pbkljb24gOiB2aWRlb0J0bi52aWRlb0ljb247XG4gICAgfVxuXG59XG4iXX0=