
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/hall.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3479d0y2TtLFom7ScGAqe3j', 'hall');
// scripts/scenes/hall.ts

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
var gameConfig_1 = require("../engines/configs/gameConfig");
var gameEngine_1 = require("../engines/gameEngine");
var gameMode_json_1 = require("../engines/managers/gameContent/gameMode_json");
var userInterface_1 = require("../engines/services/userContent/userInterface");
var Enum_1 = require("../Game/Enum");
var MainRoot_1 = require("../Game/MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var hall = /** @class */ (function (_super) {
    __extends(hall, _super);
    function hall() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isClickMenu = false;
        return _this;
    }
    hall.prototype.onLoad = function () {
        // console.log('<hall> 场景', cc.sys.platform);;
        gameEngine_1.managers().soundMgr.playMusic("mainSound/bgm");
        gameEngine_1.services().miniGameSrv.getAppApiInstance().gameRecordStop();
        gameEngine_1.default.getServices().userSrv.setCoins(0, false);
        // if(!O1HD.getServices().miniGameSrv.getAppApiInstance().isProduction()){
        //     O1HD.getServices().userSrv.setCoins(999,false);
        // }
        // if(O1HD.getServices().userSrv.getFirstLogin() != "1"){
        //     // 打开每日送免广告币
        //     O1HD.getServices().userSrv.setFirstLogin(1);
        //     mainRoot.UISystem.OpenPage(PAGE.DAILYBONUSPAGE);
        //     O1HD.getServices().userSrv.setLastLoginDate();
        // }
        gameEngine_1.default.getManagers().goldMinerManager.resetProp();
        gameEngine_1.default.getManagers().peopleArcheryManager.loadConfig();
    };
    hall.prototype.onBtnStart = function (e, custom) {
        var mode = Number(custom);
        if (gameEngine_1.services().userSrv.getPower() - gameConfig_1.default.MODE_POWER[mode] < 0) {
            gameEngine_1.modules().uiControlModule.showUserPropGet(userInterface_1.REWARD_TYPE.POWER, gameConfig_1.default.ADD_ONCE_POWER);
            return;
        }
        // console.log("包名");
        // console.warn('重置7');
        MainRoot_1.default.GotTips = false;
        MainRoot_1.default.GotAnswer = false;
        var bundleName = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(mode).bundleName;
        gameEngine_1.services().userSrv.setPower(-gameConfig_1.default.MODE_POWER[mode], true, true);
        MainRoot_1.default.LevelSystem.LoadLevel(bundleName, mode);
    };
    hall.prototype.onBtnStartLevel = function (e, custom) {
        var mode = Number(custom);
        MainRoot_1.default.GotTips = false;
        MainRoot_1.default.GotAnswer = false;
        var levelIndex = MainRoot_1.default.LevelSystem.GetCurrLevel(mode);
        MainRoot_1.default.LevelSystem.LoadLevel(MainRoot_1.default.LevelSystem.GetSignleLevelInfo(mode, levelIndex).bundleName, mode, levelIndex);
    };
    hall.prototype.OnBtnLevelMenu = function (e, custom) {
        var _this = this;
        if (this.isClickMenu)
            return;
        this.isClickMenu = true;
        gameEngine_1.managers().soundMgr.playSound("mainSound/anNiu");
        this.scheduleOnce(function () {
            _this.isClickMenu = false;
        }, 1);
        var mode = Number(custom);
        switch (mode) {
            case gameMode_json_1.GAME_MODE.NORMAL: {
                gameEngine_1.default.getManagers().peopleArcheryManager.loadConfig().then(function () {
                    MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.PEOPLE_ARCHERY_START_PAGE);
                });
                break;
            }
            default: {
                var levelMenuPrams = {
                    mode: mode
                };
                MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.LEVELMENU, levelMenuPrams);
                break;
            }
        }
    };
    // OnBtnNewestLevelMenu(e, custom: string) {
    //     if (this.isClickMenu) return;
    //     this.isClickMenu = true;
    //     this.scheduleOnce(() => {
    //         this.isClickMenu = false;
    //     }, 0.2);
    //     const mode = Number(custom);
    //     let levelMenuPrams = {
    //         mode: mode
    //     }
    //     mainRoot.UISystem.OpenPage(PAGE.LEVELMENU, levelMenuPrams);
    // }
    hall.prototype.onBtnRank = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
        gameEngine_1.managers().soundMgr.playVibrate();
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().showRank();
    };
    hall.prototype.OnBtnInfinity = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu');
        gameEngine_1.modules().uiControlModule.showInfinityPower(1, null);
    };
    hall.PlatFrom = ""; //平台信息
    hall = __decorate([
        ccclass
    ], hall);
    return hall;
}(cc.Component));
exports.default = hall;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxoYWxsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDREQUF1RDtBQUN2RCxvREFBMEU7QUFFMUUsK0VBQTBFO0FBQzFFLCtFQUE0RTtBQUM1RSxxQ0FBb0M7QUFDcEMsNkNBQXdDO0FBRWxDLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQWtDLHdCQUFZO0lBQTlDO1FBQUEscUVBNEZDO1FBaERXLGlCQUFXLEdBQVksS0FBSyxDQUFDOztJQWdEekMsQ0FBQztJQTFGRyxxQkFBTSxHQUFOO1FBQ0ksOENBQThDO1FBQzlDLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGVBQWUsQ0FBQyxDQUFDO1FBQy9DLHFCQUFRLEVBQUUsQ0FBQyxXQUFXLENBQUMsaUJBQWlCLEVBQUUsQ0FBQyxjQUFjLEVBQUUsQ0FBQztRQUM1RCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxFQUFDLEtBQUssQ0FBQyxDQUFDO1FBQzdDLDBFQUEwRTtRQUMxRSxzREFBc0Q7UUFDdEQsSUFBSTtRQUNKLHlEQUF5RDtRQUN6RCxtQkFBbUI7UUFDbkIsbURBQW1EO1FBQ25ELHVEQUF1RDtRQUN2RCxxREFBcUQ7UUFDckQsSUFBSTtRQUNKLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsZ0JBQWdCLENBQUMsU0FBUyxFQUFFLENBQUM7UUFDaEQsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxVQUFVLEVBQUUsQ0FBQztJQUN6RCxDQUFDO0lBRUQseUJBQVUsR0FBVixVQUFXLENBQUMsRUFBRSxNQUFjO1FBQ3hCLElBQU0sSUFBSSxHQUFHLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUM1QixJQUFJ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LEdBQVQ7UUFDSSxxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO1FBQ2pELHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDbEMsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxXQUFXLENBQUMsaUJBQWlCLEVBQUUsQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNsRSxDQUFDO0lBRUQsNEJBQWEsR0FBYjtRQUNJLHFCQUFRLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUM7UUFDakQsb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDekQsQ0FBQztJQTFGYSxhQUFRLEdBQVcsRUFBRSxDQUFDLENBQUEsTUFBTTtJQUR6QixJQUFJO1FBRHhCLE9BQU87T0FDYSxJQUFJLENBNEZ4QjtJQUFELFdBQUM7Q0E1RkQsQUE0RkMsQ0E1RmlDLEVBQUUsQ0FBQyxTQUFTLEdBNEY3QztrQkE1Rm9CLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZ2FtZUNvbmZpZyBmcm9tIFwiLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBPMUhELCB7IG1hbmFnZXJzLCBtb2R1bGVzLCBzZXJ2aWNlcyB9IGZyb20gXCIuLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSBcIi4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHsgUkVXQVJEX1RZUEUgfSBmcm9tIFwiLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgeyBQQUdFIH0gZnJvbSBcIi4uL0dhbWUvRW51bVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9HYW1lL01haW5Sb290XCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBoYWxsIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBwdWJsaWMgc3RhdGljIFBsYXRGcm9tOiBzdHJpbmcgPSBcIlwiOy8v5bmz5Y+w5L+h5oGvXG4gICAgb25Mb2FkKCkge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnPGhhbGw+IOWcuuaZrycsIGNjLnN5cy5wbGF0Zm9ybSk7O1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlNdXNpYyhcIm1haW5Tb3VuZC9iZ21cIik7XG4gICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5nYW1lUmVjb3JkU3RvcCgpO1xuICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucygwLGZhbHNlKTtcbiAgICAgICAgLy8gaWYoIU8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmlzUHJvZHVjdGlvbigpKXtcbiAgICAgICAgLy8gICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldENvaW5zKDk5OSxmYWxzZSk7XG4gICAgICAgIC8vIH1cbiAgICAgICAgLy8gaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0Rmlyc3RMb2dpbigpICE9IFwiMVwiKXtcbiAgICAgICAgLy8gICAgIC8vIOaJk+W8gOavj+aXpemAgeWFjeW5v+WRiuW4gVxuICAgICAgICAvLyAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0Rmlyc3RMb2dpbigxKTtcbiAgICAgICAgLy8gICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuREFJTFlCT05VU1BBR0UpO1xuICAgICAgICAvLyAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuc2V0TGFzdExvZ2luRGF0ZSgpO1xuICAgICAgICAvLyB9XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5nb2xkTWluZXJNYW5hZ2VyLnJlc2V0UHJvcCgpO1xuICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIubG9hZENvbmZpZygpO1xuICAgIH1cblxuICAgIG9uQnRuU3RhcnQoZSwgY3VzdG9tOiBzdHJpbmcpIHtcbiAgICAgICAgY29uc3QgbW9kZSA9IE51bWJlcihjdXN0b20pO1xuICAgICAgICBpZiAoc2VydmljZXMoKS51c2VyU3J2LmdldFBvd2VyKCkgLSBnYW1lQ29uZmlnLk1PREVfUE9XRVJbbW9kZV0gPCAwKSB7XG4gICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dVc2VyUHJvcEdldChSRVdBUkRfVFlQRS5QT1dFUiwgZ2FtZUNvbmZpZy5BRERfT05DRV9QT1dFUik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy8gY29uc29sZS5sb2coXCLljIXlkI1cIik7XG4gICAgICAgIC8vIGNvbnNvbGUud2Fybign6YeN572uNycpO1xuICAgICAgICBtYWluUm9vdC5Hb3RUaXBzID0gZmFsc2U7XG4gICAgICAgIG1haW5Sb290LkdvdEFuc3dlciA9IGZhbHNlO1xuICAgICAgICBsZXQgYnVuZGxlTmFtZTogc3RyaW5nID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKG1vZGUpLmJ1bmRsZU5hbWU7XG4gICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcigtZ2FtZUNvbmZpZy5NT0RFX1BPV0VSW21vZGVdLCB0cnVlLCB0cnVlKTtcbiAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uTG9hZExldmVsKGJ1bmRsZU5hbWUsIG1vZGUpO1xuICAgIH1cblxuICAgIG9uQnRuU3RhcnRMZXZlbChlOmNjLkV2ZW50LkV2ZW50VG91Y2gsY3VzdG9tOnN0cmluZyl7XG4gICAgICAgIGNvbnN0IG1vZGUgPSBOdW1iZXIoY3VzdG9tKTtcbiAgICAgICAgXG4gICAgICAgIG1haW5Sb290LkdvdFRpcHMgPSBmYWxzZTtcbiAgICAgICAgbWFpblJvb3QuR290QW5zd2VyID0gZmFsc2U7XG4gICAgICAgIGxldCBsZXZlbEluZGV4ID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0Q3VyckxldmVsKG1vZGUpO1xuICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5Mb2FkTGV2ZWwobWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0U2lnbmxlTGV2ZWxJbmZvKG1vZGUsIGxldmVsSW5kZXgpLmJ1bmRsZU5hbWUsIG1vZGUsIGxldmVsSW5kZXgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgaXNDbGlja01lbnU6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBPbkJ0bkxldmVsTWVudShlLCBjdXN0b206IHN0cmluZykge1xuICAgICAgICBpZiAodGhpcy5pc0NsaWNrTWVudSkgcmV0dXJuO1xuICAgICAgICB0aGlzLmlzQ2xpY2tNZW51ID0gdHJ1ZTtcbiAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7XG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuaXNDbGlja01lbnUgPSBmYWxzZTtcbiAgICAgICAgfSwgMSk7XG4gICAgICAgIGNvbnN0IG1vZGUgPSBOdW1iZXIoY3VzdG9tKTtcbiAgICAgICAgc3dpdGNoKG1vZGUpe1xuICAgICAgICAgICAgY2FzZSBHQU1FX01PREUuTk9STUFMOntcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIubG9hZENvbmZpZygpLnRoZW4oKCk9PntcbiAgICAgICAgICAgICAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5QRU9QTEVfQVJDSEVSWV9TVEFSVF9QQUdFKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBicmVha1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDp7XG4gICAgICAgICAgICAgICAgbGV0IGxldmVsTWVudVByYW1zID0ge1xuICAgICAgICAgICAgICAgICAgICBtb2RlOiBtb2RlXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIG1haW5Sb290LlVJU3lzdGVtLk9wZW5QYWdlKFBBR0UuTEVWRUxNRU5VLCBsZXZlbE1lbnVQcmFtcyk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9ICAgICAgICBcbiAgICAgICAgfVxuICAgIH1cbiAgICAvLyBPbkJ0bk5ld2VzdExldmVsTWVudShlLCBjdXN0b206IHN0cmluZykge1xuICAgIC8vICAgICBpZiAodGhpcy5pc0NsaWNrTWVudSkgcmV0dXJuO1xuICAgIC8vICAgICB0aGlzLmlzQ2xpY2tNZW51ID0gdHJ1ZTtcbiAgICAvLyAgICAgdGhpcy5zY2hlZHVsZU9uY2UoKCkgPT4ge1xuICAgIC8vICAgICAgICAgdGhpcy5pc0NsaWNrTWVudSA9IGZhbHNlO1xuICAgIC8vICAgICB9LCAwLjIpO1xuICAgIC8vICAgICBjb25zdCBtb2RlID0gTnVtYmVyKGN1c3RvbSk7XG4gICAgLy8gICAgIGxldCBsZXZlbE1lbnVQcmFtcyA9IHtcbiAgICAvLyAgICAgICAgIG1vZGU6IG1vZGVcbiAgICAvLyAgICAgfVxuICAgIC8vICAgICBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkxFVkVMTUVOVSwgbGV2ZWxNZW51UHJhbXMpO1xuICAgIC8vIH1cblxuICAgIG9uQnRuUmFuaygpe1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVZpYnJhdGUoKTtcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuc2hvd1JhbmsoKTtcbiAgICB9XG5cbiAgICBPbkJ0bkluZmluaXR5KCkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1Jyk7XG4gICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0luZmluaXR5UG93ZXIoMSwgbnVsbCk7XG4gICAgfVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuIl19