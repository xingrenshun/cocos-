
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/logService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '29d69mJwcND34xgZpSpnvrH', 'logService');
// scripts/engines/services/logService.ts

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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOG_LEVEL = void 0;
var superService_1 = require("./superService");
var gameConfig_1 = require("../configs/gameConfig");
//日志输出等级
var LOG_LEVEL;
(function (LOG_LEVEL) {
    LOG_LEVEL[LOG_LEVEL["debug"] = 0] = "debug";
    LOG_LEVEL[LOG_LEVEL["log"] = 1] = "log";
    LOG_LEVEL[LOG_LEVEL["info"] = 2] = "info";
    LOG_LEVEL[LOG_LEVEL["warn"] = 3] = "warn";
    LOG_LEVEL[LOG_LEVEL["error"] = 4] = "error";
    LOG_LEVEL[LOG_LEVEL["empty"] = 5] = "empty"; //无输出
    //group
    //groupEnd
})(LOG_LEVEL = exports.LOG_LEVEL || (exports.LOG_LEVEL = {}));
var LogService = /** @class */ (function (_super) {
    __extends(LogService, _super);
    //
    function LogService() {
        var _this = _super.call(this) || this;
        //
        _this.className = '日志服务';
        //日志等级
        _this.m_logLevel = LOG_LEVEL.debug;
        //
        _this.m_screenLog = null;
        //
        _this.m_needPrintText = [];
        return _this;
    }
    //
    LogService.prototype.loadService = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadService.call(this)];
                    case 1:
                        _a.sent();
                        if (!gameConfig_1.default.LOG_SERVICE_OPEN) {
                            return [2 /*return*/, Promise.resolve()];
                        }
                        this.m_logLevel = gameConfig_1.default.CONSOLE_LOG_LEVEL;
                        //
                        this.registerConsoleAgent();
                        return [2 /*return*/];
                }
            });
        });
    };
    //注册代理
    LogService.prototype.registerConsoleAgent = function () {
        //
        this.m_debug = console.debug;
        this.m_log = console.log;
        this.m_info = console.info;
        this.m_warn = console.warn;
        this.m_error = console.error;
        //
        //监听屏幕打印
        console.error = this.onScreenPrint.bind(this, LOG_LEVEL.error);
        console.warn = this.onScreenPrint.bind(this, LOG_LEVEL.warn);
        console.info = this.onScreenPrint.bind(this, LOG_LEVEL.info);
        console.log = this.onScreenPrint.bind(this, LOG_LEVEL.log);
        console.debug = this.onScreenPrint.bind(this, LOG_LEVEL.debug);
        //
    };
    LogService.prototype.onScreenPrint = function (logLevel) {
        var _this = this;
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        var color = cc.Color.WHITE;
        var text = '';
        var t = new Date();
        var time = t.getHours() + ":" + t.getMinutes() + ":" + t.getSeconds() + "." + t.getTime() % 1000;
        switch (logLevel) {
            case LOG_LEVEL.empty: {
                break;
            }
            case LOG_LEVEL.error: {
                this.m_error.apply(this, __spreadArrays([text], args));
                text = '[ERROR]';
                text += time + ":";
                color = cc.color(0xEE, 0x00, 0x00);
                break;
            }
            case LOG_LEVEL.warn: {
                text = '[WARN]';
                text += time + ":";
                this.m_warn.apply(this, __spreadArrays([text], args));
                color = cc.color(0xee, 0xee, 0x00);
                break;
            }
            case LOG_LEVEL.info: {
                text = '[INFO]';
                text += time + ":";
                this.m_info.apply(this, __spreadArrays([text], args));
                color = cc.color(0x00, 0xee, 0x00);
                break;
            }
            case LOG_LEVEL.log: {
                text = '[LOG]';
                text += time + ":";
                this.m_log.apply(this, __spreadArrays([text], args));
                color = cc.color(0xff, 0xff, 0xff);
                break;
            }
            case LOG_LEVEL.debug: {
                text = '[DEBUG]';
                text += time + ":";
                this.m_debug.apply(this, __spreadArrays([text], args));
                color = cc.color(0xcc, 0xcc, 0xcc);
                break;
            }
        }
        //合并输出
        args.forEach(function (value) {
            if (typeof value == 'object') {
                try {
                    text += JSON.stringify(value);
                }
                catch (e) {
                    text += value.toString();
                }
            }
            else {
                text += value;
            }
        });
        //添加日志
        if (!this.m_screenLog) {
            this.m_needPrintText.push({ text: text, color: color });
            return;
        }
        if (this.m_needPrintText.length > 0) {
            this.m_needPrintText.forEach(function (value) {
                _this.m_screenLog.addLog(value.text, value.color);
            });
            this.m_needPrintText.length = 0;
        }
        this.m_screenLog.addLog(text, color);
    };
    //添加屏幕打印
    LogService.prototype.addScreenPrint = function (logComponent) {
        this.m_screenLog = logComponent;
    };
    return LogService;
}(superService_1.default));
exports.default = LogService;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXGxvZ1NlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrQ0FBMEM7QUFDMUMsb0RBQStDO0FBRy9DLFFBQVE7QUFDUixJQUFZLFNBU1g7QUFURCxXQUFZLFNBQVM7SUFDakIsMkNBQUssQ0FBQTtJQUNMLHVDQUFHLENBQUE7SUFDSCx5Q0FBSSxDQUFBO0lBQ0oseUNBQUksQ0FBQTtJQUNKLDJDQUFLLENBQUE7SUFDTCwyQ0FBSyxDQUFBLENBQUEsS0FBSztJQUNWLE9BQU87SUFDUCxVQUFVO0FBQ2QsQ0FBQyxFQVRXLFNBQVMsR0FBVCxpQkFBUyxLQUFULGlCQUFTLFFBU3BCO0FBT0Q7SUFBd0MsOEJBQVk7SUFpQmhELEVBQUU7SUFDRjtRQUFBLFlBQ0ksaUJBQU8sU0FDVjtRQW5CRCxFQUFFO1FBQ1EsZUFBUyxHQUFXLE1BQU0sQ0FBQztRQUVyQyxNQUFNO1FBQ0UsZ0JBQVUsR0FBYyxTQUFTLENBQUMsS0FBSyxDQUFDO1FBT2hELEVBQUU7UUFDTSxpQkFBVyxHQUFjLElBQUksQ0FBQztRQUN0QyxFQUFFO1FBQ00scUJBQWUsR0FBa0IsRUFBRSxDQUFDOztJQUs1QyxDQUFDO0lBRUQsRUFBRTtJQUNJLGdDQUFXLEdBQWpCO3VDQUFxQixPQUFPOzs7NEJBQ3hCLHFCQUFNLGlCQUFNLFdBQVcsV0FBRSxFQUFBOzt3QkFBekIsU0FBeUIsQ0FBQzt3QkFDMUIsSUFBSSxDQUFDLG9CQUFVLENBQUMsZ0JBQWdCLEVBQUU7NEJBQzlCLHNCQUFPLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBQzt5QkFDNUI7d0JBQ0QsSUFBSSxDQUFDLFVBQVUsR0FBRyxvQkFBVSxDQUFDLGlCQUFpQixDQUFDO3dCQUMvQyxFQUFFO3dCQUNGLElBQUksQ0FBQyxvQkFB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UUFDSCxNQUFNO1FBQ04sSUFBSSxDQUFDLElBQUksQ0FBQyxXQUFXLEVBQUU7WUFDbkIsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsRUFBQyxJQUFJLE1BQUEsRUFBRSxLQUFLLE9BQUEsRUFBQyxDQUFDLENBQUM7WUFDekMsT0FBTztTQUNWO1FBQ0QsSUFBSSxJQUFJLENBQUMsZUFBZSxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUU7WUFDakMsSUFBSSxDQUFDLGVBQWUsQ0FBQyxPQUFPLENBQUMsVUFBQSxLQUFLO2dCQUM5QixLQUFJLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsSUFBSSxFQUFFLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUNyRCxDQUFDLENBQUMsQ0FBQTtZQUNGLElBQUksQ0FBQyxlQUFlLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQztTQUNuQztRQUNELElBQUksQ0FBQyxXQUFXLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsQ0FBQztJQUN6QyxDQUFDO0lBRUQsUUFBUTtJQUNSLG1DQUFjLEdBQWQsVUFBZSxZQUF1QjtRQUNsQyxJQUFJLENBQUMsV0FBVyxHQUFHLFlBQVksQ0FBQztJQUNwQyxDQUFDO0lBQ0wsaUJBQUM7QUFBRCxDQTlIQSxBQThIQyxDQTlIdUMsc0JBQVksR0E4SG5EIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHN1cGVyU2VydmljZSBmcm9tIFwiLi9zdXBlclNlcnZpY2VcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBsb2dTY3JlZW4gZnJvbSBcIi4uLy4uL08xTW9kdWxlUmVzL2ZyYW1lL2xvZ1NjcmVlblwiO1xuXG4vL+aXpeW/l+i+k+WHuuetiee6p1xuZXhwb3J0IGVudW0gTE9HX0xFVkVMIHtcbiAgICBkZWJ1ZyxcbiAgICBsb2csXG4gICAgaW5mbyxcbiAgICB3YXJuLFxuICAgIGVycm9yLFxuICAgIGVtcHR5Ly/ml6DovpPlh7pcbiAgICAvL2dyb3VwXG4gICAgLy9ncm91cEVuZFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIE5lZWRBZGRUZXh0IHtcbiAgICB0ZXh0OiBzdHJpbmc7XG4gICAgY29sb3I6IGNjLkNvbG9yO1xufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMb2dTZXJ2aWNlIGV4dGVuZHMgc3VwZXJTZXJ2aWNlIHtcbiAgICAvL1xuICAgIHByb3RlY3RlZCBjbGFzc05hbWU6IHN0cmluZyA9ICfml6Xlv5fmnI3liqEnO1xuXG4gICAgLy/ml6Xlv5fnrYnnuqdcbiAgICBwcml2YXRlIG1fbG9nTGV2ZWw6IExPR19MRVZFTCA9IExPR19MRVZFTC5kZWJ1ZztcbiAgICAvL1xuICAgIHByaXZhdGUgbV9kZWJ1ZzogKC4uLmFyZ3MpID0+IGFueTtcbiAgICBwcml2YXRlIG1fbG9nOiAoLi4uYXJncykgPT4gYW55O1xuICAgIHByaXZhdGUgbV9pbmZvOiAoLi4uYXJncykgPT4gYW55O1xuICAgIHByaXZhdGUgbV93YXJuOiAoLi4uYXJncykgPT4gYW55O1xuICAgIHByaXZhdGUgbV9lcnJvcjogKC4uLmFyZ3MpID0+IGFueTtcbiAgICAvL1xuICAgIHByaXZhdGUgbV9zY3JlZW5Mb2c6IGxvZ1NjcmVlbiA9IG51bGw7XG4gICAgLy9cbiAgICBwcml2YXRlIG1fbmVlZFByaW50VGV4dDogTmVlZEFkZFRleHRbXSA9IFtdO1xuXG4gICAgLy9cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgc3VwZXIoKTtcbiAgICB9XG5cbiAgICAvL1xuICAgIGFzeW5jIGxvYWRTZXJ2aWNlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBhd2FpdCBzdXBlci5sb2FkU2VydmljZSgpO1xuICAgICAgICBpZiAoIWdhbWVDb25maWcuTE9HX1NFUlZJQ0VfT1BFTikge1xuICAgICAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9sb2dMZXZlbCA9IGdhbWVDb25maWcuQ09OU09MRV9MT0dfTEVWRUw7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMucmVnaXN0ZXJDb25zb2xlQWdlbnQoKTtcbiAgICB9XG5cbiAgICAvL+azqOWGjOS7o+eQhlxuICAgIHByaXZhdGUgcmVnaXN0ZXJDb25zb2xlQWdlbnQoKSB7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMubV9kZWJ1ZyA9IGNvbnNvbGUuZGVidWc7XG4gICAgICAgIHRoaXMubV9sb2cgPSBjb25zb2xlLmxvZztcbiAgICAgICAgdGhpcy5tX2luZm8gPSBjb25zb2xlLmluZm87XG4gICAgICAgIHRoaXMubV93YXJuID0gY29uc29sZS53YXJuO1xuICAgICAgICB0aGlzLm1fZXJyb3IgPSBjb25zb2xlLmVycm9yO1xuICAgICAgICAvL1xuICAgICAgICAvL+ebkeWQrOWxj+W5leaJk+WNsFxuICAgICAgICBjb25zb2xlLmVycm9yID0gdGhpcy5vblNjcmVlblByaW50LmJpbmQodGhpcywgTE9HX0xFVkVMLmVycm9yKTtcbiAgICAgICAgY29uc29sZS53YXJuID0gdGhpcy5vblNjcmVlblByaW50LmJpbmQodGhpcywgTE9HX0xFVkVMLndhcm4pO1xuICAgICAgICBjb25zb2xlLmluZm8gPSB0aGlzLm9uU2NyZWVuUHJpbnQuYmluZCh0aGlzLCBMT0dfTEVWRUwuaW5mbyk7XG4gICAgICAgIGNvbnNvbGUubG9nID0gdGhpcy5vblNjcmVlblByaW50LmJpbmQodGhpcywgTE9HX0xFVkVMLmxvZyk7XG4gICAgICAgIGNvbnNvbGUuZGVidWcgPSB0aGlzLm9uU2NyZWVuUHJpbnQuYmluZCh0aGlzLCBMT0dfTEVWRUwuZGVidWcpO1xuICAgICAgICAvL1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvblNjcmVlblByaW50KGxvZ0xldmVsOiBMT0dfTEVWRUwsIC4uLmFyZ3MpIHtcbiAgICAgICAgbGV0IGNvbG9yOiBjYy5Db2xvciA9IGNjLkNvbG9yLldISVRFO1xuICAgICAgICBsZXQgdGV4dCA9ICcnO1xuICAgICAgICBsZXQgdCA9IG5ldyBEYXRlKCk7XG4gICAgICAgIGxldCB0aW1lID0gYCR7dC5nZXRIb3VycygpfToke3QuZ2V0TWludXRlcygpfToke3QuZ2V0U2Vjb25kcygpfS4ke3QuZ2V0VGltZSgpICUgMTAwMH1gO1xuICAgICAgICBzd2l0Y2ggKGxvZ0xldmVsKSB7XG4gICAgICAgICAgICBjYXNlIExPR19MRVZFTC5lbXB0eToge1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBMT0dfTEVWRUwuZXJyb3I6IHtcbiAgICAgICAgICAgICAgICB0aGlzLm1fZXJyb3IodGV4dCwgLi4uYXJncyk7XG4gICAgICAgICAgICAgICAgdGV4dCA9ICdbRVJST1JdJztcbiAgICAgICAgICAgICAgICB0ZXh0ICs9IGAke3RpbWV9OmA7XG4gICAgICAgICAgICAgICAgY29sb3IgPSBjYy5jb2xvcigweEVFLCAweDAwLCAweDAwKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgTE9HX0xFVkVMLndhcm46IHtcbiAgICAgICAgICAgICAgICB0ZXh0ID0gJ1tXQVJOXSc7XG4gICAgICAgICAgICAgICAgdGV4dCArPSBgJHt0aW1lfTpgO1xuICAgICAgICAgICAgICAgIHRoaXMubV93YXJuKHRleHQsIC4uLmFyZ3MpO1xuICAgICAgICAgICAgICAgIGNvbG9yID0gY2MuY29sb3IoMHhlZSwgMHhlZSwgMHgwMCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIExPR19MRVZFTC5pbmZvOiB7XG4gICAgICAgICAgICAgICAgdGV4dCA9ICdbSU5GT10nO1xuICAgICAgICAgICAgICAgIHRleHQgKz0gYCR7dGltZX06YDtcbiAgICAgICAgICAgICAgICB0aGlzLm1faW5mbyh0ZXh0LCAuLi5hcmdzKTtcbiAgICAgICAgICAgICAgICBjb2xvciA9IGNjLmNvbG9yKDB4MDAsIDB4ZWUsIDB4MDApO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBMT0dfTEVWRUwubG9nOiB7XG4gICAgICAgICAgICAgICAgdGV4dCA9ICdbTE9HXSc7XG4gICAgICAgICAgICAgICAgdGV4dCArPSBgJHt0aW1lfTpgO1xuICAgICAgICAgICAgICAgIHRoaXMubV9sb2codGV4dCwgLi4uYXJncyk7XG4gICAgICAgICAgICAgICAgY29sb3IgPSBjYy5jb2xvcigweGZmLCAweGZmLCAweGZmKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgTE9HX0xFVkVMLmRlYnVnOiB7XG4gICAgICAgICAgICAgICAgdGV4dCA9ICdbREVCVUddJztcbiAgICAgICAgICAgICAgICB0ZXh0ICs9IGAke3RpbWV9OmA7XG4gICAgICAgICAgICAgICAgdGhpcy5tX2RlYnVnKHRleHQsIC4uLmFyZ3MpO1xuICAgICAgICAgICAgICAgIGNvbG9yID0gY2MuY29sb3IoMHhjYywgMHhjYywgMHhjYyk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy/lkIjlubbovpPlh7pcbiAgICAgICAgYXJncy5mb3JFYWNoKHZhbHVlID0+IHtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdmFsdWUgPT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICB0ZXh0ICs9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRleHQgKz0gdmFsdWUudG9TdHJpbmcoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRleHQgKz0gdmFsdWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICAvL+a3u+WKoOaXpeW/l1xuICAgICAgICBpZiAoIXRoaXMubV9zY3JlZW5Mb2cpIHtcbiAgICAgICAgICAgIHRoaXMubV9uZWVkUHJpbnRUZXh0LnB1c2goe3RleHQsIGNvbG9yfSk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMubV9uZWVkUHJpbnRUZXh0Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIHRoaXMubV9uZWVkUHJpbnRUZXh0LmZvckVhY2godmFsdWUgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMubV9zY3JlZW5Mb2cuYWRkTG9nKHZhbHVlLnRleHQsIHZhbHVlLmNvbG9yKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB0aGlzLm1fbmVlZFByaW50VGV4dC5sZW5ndGggPSAwO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9zY3JlZW5Mb2cuYWRkTG9nKHRleHQsIGNvbG9yKTtcbiAgICB9XG5cbiAgICAvL+a3u+WKoOWxj+W5leaJk+WNsFxuICAgIGFkZFNjcmVlblByaW50KGxvZ0NvbXBvbmVudDogbG9nU2NyZWVuKSB7XG4gICAgICAgIHRoaXMubV9zY3JlZW5Mb2cgPSBsb2dDb21wb25lbnQ7XG4gICAgfVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=