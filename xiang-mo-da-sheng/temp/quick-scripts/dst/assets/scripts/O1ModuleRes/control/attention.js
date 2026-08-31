
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/attention.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '77650wOFTxKIoo8+mVTrBgv', 'attention');
// scripts/O1ModuleRes/control/attention.ts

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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var gameEngine_1 = require("../../engines/gameEngine");
var MainRoot_1 = require("../../Game/MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var attention = /** @class */ (function (_super) {
    __extends(attention, _super);
    function attention() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    attention.prototype.onEnable = function () {
        if (window['tt'] && gameConfig_1.default.DOUYIN_YUMAI == 1 && MainRoot_1.default.platName != "novelapp") {
            var Platname_1 = null;
            var self_1 = this;
            window['tt'].getSystemInfo({
                success: function (res) {
                    Platname_1 = res.appName;
                    if (Platname_1 != "Douyin") {
                        self_1.node.active = false;
                    }
                    window['tt'].checkFollowAwemeState({
                        success: function (res) {
                            console.log("调用成功", res);
                            if (res.hasFollowed) {
                                self_1.node.active = false;
                            }
                        },
                        fail: function (res) {
                            console.log("调用失败", res);
                        },
                    });
                },
                fail: function (res) {
                    console.log("getSystemInfo \u8C03\u7528\u5931\u8D25");
                    self_1.node.active = false;
                },
            });
        }
        else {
            this.node.active = false;
        }
    };
    attention.prototype.OnClickAttention = function () {
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        if (window['tt']) {
            var self_2 = this;
            window['tt'].openAwemeUserProfile({
                success: function (res) {
                    console.log(res);
                    if (res.hasFollowed) {
                        self_2.node.active = false;
                    }
                },
                fail: function (err) {
                    console.warn("失败---", err);
                }
            });
        }
    };
    attention = __decorate([
        ccclass
    ], attention);
    return attention;
}(cc.Component));
exports.default = attention;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXGF0dGVudGlvbi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrREFBMEQ7QUFDMUQsdURBQTRDO0FBQzVDLGdEQUEyQztBQUVyQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF1Qyw2QkFBWTtJQUFuRDs7SUFvRUEsQ0FBQztJQWpFRyx3QkFBd0I7SUFFeEIsZUFBZTtJQUVmLDRCQUFRLEdBQVI7UUFFSSxJQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBRSxvQkFBVSxDQUFDLFlBQVksSUFBRSxDQUFDLElBQUUsa0JBQVEsQ0FBQyxRQUFRLElBQUksVUFBVSxFQUM1RTtZQUNJLElBQUksVUFBUSxHQUFRLElBQUksQ0FBQTtZQUN4QixJQUFJLE1BQUksR0FBQyxJQUFJLENBQUM7WUFDZCxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsYUFBYSxDQUFDO2dCQUN2QixPQUFPLEVBQUMsVUFBQyxHQUFHO29CQUNSLFVBQVEsR0FBRyxHQUFHLENBQUMsT0FBTyxDQUFDO29CQUN2QixJQUFHLFVBQVEsSUFBRSxRQUFRLEVBQ3JCO3dCQUNJLE1BQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFDLEtBQUssQ0FBQTtxQkFDekI7b0JBQ0QsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLHFCQUFxQixDQUFDO3dCQUNqQyxPQUFPLFlBQUMsR0FBRzs0QkFDVCxPQUFPLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQzs0QkFDekIsSUFBRyxHQUFHLENBQUMsV0FBVyxFQUNsQjtnQ0FDSSxNQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBQyxLQUFLLENBQUE7NkJBQ3pCO3dCQUNILENBQUM7d0JBQ0QsSUFBSSxZQUFDLEdBQUc7NEJBQ04sT0FBTyxDQUFDLEdBQUcsQ0FBQyxNQUFNLEVBQUUsR0FBRyxDQUFDLENBQUM7d0JBQzNCLENBQUM7cUJBQ0YsQ0FBQyxDQUFDO2dCQUNQLENBQUM7Z0JBQ0QsSUFBSSxFQUFDLFVBQUMsR0FBRztvQkFDTCxPQUFPLENBQUMsR0FBRyxDQUFDLHdDQUFvQixDQUFDLENBQUM7b0JBQ2xDLE1BQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFDLEtBQUssQ0FBQTtnQkFDMUIsQ0FBQzthQUNKLENBQUMsQ0FBQztTQUNOO2FBQ0Q7WUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBQyxLQUFLLENBQUE7U0FDekI7SUFDTCxDQUFDO0lBSUQsb0NBQWdCLEdBQWhCO1FBRUksb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLGlCQUFpQixDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDaEUsSUFBRyxNQUFNLENBQUMsSUFBSSxDQUFDLEVBQ2Y7WUFDSSxJQUFJLE1BQUksR0FBQyxJQUFJLENBQUM7WUFDZCxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsb0JBQW9CLENBQUM7Z0JBQzlCLE9BQU8sRUFBRSxVQUFDLEdBQUc7b0JBQ1gsT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQztvQkFDakIsSUFBRyxHQUFHLENBQUMsV0FBVyxFQUNsQjt3QkFDSSxNQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBQyxLQUFLLENBQUE7cUJBQ3pCO2dCQUNILENBQUM7Z0JBQ0QsSUFBSSxFQUFDLFVBQUMsR0FBRztvQkFDTCxPQUFPLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBQyxHQUFHLENBQUMsQ0FBQTtnQkFDN0IsQ0FBQzthQUNKLENBQUMsQ0FBQztTQUNOO0lBQ0wsQ0FBQztJQWpFZ0IsU0FBUztRQUQ3QixPQUFPO09BQ2EsU0FBUyxDQW9FN0I7SUFBRCxnQkFBQztDQXBFRCxBQW9FQyxDQXBFc0MsRUFBRSxDQUFDLFNBQVMsR0FvRWxEO2tCQXBFb0IsU0FBUyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi8uLi9lbmdpbmVzL2NvbmZpZ3MvZ2FtZUNvbmZpZ1wiO1xuaW1wb3J0IE8xSEQgZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi8uLi9HYW1lL01haW5Sb290XCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgYXR0ZW50aW9uIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuXG4gICAgLy8gTElGRS1DWUNMRSBDQUxMQkFDS1M6XG5cbiAgICAvLyBvbkxvYWQgKCkge31cblxuICAgIG9uRW5hYmxlKClcbiAgICB7XG4gICAgICAgIGlmKHdpbmRvd1sndHQnXSYmZ2FtZUNvbmZpZy5ET1VZSU5fWVVNQUk9PTEmJm1haW5Sb290LnBsYXROYW1lICE9IFwibm92ZWxhcHBcIilcbiAgICAgICAge1xuICAgICAgICAgICAgbGV0IFBsYXRuYW1lOnN0cmluZz1udWxsXG4gICAgICAgICAgICBsZXQgc2VsZj10aGlzO1xuICAgICAgICAgICAgd2luZG93Wyd0dCddLmdldFN5c3RlbUluZm8oe1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6KHJlcyk9PntcbiAgICAgICAgICAgICAgICAgICAgUGxhdG5hbWUgPSByZXMuYXBwTmFtZTtcbiAgICAgICAgICAgICAgICAgICAgaWYoUGxhdG5hbWUhPVwiRG91eWluXCIpXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHNlbGYubm9kZS5hY3RpdmU9ZmFsc2VcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB3aW5kb3dbJ3R0J10uY2hlY2tGb2xsb3dBd2VtZVN0YXRlKHtcbiAgICAgICAgICAgICAgICAgICAgICBzdWNjZXNzKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLosIPnlKjmiJDlip9cIiwgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmKHJlcy5oYXNGb2xsb3dlZClcbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZWxmLm5vZGUuYWN0aXZlPWZhbHNlXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBmYWlsKHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLosIPnlKjlpLHotKVcIiwgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGZhaWw6KHJlcyk9PntcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coYGdldFN5c3RlbUluZm8g6LCD55So5aSx6LSlYCk7XG4gICAgICAgICAgICAgICAgICAgIHNlbGYubm9kZS5hY3RpdmU9ZmFsc2VcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1lbHNlXG4gICAgICAgIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5hY3RpdmU9ZmFsc2VcbiAgICAgICAgfVxuICAgIH1cblxuICAgIFxuICAgIFxuICAgIE9uQ2xpY2tBdHRlbnRpb24oKVxuICAgIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICBpZih3aW5kb3dbJ3R0J10pXG4gICAgICAgIHtcbiAgICAgICAgICAgIGxldCBzZWxmPXRoaXM7XG4gICAgICAgICAgICB3aW5kb3dbJ3R0J10ub3BlbkF3ZW1lVXNlclByb2ZpbGUoe1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6IChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKHJlcyk7XG4gICAgICAgICAgICAgICAgICBpZihyZXMuaGFzRm9sbG93ZWQpXG4gICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgc2VsZi5ub2RlLmFjdGl2ZT1mYWxzZVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZmFpbDooZXJyKT0+e1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oXCLlpLHotKUtLS1cIixlcnIpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19