
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/peopleArcherySynthPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'cddb0rUGjxMa7bZ5dpNN+Oo', 'peopleArcherySynthPage');
// scripts/Game/Page/peopleArcherySynthPage.ts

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
var CsvFileKind_1 = require("../../engines/libs/CsvFileKind");
var PageBase_1 = require("../Base/PageBase");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcherySynthPage = /** @class */ (function (_super) {
    __extends(peopleArcherySynthPage, _super);
    function peopleArcherySynthPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.showNode = null;
        _this.lbName = null;
        _this.lbParam = null;
        _this.lbSynth = null;
        _this.weaponId = "";
        _this.level = null;
        _this.oneWeaponId = "";
        _this.twoWeaponId = "";
        return _this;
    }
    peopleArcherySynthPage.prototype.bindLevel = function (level, weaponId, oneWeaponId, twoWeaponId) {
        this.weaponId = weaponId;
        this.oneWeaponId = oneWeaponId;
        this.twoWeaponId = twoWeaponId;
        this.level = level;
        this.loadPage();
    };
    peopleArcherySynthPage.prototype.loadPage = function () {
        var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, this.weaponId);
        var oneData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, this.oneWeaponId);
        var twoData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, this.twoWeaponId);
        var sp = this.showNode.getComponent(cc.Sprite);
        var iconPath = data["icon_path"];
        var name = data["name"];
        this.lbName.string = name;
        this.lbSynth.string = oneData["name"] + "+" + twoData["name"];
        this.lbParam.string = "";
        var param = data["param"];
        var pAry = param.split("&");
        var typeAry = [];
        var paramAry = [];
        pAry.forEach(function (p) {
            var strAry = p.split("|");
            typeAry.push(strAry["0"]);
            paramAry.push(Number(strAry["1"]));
        });
        for (var i = 0; i < pAry.length; i++) {
            var data_1 = { param_type: typeAry[i], option_param: paramAry[i] };
            var chat = gameEngine_1.default.getManagers().peopleArcheryManager.getOptionText(data_1);
            this.lbParam.string += chat + (i == 0 ? "\n" : "");
        }
        MainRoot_1.default.LevelSystem.getOneTypeBundle(this.level.getLevelInfo().levelType).load("selectWeapon/" + iconPath, cc.SpriteFrame, function (err, spf) {
            if (err) {
                console.log("加载道具icon失败", err);
                return;
            }
            sp.spriteFrame = spf;
        });
    };
    peopleArcherySynthPage.prototype.update = function (dt) {
        this.level.gamePauseFlag = true;
    };
    peopleArcherySynthPage.prototype.onDestroy = function () {
        this.level.gamePauseFlag = false;
    };
    __decorate([
        property({ type: cc.Node, tooltip: "展示图片" })
    ], peopleArcherySynthPage.prototype, "showNode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "武器名字" })
    ], peopleArcherySynthPage.prototype, "lbName", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "属性文本" })
    ], peopleArcherySynthPage.prototype, "lbParam", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "合成文本" })
    ], peopleArcherySynthPage.prototype, "lbSynth", void 0);
    peopleArcherySynthPage = __decorate([
        ccclass
    ], peopleArcherySynthPage);
    return peopleArcherySynthPage;
}(PageBase_1.default));
exports.default = peopleArcherySynthPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxccGVvcGxlQXJjaGVyeVN5bnRoUGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1REFBNEM7QUFDNUMsOERBQTZEO0FBRTdELDZDQUF3QztBQUN4Qyx3Q0FBbUM7QUFFN0IsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBb0QsMENBQVE7SUFBNUQ7UUFBQSxxRUF1RUM7UUFwRUcsY0FBUSxHQUFXLElBQUksQ0FBQztRQUd4QixZQUFNLEdBQVksSUFBSSxDQUFDO1FBR3ZCLGFBQU8sR0FBWSxJQUFJLENBQUM7UUFHeEIsYUFBTyxHQUFZLElBQUksQ0FBQztRQUV4QixjQUFRLEdBQVUsRUFBRSxDQUFDO1FBRXJCLFdBQUssR0FBdUIsSUFBSSxDQUFDO1FBRWpDLGlCQUFXLEdBQVUsRUFBRSxDQUFDO1FBQ3hCLGlCQUFXLEdBQVUsRUFBRSxDQUFDOztJQW9ENUIsQ0FBQztJQWxERywwQ0FBUyxHQUFULFVBQVUsS0FBeUIsRUFBQyxRQUFlLEVBQUMsV0FBa0IsRUFBQyxXQUFrQjtRQUNyRixJQUFJLENBQUMsUUFBUSxHQUFHLFFBQVEsQ0FBQztRQUN6QixJQUFJLENBQUMsV0FBVyxHQUFHLFdBQVcsQ0FBQztRQUMvQixJQUFJLENBQUMsV0FBVyxHQUFHLFdBQVcsQ0FBQztRQUMvQixJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUNuQixJQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7SUFDcEIsQ0FBQztJQUVELHlDQUFRLEdBQVI7UUFDSSxJQUFJLElBQUksR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLGNBQWMsQ0FBQyxjQUFjLENBQUMseUJBQVcsQ0FBQyxPQUFPLENBQUMsd0JBQXdCLEVBQUMsSUFBSSxDQUFDLFFBQVEsQ0FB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SUFFRCwwQ0FBUyxHQUFUO1FBQ0ksSUFBSSxDQUFDLEtBQUssQ0FBQyxhQUFhLEdBQUcsS0FBSyxDQUFDO0lBQ3JDLENBQUM7SUFsRUQ7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7NERBQ2hCO0lBR3hCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDOzBEQUNsQjtJQUd2QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQzsyREFDakI7SUFHeEI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLEtBQUssRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7MkRBQ2pCO0lBWlAsc0JBQXNCO1FBRDFDLE9BQU87T0FDYSxzQkFBc0IsQ0F1RTFDO0lBQUQsNkJBQUM7Q0F2RUQsQUF1RUMsQ0F2RW1ELGtCQUFRLEdBdUUzRDtrQkF2RW9CLHNCQUFzQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnkgZnJvbSBcIi4uLy4uL2xldmVsQnVuZGxlcy9sZXZlbF9QZW9wbGVBcmNoZXJ5L2xldmVsX3Blb3BsZUFyY2hlcnlcIjtcbmltcG9ydCBQYWdlQmFzZSBmcm9tIFwiLi4vQmFzZS9QYWdlQmFzZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9NYWluUm9vdFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHBlb3BsZUFyY2hlcnlTeW50aFBhZ2UgZXh0ZW5kcyBQYWdlQmFzZSB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5bGV56S65Zu+54mHXCJ9KVxuICAgIHNob3dOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLmrablmajlkI3lrZdcIn0pXG4gICAgbGJOYW1lOmNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi5bGe5oCn5paH5pysXCJ9KVxuICAgIGxiUGFyYW06Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLlkIjmiJDmlofmnKxcIn0pXG4gICAgbGJTeW50aDpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICB3ZWFwb25JZDpzdHJpbmcgPSBcIlwiO1xuXG4gICAgbGV2ZWw6bGV2ZWxfcGVvcGxlQXJjaGVyeSA9IG51bGw7XG5cbiAgICBvbmVXZWFwb25JZDpzdHJpbmcgPSBcIlwiO1xuICAgIHR3b1dlYXBvbklkOnN0cmluZyA9IFwiXCI7XG5cbiAgICBiaW5kTGV2ZWwobGV2ZWw6bGV2ZWxfcGVvcGxlQXJjaGVyeSx3ZWFwb25JZDpzdHJpbmcsb25lV2VhcG9uSWQ6c3RyaW5nLHR3b1dlYXBvbklkOnN0cmluZyl7XG4gICAgICAgIHRoaXMud2VhcG9uSWQgPSB3ZWFwb25JZDtcbiAgICAgICAgdGhpcy5vbmVXZWFwb25JZCA9IG9uZVdlYXBvbklkO1xuICAgICAgICB0aGlzLnR3b1dlYXBvbklkID0gdHdvV2VhcG9uSWQ7XG4gICAgICAgIHRoaXMubGV2ZWwgPSBsZXZlbDtcbiAgICAgICAgdGhpcy5sb2FkUGFnZSgpO1xuICAgIH1cblxuICAgIGxvYWRQYWdlKCl7XG4gICAgICAgIGxldCBkYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeU1hZ2ljV2VhcG9uLHRoaXMud2VhcG9uSWQpO1xuICAgICAgICBsZXQgb25lRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlNYWdpY1dlYXBvbix0aGlzLm9uZVdlYXBvbklkKTtcbiAgICAgICAgbGV0IHR3b0RhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5TWFnaWNXZWFwb24sdGhpcy50d29XZWFwb25JZCk7XG4gICAgICAgIGxldCBzcCA9IHRoaXMuc2hvd05vZGUuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgIGxldCBpY29uUGF0aDpzdHJpbmcgPSBkYXRhW1wiaWNvbl9wYXRoXCJdO1xuICAgICAgICBsZXQgbmFtZTpzdHJpbmcgPSBkYXRhW1wibmFtZVwiXTtcbiAgICAgICAgdGhpcy5sYk5hbWUuc3RyaW5nID0gbmFtZTtcbiAgICAgICAgdGhpcy5sYlN5bnRoLnN0cmluZyA9IG9uZURhdGFbXCJuYW1lXCJdICsgXCIrXCIgKyB0d29EYXRhW1wibmFtZVwiXTtcbiAgICAgICAgdGhpcy5sYlBhcmFtLnN0cmluZyA9IFwiXCI7XG4gICAgICAgIGxldCBwYXJhbSA9IGRhdGFbXCJwYXJhbVwiXTtcbiAgICAgICAgICAgIGxldCBwQXJ5OnN0cmluZ1tdID0gcGFyYW0uc3BsaXQoXCImXCIpO1xuICAgICAgICAgICAgbGV0IHR5cGVBcnk6c3RyaW5nW10gPSBbXTtcbiAgICAgICAgICAgIGxldCBwYXJhbUFyeTpudW1iZXJbXSA9IFtdO1xuICAgICAgICAgICAgcEFyeS5mb3JFYWNoKChwOnN0cmluZyk9PntcbiAgICAgICAgICAgICAgICBsZXQgc3RyQXJ5OnN0cmluZ1tdID0gcC5zcGxpdChcInxcIik7XG4gICAgICAgICAgICAgICAgdHlwZUFyeS5wdXNoKHN0ckFyeVtcIjBcIl0pO1xuICAgICAgICAgICAgICAgIHBhcmFtQXJ5LnB1c2goTnVtYmVyKHN0ckFyeVtcIjFcIl0pKTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICBmb3IobGV0IGkgPTA7IGk8cEFyeS5sZW5ndGg7aSsrKXtcbiAgICAgICAgICAgICAgICBsZXQgZGF0YSA9IHtwYXJhbV90eXBlOnR5cGVBcnlbaV0sb3B0aW9uX3BhcmFtOnBhcmFtQXJ5W2ldfTtcbiAgICAgICAgICAgICAgICBsZXQgY2hhdCA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXRPcHRpb25UZXh0KGRhdGEpO1xuICAgICAgICAgICAgICAgIHRoaXMubGJQYXJhbS5zdHJpbmcgKz0gY2hhdCArIChpID09IDAgPyBcIlxcblwiIDpcIlwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG1haW5Sb290LkxldmVsU3lzdGVtLmdldE9uZVR5cGVCdW5kbGUodGhpcy5sZXZlbC5nZXRMZXZlbEluZm8oKS5sZXZlbFR5cGUpLmxvYWQoYHNlbGVjdFdlYXBvbi8ke2ljb25QYXRofWAsY2MuU3ByaXRlRnJhbWUsKGVycixzcGY6Y2MuU3ByaXRlRnJhbWUpPT57XG4gICAgICAgICAgICAgICAgaWYoZXJyKXtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLliqDovb3pgZPlhbdpY29u5aSx6LSlXCIsZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBzcC5zcHJpdGVGcmFtZSA9IHNwZjtcbiAgICAgICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICB0aGlzLmxldmVsLmdhbWVQYXVzZUZsYWcgPSB0cnVlO1xuICAgIH1cblxuICAgIG9uRGVzdHJveSgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnID0gZmFsc2U7XG4gICAgfVxuXG59XG4iXX0=