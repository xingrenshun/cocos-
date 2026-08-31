
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryOption.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1aaab0sjJJKoqojBFBQKZfG', 'level_peopleArcheryOption');
// scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryOption.ts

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
var level_PeopleArcheryUnitBase_1 = require("../base/level_PeopleArcheryUnitBase");
var peopleArcheryConst_1 = require("../const/peopleArcheryConst");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArcheryOption = /** @class */ (function (_super) {
    __extends(level_peopleArcheryOption, _super);
    function level_peopleArcheryOption() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**数据 */
        _this.data = null;
        _this.lastWaveFlag = false;
        _this.firstFlag = false;
        _this.lbText = null;
        _this.showSp = null;
        _this.normalShowSps = [];
        _this.xianMoShowSps = [];
        _this.moShowSps = [];
        _this.xianShowSps = [];
        _this.dujieShowSps = [];
        _this.dujieTitle = null;
        _this.arrowAddSpf = [];
        _this.arrowSubSpf = [];
        _this.arrowSp = null;
        /*
         *选择门类型
         * 0 普通门 1仙门 2魔门
        */
        _this.optionType = "0";
        _this.colorAry = [
            cc.color(24, 91, 153),
            cc.color(204, 41, 109),
        ];
        _this.groupOption = [];
        _this.wavaData = null;
        _this.groupIndex = 0;
        _this.surviveCatastropheData = null;
        return _this;
    }
    level_peopleArcheryOption_1 = level_peopleArcheryOption;
    /**
     * 绑定数据
     * @param data 数据
     * @param lastWaveFlag  是否是最一波
     * @param type 门类型
     * @param firstFlag 是否是第一扇变身的门
     */
    level_peopleArcheryOption.prototype.bindData = function (data, lastWaveFlag, type, firstFlag, groupIndex, waveData, surviveCatastropheData) {
        this.optionType = type;
        this.data = data;
        this.firstFlag = firstFlag;
        this.lastWaveFlag = lastWaveFlag;
        this.groupIndex = groupIndex;
        this.wavaData = waveData;
        this.surviveCatastropheData = surviveCatastropheData;
        var dujieTitle = this.dujieTitle.getChildByName("lbTitle").getComponent(cc.Label);
        dujieTitle.string = this.surviveCatastropheData ? "" + this.surviveCatastropheData.surviveCatastrophe_name : "";
        this.refrenshOption();
    };
    level_peopleArcheryOption.prototype.start = function () {
        this.dujieTitle.active = this.surviveCatastropheData && this.node.x <= 0;
    };
    /**刷新选项 */
    level_peopleArcheryOption.prototype.refrenshOption = function () {
        switch (this.optionType) {
            case "0": {
                var str = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsOptionText(this.data); // +"\n" + O1HD.getManagers().peopleArcheryManager.parseDataAsParamText(this.data);
                this.lbText.string = str;
                var param = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParam(this.data);
                if (param >= 0) {
                    this.arrowSp.spriteFrame = this.arrowAddSpf[Number(this.data.arrow_level)];
                    this.showSp.spriteFrame = this.normalShowSps[0];
                    this.lbText.node.getComponent(cc.LabelOutline).color = this.colorAry[0];
                }
                else {
                    this.showSp.spriteFrame = this.normalShowSps[1];
                    this.arrowSp.spriteFrame = this.arrowSubSpf[Number(this.data.arrow_level)];
                    this.lbText.node.getComponent(cc.LabelOutline).color = this.colorAry[1];
                }
                break;
            }
            case "1": {
                this.lbText.node.x = 0;
                if (this.firstFlag) {
                    this.showSp.spriteFrame = this.xianMoShowSps[0];
                    this.lbText.string = "";
                }
                else {
                    this.showSp.spriteFrame = this.xianMoShowSps[0];
                    var param = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParam(this.data);
                    if (param >= 0) {
                        this.showSp.spriteFrame = this.xianShowSps[0];
                        this.lbText.node.getComponent(cc.LabelOutline).color = this.colorAry[0];
                    }
                    else {
                        this.showSp.spriteFrame = this.xianShowSps[0];
                        this.lbText.node.getComponent(cc.LabelOutline).color = this.colorAry[1];
                    }
                    var str = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsOptionText(this.data) + "\n" + gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParamText(this.data);
                    this.lbText.string = str;
                }
                break;
            }
            case "2": {
                this.lbText.node.x = 0;
                if (this.firstFlag) {
                    this.showSp.spriteFrame = this.xianMoShowSps[1];
                    this.lbText.string = "";
                }
                else {
                    var param = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParam(this.data);
                    if (param >= 0) {
                        this.showSp.spriteFrame = this.moShowSps[0];
                        this.lbText.node.getComponent(cc.LabelOutline).color = this.colorAry[0];
                    }
                    else {
                        this.showSp.spriteFrame = this.moShowSps[1];
                        this.lbText.node.getComponent(cc.LabelOutline).color = this.colorAry[1];
                    }
                    var str = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsOptionText(this.data) + "\n" + gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParamText(this.data);
                    this.lbText.string = str;
                }
                break;
            }
        }
        if (!this.surviveCatastropheData) {
            return;
        }
        var optionRealType = this.surviveCatastropheData.option_Type;
        var chats = this.surviveCatastropheData["surviveCatastrophe_option_chats"].split("|");
        var chat = chats[this.groupIndex];
        switch (optionRealType) {
            case "2": {
                this.showSp.spriteFrame = this.dujieShowSps[0];
                this.lbText.string = chat;
                this.lbText.node.getComponent(cc.LabelOutline).color = cc.color(135, 10, 1);
                this.arrowSp.spriteFrame = null;
                break;
            }
            case "3": {
                this.showSp.spriteFrame = this.dujieShowSps[1];
                this.lbText.string = chat;
                this.lbText.node.getComponent(cc.LabelOutline).color = cc.color(3, 39, 59);
                this.arrowSp.spriteFrame = null;
                break;
            }
            case "4": {
                this.showSp.spriteFrame = this.dujieShowSps[2];
                this.lbText.string = chat;
                this.lbText.node.getComponent(cc.LabelOutline).color = cc.color(1, 98, 151);
                this.arrowSp.spriteFrame = null;
                break;
            }
            case "5": {
                this.showSp.spriteFrame = this.dujieShowSps[3];
                this.lbText.string = chat;
                this.lbText.node.getComponent(cc.LabelOutline).color = cc.color(237, 55, 125);
                this.arrowSp.spriteFrame = null;
                break;
            }
        }
    };
    level_peopleArcheryOption.prototype.update = function (dt) {
        if (this.level.gamePauseFlag) {
            return;
        }
        var moveDis = this.level.getRoleMoveSpd() * dt;
        this.node.y -= moveDis;
        this.autoDeath();
        _super.prototype.update.call(this, dt);
    };
    level_peopleArcheryOption.prototype.onCollisionEnter = function (other, self) {
        if (other.tag == peopleArcheryConst_1.peopleArcheryUnitTag.people) {
            var param = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsParam(this.data);
            if (param >= 0) {
                gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/Door");
            }
            else {
                gameEngine_1.default.getManagers().soundMgr.playSound("peopleArcherySound/RedDoor");
            }
            if (this.lastWaveFlag) {
                // this.level.gameWin();
                // if(this.lastWaveFlag){
                // 打开获得修为界面
                this.level.openMoneyPage();
            }
        }
    };
    level_peopleArcheryOption.prototype.clearGroupOption = function () {
        for (var _i = 0, _a = this.groupOption; _i < _a.length; _i++) {
            var option = _a[_i];
            if (this.node.uuid != option.uuid) {
                var os = option.getComponent(level_peopleArcheryOption_1);
                os.data = null;
                os.unitDeath();
            }
        }
    };
    var level_peopleArcheryOption_1;
    __decorate([
        property({ type: cc.Label, tooltip: "显示文案" })
    ], level_peopleArcheryOption.prototype, "lbText", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "显示图片" })
    ], level_peopleArcheryOption.prototype, "showSp", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "显示的图片" })
    ], level_peopleArcheryOption.prototype, "normalShowSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "仙魔显示的图片" })
    ], level_peopleArcheryOption.prototype, "xianMoShowSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "魔显示的图片" })
    ], level_peopleArcheryOption.prototype, "moShowSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "仙显示的图片" })
    ], level_peopleArcheryOption.prototype, "xianShowSps", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "渡劫显示的门" })
    ], level_peopleArcheryOption.prototype, "dujieShowSps", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "渡劫标题" })
    ], level_peopleArcheryOption.prototype, "dujieTitle", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "加属性的箭头图片" })
    ], level_peopleArcheryOption.prototype, "arrowAddSpf", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "减属性的箭头图片" })
    ], level_peopleArcheryOption.prototype, "arrowSubSpf", void 0);
    __decorate([
        property({ type: cc.Sprite, tooltip: "箭头显示节点" })
    ], level_peopleArcheryOption.prototype, "arrowSp", void 0);
    level_peopleArcheryOption = level_peopleArcheryOption_1 = __decorate([
        ccclass
    ], level_peopleArcheryOption);
    return level_peopleArcheryOption;
}(level_PeopleArcheryUnitBase_1.default));
exports.default = level_peopleArcheryOption;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFx1bml0XFxsZXZlbF9wZW9wbGVBcmNoZXJ5T3B0aW9uLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDBEQUErQztBQUMvQyxtRkFBOEU7QUFDOUUsa0VBQW1FO0FBRTdELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQXVELDZDQUEyQjtJQUFsRjtRQUFBLHFFQTJOQztRQXpORyxRQUFRO1FBQ1IsVUFBSSxHQUFPLElBQUksQ0FBQztRQUVoQixrQkFBWSxHQUFXLEtBQUssQ0FBQztRQUU3QixlQUFTLEdBQVcsS0FBSyxDQUFDO1FBRzFCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFHdkIsWUFBTSxHQUFhLElBQUksQ0FBQztRQUd4QixtQkFBYSxHQUFvQixFQUFFLENBQUM7UUFHcEMsbUJBQWEsR0FBb0IsRUFBRSxDQUFDO1FBR3BDLGVBQVMsR0FBb0IsRUFBRSxDQUFDO1FBR2hDLGlCQUFXLEdBQW9CLEVBQUUsQ0FBQztRQUdsQyxrQkFBWSxHQUFvQixFQUFFLENBQUM7UUFHbkMsZ0JBQVUsR0FBVyxJQUFJLENBQUM7UUFHMUIsaUJBQVcsR0FBb0IsRUFBRSxDQUFDO1FBR2xDLGlCQUFXLEdBQW9CLEVBQUUsQ0FBQztRQUdsQyxhQUFPLEdBQWEsSUFBSSxDQUFDO1FBRXpCOzs7VUFHRTtRQUNGLGdCQUFVLEdBQVUsR0FBRyxDQUFDO1FBRXhCLGNBQVEsR0FBYztZQUNsQixFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBQyxFQUFFLEVBQUMsR0FBRyxDQUFDO1lBQ25CLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFDLEVBQUUsRUFBQyxHQUFHLENBQUM7U0FDdkIsQ0FBQztRQUVGLGlCQUFXLEdBQWEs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QUksRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLE9BQU8sRUFBQyxRQUFRLEVBQUMsQ0FBQztrRUFDZjtJQUdsQztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLE9BQU8sRUFBQyxRQUFRLEVBQUMsQ0FBQzttRUFDZDtJQUduQztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQztpRUFDZDtJQUcxQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLE9BQU8sRUFBQyxVQUFVLEVBQUMsQ0FBQztrRUFDakI7SUFHbEM7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLFdBQVcsRUFBQyxPQUFPLEVBQUMsVUFBVSxFQUFDLENBQUM7a0VBQ2pCO0lBR2xDO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxNQUFNLEVBQUMsT0FBTyxFQUFDLFFBQVEsRUFBQyxDQUFDOzhEQUNuQjtJQXhDUix5QkFBeUI7UUFEN0MsT0FBTztPQUNhLHlCQUF5QixDQTJON0M7SUFBRCxnQ0FBQztDQTNORCxBQTJOQyxDQTNOc0QscUNBQTJCLEdBMk5qRjtrQkEzTm9CLHlCQUF5QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBsZXZlbF9QZW9wbGVBcmNoZXJ5VW5pdEJhc2UgZnJvbSBcIi4uL2Jhc2UvbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlXCI7XG5pbXBvcnQgeyBwZW9wbGVBcmNoZXJ5VW5pdFRhZyB9IGZyb20gXCIuLi9jb25zdC9wZW9wbGVBcmNoZXJ5Q29uc3RcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBsZXZlbF9wZW9wbGVBcmNoZXJ5T3B0aW9uIGV4dGVuZHMgbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlIHtcblxuICAgIC8qKuaVsOaNriAqL1xuICAgIGRhdGE6YW55ID0gbnVsbDtcblxuICAgIGxhc3RXYXZlRmxhZzpib29sZWFuID0gZmFsc2U7XG5cbiAgICBmaXJzdEZsYWc6Ym9vbGVhbiA9IGZhbHNlO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLmmL7npLrmlofmoYhcIn0pXG4gICAgbGJUZXh0OmNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGUsdG9vbHRpcDpcIuaYvuekuuWbvueJh1wifSlcbiAgICBzaG93U3A6Y2MuU3ByaXRlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5pi+56S655qE5Zu+54mHXCJ9KVxuICAgIG5vcm1hbFNob3dTcHM6Y2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLku5nprZTmmL7npLrnmoTlm77niYdcIn0pXG4gICAgeGlhbk1vU2hvd1NwczpjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIumtlOaYvuekuueahOWbvueJh1wifSlcbiAgICBtb1Nob3dTcHM6Y2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLku5nmmL7npLrnmoTlm77niYdcIn0pXG4gICAgeGlhblNob3dTcHM6Y2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZUZyYW1lLHRvb2x0aXA6XCLmuKHliqvmmL7npLrnmoTpl6hcIn0pXG4gICAgZHVqaWVTaG93U3BzOmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLmuKHliqvmoIfpophcIn0pXG4gICAgZHVqaWVUaXRsZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5Yqg5bGe5oCn55qE566t5aS05Zu+54mHXCJ9KVxuICAgIGFycm93QWRkU3BmOmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGVGcmFtZSx0b29sdGlwOlwi5YeP5bGe5oCn55qE566t5aS05Zu+54mHXCJ9KVxuICAgIGFycm93U3ViU3BmOmNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5TcHJpdGUsdG9vbHRpcDpcIueureWktOaYvuekuuiKgueCuVwifSlcbiAgICBhcnJvd1NwOmNjLlNwcml0ZSA9IG51bGw7XG5cbiAgICAvKlxuICAgICAq6YCJ5oup6Zeo57G75Z6LXG4gICAgICogMCDmma7pgJrpl6ggMeS7memXqCAy6a2U6ZeoIFxuICAgICovXG4gICAgb3B0aW9uVHlwZTpzdHJpbmcgPSBcIjBcIjtcblxuICAgIGNvbG9yQXJ5OmNjLkNvbG9yW10gPSBbXG4gICAgICAgIGNjLmNvbG9yKDI0LDkxLDE1MyksXG4gICAgICAgIGNjLmNvbG9yKDIwNCw0MSwxMDkpLFxuICAgIF07XG5cbiAgICBncm91cE9wdGlvbjpjYy5Ob2RlW10gPSBbXTtcblxuICAgIHdhdmFEYXRhOmFueSA9IG51bGw7XG5cbiAgICBncm91cEluZGV4Om51bWJlciA9IDA7XG5cbiAgICBzdXJ2aXZlQ2F0YXN0cm9waGVEYXRhOmFueSA9IG51bGw7XG5cbiAgICAvKipcbiAgICAgKiDnu5HlrprmlbDmja5cbiAgICAgKiBAcGFyYW0gZGF0YSDmlbDmja4gXG4gICAgICogQHBhcmFtIGxhc3RXYXZlRmxhZyAg5piv5ZCm5piv5pyA5LiA5rOiXG4gICAgICogQHBhcmFtIHR5cGUg6Zeo57G75Z6LXG4gICAgICogQHBhcmFtIGZpcnN0RmxhZyDmmK/lkKbmmK/nrKzkuIDmiYflj5jouqvnmoTpl6hcbiAgICAgKi9cbiAgICBiaW5kRGF0YShkYXRhOmFueSxsYXN0V2F2ZUZsYWc6Ym9vbGVhbix0eXBlOnN0cmluZyxmaXJzdEZsYWc6Ym9vbGVhbixncm91cEluZGV4Om51bWJlcix3YXZlRGF0YTphbnksc3Vydml2ZUNhdGFzdHJvcGhlRGF0YTphbnkpe1xuICAgICAgICB0aGlzLm9wdGlvblR5cGUgPSB0eXBlO1xuICAgICAgICB0aGlzLmRhdGEgPSBkYXRhO1xuICAgICAgICB0aGlzLmZpcnN0RmxhZyA9IGZpcnN0RmxhZztcbiAgICAgICAgdGhpcy5sYXN0V2F2ZUZsYWcgPSBsYXN0V2F2ZUZsYWc7XG4gICAgICAgIHRoaXMuZ3JvdXBJbmRleCA9IGdyb3VwSW5kZXg7XG4gICAgICAgIHRoaXMud2F2YURhdGEgPSB3YXZlRGF0YTtcbiAgICAgICAgdGhpcy5zdXJ2aXZlQ2F0YXN0cm9waGVEYXRhID0gc3Vydml2ZUNhdGFzdHJvcGhlRGF0YTtcbiAgICAgICAgbGV0IGR1amllVGl0bGU6Y2MuTGFiZWwgPSB0aGlzLmR1amllVGl0bGUuZ2V0Q2hpbGRCeU5hbWUoXCJsYlRpdGxlXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGR1amllVGl0bGUuc3RyaW5nID0gdGhpcy5zdXJ2aXZlQ2F0YXN0cm9waGVEYXRhID8gYCR7dGhpcy5zdXJ2aXZlQ2F0YXN0cm9waGVEYXRhLnN1cnZpdmVDYXRhc3Ryb3BoZV9uYW1lfWAgOlwiXCI7XG4gICAgICAgIHRoaXMucmVmcmVuc2hPcHRpb24oKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuZHVqaWVUaXRsZS5hY3RpdmUgPSB0aGlzLnN1cnZpdmVDYXRhc3Ryb3BoZURhdGEgJiYgdGhpcy5ub2RlLnggPD0gMDtcbiAgICB9XG4gICAgXG4gICAgLyoq5Yi35paw6YCJ6aG5ICovXG4gICAgcmVmcmVuc2hPcHRpb24oKXtcbiAgICAgICAgc3dpdGNoKHRoaXMub3B0aW9uVHlwZSl7XG4gICAgICAgICAgICBjYXNlIFwiMFwiOntcbiAgICAgICAgICAgICAgICBsZXQgc3RyOnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc09wdGlvblRleHQodGhpcy5kYXRhKS8vICtcIlxcblwiICsgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnBhcnNlRGF0YUFzUGFyYW1UZXh0KHRoaXMuZGF0YSk7XG4gICAgICAgICAgICAgICAgdGhpcy5sYlRleHQuc3RyaW5nID0gc3RyO1xuICAgICAgICAgICAgICAgIGxldCBwYXJhbSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc1BhcmFtKHRoaXMuZGF0YSk7XG4gICAgICAgICAgICAgICAgaWYocGFyYW0gPj0gMCl7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuYXJyb3dTcC5zcHJpdGVGcmFtZSA9IHRoaXMuYXJyb3dBZGRTcGZbTnVtYmVyKHRoaXMuZGF0YS5hcnJvd19sZXZlbCldO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnNob3dTcC5zcHJpdGVGcmFtZSA9IHRoaXMubm9ybWFsU2hvd1Nwc1swXTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sYlRleHQubm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWxPdXRsaW5lKS5jb2xvciA9IHRoaXMuY29sb3JBcnlbMF07XG4gICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy5ub3JtYWxTaG93U3BzWzFdO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmFycm93U3Auc3ByaXRlRnJhbWUgPSB0aGlzLmFycm93U3ViU3BmW051bWJlcih0aGlzLmRhdGEuYXJyb3dfbGV2ZWwpXTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sYlRleHQubm9kZS5nZXRDb21wb25lbnQoY2MuTGFiZWxPdXRsaW5lKS5jb2xvciA9IHRoaXMuY29sb3JBcnlbMV07XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjFcIjp7XG4gICAgICAgICAgICAgICAgdGhpcy5sYlRleHQubm9kZS54ID0gMDtcbiAgICAgICAgICAgICAgICBpZih0aGlzLmZpcnN0RmxhZyl7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy54aWFuTW9TaG93U3BzWzBdO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5zdHJpbmcgPSBcIlwiO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnNob3dTcC5zcHJpdGVGcmFtZSA9IHRoaXMueGlhbk1vU2hvd1Nwc1swXTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHBhcmFtID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnBhcnNlRGF0YUFzUGFyYW0odGhpcy5kYXRhKTtcbiAgICAgICAgICAgICAgICAgICAgaWYocGFyYW0gPj0gMCl7ICBcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy54aWFuU2hvd1Nwc1swXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0Lm5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsT3V0bGluZSkuY29sb3IgPSB0aGlzLmNvbG9yQXJ5WzBdO1xuICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy54aWFuU2hvd1Nwc1swXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0Lm5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsT3V0bGluZSkuY29sb3IgPSB0aGlzLmNvbG9yQXJ5WzFdO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGxldCBzdHI6c3RyaW5nID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnBhcnNlRGF0YUFzT3B0aW9uVGV4dCh0aGlzLmRhdGEpICtcIlxcblwiICsgTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLnBhcnNlRGF0YUFzUGFyYW1UZXh0KHRoaXMuZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0LnN0cmluZyA9IHN0cjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIFwiMlwiOntcbiAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5ub2RlLnggPSAwO1xuICAgICAgICAgICAgICAgIGlmKHRoaXMuZmlyc3RGbGFnKXtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zaG93U3Auc3ByaXRlRnJhbWUgPSB0aGlzLnhpYW5Nb1Nob3dTcHNbMV07XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0LnN0cmluZyA9IFwiXCI7XG4gICAgICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgIGxldCBwYXJhbSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc1BhcmFtKHRoaXMuZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIGlmKHBhcmFtID49IDApe1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zaG93U3Auc3ByaXRlRnJhbWUgPSB0aGlzLm1vU2hvd1Nwc1swXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0Lm5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsT3V0bGluZSkuY29sb3IgPSB0aGlzLmNvbG9yQXJ5WzBdO1xuICAgICAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy5tb1Nob3dTcHNbMV07XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5ub2RlLmdldENvbXBvbmVudChjYy5MYWJlbE91dGxpbmUpLmNvbG9yID0gdGhpcy5jb2xvckFyeVsxXTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBsZXQgc3RyOnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc09wdGlvblRleHQodGhpcy5kYXRhKSArXCJcXG5cIiArIE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc1BhcmFtVGV4dCh0aGlzLmRhdGEpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5zdHJpbmcgPSBzdHI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmKCF0aGlzLnN1cnZpdmVDYXRhc3Ryb3BoZURhdGEpe1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCBvcHRpb25SZWFsVHlwZSA6IHN0cmluZyA9IHRoaXMuc3Vydml2ZUNhdGFzdHJvcGhlRGF0YS5vcHRpb25fVHlwZTtcbiAgICAgICAgbGV0IGNoYXRzOnN0cmluZ1tdID0gdGhpcy5zdXJ2aXZlQ2F0YXN0cm9waGVEYXRhW1wic3Vydml2ZUNhdGFzdHJvcGhlX29wdGlvbl9jaGF0c1wiXS5zcGxpdChcInxcIik7XG4gICAgICAgIGxldCBjaGF0ID0gY2hhdHNbdGhpcy5ncm91cEluZGV4XTtcbiAgICAgICAgc3dpdGNoKG9wdGlvblJlYWxUeXBlKXtcbiAgICAgICAgICAgIGNhc2UgXCIyXCI6e1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy5kdWppZVNob3dTcHNbMF07XG4gICAgICAgICAgICAgICAgdGhpcy5sYlRleHQuc3RyaW5nID0gY2hhdDtcbiAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5ub2RlLmdldENvbXBvbmVudChjYy5MYWJlbE91dGxpbmUpLmNvbG9yID0gY2MuY29sb3IoMTM1LDEwLDEpOyAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICB0aGlzLmFycm93U3Auc3ByaXRlRnJhbWUgPSBudWxsO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjNcIjp7XG4gICAgICAgICAgICAgICAgdGhpcy5zaG93U3Auc3ByaXRlRnJhbWUgPSB0aGlzLmR1amllU2hvd1Nwc1sxXTtcbiAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5zdHJpbmcgPSBjaGF0O1xuICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0Lm5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsT3V0bGluZSkuY29sb3IgPSBjYy5jb2xvcigzLDM5LDU5KTtcbiAgICAgICAgICAgICAgICB0aGlzLmFycm93U3Auc3ByaXRlRnJhbWUgPSBudWxsO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjRcIjp7XG4gICAgICAgICAgICAgICAgdGhpcy5zaG93U3Auc3ByaXRlRnJhbWUgPSB0aGlzLmR1amllU2hvd1Nwc1syXTtcbiAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5zdHJpbmcgPSBjaGF0O1xuICAgICAgICAgICAgICAgIHRoaXMubGJUZXh0Lm5vZGUuZ2V0Q29tcG9uZW50KGNjLkxhYmVsT3V0bGluZSkuY29sb3IgPSBjYy5jb2xvcigxLDk4LDE1MSk7XG4gICAgICAgICAgICAgICAgdGhpcy5hcnJvd1NwLnNwcml0ZUZyYW1lID0gbnVsbDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCI1XCI6e1xuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1NwLnNwcml0ZUZyYW1lID0gdGhpcy5kdWppZVNob3dTcHNbM107XG4gICAgICAgICAgICAgICAgdGhpcy5sYlRleHQuc3RyaW5nID0gY2hhdDtcbiAgICAgICAgICAgICAgICB0aGlzLmxiVGV4dC5ub2RlLmdldENvbXBvbmVudChjYy5MYWJlbE91dGxpbmUpLmNvbG9yID0gY2MuY29sb3IoMjM3LDU1LDEyNSk7XG4gICAgICAgICAgICAgICAgdGhpcy5hcnJvd1NwLnNwcml0ZUZyYW1lID0gbnVsbDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgfVxuXG4gICAgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgaWYodGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgbW92ZURpcyA9IHRoaXMubGV2ZWwuZ2V0Um9sZU1vdmVTcGQoKSAqIGR0O1xuICAgICAgICB0aGlzLm5vZGUueSAtPSBtb3ZlRGlzO1xuICAgICAgICB0aGlzLmF1dG9EZWF0aCgpO1xuICAgICAgICBzdXBlci51cGRhdGUoZHQpO1xuICAgIH1cblxuICAgIG9uQ29sbGlzaW9uRW50ZXIob3RoZXI6IGNjLkNvbGxpZGVyLCBzZWxmOiBjYy5Db2xsaWRlcik6IHZvaWQge1xuICAgICAgICBpZihvdGhlci50YWcgPT0gcGVvcGxlQXJjaGVyeVVuaXRUYWcucGVvcGxlKXtcbiAgICAgICAgICAgIGxldCBwYXJhbSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc1BhcmFtKHRoaXMuZGF0YSk7XG4gICAgICAgICAgICBpZihwYXJhbSA+PSAwKXtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwicGVvcGxlQXJjaGVyeVNvdW5kL0Rvb3JcIik7XG4gICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwicGVvcGxlQXJjaGVyeVNvdW5kL1JlZERvb3JcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZih0aGlzLmxhc3RXYXZlRmxhZyl7XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5sZXZlbC5nYW1lV2luKCk7XG4gICAgICAgICAgICAgICAgLy8gaWYodGhpcy5sYXN0V2F2ZUZsYWcpe1xuICAgICAgICAgICAgICAgIC8vIOaJk+W8gOiOt+W+l+S/ruS4uueVjOmdolxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwub3Blbk1vbmV5UGFnZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgY2xlYXJHcm91cE9wdGlvbigpe1xuICAgICAgICBmb3IobGV0IG9wdGlvbiBvZiB0aGlzLmdyb3VwT3B0aW9uKXtcbiAgICAgICAgICAgIGlmKHRoaXMubm9kZS51dWlkICE9IG9wdGlvbi51dWlkKXtcbiAgICAgICAgICAgICAgICBsZXQgb3MgPSBvcHRpb24uZ2V0Q29tcG9uZW50KGxldmVsX3Blb3BsZUFyY2hlcnlPcHRpb24pO1xuICAgICAgICAgICAgICAgIG9zLmRhdGEgPSBudWxsO1xuICAgICAgICAgICAgICAgIG9zLnVuaXREZWF0aCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG59XG4iXX0=