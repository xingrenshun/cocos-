"use strict";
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