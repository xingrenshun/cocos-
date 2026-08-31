
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/ServicesBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '324efUWgpdEh5SD2sHd0qFk', 'ServicesBase');
// scripts/Game/Base/ServicesBase.ts

"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var ServicesBase = /** @class */ (function () {
    function ServicesBase() {
    }
    ServicesBase.prototype.ServiceInit = function () {
        // this.Log("----服务初始化",this.serviceName);
        return;
    };
    ;
    ServicesBase.prototype.Log = function () {
        var prams = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            prams[_i] = arguments[_i];
        }
        console.log.apply(console, __spreadArrays([this.serviceName + ":---{\n"], prams, ["\n}"]));
    };
    return ServicesBase;
}());
exports.default = ServicesBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcU2VydmljZXNCYXNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0lBQUE7SUFVQSxDQUFDO0lBUkcsa0NBQVcsR0FBWDtRQUNJLDBDQUEwQztRQUMxQyxPQUFRO0lBQ1osQ0FBQztJQUFBLENBQUM7SUFFRiwwQkFBRyxHQUFIO1FBQUksZUFBUTthQUFSLFVBQVEsRUFBUixxQkFBUSxFQUFSLElBQVE7WUFBUiwwQkFBUTs7UUFDUixPQUFPLENBQUMsR0FBRyxPQUFYLE9BQU8sa0JBQVEsSUFBSSxDQUFDLFdBQVcsWUFBUyxHQUFJLEtBQUssR0FBQyxLQUFLLElBQUU7SUFDN0QsQ0FBQztJQUNMLG1CQUFDO0FBQUQsQ0FWQSxBQVVDLElBQUEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgZGVmYXVsdCBhYnN0cmFjdCBjbGFzcyBTZXJ2aWNlc0Jhc2V7XG4gICAgYWJzdHJhY3Qgc2VydmljZU5hbWU6c3RyaW5nO1xuICAgIFNlcnZpY2VJbml0KCk6UHJvbWlzZTxhbnk+e1xuICAgICAgICAvLyB0aGlzLkxvZyhcIi0tLS3mnI3liqHliJ3lp4vljJZcIix0aGlzLnNlcnZpY2VOYW1lKTtcbiAgICAgICAgcmV0dXJuIDtcbiAgICB9O1xuXG4gICAgTG9nKC4uLnByYW1zKXtcbiAgICAgICAgY29uc29sZS5sb2coYCR7dGhpcy5zZXJ2aWNlTmFtZX06LS0te1xcbmAsLi4ucHJhbXMsXCJcXG59XCIpO1xuICAgIH1cbn0iXX0=