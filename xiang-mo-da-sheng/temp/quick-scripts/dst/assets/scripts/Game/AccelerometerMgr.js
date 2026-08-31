
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/AccelerometerMgr.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c2c71BhPrdKTb24dMTeJvWH', 'AccelerometerMgr');
// scripts/Game/AccelerometerMgr.ts

"use strict";
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var hall_1 = require("../scenes/hall");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var AccelerometerMgr = /** @class */ (function () {
    function AccelerometerMgr() {
    }
    /**
    *
    * @param AccFun(res) 加速度计变化时的运行逻辑  res ：{x,y,z}
    */
    AccelerometerMgr.StartAccelerometer = function (AccFun) {
        var _this = this;
        console.log("调用了");
        switch (cc.sys.platform) {
            case cc.sys.WECHAT_GAME_SUB:
            case cc.sys.WECHAT_GAME: {
                // if(cc.s)
                this.VivoAccFunes.push(AccFun);
                window["wx"].startAccelerometer({
                    interval: 'game',
                    success: function () { console.log("调用加速度计成功！"); },
                    fail: function () { console.log("加速度计调用失败！"); },
                    complete: function () { console.log("尝试调用加速度计！"); }
                });
                window["wx"].onAccelerometerChange(function (res) {
                    var funes = _this.VivoAccFunes;
                    var dir = null;
                    // console.log("????")
                    for (var index = 0; index < funes.length; index++) {
                        var element = funes[index];
                        if (hall_1.default.PlatFrom == "ios") {
                            dir = res;
                            dir.x *= -1;
                            dir.y *= -1;
                            dir.z *= -1;
                        }
                        else {
                            dir = res.result;
                        }
                        element && element(dir);
                    }
                });
                break;
            }
            case cc.sys.BYTEDANCE_GAME:
            case cc.sys.BYTEDANCE_GAME_SUB: {
                window["tt"].startAccelerometer({
                    success: function (res) { console.log(res.errMsg, "加速度计调用成功！"); },
                    fail: function (res) { console.log(res.errMsg, "加速度计调用失败！"); },
                    complete: function () { console.log("尝试调用加速度计！"); }
                });
                window["tt"].onAccelerometerChange(function (res) {
                    // console.warn(res);
                    AccFun && AccFun({ x: -res.x * 10, y: -res.y * 10, z: -res.z * 10 });
                });
                break;
            }
            case cc.sys.VIVO_GAME: {
                window['qg'].subscribeCompass({
                    callback: function (res) {
                        AccFun && AccFun(res);
                    }
                });
                break;
            }
            case cc.sys.OPPO_GAME: {
                window["qg"].startAccelerometer({
                    success: function (res) { console.log(res.errMsg, "加速度计调用成功！"); },
                    fail: function (res) { console.log(res.errMsg, "加速度计调用失败！"); },
                    complete: function () { console.log("尝试调用加速度计！"); }
                });
                window["qg"].onAccelerometerChange(function (res) {
                    AccFun && AccFun(res);
                });
                break;
            }
            default: {
                if (cc.sys.isNative) {
                }
                else {
                    if (cc.sys.platform == 3 || cc.sys.platform == 4) {
                        window['kwaigame'].startDeviceMotionListening({
                            interval: "game",
                            success: function (res) { console.log(res.errMsg, "加速度计调用成功！"); },
                            fail: function (res) { console.log(res.errMsg, "加速度计调用失败！"); },
                            complete: function () { console.log("尝试调用加速度计！"); }
                        });
                        window['kwaigame'].onDeviceMotionChange(function (res) {
                            var r = {};
                            r.x = res.alpha;
                            r.y = res.beta;
                            r.z = res.gamma;
                            AccFun && AccFun(r);
                        });
                    }
                    else {
                        this.AccelerFun = function (res) {
                            var r = res.accelerationIncludingGravity;
                            AccFun(r);
                        };
                        //devicemotion
                        //deviceorientation
                        window.addEventListener('devicemotion', this.AccelerFun, false);
                    }
                }
                break;
            }
        }
    };
    AccelerometerMgr.StopAccelerometerFun = function () {
    };
    AccelerometerMgr.StopAccelerometer = function () {
        switch (cc.sys.platform) {
            case cc.sys.WECHAT_GAME_SUB:
            case cc.sys.WECHAT_GAME: {
                // 微信
                window["wx"].stopAccelerometer({
                    success: function () { console.log("停用加速度计成功！"); },
                    fail: function () { console.log("停用加速度计失败！"); },
                    complete: function () { console.log("尝试停用加速度计"); }
                });
                this.VivoAccFunes = [];
                break;
            }
            case cc.sys.BYTEDANCE_GAME:
            case cc.sys.BYTEDANCE_GAME_SUB: {
                //头条
                window["tt"].stopAccelerometer({
                    success: function () { console.log("停用加速度计成功！"); },
                    fail: function () { console.log("停用加速度计失败！"); },
                    complete: function () { console.log("尝试停用加速度计"); }
                });
                break;
            }
            case cc.sys.VIVO_GAME: {
                window['qg'].subscribeCompass({
                    callback: function (data) {
                        console.log("停用加速度计");
                    }
                });
                break;
            }
            case cc.sys.OPPO_GAME: {
                window['qg'].stopAccelerometer({
                    success: function () { console.log("停用加速度计成功！"); },
                    fail: function () { console.log("停用加速度计失败！"); },
                    complete: function () { console.log("尝试停用加速度计"); }
                });
                break;
            }
            default: {
                if (cc.sys.isNative) {
                }
                else {
                    if (cc.sys.platform == 3 || cc.sys.platform == 4) {
                        //TODO 快手加速计  由于快手没有加速计这里使用的是获取设备方向接口
                        window["kwaigame"].stopDeviceMotionListening();
                    }
                    else {
                        window.removeEventListener("devicemotion", this.AccelerFun, false);
                    }
                }
                break;
            }
        }
    };
    AccelerometerMgr.AccelerFun = null;
    AccelerometerMgr.VivoAccFunes = [];
    AccelerometerMgr = __decorate([
        ccclass
    ], AccelerometerMgr);
    return AccelerometerMgr;
}());
exports.default = AccelerometerMgr;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQWNjZWxlcm9tZXRlck1nci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsb0JBQW9CO0FBQ3BCLHdFQUF3RTtBQUN4RSxtQkFBbUI7QUFDbkIsa0ZBQWtGO0FBQ2xGLDhCQUE4QjtBQUM5QixrRkFBa0Y7Ozs7Ozs7O0FBRWxGLHVDQUFrQztBQUU1QixJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUU1QztJQUFBO0lBaUxBLENBQUM7SUEzS0c7OztNQUdFO0lBQ1ksbUNBQWtCLEdBQWhDLFVBQWlDLE1BQXNCO1FBQXZELGlCQXdHQztRQXZHRyxPQUFPLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQ25CLFFBQVEsRUFBRSxDQUFDLEdBQUcsQ0FBQyxRQUFRLEVBQUU7WUFDckIsS0FBSyxFQUFFLENBQUMsR0FBRyxDQUFDLGVBQWUsQ0FBQztZQUM1QixLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsV0FBVyxDQUFDLENBQUM7Z0JBRXJCLFdBQVc7Z0JBQ1gsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7Z0JBQy9CLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxrQkFBa0IsQ0FDM0I7b0JBQ0ksUUFBUSxFQUFFLE1BQU07b0JBQ2hCLE9BQU8sZ0JBQUssT0FBTyxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQSxDQUFDLENBQUM7b0JBQ3RDLElBQUksZ0JBQUssT0FBTyxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQSxDQUFDLENBQUM7b0JBQ25DLFFBQVEsZ0JBQUssT0FBTyxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQSxDQUFDLENBQUM7aUJBQzFDLENBQUMsQ0FBQztnQkFDUCxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMscUJBQXFCLENBQUMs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QVEsSUFBSSxDQUFDLEVBQUU7d0JBQzlDLHFDQUFxQzt3QkFDckMsTUFBTSxDQUFDLFVBQVUsQ0FBQyxDQUFDLHlCQUF5QixFQUFFLENBQUM7cUJBQ2xEO3lCQUFNO3dCQUNILE1BQU0sQ0FBQyxtQkFBbUIsQ0FBQyxjQUFjLEVBQUUsSUFBSSxDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUMsQ0FBQztxQkFDdEU7aUJBQ0o7Z0JBQ0QsTUFBTTthQUNUO1NBQ0o7SUFDTCxDQUFDO0lBOUtNLDJCQUFVLEdBQWUsSUFBSSxDQUFDO0lBRTlCLDZCQUFZLEdBQVksRUFBRSxDQUFBO0lBSmhCLGdCQUFnQjtRQURwQyxPQUFPO09BQ2EsZ0JBQWdCLENBaUxwQztJQUFELHVCQUFDO0NBakxELEFBaUxDLElBQUE7a0JBakxvQixnQkFBZ0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBMZWFybiBUeXBlU2NyaXB0OlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvdHlwZXNjcmlwdC5odG1sXG4vLyBMZWFybiBBdHRyaWJ1dGU6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy9yZWZlcmVuY2UvYXR0cmlidXRlcy5odG1sXG4vLyBMZWFybiBsaWZlLWN5Y2xlIGNhbGxiYWNrczpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL2xpZmUtY3ljbGUtY2FsbGJhY2tzLmh0bWxcblxuaW1wb3J0IGhhbGwgZnJvbSBcIi4uL3NjZW5lcy9oYWxsXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQWNjZWxlcm9tZXRlck1nciB7XG5cbiAgICBzdGF0aWMgQWNjZWxlckZ1bjoocmVzKT0+dm9pZCA9IG51bGw7XG5cbiAgICBzdGF0aWMgVml2b0FjY0Z1bmVzOkZ1bmN0aW9uW109W11cblxuICAgIC8qKlxuICAgICogXG4gICAgKiBAcGFyYW0gQWNjRnVuKHJlcykg5Yqg6YCf5bqm6K6h5Y+Y5YyW5pe255qE6L+Q6KGM6YC76L6RICByZXMg77yae3gseSx6fVxuICAgICovXG4gICAgcHVibGljIHN0YXRpYyBTdGFydEFjY2VsZXJvbWV0ZXIoQWNjRnVuPzogKHJlcykgPT4gdm9pZCkge1xuICAgICAgICBjb25zb2xlLmxvZyhcIuiwg+eUqOS6hlwiKTtcbiAgICAgICAgc3dpdGNoIChjYy5zeXMucGxhdGZvcm0pIHtcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLldFQ0hBVF9HQU1FX1NVQjpcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLldFQ0hBVF9HQU1FOiB7XG5cbiAgICAgICAgICAgICAgICAvLyBpZihjYy5zKVxuICAgICAgICAgICAgICAgIHRoaXMuVml2b0FjY0Z1bmVzLnB1c2goQWNjRnVuKTtcbiAgICAgICAgICAgICAgICB3aW5kb3dbXCJ3eFwiXS5zdGFydEFjY2VsZXJvbWV0ZXIoXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGludGVydmFsOiAnZ2FtZScsXG4gICAgICAgICAgICAgICAgICAgICAgICBzdWNjZXNzKCkgeyBjb25zb2xlLmxvZyhcIuiwg+eUqOWKoOmAn+W6puiuoeaIkOWKn++8gVwiKSB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgZmFpbCgpIHsgY29uc29sZS5sb2coXCLliqDpgJ/luqborqHosIPnlKjlpLHotKXvvIFcIikgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlKCkgeyBjb25zb2xlLmxvZyhcIuWwneivleiwg+eUqOWKoOmAn+W6puiuoe+8gVwiKSB9XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHdpbmRvd1tcInd4XCJdLm9uQWNjZWxlcm9tZXRlckNoYW5nZSgocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBmdW5lcyA9IHRoaXMuVml2b0FjY0Z1bmVzO1xuXG4gICAgICAgICAgICAgICAgICAgIGxldCBkaXIgPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIj8/Pz9cIilcbiAgICAgICAgICAgICAgICAgICAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGZ1bmVzLmxlbmd0aDsgaW5kZXgrKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZWxlbWVudCA9IGZ1bmVzW2luZGV4XTtcbiAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgICAgICAgaWYoaGFsbC5QbGF0RnJvbT09XCJpb3NcIil7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlyID0gcmVzO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpci54ICo9LTE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlyLnkgKj0tMTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXIueiAqPSAtMTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpciA9IHJlcy5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBlbGVtZW50ICYmIGVsZW1lbnQoZGlyKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuQllURURBTkNFX0dBTUU6XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5CWVRFREFOQ0VfR0FNRV9TVUI6IHtcbiAgICAgICAgICAgICAgICB3aW5kb3dbXCJ0dFwiXS5zdGFydEFjY2VsZXJvbWV0ZXIoXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3MocmVzKSB7IGNvbnNvbGUubG9nKHJlcy5lcnJNc2csIFwi5Yqg6YCf5bqm6K6h6LCD55So5oiQ5Yqf77yBXCIpOyB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgZmFpbChyZXMpIHsgY29uc29sZS5sb2cocmVzLmVyck1zZywgXCLliqDpgJ/luqborqHosIPnlKjlpLHotKXvvIFcIik7IH0sXG4gICAgICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZSgpIHsgY29uc29sZS5sb2coXCLlsJ3or5XosIPnlKjliqDpgJ/luqborqHvvIFcIik7IH1cbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgd2luZG93W1widHRcIl0ub25BY2NlbGVyb21ldGVyQ2hhbmdlKChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgLy8gY29uc29sZS53YXJuKHJlcyk7XG4gICAgICAgICAgICAgICAgICAgIEFjY0Z1biAmJiBBY2NGdW4oe3g6LXJlcy54KjEwLHk6LXJlcy55KjEwLHo6LXJlcy56KjEwfSk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5WSVZPX0dBTUU6IHtcbiAgICAgICAgICAgICAgICB3aW5kb3dbJ3FnJ10uc3Vic2NyaWJlQ29tcGFzcyh7XG4gICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrOiBmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBBY2NGdW4gJiYgQWNjRnVuKHJlcyk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLk9QUE9fR0FNRToge1xuICAgICAgICAgICAgICAgIHdpbmRvd1tcInFnXCJdLnN0YXJ0QWNjZWxlcm9tZXRlcihcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2VzcyhyZXMpIHsgY29uc29sZS5sb2cocmVzLmVyck1zZywgXCLliqDpgJ/luqborqHosIPnlKjmiJDlip/vvIFcIik7IH0sXG4gICAgICAgICAgICAgICAgICAgICAgICBmYWlsKHJlcykgeyBjb25zb2xlLmxvZyhyZXMuZXJyTXNnLCBcIuWKoOmAn+W6puiuoeiwg+eUqOWksei0pe+8gVwiKTsgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlKCkgeyBjb25zb2xlLmxvZyhcIuWwneivleiwg+eUqOWKoOmAn+W6puiuoe+8gVwiKTsgfVxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB3aW5kb3dbXCJxZ1wiXS5vbkFjY2VsZXJvbWV0ZXJDaGFuZ2UoKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgICAgICBBY2NGdW4gJiYgQWNjRnVuKHJlcylcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICBpZiAoY2Muc3lzLmlzTmF0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChjYy5zeXMucGxhdGZvcm0gPT0gMyB8fCBjYy5zeXMucGxhdGZvcm0gPT0gNCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgd2luZG93Wydrd2FpZ2FtZSddLnN0YXJ0RGV2aWNlTW90aW9uTGlzdGVuaW5nKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW50ZXJ2YWw6XCJnYW1lXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3MocmVzKSB7IGNvbnNvbGUubG9nKHJlcy5lcnJNc2csIFwi5Yqg6YCf5bqm6K6h6LCD55So5oiQ5Yqf77yBXCIpOyB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmYWlsKHJlcykgeyBjb25zb2xlLmxvZyhyZXMuZXJyTXNnLCBcIuWKoOmAn+W6puiuoeiwg+eUqOWksei0pe+8gVwiKTsgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29tcGxldGUoKSB7IGNvbnNvbGUubG9nKFwi5bCd6K+V6LCD55So5Yqg6YCf5bqm6K6h77yBXCIpOyB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aW5kb3dbJ2t3YWlnYW1lJ10ub25EZXZpY2VNb3Rpb25DaGFuZ2UoKHJlcyk9PlxuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCByOmFueSA9IHt9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHIueCA9IHJlcy5hbHBoYTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByLnkgPSByZXMuYmV0YTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByLnogPSByZXMuZ2FtbWE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgQWNjRnVuJiZBY2NGdW4ocik7XG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuQWNjZWxlckZ1biA9IChyZXMpPT5cbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgciA9cmVzLmFjY2VsZXJhdGlvbkluY2x1ZGluZ0dyYXZpdHk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgQWNjRnVuKHIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgLy9kZXZpY2Vtb3Rpb25cbiAgICAgICAgICAgICAgICAgICAgICAgIC8vZGV2aWNlb3JpZW50YXRpb25cbiAgICAgICAgICAgICAgICAgICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdkZXZpY2Vtb3Rpb24nLHRoaXMuQWNjZWxlckZ1biwgZmFsc2UpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHVibGljIHN0YXRpYyBTdG9wQWNjZWxlcm9tZXRlckZ1bigpe1xuICAgICAgICBcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RhdGljIFN0b3BBY2NlbGVyb21ldGVyKCkge1xuICAgICAgICBzd2l0Y2ggKGNjLnN5cy5wbGF0Zm9ybSkge1xuICAgICAgICAgICAgY2FzZSBjYy5zeXMuV0VDSEFUX0dBTUVfU1VCOlxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuV0VDSEFUX0dBTUU6IHtcbiAgICAgICAgICAgICAgICAvLyDlvq7kv6FcbiAgICAgICAgICAgICAgICB3aW5kb3dbXCJ3eFwiXS5zdG9wQWNjZWxlcm9tZXRlcihcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2VzcygpIHsgY29uc29sZS5sb2coXCLlgZznlKjliqDpgJ/luqborqHmiJDlip/vvIFcIikgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGZhaWwoKSB7IGNvbnNvbGUubG9nKFwi5YGc55So5Yqg6YCf5bqm6K6h5aSx6LSl77yBXCIpIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZSgpIHsgY29uc29sZS5sb2coXCLlsJ3or5XlgZznlKjliqDpgJ/luqborqFcIikgfVxuICAgICAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIHRoaXMuVml2b0FjY0Z1bmVzPVtdXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5CWVRFREFOQ0VfR0FNRTpcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLkJZVEVEQU5DRV9HQU1FX1NVQjoge1xuICAgICAgICAgICAgICAgIC8v5aS05p2hXG4gICAgICAgICAgICAgICAgd2luZG93W1widHRcIl0uc3RvcEFjY2VsZXJvbWV0ZXIoXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3MoKSB7IGNvbnNvbGUubG9nKFwi5YGc55So5Yqg6YCf5bqm6K6h5oiQ5Yqf77yBXCIpIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICBmYWlsKCkgeyBjb25zb2xlLmxvZyhcIuWBnOeUqOWKoOmAn+W6puiuoeWksei0pe+8gVwiKSB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgY29tcGxldGUoKSB7IGNvbnNvbGUubG9nKFwi5bCd6K+V5YGc55So5Yqg6YCf5bqm6K6hXCIpIH1cbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5WSVZPX0dBTUU6IHtcbiAgICAgICAgICAgICAgICB3aW5kb3dbJ3FnJ10uc3Vic2NyaWJlQ29tcGFzcyh7XG4gICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrOiBmdW5jdGlvbiAoZGF0YSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLlgZznlKjliqDpgJ/luqborqFcIilcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5PUFBPX0dBTUU6IHtcbiAgICAgICAgICAgICAgICB3aW5kb3dbJ3FnJ10uc3RvcEFjY2VsZXJvbWV0ZXIoe1xuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzKCkgeyBjb25zb2xlLmxvZyhcIuWBnOeUqOWKoOmAn+W6puiuoeaIkOWKn++8gVwiKSB9LFxuICAgICAgICAgICAgICAgICAgICBmYWlsKCkgeyBjb25zb2xlLmxvZyhcIuWBnOeUqOWKoOmAn+W6puiuoeWksei0pe+8gVwiKSB9LFxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZSgpIHsgY29uc29sZS5sb2coXCLlsJ3or5XlgZznlKjliqDpgJ/luqborqFcIikgfVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgICAgICAgICAgaWYgKGNjLnN5cy5pc05hdGl2ZSkge1xuXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGNjLnN5cy5wbGF0Zm9ybSA9PSAzIHx8IGNjLnN5cy5wbGF0Zm9ybSA9PSA0KSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL1RPRE8g5b+r5omL5Yqg6YCf6K6hICDnlLHkuo7lv6vmiYvmsqHmnInliqDpgJ/orqHov5nph4zkvb/nlKjnmoTmmK/ojrflj5borr7lpIfmlrnlkJHmjqXlj6NcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpbmRvd1tcImt3YWlnYW1lXCJdLnN0b3BEZXZpY2VNb3Rpb25MaXN0ZW5pbmcoKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKFwiZGV2aWNlbW90aW9uXCIsIHRoaXMuQWNjZWxlckZ1biwgZmFsc2UpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxufVxuIl19