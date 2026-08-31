
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/DragonBtn.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1f934ATQ11O/Z8lOuv86WQc', 'DragonBtn');
// scripts/Game/Obj/DragonBtn.ts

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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var gameEngine_1 = require("../../engines/gameEngine");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var Const_1 = require("../Const");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var NewClass = /** @class */ (function (_super) {
    __extends(NewClass, _super);
    function NewClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_mode = gameMode_json_1.GAME_MODE.CALLDRAGON;
        _this.AdProgress = null;
        _this.AdIcon = null;
        return _this;
    }
    NewClass.prototype.onLoad = function () {
        this.RefreshInfo();
    };
    NewClass.prototype.OnEnterBtn = function () {
        var _this = this;
        gameEngine_1.managers().soundMgr.playSound("mainSound/anNiu");
        var mode = gameMode_json_1.GAME_MODE.CALLDRAGON;
        if (gameEngine_1.services().userSrv.getPower() - gameConfig_1.default.MODE_POWER[mode] < 0) {
            gameEngine_1.modules().uiControlModule.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
            return;
        }
        // console.log("包名");
        var completeFun = function () {
            gameEngine_1.default.getManagers().gameMgr.selectMode(gameMode_json_1.GAME_MODE.CALLDRAGON);
        };
        if (!gameEngine_1.services().userSrv.getModeUnlocked(this.m_mode)) {
            gameEngine_1.services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                gameEngine_1.services().userSrv.addModeAdCount(_this.m_mode);
            }, function (e) {
                console.error(e);
            }, function () {
                if (gameEngine_1.services().userSrv.getModeAdCount(_this.m_mode) >= gameConfig_1.default.MODE_VIDEO_COUNT[_this.m_mode]) {
                    gameEngine_1.services().userSrv.UnlockMode(_this.m_mode);
                    completeFun();
                }
                _this.RefreshInfo();
            }, "\u770B\u5E7F\u544A\u89E3\u9501" + Const_1.MODE_NAME_MAP[this.m_mode]);
            return;
        }
        completeFun();
    };
    NewClass.prototype.RefreshInfo = function () {
        // console.log("刷新模式按钮",this.m_mode,services().userSrv.getModeAdCount(this.m_mode));
        this.AdProgress.node.active = !gameEngine_1.services().userSrv.getModeUnlocked(this.m_mode);
        this.AdProgress.string = gameEngine_1.services().userSrv.getModeAdCount(this.m_mode) + ":" + gameConfig_1.default.MODE_VIDEO_COUNT[this.m_mode];
        this.AdIcon.active = !gameEngine_1.services().userSrv.getModeUnlocked(this.m_mode);
        // if(this.levelProgress){
        //     this.levelProgress.string = `${mainRoot.LevelSystem.GetFarLevel(this.m_mode)}:${mainRoot.LevelSystem.GetMaxLevel(this.m_mode)}`;
        // }
    };
    __decorate([
        property({ type: cc.Label, displayName: "广告进度" })
    ], NewClass.prototype, "AdProgress", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "广告图标" })
    ], NewClass.prototype, "AdIcon", void 0);
    NewClass = __decorate([
        ccclass
    ], NewClass);
    return NewClass;
}(cc.Component));
exports.default = NewClass;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxEcmFnb25CdG4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9CQUFvQjtBQUNwQix3RUFBd0U7QUFDeEUsbUJBQW1CO0FBQ25CLGtGQUFrRjtBQUNsRiw4QkFBOEI7QUFDOUIsa0ZBQWtGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFbEYsK0RBQTBEO0FBQzFELHVEQUE2RTtBQUM3RSxrRkFBNkU7QUFDN0Usa0ZBQStFO0FBQy9FLGtDQUF5QztBQUluQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFzQyw0QkFBWTtJQUFsRDtRQUFBLHFFQXFEQztRQW5EVyxZQUFNLEdBQVkseUJBQVMsQ0FBQyxVQUFVLENBQUM7UUFHdkMsZ0JBQVUsR0FBYyxJQUFJLENBQUM7UUFFN0IsWUFBTSxHQUFhLElBQUksQ0FBQzs7SUE4Q3BDLENBQUM7SUE1Q2EseUJBQU0sR0FBaEI7UUFDSSxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVELDZCQUFVLEdBQVY7UUFBQSxpQkE0QkM7UUEzQkcscUJBQVEsRUFBRSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsaUJBQWlCLENBQUMsQ0FBQztRQUNqRCxJQUFNLElBQUksR0FBRyx5QkFBUyxDQUFDLFVBQVUsQ0FBQztRQUNsQyxJQUFHLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLEdBQUMsb0JBQVUsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLEdBQUMsQ0FBQyxFQUFDO1lBQzNELG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsZUFBZSxDQUFDLDJCQUFXLENBQUMsS0FBSyxFQUFDLG9CQUFVLENBQUMsY0FBYyxDQUFDLENBQUM7WUFDdkYsT0FBTztTQUNWO1FBQ0QscUJBQXFCO1FBRXJCLElBQUksV0FBVyxHQUFHO1lBQ1Ysb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLHlCQUFTLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDaEUsQ0FBQyxDQUFDO1FBRU4sSUFBRyxDQUFDLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsRUFBQztZQUNoRCxxQkFBUSxFQUFFLENBQUMsV0FBVyxDQUFDLGlCQUFpQixFQUFFLENBQUMsa0JBQWtCLENBQUM7Z0JBQzFELHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsY0FBYyxDQUFDLEtBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUNuRCxDQUFDLEVBQUMsVUFBQyxDQUFDO2dCQUNBLE9BQU8sQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDckIsQ0FBQyxFQUFDO2dCQUNFLElBQUcscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxjQUFjLENBQUMsS0FBSSxDQUFDLE1BQU0sQ0FBQyxJQUFFLG9CQUFVLENBQUMsZ0JBQWdCLENBQUMsS0FBSSxDQUFDLE1BQU0sQ0FBQyxFQUFDO29CQUN4RixxQkFBUSxFQUFFLENBQUMsT0FBTyxDQUFDLFVBQVUsQ0FBQyxLQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7b0JBQzNDLFdBQVcsRUFBRSxDQUFDO2lCQUNqQjtnQkFDRCxLQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7WUFDdkIsQ0FBQyxFQUFDLG1DQUFRLHFCQUFhLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBRyxDQUFDLENBQUM7WUFDeEMsT0FBTztTQUNWO1FBQ0QsV0FBVyxFQUFFLENBQUM7SUFDbEIsQ0FBQztJQUVELDhCQUFXLEdBQVg7UUFDSSxvRkFBb0Y7UUFDcEYsSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLENBQUMscUJBQVEsRUFBRSxDQUFDLE9BQU8sQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQy9FLElBQUksQ0FBQyxVQUFVLENBQUMsTUFBTSxHQUFNLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsU0FBSSxvQkFBVSxDQUFDLGdCQUFnQixDQUFDLElBQUksQ0FBQyxNQUFNLENBQUcsQ0FBQztRQUN6SCxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sR0FBRyxDQUFDLHFCQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUN0RSwwQkFBMEI7UUFDMUIsdUlBQXVJO1FBQ3ZJLElBQUk7SUFDUixDQUFDO0lBOUNEO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsV0FBVyxFQUFDLE1BQU0sRUFBQyxDQUFDO2dEQUNSO0lBRXJDO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsV0FBVyxFQUFDLE1BQU0sRUFBQyxDQUFDOzRDQUNaO0lBUGYsUUFBUTtRQUQ1QixPQUFPO09BQ2EsUUFBUSxDQXFENUI7SUFBRCxlQUFDO0NBckRELEFBcURDLENBckRxQyxFQUFFLENBQUMsU0FBUyxHQXFEakQ7a0JBckRvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gTGVhcm4gVHlwZVNjcmlwdDpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL3R5cGVzY3JpcHQuaHRtbFxuLy8gTGVhcm4gQXR0cmlidXRlOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvcmVmZXJlbmNlL2F0dHJpYnV0ZXMuaHRtbFxuLy8gTGVhcm4gbGlmZS1jeWNsZSBjYWxsYmFja3M6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy9saWZlLWN5Y2xlLWNhbGxiYWNrcy5odG1sXG5cbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi8uLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMsIHNlcnZpY2VzLCBtb2R1bGVzIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgeyBNT0RFX05BTUVfTUFQIH0gZnJvbSBcIi4uL0NvbnN0XCI7XG5pbXBvcnQgeyBQQUdFIH0gZnJvbSBcIi4uL0VudW1cIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vTWFpblJvb3RcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBOZXdDbGFzcyBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBwcml2YXRlIG1fbW9kZSA6IG51bWJlciA9IEdBTUVfTU9ERS5DQUxMRFJBR09OO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLGRpc3BsYXlOYW1lOlwi5bm/5ZGK6L+b5bqmXCJ9KVxuICAgIHByaXZhdGUgQWRQcm9ncmVzcyA6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSxkaXNwbGF5TmFtZTpcIuW5v+WRiuWbvuagh1wifSlcbiAgICBwcml2YXRlIEFkSWNvbiA6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgcHJvdGVjdGVkIG9uTG9hZCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5SZWZyZXNoSW5mbygpO1xuICAgIH1cblxuICAgIE9uRW50ZXJCdG4oKXtcbiAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7XG4gICAgICAgIGNvbnN0IG1vZGUgPSBHQU1FX01PREUuQ0FMTERSQUdPTjtcbiAgICAgICAgaWYoc2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCktZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW21vZGVdPDApe1xuICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93VXNlclByb3BHZXQoUkVXQVJEX1RZUEUuUE9XRVIsZ2FtZUNvbmZpZy5BRERfT05DRV9QT1dFUik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy8gY29uc29sZS5sb2coXCLljIXlkI1cIik7XG5cbiAgICAgICAgbGV0IGNvbXBsZXRlRnVuID0gKCk9PntcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuZ2FtZU1nci5zZWxlY3RNb2RlKEdBTUVfTU9ERS5DQUxMRFJBR09OKTtcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgaWYoIXNlcnZpY2VzKCkudXNlclNydi5nZXRNb2RlVW5sb2NrZWQodGhpcy5tX21vZGUpKXtcbiAgICAgICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5sb2FkQW5kU2hvd1ZpZGVvQWQoKCk9PntcbiAgICAgICAgICAgICAgICBzZXJ2aWNlcygpLnVzZXJTcnYuYWRkTW9kZUFkQ291bnQodGhpcy5tX21vZGUpO1xuICAgICAgICAgICAgfSwoZSk9PntcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKGUpO1xuICAgICAgICAgICAgfSwoKT0+e1xuICAgICAgICAgICAgICAgIGlmKHNlcnZpY2VzKCkudXNlclNydi5nZXRNb2RlQWRDb3VudCh0aGlzLm1fbW9kZSk+PWdhbWVDb25maWcuTU9ERV9WSURFT19DT1VOVFt0aGlzLm1fbW9kZV0pe1xuICAgICAgICAgICAgICAgICAgICBzZXJ2aWNlcygpLnVzZXJTcnYuVW5sb2NrTW9kZSh0aGlzLm1fbW9kZSk7XG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlRnVuKCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMuUmVmcmVzaEluZm8oKTtcbiAgICAgICAgICAgIH0sYOeci+W5v+WRiuino+mUgSR7TU9ERV9OQU1FX01BUFt0aGlzLm1fbW9kZV19YCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgY29tcGxldGVGdW4oKTtcbiAgICB9XG4gICAgXG4gICAgUmVmcmVzaEluZm8oKXtcbiAgICAgICAgLy8gY29uc29sZS5sb2coXCLliLfmlrDmqKHlvI/mjInpkq5cIix0aGlzLm1fbW9kZSxzZXJ2aWNlcygpLnVzZXJTcnYuZ2V0TW9kZUFkQ291bnQodGhpcy5tX21vZGUpKTtcbiAgICAgICAgdGhpcy5BZFByb2dyZXNzLm5vZGUuYWN0aXZlID0gIXNlcnZpY2VzKCkudXNlclNydi5nZXRNb2RlVW5sb2NrZWQodGhpcy5tX21vZGUpO1xuICAgICAgICB0aGlzLkFkUHJvZ3Jlc3Muc3RyaW5nID0gYCR7c2VydmljZXMoKS51c2VyU3J2LmdldE1vZGVBZENvdW50KHRoaXMubV9tb2RlKX06JHtnYW1lQ29uZmlnLk1PREVfVklERU9fQ09VTlRbdGhpcy5tX21vZGVdfWA7XG4gICAgICAgIHRoaXMuQWRJY29uLmFjdGl2ZSA9ICFzZXJ2aWNlcygpLnVzZXJTcnYuZ2V0TW9kZVVubG9ja2VkKHRoaXMubV9tb2RlKTtcbiAgICAgICAgLy8gaWYodGhpcy5sZXZlbFByb2dyZXNzKXtcbiAgICAgICAgLy8gICAgIHRoaXMubGV2ZWxQcm9ncmVzcy5zdHJpbmcgPSBgJHttYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRGYXJMZXZlbCh0aGlzLm1fbW9kZSl9OiR7bWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0TWF4TGV2ZWwodGhpcy5tX21vZGUpfWA7XG4gICAgICAgIC8vIH1cbiAgICB9XG5cbn1cbiJdfQ==