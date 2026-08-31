
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/gameWebSocketModule.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2d0fcx7v2lFrJeGz9OMwl6q', 'gameWebSocketModule');
// scripts/engines/modules/gameWebSocketModule.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HandleMessage = void 0;
var messageConfig_1 = require("./gameWebSocketContent/messageConfig");
var superModule_1 = require("./superModule");
//
var HandleMessage = /** @class */ (function () {
    function HandleMessage() {
    }
    return HandleMessage;
}());
exports.HandleMessage = HandleMessage;
var GameWebSocketModule = /** @class */ (function (_super) {
    __extends(GameWebSocketModule, _super);
    function GameWebSocketModule() {
        var _this = _super.call(this) || this;
        _this.m_className = 'webSocket网络模块';
        //地址
        _this.m_socketUrl = 'ws://192.168.1.113:8288';
        _this.m_ws = null;
        //
        _this.m_message = new HandleMessage();
        return _this;
    }
    GameWebSocketModule.prototype.preLoadModules = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.preLoadModules.call(this)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    GameWebSocketModule.prototype.loadModule = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: 
                    //
                    return [4 /*yield*/, _super.prototype.loadModule.call(this)];
                    case 1:
                        //
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    //连接服务器
    GameWebSocketModule.prototype.connectServer = function () {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        _this.m_ws = new WebSocket(_this.m_socketUrl);
                        //
                        _this.m_ws.onclose = _this.onWebsocketClose.bind(_this);
                        _this.m_ws.onmessage = _this.onWebsocketMessage.bind(_this);
                        _this.m_ws.onerror = _this.onWebsocketError.bind(_this);
                        //
                        _this.m_ws.onopen = function (e) {
                            //
                            _this.onWebsocketOpen(e);
                            //
                            resolve(true);
                        };
                    })];
            });
        });
    };
    GameWebSocketModule.prototype.addMessageOnEvent = function (head, callback) {
        if (this.m_message[head] == null) {
            this.m_message[head] = [];
        }
        this.m_message[head].push(callback);
    };
    GameWebSocketModule.prototype.removeMessageEvent = function (head, callback) {
        if (callback === void 0) { callback = null; }
        if (this.m_message[head] == null)
            return;
        if (callback == null) {
            this.m_message[head].length = 0;
        }
        else {
            var pos = this.m_message[head].indexOf(callback);
            if (pos >= 0) {
                this.m_message[head].splice(pos, 1);
            }
        }
    };
    GameWebSocketModule.prototype.disconnectServer = function () {
        if (this.m_ws && this.m_ws.readyState != this.m_ws.CLOSED && this.m_ws.readyState != this.m_ws.CLOSING) {
            this.m_ws.close();
        }
    };
    GameWebSocketModule.prototype.sendMessage = function (messageText) {
        if (null == this.m_ws) {
            console.error('#48 未创建Websocket');
            return false;
        }
        if (this.m_ws.readyState != this.m_ws.OPEN) {
            console.warn('#52 与服务器的连接已断开');
            return false;
        }
        console.log('发送数据', messageText);
        this.m_ws.send(messageText);
        return true;
    };
    GameWebSocketModule.prototype.onWebsocketOpen = function (e) {
        console.log('连接成功', e);
    };
    GameWebSocketModule.prototype.onWebsocketClose = function (e) {
        console.log('服务器关闭', e);
    };
    GameWebSocketModule.prototype.onWebsocketError = function (e) {
        console.log('服务器错误', e);
    };
    GameWebSocketModule.prototype.onWebsocketMessage = function (e) {
        console.log('服务器数据来临', e.data);
        var _a = messageConfig_1.messageConf.unPackageMessage(e.data), head = _a.head, body = _a.body;
        var funcArray = this.m_message[head];
        //
        if (funcArray && funcArray.length > 0) {
            funcArray.forEach(function (callbackFn) {
                try {
                    callbackFn(body);
                }
                catch (e) {
                    console.error('#112 错误的回调处理');
                }
            });
        }
    };
    return GameWebSocketModule;
}(superModule_1.default));
exports.default = GameWebSocketModule;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcZ2FtZVdlYlNvY2tldE1vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsc0VBQW1FO0FBQ25FLDZDQUF3QztBQUV4QyxFQUFFO0FBQ0Y7SUFBQTtJQUVBLENBQUM7SUFBRCxvQkFBQztBQUFELENBRkEsQUFFQyxJQUFBO0FBRlksc0NBQWE7QUFJMUI7SUFBaUQsdUNBQVc7SUFJeEQ7UUFBQSxZQUNJLGlCQUFPLFNBQ1Y7UUFKUyxpQkFBVyxHQUFXLGVBQWUsQ0FBQztRQU1oRCxJQUFJO1FBQ2EsaUJBQVcsR0FBVyx5QkFBeUIsQ0FBQztRQUN6RCxVQUFJLEdBQWMsSUFBSSxDQUFDO1FBQy9CLEVBQUU7UUFDTSxlQUFTLEdBQWtCLElBQUksYUFBYSxFQUFFLENBQUM7O0lBTnZELENBQUM7SUFRSyw0Q0FBYyxHQUFwQjt1Q0FBd0IsT0FBTzs7OzRCQUMzQixxQkFBTSxpQkFBTSxjQUFjLFdBQUUsRUFBQTs7d0JBQTVCLFNBQTRCLENBQUM7Ozs7O0tBQ2hDO0lBRUssd0NBQVUsR0FBaEI7dUNBQW9CLE9BQU87Ozs7b0JBQ3ZCLEVBQUU7b0JBQ0YscUJBQU0saUJBQU0sVUFBVSxXQUFFLEVBQUE7O3dCQUR4QixFQUFFO3dCQUNGLFNBQXdCLENBQUM7Ozs7O0tBQzVCO0lBRUQsT0FBTztJQUNELDJDQUFhLEdBQW5CO3VDQUF1QixPQUFPOzs7Z0JBQzFCLHNCQUFPLElBQUksT0FBTyxDQUFDLFVBQUEsT0FBTzt3QkFDdEIsS0FBSSxDQUFDLElBQUksR0FBRyxJQUFJLFNBQVMsQ0FBQyxLQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7d0JBQzVDLEVBQUU7d0JBQ0YsS0FBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsS0FBSSxDQUFDLGdCQUFnQixDQUFDLElBQUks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LENBQUM7UUFDdEIsT0FBTyxDQUFDLEdBQUcsQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDNUIsQ0FBQztJQUVPLDhDQUFnQixHQUF4QixVQUF5QixDQUFDO1FBQ3RCLE9BQU8sQ0FBQyxHQUFHLENBQUMsT0FBTyxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQzVCLENBQUM7SUFFTyxnREFBa0IsR0FBMUIsVUFBMkIsQ0FBZTtRQUN0QyxPQUFPLENBQUMsR0FBRyxDQUFDLFNBQVMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDM0IsSUFBQSxLQUFpQiwyQkFBVyxDQUFDLGdCQUFnQixDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsRUFBbkQsSUFBSSxVQUFBLEVBQUUsSUFBSSxVQUF5QyxDQUFDO1FBQzFELElBQUksU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDckMsRUFBRTtRQUNGLElBQUksU0FBUyxJQUFJLFNBQVMsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFO1lBQ25DLFNBQVMsQ0FBQyxPQUFPLENBQUMsVUFBQSxVQUFVO2dCQUN4QixJQUFJO29CQUNBLFVBQVUsQ0FBQyxJQUFJLENBQUMsQ0FBQztpQkFDcEI7Z0JBQUMsT0FBTyxDQUFDLEVBQUU7b0JBQ1IsT0FBTyxDQUFDLEtBQUssQ0FBQyxjQUFjLENBQUMsQ0FBQztpQkFDakM7WUFDTCxDQUFDLENBQUMsQ0FBQTtTQUNMO0lBQ0wsQ0FBQztJQUNMLDBCQUFDO0FBQUQsQ0E1R0EsQUE0R0MsQ0E1R2dELHFCQUFXLEdBNEczRCIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IG1lc3NhZ2VDb25mIH0gZnJvbSBcIi4vZ2FtZVdlYlNvY2tldENvbnRlbnQvbWVzc2FnZUNvbmZpZ1wiO1xuaW1wb3J0IHN1cGVyTW9kdWxlIGZyb20gXCIuL3N1cGVyTW9kdWxlXCI7XG5cbi8vXG5leHBvcnQgY2xhc3MgSGFuZGxlTWVzc2FnZSB7XG4gICAgW2hlYWQ6IHN0cmluZ106ICgoKGRhdGE/OiBhbnkpID0+IHZvaWQpW10pO1xufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHYW1lV2ViU29ja2V0TW9kdWxlIGV4dGVuZHMgc3VwZXJNb2R1bGUge1xuXG4gICAgcHJvdGVjdGVkIG1fY2xhc3NOYW1lOiBzdHJpbmcgPSAnd2ViU29ja2V0572R57uc5qih5Z2XJztcblxuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICBzdXBlcigpO1xuICAgIH1cblxuICAgIC8v5Zyw5Z2AXG4gICAgcHJpdmF0ZSByZWFkb25seSBtX3NvY2tldFVybDogc3RyaW5nID0gJ3dzOi8vMTkyLjE2OC4xLjExMzo4Mjg4JztcbiAgICBwcml2YXRlIG1fd3M6IFdlYlNvY2tldCA9IG51bGw7XG4gICAgLy9cbiAgICBwcml2YXRlIG1fbWVzc2FnZTogSGFuZGxlTWVzc2FnZSA9IG5ldyBIYW5kbGVNZXNzYWdlKCk7XG5cbiAgICBhc3luYyBwcmVMb2FkTW9kdWxlcygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgYXdhaXQgc3VwZXIucHJlTG9hZE1vZHVsZXMoKTtcbiAgICB9XG5cbiAgICBhc3luYyBsb2FkTW9kdWxlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICAvL1xuICAgICAgICBhd2FpdCBzdXBlci5sb2FkTW9kdWxlKCk7XG4gICAgfVxuXG4gICAgLy/ov57mjqXmnI3liqHlmahcbiAgICBhc3luYyBjb25uZWN0U2VydmVyKCk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICB0aGlzLm1fd3MgPSBuZXcgV2ViU29ja2V0KHRoaXMubV9zb2NrZXRVcmwpO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMubV93cy5vbmNsb3NlID0gdGhpcy5vbldlYnNvY2tldENsb3NlLmJpbmQodGhpcyk7XG4gICAgICAgICAgICB0aGlzLm1fd3Mub25tZXNzYWdlID0gdGhpcy5vbldlYnNvY2tldE1lc3NhZ2UuYmluZCh0aGlzKTtcbiAgICAgICAgICAgIHRoaXMubV93cy5vbmVycm9yID0gdGhpcy5vbldlYnNvY2tldEVycm9yLmJpbmQodGhpcyk7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgdGhpcy5tX3dzLm9ub3BlbiA9IChlKSA9PiB7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICB0aGlzLm9uV2Vic29ja2V0T3BlbihlKTtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIHJlc29sdmUodHJ1ZSk7XG4gICAgICAgICAgICB9O1xuICAgICAgICB9KVxuICAgIH1cblxuICAgIGFkZE1lc3NhZ2VPbkV2ZW50KGhlYWQ6IHN0cmluZywgY2FsbGJhY2s6IChkYXRhPzogYW55KSA9PiB2b2lkKSB7XG4gICAgICAgIGlmICh0aGlzLm1fbWVzc2FnZVtoZWFkXSA9PSBudWxsKSB7XG4gICAgICAgICAgICB0aGlzLm1fbWVzc2FnZVtoZWFkXSA9IFtdO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9tZXNzYWdlW2hlYWRdLnB1c2goY2FsbGJhY2spO1xuICAgIH1cblxuICAgIHJlbW92ZU1lc3NhZ2VFdmVudChoZWFkOiBzdHJpbmcsIGNhbGxiYWNrOiAoZGF0YT86IGFueSkgPT4gdm9pZCA9IG51bGwpIHtcbiAgICAgICAgaWYgKHRoaXMubV9tZXNzYWdlW2hlYWRdID09IG51bGwpIHJldHVybjtcblxuICAgICAgICBpZiAoY2FsbGJhY2sgPT0gbnVsbCkge1xuICAgICAgICAgICAgdGhpcy5tX21lc3NhZ2VbaGVhZF0ubGVuZ3RoID0gMDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGxldCBwb3MgPSB0aGlzLm1fbWVzc2FnZVtoZWFkXS5pbmRleE9mKGNhbGxiYWNrKTtcbiAgICAgICAgICAgIGlmIChwb3MgPj0gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMubV9tZXNzYWdlW2hlYWRdLnNwbGljZShwb3MsIDEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgZGlzY29ubmVjdFNlcnZlcigpIHtcbiAgICAgICAgaWYgKHRoaXMubV93cyAmJiB0aGlzLm1fd3MucmVhZHlTdGF0ZSAhPSB0aGlzLm1fd3MuQ0xPU0VEICYmIHRoaXMubV93cy5yZWFkeVN0YXRlICE9IHRoaXMubV93cy5DTE9TSU5HKSB7XG4gICAgICAgICAgICB0aGlzLm1fd3MuY2xvc2UoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNlbmRNZXNzYWdlKG1lc3NhZ2VUZXh0OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKG51bGwgPT0gdGhpcy5tX3dzKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjNDgg5pyq5Yib5bu6V2Vic29ja2V0Jyk7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMubV93cy5yZWFkeVN0YXRlICE9IHRoaXMubV93cy5PUEVOKSB7XG4gICAgICAgICAgICBjb25zb2xlLndhcm4oJyM1MiDkuI7mnI3liqHlmajnmoTov57mjqXlt7Lmlq3lvIAnKTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBjb25zb2xlLmxvZygn5Y+R6YCB5pWw5o2uJywgbWVzc2FnZVRleHQpO1xuICAgICAgICB0aGlzLm1fd3Muc2VuZChtZXNzYWdlVGV4dCk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25XZWJzb2NrZXRPcGVuKGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coJ+i/nuaOpeaIkOWKnycsIGUpO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25XZWJzb2NrZXRDbG9zZShlKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfmnI3liqHlmajlhbPpl60nLCBlKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uV2Vic29ja2V0RXJyb3IoZSkge1xuICAgICAgICBjb25zb2xlLmxvZygn5pyN5Yqh5Zmo6ZSZ6K+vJywgZSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBvbldlYnNvY2tldE1lc3NhZ2UoZTogTWVzc2FnZUV2ZW50KSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCfmnI3liqHlmajmlbDmja7mnaXkuLQnLCBlLmRhdGEpO1xuICAgICAgICBsZXQgeyBoZWFkLCBib2R5IH0gPSBtZXNzYWdlQ29uZi51blBhY2thZ2VNZXNzYWdlKGUuZGF0YSk7XG4gICAgICAgIGxldCBmdW5jQXJyYXkgPSB0aGlzLm1fbWVzc2FnZVtoZWFkXTtcbiAgICAgICAgLy9cbiAgICAgICAgaWYgKGZ1bmNBcnJheSAmJiBmdW5jQXJyYXkubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgZnVuY0FycmF5LmZvckVhY2goY2FsbGJhY2tGbiA9PiB7XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2tGbihib2R5KTtcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyMxMTIg6ZSZ6K+v55qE5Zue6LCD5aSE55CGJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgIH1cbn0iXX0=