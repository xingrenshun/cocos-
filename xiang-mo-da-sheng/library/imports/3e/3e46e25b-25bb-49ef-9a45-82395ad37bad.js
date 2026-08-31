"use strict";
cc._RF.push(module, '3e46eJbJbtJ75pFgjla03ut', 'level_peopleArcheryMap');
// scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryMap.ts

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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var level_PeopleArcheryUnitBase_1 = require("../base/level_PeopleArcheryUnitBase");
var level_peopleArchery_1 = require("../level_peopleArchery");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArcheryMap = /** @class */ (function (_super) {
    __extends(level_peopleArcheryMap, _super);
    function level_peopleArcheryMap() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.level = null;
        return _this;
    }
    level_peopleArcheryMap.prototype.update = function (dt) {
        if (this.level.gamePauseFlag) {
            return;
        }
        var moveDis = this.level.getRoleMoveSpd() * dt;
        this.node.y -= moveDis;
        if (this.node.y <= -1961) {
            var exceedY = this.node.y + 1961;
            var curY = 1961 * 2 + exceedY;
            this.node.y = curY;
        }
    };
    __decorate([
        property({ type: level_peopleArchery_1.default })
    ], level_peopleArcheryMap.prototype, "level", void 0);
    level_peopleArcheryMap = __decorate([
        ccclass
    ], level_peopleArcheryMap);
    return level_peopleArcheryMap;
}(level_PeopleArcheryUnitBase_1.default));
exports.default = level_peopleArcheryMap;

cc._RF.pop();