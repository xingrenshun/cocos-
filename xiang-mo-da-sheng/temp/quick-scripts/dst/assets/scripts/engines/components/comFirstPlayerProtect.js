
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/comFirstPlayerProtect.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9ec58dZOABO4o3tqqqnk87p', 'comFirstPlayerProtect');
// scripts/engines/components/comFirstPlayerProtect.ts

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
var gameEngine_1 = require("../gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu;
var comFirstPlayerProtect = /** @class */ (function (_super) {
    __extends(comFirstPlayerProtect, _super);
    function comFirstPlayerProtect() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        //
        _this.nodes = [];
        return _this;
    }
    comFirstPlayerProtect.prototype.onLoad = function () {
        gameEngine_1.default.on('addFirstPlayerNode', this.addFirstPlayerNode.bind(this));
        //
        this.schedule(this.updateShowNodes.bind(this), 1);
        this.updateShowNodes();
    };
    comFirstPlayerProtect.prototype.addFirstPlayerNode = function (node) {
        this.nodes.push(node);
    };
    comFirstPlayerProtect.prototype.updateShowNodes = function () {
        var show = !gameEngine_1.default.getServices().userSrv.isFirstPlayerTimeIn();
        for (var _i = 0, _a = this.nodes; _i < _a.length; _i++) {
            var node = _a[_i];
            if (node && node.isValid) {
                node.active = show;
            }
        }
    };
    __decorate([
        property({ type: [cc.Node], tooltip: '需要动态隐藏显示的节点拖拽至此，动态加入的节点可通过事件<addFirstPlayerNode>来添加' })
    ], comFirstPlayerProtect.prototype, "nodes", void 0);
    comFirstPlayerProtect = __decorate([
        ccclass,
        menu("框架组件/新手保护")
    ], comFirstPlayerProtect);
    return comFirstPlayerProtect;
}(cc.Component));
exports.default = comFirstPlayerProtect;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcY29tRmlyc3RQbGF5ZXJQcm90ZWN0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLDRDQUFpQztBQUUzQixJQUFBLEtBQTRCLEVBQUUsQ0FBQyxVQUFVLEVBQXhDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBaUIsQ0FBQztBQUloRDtJQUFtRCx5Q0FBWTtJQUEvRDtRQUFBLHFFQXdCQztRQXZCRyxFQUFFO1FBRUYsV0FBSyxHQUFjLEVBQUUsQ0FBQTs7SUFxQnpCLENBQUM7SUFuQkcsc0NBQU0sR0FBTjtRQUNJLG9CQUFJLENBQUMsRUFBRSxDQUFDLG9CQUFvQixFQUFFLElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztRQUNsRSxFQUFFO1FBQ0YsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNsRCxJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7SUFDM0IsQ0FBQztJQUVELGtEQUFrQixHQUFsQixVQUFtQixJQUFhO1FBQzVCLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQzFCLENBQUM7SUFFRCwrQ0FBZSxHQUFmO1FBQ0ksSUFBSSxJQUFJLEdBQUcsQ0FBQyxvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxtQkFBbUIsRUFBRSxDQUFDO1FBQzdELEtBQWlCLFVBQVUsRUFBVixLQUFBLElBQUksQ0FBQyxLQUFLLEVBQVYsY0FBVSxFQUFWLElBQVUsRUFBRTtZQUF4QixJQUFJLElBQUksU0FBQTtZQUNULElBQUksSUFBSSxJQUFJLElBQUksQ0FBQyxPQUFPLEVBQUU7Z0JBQ3RCLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDO2FBQ3RCO1NBQ0o7SUFDTCxDQUFDO0lBcEJEO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxFQUFFLE9BQU8sRUFBRSxxREFBcUQsRUFBQyxDQUFDO3dEQUN2RTtJQUhKLHFCQUFxQjtRQUZ6QyxPQUFPO1FBQ1AsSUFBSSxDQUFDLFdBQVcsQ0FBQztPQUNHLHFCQUFxQixDQXdCekM7SUFBRCw0QkFBQztDQXhCRCxBQXdCQyxDQXhCa0QsRUFBRSxDQUFDLFNBQVMsR0F3QjlEO2tCQXhCb0IscUJBQXFCIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IE8xSEQgZnJvbSBcIi4uL2dhbWVFbmdpbmVcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5LCBtZW51fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5AbWVudShcIuahhuaetue7hOS7ti/mlrDmiYvkv53miqRcIilcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGNvbUZpcnN0UGxheWVyUHJvdGVjdCBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgLy9cbiAgICBAcHJvcGVydHkoe3R5cGU6IFtjYy5Ob2RlXSwgdG9vbHRpcDogJ+mcgOimgeWKqOaAgemakOiXj+aYvuekuueahOiKgueCueaLluaLveiHs+atpO+8jOWKqOaAgeWKoOWFpeeahOiKgueCueWPr+mAmui/h+S6i+S7tjxhZGRGaXJzdFBsYXllck5vZGU+5p2l5re75YqgJ30pXG4gICAgbm9kZXM6IGNjLk5vZGVbXSA9IFtdXG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIE8xSEQub24oJ2FkZEZpcnN0UGxheWVyTm9kZScsIHRoaXMuYWRkRmlyc3RQbGF5ZXJOb2RlLmJpbmQodGhpcykpO1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLnNjaGVkdWxlKHRoaXMudXBkYXRlU2hvd05vZGVzLmJpbmQodGhpcyksIDEpO1xuICAgICAgICB0aGlzLnVwZGF0ZVNob3dOb2RlcygpO1xuICAgIH1cblxuICAgIGFkZEZpcnN0UGxheWVyTm9kZShub2RlOiBjYy5Ob2RlKSB7XG4gICAgICAgIHRoaXMubm9kZXMucHVzaChub2RlKTtcbiAgICB9XG5cbiAgICB1cGRhdGVTaG93Tm9kZXMoKSB7XG4gICAgICAgIGxldCBzaG93ID0gIU8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmlzRmlyc3RQbGF5ZXJUaW1lSW4oKTtcbiAgICAgICAgZm9yIChsZXQgbm9kZSBvZiB0aGlzLm5vZGVzKSB7XG4gICAgICAgICAgICBpZiAobm9kZSAmJiBub2RlLmlzVmFsaWQpIHtcbiAgICAgICAgICAgICAgICBub2RlLmFjdGl2ZSA9IHNob3c7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59Il19