
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/hall/disPlayLayer.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '08c3bhOykROg4lQbZ/9wtIJ', 'disPlayLayer');
// scripts/scenes/hall/disPlayLayer.ts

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
var disPlayConfig_1 = require("./disPlayConfig");
var disPlayItem_1 = require("./disPlayItem");
var disFindItem_1 = require("./disFindItem");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var disPlayLayer = /** @class */ (function (_super) {
    __extends(disPlayLayer, _super);
    function disPlayLayer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.ndContextList = null;
        _this.pbDisplayList = null;
        _this.pbFindDisItem = null;
        _this.ndPos = null;
        _this.szContent = null;
        _this.editFind = null;
        _this.ndFindResult = null;
        _this.ndFindListContent = null;
        _this.lbSearchTitle = null;
        return _this;
        // update (dt) {}
    }
    disPlayLayer.prototype.onLoad = function () {
        this.initDesk();
    };
    disPlayLayer.prototype.start = function () {
        this.ndFindResult.active = false;
    };
    disPlayLayer.prototype.initDesk = function () {
        var all = disPlayConfig_1.Desk.getDeskDisplayListInfo();
        for (var i = 0; i < all.length; i++) {
            var display = all[i];
            var node = cc.instantiate(this.pbDisplayList);
            this.ndContextList.addChild(node);
            var com = node.getComponent(disPlayItem_1.default);
            com.bindData(display);
            // const {width, height} = cc.view.getCanvasSize();
            var _a = this.ndPos.getPosition(), x = _a.x, y = _a.y;
            var xi = i % 3;
            var yj = Math.floor(i / 3);
            com.setMaxMinParam(cc.v2(x + 140 + xi * (this.szContent.width + 50), y - 100 - yj * (this.szContent.height + 80)), cc.v2(0, 0), cc.size(this.szContent.width / 750, this.szContent.height / 1334));
        }
    };
    disPlayLayer.prototype.onEditInputOver = function () {
        if (!this.editFind.string) {
            return;
        }
        this.ndFindResult.active = true;
        //
        var ids = disPlayConfig_1.Desk.searchIdsOfName(this.editFind.string);
        //
        this.lbSearchTitle.string = "\"" + this.editFind.string + "\" " + ids.length + "\u4E2A\u67E5\u627E\u7ED3\u679C";
        //
        for (var _i = 0, ids_1 = ids; _i < ids_1.length; _i++) {
            var id = ids_1[_i];
            var node = cc.instantiate(this.pbFindDisItem);
            this.ndFindListContent.addChild(node);
            node.getComponent(disFindItem_1.default).setId(id);
        }
    };
    disPlayLayer.prototype.onTouchCloseFindResult = function () {
        this.ndFindListContent.destroyAllChildren();
        this.ndFindResult.active = false;
    };
    __decorate([
        property(cc.Node)
    ], disPlayLayer.prototype, "ndContextList", void 0);
    __decorate([
        property(cc.Prefab)
    ], disPlayLayer.prototype, "pbDisplayList", void 0);
    __decorate([
        property(cc.Prefab)
    ], disPlayLayer.prototype, "pbFindDisItem", void 0);
    __decorate([
        property(cc.Node)
    ], disPlayLayer.prototype, "ndPos", void 0);
    __decorate([
        property(cc.Size)
    ], disPlayLayer.prototype, "szContent", void 0);
    __decorate([
        property(cc.EditBox)
    ], disPlayLayer.prototype, "editFind", void 0);
    __decorate([
        property(cc.Node)
    ], disPlayLayer.prototype, "ndFindResult", void 0);
    __decorate([
        property(cc.Node)
    ], disPlayLayer.prototype, "ndFindListContent", void 0);
    __decorate([
        property(cc.Label)
    ], disPlayLayer.prototype, "lbSearchTitle", void 0);
    disPlayLayer = __decorate([
        ccclass
    ], disPlayLayer);
    return disPlayLayer;
}(cc.Component));
exports.default = disPlayLayer;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxoYWxsXFxkaXNQbGF5TGF5ZXIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsaURBQXFDO0FBQ3JDLDZDQUF3QztBQUN4Qyw2Q0FBd0M7QUFFbEMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBMEMsZ0NBQVk7SUFBdEQ7UUFBQSxxRUF1RUM7UUFwRUcsbUJBQWEsR0FBWSxJQUFJLENBQUM7UUFFOUIsbUJBQWEsR0FBYyxJQUFJLENBQUM7UUFFaEMsbUJBQWEsR0FBYyxJQUFJLENBQUM7UUFFaEMsV0FBSyxHQUFZLElBQUksQ0FBQztRQUV0QixlQUFTLEdBQVksSUFBSSxDQUFDO1FBRTFCLGNBQVEsR0FBZSxJQUFJLENBQUM7UUFFNUIsa0JBQVksR0FBWSxJQUFJLENBQUM7UUFFN0IsdUJBQWlCLEdBQVksSUFBSSxDQUFDO1FBRWxDLG1CQUFhLEdBQWEsSUFBSSxDQUFDOztRQW1EL0IsaUJBQWlCO0lBQ3JCLENBQUM7SUFsREcsNkJBQU0sR0FBTjtRQUNJLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNwQixDQUFDO0lBRUQsNEJBQUssR0FBTDtRQUNJLElBQUksQ0FBQyxZQUFZLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztJQUNyQyxDQUFDO0lBRUQsK0JBQVEsR0FBUjtRQUNJLElBQU0sR0FBRyxHQUFHLG9CQUFJLENBQUMsc0JBQXNCLEVBQUUsQ0FBQztRQUMxQyxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNqQyxJQUFJLE9BQU8sR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDckIsSUFBSSxJQUFJLEdBQUcsRUFBRSxDQUFDLFdBQVcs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Q0FBQztzREFDVztJQUU3QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzJEQUNnQjtJQUVsQztRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO3VEQUNZO0lBbkJkLFlBQVk7UUFEaEMsT0FBTztPQUNhLFlBQVksQ0F1RWhDO0lBQUQsbUJBQUM7Q0F2RUQsQUF1RUMsQ0F2RXlDLEVBQUUsQ0FBQyxTQUFTLEdBdUVyRDtrQkF2RW9CLFlBQVkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge0Rlc2t9IGZyb20gXCIuL2Rpc1BsYXlDb25maWdcIjtcbmltcG9ydCBkaXNQbGF5SXRlbSBmcm9tIFwiLi9kaXNQbGF5SXRlbVwiO1xuaW1wb3J0IGRpc0ZpbmRJdGVtIGZyb20gXCIuL2Rpc0ZpbmRJdGVtXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgZGlzUGxheUxheWVyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIG5kQ29udGV4dExpc3Q6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5QcmVmYWIpXG4gICAgcGJEaXNwbGF5TGlzdDogY2MuUHJlZmFiID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuUHJlZmFiKVxuICAgIHBiRmluZERpc0l0ZW06IGNjLlByZWZhYiA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgbmRQb3M6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5TaXplKVxuICAgIHN6Q29udGVudDogY2MuU2l6ZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkVkaXRCb3gpXG4gICAgZWRpdEZpbmQ6IGNjLkVkaXRCb3ggPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIG5kRmluZFJlc3VsdDogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgbmRGaW5kTGlzdENvbnRlbnQ6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBsYlNlYXJjaFRpdGxlOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMuaW5pdERlc2soKTtcbiAgICB9XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5uZEZpbmRSZXN1bHQuYWN0aXZlID0gZmFsc2U7XG4gICAgfVxuXG4gICAgaW5pdERlc2soKSB7XG4gICAgICAgIGNvbnN0IGFsbCA9IERlc2suZ2V0RGVza0Rpc3BsYXlMaXN0SW5mbygpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFsbC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgbGV0IGRpc3BsYXkgPSBhbGxbaV07XG4gICAgICAgICAgICBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMucGJEaXNwbGF5TGlzdCk7XG4gICAgICAgICAgICB0aGlzLm5kQ29udGV4dExpc3QuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICBsZXQgY29tID0gbm9kZS5nZXRDb21wb25lbnQoZGlzUGxheUl0ZW0pO1xuICAgICAgICAgICAgY29tLmJpbmREYXRhKGRpc3BsYXkpO1xuICAgICAgICAgICAgLy8gY29uc3Qge3dpZHRoLCBoZWlnaHR9ID0gY2Mudmlldy5nZXRDYW52YXNTaXplKCk7XG4gICAgICAgICAgICBjb25zdCB7eCwgeX0gPSB0aGlzLm5kUG9zLmdldFBvc2l0aW9uKCk7XG4gICAgICAgICAgICBsZXQgeGkgPSBpICUgMztcbiAgICAgICAgICAgIGxldCB5aiA9IE1hdGguZmxvb3IoaSAvIDMpO1xuICAgICAgICAgICAgY29tLnNldE1heE1pblBhcmFtKFxuICAgICAgICAgICAgICAgIGNjLnYyKHggKyAxNDAgKyB4aSAqICh0aGlzLnN6Q29udGVudC53aWR0aCArIDUwKSwgeSAtIDEwMCAtIHlqICogKHRoaXMuc3pDb250ZW50LmhlaWdodCArIDgwKSksXG4gICAgICAgICAgICAgICAgY2MudjIoMCwgMCksXG4gICAgICAgICAgICAgICAgY2Muc2l6ZSh0aGlzLnN6Q29udGVudC53aWR0aCAvIDc1MCwgdGhpcy5zekNvbnRlbnQuaGVpZ2h0IC8gMTMzNCkpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25FZGl0SW5wdXRPdmVyKCkge1xuICAgICAgICBpZiAoIXRoaXMuZWRpdEZpbmQuc3RyaW5nKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5uZEZpbmRSZXN1bHQuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IGlkcyA9IERlc2suc2VhcmNoSWRzT2ZOYW1lKHRoaXMuZWRpdEZpbmQuc3RyaW5nKTtcbiAgICAgICAgLy9cbiAgICAgICAgdGhpcy5sYlNlYXJjaFRpdGxlLnN0cmluZyA9IGBcIiR7dGhpcy5lZGl0RmluZC5zdHJpbmd9XCIgJHtpZHMubGVuZ3RofeS4quafpeaJvue7k+aenGA7XG4gICAgICAgIC8vXG4gICAgICAgIGZvciAobGV0IGlkIG9mIGlkcykge1xuICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnBiRmluZERpc0l0ZW0pO1xuICAgICAgICAgICAgdGhpcy5uZEZpbmRMaXN0Q29udGVudC5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgICAgIG5vZGUuZ2V0Q29tcG9uZW50KGRpc0ZpbmRJdGVtKS5zZXRJZChpZCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBvblRvdWNoQ2xvc2VGaW5kUmVzdWx0KCkge1xuICAgICAgICB0aGlzLm5kRmluZExpc3RDb250ZW50LmRlc3Ryb3lBbGxDaGlsZHJlbigpO1xuICAgICAgICB0aGlzLm5kRmluZFJlc3VsdC5hY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxufVxuIl19