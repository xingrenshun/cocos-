
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modal.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a9a7dBraX9OE40EH+ftCzN1', 'modal');
// scripts/modal.ts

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
var douyin_1 = require("./douyin");
var gameEngine_1 = require("./engines/gameEngine");
var NewClass = /** @class */ (function (_super) {
    __extends(NewClass, _super);
    function NewClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.Modal = null;
        return _this;
        // update (dt) {}
    }
    NewClass.prototype.start = function () {
    };
    // 关闭弹窗
    NewClass.prototype.closeModal = function () {
        this.Modal.active = false;
    };
    // 打开弹窗
    NewClass.prototype.openModal = function () {
        this.Modal.active = true;
    };
    // 打开排行榜
    NewClass.prototype.openBankModal = function () {
        // 发生排行榜打开消息
        // douyin.postMessage()
        // this.openModal()
        // 获取通关数量
        douyin_1.default.setBankData(gameEngine_1.default.getManagers().peopleArcheryManager.getData().curInfinityLevel);
        douyin_1.default.openBank({ rankTitle: "通关总榜", suffix: "关" });
    };
    // 打开侧边栏
    NewClass.prototype.openScene = function () {
        douyin_1.default.openScene();
    };
    NewClass.prototype.share = function () {
        douyin_1.default.shareAppMessage();
    };
    __decorate([
        property(cc.Node)
    ], NewClass.prototype, "Modal", void 0);
    NewClass = __decorate([
        ccclass
    ], NewClass);
    return NewClass;
}(cc.Component));
exports.default = NewClass;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kYWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQU0sSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFDNUMsbUNBQTZCO0FBQzdCLG1EQUF3QztBQUd4QztJQUFzQyw0QkFBWTtJQUFsRDtRQUFBLHFFQWtDQztRQS9CRyxXQUFLLEdBQVksSUFBSSxDQUFBOztRQThCckIsaUJBQWlCO0lBQ3JCLENBQUM7SUE5Qkcsd0JBQUssR0FBTDtJQUVBLENBQUM7SUFDRCxPQUFPO0lBQ1AsNkJBQVUsR0FBVjtRQUNJLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQTtJQUM3QixDQUFDO0lBRUQsT0FBTztJQUNQLDRCQUFTLEdBQVQ7UUFDSSxJQUFJLENBQUMsS0FBSyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUE7SUFDNUIsQ0FBQztJQUNELFFBQVE7SUFDUixnQ0FBYSxHQUFiO1FBQ0ksWUFBWTtRQUNaLHVCQUF1QjtRQUN2QixtQkFBbUI7UUFDbkIsU0FBUztRQUNULGdCQUFNLENBQUMsV0FBVyxDQUFDLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsb0JBQW9CLENBQUMsT0FBTyxFQUFFLENBQUMsZ0JBQWdCLENBQUMsQ0FBQTtRQUN0RixnQkFBTSxDQUFDLFFBQVEsQ0FBQyxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUE7SUFDdkQsQ0FBQztJQUNELFFBQVE7SUFDUiw0QkFBUyxHQUFUO1FBQ0ksZ0JBQU0sQ0FBQyxTQUFTLEVBQUUsQ0FBQTtJQUN0QixDQUFDO0lBQ0Qsd0JBQUssR0FBTDtRQUNJLGdCQUFNLENBQUMsZUFBZSxFQUFFLENBQUE7SUFDNUIsQ0FBQztJQTVCRDtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzJDQUNHO0lBSEosUUFBUTtRQUQ1QixPQUFPO09BQ2EsUUFBUSxDQWtDNUI7SUFBRCxlQUFDO0NBbENELEFBa0NDLENBbENxQyxFQUFFLENBQUMsU0FBUyxHQWtDakQ7a0JBbENvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcbmltcG9ydCBkb3V5aW4gZnJvbSAnLi9kb3V5aW4nXG5pbXBvcnQgTzFIRCBmcm9tICcuL2VuZ2luZXMvZ2FtZUVuZ2luZSc7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBOZXdDbGFzcyBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBNb2RhbDogY2MuTm9kZSA9IG51bGxcbiAgICBzdGFydCgpIHtcblxuICAgIH1cbiAgICAvLyDlhbPpl63lvLnnqpdcbiAgICBjbG9zZU1vZGFsKCkge1xuICAgICAgICB0aGlzLk1vZGFsLmFjdGl2ZSA9IGZhbHNlXG4gICAgfVxuXG4gICAgLy8g5omT5byA5by556qXXG4gICAgb3Blbk1vZGFsKCkge1xuICAgICAgICB0aGlzLk1vZGFsLmFjdGl2ZSA9IHRydWVcbiAgICB9XG4gICAgLy8g5omT5byA5o6S6KGM5qacXG4gICAgb3BlbkJhbmtNb2RhbCgpIHtcbiAgICAgICAgLy8g5Y+R55Sf5o6S6KGM5qac5omT5byA5raI5oGvXG4gICAgICAgIC8vIGRvdXlpbi5wb3N0TWVzc2FnZSgpXG4gICAgICAgIC8vIHRoaXMub3Blbk1vZGFsKClcbiAgICAgICAgLy8g6I635Y+W6YCa5YWz5pWw6YePXG4gICAgICAgIGRvdXlpbi5zZXRCYW5rRGF0YShPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLmN1ckluZmluaXR5TGV2ZWwpXG4gICAgICAgIGRvdXlpbi5vcGVuQmFuayh7IHJhbmtUaXRsZTogXCLpgJrlhbPmgLvmppxcIiwgc3VmZml4OiBcIuWFs1wiIH0pXG4gICAgfVxuICAgIC8vIOaJk+W8gOS+p+i+ueagj1xuICAgIG9wZW5TY2VuZSgpIHtcbiAgICAgICAgZG91eWluLm9wZW5TY2VuZSgpXG4gICAgfVxuICAgIHNoYXJlKCl7XG4gICAgICAgIGRvdXlpbi5zaGFyZUFwcE1lc3NhZ2UoKVxuICAgIH1cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59Il19