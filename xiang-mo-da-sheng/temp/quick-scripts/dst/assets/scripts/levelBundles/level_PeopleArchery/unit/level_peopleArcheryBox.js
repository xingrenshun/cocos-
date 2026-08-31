
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBox.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '5d9bd9nku9DpatZbpKOJolf', 'level_peopleArcheryBox');
// scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBox.ts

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
var CsvFileKind_1 = require("../../../engines/libs/CsvFileKind");
var level_PeopleArcheryUnitBase_1 = require("../base/level_PeopleArcheryUnitBase");
var peopleArcheryConst_1 = require("../const/peopleArcheryConst");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArcheryBox = /** @class */ (function (_super) {
    __extends(level_peopleArcheryBox, _super);
    function level_peopleArcheryBox() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.type = 0;
        _this.lbText = null;
        _this.showSp = null;
        _this.showSps = [];
        _this.waveData = null;
        _this.datas = [];
        return _this;
    }
    /**绑定数据 */
    level_peopleArcheryBox.prototype.bindData = function (type, waveData) {
        this.type = type;
        this.waveData = waveData;
        this.loadDatas();
        this.refrenshText();
        this.refrenshShow();
    };
    level_peopleArcheryBox.prototype.refrenshText = function () {
        var str = gameEngine_1.default.getManagers().peopleArcheryManager.getOptionText(this.datas[0]);
        this.lbText.string = str;
    };
    level_peopleArcheryBox.prototype.refrenshShow = function () {
        this.showSp.spriteFrame = this.type == 1 ? this.showSps[1] : this.showSps[0];
    };
    level_peopleArcheryBox.prototype.update = function (dt) {
        if (this.level.gamePauseFlag) {
            return;
        }
        var moveDis = this.level.getRoleMoveSpd() * dt;
        this.node.y -= moveDis;
        this.autoDeath();
        _super.prototype.update.call(this, dt);
    };
    level_peopleArcheryBox.prototype.onCollisionEnter = function (other, self) {
        switch (other.tag) {
            case peopleArcheryConst_1.peopleArcheryUnitTag.people: {
                gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/Door");
                this.openData();
                this.unitDeath();
                break;
            }
        }
    };
    level_peopleArcheryBox.prototype.loadDatas = function () {
        var boxTypeId = "";
        switch (this.type) {
            case 1: {
                boxTypeId = this.waveData.big_drop_type;
                break;
            }
            case 2: {
                boxTypeId = this.waveData.middle_drop_type;
            }
            case 3: {
                boxTypeId = this.waveData.little_drop_type;
                break;
            }
        }
        var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryBox, boxTypeId);
        var dropType = data["drop_type"];
        // 箱子打开动画
        // 不需要打开界面
        this.datas = this.level.getOptions(dropType, 1);
    };
    level_peopleArcheryBox.prototype.openData = function () {
        // 不需要打开界面
        this.level.parseDataAddPeople(this.datas[0]);
    };
    __decorate([
        property({ type: cc.Label, tooltip: "箱子文本" })
    ], level_peopleArcheryBox.prototype, "lbText", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "显示图片" })
    ], level_peopleArcheryBox.prototype, "showSp", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "显示的图片" })
    ], level_peopleArcheryBox.prototype, "showSps", void 0);
    level_peopleArcheryBox = __decorate([
        ccclass
    ], level_peopleArcheryBox);
    return level_peopleArcheryBox;
}(level_PeopleArcheryUnitBase_1.default));
exports.default = level_peopleArcheryBox;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFx1bml0XFxsZXZlbF9wZW9wbGVBcmNoZXJ5Qm94LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDBEQUErQztBQUMvQyxpRUFBZ0U7QUFHaEUsbUZBQThFO0FBQzlFLGtFQUFtRTtBQUU3RCxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUFvRCwwQ0FBMkI7SUFBL0U7UUFBQSxxRUFtRkM7UUFqRkcsVUFBSSxHQUFVLENBQUMsQ0FBQztRQUdoQixZQUFNLEdBQVksSUFBSSxDQUFDO1FBR3ZCLFlBQU0sR0FBYSxJQUFJLENBQUM7UUFHeEIsYUFBTyxHQUFvQixFQUFFLENBQUM7UUFFOUIsY0FBUSxHQUFPLElBQUksQ0FBQztRQUVwQixXQUFLLEdBQVMsRUFBRSxDQUFDOztJQW9FckIsQ0FBQztJQWxFRyxVQUFVO0lBQ1YseUNBQVEsR0FBUixVQUFTLElBQVcsRUFBQyxRQUFZO1FBQzdCLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxRQUFRLEdBQUcsUUFBUSxDQUFDO1FBQ3pCLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztRQUNqQixJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDcEIsSUFBSSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQ3hCLENBQUM7SUFFRCw2Q0FBWSxHQUFaO1FBQ0ksSUFBSSxHQUFHLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxvQkFBb0IsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQy9FLElBQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQztJQUM3QixDQUFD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bUY5RTtrQkFuRm9CLHNCQUFzQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vLi4vLi4vZW5naW5lcy9saWJzL2RhdGFfY29udHJvbFwiO1xuaW1wb3J0IENzdkRhdGFNYW5hZ2UgZnJvbSBcIi4uLy4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvQ3N2RGF0YU1hbmFnZVwiO1xuaW1wb3J0IGxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSBmcm9tIFwiLi4vYmFzZS9sZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2VcIjtcbmltcG9ydCB7IHBlb3BsZUFyY2hlcnlVbml0VGFnIH0gZnJvbSBcIi4uL2NvbnN0L3Blb3BsZUFyY2hlcnlDb25zdFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsX3Blb3BsZUFyY2hlcnlCb3ggZXh0ZW5kcyBsZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2Uge1xuXG4gICAgdHlwZTpudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLnrrHlrZDmlofmnKxcIn0pXG4gICAgbGJUZXh0OmNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGUsdG9vbHRpcDpcIuaYvuekuuWbvueJh1wifSlcbiAgICBzaG93U3A6Y2MuU3ByaXRlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5pi+56S655qE5Zu+54mHXCJ9KVxuICAgIHNob3dTcHM6Y2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuXG4gICAgd2F2ZURhdGE6YW55ID0gbnVsbDtcblxuICAgIGRhdGFzOmFueVtdID0gW107XG5cbiAgICAvKirnu5HlrprmlbDmja4gKi9cbiAgICBiaW5kRGF0YSh0eXBlOm51bWJlcix3YXZlRGF0YTphbnkpe1xuICAgICAgICB0aGlzLnR5cGUgPSB0eXBlO1xuICAgICAgICB0aGlzLndhdmVEYXRhID0gd2F2ZURhdGE7XG4gICAgICAgIHRoaXMubG9hZERhdGFzKCk7XG4gICAgICAgIHRoaXMucmVmcmVuc2hUZXh0KCk7XG4gICAgICAgIHRoaXMucmVmcmVuc2hTaG93KCk7XG4gICAgfVxuXG4gICAgcmVmcmVuc2hUZXh0KCl7XG4gICAgICAgIGxldCBzdHIgPSBPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0T3B0aW9uVGV4dCh0aGlzLmRhdGFzWzBdKTtcbiAgICAgICAgdGhpcy5sYlRleHQuc3RyaW5nID0gc3RyO1xuICAgIH1cblxuICAgIHJlZnJlbnNoU2hvdygpe1xuICAgICAgICB0aGlzLnNob3dTcC5zcHJpdGVGcmFtZSA9IHRoaXMudHlwZSA9PSAxID8gdGhpcy5zaG93U3BzWzFdIDogdGhpcy5zaG93U3BzWzBdO1xuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIGlmKHRoaXMubGV2ZWwuZ2FtZVBhdXNlRmxhZyl7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbGV0IG1vdmVEaXMgPSB0aGlzLmxldmVsLmdldFJvbGVNb3ZlU3BkKCkgKiBkdDtcbiAgICAgICAgdGhpcy5ub2RlLnkgLT0gbW92ZURpcztcbiAgICAgICAgdGhpcy5hdXRvRGVhdGgoKTtcbiAgICAgICAgc3VwZXIudXBkYXRlKGR0KTtcbiAgICB9XG5cbiAgICBvbkNvbGxpc2lvbkVudGVyKG90aGVyOiBjYy5Db2xsaWRlciwgc2VsZjogY2MuQ29sbGlkZXIpOiB2b2lkIHtcbiAgICAgICAgc3dpdGNoKG90aGVyLnRhZyl7XG4gICAgICAgICAgICBjYXNlIHBlb3BsZUFyY2hlcnlVbml0VGFnLnBlb3BsZTp7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJwZW9wbGVBcmNoZXJ5U291bmQvRG9vclwiKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5vcGVuRGF0YSgpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnVuaXREZWF0aCgpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgbG9hZERhdGFzKCl7XG4gICAgICAgIGxldCBib3hUeXBlSWQ6c3RyaW5nID0gXCJcIjtcbiAgICAgICAgc3dpdGNoKHRoaXMudHlwZSl7XG4gICAgICAgICAgICAgICAgY2FzZSAxOntcbiAgICAgICAgICAgICAgICAgICAgYm94VHlwZUlkID0gdGhpcy53YXZlRGF0YS5iaWdfZHJvcF90eXBlO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgY2FzZSAyOntcbiAgICAgICAgICAgICAgICAgICAgYm94VHlwZUlkID0gdGhpcy53YXZlRGF0YS5taWRkbGVfZHJvcF90eXBlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXNlIDM6e1xuICAgICAgICAgICAgICAgICAgICBib3hUeXBlSWQgPSB0aGlzLndhdmVEYXRhLmxpdHRsZV9kcm9wX3R5cGU7XG4gICAgICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGxldCBkYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeUJveCxib3hUeXBlSWQpO1xuICAgICAgICAgICAgbGV0IGRyb3BUeXBlID0gZGF0YVtcImRyb3BfdHlwZVwiXTtcbiAgICAgICAgICAgIC8vIOeuseWtkOaJk+W8gOWKqOeUu1xuICAgICAgICAgICAgLy8g5LiN6ZyA6KaB5omT5byA55WM6Z2iXG4gICAgICAgICAgICB0aGlzLmRhdGFzID0gdGhpcy5sZXZlbC5nZXRPcHRpb25zKGRyb3BUeXBlLDEpO1xuICAgIH1cbiAgICBcbiAgICBvcGVuRGF0YSgpe1xuICAgICAgICAvLyDkuI3pnIDopoHmiZPlvIDnlYzpnaJcbiAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUodGhpcy5kYXRhc1swXSk7XG4gICAgfVxuXG59XG4iXX0=