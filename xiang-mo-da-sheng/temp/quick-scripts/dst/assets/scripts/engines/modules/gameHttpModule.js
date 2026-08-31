
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/gameHttpModule.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3957cmNSF5CaohvsIYsfrks', 'gameHttpModule');
// scripts/engines/modules/gameHttpModule.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var superModule_1 = require("./superModule");
var GameHttpModule = /** @class */ (function (_super) {
    __extends(GameHttpModule, _super);
    function GameHttpModule() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_className = '网络http模块';
        //URL
        _this.GAME_SERVER_URL = 'http://api.xiayiqu.com';
        return _this;
    }
    GameHttpModule.prototype.PingPong = function (cb, errorCb) {
        // this.sendHttp(web_api.POST.ping_pong, 'post', null, cb, errorCb);
    };
    /**
     * 获取用户信息
     * @param wxIdentify 唯一标识
     * @param cb
     * @param errorCb
     */
    GameHttpModule.prototype.getUserWebInfo = function (wxIdentify, cb, errorCb) {
    };
    GameHttpModule.prototype.getLocalPropertyInfo = function (cb, errorCb) {
        var resData = {};
        this.sendHttp('/dataCenter/api/ip/getClientInfo', 'get', null, resData, cb, function (res) {
            console.error('#38 http错误', res);
            errorCb && errorCb(res);
        });
    };
    /***
     * 发送http条文
     * @param router 无需URL 路径
     * @param method 提交方式 GET POST
     * @param params 参数对象
     * @param resData 返回数据
     * @param successCallback 提交成功
     * @param errorCallback 提交失败
     * @param async 是否异步 - 默认 true
     */
    GameHttpModule.prototype.sendHttp = function (router, method, params, resData, successCallback, errorCallback, async) {
        var _this = this;
        if (async === void 0) { async = true; }
        var url = this.GAME_SERVER_URL + router;
        var data = null;
        if (params) {
            //
            for (var k in params) {
                var v = params[k];
                if (data == null) {
                    data = k + "=" + v;
                }
                else {
                    data += "&" + k + "=" + v;
                }
            }
            //
        }
        var xhr = new XMLHttpRequest();
        xhr.timeout = 10000;
        xhr.onreadystatechange = function () {
            if (xhr.readyState == XMLHttpRequest.DONE) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    var response = xhr.responseText;
                    try {
                        _this.onHttpDone(JSON.parse(response), function (res) {
                            switch (typeof res) {
                                case "object": {
                                    successCallback(res);
                                    break;
                                }
                                case "string": {
                                    successCallback(JSON.parse(res));
                                    break;
                                }
                            }
                        }, errorCallback, xhr);
                    }
                    catch (e) {
                        console.error('运行后端回执引发的异常', response, e);
                    }
                }
                else {
                    errorCallback && errorCallback(null);
                }
            }
        };
        xhr.ontimeout = function () {
            console.error('请求超时', url);
            errorCallback && errorCallback({ code: -1, msg: '请求超时', data: null });
        };
        if (method.toUpperCase() == 'GET' && data) {
            url += "?" + data;
        }
        xhr.open(method, url, async);
        xhr.setRequestHeader('Content-type', 'application/json');
        if (method.toUpperCase() == 'POST') {
            xhr.send(JSON.stringify(params));
        }
        else {
            xhr.send();
        }
    };
    /**
     * @param {HttpData} jsonResponse
     * */
    GameHttpModule.prototype.onHttpDone = function (jsonResponse, successCallback, errorCallback, xhr) {
        var code = jsonResponse.code, msg = jsonResponse.msg, data = jsonResponse.data;
        if (code != null && code != 0) {
            errorCallback && errorCallback(jsonResponse);
            console.error('错误的回执', jsonResponse);
            return;
        }
        //
        successCallback(data || jsonResponse);
    };
    return GameHttpModule;
}(superModule_1.default));
exports.default = GameHttpModule;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcZ2FtZUh0dHBNb2R1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkNBQXdDO0FBR3hDO0lBQTRDLGtDQUFXO0lBQXZEO1FBQUEscUVBbUhDO1FBbEhhLGlCQUFXLEdBQVcsVUFBVSxDQUFDO1FBQzNDLEtBQUs7UUFDWSxxQkFBZSxHQUFXLHdCQUF3QixDQUFDOztJQWdIeEUsQ0FBQztJQTlHRyxpQ0FBUSxHQUFSLFVBQVMsRUFBc0IsRUFBRSxPQUFvQztRQUNqRSxvRUFBb0U7SUFDeEUsQ0FBQztJQUVEOzs7OztPQUtHO0lBQ0gsdUNBQWMsR0FBZCxVQUFlLFVBQWtCLEVBQUUsRUFBc0IsRUFBRSxPQUFvQztJQUUvRixDQUFDO0lBRUQsNkNBQW9CLEdBQXBCLFVBQXFCLEVBQXVDLEVBQUUsT0FBb0M7UUFDOUYsSUFBSSxPQUFPLEdBQXlCLEVBQUUsQ0FBQztRQUN2QyxJQUFJLENBQUMsUUFBUSxDQUFDLGtDQUFrQyxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsT0FBTyxFQUFFLEVBQUUsRUFBRSxVQUFBLEdBQUc7WUFDM0UsT0FBTyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQUUsR0FBRyxDQUFDLENBQUM7WUFDakMsT0FBTyxJQUFJLE9BQU8sQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUM1QixDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFRDs7Ozs7Ozs7O09BU0c7SUFDSyxpQ0FBUSxHQUFoQixVQUFvQixNQUFjLEVBQ2QsTUFBYyxFQUNkLE1BQWMsRUFDZCxPQUFVLEVBQ1YsZUFBaUMsRUFDakMsYUFBMEMsRUFDMUMsS0FBWTtRQU5oQyxpQkE4REM7UUF4RG1CLHNCQUFBLEVBQUEsWUFBWTtRQUM1QixJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUMsZUFBZSxHQUFHLE1BQU0sQ0FBQztRQUN4QyxJQUFJLElBQUksR0FBRyxJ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SUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLENBQUMsRUFBRTtZQUMzQixhQUFhLElBQUksYUFBYSxDQUFDLFlBQVksQ0FBQyxDQUFDO1lBQzdDLE9BQU8sQ0FBQyxLQUFLLENBQUMsT0FBTyxFQUFFLFlBQVksQ0FBQyxDQUFDO1lBQ3JDLE9BQU87U0FDVjtRQUNELEVBQUU7UUFDRixlQUFlLENBQUMsSUFBSSxJQUFJLFlBQVksQ0FBQyxDQUFDO0lBQzFDLENBQUM7SUFDTCxxQkFBQztBQUFELENBbkhBLEFBbUhDLENBbkgyQyxxQkFBVyxHQW1IdEQiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgc3VwZXJNb2R1bGUgZnJvbSBcIi4vc3VwZXJNb2R1bGVcIjtcbmltcG9ydCB7R0hwTG9jYWxQcm9wZXJ0eUluZm8sIEdIcE5vcm1EYXRhfSBmcm9tIFwiLi9odHRwQ29udGVudC9nYW1lSHR0cENvbnRlbnRcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgR2FtZUh0dHBNb2R1bGUgZXh0ZW5kcyBzdXBlck1vZHVsZSB7XG4gICAgcHJvdGVjdGVkIG1fY2xhc3NOYW1lOiBzdHJpbmcgPSAn572R57ucaHR0cOaooeWdlyc7IFxuICAgIC8vVVJMXG4gICAgcHJpdmF0ZSByZWFkb25seSBHQU1FX1NFUlZFUl9VUkw6IHN0cmluZyA9ICdodHRwOi8vYXBpLnhpYXlpcXUuY29tJztcblxuICAgIFBpbmdQb25nKGNiOiAocmVzOiBhbnkpID0+IHZvaWQsIGVycm9yQ2I/OiAocmVzOiBHSHBOb3JtRGF0YSkgPT4gdm9pZCkge1xuICAgICAgICAvLyB0aGlzLnNlbmRIdHRwKHdlYl9hcGkuUE9TVC5waW5nX3BvbmcsICdwb3N0JywgbnVsbCwgY2IsIGVycm9yQ2IpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+WPlueUqOaIt+S/oeaBr1xuICAgICAqIEBwYXJhbSB3eElkZW50aWZ5IOWUr+S4gOagh+ivhlxuICAgICAqIEBwYXJhbSBjYlxuICAgICAqIEBwYXJhbSBlcnJvckNiXG4gICAgICovXG4gICAgZ2V0VXNlcldlYkluZm8od3hJZGVudGlmeTogc3RyaW5nLCBjYjogKHJlczogYW55KSA9PiB2b2lkLCBlcnJvckNiPzogKHJlczogR0hwTm9ybURhdGEpID0+IHZvaWQpIHtcbiAgICAgICAgXG4gICAgfVxuXG4gICAgZ2V0TG9jYWxQcm9wZXJ0eUluZm8oY2I6IChyZXM6IEdIcExvY2FsUHJvcGVydHlJbmZvKSA9PiB2b2lkLCBlcnJvckNiPzogKHJlczogR0hwTm9ybURhdGEpID0+IHZvaWQpIHtcbiAgICAgICAgbGV0IHJlc0RhdGEgPSA8R0hwTG9jYWxQcm9wZXJ0eUluZm8+e307XG4gICAgICAgIHRoaXMuc2VuZEh0dHAoJy9kYXRhQ2VudGVyL2FwaS9pcC9nZXRDbGllbnRJbmZvJywgJ2dldCcsIG51bGwsIHJlc0RhdGEsIGNiLCByZXMgPT4ge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzM4IGh0dHDplJnor68nLCByZXMpO1xuICAgICAgICAgICAgZXJyb3JDYiAmJiBlcnJvckNiKHJlcyk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKipcbiAgICAgKiDlj5HpgIFodHRw5p2h5paHXG4gICAgICogQHBhcmFtIHJvdXRlciDml6DpnIBVUkwg6Lev5b6EXG4gICAgICogQHBhcmFtIG1ldGhvZCDmj5DkuqTmlrnlvI8gR0VUIFBPU1RcbiAgICAgKiBAcGFyYW0gcGFyYW1zIOWPguaVsOWvueixoVxuICAgICAqIEBwYXJhbSByZXNEYXRhIOi/lOWbnuaVsOaNrlxuICAgICAqIEBwYXJhbSBzdWNjZXNzQ2FsbGJhY2sg5o+Q5Lqk5oiQ5YqfXG4gICAgICogQHBhcmFtIGVycm9yQ2FsbGJhY2sg5o+Q5Lqk5aSx6LSlXG4gICAgICogQHBhcmFtIGFzeW5jIOaYr+WQpuW8guatpSAtIOm7mOiupCB0cnVlXG4gICAgICovXG4gICAgcHJpdmF0ZSBzZW5kSHR0cDxUPihyb3V0ZXI6IHN0cmluZyxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1ldGhvZDogc3RyaW5nLFxuICAgICAgICAgICAgICAgICAgICAgICAgcGFyYW1zOiBvYmplY3QsXG4gICAgICAgICAgICAgICAgICAgICAgICByZXNEYXRhOiBULFxuICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2Vzc0NhbGxiYWNrOiAocmVzOiBUKSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjaz86IChyZXM6IEdIcE5vcm1EYXRhKSA9PiB2b2lkLFxuICAgICAgICAgICAgICAgICAgICAgICAgYXN5bmMgPSB0cnVlKSB7XG4gICAgICAgIGxldCB1cmwgPSB0aGlzLkdBTUVfU0VSVkVSX1VSTCArIHJvdXRlcjtcbiAgICAgICAgbGV0IGRhdGEgPSBudWxsO1xuICAgICAgICBpZiAocGFyYW1zKSB7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgZm9yIChsZXQgayBpbiBwYXJhbXMpIHtcbiAgICAgICAgICAgICAgICBsZXQgdiA9IHBhcmFtc1trXTtcbiAgICAgICAgICAgICAgICBpZiAoZGF0YSA9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGRhdGEgPSBgJHtrfT0ke3Z9YDtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBkYXRhICs9IGAmJHtrfT0ke3Z9YDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL1xuICAgICAgICB9XG4gICAgICAgIGxldCB4aHIgPSBuZXcgWE1MSHR0cFJlcXVlc3QoKTtcbiAgICAgICAgeGhyLnRpbWVvdXQgPSAxMDAwMDtcbiAgICAgICAgeGhyLm9ucmVhZHlzdGF0ZWNoYW5nZSA9ICgpID0+IHtcbiAgICAgICAgICAgIGlmICh4aHIucmVhZHlTdGF0ZSA9PSBYTUxIdHRwUmVxdWVzdC5ET05FKSB7XG4gICAgICAgICAgICAgICAgaWYgKHhoci5zdGF0dXMgPj0gMjAwICYmIHhoci5zdGF0dXMgPCAzMDApIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHJlc3BvbnNlID0geGhyLnJlc3BvbnNlVGV4dDtcbiAgICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMub25IdHRwRG9uZShKU09OLnBhcnNlKHJlc3BvbnNlKSwgKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN3aXRjaCAodHlwZW9mIHJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXNlIFwib2JqZWN0XCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjayg8VD5yZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FzZSBcInN0cmluZ1wiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdWNjZXNzQ2FsbGJhY2soPFQ+SlNPTi5wYXJzZShyZXMpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfSwgZXJyb3JDYWxsYmFjaywgeGhyKTtcbiAgICAgICAgICAgICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcign6L+Q6KGM5ZCO56uv5Zue5omn5byV5Y+R55qE5byC5bi4JywgcmVzcG9uc2UsIGUpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayAmJiBlcnJvckNhbGxiYWNrKG51bGwpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgeGhyLm9udGltZW91dCA9ICgpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ+ivt+axgui2heaXticsIHVybCk7XG4gICAgICAgICAgICBlcnJvckNhbGxiYWNrICYmIGVycm9yQ2FsbGJhY2soe2NvZGU6IC0xLCBtc2c6ICfor7fmsYLotoXml7YnLCBkYXRhOiBudWxsfSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1ldGhvZC50b1VwcGVyQ2FzZSgpID09ICdHRVQnICYmIGRhdGEpIHtcbiAgICAgICAgICAgIHVybCArPSBgPyR7ZGF0YX1gO1xuICAgICAgICB9XG4gICAgICAgIHhoci5vcGVuKG1ldGhvZCwgdXJsLCBhc3luYyk7XG4gICAgICAgIHhoci5zZXRSZXF1ZXN0SGVhZGVyKCdDb250ZW50LXR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpO1xuICAgICAgICBpZiAobWV0aG9kLnRvVXBwZXJDYXNlKCkgPT0gJ1BPU1QnKSB7XG4gICAgICAgICAgICB4aHIuc2VuZChKU09OLnN0cmluZ2lmeShwYXJhbXMpKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHhoci5zZW5kKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAcGFyYW0ge0h0dHBEYXRhfSBqc29uUmVzcG9uc2VcbiAgICAgKiAqL1xuICAgIHByaXZhdGUgb25IdHRwRG9uZShqc29uUmVzcG9uc2U6IEdIcE5vcm1EYXRhLCBzdWNjZXNzQ2FsbGJhY2s6IChyZXM6IGFueSB8IHN0cmluZykgPT4gdm9pZCwgZXJyb3JDYWxsYmFjazogKHJlczogR0hwTm9ybURhdGEpID0+IHZvaWQsIHhocjogWE1MSHR0cFJlcXVlc3QpIHtcbiAgICAgICAgbGV0IHtjb2RlLCBtc2csIGRhdGF9ID0ganNvblJlc3BvbnNlO1xuXG4gICAgICAgIGlmIChjb2RlICE9IG51bGwgJiYgY29kZSAhPSAwKSB7XG4gICAgICAgICAgICBlcnJvckNhbGxiYWNrICYmIGVycm9yQ2FsbGJhY2soanNvblJlc3BvbnNlKTtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ+mUmeivr+eahOWbnuaJpycsIGpzb25SZXNwb25zZSk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy9cbiAgICAgICAgc3VjY2Vzc0NhbGxiYWNrKGRhdGEgfHwganNvblJlc3BvbnNlKTtcbiAgICB9XG59Il19