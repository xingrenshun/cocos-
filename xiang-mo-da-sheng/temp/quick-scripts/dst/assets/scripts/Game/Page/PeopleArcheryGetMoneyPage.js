
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/PeopleArcheryGetMoneyPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '77e4agyf8VG2qZm4T802A+9', 'PeopleArcheryGetMoneyPage');
// scripts/Game/Page/PeopleArcheryGetMoneyPage.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var PageBase_1 = require("../Base/PageBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var PeopleArcheryGetMoneyPage = /** @class */ (function (_super) {
    __extends(PeopleArcheryGetMoneyPage, _super);
    function PeopleArcheryGetMoneyPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbNum = null;
        _this.level = null;
        _this.moneyNum = 0;
        _this.completeFun = null;
        return _this;
    }
    PeopleArcheryGetMoneyPage.prototype.bindLevel = function (level, moneyNum, complteFun) {
        this.level = level;
        this.moneyNum = moneyNum;
        this.completeFun = complteFun;
        this.refrenshPage();
    };
    PeopleArcheryGetMoneyPage.prototype.refrenshPage = function () {
        this.lbNum.string = (this.moneyNum + (this.moneyNum * this.level.role.goldAddition)).toString();
    };
    PeopleArcheryGetMoneyPage.prototype.onBtnGet = function () {
        var addition = this.level.role.goldAddition * this.moneyNum;
        var realMoney = this.moneyNum + addition;
        console.log(realMoney, "真实的钱");
        gameEngine_1.default.getManagers().peopleArcheryManager.setData({ money: realMoney });
        this.ClosePage();
        this.completeFun && this.completeFun();
    };
    PeopleArcheryGetMoneyPage.prototype.onBtnDouble = function () {
        var _this = this;
        var addition = this.moneyNum * 2 * this.level.role.goldAddition;
        var realMoney = this.moneyNum * 2 + addition;
        console.log(realMoney, "真实的钱");
        if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
            gameEngine_1.default.getManagers().peopleArcheryManager.setData({ money: realMoney });
            this.ClosePage();
            this.completeFun && this.completeFun();
        }
        else {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                gameEngine_1.default.getManagers().peopleArcheryManager.setData({ money: realMoney });
                _this.ClosePage();
                _this.completeFun && _this.completeFun();
            }, function () { }, null, "看广告获得双倍修为");
        }
    };
    __decorate([
        property({ type: cc.Label, tooltip: "金币数量文本" })
    ], PeopleArcheryGetMoneyPage.prototype, "lbNum", void 0);
    PeopleArcheryGetMoneyPage = __decorate([
        ccclass
    ], PeopleArcheryGetMoneyPage);
    return PeopleArcheryGetMoneyPage;
}(PageBase_1.default));
exports.default = PeopleArcheryGetMoneyPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcUGVvcGxlQXJjaGVyeUdldE1vbmV5UGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1REFBNEM7QUFFNUMsNkNBQXdDO0FBRWxDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXVELDZDQUFRO0lBQS9EO1FBQUEscUVBZ0RDO1FBN0NHLFdBQUssR0FBWSxJQUFJLENBQUM7UUFFdEIsV0FBSyxHQUF1QixJQUFJLENBQUM7UUFFakMsY0FBUSxHQUFVLENBQUMsQ0FBQztRQUVwQixpQkFBVyxHQUFZLElBQUksQ0FBQzs7SUF1Q2hDLENBQUM7SUFyQ0csNkNBQVMsR0FBVCxVQUFVLEtBQXlCLEVBQUMsUUFBZSxFQUFDLFVBQW1CO1FBQ25FLElBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSyxDQUFDO1FBQ25CLElBQUksQ0FBQyxRQUFRLEdBQUcsUUFBUSxDQUFDO1FBQ3pCLElBQUksQ0FBQyxXQUFXLEdBQUcsVUFBVSxDQUFDO1FBQzlCLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBRUQsZ0RBQVksR0FBWjtRQUNJLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxHQUFHLENBQUMsSUFBSSxDQUFDLFFBQVEsR0FBRyxDQUFDLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNwRyxDQUFDO0lBRUQsNENBQVEsR0FBUjtRQUNJLElBQUksUUFBUSxHQUFVLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsUUFBUSxDQUFDO1FBQ25FLElBQUksU0FBUyxHQUFVLElBQUksQ0FBQyxRQUFRLEdBQUcsUUFBUSxDQUFDO1FBQ2hELE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBUyxFQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQzlCLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxDQUFDLEVBQUMsS0FBSyxFQUFDLFNBQVMsRUFBQyxDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxXQUFXLElBQUksSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO0lBQzNDLENBQUM7SUFFRCwrQ0FBVyxHQUFYO1FBQUEsaUJBZUM7UUFkRyxJQUFJLFFBQVEsR0FBUyxJQUFJLENBQUMsUUFBUSxHQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUM7UUFDcEUsSUFBSSxTQUFTLEdBQVUsSUFBSSxDQUFDLFFBQVEsR0FBQyxDQUFDLEdBQUcsUUFBUSxDQUFDO1FBQ2xELE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBUyxFQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQzlCLElBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLEdBQUcsQ0FBQyxFQUFDO1lBQ3pDLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxDQUFDLEVBQUMsS0FBSyxFQUFDLFNBQVMsRUFBQyxDQUFDLENBQUM7WUFDbkUsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO1lBQ2pCLElBQUksQ0FBQyxXQUFXLElBQUksSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1NBQzFDO2FBQUk7WUFDRCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLGtCQUFrQixDQUFDO2dCQUNsRSxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLE9BQU8sQ0FBQyxFQUFDLEtBQUssRUFBQyxTQUFTLEVBQUMsQ0FBQyxDQUFDO2dCQUNuRSxLQUFJLENBQUMsU0FBUyxFQUFFLENBQUM7Z0JBQ2pCLEtBQUksQ0FBQyxXQUFXLElBQUksS0FBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO1lBQzNDLENBQUMsRUFBQyxjQUFLLENBQUMsRUFBQyxJQUFJLEVBQUMsV0FBVyxDQUFDLENBQUM7U0FDOUI7SUFDTCxDQUFDO0lBM0NEO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsT0FBTyxFQUFDLFFBQVEsRUFBQyxDQUFDOzREQUNyQjtJQUhMLHlCQUF5QjtRQUQ3QyxPQUFPO09BQ2EseUJBQXlCLENBZ0Q3QztJQUFELGdDQUFDO0NBaERELEFBZ0RDLENBaERzRCxrQkFBUSxHQWdEOUQ7a0JBaERvQix5QkFBeUIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgbGV2ZWxfcGVvcGxlQXJjaGVyeSBmcm9tIFwiLi4vLi4vbGV2ZWxCdW5kbGVzL2xldmVsX1Blb3BsZUFyY2hlcnkvbGV2ZWxfcGVvcGxlQXJjaGVyeVwiO1xuaW1wb3J0IFBhZ2VCYXNlIGZyb20gXCIuLi9CYXNlL1BhZ2VCYXNlXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGVvcGxlQXJjaGVyeUdldE1vbmV5UGFnZSBleHRlbmRzIFBhZ2VCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi6YeR5biB5pWw6YeP5paH5pysXCJ9KVxuICAgIGxiTnVtOmNjLkxhYmVsID0gbnVsbDtcblxuICAgIGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkgPSBudWxsO1xuXG4gICAgbW9uZXlOdW06bnVtYmVyID0gMDtcblxuICAgIGNvbXBsZXRlRnVuOigpPT52b2lkID0gbnVsbDtcblxuICAgIGJpbmRMZXZlbChsZXZlbDpsZXZlbF9wZW9wbGVBcmNoZXJ5LG1vbmV5TnVtOm51bWJlcixjb21wbHRlRnVuOigpPT52b2lkKXtcbiAgICAgICAgdGhpcy5sZXZlbCA9IGxldmVsO1xuICAgICAgICB0aGlzLm1vbmV5TnVtID0gbW9uZXlOdW07XG4gICAgICAgIHRoaXMuY29tcGxldGVGdW4gPSBjb21wbHRlRnVuO1xuICAgICAgICB0aGlzLnJlZnJlbnNoUGFnZSgpO1xuICAgIH1cblxuICAgIHJlZnJlbnNoUGFnZSgpe1xuICAgICAgICB0aGlzLmxiTnVtLnN0cmluZyA9ICh0aGlzLm1vbmV5TnVtICsgKHRoaXMubW9uZXlOdW0gKiB0aGlzLmxldmVsLnJvbGUuZ29sZEFkZGl0aW9uKSkudG9TdHJpbmcoKTtcbiAgICB9XG5cbiAgICBvbkJ0bkdldCgpe1xuICAgICAgICBsZXQgYWRkaXRpb246bnVtYmVyID0gdGhpcy5sZXZlbC5yb2xlLmdvbGRBZGRpdGlvbiAqIHRoaXMubW9uZXlOdW07XG4gICAgICAgIGxldCByZWFsTW9uZXk6bnVtYmVyID0gdGhpcy5tb25leU51bSArIGFkZGl0aW9uO1xuICAgICAgICBjb25zb2xlLmxvZyhyZWFsTW9uZXksXCLnnJ/lrp7nmoTpkrFcIik7XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5zZXREYXRhKHttb25leTpyZWFsTW9uZXl9KTtcbiAgICAgICAgdGhpcy5DbG9zZVBhZ2UoKTtcbiAgICAgICAgdGhpcy5jb21wbGV0ZUZ1biAmJiB0aGlzLmNvbXBsZXRlRnVuKCk7XG4gICAgfVxuXG4gICAgb25CdG5Eb3VibGUoKXtcbiAgICAgICAgbGV0IGFkZGl0aW9uOm51bWJlcj0gdGhpcy5tb25leU51bSoyICogdGhpcy5sZXZlbC5yb2xlLmdvbGRBZGRpdGlvbjtcbiAgICAgICAgbGV0IHJlYWxNb25leTpudW1iZXIgPSB0aGlzLm1vbmV5TnVtKjIgKyBhZGRpdGlvbjtcbiAgICAgICAgY29uc29sZS5sb2cocmVhbE1vbmV5LFwi55yf5a6e55qE6ZKxXCIpO1xuICAgICAgICBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRDb2lucygpID4gMCl7XG4gICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuc2V0RGF0YSh7bW9uZXk6cmVhbE1vbmV5fSk7XG4gICAgICAgICAgICB0aGlzLkNsb3NlUGFnZSgpO1xuICAgICAgICAgICAgdGhpcy5jb21wbGV0ZUZ1biAmJiB0aGlzLmNvbXBsZXRlRnVuKCk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpPT57XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnNldERhdGEoe21vbmV5OnJlYWxNb25leX0pO1xuICAgICAgICAgICAgICAgIHRoaXMuQ2xvc2VQYWdlKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5jb21wbGV0ZUZ1biAmJiB0aGlzLmNvbXBsZXRlRnVuKCk7XG4gICAgICAgICAgICB9LCgpPT57fSxudWxsLFwi55yL5bm/5ZGK6I635b6X5Y+M5YCN5L+u5Li6XCIpO1xuICAgICAgICB9XG4gICAgfVxuXG59XG4iXX0=