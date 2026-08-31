
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_openBoxPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9b6d9aaWHRHu68+Pvid/f8k', 'level_peopleArchery_openBoxPage');
// scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_openBoxPage.ts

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
var MainRoot_1 = require("../../../Game/MainRoot");
var gameEngine_1 = require("../../../engines/gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_peopleArchery_openBoxPage = /** @class */ (function (_super) {
    __extends(level_peopleArchery_openBoxPage, _super);
    function level_peopleArchery_openBoxPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.itemContent = null;
        _this.item = null;
        _this.lbBtn = null;
        _this.level = null;
        _this.datas = [];
        _this.curSelectItem = null;
        _this.completeFun = null;
        return _this;
    }
    level_peopleArchery_openBoxPage.prototype.bindData = function (datas, level, completeFun) {
        this.datas = datas;
        console.log(datas, ">>>>>>>>");
        this.level = level;
        this.completeFun = completeFun;
        this.refrenshPage();
    };
    level_peopleArchery_openBoxPage.prototype.onSelectOne = function (e) {
        this.itemContent.children.forEach(function (n) {
            n.getChildByName("select").active = false;
        });
        this.curSelectItem = e.target;
        this.curSelectItem.getChildByName("select").active = true;
    };
    level_peopleArchery_openBoxPage.prototype.refrenshPage = function () {
        this.lbBtn.string = "双倍获取";
        var _loop_1 = function (i) {
            var item = cc.instantiate(this_1.item);
            var icon = item.getChildByName("icon").getComponent(cc.Sprite);
            MainRoot_1.default.LevelSystem.getOneTypeBundle(this_1.level.getLevelInfo().levelType).load("dialog/" + (this_1.datas[i].param_type == "6" ? "gong" : "xue"), cc.SpriteFrame, function (err, spf) {
                if (err) {
                    console.log("加载图片失败");
                    return;
                }
                icon.spriteFrame = spf;
            });
            var count = Number(this_1.datas[i].option_param);
            var optionText = gameEngine_1.default.getManagers().peopleArcheryManager.parseDataAsOptionText(this_1.datas[i]);
            var lbParam = item.getChildByName("layout").getChildByName("lbDesc").getComponent(cc.Label);
            var lbCount = item.getChildByName("layout").getChildByName("lbCount").getComponent(cc.Label);
            lbParam.string = optionText + ":";
            console.log(optionText, "?????");
            lbCount.string = count.toString();
            item.setParent(this_1.itemContent);
            item.on('touchend', this_1.onSelectOne, this_1);
        };
        var this_1 = this;
        for (var i = 0; i < this.datas.length; i++) {
            _loop_1(i);
        }
        if (this.datas.length <= 1) {
            this.curSelectItem = this.itemContent.children[0];
            this.curSelectItem.getChildByName("select").active = true;
        }
    };
    level_peopleArchery_openBoxPage.prototype.update = function (dt) {
        this.level.gamePauseFlag = true;
    };
    level_peopleArchery_openBoxPage.prototype.onBtnComit = function () {
        if (!this.curSelectItem) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("请选择奖励");
        }
        else {
            this.closePage();
        }
    };
    level_peopleArchery_openBoxPage.prototype.onBtnGetBullet = function () {
        var _this = this;
        if (!this.curSelectItem) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("请选择奖励");
        }
        else {
            if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
                gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
                // if(this.completeFun){ 
                //     for(let i = 0;i<this.datas.length;i++){
                //         this.level.parseDataAddPeople(this.datas[i]);
                //     }
                // }else{
                //     this.getBullet();
                // }
                var silbilingIndex = this.curSelectItem.getSiblingIndex();
                var data = this.datas[silbilingIndex];
                this.level.parseDataAddPeople(data);
                this.closePage();
            }
            else {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                    // if(this.completeFun){ 
                    //     for(let i = 0;i<this.datas.length;i++){
                    //         this.level.parseDataAddPeople(this.datas[i]);
                    //     }
                    // }else{
                    //     this.getBullet();
                    // }
                    var silbilingIndex = _this.curSelectItem.getSiblingIndex();
                    var data = _this.datas[silbilingIndex];
                    _this.level.parseDataAddPeople(data);
                    _this.closePage();
                }, function () {
                }, null, "看广告获得子弹");
            }
        }
    };
    level_peopleArchery_openBoxPage.prototype.getBullet = function () {
        this.level.parseDataAddPeople({ param_type: "4", option_param: 1 });
    };
    level_peopleArchery_openBoxPage.prototype.closePage = function () {
        // for(let i = 0;i<this.datas.length;i++){
        //     this.level.parseDataAddPeople(this.datas[i]);
        // }
        var silbilingIndex = this.curSelectItem.getSiblingIndex();
        var data = this.datas[silbilingIndex];
        this.level.parseDataAddPeople(data);
        this.level.gamePauseFlag = false;
        this.completeFun && this.completeFun();
        this.node.destroy();
        this.node.removeFromParent();
    };
    __decorate([
        property({ type: cc.Node, tooltip: "itemcontent" })
    ], level_peopleArchery_openBoxPage.prototype, "itemContent", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "item" })
    ], level_peopleArchery_openBoxPage.prototype, "item", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "按钮文本" })
    ], level_peopleArchery_openBoxPage.prototype, "lbBtn", void 0);
    level_peopleArchery_openBoxPage = __decorate([
        ccclass
    ], level_peopleArchery_openBoxPage);
    return level_peopleArchery_openBoxPage;
}(cc.Component));
exports.default = level_peopleArchery_openBoxPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFxwYWdlXFxsZXZlbF9wZW9wbGVBcmNoZXJ5X29wZW5Cb3hQYWdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG1EQUE4QztBQUM5QywwREFBK0M7QUFHekMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBNkQsbURBQVk7SUFBekU7UUFBQSxxRUFpSUM7UUE5SEcsaUJBQVcsR0FBVyxJQUFJLENBQUM7UUFHM0IsVUFBSSxHQUFXLElBQUksQ0FBQztRQUdwQixXQUFLLEdBQVksSUFBSSxDQUFDO1FBRXRCLFdBQUssR0FBdUIsSUFBSSxDQUFDO1FBRWpDLFdBQUssR0FBUyxFQUFFLENBQUM7UUFFakIsbUJBQWEsR0FBVyxJQUFJLENBQUM7UUFFN0IsaUJBQVcsR0FBWSxJQUFJLENBQUM7O0lBZ0hoQyxDQUFDO0lBOUdHLGtEQUFRLEdBQVIsVUFBUyxLQUFXLEVBQUMsS0FBeUIsRUFBQyxXQUFxQjtRQUNoRSxJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUNuQixPQUFPLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBQyxVQUFVLENBQUMsQ0FBQTtRQUM3QixJQUFJLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztRQUNuQixJQUFJLENBQUMsV0FBVyxHQUFHLFdBQVcsQ0FBQztRQUMvQixJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDeEIsQ0FBQztJQUVELHFEQUFXLEdBQVgsVUFBWSxDQUFxQjtRQUM3QixJQUFJLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsVUFBQyxDQUFTO1lBQ3hDLENBQUMsQ0FBQyxjQUFjLENBQUMsUUFBUSxDQUFDLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FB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LE9BQU8sRUFBQyxhQUFhLEVBQUMsQ0FBQzt3RUFDcEI7SUFHM0I7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLElBQUksRUFBQyxPQUFPLEVBQUMsTUFBTSxFQUFDLENBQUM7aUVBQ3BCO0lBR3BCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO2tFQUNuQjtJQVRMLCtCQUErQjtRQURuRCxPQUFPO09BQ2EsK0JBQStCLENBaUluRDtJQUFELHNDQUFDO0NBaklELEFBaUlDLENBakk0RCxFQUFFLENBQUMsU0FBUyxHQWlJeEU7a0JBaklvQiwrQkFBK0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uLy4uLy4uL0dhbWUvTWFpblJvb3RcIjtcbmltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBsZXZlbF9wZW9wbGVBcmNoZXJ5IGZyb20gXCIuLi9sZXZlbF9wZW9wbGVBcmNoZXJ5XCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxfcGVvcGxlQXJjaGVyeV9vcGVuQm94UGFnZSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwiaXRlbWNvbnRlbnRcIn0pXG4gICAgaXRlbUNvbnRlbnQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwiaXRlbVwifSlcbiAgICBpdGVtOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLmjInpkq7mlofmnKxcIn0pXG4gICAgbGJCdG46Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgbGV2ZWw6bGV2ZWxfcGVvcGxlQXJjaGVyeSA9IG51bGw7XG5cbiAgICBkYXRhczphbnlbXSA9IFtdO1xuXG4gICAgY3VyU2VsZWN0SXRlbTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIGNvbXBsZXRlRnVuOigpPT52b2lkID0gbnVsbDtcblxuICAgIGJpbmREYXRhKGRhdGFzOmFueVtdLGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnksY29tcGxldGVGdW4/OigpPT52b2lkKXtcbiAgICAgICAgdGhpcy5kYXRhcyA9IGRhdGFzO1xuICAgICAgICBjb25zb2xlLmxvZyhkYXRhcyxcIj4+Pj4+Pj4+XCIpXG4gICAgICAgIHRoaXMubGV2ZWwgPSBsZXZlbDtcbiAgICAgICAgdGhpcy5jb21wbGV0ZUZ1biA9IGNvbXBsZXRlRnVuO1xuICAgICAgICB0aGlzLnJlZnJlbnNoUGFnZSgpO1xuICAgIH1cblxuICAgIG9uU2VsZWN0T25lKGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCl7XG4gICAgICAgIHRoaXMuaXRlbUNvbnRlbnQuY2hpbGRyZW4uZm9yRWFjaCgobjpjYy5Ob2RlKT0+e1xuICAgICAgICAgICAgbi5nZXRDaGlsZEJ5TmFtZShcInNlbGVjdFwiKS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuY3VyU2VsZWN0SXRlbSA9IGUudGFyZ2V0O1xuICAgICAgICB0aGlzLmN1clNlbGVjdEl0ZW0uZ2V0Q2hpbGRCeU5hbWUoXCJzZWxlY3RcIikuYWN0aXZlID0gdHJ1ZTtcbiAgICB9XG5cbiAgICByZWZyZW5zaFBhZ2UoKXtcbiAgICAgICAgdGhpcy5sYkJ0bi5zdHJpbmcgPSBcIuWPjOWAjeiOt+WPllwiO1xuICAgICAgICBmb3IobGV0IGkgPSAwO2k8dGhpcy5kYXRhcy5sZW5ndGg7aSsrKXtcbiAgICAgICAgICAgIGxldCBpdGVtOmNjLk5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLml0ZW0pO1xuICAgICAgICAgICAgbGV0IGljb246Y2MuU3ByaXRlID0gaXRlbS5nZXRDaGlsZEJ5TmFtZShcImljb25cIikuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5nZXRPbmVUeXBlQnVuZGxlKHRoaXMubGV2ZWwuZ2V0TGV2ZWxJbmZvKCkubGV2ZWxUeXBlKS5sb2FkKGBkaWFsb2cvJHt0aGlzLmRhdGFzW2ldLnBhcmFtX3R5cGUgPT0gXCI2XCIgP1wiZ29uZ1wiOlwieHVlXCJ9YCxjYy5TcHJpdGVGcmFtZSwoZXJyLHNwZjpjYy5TcHJpdGVGcmFtZSk9PntcbiAgICAgICAgICAgICAgICBpZihlcnIpe1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWKoOi9veWbvueJh+Wksei0pVwiKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpY29uLnNwcml0ZUZyYW1lID0gc3BmO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBsZXQgY291bnQ6bnVtYmVyID0gTnVtYmVyKHRoaXMuZGF0YXNbaV0ub3B0aW9uX3BhcmFtKTtcbiAgICAgICAgICAgIGxldCBvcHRpb25UZXh0OnN0cmluZyA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5wYXJzZURhdGFBc09wdGlvblRleHQodGhpcy5kYXRhc1tpXSk7XG4gICAgICAgICAgICBsZXQgbGJQYXJhbTpjYy5MYWJlbCA9IGl0ZW0uZ2V0Q2hpbGRCeU5hbWUoXCJsYXlvdXRcIikuZ2V0Q2hpbGRCeU5hbWUoXCJsYkRlc2NcIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgICAgIGxldCBsYkNvdW50OmNjLkxhYmVsID0gaXRlbS5nZXRDaGlsZEJ5TmFtZShcImxheW91dFwiKS5nZXRDaGlsZEJ5TmFtZShcImxiQ291bnRcIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgICAgIGxiUGFyYW0uc3RyaW5nID0gb3B0aW9uVGV4dCArIFwiOlwiO1xuICAgICAgICAgICAgY29uc29sZS5sb2cob3B0aW9uVGV4dCxcIj8/Pz8/XCIpXG4gICAgICAgICAgICBsYkNvdW50LnN0cmluZyA9IGNvdW50LnRvU3RyaW5nKCk7XG4gICAgICAgICAgICBpdGVtLnNldFBhcmVudCh0aGlzLml0ZW1Db250ZW50KTtcbiAgICAgICAgICAgIGl0ZW0ub24oJ3RvdWNoZW5kJyx0aGlzLm9uU2VsZWN0T25lLHRoaXMpO1xuICAgICAgICB9XG4gICAgICAgIGlmKHRoaXMuZGF0YXMubGVuZ3RoIDw9MSl7XG4gICAgICAgICAgICB0aGlzLmN1clNlbGVjdEl0ZW0gPSB0aGlzLml0ZW1Db250ZW50LmNoaWxkcmVuWzBdO1xuICAgICAgICAgICAgdGhpcy5jdXJTZWxlY3RJdGVtLmdldENoaWxkQnlOYW1lKFwic2VsZWN0XCIpLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICB0aGlzLmxldmVsLmdhbWVQYXVzZUZsYWcgPSB0cnVlO1xuICAgIH1cblxuICAgIG9uQnRuQ29taXQoKXtcbiAgICAgICAgaWYoIXRoaXMuY3VyU2VsZWN0SXRlbSl7XG4gICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLor7fpgInmi6nlpZblirFcIik7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgdGhpcy5jbG9zZVBhZ2UoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uQnRuR2V0QnVsbGV0KCl7XG4gICAgICAgIGlmKCF0aGlzLmN1clNlbGVjdEl0ZW0pe1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi6K+36YCJ5oup5aWW5YqxXCIpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldENvaW5zKCkgPiAwKXtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucygtMSx0cnVlKTtcbiAgICAgICAgICAgICAgICAvLyBpZih0aGlzLmNvbXBsZXRlRnVuKXsgXG4gICAgICAgICAgICAgICAgLy8gICAgIGZvcihsZXQgaSA9IDA7aTx0aGlzLmRhdGFzLmxlbmd0aDtpKyspe1xuICAgICAgICAgICAgICAgIC8vICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUodGhpcy5kYXRhc1tpXSk7XG4gICAgICAgICAgICAgICAgLy8gICAgIH1cbiAgICAgICAgICAgICAgICAvLyB9ZWxzZXtcbiAgICAgICAgICAgICAgICAvLyAgICAgdGhpcy5nZXRCdWxsZXQoKTtcbiAgICAgICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAgICAgbGV0IHNpbGJpbGluZ0luZGV4ID0gdGhpcy5jdXJTZWxlY3RJdGVtLmdldFNpYmxpbmdJbmRleCgpO1xuICAgICAgICAgICAgICAgIGxldCBkYXRhID0gdGhpcy5kYXRhc1tzaWxiaWxpbmdJbmRleF07XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUoZGF0YSk7XG4gICAgICAgICAgICAgICAgdGhpcy5jbG9zZVBhZ2UoKTtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZCgoKT0+e1xuICAgICAgICAgICAgICAgICAgICAvLyBpZih0aGlzLmNvbXBsZXRlRnVuKXsgXG4gICAgICAgICAgICAgICAgICAgIC8vICAgICBmb3IobGV0IGkgPSAwO2k8dGhpcy5kYXRhcy5sZW5ndGg7aSsrKXtcbiAgICAgICAgICAgICAgICAgICAgLy8gICAgICAgICB0aGlzLmxldmVsLnBhcnNlRGF0YUFkZFBlb3BsZSh0aGlzLmRhdGFzW2ldKTtcbiAgICAgICAgICAgICAgICAgICAgLy8gICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLy8gfWVsc2V7XG4gICAgICAgICAgICAgICAgICAgIC8vICAgICB0aGlzLmdldEJ1bGxldCgpO1xuICAgICAgICAgICAgICAgICAgICAvLyB9XG4gICAgICAgICAgICAgICAgICAgIGxldCBzaWxiaWxpbmdJbmRleCA9IHRoaXMuY3VyU2VsZWN0SXRlbS5nZXRTaWJsaW5nSW5kZXgoKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGRhdGEgPSB0aGlzLmRhdGFzW3NpbGJpbGluZ0luZGV4XTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUoZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY2xvc2VQYWdlKCk7XG4gICAgICAgICAgICAgICAgfSwoKT0+e1xuICAgIFxuICAgICAgICAgICAgICAgIH0sbnVsbCxcIueci+W5v+WRiuiOt+W+l+WtkOW8uVwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGdldEJ1bGxldCgpe1xuICAgICAgICB0aGlzLmxldmVsLnBhcnNlRGF0YUFkZFBlb3BsZSh7cGFyYW1fdHlwZTpcIjRcIixvcHRpb25fcGFyYW06MX0pO1xuICAgIH1cblxuICAgIGNsb3NlUGFnZSgpe1xuICAgICAgICAvLyBmb3IobGV0IGkgPSAwO2k8dGhpcy5kYXRhcy5sZW5ndGg7aSsrKXtcbiAgICAgICAgLy8gICAgIHRoaXMubGV2ZWwucGFyc2VEYXRhQWRkUGVvcGxlKHRoaXMuZGF0YXNbaV0pO1xuICAgICAgICAvLyB9XG4gICAgICAgIGxldCBzaWxiaWxpbmdJbmRleCA9IHRoaXMuY3VyU2VsZWN0SXRlbS5nZXRTaWJsaW5nSW5kZXgoKTtcbiAgICAgICAgbGV0IGRhdGEgPSB0aGlzLmRhdGFzW3NpbGJpbGluZ0luZGV4XTtcbiAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUoZGF0YSk7XG4gICAgICAgIHRoaXMubGV2ZWwuZ2FtZVBhdXNlRmxhZyA9IGZhbHNlO1xuICAgICAgICB0aGlzLmNvbXBsZXRlRnVuICYmIHRoaXMuY29tcGxldGVGdW4oKTtcbiAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5ub2RlLnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICB9XG5cbn1cbiJdfQ==