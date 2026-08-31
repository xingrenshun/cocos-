
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/other/level_peopleArcheryMapMove.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'abee8qOAOBM258+R+kAHALU', 'level_peopleArcheryMapMove');
// scripts/levelBundles/level_PeopleArchery/other/level_peopleArcheryMapMove.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArcheryMap = /** @class */ (function (_super) {
    __extends(level_peopleArcheryMap, _super);
    function level_peopleArcheryMap() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.level = null;
        return _this;
    }
    level_peopleArcheryMap.prototype.bindLevel = function (level) {
        this.level = level;
    };
    level_peopleArcheryMap.prototype.startMapMove = function () {
    };
    level_peopleArcheryMap.prototype.stopMapMove = function () {
    };
    level_peopleArcheryMap = __decorate([
        ccclass
    ], level_peopleArcheryMap);
    return level_peopleArcheryMap;
}(cc.Component));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxvdGhlclxcbGV2ZWxfcGVvcGxlQXJjaGVyeU1hcE1vdmUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRU0sSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBb0QsMENBQVk7SUFBaEU7UUFBQSxxRUFnQkM7UUFkRyxXQUFLLEdBQXVCLElBQUksQ0FBQzs7SUFjckMsQ0FBQztJQVpHLDBDQUFTLEdBQVQsVUFBVSxLQUF5QjtRQUMvQixJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztJQUN2QixDQUFDO0lBRUQsNkNBQVksR0FBWjtJQUVBLENBQUM7SUFFRCw0Q0FBVyxHQUFYO0lBRUEsQ0FBQztJQWRnQixzQkFBc0I7UUFEMUMsT0FBTztPQUNhLHNCQUFzQixDQWdCMUM7SUFBRCw2QkFBQztDQWhCRCxBQWdCQyxDQWhCbUQsRUFBRSxDQUFDLFNBQVMsR0FnQi9EO2tCQWhCb0Isc0JBQXNCIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnkgZnJvbSBcIi4uL2xldmVsX3Blb3BsZUFyY2hlcnlcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBsZXZlbF9wZW9wbGVBcmNoZXJ5TWFwIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkgPSBudWxsO1xuXG4gICAgYmluZExldmVsKGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkpe1xuICAgICAgICB0aGlzLmxldmVsID0gbGV2ZWw7XG4gICAgfVxuXG4gICAgc3RhcnRNYXBNb3ZlKCl7XG5cbiAgICB9XG5cbiAgICBzdG9wTWFwTW92ZSgpe1xuXG4gICAgfVxuICAgIFxufVxuIl19