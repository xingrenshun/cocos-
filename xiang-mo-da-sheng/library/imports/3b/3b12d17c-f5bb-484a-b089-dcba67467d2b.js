"use strict";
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