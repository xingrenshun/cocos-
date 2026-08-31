
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/GyroscopeMgr.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1bc20ctx7ZHxY2esMDrK6cg', 'GyroscopeMgr');
// scripts/Game/GyroscopeMgr.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var GyroscopeMgr = /** @class */ (function (_super) {
    __extends(GyroscopeMgr, _super);
    function GyroscopeMgr() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    /**
     * 开始监听陀螺仪
     * @param GyriFun(res)  res：
     * {
        x	number	x 轴的角速度
        y	number	y 轴的角速度
        z	number	z 轴的角速度
        h5 没有以下属性 需要自己算
        roll	number	方位角，围绕 z 轴旋转角度
        pitch	number	俯仰角，围绕 x 轴旋转角度
        yaw	number	倾侧角，围绕 y 轴旋转角度}
     */
    GyroscopeMgr.startGyroscope = function (GyriFun) {
        switch (cc.sys.platform) {
            case cc.sys.WECHAT_GAME_SUB:
            case cc.sys.WECHAT_GAME: {
                window["wx"].startGyroscope({
                    interval: 'game',
                    success: function () { console.log("调用陀螺仪成功！"); },
                    fail: function () { console.log("调用陀螺仪失败！"); },
                    complete: function () { console.log("尝试调用陀螺仪！"); }
                });
                window["wx"].onGyroscopeChange(function (res) {
                    GyriFun && GyriFun(res);
                });
                break;
            }
            case cc.sys.BYTEDANCE_GAME:
            case cc.sys.BYTEDANCE_GAME_SUB: {
                window["tt"].startGyroscope({
                    interval: 20,
                    success: function () { console.log("调用陀螺仪成功!"); },
                    fail: function (res) { console.log(res.errMsg, "调用陀螺仪失败！"); },
                    complete: function () { console.log("尝试调用陀螺仪！"); }
                });
                window["tt"].onGyroscopeChange(function (res) {
                    GyriFun && GyriFun(res);
                });
                break;
            }
            case cc.sys.VIVO_GAME: {
                //TODO vivo陀螺仪  vivo没有陀螺仪...
                break;
            }
            case cc.sys.OPPO_GAME: {
                window['qg'].startGyroscope({
                    interval: 'game',
                    success: function (res) { console.log(res); },
                    fail: function (err) { console.log(err); },
                    complete: function () { }
                });
                break;
            }
            default: {
                if (cc.sys.isNative) {
                    //TODO 
                }
                else {
                    if (cc.sys.platform == 3 || cc.sys.platform == 4) {
                        //TODO 快手陀螺仪  快手没有陀螺仪...
                    }
                    else {
                        this.GyoscopeFun = function (res) {
                            var data = {};
                            data.x = res.alpha;
                            data.y = res.beta;
                            data.z = res.gamma;
                            GyriFun && GyriFun(data);
                        };
                        window.addEventListener('deviceorientation', this.GyoscopeFun, false);
                    }
                }
                break;
            }
        }
    };
    /**
     * 停用陀螺仪
     */
    GyroscopeMgr.stopGyroscope = function () {
        switch (cc.sys.platform) {
            case cc.sys.WECHAT_GAME_SUB:
            case cc.sys.WECHAT_GAME: {
                window["wx"].stopGyroscope({
                    success: function () { console.log("停用陀螺仪成功！"); },
                    fail: function () { console.log("停用陀螺仪失败！"); },
                    complete: function () { console.log("尝试停用陀螺仪！"); }
                });
                window['wx'].offGyroscopeChange();
                break;
            }
            case cc.sys.BYTEDANCE_GAME:
            case cc.sys.BYTEDANCE_GAME_SUB: {
                window["tt"].stopGyroscope({
                    success: function () { console.log("停用陀螺仪成功！"); },
                    fail: function () { console.log("停用陀螺仪失败！"); },
                    complete: function () { console.log("尝试停用陀螺仪！"); }
                });
                window['tt'].offGyroscopeChange();
                break;
            }
            case cc.sys.VIVO_GAME: {
                break;
            }
            case cc.sys.OPPO_GAME: {
                window['qg'].stopGyroscope({
                    success: function (res) { console.log("陀螺仪停用成功", res); },
                    fail: function (err) { console.log("陀螺仪停用失败", err); },
                    complete: function () { console.log("尝试停用陀螺仪！"); }
                });
                window['qg'].offGyroscopeChange();
                break;
            }
            default: {
                if (cc.sys.isNative) {
                }
                else {
                    if (cc.sys.platform == 3 || cc.sys.platform == 4) {
                    }
                    else {
                        window.removeEventListener('deviceorientation', this.GyoscopeFun, false);
                    }
                }
                break;
            }
        }
    };
    GyroscopeMgr.GyoscopeFun = null;
    GyroscopeMgr = __decorate([
        ccclass
    ], GyroscopeMgr);
    return GyroscopeMgr;
}(cc.Component));
exports.default = GyroscopeMgr;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcR3lyb3Njb3BlTWdyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxvQkFBb0I7QUFDcEIsd0VBQXdFO0FBQ3hFLG1CQUFtQjtBQUNuQixrRkFBa0Y7QUFDbEYsOEJBQThCO0FBQzlCLGtGQUFrRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRTVFLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQTBDLGdDQUFZO0lBQXREOztJQTJJQSxDQUFDO0lBdklHOzs7Ozs7Ozs7OztPQVdHO0lBQ0ksMkJBQWMsR0FBckIsVUFBc0IsT0FBbUI7UUFFckMsUUFBUSxFQUFFLENBQUMsR0FBRyxDQUFDLFFBQVEsRUFBRTtZQUNyQixLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsZUFBZSxDQUFDO1lBQzVCLEtBQUssRUFBRSxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQztnQkFDckIsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLGNBQWMsQ0FDdkI7b0JBQ0ksUUFBUSxFQUFFLE1BQU07b0JBQ2hCLE9BQU8sZ0JBQUcsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFBLENBQUM7b0JBQ25DLElBQUksZ0JBQUcsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFBLENBQUM7b0JBQ2hDLFFBQVEsZ0JBQUcsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFBLENBQUM7aUJBQ3ZDLENBQUMsQ0FBQTtnQkFDRixNQUFNLENBQUMsSUFBSSxDQUFDLENBQUMsaUJBQWlCLENBQUMsVUFBQyxHQUFHO29CQUUvQixPQUFPLElBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO2dCQUMxQixDQUFDLENBQUMsQ0FBQztnQkFDUCxNQUFNO2FBQ1Q7WUFDRCxLQUFLLEVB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RUFBRSxjQUFZLE9BQU8sQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQSxDQUFDO2lCQUNsRCxDQUFDLENBQUM7Z0JBQ0gsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLGtCQUFrQixFQUFFLENBQUM7Z0JBQ2xDLE1BQU07YUFDVDtZQUNELE9BQU8sQ0FBQyxDQUFDO2dCQUNMLElBQUksRUFBRSxDQUFDLEdBQUcsQ0FBQyxRQUFRLEVBQUU7aUJBRXBCO3FCQUFNO29CQUNILElBQUksRUFBRSxDQUFDLEdBQUcsQ0FBQyxRQUFRLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQyxHQUFHLENBQUMsUUFBUSxJQUFJLENBQUMsRUFBRTtxQkFFakQ7eUJBQU07d0JBQ0gsTUFBTSxDQUFDLG1CQUFtQixDQUFDLG1CQUFtQixFQUFDLElBQUksQ0FBQyxXQUFXLEVBQUUsS0FBSyxDQUFDLENBQUM7cUJBQzNFO2lCQUNKO2dCQUNELE1BQU07YUFDVDtTQUNKO0lBQ0wsQ0FBQztJQXhJTSx3QkFBVyxHQUFlLElBQUksQ0FBQztJQUZyQixZQUFZO1FBRGhDLE9BQU87T0FDYSxZQUFZLENBMkloQztJQUFELG1CQUFDO0NBM0lELEFBMklDLENBM0l5QyxFQUFFLENBQUMsU0FBUyxHQTJJckQ7a0JBM0lvQixZQUFZIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gTGVhcm4gVHlwZVNjcmlwdDpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL3R5cGVzY3JpcHQuaHRtbFxuLy8gTGVhcm4gQXR0cmlidXRlOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvcmVmZXJlbmNlL2F0dHJpYnV0ZXMuaHRtbFxuLy8gTGVhcm4gbGlmZS1jeWNsZSBjYWxsYmFja3M6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy9saWZlLWN5Y2xlLWNhbGxiYWNrcy5odG1sXG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR3lyb3Njb3BlTWdyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIHN0YXRpYyBHeW9zY29wZUZ1bjoocmVzKT0+dm9pZCA9IG51bGw7XG5cbiAgICAvKipcbiAgICAgKiDlvIDlp4vnm5HlkKzpmYDonrrku6pcbiAgICAgKiBAcGFyYW0gR3lyaUZ1bihyZXMpICByZXPvvJpcbiAgICAgKiB7XG4gICAgICAgIHhcdG51bWJlclx0eCDovbTnmoTop5LpgJ/luqZcbiAgICAgICAgeVx0bnVtYmVyXHR5IOi9tOeahOinkumAn+W6plxuICAgICAgICB6XHRudW1iZXJcdHog6L2055qE6KeS6YCf5bqmXG4gICAgICAgIGg1IOayoeacieS7peS4i+WxnuaApyDpnIDopoHoh6rlt7HnrpcgXG4gICAgICAgIHJvbGxcdG51bWJlclx05pa55L2N6KeS77yM5Zu057uVIHog6L205peL6L2s6KeS5bqmXG4gICAgICAgIHBpdGNoXHRudW1iZXJcdOS/r+S7sOinku+8jOWbtOe7lSB4IOi9tOaXi+i9rOinkuW6plxuICAgICAgICB5YXdcdG51bWJlclx05YC+5L6n6KeS77yM5Zu057uVIHkg6L205peL6L2s6KeS5bqmfSBcbiAgICAgKi9cbiAgICBzdGF0aWMgc3RhcnRHeXJvc2NvcGUoR3lyaUZ1bjoocmVzKT0+dm9pZClcbiAgICB7XG4gICAgICAgIHN3aXRjaCAoY2Muc3lzLnBsYXRmb3JtKSB7XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5XRUNIQVRfR0FNRV9TVUI6XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5XRUNIQVRfR0FNRToge1xuICAgICAgICAgICAgICAgIHdpbmRvd1tcInd4XCJdLnN0YXJ0R3lyb3Njb3BlKFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpbnRlcnZhbDogJ2dhbWUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2Vzcygpe2NvbnNvbGUubG9nKFwi6LCD55So6ZmA6J665Luq5oiQ5Yqf77yBXCIpO30sXG4gICAgICAgICAgICAgICAgICAgICAgICBmYWlsKCl7Y29uc29sZS5sb2coXCLosIPnlKjpmYDonrrku6rlpLHotKXvvIFcIik7fSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlKCl7Y29uc29sZS5sb2coXCLlsJ3or5XosIPnlKjpmYDonrrku6rvvIFcIik7fVxuICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICB3aW5kb3dbXCJ3eFwiXS5vbkd5cm9zY29wZUNoYW5nZSgocmVzKT0+XG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIEd5cmlGdW4mJkd5cmlGdW4ocmVzKTtcbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5CWVRFREFOQ0VfR0FNRTpcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLkJZVEVEQU5DRV9HQU1FX1NVQjoge1xuICAgICAgICAgICAgICAgIHdpbmRvd1tcInR0XCJdLnN0YXJ0R3lyb3Njb3BlKFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgaW50ZXJ2YWw6IDIwLFxuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzKCl7Y29uc29sZS5sb2coXCLosIPnlKjpmYDonrrku6rmiJDlip8hXCIpO30sXG4gICAgICAgICAgICAgICAgICAgIGZhaWwocmVzKXtjb25zb2xlLmxvZyhyZXMuZXJyTXNnLFwi6LCD55So6ZmA6J665Luq5aSx6LSl77yBXCIpO30sXG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlKCl7Y29uc29sZS5sb2coXCLlsJ3or5XosIPnlKjpmYDonrrku6rvvIFcIik7fVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHdpbmRvd1tcInR0XCJdLm9uR3lyb3Njb3BlQ2hhbmdlKChyZXMpPT5cbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgIEd5cmlGdW4mJkd5cmlGdW4ocmVzKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLlZJVk9fR0FNRToge1xuICAgICAgICAgICAgICAgIC8vVE9ETyB2aXZv6ZmA6J665LuqICB2aXZv5rKh5pyJ6ZmA6J665LuqLi4uXG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5PUFBPX0dBTUU6IHtcbiAgICAgICAgICAgICAgICB3aW5kb3dbJ3FnJ10uc3RhcnRHeXJvc2NvcGUoe1xuICAgICAgICAgICAgICAgICAgICBpbnRlcnZhbDogJ2dhbWUnLFxuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzOiBmdW5jdGlvbihyZXMpIHsgY29uc29sZS5sb2cocmVzKTt9LFxuICAgICAgICAgICAgICAgICAgICBmYWlsOiBmdW5jdGlvbihlcnIpIHsgY29uc29sZS5sb2coZXJyKTt9LFxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZTogZnVuY3Rpb24oKSB7fVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDoge1xuICAgICAgICAgICAgICAgIGlmIChjYy5zeXMuaXNOYXRpdmUpIHtcbiAgICAgICAgICAgICAgICAgICAgLy9UT0RPIFxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChjYy5zeXMucGxhdGZvcm0gPT0gMyB8fCBjYy5zeXMucGxhdGZvcm0gPT0gNCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgLy9UT0RPIOW/q+aJi+mZgOieuuS7qiAg5b+r5omL5rKh5pyJ6ZmA6J665LuqLi4uXG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLkd5b3Njb3BlRnVuPShyZXMpPT5cbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZGF0YTphbnkgPSB7fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEueCA9IHJlcy5hbHBoYTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYXRhLnkgPSByZXMuYmV0YTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYXRhLnogPSByZXMuZ2FtbWE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgR3lyaUZ1biYmR3lyaUZ1bihkYXRhKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdkZXZpY2VvcmllbnRhdGlvbicsdGhpcy5HeW9zY29wZUZ1biwgZmFsc2UpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIC8qKlxuICAgICAqIOWBnOeUqOmZgOieuuS7qlxuICAgICAqL1xuICAgIHN0YXRpYyBzdG9wR3lyb3Njb3BlKClcbiAgICB7XG4gICAgICAgIHN3aXRjaCAoY2Muc3lzLnBsYXRmb3JtKSB7XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5XRUNIQVRfR0FNRV9TVUI6XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5XRUNIQVRfR0FNRToge1xuICAgICAgICAgICAgICAgIHdpbmRvd1tcInd4XCJdLnN0b3BHeXJvc2NvcGUoXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzKCl7Y29uc29sZS5sb2coXCLlgZznlKjpmYDonrrku6rmiJDlip/vvIFcIik7fSxcbiAgICAgICAgICAgICAgICAgICAgZmFpbCgpe2NvbnNvbGUubG9nKFwi5YGc55So6ZmA6J665Luq5aSx6LSl77yBXCIpO30sXG4gICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlKCl7Y29uc29sZS5sb2coXCLlsJ3or5XlgZznlKjpmYDonrrku6rvvIFcIik7fVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHdpbmRvd1snd3gnXS5vZmZHeXJvc2NvcGVDaGFuZ2UoKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuQllURURBTkNFX0dBTUU6XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5CWVRFREFOQ0VfR0FNRV9TVUI6IHtcbiAgICAgICAgICAgICAgICB3aW5kb3dbXCJ0dFwiXS5zdG9wR3lyb3Njb3BlKFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgc3VjY2Vzcygpe2NvbnNvbGUubG9nKFwi5YGc55So6ZmA6J665Luq5oiQ5Yqf77yBXCIpO30sXG4gICAgICAgICAgICAgICAgICAgIGZhaWwoKXtjb25zb2xlLmxvZyhcIuWBnOeUqOmZgOieuuS7quWksei0pe+8gVwiKTt9LFxuICAgICAgICAgICAgICAgICAgICBjb21wbGV0ZSgpe2NvbnNvbGUubG9nKFwi5bCd6K+V5YGc55So6ZmA6J665Luq77yBXCIpO31cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB3aW5kb3dbJ3R0J10ub2ZmR3lyb3Njb3BlQ2hhbmdlKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLlZJVk9fR0FNRToge1xuICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuT1BQT19HQU1FOiB7XG4gICAgICAgICAgICAgICAgd2luZG93WydxZyddLnN0b3BHeXJvc2NvcGUoe1xuICAgICAgICAgICAgICAgICAgICBzdWNjZXNzOiBmdW5jdGlvbihyZXMpIHsgY29uc29sZS5sb2coXCLpmYDonrrku6rlgZznlKjmiJDlip9cIixyZXMpOyB9LFxuICAgICAgICAgICAgICAgICAgICBmYWlsOiBmdW5jdGlvbihlcnIpIHsgY29uc29sZS5sb2coXCLpmYDonrrku6rlgZznlKjlpLHotKVcIiwgZXJyKTsgfSxcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGU6IGZ1bmN0aW9uKCkge2NvbnNvbGUubG9nKFwi5bCd6K+V5YGc55So6ZmA6J665Luq77yBXCIpO31cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB3aW5kb3dbJ3FnJ10ub2ZmR3lyb3Njb3BlQ2hhbmdlKCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBkZWZhdWx0OiB7XG4gICAgICAgICAgICAgICAgaWYgKGNjLnN5cy5pc05hdGl2ZSkge1xuICAgICAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBpZiAoY2Muc3lzLnBsYXRmb3JtID09IDMgfHwgY2Muc3lzLnBsYXRmb3JtID09IDQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2RldmljZW9yaWVudGF0aW9uJyx0aGlzLkd5b3Njb3BlRnVuLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG4iXX0=