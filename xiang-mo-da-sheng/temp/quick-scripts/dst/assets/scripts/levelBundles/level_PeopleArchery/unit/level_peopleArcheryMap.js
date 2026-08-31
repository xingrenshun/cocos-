
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryMap.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFx1bml0XFxsZXZlbF9wZW9wbGVBcmNoZXJ5TWFwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG1GQUE4RTtBQUM5RSw4REFBeUQ7QUFFbkQsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBb0QsMENBQTJCO0lBQS9FO1FBQUEscUVBa0JDO1FBZkcsV0FBSyxHQUF3QixJQUFJLENBQUM7O0lBZXRDLENBQUM7SUFiRyx1Q0FBTSxHQUFOLFVBQU8sRUFBVTtRQUNiLElBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxhQUFhLEVBQUM7WUFDeEIsT0FBTztTQUNWO1FBQ0QsSUFBSSxPQUFPLEdBQVUsSUFBSSxDQUFDLEtBQUssQ0FBQyxjQUFjLEVBQUUsR0FBRyxFQUFFLENBQUM7UUFDdEQsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLElBQUksT0FBTyxDQUFDO1FBQ3ZCLElBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUM7WUFDcEIsSUFBSSxPQUFPLEdBQVUsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDO1lBQ3hDLElBQUksSUFBSSxHQUFVLElBQUksR0FBRyxDQUFDLEdBQUcsT0FBTyxDQUFDO1lBQ3JDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQztTQUN0QjtJQUNMLENBQUM7SUFiRDtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyw2QkFBbUIsRUFBQyxDQUFDO3lEQUNIO0lBSGpCLHNCQUFzQjtRQUQxQyxPQUFPO09BQ2Esc0JBQXNCLENBa0IxQztJQUFELDZCQUFDO0NBbEJELEFBa0JDLENBbEJtRCxxQ0FBMkIsR0FrQjlFO2tCQWxCb0Isc0JBQXNCIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSBmcm9tIFwiLi4vYmFzZS9sZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2VcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5IGZyb20gXCIuLi9sZXZlbF9wZW9wbGVBcmNoZXJ5XCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxfcGVvcGxlQXJjaGVyeU1hcCBleHRlbmRzIGxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6bGV2ZWxfcGVvcGxlQXJjaGVyeX0pXG4gICAgbGV2ZWw6IGxldmVsX3Blb3BsZUFyY2hlcnkgPSBudWxsO1xuXG4gICAgdXBkYXRlKGR0OiBudW1iZXIpe1xuICAgICAgICBpZih0aGlzLmxldmVsLmdhbWVQYXVzZUZsYWcpe1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCBtb3ZlRGlzOm51bWJlciA9IHRoaXMubGV2ZWwuZ2V0Um9sZU1vdmVTcGQoKSAqIGR0O1xuICAgICAgICB0aGlzLm5vZGUueSAtPSBtb3ZlRGlzO1xuICAgICAgICBpZih0aGlzLm5vZGUueSA8PSAtMTk2MSl7XG4gICAgICAgICAgICBsZXQgZXhjZWVkWTpudW1iZXIgPSB0aGlzLm5vZGUueSArIDE5NjE7XG4gICAgICAgICAgICBsZXQgY3VyWTpudW1iZXIgPSAxOTYxICogMiArIGV4Y2VlZFk7XG4gICAgICAgICAgICB0aGlzLm5vZGUueSA9IGN1clk7XG4gICAgICAgIH1cbiAgICB9XG5cbn1cbiJdfQ==