
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/pageItem/level_peopleArchery_boxDialogItem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '15a86PmUF1OAqriCHunpeM+', 'level_peopleArchery_boxDialogItem');
// scripts/levelBundles/level_PeopleArchery/pageItem/level_peopleArchery_boxDialogItem.ts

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
var gameEngine_1 = require("../../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArchery_boxDialogItem = /** @class */ (function (_super) {
    __extends(level_peopleArchery_boxDialogItem, _super);
    function level_peopleArchery_boxDialogItem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.iconNode = null;
        _this.videoNode = null;
        _this.lbText = null;
        _this.data = null;
        _this.page = null;
        return _this;
    }
    level_peopleArchery_boxDialogItem.prototype.bindData = function (data, page) {
        this.data = data;
        this.page = page;
        this.refrenshItem();
    };
    level_peopleArchery_boxDialogItem.prototype.refrenshItem = function () {
        this.videoNode.active = this.data.videoFlag == "1";
        var str = gameEngine_1.default.getManagers().peopleArcheryManager.getOptionText(this.data);
        this.lbText.string = str;
        this.loadIcon();
    };
    level_peopleArchery_boxDialogItem.prototype.loadIcon = function () {
        //TODO 加载icon
    };
    level_peopleArchery_boxDialogItem.prototype.onBtnMe = function () {
        if (this.data.videoFlag == "1") {
            if (gameEngine_1.default.getServices().userSrv.getCoins() < 1) {
                gameEngine_1.default.getModules().uiControlModule.showMessageBox("免广告币不足");
                return;
            }
            gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
        }
        // this.page.selectItem(this);
    };
    __decorate([
        property({ type: cc.Node, tooltip: "显示节点" })
    ], level_peopleArchery_boxDialogItem.prototype, "iconNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "视频节点" })
    ], level_peopleArchery_boxDialogItem.prototype, "videoNode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "参数文本" })
    ], level_peopleArchery_boxDialogItem.prototype, "lbText", void 0);
    level_peopleArchery_boxDialogItem = __decorate([
        ccclass
    ], level_peopleArchery_boxDialogItem);
    return level_peopleArchery_boxDialogItem;
}(cc.Component));
exports.default = level_peopleArchery_boxDialogItem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxwYWdlSXRlbVxcbGV2ZWxfcGVvcGxlQXJjaGVyeV9ib3hEaWFsb2dJdGVtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDBEQUErQztBQUd6QyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUErRCxxREFBWTtJQUEzRTtRQUFBLHFFQTJDQztRQXhDRyxjQUFRLEdBQVcsSUFBSSxDQUFDO1FBR3hCLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFHekIsWUFBTSxHQUFZLElBQUksQ0FBQztRQUV2QixVQUFJLEdBQU8sSUFBSSxDQUFDO1FBRWhCLFVBQUksR0FBcUMsSUFBSSxDQUFDOztJQThCbEQsQ0FBQztJQTVCRyxvREFBUSxHQUFSLFVBQVMsSUFBUSxFQUFDLElBQXNDO1FBQ3BELElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUN4QixDQUFDO0lBRUQsd0RBQVksR0FBWjtRQUNJLElBQUksQ0FBQyxTQUFTLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxJQUFJLEdBQUcsQ0FBQztRQUNuRCxJQUFJLEdBQUcsR0FBRyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLG9CQUFvQixDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDM0UsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsR0FBRyxDQUFDO1FBQ3pCLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNwQixDQUFDO0lBRUQsb0RBQVEsR0FBUjtRQUNJLGFBQWE7SUFDakIsQ0FBQztJQUVELG1EQUFPLEdBQVA7UUFDSSxJQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxJQUFJLEdBQUcsRUFBQztZQUMxQixJQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxHQUFHLENBQUMsRUFBQztnQkFDekMsb0JBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQyxlQUFlLENBQUMsY0FBYyxDQUFDLFFBQVEsQ0FBQyxDQUFDO2dCQUMzRCxPQUFPO2FBQ1Y7WUFDRCxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLEVBQUMsSUFBSSxDQUFDLENBQUM7U0FDaEQ7UUFDRCw4QkFBOEI7SUFDbEMsQ0FBQztJQXRDRDtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQzt1RUFDaEI7SUFHeEI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7d0VBQ2Y7SUFHekI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLEtBQUssRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7cUVBQ2xCO0lBVE4saUNBQWlDO1FBRHJELE9BQU87T0FDYSxpQ0FBaUMsQ0EyQ3JEO0lBQUQsd0NBQUM7Q0EzQ0QsQUEyQ0MsQ0EzQzhELEVBQUUsQ0FBQyxTQUFTLEdBMkMxRTtrQkEzQ29CLGlDQUFpQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5X29wZW5Cb3hEaWFsb2cgZnJvbSBcIi4uL3BhZ2UvbGV2ZWxfcGVvcGxlQXJjaGVyeV9vcGVuQm94UGFnZVwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsX3Blb3BsZUFyY2hlcnlfYm94RGlhbG9nSXRlbSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5pi+56S66IqC54K5XCJ9KVxuICAgIGljb25Ob2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsdG9vbHRpcDpcIuinhumikeiKgueCuVwifSlcbiAgICB2aWRlb05vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTGFiZWwsdG9vbHRpcDpcIuWPguaVsOaWh+acrFwifSlcbiAgICBsYlRleHQ6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgZGF0YTphbnkgPSBudWxsO1xuXG4gICAgcGFnZTpsZXZlbF9wZW9wbGVBcmNoZXJ5X29wZW5Cb3hEaWFsb2cgPSBudWxsO1xuXG4gICAgYmluZERhdGEoZGF0YTphbnkscGFnZTpsZXZlbF9wZW9wbGVBcmNoZXJ5X29wZW5Cb3hEaWFsb2cpe1xuICAgICAgICB0aGlzLmRhdGEgPSBkYXRhO1xuICAgICAgICB0aGlzLnBhZ2UgPSBwYWdlO1xuICAgICAgICB0aGlzLnJlZnJlbnNoSXRlbSgpO1xuICAgIH1cblxuICAgIHJlZnJlbnNoSXRlbSgpe1xuICAgICAgICB0aGlzLnZpZGVvTm9kZS5hY3RpdmUgPSB0aGlzLmRhdGEudmlkZW9GbGFnID09IFwiMVwiO1xuICAgICAgICBsZXQgc3RyID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldE9wdGlvblRleHQodGhpcy5kYXRhKTtcbiAgICAgICAgdGhpcy5sYlRleHQuc3RyaW5nID0gc3RyO1xuICAgICAgICB0aGlzLmxvYWRJY29uKCk7XG4gICAgfVxuXG4gICAgbG9hZEljb24oKXtcbiAgICAgICAgLy9UT0RPIOWKoOi9vWljb25cbiAgICB9XG5cbiAgICBvbkJ0bk1lKCl7XG4gICAgICAgIGlmKHRoaXMuZGF0YS52aWRlb0ZsYWcgPT0gXCIxXCIpe1xuICAgICAgICAgICAgaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0Q29pbnMoKSA8IDEpe1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIuWFjeW5v+WRiuW4geS4jei2s1wiKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucygtMSx0cnVlKTtcbiAgICAgICAgfVxuICAgICAgICAvLyB0aGlzLnBhZ2Uuc2VsZWN0SXRlbSh0aGlzKTtcbiAgICB9XG5cbn1cbiJdfQ==