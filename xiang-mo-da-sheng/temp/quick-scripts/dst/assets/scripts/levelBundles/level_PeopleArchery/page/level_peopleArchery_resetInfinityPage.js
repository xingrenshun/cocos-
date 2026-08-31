
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_resetInfinityPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '00d628zRVREcbcW+hmVLmdr', 'level_peopleArchery_resetInfinityPage');
// scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_resetInfinityPage.ts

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
var PageBase_1 = require("../../../Game/Base/PageBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArchery_resetInfinityPage = /** @class */ (function (_super) {
    __extends(level_peopleArchery_resetInfinityPage, _super);
    function level_peopleArchery_resetInfinityPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.page = null;
        return _this;
    }
    level_peopleArchery_resetInfinityPage.prototype.bindPage = function (page) {
        this.page = page;
    };
    level_peopleArchery_resetInfinityPage.prototype.onBtnComit = function () {
        this.page.onResetInfinity();
        this.ClosePage();
    };
    level_peopleArchery_resetInfinityPage.prototype.onBtnNot = function () {
        this.ClosePage();
    };
    level_peopleArchery_resetInfinityPage = __decorate([
        ccclass
    ], level_peopleArchery_resetInfinityPage);
    return level_peopleArchery_resetInfinityPage;
}(PageBase_1.default));
exports.default = level_peopleArchery_resetInfinityPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxwYWdlXFxsZXZlbF9wZW9wbGVBcmNoZXJ5X3Jlc2V0SW5maW5pdHlQYWdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHdEQUFtRDtBQUc3QyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFtRSx5REFBUTtJQUEzRTtRQUFBLHFFQWlCQztRQWZHLFVBQUksR0FBa0MsSUFBSSxDQUFDOztJQWUvQyxDQUFDO0lBYkcsd0RBQVEsR0FBUixVQUFTLElBQW1DO1FBQ3hDLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO0lBQ3JCLENBQUM7SUFFRCwwREFBVSxHQUFWO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQztRQUM1QixJQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7SUFDckIsQ0FBQztJQUVELHdEQUFRLEdBQVI7UUFDSSxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7SUFDckIsQ0FBQztJQWZnQixxQ0FBcUM7UUFEekQsT0FBTztPQUNhLHFDQUFxQyxDQWlCekQ7SUFBRCw0Q0FBQztDQWpCRCxBQWlCQyxDQWpCa0Usa0JBQVEsR0FpQjFFO2tCQWpCb0IscUNBQXFDIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFBhZ2VCYXNlIGZyb20gXCIuLi8uLi8uLi9HYW1lL0Jhc2UvUGFnZUJhc2VcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5X1Jlc3VsdFBhZ2UgZnJvbSBcIi4vbGV2ZWxfcGVvcGxlQXJjaGVyeV9SZXN1bHRQYWdlXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxfcGVvcGxlQXJjaGVyeV9yZXNldEluZmluaXR5UGFnZSBleHRlbmRzIFBhZ2VCYXNlIHtcblxuICAgIHBhZ2U6bGV2ZWxfcGVvcGxlQXJjaGVyeV9SZXN1bHRQYWdlID0gbnVsbDtcblxuICAgIGJpbmRQYWdlKHBhZ2U6bGV2ZWxfcGVvcGxlQXJjaGVyeV9SZXN1bHRQYWdlKXtcbiAgICAgICAgdGhpcy5wYWdlID0gcGFnZTtcbiAgICB9XG5cbiAgICBvbkJ0bkNvbWl0KCl7XG4gICAgICAgIHRoaXMucGFnZS5vblJlc2V0SW5maW5pdHkoKTtcbiAgICAgICAgdGhpcy5DbG9zZVBhZ2UoKTtcbiAgICB9XG5cbiAgICBvbkJ0bk5vdCgpe1xuICAgICAgICB0aGlzLkNsb3NlUGFnZSgpO1xuICAgIH1cblxufVxuIl19