"use strict";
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