
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Base/SystemBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3b12dF89btISrCJ3LpnRn0r', 'SystemBase');
// scripts/Game/Base/SystemBase.ts

"use strict";
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var SystemBase = /** @class */ (function () {
    function SystemBase() {
    }
    SystemBase.prototype.SystemInit = function () {
        var pram = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            pram[_i] = arguments[_i];
        }
        // this.Log("----系统初始化",this.systemName);
    };
    SystemBase.prototype.Log = function () {
        var prams = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            prams[_i] = arguments[_i];
        }
        console.warn.apply(console, __spreadArrays([this.systemName + ":---{\n"], prams, ["\n}"]));
    };
    SystemBase.prototype.Warn = function () {
        var prams = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            prams[_i] = arguments[_i];
        }
        console.warn.apply(console, __spreadArrays([this.systemName + ":---{\n"], prams, ["\n}"]));
    };
    return SystemBase;
}());
exports.default = SystemBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQmFzZVxcU3lzdGVtQmFzZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtJQUFBO0lBWUEsQ0FBQztJQVZHLCtCQUFVLEdBQVY7UUFBVyxjQUFXO2FBQVgsVUFBVyxFQUFYLHFCQUFXLEVBQVgsSUFBVztZQUFYLHlCQUFXOztRQUNsQix5Q0FBeUM7SUFDN0MsQ0FBQztJQUVTLHdCQUFHLEdBQWI7UUFBYyxlQUFRO2FBQVIsVUFBUSxFQUFSLHFCQUFRLEVBQVIsSUFBUTtZQUFSLDBCQUFROztRQUNsQixPQUFPLENBQUMsSUFBSSxPQUFaLE9BQU8sa0JBQVMsSUFBSSxDQUFDLFVBQVUsWUFBUyxHQUFJLEtBQUssR0FBQyxLQUFLLElBQUU7SUFDN0QsQ0FBQztJQUNTLHlCQUFJLEdBQWQ7UUFBZSxlQUFRO2FBQVIsVUFBUSxFQUFSLHFCQUFRLEVBQVIsSUFBUTtZQUFSLDBCQUFROztRQUNuQixPQUFPLENBQUMsSUFBSSxPQUFaLE9BQU8sa0JBQVMsSUFBSSxDQUFDLFVBQVUsWUFBUyxHQUFJLEtBQUssR0FBQyxLQUFLLElBQUU7SUFDN0QsQ0FBQztJQUNMLGlCQUFDO0FBQUQsQ0FaQSxBQVlDLElBQUEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgZGVmYXVsdCBhYnN0cmFjdCBjbGFzcyBTeXN0ZW1CYXNle1xuICAgIGFic3RyYWN0IHN5c3RlbU5hbWU6c3RyaW5nO1xuICAgIFN5c3RlbUluaXQoLi4ucHJhbTphbnkpe1xuICAgICAgICAvLyB0aGlzLkxvZyhcIi0tLS3ns7vnu5/liJ3lp4vljJZcIix0aGlzLnN5c3RlbU5hbWUpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBMb2coLi4ucHJhbXMpe1xuICAgICAgICBjb25zb2xlLndhcm4oYCR7dGhpcy5zeXN0ZW1OYW1lfTotLS17XFxuYCwuLi5wcmFtcyxcIlxcbn1cIik7XG4gICAgfVxuICAgIHByb3RlY3RlZCBXYXJuKC4uLnByYW1zKXtcbiAgICAgICAgY29uc29sZS53YXJuKGAke3RoaXMuc3lzdGVtTmFtZX06LS0te1xcbmAsLi4ucHJhbXMsXCJcXG59XCIpO1xuICAgIH1cbn0iXX0=