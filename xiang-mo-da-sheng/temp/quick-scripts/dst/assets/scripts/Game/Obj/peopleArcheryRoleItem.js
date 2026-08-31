
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Obj/peopleArcheryRoleItem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'be746fZsV9O8ov2upM86rFx', 'peopleArcheryRoleItem');
// scripts/Game/Obj/peopleArcheryRoleItem.ts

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
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcheryRoleItem = /** @class */ (function (_super) {
    __extends(peopleArcheryRoleItem, _super);
    function peopleArcheryRoleItem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.showNode = null;
        _this.lbName = null;
        _this.lbLevel = null;
        _this.data = null;
        return _this;
    }
    peopleArcheryRoleItem.prototype.start = function () {
        gameEngine_1.default.on("peopleArcheryRoleItem.refrensh", this.refenshItem, this);
    };
    peopleArcheryRoleItem.prototype.bindData = function (data) {
        this.data = data;
        this.refenshItem();
    };
    peopleArcheryRoleItem.prototype.refenshItem = function () {
        if (!this.data)
            return;
        this.lbName.string = this.data.role_name;
        var id = this.data.role_id;
        var saveData = gameEngine_1.default.getManagers().peopleArcheryManager.getRoleData(id);
        if (saveData) {
            var level = saveData.level;
            this.lbLevel.string = "lv." + level.toString();
            this.setIcon(true);
        }
        else {
            this.lbLevel.string = "未解锁";
            this.setIcon(false);
        }
    };
    peopleArcheryRoleItem.prototype.setIcon = function (unlockFlag) {
        var _this = this;
        var iconPath = this.data["role_path"] + (unlockFlag ? "" : "_gray");
        MainRoot_1.default.frameBundle.load("Img/Page/selectRole/" + iconPath, cc.SpriteFrame, function (err, spf) {
            if (err) {
                console.log(err, "加载icon失败");
                return;
            }
            _this.showNode.getComponent(cc.Sprite).spriteFrame = spf;
        });
    };
    __decorate([
        property({ type: cc.Node, tooltip: "显示节点" })
    ], peopleArcheryRoleItem.prototype, "showNode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "名字文本" })
    ], peopleArcheryRoleItem.prototype, "lbName", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "等级文本" })
    ], peopleArcheryRoleItem.prototype, "lbLevel", void 0);
    peopleArcheryRoleItem = __decorate([
        ccclass
    ], peopleArcheryRoleItem);
    return peopleArcheryRoleItem;
}(cc.Component));
exports.default = peopleArcheryRoleItem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcT2JqXFxwZW9wbGVBcmNoZXJ5Um9sZUl0ZW0udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdURBQTRDO0FBRzVDLHdDQUFtQztBQUU3QixJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFtRCx5Q0FBWTtJQUEvRDtRQUFBLHFFQStDQztRQTVDRyxjQUFRLEdBQVcsSUFBSSxDQUFDO1FBR3hCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFHdkIsYUFBTyxHQUFZLElBQUksQ0FBQztRQUV4QixVQUFJLEdBQU8sSUFBSSxDQUFDOztJQW9DcEIsQ0FBQztJQWxDRyxxQ0FBSyxHQUFMO1FBQ0ksb0JBQUksQ0FBQyxFQUFFLENBQUMsZ0NBQWdDLEVBQUMsSUFBSSxDQUFDLFdBQVcsRUFBQyxJQUFJLENBQUMsQ0FBQztJQUNwRSxDQUFDO0lBRUQsd0NBQVEsR0FBUixVQUFTLElBQVE7UUFDYixJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQztRQUNqQixJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVELDJDQUFXLEdBQVg7UUFDSSxJQUFHLENBQUMsSUFBSSxDQUFDLElBQUk7WUFBQyxPQUFPO1FBQ3JCLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDO1FBQ3pDLElBQUksRUFBRSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDO1FBQzNCLElBQUksUUFBUSxHQUFHLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3ZFLElBQUcsUUFBUSxFQUFDO1lBQ1IsSUFBSSxLQUFLLEdBQVUsUUFBUSxDQUFDLEtBQUssQ0FBQztZQUNsQyxJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU0sR0FBRyxLQUFLLEdBQUMsS0FBSyxDQUFDLFFBQVEsRUFBRSxDQUFDO1lBQzdDLElBQUksQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDdEI7YUFBSTtZQUNELElBQUksQ0FBQyxPQUFPLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztZQUM1QixJQUFJLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxDQUFDO1NBQ3ZCO0lBQ0wsQ0FBQztJQUVELHVDQUFPLEdBQVAsVUFBUSxVQUFrQjtRQUExQixpQkFTQztRQVJHLElBQUksUUFBUSxHQUFVLElBQUksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDM0Usa0JBQVEsQ0FBQyxXQUFXLENBQUMsSUFBSSxDQUFDLHlCQUF1QixRQUFVLEVBQUMsRUFBRSxDQUFDLFdBQVcsRUFBQyxVQUFDLEdBQUcsRUFBQyxHQUFrQjtZQUM5RixJQUFHLEdBQUcsRUFBQztnQkFDSCxPQUFPLENBQUMsR0FBRyxDQUFDLEdBQUcsRUFBQyxVQUFVLENBQUMsQ0FBQztnQkFDNUIsT0FBTzthQUNWO1lBQ0QsS0FBSSxDQUFDLFFBQVEsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDLFdBQVcsR0FBRyxHQUFHLENBQUM7UUFDNUQsQ0FBQyxDQUFDLENBQUM7SUFDUCxDQUFDO0lBM0NEO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDOzJEQUNoQjtJQUd4QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsS0FBSyxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQzt5REFDbEI7SUFHdkI7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLEtBQUssRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7MERBQ2pCO0lBVFAscUJBQXFCO1FBRHpDLE9BQU87T0FDYSxxQkFBcUIsQ0ErQ3pDO0lBQUQsNEJBQUM7Q0EvQ0QsQUErQ0MsQ0EvQ2tELEVBQUUsQ0FBQyxTQUFTLEdBK0M5RDtrQkEvQ29CLHFCQUFxQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBDc3ZEYXRhTWFuYWdlIGZyb20gXCIuLi8uLi9lbmdpbmVzL21hbmFnZXJzL0NzdkRhdGFNYW5hZ2VcIjtcbmltcG9ydCB7IHBlb3BsZUFyY2hlcnlSb2xlIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvcGVvcGxlQXJjaGVyeU1hbmFnZVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9NYWluUm9vdFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHBlb3BsZUFyY2hlcnlSb2xlSXRlbSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5pi+56S66IqC54K5XCJ9KVxuICAgIHNob3dOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLlkI3lrZfmlofmnKxcIn0pXG4gICAgbGJOYW1lOmNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi562J57qn5paH5pysXCJ9KVxuICAgIGxiTGV2ZWw6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgZGF0YTphbnkgPSBudWxsO1xuXG4gICAgc3RhcnQoKXtcbiAgICAgICAgTzFIRC5vbihcInBlb3BsZUFyY2hlcnlSb2xlSXRlbS5yZWZyZW5zaFwiLHRoaXMucmVmZW5zaEl0ZW0sdGhpcyk7XG4gICAgfVxuXG4gICAgYmluZERhdGEoZGF0YTphbnkpe1xuICAgICAgICB0aGlzLmRhdGEgPSBkYXRhO1xuICAgICAgICB0aGlzLnJlZmVuc2hJdGVtKCk7XG4gICAgfVxuXG4gICAgcmVmZW5zaEl0ZW0oKXtcbiAgICAgICAgaWYoIXRoaXMuZGF0YSlyZXR1cm47XG4gICAgICAgIHRoaXMubGJOYW1lLnN0cmluZyA9IHRoaXMuZGF0YS5yb2xlX25hbWU7XG4gICAgICAgIGxldCBpZCA9IHRoaXMuZGF0YS5yb2xlX2lkO1xuICAgICAgICBsZXQgc2F2ZURhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0Um9sZURhdGEoaWQpO1xuICAgICAgICBpZihzYXZlRGF0YSl7XG4gICAgICAgICAgICBsZXQgbGV2ZWw6bnVtYmVyID0gc2F2ZURhdGEubGV2ZWw7XG4gICAgICAgICAgICB0aGlzLmxiTGV2ZWwuc3RyaW5nID0gXCJsdi5cIitsZXZlbC50b1N0cmluZygpO1xuICAgICAgICAgICAgdGhpcy5zZXRJY29uKHRydWUpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIHRoaXMubGJMZXZlbC5zdHJpbmcgPSBcIuacquino+mUgVwiO1xuICAgICAgICAgICAgdGhpcy5zZXRJY29uKGZhbHNlKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldEljb24odW5sb2NrRmxhZzpib29sZWFuKXtcbiAgICAgICAgbGV0IGljb25QYXRoOnN0cmluZyA9IHRoaXMuZGF0YVtcInJvbGVfcGF0aFwiXSArICh1bmxvY2tGbGFnID8gXCJcIiA6IFwiX2dyYXlcIik7XG4gICAgICAgIG1haW5Sb290LmZyYW1lQnVuZGxlLmxvYWQoYEltZy9QYWdlL3NlbGVjdFJvbGUvJHtpY29uUGF0aH1gLGNjLlNwcml0ZUZyYW1lLChlcnIsc3BmOmNjLlNwcml0ZUZyYW1lKT0+e1xuICAgICAgICAgICAgaWYoZXJyKXtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhlcnIsXCLliqDovb1pY29u5aSx6LSlXCIpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc2hvd05vZGUuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBzcGY7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cbiJdfQ==