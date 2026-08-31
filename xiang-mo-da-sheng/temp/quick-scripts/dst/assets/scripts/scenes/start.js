
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/start.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '427a0D9ekFMu57VSv5uEPAA', 'start');
// scripts/scenes/start.ts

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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var gameEngine_1 = require("../engines/gameEngine");
var gameConfig_1 = require("../engines/configs/gameConfig");
var MainRoot_1 = require("../Game/MainRoot");
var physics_tool_1 = require("../engines/libs/physics_tool");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
function beforeGameRun() {
    // 抗锯齿 要在cc.game.run前调用 webgl 才生效
    cc.macro.ENABLE_WEBGL_ANTIALIAS = true;
    // 是否开启多点触摸
    cc.macro.ENABLE_MULTI_TOUCH = true;
    //
    // console.log("引擎配置初始化");
}
beforeGameRun();
var start = /** @class */ (function (_super) {
    __extends(start, _super);
    function start() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    // LIFE-CYCLE CALLBACKS:
    start.prototype.onLoad = function () {
        var uiRoot = this.node.parent.getChildByName("UIRoot");
        cc.game.addPersistRootNode(uiRoot);
        MainRoot_1.default.SetUIRoot(uiRoot);
    };
    start.prototype.start = function () {
        var _this = this;
        //日志服最先
        if (gameConfig_1.default.LOG_SERVICE_OPEN) {
            gameEngine_1.default.getServices()
                .logSrv.loadService()
                .then(function () {
                gameEngine_1.default.getServices()
                    .logSrv.onLoadedService()
                    .then(function () {
                    _this.onReady();
                });
            });
        }
        else {
            this.onReady();
        }
    };
    start.prototype.onReady = function () {
        // console.log("<start> 场景");
        if (!cc.sys.isNative) {
            console.log("cocos webgl");
        }
        else {
            console.log("cocos 2d-x");
        }
        //初始化cocos引擎配置
        this.initEngineConfig();
        //打印cocos引擎配置
        // this.printEngineConfig();
        //
        this.goLoading();
    };
    start.prototype.initEngineConfig = function () {
        cc.debug.setDisplayStats(false);
        physics_tool_1.default.openCollision(false);
        physics_tool_1.default.openPhysics(true);
        var manager = cc.director.getCollisionManager();
        manager.enabled = true;
        manager.enabledDebugDraw = false;
        cc.director.getPhysicsManager().enabledAccumulator = true;
        // 物理步长，默认 FIXED_TIME_STEP 是 1/60
        cc.PhysicsManager.FIXED_TIME_STEP = 1 / 60;
    };
    //
    start.prototype.printEngineConfig = function () {
        console.group("cocos引擎配置");
        console.log("是否开启抗锯齿", cc.view.isAntiAliasEnabled(), cc.macro.ENABLE_WEBGL_ANTIALIAS);
        console.log("是否开启多点触摸", cc.macro.ENABLE_MULTI_TOUCH);
        console.log("是否显示左下角调试信息", cc.debug.isDisplayStats());
        console.log("是否开启瓦片地图的自动裁减功能", cc.macro.ENABLE_TILEDMAP_CULLING);
        console.log("单次批处理渲染的顶点数量", cc.macro.BATCH_VERTEX_COUNT);
        console.log("Canvas背景是否支持 alpha 通道", cc.macro.ENABLE_TRANSPARENT_CANVAS);
        console.log.apply(console, __spreadArrays(["引擎支持的图片格式"], cc.macro.SUPPORT_TEXTURE_FORMATS));
        console.groupEnd();
    };
    start.prototype.goLoading = function () {
        gameEngine_1.default.loadScene("loading");
    };
    start = __decorate([
        ccclass
    ], start);
    return start;
}(cc.Component));
exports.default = start;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxzdGFydC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsb0RBQXlDO0FBQ3pDLDREQUF1RDtBQUN2RCw2Q0FBd0M7QUFDeEMsNkRBQXdEO0FBRWxELElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRTVDLFNBQVMsYUFBYTtJQUNwQixpQ0FBaUM7SUFDakMsRUFBRSxDQUFDLEtBQUssQ0FBQyxzQkFBc0IsR0FBRyxJQUFJLENBQUM7SUFDdkMsV0FBVztJQUNYLEVBQUUsQ0FBQyxLQUFLLENBQUMsa0JBQWtCLEdBQUcsSUFBSSxDQUFDO0lBQ25DLEVBQUU7SUFDRiwwQkFBMEI7QUFDNUIsQ0FBQztBQUVELGFBQWEsRUFBRSxDQUFDO0FBR2hCO0lBQW1DLHlCQUFZO0lBQS9DOztJQW9GQSxDQUFDO0lBbkZDLHdCQUF3QjtJQUV4QixzQkFBTSxHQUFOO1FBQ0UsSUFBSSxNQUFNLEdBQVksSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ2hFLEVBQUUsQ0FBQyxJQUFJLENBQUMsa0JBQWtCLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDbkMsa0JBQVEsQ0FBQyxTQUFTLENBQUMsTUFBTSxDQUFDLENBQUM7SUFDN0IsQ0FBQztJQUVELHFCQUFLLEdBQUw7UUFBQSxpQkFlQztRQWRDLE9BQU87UUFDUCxJQUFJLG9CQUFVLENBQUMsZ0JBQWdCLEVBQUU7WUFDL0Isb0JBQUksQ0FBQyxXQUFXLEVBQUU7aUJBQ2YsTUFBTSxDQUFDLFdBQVcsRUFBRTtpQkFDcEIsSUFBSSxDQUFDO2dCQUNKLG9CQUFJLENBQUMsV0FBVyxFQUFFO3FCQUNmLE1BQU0sQ0FBQyxlQUFlLEVBQUU7cUJBQ3hCLElBQUksQ0FBQztvQkFDSixLQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7Z0JBQ2pCLENBQUMsQ0FBQyxDQUFDO1lBQ1AsQ0FBQyxDQUFDLENBQUM7U0FDTjthQUFNO1lBQ0wsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDO1NBQ2hCO0lBQ0gsQ0FBQztJQUVTLHVCQUFPLEdBQWpCO1FBQ0UsNkJBQTZCO1FBQzdCLElBQUksQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLFFBQVEsRUFBRTtZQUNwQixPQUFPLENBQUMsR0FBRyxDQUFDLGFBQWEsQ0FBQyxDQUFDO1NBQzVCO2FBQU07WUFDTCxPQUFPLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxDQUFDO1NBQzNCO1FBQ0QsY0FBYztRQUNkLElBQUksQ0FBQyxnQkFBZ0IsRUFBRSxDQUFDO1FBQ3hCLGFBQWE7UUFDYiw0QkFBNEI7UUFDNUIsRUFBRTtRQUNGLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztJQUNuQixDQUFDO0lBRU8sZ0NBQWdCLEdBQXhCO1FBQ0UsRUFBRSxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDaEMsc0JBQVksQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDbEMsc0JBQVksQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDL0IsSUFBSSxPQUFPLEdBQUcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxtQkFBbUIsRUFBRSxDQUFDO1FBQ2hELE9BQU8sQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDO1FBQ3ZCLE9BQU8sQ0FBQyxnQkFBZ0IsR0FBRyxLQUFLLENBQUM7UUFDakMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLGtCQUFrQixHQUFHLElBQUksQ0FBQztRQUUxRCxpQ0FBaUM7UUFFakMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxlQUFlLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQztJQUM3QyxDQUFDO0lBRUQsRUFBRTtJQUNNLGlDQUFpQixHQUF6QjtRQUNFLE9BQU8sQ0FBQyxLQUFLLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDM0IsT0FBTyxDQUFDLEdBQUcsQ0FDVCxTQUFTLEVBQ1QsRUFBRSxDQUFDLElBQUksQ0FBQyxrQkFBa0IsRUFBRSxFQUM1QixFQUFFLENBQUMsS0FBSyxDQUFDLHNCQUFzQixDQUNoQyxDQUFDO1FBQ0YsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLEVBQUUsRUFBRSxDQUFDLEtBQUssQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDO1FBQ3JELE9BQU8sQ0FBQyxHQUFHLENBQUMsYUFBYSxFQUFFLEVBQUUsQ0FBQyxLQUFLLENBQUMsY0FBYyxFQUFFLENBQUMsQ0FBQztRQUN0RCxPQUFPLENBQUMsR0FBRyxDQUNULGlCQUFpQixFQUNqQixFQUFFLENBQUMsS0FBSyxDQUFDLHVCQUF1QixDQUNqQyxDQUFDO1FBQ0YsT0FBTyxDQUFDLEdBQUcsQ0FBQyxjQUFjLEVBQUUsRUFBRSxDQUFDLEtBQUssQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDO1FBQ3pELE9BQU8sQ0FBQyxHQUFHLENBQ1QsdUJBQXVCLEVBQ3ZCLEVBQUUsQ0FBQyxLQUFLLENBQUMseUJBQXlCLENBQ25DLENBQUM7UUFDRixPQUFPLENBQUMsR0FBRyxPQUFYLE9BQU8sa0JBQUssV0FBVyxHQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsdUJBQXVCLEdBQUU7UUFDOUQsT0FBTyxDQUFDLFFBQVEsRUFBRSxDQUFDO0lBQ3JCLENBQUM7SUFFTyx5QkFBUyxHQUFqQjtRQUNFLG9CQUFJLENBQUMsU0FBUyxDQUFDLFNBQVMsQ0FBQyxDQUFDO0lBQzVCLENBQUM7SUFoRmtCLEtBQUs7UUFEekIsT0FBTztPQUNhLEtBQUssQ0FvRnpCO0lBQUQsWUFBQztDQXBGRCxBQW9GQyxDQXBGa0MsRUFBRSxDQUFDLFNBQVMsR0FvRjlDO2tCQXBGb0IsS0FBSyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9HYW1lL01haW5Sb290XCI7XG5pbXBvcnQgcGh5c2ljc190b29sIGZyb20gXCIuLi9lbmdpbmVzL2xpYnMvcGh5c2ljc190b29sXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbmZ1bmN0aW9uIGJlZm9yZUdhbWVSdW4oKSB7XG4gIC8vIOaKl+mUr+m9vyDopoHlnKhjYy5nYW1lLnJ1buWJjeiwg+eUqCB3ZWJnbCDmiY3nlJ/mlYhcbiAgY2MubWFjcm8uRU5BQkxFX1dFQkdMX0FOVElBTElBUyA9IHRydWU7XG4gIC8vIOaYr+WQpuW8gOWQr+WkmueCueinpuaRuFxuICBjYy5tYWNyby5FTkFCTEVfTVVMVElfVE9VQ0ggPSB0cnVlO1xuICAvL1xuICAvLyBjb25zb2xlLmxvZyhcIuW8leaTjumFjee9ruWIneWni+WMllwiKTtcbn1cblxuYmVmb3JlR2FtZVJ1bigpO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3Mgc3RhcnQgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcblxuICBvbkxvYWQoKSB7XG4gICAgbGV0IHVpUm9vdDogY2MuTm9kZSA9IHRoaXMubm9kZS5wYXJlbnQuZ2V0Q2hpbGRCeU5hbWUoXCJVSVJvb3RcIik7XG4gICAgY2MuZ2FtZS5hZGRQZXJzaXN0Um9vdE5vZGUodWlSb290KTtcbiAgICBtYWluUm9vdC5TZXRVSVJvb3QodWlSb290KTtcbiAgfVxuXG4gIHN0YXJ0KCkge1xuICAgIC8v5pel5b+X5pyN5pyA5YWIXG4gICAgaWYgKGdhbWVDb25maWcuTE9HX1NFUlZJQ0VfT1BFTikge1xuICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpXG4gICAgICAgIC5sb2dTcnYubG9hZFNlcnZpY2UoKVxuICAgICAgICAudGhlbigoKSA9PiB7XG4gICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpXG4gICAgICAgICAgICAubG9nU3J2Lm9uTG9hZGVkU2VydmljZSgpXG4gICAgICAgICAgICAudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgIHRoaXMub25SZWFkeSgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm9uUmVhZHkoKTtcbiAgICB9XG4gIH1cblxuICBwcm90ZWN0ZWQgb25SZWFkeSgpIHtcbiAgICAvLyBjb25zb2xlLmxvZyhcIjxzdGFydD4g5Zy65pmvXCIpO1xuICAgIGlmICghY2Muc3lzLmlzTmF0aXZlKSB7XG4gICAgICBjb25zb2xlLmxvZyhcImNvY29zIHdlYmdsXCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zb2xlLmxvZyhcImNvY29zIDJkLXhcIik7XG4gICAgfVxuICAgIC8v5Yid5aeL5YyWY29jb3PlvJXmk47phY3nva5cbiAgICB0aGlzLmluaXRFbmdpbmVDb25maWcoKTtcbiAgICAvL+aJk+WNsGNvY29z5byV5pOO6YWN572uXG4gICAgLy8gdGhpcy5wcmludEVuZ2luZUNvbmZpZygpO1xuICAgIC8vXG4gICAgdGhpcy5nb0xvYWRpbmcoKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdEVuZ2luZUNvbmZpZygpIHtcbiAgICBjYy5kZWJ1Zy5zZXREaXNwbGF5U3RhdHMoZmFsc2UpO1xuICAgIHBoeXNpY3NfdG9vbC5vcGVuQ29sbGlzaW9uKGZhbHNlKTtcbiAgICBwaHlzaWNzX3Rvb2wub3BlblBoeXNpY3ModHJ1ZSk7XG4gICAgbGV0IG1hbmFnZXIgPSBjYy5kaXJlY3Rvci5nZXRDb2xsaXNpb25NYW5hZ2VyKCk7XG4gICAgbWFuYWdlci5lbmFibGVkID0gdHJ1ZTtcbiAgICBtYW5hZ2VyLmVuYWJsZWREZWJ1Z0RyYXcgPSBmYWxzZTtcbiAgICBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpLmVuYWJsZWRBY2N1bXVsYXRvciA9IHRydWU7XG5cbiAgICAvLyDniannkIbmraXplb/vvIzpu5jorqQgRklYRURfVElNRV9TVEVQIOaYryAxLzYwXG5cbiAgICBjYy5QaHlzaWNzTWFuYWdlci5GSVhFRF9USU1FX1NURVAgPSAxIC8gNjA7XG4gIH1cblxuICAvL1xuICBwcml2YXRlIHByaW50RW5naW5lQ29uZmlnKCkge1xuICAgIGNvbnNvbGUuZ3JvdXAoXCJjb2Nvc+W8leaTjumFjee9rlwiKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwi5piv5ZCm5byA5ZCv5oqX6ZSv6b2/XCIsXG4gICAgICBjYy52aWV3LmlzQW50aUFsaWFzRW5hYmxlZCgpLFxuICAgICAgY2MubWFjcm8uRU5BQkxFX1dFQkdMX0FOVElBTElBU1xuICAgICk7XG4gICAgY29uc29sZS5sb2coXCLmmK/lkKblvIDlkK/lpJrngrnop6bmkbhcIiwgY2MubWFjcm8uRU5BQkxFX01VTFRJX1RPVUNIKTtcbiAgICBjb25zb2xlLmxvZyhcIuaYr+WQpuaYvuekuuW3puS4i+inkuiwg+ivleS/oeaBr1wiLCBjYy5kZWJ1Zy5pc0Rpc3BsYXlTdGF0cygpKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwi5piv5ZCm5byA5ZCv55Om54mH5Zyw5Zu+55qE6Ieq5Yqo6KOB5YeP5Yqf6IO9XCIsXG4gICAgICBjYy5tYWNyby5FTkFCTEVfVElMRURNQVBfQ1VMTElOR1xuICAgICk7XG4gICAgY29uc29sZS5sb2coXCLljZXmrKHmibnlpITnkIbmuLLmn5PnmoTpobbngrnmlbDph49cIiwgY2MubWFjcm8uQkFUQ0hfVkVSVEVYX0NPVU5UKTtcbiAgICBjb25zb2xlLmxvZyhcbiAgICAgIFwiQ2FudmFz6IOM5pmv5piv5ZCm5pSv5oyBIGFscGhhIOmAmumBk1wiLFxuICAgICAgY2MubWFjcm8uRU5BQkxFX1RSQU5TUEFSRU5UX0NBTlZBU1xuICAgICk7XG4gICAgY29uc29sZS5sb2coXCLlvJXmk47mlK/mjIHnmoTlm77niYfmoLzlvI9cIiwgLi4uY2MubWFjcm8uU1VQUE9SVF9URVhUVVJFX0ZPUk1BVFMpO1xuICAgIGNvbnNvbGUuZ3JvdXBFbmQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ29Mb2FkaW5nKCkge1xuICAgIE8xSEQubG9hZFNjZW5lKFwibG9hZGluZ1wiKTtcbiAgfVxuXG4gIC8vIHVwZGF0ZSAoZHQpIHt9XG5cbn1cbiJdfQ==