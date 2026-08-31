
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/gameSetting.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'dca3bvwZTZDu6NsE7YdwpM+', 'gameSetting');
// scripts/O1ModuleRes/control/gameSetting.ts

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
var gameSetting = /** @class */ (function (_super) {
    __extends(gameSetting, _super);
    function gameSetting() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // LIFE-CYCLE CALLBACKS:
        _this.spfArySound = [];
        _this.spfAryVibrate = [];
        _this.spSound = null;
        _this.spVibrate = null;
        return _this;
    }
    gameSetting.prototype.onLoad = function () {
    };
    gameSetting.prototype.start = function () {
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.node.getChildByName('center'), true);
    };
    gameSetting.prototype.onBtnClose = function () {
        var _this = this;
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu').then();
        gameEngine_1.managers().soundMgr.playVibrate();
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.node.getChildByName('center'), false, function () {
            _this.node.destroy();
        });
    };
    gameSetting.prototype.onBtnSwitchSet = function (event, custom) {
        switch (custom) {
            case 'sound': {
                gameEngine_1.managers().soundMgr.setSoundEnabled(!gameEngine_1.managers().soundMgr.isSoundEnabled());
                break;
            }
            case 'vibrate': {
                gameEngine_1.managers().soundMgr.setVibrateEnabled(!gameEngine_1.managers().soundMgr.isVibrateEnabled());
                break;
            }
        }
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu').then();
        gameEngine_1.managers().soundMgr.playVibrate();
    };
    gameSetting.prototype.update = function (dt) {
        this.spSound.spriteFrame = this.spfArySound[Number(gameEngine_1.managers().soundMgr.isSoundEnabled())];
        this.spVibrate.spriteFrame = this.spfAryVibrate[Number(gameEngine_1.managers().soundMgr.isVibrateEnabled())];
    };
    __decorate([
        property({ type: [cc.SpriteFrame], displayName: '音效开关精灵帧' })
    ], gameSetting.prototype, "spfArySound", void 0);
    __decorate([
        property({ type: [cc.SpriteFrame], displayName: '振动开关精灵帧' })
    ], gameSetting.prototype, "spfAryVibrate", void 0);
    __decorate([
        property(cc.Sprite)
    ], gameSetting.prototype, "spSound", void 0);
    __decorate([
        property(cc.Sprite)
    ], gameSetting.prototype, "spVibrate", void 0);
    gameSetting = __decorate([
        ccclass
    ], gameSetting);
    return gameSetting;
}(cc.Component));
exports.default = gameSetting;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXGdhbWVTZXR0aW5nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUFxRTtBQUcvRCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF5QywrQkFBWTtJQUFyRDtRQUFBLHFFQStDQztRQTdDRyx3QkFBd0I7UUFFeEIsaUJBQVcsR0FBcUIsRUFBRSxDQUFDO1FBRW5DLG1CQUFhLEdBQXFCLEVBQUUsQ0FBQztRQUVyQyxhQUFPLEdBQWMsSUFBSSxDQUFDO1FBRTFCLGVBQVMsR0FBYyxJQUFJLENBQUM7O0lBcUNoQyxDQUFDO0lBbkNHLDRCQUFNLEdBQU47SUFFQSxDQUFDO0lBRUQsMkJBQUssR0FBTDtRQUNJLG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsdUJBQXVCLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsUUFBUSxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDaEcsQ0FBQztJQUVELGdDQUFVLEdBQVY7UUFBQSxpQkFNQztRQUxHLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDeEQscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUNsQyxvQkFBTyxFQUFFLENBQUMsZUFBZSxDQUFDLHVCQUF1QixDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxFQUFFLEtBQUssRUFBRTtZQUN6RixLQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1FBQ3hCLENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQUVELG9DQUFjLEdBQWQsVUFBZSxLQUFVLEVBQUUsTUFBYztRQUNyQyxRQUFRLE1BQU0sRUFBRTtZQUNaLEtBQUssT0FBTyxDQUFDLENBQUM7Z0JBQ1YscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxlQUFlLENBQUMsQ0FBQyxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLGNBQWMsRUFBRSxDQUFDLENBQUM7Z0JBQzNFLE1BQU07YUFDVDtZQUNELEtBQUssU0FBUyxDQUFDLENBQUM7Z0JBQ1oscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsZ0JBQWdCLEVBQUUsQ0FBQyxDQUFDO2dCQUMvRSxNQUFNO2FBQ1Q7U0FDSjtRQUNELHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDeEQscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxXQUFXLEVBQUUsQ0FBQztJQUN0QyxDQUFDO0lBRUQsNEJBQU0sR0FBTixVQUFPLEVBQUU7UUFDTCxJQUFJLENBQUMsT0FBTyxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQyxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLGNBQWMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUMxRixJQUFJLENBQUMsU0FBUyxDQUFDLFdBQVcsR0FBRyxJQUFJLENBQUMsYUFBYSxDQUFDLE1BQU0sQ0FBQyxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLGdCQUFnQixFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ3BHLENBQUM7SUExQ0Q7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUUsV0FBVyxFQUFFLFNBQVMsRUFBQyxDQUFDO29EQUN4QjtJQUVuQztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBRSxDQUFDLEVBQUUsQ0FBQyxXQUFXLENBQUMsRUFBRSxXQUFXLEVBQUUsU0FBUyxFQUFDLENBQUM7c0RBQ3RCO0lBRXJDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUM7Z0RBQ007SUFFMUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQztrREFDUTtJQVZYLFdBQVc7UUFEL0IsT0FBTztPQUNhLFdBQVcsQ0ErQy9CO0lBQUQsa0JBQUM7Q0EvQ0QsQUErQ0MsQ0EvQ3dDLEVBQUUsQ0FBQyxTQUFTLEdBK0NwRDtrQkEvQ29CLFdBQVciLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge21hbmFnZXJzLCBtb2R1bGVzLCBzZXJ2aWNlc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHtWSUJSQVRFX1RZUEV9IGZyb20gXCIuLi8uLi9lbmdpbmVzL3NlcnZpY2VzL21pbmlHYW1lQ29udGVudC9taW5pQXBwXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgZ2FtZVNldHRpbmcgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XG4gICAgQHByb3BlcnR5KHt0eXBlOiBbY2MuU3ByaXRlRnJhbWVdLCBkaXNwbGF5TmFtZTogJ+mfs+aViOW8gOWFs+eyvueBteW4pyd9KVxuICAgIHNwZkFyeVNvdW5kOiBjYy5TcHJpdGVGcmFtZVtdID0gW107XG4gICAgQHByb3BlcnR5KHt0eXBlOiBbY2MuU3ByaXRlRnJhbWVdLCBkaXNwbGF5TmFtZTogJ+aMr+WKqOW8gOWFs+eyvueBteW4pyd9KVxuICAgIHNwZkFyeVZpYnJhdGU6IGNjLlNwcml0ZUZyYW1lW10gPSBbXTtcbiAgICBAcHJvcGVydHkoY2MuU3ByaXRlKVxuICAgIHNwU291bmQ6IGNjLlNwcml0ZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLlNwcml0ZSlcbiAgICBzcFZpYnJhdGU6IGNjLlNwcml0ZSA9IG51bGw7XG5cbiAgICBvbkxvYWQoKSB7XG5cbiAgICB9XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoJ2NlbnRlcicpLCB0cnVlKTtcbiAgICB9XG5cbiAgICBvbkJ0bkNsb3NlKCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlWaWJyYXRlKCk7XG4gICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0hpZGVEaWFsb2dBbmltYXRpb24odGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKCdjZW50ZXInKSwgZmFsc2UsICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIG9uQnRuU3dpdGNoU2V0KGV2ZW50OiBhbnksIGN1c3RvbTogc3RyaW5nKSB7XG4gICAgICAgIHN3aXRjaCAoY3VzdG9tKSB7XG4gICAgICAgICAgICBjYXNlICdzb3VuZCc6IHtcbiAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnNldFNvdW5kRW5hYmxlZCghbWFuYWdlcnMoKS5zb3VuZE1nci5pc1NvdW5kRW5hYmxlZCgpKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgJ3ZpYnJhdGUnOiB7XG4gICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5zZXRWaWJyYXRlRW5hYmxlZCghbWFuYWdlcnMoKS5zb3VuZE1nci5pc1ZpYnJhdGVFbmFibGVkKCkpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvYW5OaXUnKS50aGVuKCk7XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVZpYnJhdGUoKTtcbiAgICB9XG5cbiAgICB1cGRhdGUoZHQpIHtcbiAgICAgICAgdGhpcy5zcFNvdW5kLnNwcml0ZUZyYW1lID0gdGhpcy5zcGZBcnlTb3VuZFtOdW1iZXIobWFuYWdlcnMoKS5zb3VuZE1nci5pc1NvdW5kRW5hYmxlZCgpKV07XG4gICAgICAgIHRoaXMuc3BWaWJyYXRlLnNwcml0ZUZyYW1lID0gdGhpcy5zcGZBcnlWaWJyYXRlW051bWJlcihtYW5hZ2VycygpLnNvdW5kTWdyLmlzVmlicmF0ZUVuYWJsZWQoKSldO1xuICAgIH1cbn1cbiJdfQ==