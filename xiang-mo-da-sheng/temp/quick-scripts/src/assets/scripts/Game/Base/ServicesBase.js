"use strict";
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