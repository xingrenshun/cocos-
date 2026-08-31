"use strict";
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