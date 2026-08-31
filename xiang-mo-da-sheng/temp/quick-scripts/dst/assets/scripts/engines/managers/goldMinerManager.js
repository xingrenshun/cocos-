
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/goldMinerManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '97fbb9Nd8tPL5mMDLQkI1eD', 'goldMinerManager');
// scripts/engines/managers/goldMinerManager.ts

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
var superManager_1 = require("./superManager");
var goldMinerManager = /** @class */ (function (_super) {
    __extends(goldMinerManager, _super);
    function goldMinerManager() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.className = "";
        return _this;
    }
    return goldMinerManager;
}(superManager_1.default));
exports.default = goldMinerManager;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXGdvbGRNaW5lck1hbmFnZXIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBSUEsK0NBQTBDO0FBTTFDO0lBQThDLG9DQUFZO0lBQTFEO1FBQUEscUVBSUM7UUFGYSxlQUFTLEdBQVcsRUFBRSxDQUFDOztJQUVyQyxDQUFDO0lBQUQsdUJBQUM7QUFBRCxDQUpBLEFBSUMsQ0FKNkMsc0JBQVksR0FJekQiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBpbXBvcnQgeyBwcm9wVHlwZSB9IGZyb20gXCIuLi8uLi9sZXZlbEJ1bmRsZXMvbGV2ZWxfZ29sZE1pbmVyL2NvbnN0L2dvbGRNaW5lckNvbnN0XCI7XG5pbXBvcnQgTzFIRCBmcm9tIFwiLi4vZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHsgQ3N2RmlsZUtpbmQgfSBmcm9tIFwiLi4vbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IENzdkRhdGFNYW5hZ2UgZnJvbSBcIi4vQ3N2RGF0YU1hbmFnZVwiO1xuaW1wb3J0IFN1cGVyTWFuYWdlciBmcm9tIFwiLi9zdXBlck1hbmFnZXJcIjtcblxuZXhwb3J0IGludGVyZmFjZSBnb2xkTWluZXJEYXRhe1xuICAgIGhvb2tMZXZlbDpudW1iZXIsXG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGdvbGRNaW5lck1hbmFnZXIgZXh0ZW5kcyBTdXBlck1hbmFnZXJ7XG5cbiAgICBwcm90ZWN0ZWQgY2xhc3NOYW1lOiBzdHJpbmcgPSBcIlwiO1xuICAgIFxufVxuIl19