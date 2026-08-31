
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/res/infinitypower.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a27447LHA5Kz6caGFilUah5', 'infinitypower');
// scripts/res/infinitypower.ts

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
var gameEngine_1 = require("../engines/gameEngine");
var userInterface_1 = require("../engines/services/userContent/userInterface");
var gameConfig_1 = require("../engines/configs/gameConfig");
var data_control_1 = require("../engines/libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var InfinityPower = /** @class */ (function (_super) {
    __extends(InfinityPower, _super);
    function InfinityPower() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.detail = null;
        _this.looktimeLabel = null;
        _this.lbMessageExplain = null;
        _this.showInfoLabel = null;
        _this.RewardView = null;
        _this.Reward = null;
        return _this;
        // update (dt) {}
    }
    InfinityPower_1 = InfinityPower;
    InfinityPower.prototype.onLoad = function () {
        this.UpdateLookLabel();
        this.node.zIndex = cc.macro.MAX_ZINDEX;
    };
    InfinityPower.prototype.start = function () {
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.detail, true);
        this.showInfoLabel.string = "\u6B23\u8D4F" + gameConfig_1.default.INFINTY_VIDEO_TIME + "\u6B21\u89C6\u9891\u83B7\u53D6" + data_control_1.default.MinusToHours(gameConfig_1.default.INFINITY_POWER_VIDEO_HAND_TIME) + "\u65E0\u9650\u4F53\u529B"; //this.lbMessageExplain.string.replace(/#/g, `${gameConfig.INFINITY_POWER_VIDEO_COUNT}`);
    };
    InfinityPower.prototype.OnNoLookBtn = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        this.onClose();
    };
    InfinityPower.prototype.OnLookBtn = function () {
        var _this = this;
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        if (InfinityPower_1.lookedTimes < gameConfig_1.default.INFINTY_VIDEO_TIME) {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                InfinityPower_1.lookedTimes++;
                _this.UpdateLookLabel();
                if (InfinityPower_1.lookedTimes == gameConfig_1.default.INFINTY_VIDEO_TIME) {
                    //进入无限体力模式
                    gameEngine_1.default.getServices().userSrv.setPower(999, true, true);
                    // O1HD.getServices().localStorageSrv.setStorage(this.InfinityModel, 1)
                    gameEngine_1.default.getModules().uiControlModule.showGetRewarded(userInterface_1.REWARD_TYPE.POWER, 999, '获得体力');
                    _this.onClose();
                }
            }, function () {
            }, null, '解锁无限体力');
        }
    };
    InfinityPower.prototype.onClose = function () {
        var _this = this;
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.detail, false, function () {
            _this.node.destroy();
        });
    };
    InfinityPower.prototype.UpdateLookLabel = function () {
        if (this.looktimeLabel) {
            this.looktimeLabel.string = "(" + InfinityPower_1.lookedTimes.toString() + "/" + gameConfig_1.default.INFINTY_VIDEO_TIME + ")";
        }
    };
    var InfinityPower_1;
    // LIFE-CYCLE CALLBACKS:
    InfinityPower.lookedTimes = 0;
    __decorate([
        property(cc.Node)
    ], InfinityPower.prototype, "detail", void 0);
    __decorate([
        property(cc.Label)
    ], InfinityPower.prototype, "looktimeLabel", void 0);
    __decorate([
        property(cc.Label)
    ], InfinityPower.prototype, "lbMessageExplain", void 0);
    __decorate([
        property({ type: cc.Label, displayName: "获取信息展示" })
    ], InfinityPower.prototype, "showInfoLabel", void 0);
    __decorate([
        property(cc.Prefab)
    ], InfinityPower.prototype, "RewardView", void 0);
    __decorate([
        property(cc.Node)
    ], InfinityPower.prototype, "Reward", void 0);
    InfinityPower = InfinityPower_1 = __decorate([
        ccclass
    ], InfinityPower);
    return InfinityPower;
}(cc.Component));
exports.default = InfinityPower;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xccmVzXFxpbmZpbml0eXBvd2VyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9EQUFvRDtBQUNwRCwrRUFBMEU7QUFDMUUsNERBQXVEO0FBQ3ZELDZEQUF3RDtBQUVsRCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQTBFQztRQXZFRyxZQUFNLEdBQVksSUFBSSxDQUFDO1FBR3ZCLG1CQUFhLEdBQWEsSUFBSSxDQUFDO1FBRy9CLHNCQUFnQixHQUFhLElBQUksQ0FBQztRQUcxQixtQkFBYSxHQUFjLElBQUksQ0FBQztRQUd4QyxnQkFBVSxHQUFjLElBQUksQ0FBQztRQUc3QixZQUFNLEdBQVksSUFBSSxDQUFDOztRQXVEdkIsaUJBQWlCO0lBQ3JCLENBQUM7c0JBMUVvQixhQUFhO0lBd0I5Qiw4QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFBO1FBQ3RCLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsVUFBVSxDQUFDO0lBQzNDLENBQUM7SUFFUyw2QkFBSyxHQUFmO1FBQ0ksb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyx1QkFBdUIsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksQ0FBQyxDQUFDO1FBQ3JFLElBQUksQ0FBQyxhQUFhLENBQUMsTUFBTSxHQUFFLGlCQUFLLG9CQUFVLENBQUMsa0JBQWtCLHNDQUFRLHNCQUFZLENBQUMsWUFBWSxDQUFDLG9CQUFVLENBQUMsOEJBQThCLENBQUMsNkJBQU0sQ0FBQyxDQUFDLHlGQUF5RjtJQUM5TyxDQUFDO0lBRUQsbUNBQVcsR0FBWDtRQUNJLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQ2hFLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztJQUVuQixDQUFDO0lBRUQsaUNBQVMsR0FBVDtRQUFBLGlCQW1CQztRQWxCRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUNoRSxJQUFJLGVBQWEsQ0FBQyxXQUFXLEdBQUcsb0JBQVUsQ0FBQyxrQkFBa0IsRUFBRTtZQUMzRCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLGtCQUFrQixDQUFDO2dCQUM5RCxlQUFhLENBQUMsV0FBVyxFQUFFLENBQUE7Z0JBQzNCLEtBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQTtnQkFDdEIsSUFBSSxlQUFhLENBQUMsV0FBVyxJQUFJLG9CQUFVLENBQUMsa0JBQWtCLEVBQUU7b0JBQzVELFVBQVU7b0JBQ1Ysb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLEdBQUcsRUFBRSxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUE7b0JBQ3BELHVFQUF1RTtvQkFDdkUsb0JBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQyxlQUFlLENBQUMsZUFBZSxDQUFDLDJCQUFXLENBQUMsS0FBSyxFQUFFLEdBQUcsRUFBRSxNQUFNLENBQUMsQ0FBQztvQkFDbEYsS0FBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO2lCQUNsQjtZQUNMLENBQUMsRUFBRTtZQUNILENBQUMsRUFDRCxJQUFJLEVBQ0osUUFBUSxDQUNYLENBQUE7U0FDSjtJQUNMLENBQUM7SUFFRCwrQkFBTyxHQUFQO1FBQUEsaUJBSUM7UUFIRyxvQkFBTyxFQUFFLENBQUMsZUFBZSxDQUFDLHVCQUF1QixDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsS0FBSyxFQUFFO1lBQ2xFLEtBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDeEIsQ0FBQyxDQUFDLENBQUE7SUFDTixDQUFDO0lBRUQsdUNBQWUsR0FBZjtRQUNJLElBQUksSUFBSSxDQUFDLGFBQWEsRUFBRTtZQUNwQixJQUFJLENBQUMsYUFBYSxDQUFDLE1BQU0sR0FBRyxNQUFJLGVBQWEsQ0FBQyxXQUFXLENBQUMsUUFBUSxFQUFFLFNBQUksb0JBQVUsQ0FBQyxrQkFBa0IsTUFBRyxDQUFDO1NBQzVHO0lBQ0wsQ0FBQzs7SUFuREQsd0JBQXdCO0lBRVQseUJBQVcsR0FBVyxDQUFDLENBQUE7SUFuQnRDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUM7aURBQ0s7SUFHdkI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzt3REFDWTtJQUcvQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDOzJEQUNlO0lBR2xDO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsV0FBVyxFQUFDLFFBQVEsRUFBQyxDQUFDO3dEQUNQO0lBR3hDO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUM7cURBQ1M7SUFHN0I7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQztpREFDSztJQWxCTixhQUFhO1FBRGpDLE9BQU87T0FDYSxhQUFhLENBMEVqQztJQUFELG9CQUFDO0NBMUVELEFBMEVDLENBMUUwQyxFQUFFLENBQUMsU0FBUyxHQTBFdEQ7a0JBMUVvQixhQUFhIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IE8xSEQsIHttb2R1bGVzfSBmcm9tIFwiLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQge1JFV0FSRF9UWVBFfSBmcm9tIFwiLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgZ2FtZUNvbmZpZyBmcm9tIFwiLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uL2VuZ2luZXMvbGlicy9kYXRhX2NvbnRyb2xcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbmZpbml0eVBvd2VyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIGRldGFpbDogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbG9va3RpbWVMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiTWVzc2FnZUV4cGxhaW46IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCxkaXNwbGF5TmFtZTpcIuiOt+WPluS/oeaBr+WxleekulwifSlcbiAgICBwcml2YXRlIHNob3dJbmZvTGFiZWwgOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuUHJlZmFiKVxuICAgIFJld2FyZFZpZXc6IGNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBSZXdhcmQ6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XG5cbiAgICBwcml2YXRlIHN0YXRpYyBsb29rZWRUaW1lczogbnVtYmVyID0gMFxuXG4gICAgb25Mb2FkKCkge1xuICAgICAgICB0aGlzLlVwZGF0ZUxvb2tMYWJlbCgpXG4gICAgICAgIHRoaXMubm9kZS56SW5kZXggPSBjYy5tYWNyby5NQVhfWklOREVYO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLmRldGFpbCwgdHJ1ZSk7XG4gICAgICAgIHRoaXMuc2hvd0luZm9MYWJlbC5zdHJpbmcgPWDmrKPotY8ke2dhbWVDb25maWcuSU5GSU5UWV9WSURFT19USU1FfeasoeinhumikeiOt+WPliR7ZGF0YV9jb250cm9sLk1pbnVzVG9Ib3VycyhnYW1lQ29uZmlnLklORklOSVRZX1BPV0VSX1ZJREVPX0hBTkRfVElNRSl95peg6ZmQ5L2T5YqbYDsgLy90aGlzLmxiTWVzc2FnZUV4cGxhaW4uc3RyaW5nLnJlcGxhY2UoLyMvZywgYCR7Z2FtZUNvbmZpZy5JTkZJTklUWV9QT1dFUl9WSURFT19DT1VOVH1gKTtcbiAgICB9XG5cbiAgICBPbk5vTG9va0J0bigpIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICB0aGlzLm9uQ2xvc2UoKTtcblxuICAgIH1cblxuICAgIE9uTG9va0J0bigpIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICBpZiAoSW5maW5pdHlQb3dlci5sb29rZWRUaW1lcyA8IGdhbWVDb25maWcuSU5GSU5UWV9WSURFT19USU1FKSB7XG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5sb2FkQW5kU2hvd1ZpZGVvQWQoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBJbmZpbml0eVBvd2VyLmxvb2tlZFRpbWVzKytcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5VcGRhdGVMb29rTGFiZWwoKVxuICAgICAgICAgICAgICAgICAgICBpZiAoSW5maW5pdHlQb3dlci5sb29rZWRUaW1lcyA9PSBnYW1lQ29uZmlnLklORklOVFlfVklERU9fVElNRSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgLy/ov5vlhaXml6DpmZDkvZPlipvmqKHlvI9cbiAgICAgICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldFBvd2VyKDk5OSwgdHJ1ZSwgdHJ1ZSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZSh0aGlzLkluZmluaXR5TW9kZWwsIDEpXG4gICAgICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0dldFJld2FyZGVkKFJFV0FSRF9UWVBFLlBPV0VSLCA5OTksICfojrflvpfkvZPlipsnKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMub25DbG9zZSgpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgICAgICAn6Kej6ZSB5peg6ZmQ5L2T5YqbJ1xuICAgICAgICAgICAgKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25DbG9zZSgpIHtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLmRldGFpbCwgZmFsc2UsICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgVXBkYXRlTG9va0xhYmVsKCkge1xuICAgICAgICBpZiAodGhpcy5sb29rdGltZUxhYmVsKSB7XG4gICAgICAgICAgICB0aGlzLmxvb2t0aW1lTGFiZWwuc3RyaW5nID0gYCgke0luZmluaXR5UG93ZXIubG9va2VkVGltZXMudG9TdHJpbmcoKX0vJHtnYW1lQ29uZmlnLklORklOVFlfVklERU9fVElNRX0pYDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=