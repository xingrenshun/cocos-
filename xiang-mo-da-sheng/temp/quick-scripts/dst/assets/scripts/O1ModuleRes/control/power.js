
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/power.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bcdfb/B9UdMhofbCPqxUKQ7', 'power');
// scripts/O1ModuleRes/control/power.ts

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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var data_control_1 = require("../../engines/libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var power = /** @class */ (function (_super) {
    __extends(power, _super);
    function power() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbPower = null;
        _this.lbResetPower = null;
        _this.InfinityPower = null;
        _this.m_MemberTimeKey = "user-membertime";
        return _this;
    }
    power.prototype.start = function () {
        this.onUpdateTimer();
        this.schedule(this.onUpdateTimer.bind(this), 1);
    };
    power.prototype.onUpdateTimer = function () {
        var currPower = gameEngine_1.default.getServices().userSrv.getPower();
        var maxPower = gameEngine_1.default.getServices().userSrv.getMaxPower();
        var resetTime = gameEngine_1.services().userSrv.getPowerResetTimer();
        resetTime = Math.max(0, resetTime);
        // console.info("currPower",currPower,maxPower)
        //体力已满
        if (currPower >= maxPower) {
            this.lbPower.string = "" + currPower;
            //
            this.lbResetPower.string = "";
        }
        else { //体力还有得恢复
            this.lbPower.string = currPower + "/" + maxPower;
            //
            this.lbResetPower.string = data_control_1.default.getTimeFormatClock(resetTime);
            //恢复
            gameEngine_1.services().userSrv.onPowerTimerReset();
        }
        //判断无限体力是否过期
        var dateNow = data_control_1.default.getCurrDateDayString();
        var dateOld = gameEngine_1.default.getServices().userSrv.getInfinityTime();
        if (dateOld) {
            if (dateOld != dateNow) //如果大于24小时
             {
                if (gameEngine_1.default.getServices().userSrv.getInfinityPower()) {
                    gameEngine_1.default.getServices().userSrv.setPower(gameConfig_1.default.MAX_POWER, false, true);
                }
                gameEngine_1.default.getServices().userSrv.setInfinity(0);
                // O1HD.getModules().uiControlModule.showInfinityPower(gameConfig.FIRST_PLAY_INFINITY_PROBABILITY, mainRoot.UIRoot);
            }
        }
        else //如果是第一次进入游戏
         {
            gameEngine_1.default.getServices().userSrv.setInfinity(0);
            // O1HD.getModules().uiControlModule.showInfinityPower(gameConfig.FIRST_PLAY_INFINITY_PROBABILITY, mainRoot.UIRoot);
        }
        var unlockLevelTime = gameEngine_1.default.getServices().userSrv.getLevelAllUnlockTime();
        if (Date.now() - unlockLevelTime > 60 * 60 * 24 * 1000) {
            gameEngine_1.default.getServices().userSrv.setLevelAllUnlockTime();
            gameEngine_1.default.getServices().userSrv.setLevelAllUnlockFlag(false);
            gameEngine_1.default.emit("refrashAll");
        }
    };
    power.prototype.onBtnAddPower = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        gameEngine_1.modules().uiControlModule.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
        // modules().uiControlModule.showUserPropGet(REWARD_TYPE.POWER, gameConfig.ADD_ONCE_POWER, null, () => {
        //     O1HD.getModules().uiControlModule.showInfinityPower(gameConfig.CLICK_POWER_INFINITY_PROBABILITY, mainRoot.UIRoot);
        // });
    };
    power.prototype.update = function (dt) {
    };
    __decorate([
        property(cc.Label)
    ], power.prototype, "lbPower", void 0);
    __decorate([
        property(cc.Label)
    ], power.prototype, "lbResetPower", void 0);
    __decorate([
        property(cc.Prefab)
    ], power.prototype, "InfinityPower", void 0);
    power = __decorate([
        ccclass
    ], power);
    return power;
}(cc.Component));
exports.default = power;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXHBvd2VyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUFpRTtBQUNqRSwrREFBMEQ7QUFDMUQsa0ZBQTZFO0FBQzdFLGdFQUEyRDtBQUVyRCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFtQyx5QkFBWTtJQUEvQztRQUFBLHFFQTJFQztRQXpFRyxhQUFPLEdBQWEsSUFBSSxDQUFDO1FBR3pCLGtCQUFZLEdBQWEsSUFBSSxDQUFDO1FBRzlCLG1CQUFhLEdBQWMsSUFBSSxDQUFDO1FBRWYscUJBQWUsR0FBVyxpQkFBaUIsQ0FBQzs7SUFpRWpFLENBQUM7SUEvRGEscUJBQUssR0FBZjtRQUNJLElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQTtRQUNwQixJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ3BELENBQUM7SUFFRCw2QkFBYSxHQUFiO1FBQ0ksSUFBTSxTQUFTLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLENBQUM7UUFDeEQsSUFBTSxRQUFRLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDMUQsSUFBSSxTQUFTLEdBQUcscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxrQkFBa0IsRUFBRSxDQUFDO1FBQ3hELFNBQVMsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxTQUFTLENBQUMsQ0FBQztRQUNuQywrQ0FBK0M7UUFDL0MsTUFBTTtRQUNOLElBQUksU0FBUyxJQUFJLFFBQVEsRUFBRTtZQUN2QixJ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bW9kdWxlcywgc2VydmljZXN9IGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi8uLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IHtSRVdBUkRfVFlQRX0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvdXNlckNvbnRlbnQvdXNlckludGVyZmFjZVwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vLi4vZW5naW5lcy9saWJzL2RhdGFfY29udHJvbFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHBvd2VyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJQb3dlcjogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiUmVzZXRQb3dlcjogY2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLlByZWZhYilcbiAgICBJbmZpbml0eVBvd2VyOiBjYy5QcmVmYWIgPSBudWxsO1xuXG4gICAgcHJpdmF0ZSByZWFkb25seSBtX01lbWJlclRpbWVLZXk6IHN0cmluZyA9IFwidXNlci1tZW1iZXJ0aW1lXCI7XG5cbiAgICBwcm90ZWN0ZWQgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMub25VcGRhdGVUaW1lcigpXG4gICAgICAgIHRoaXMuc2NoZWR1bGUodGhpcy5vblVwZGF0ZVRpbWVyLmJpbmQodGhpcyksIDEpO1xuICAgIH1cblxuICAgIG9uVXBkYXRlVGltZXIoKSB7XG4gICAgICAgIGNvbnN0IGN1cnJQb3dlciA9IE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCk7XG4gICAgICAgIGNvbnN0IG1heFBvd2VyID0gTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0TWF4UG93ZXIoKTtcbiAgICAgICAgbGV0IHJlc2V0VGltZSA9IHNlcnZpY2VzKCkudXNlclNydi5nZXRQb3dlclJlc2V0VGltZXIoKTtcbiAgICAgICAgcmVzZXRUaW1lID0gTWF0aC5tYXgoMCwgcmVzZXRUaW1lKTtcbiAgICAgICAgLy8gY29uc29sZS5pbmZvKFwiY3VyclBvd2VyXCIsY3VyclBvd2VyLG1heFBvd2VyKVxuICAgICAgICAvL+S9k+WKm+W3sua7oVxuICAgICAgICBpZiAoY3VyclBvd2VyID49IG1heFBvd2VyKSB7XG4gICAgICAgICAgICB0aGlzLmxiUG93ZXIuc3RyaW5nID0gYCR7Y3VyclBvd2VyfWA7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgdGhpcy5sYlJlc2V0UG93ZXIuc3RyaW5nID0gXCJcIlxuICAgICAgICB9IGVsc2Ugey8v5L2T5Yqb6L+Y5pyJ5b6X5oGi5aSNXG4gICAgICAgICAgIFxuICAgICAgICAgICAgdGhpcy5sYlBvd2VyLnN0cmluZyA9IGAke2N1cnJQb3dlcn0vJHttYXhQb3dlcn1gO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMubGJSZXNldFBvd2VyLnN0cmluZyA9IGRhdGFfY29udHJvbC5nZXRUaW1lRm9ybWF0Q2xvY2socmVzZXRUaW1lKTtcbiAgICAgICAgICAgIC8v5oGi5aSNXG4gICAgICAgICAgICBzZXJ2aWNlcygpLnVzZXJTcnYub25Qb3dlclRpbWVyUmVzZXQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8v5Yik5pat5peg6ZmQ5L2T5Yqb5piv5ZCm6L+H5pyfXG4gICAgICAgIGxldCBkYXRlTm93ID0gZGF0YV9jb250cm9sLmdldEN1cnJEYXRlRGF5U3RyaW5nKCk7XG4gICAgICAgIGxldCBkYXRlT2xkID0gTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0SW5maW5pdHlUaW1lKCk7XG4gICAgICAgIGlmIChkYXRlT2xkKSB7XG4gICAgICAgICAgICBpZiAoZGF0ZU9sZCAhPSBkYXRlTm93KS8v5aaC5p6c5aSn5LqOMjTlsI/ml7ZcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBpZiAoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0SW5maW5pdHlQb3dlcigpKSB7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldFBvd2VyKGdhbWVDb25maWcuTUFYX1BPV0VSLCBmYWxzZSwgdHJ1ZSlcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0SW5maW5pdHkoMCk7XG4gICAgICAgICAgICAgICAgLy8gTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dJbmZpbml0eVBvd2VyKGdhbWVDb25maWcuRklSU1RfUExBWV9JTkZJTklUWV9QUk9CQUJJTElUWSwgbWFpblJvb3QuVUlSb290KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlLy/lpoLmnpzmmK/nrKzkuIDmrKHov5vlhaXmuLjmiI9cbiAgICAgICAge1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0SW5maW5pdHkoMCk7XG4gICAgICAgICAgICAvLyBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0luZmluaXR5UG93ZXIoZ2FtZUNvbmZpZy5GSVJTVF9QTEFZX0lORklOSVRZX1BST0JBQklMSVRZLCBtYWluUm9vdC5VSVJvb3QpO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IHVubG9ja0xldmVsVGltZTpudW1iZXIgPSBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRMZXZlbEFsbFVubG9ja1RpbWUoKTtcbiAgICAgICAgaWYoRGF0ZS5ub3coKSAtIHVubG9ja0xldmVsVGltZSA+IDYwKjYwKjI0KjEwMDApe1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0TGV2ZWxBbGxVbmxvY2tUaW1lKCk7XG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRMZXZlbEFsbFVubG9ja0ZsYWcoZmFsc2UpO1xuICAgICAgICAgICAgTzFIRC5lbWl0KFwicmVmcmFzaEFsbFwiKTtcbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgb25CdG5BZGRQb3dlcigpIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dVc2VyUHJvcEdldChSRVdBUkRfVFlQRS5QT1dFUiwgZ2FtZUNvbmZpZy5BRERfT05DRV9QT1dFUik7XG4gICAgICAgIC8vIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd1VzZXJQcm9wR2V0KFJFV0FSRF9UWVBFLlBPV0VSLCBnYW1lQ29uZmlnLkFERF9PTkNFX1BPV0VSLCBudWxsLCAoKSA9PiB7XG4gICAgICAgIC8vICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0luZmluaXR5UG93ZXIoZ2FtZUNvbmZpZy5DTElDS19QT1dFUl9JTkZJTklUWV9QUk9CQUJJTElUWSwgbWFpblJvb3QuVUlSb290KTtcbiAgICAgICAgLy8gfSk7XG4gICAgfVxuXG5cbiAgICB1cGRhdGUoZHQpIHtcbiAgICB9XG59XG4iXX0=