
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level1/levelLianXian1Item.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2e563rjJrxD+pH0qRx54K40', 'levelLianXian1Item');
// scripts/modes/normalMode/levelLianXian/level1/levelLianXian1Item.ts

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
var LevelLianXian_1Item_1 = require("../base/LevelLianXian_1Item");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var levelLianXian1Item = /** @class */ (function (_super) {
    __extends(levelLianXian1Item, _super);
    function levelLianXian1Item() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.winStr = [];
        return _this;
    }
    levelLianXian1Item.prototype.bingoAni = function (tag, index) {
        this.level1Script.binGoAni(tag, this.winStr[index]);
    };
    __decorate([
        property({ type: cc.String, displayName: "结果文本" })
    ], levelLianXian1Item.prototype, "winStr", void 0);
    levelLianXian1Item = __decorate([
        ccclass
    ], levelLianXian1Item);
    return levelLianXian1Item;
}(LevelLianXian_1Item_1.default));
exports.default = levelLianXian1Item;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsTGlhblhpYW5cXGxldmVsMVxcbGV2ZWxMaWFuWGlhbjFJdGVtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG1FQUE4RDtBQUV4RCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFnRCxzQ0FBbUI7SUFBbkU7UUFBQSxxRUFTQztRQU5HLFlBQU0sR0FBWSxFQUFFLENBQUM7O0lBTXpCLENBQUM7SUFKRyxxQ0FBUSxHQUFSLFVBQVMsR0FBVSxFQUFDLEtBQVk7UUFDNUIsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsR0FBRyxFQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQztJQUN2RCxDQUFDO0lBSkQ7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLE1BQU0sRUFBQyxXQUFXLEVBQUMsTUFBTSxFQUFDLENBQUM7c0RBQ3pCO0lBSEosa0JBQWtCO1FBRHRDLE9BQU87T0FDYSxrQkFBa0IsQ0FTdEM7SUFBRCx5QkFBQztDQVRELEFBU0MsQ0FUK0MsNkJBQW1CLEdBU2xFO2tCQVRvQixrQkFBa0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTGV2ZWxMaWFuWGlhbl8xSXRlbSBmcm9tIFwiLi4vYmFzZS9MZXZlbExpYW5YaWFuXzFJdGVtXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxMaWFuWGlhbjFJdGVtIGV4dGVuZHMgTGV2ZWxMaWFuWGlhbl8xSXRlbSB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3RyaW5nLGRpc3BsYXlOYW1lOlwi57uT5p6c5paH5pysXCJ9KVxuICAgIHdpblN0cjpzdHJpbmdbXSA9IFtdO1xuXG4gICAgYmluZ29BbmkodGFnOm51bWJlcixpbmRleDpudW1iZXIpe1xuICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5iaW5Hb0FuaSh0YWcsdGhpcy53aW5TdHJbaW5kZXhdKTtcbiAgICB9XG4gICAgXG59XG4iXX0=