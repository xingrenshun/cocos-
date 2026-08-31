
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/hall/disPlayItem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'eebafRPVjJFGL49OSzGmbjT', 'disPlayItem');
// scripts/scenes/hall/disPlayItem.ts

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
var disItem_1 = require("./disItem");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var disPlayItem = /** @class */ (function (_super) {
    __extends(disPlayItem, _super);
    function disPlayItem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbName = null;
        _this.lbNameBottom = null;
        _this.ndContentList = null;
        _this.pbDisItem = null;
        _this.minMask = null;
        _this.minMask2 = null;
        _this.svList = null;
        _this.showTime = 0.4;
        //
        _this.m_data = null;
        //
        _this.m_minPos = null;
        _this.m_maxPos = null;
        _this.m_minSize = null;
        //
        _this.m_isMin = null;
        //
        _this.isAction = null;
        _this.m_click = false;
        _this.m_isScroll = null;
        return _this;
    }
    disPlayItem.prototype.onLoad = function () {
    };
    disPlayItem.prototype.start = function () {
        this.initView();
        this.svList.node.on('touchstart', this.onTouStart, this);
        this.svList.node.on('touchmove', this.onTouMove, this);
        this.svList.node.on('touchend', this.onTouEnd, this);
        this.svList.node.on('touchcancel', this.onTouEnd, this);
    };
    disPlayItem.prototype.initView = function () {
        var _this = this;
        if (this.m_data == null) {
            console.error('#27 请先初始化数据');
            return;
        }
        //
        for (var _i = 0, _a = this.m_data.disItemIdList; _i < _a.length; _i++) {
            var itemId = _a[_i];
            this.lbNameBottom.string = this.lbName.string = this.m_data.name;
            var node = cc.instantiate(this.pbDisItem);
            this.ndContentList.addChild(node);
            //
            var com = node.getComponent(disItem_1.default);
            com.setId(itemId);
            com.addParentClick(function () {
                _this.m_isScroll = true;
            });
        }
        //
        this.onMin(true);
    };
    disPlayItem.prototype.onTouStart = function (event) {
        this.m_click = true;
    };
    disPlayItem.prototype.onTouMove = function (event) {
        this.m_click = false;
    };
    disPlayItem.prototype.onTouEnd = function (event) {
        if (this.m_click) {
            this.onBtnThis();
        }
    };
    disPlayItem.prototype.onBtnThis = function () {
        if (this.m_isMin) {
            this.onMax();
        }
        else {
            this.onMin();
        }
    };
    disPlayItem.prototype.onScrollView = function (event, target) {
        var _this = this;
        /*
        //
        console.log('输出', this.svList.isScrolling() || this.svList.isAutoScrolling(), this.svList.isScrolling(), this.svList.isAutoScrolling());
        //
        if (this.svList.isScrolling() || this.svList.isAutoScrolling()) {
            return;
        }
        this.onBtnThis();
        return;
        */
        if (!this.m_isMin)
            return;
        //
        var scrollFunction = function () {
            var isScroll = _this.svList.isScrolling();
            if (_this.m_isScroll || isScroll) {
                _this.m_isScroll = isScroll;
                return;
            }
            _this.onBtnThis();
        };
        if (!this.svList.isScrolling()) {
            this.scheduleOnce(scrollFunction);
        }
        else {
            scrollFunction();
        }
    };
    disPlayItem.prototype.onMin = function (isInit) {
        var _this = this;
        if (this.isAction)
            return;
        //
        this.node.zIndex = 0;
        this.isAction = true;
        this.minMask2.active = this.minMask.enabled = true;
        this.m_isMin = true;
        this.lbName.node.active = false;
        this.lbNameBottom.node.active = false;
        this.svList.vertical = false;
        //
        var layout = this.ndContentList.getComponent(cc.Layout);
        //
        if (isInit) {
            this.scheduleOnce(function () {
                _this.svList.node.scaleY = 16 / 9;
            });
            this.lbNameBottom.node.active = true;
            this.node.scaleX = this.m_minSize.width;
            this.node.scaleY = this.m_minSize.height;
            this.node.setPosition(this.m_minPos);
            this.isAction = false;
            layout.paddingTop = 154 + 86.8;
            return;
        }
        //
        cc.Tween.stopAllByTarget(this.svList.node);
        cc.Tween.stopAllByTarget(this.node);
        cc.tween(this.node)
            .parallel(
        // cc.tween().to(this.showTime, {x: this.m_minPos.x, y: this.m_minPos.y}),
        cc.tween(this.node)
            .to(this.showTime * 0.5, { y: this.m_minPos.y + 300 }, { easing: 'quadOut' })
            .to(this.showTime * 0.5, { y: this.m_minPos.y }, { easing: 'quadIn' }), cc.tween(this.node).to(this.showTime, { x: this.m_minPos.x }), cc.tween().to(this.showTime, { scaleX: this.m_minSize.width, scaleY: this.m_minSize.height }))
            .call(function () {
            _this.lbNameBottom.node.active = true;
            _this.ndContentList.y = 517;
            _this.isAction = false;
        })
            .start();
        cc.tween(this.svList.node)
            .to(this.showTime, { scaleY: 16 / 9 })
            .start();
        cc.tween(layout)
            .to(this.showTime, { paddingTop: 154 + 86.8 })
            .start();
    };
    disPlayItem.prototype.onMax = function () {
        var _this = this;
        if (this.isAction)
            return;
        this.isAction = true;
        // this.minMask2.active = this.minMask.enabled = false;
        this.m_isMin = false;
        this.lbName.node.active = false;
        this.lbNameBottom.node.active = false;
        this.svList.vertical = true;
        this.node.zIndex = 1;
        //
        var layout = this.ndContentList.getComponent(cc.Layout);
        //
        cc.Tween.stopAllByTarget(this.node);
        cc.Tween.stopAllByTarget(this.svList.node);
        cc.tween(this.node)
            .parallel(
        // cc.tween().to(this.showTime, {x: this.m_maxPos.x, y: this.m_maxPos.y}),
        cc.tween(this.node)
            .to(this.showTime * 0.5, { y: this.m_maxPos.y + 375 }, { easing: 'quadOut' })
            .to(this.showTime * 0.5, { y: this.m_maxPos.y }, { easing: 'quadIn' }), cc.tween(this.node).to(this.showTime, { x: this.m_maxPos.x }), cc.tween().to(this.showTime, { scale: 1 }))
            .call(function () {
            _this.lbName.node.active = true;
            _this.minMask2.active = _this.minMask.enabled = false;
            _this.isAction = false;
        })
            .start();
        cc.tween(this.svList.node)
            .to(this.showTime, { scaleY: 1 })
            .start();
        cc.tween(layout)
            .to(this.showTime, { paddingTop: 86.8 })
            .start();
    };
    disPlayItem.prototype.setMaxMinParam = function (minPos, maxPos, minSize) {
        this.m_minPos = minPos.clone();
        this.m_maxPos = maxPos.clone();
        this.m_minSize = minSize.clone();
    };
    //
    disPlayItem.prototype.bindData = function (data) {
        this.m_data = data;
    };
    __decorate([
        property(cc.Label)
    ], disPlayItem.prototype, "lbName", void 0);
    __decorate([
        property(cc.Label)
    ], disPlayItem.prototype, "lbNameBottom", void 0);
    __decorate([
        property(cc.Node)
    ], disPlayItem.prototype, "ndContentList", void 0);
    __decorate([
        property(cc.Prefab)
    ], disPlayItem.prototype, "pbDisItem", void 0);
    __decorate([
        property(cc.Mask)
    ], disPlayItem.prototype, "minMask", void 0);
    __decorate([
        property(cc.Node)
    ], disPlayItem.prototype, "minMask2", void 0);
    __decorate([
        property(cc.ScrollView)
    ], disPlayItem.prototype, "svList", void 0);
    __decorate([
        property()
    ], disPlayItem.prototype, "showTime", void 0);
    disPlayItem = __decorate([
        ccclass
    ], disPlayItem);
    return disPlayItem;
}(cc.Component));
exports.default = disPlayItem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxoYWxsXFxkaXNQbGF5SXRlbS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQSxxQ0FBZ0M7QUFHMUIsSUFBQSxLQUF3QixFQUFFLENBQUMsVUFBVSxFQUFuQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWtCLENBQUM7QUFHNUM7SUFBeUMsK0JBQVk7SUFBckQ7UUFBQSxxRUF3TkM7UUFyTkcsWUFBTSxHQUFhLElBQUksQ0FBQztRQUV4QixrQkFBWSxHQUFhLElBQUksQ0FBQztRQUU5QixtQkFBYSxHQUFZLElBQUksQ0FBQztRQUU5QixlQUFTLEdBQWMsSUFBSSxDQUFDO1FBRTVCLGFBQU8sR0FBWSxJQUFJLENBQUM7UUFFeEIsY0FBUSxHQUFZLElBQUksQ0FBQztRQUV6QixZQUFNLEdBQWtCLElBQUksQ0FBQztRQUU3QixjQUFRLEdBQVcsR0FBRyxDQUFDO1FBY3ZCLEVBQUU7UUFDTSxZQUFNLEdBQWtCLElBQUksQ0FBQztRQUNyQyxFQUFFO1FBQ00sY0FBUSxHQUFZLElBQUksQ0FBQztRQUN6QixjQUFRLEdBQVksSUFBSSxDQUFDO1FBQ3pCLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFDbEMsRUFBRTtRQUNNLGFBQU8sR0FBWSxJQUFJLENBQUM7UUFDaEMsRUFBRTtRQUNNLGNBQVEsR0FBWSxJQUFJLENBQUM7UUF1QnpCLGFBQU8sR0FBWSxLQUFLLENBQUM7UUFxQnpCLGdCQUFVLEdBQVksSUFBSSxDQUFDOztJQW9JdkMsQ0FBQztJQXJNYSw0QkFBTSxHQUFoQjtJQUVBLENBQUM7SUFFUywyQkFBSyxHQUFmO1FBQ0ksSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO1FBQ2hCLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxZQUFZLEVBQUUsSUFBSSxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUMsQ0FBQztRQUN6RCxJQUFJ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QUM7a0RBQ1E7SUFFNUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQztnREFDTTtJQUV4QjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDO2lEQUNPO0lBRXpCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxVQUFVLENBQUM7K0NBQ0s7SUFFN0I7UUFEQyxRQUFRLEVBQUU7aURBQ1k7SUFqQk4sV0FBVztRQUQvQixPQUFPO09BQ2EsV0FBVyxDQXdOL0I7SUFBRCxrQkFBQztDQXhORCxBQXdOQyxDQXhOd0MsRUFBRSxDQUFDLFNBQVMsR0F3TnBEO2tCQXhOb0IsV0FBVyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERlc2sgfSBmcm9tIFwiLi9kaXNQbGF5Q29uZmlnXCI7XG5pbXBvcnQgZGlzSXRlbSBmcm9tIFwiLi9kaXNJdGVtXCI7XG5pbXBvcnQgc2l6ZSA9IGNjLnNpemU7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBkaXNQbGF5SXRlbSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgbGJOYW1lOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiTmFtZUJvdHRvbTogY2MuTGFiZWwgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIG5kQ29udGVudExpc3Q6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5QcmVmYWIpXG4gICAgcGJEaXNJdGVtOiBjYy5QcmVmYWIgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5NYXNrKVxuICAgIG1pbk1hc2s6IGNjLk1hc2sgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIG1pbk1hc2syOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuU2Nyb2xsVmlldylcbiAgICBzdkxpc3Q6IGNjLlNjcm9sbFZpZXcgPSBudWxsO1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgc2hvd1RpbWU6IG51bWJlciA9IDAuNDtcblxuICAgIHByb3RlY3RlZCBvbkxvYWQoKTogdm9pZCB7XG5cbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgc3RhcnQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuaW5pdFZpZXcoKTtcbiAgICAgICAgdGhpcy5zdkxpc3Qubm9kZS5vbigndG91Y2hzdGFydCcsIHRoaXMub25Ub3VTdGFydCwgdGhpcyk7XG4gICAgICAgIHRoaXMuc3ZMaXN0Lm5vZGUub24oJ3RvdWNobW92ZScsIHRoaXMub25Ub3VNb3ZlLCB0aGlzKTtcbiAgICAgICAgdGhpcy5zdkxpc3Qubm9kZS5vbigndG91Y2hlbmQnLCB0aGlzLm9uVG91RW5kLCB0aGlzKTtcbiAgICAgICAgdGhpcy5zdkxpc3Qubm9kZS5vbigndG91Y2hjYW5jZWwnLCB0aGlzLm9uVG91RW5kLCB0aGlzKTtcbiAgICB9XG5cbiAgICAvL1xuICAgIHByaXZhdGUgbV9kYXRhOiBEZXNrLkRpc0dyb3VwID0gbnVsbDtcbiAgICAvL1xuICAgIHByaXZhdGUgbV9taW5Qb3M6IGNjLlZlYzIgPSBudWxsO1xuICAgIHByaXZhdGUgbV9tYXhQb3M6IGNjLlZlYzIgPSBudWxsO1xuICAgIHByaXZhdGUgbV9taW5TaXplOiBjYy5TaXplID0gbnVsbDtcbiAgICAvL1xuICAgIHByaXZhdGUgbV9pc01pbjogYm9vbGVhbiA9IG51bGw7XG4gICAgLy9cbiAgICBwcml2YXRlIGlzQWN0aW9uOiBib29sZWFuID0gbnVsbDtcblxuICAgIHByaXZhdGUgaW5pdFZpZXcoKSB7XG4gICAgICAgIGlmICh0aGlzLm1fZGF0YSA9PSBudWxsKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKCcjMjcg6K+35YWI5Yid5aeL5YyW5pWw5o2uJyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgLy9cbiAgICAgICAgZm9yIChsZXQgaXRlbUlkIG9mIHRoaXMubV9kYXRhLmRpc0l0ZW1JZExpc3QpIHtcbiAgICAgICAgICAgIHRoaXMubGJOYW1lQm90dG9tLnN0cmluZyA9IHRoaXMubGJOYW1lLnN0cmluZyA9IHRoaXMubV9kYXRhLm5hbWU7XG4gICAgICAgICAgICBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMucGJEaXNJdGVtKTtcbiAgICAgICAgICAgIHRoaXMubmRDb250ZW50TGlzdC5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBsZXQgY29tID0gbm9kZS5nZXRDb21wb25lbnQoZGlzSXRlbSk7XG4gICAgICAgICAgICBjb20uc2V0SWQoaXRlbUlkKTtcbiAgICAgICAgICAgIGNvbS5hZGRQYXJlbnRDbGljaygoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5tX2lzU2Nyb2xsID0gdHJ1ZTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMub25NaW4odHJ1ZSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX2NsaWNrOiBib29sZWFuID0gZmFsc2U7XG4gICAgcHJvdGVjdGVkIG9uVG91U3RhcnQoZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgdGhpcy5tX2NsaWNrID0gdHJ1ZTtcbiAgICB9XG4gICAgcHJvdGVjdGVkIG9uVG91TW92ZShldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkge1xuICAgICAgICB0aGlzLm1fY2xpY2sgPSBmYWxzZTtcbiAgICB9XG4gICAgcHJvdGVjdGVkIG9uVG91RW5kKGV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICh0aGlzLm1fY2xpY2spIHtcbiAgICAgICAgICAgIHRoaXMub25CdG5UaGlzKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgb25CdG5UaGlzKCkge1xuICAgICAgICBpZiAodGhpcy5tX2lzTWluKSB7XG4gICAgICAgICAgICB0aGlzLm9uTWF4KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLm9uTWluKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG1faXNTY3JvbGw6IGJvb2xlYW4gPSBudWxsO1xuXG4gICAgcHJvdGVjdGVkIG9uU2Nyb2xsVmlldyhldmVudCwgdGFyZ2V0KSB7XG4gICAgICAgIC8qXG4gICAgICAgIC8vXG4gICAgICAgIGNvbnNvbGUubG9nKCfovpPlh7onLCB0aGlzLnN2TGlzdC5pc1Njcm9sbGluZygpIHx8IHRoaXMuc3ZMaXN0LmlzQXV0b1Njcm9sbGluZygpLCB0aGlzLnN2TGlzdC5pc1Njcm9sbGluZygpLCB0aGlzLnN2TGlzdC5pc0F1dG9TY3JvbGxpbmcoKSk7XG4gICAgICAgIC8vXG4gICAgICAgIGlmICh0aGlzLnN2TGlzdC5pc1Njcm9sbGluZygpIHx8IHRoaXMuc3ZMaXN0LmlzQXV0b1Njcm9sbGluZygpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5vbkJ0blRoaXMoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgICAqL1xuICAgICAgICBpZiAoIXRoaXMubV9pc01pbikgcmV0dXJuO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgc2Nyb2xsRnVuY3Rpb24gPSAoKSA9PiB7XG4gICAgICAgICAgICBsZXQgaXNTY3JvbGwgPSB0aGlzLnN2TGlzdC5pc1Njcm9sbGluZygpO1xuICAgICAgICAgICAgaWYgKHRoaXMubV9pc1Njcm9sbCB8fCBpc1Njcm9sbCkge1xuICAgICAgICAgICAgICAgIHRoaXMubV9pc1Njcm9sbCA9IGlzU2Nyb2xsO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMub25CdG5UaGlzKCk7XG4gICAgICAgIH07XG4gICAgICAgIGlmICghdGhpcy5zdkxpc3QuaXNTY3JvbGxpbmcoKSkge1xuICAgICAgICAgICAgdGhpcy5zY2hlZHVsZU9uY2Uoc2Nyb2xsRnVuY3Rpb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc2Nyb2xsRnVuY3Rpb24oKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG9uTWluKGlzSW5pdD86IGJvb2xlYW4pIHtcbiAgICAgICAgaWYgKHRoaXMuaXNBY3Rpb24pIHJldHVybjtcbiAgICAgICAgLy9cbiAgICAgICAgdGhpcy5ub2RlLnpJbmRleCA9IDA7XG4gICAgICAgIHRoaXMuaXNBY3Rpb24gPSB0cnVlO1xuICAgICAgICB0aGlzLm1pbk1hc2syLmFjdGl2ZSA9IHRoaXMubWluTWFzay5lbmFibGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5tX2lzTWluID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5sYk5hbWUubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5sYk5hbWVCb3R0b20ubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdkxpc3QudmVydGljYWwgPSBmYWxzZTtcblxuICAgICAgICAvL1xuICAgICAgICBsZXQgbGF5b3V0ID0gdGhpcy5uZENvbnRlbnRMaXN0LmdldENvbXBvbmVudChjYy5MYXlvdXQpO1xuICAgICAgICAvL1xuICAgICAgICBpZiAoaXNJbml0KSB7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5zdkxpc3Qubm9kZS5zY2FsZVkgPSAxNiAvIDk7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgdGhpcy5sYk5hbWVCb3R0b20ubm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNjYWxlWCA9IHRoaXMubV9taW5TaXplLndpZHRoO1xuICAgICAgICAgICAgdGhpcy5ub2RlLnNjYWxlWSA9IHRoaXMubV9taW5TaXplLmhlaWdodDtcbiAgICAgICAgICAgIHRoaXMubm9kZS5zZXRQb3NpdGlvbih0aGlzLm1fbWluUG9zKTtcbiAgICAgICAgICAgIHRoaXMuaXNBY3Rpb24gPSBmYWxzZTtcbiAgICAgICAgICAgIGxheW91dC5wYWRkaW5nVG9wID0gMTU0ICsgODYuODtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvL1xuICAgICAgICBjYy5Ud2Vlbi5zdG9wQWxsQnlUYXJnZXQodGhpcy5zdkxpc3Qubm9kZSk7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLm5vZGUpO1xuICAgICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgICAgICAucGFyYWxsZWwoXG4gICAgICAgICAgICAgICAgLy8gY2MudHdlZW4oKS50byh0aGlzLnNob3dUaW1lLCB7eDogdGhpcy5tX21pblBvcy54LCB5OiB0aGlzLm1fbWluUG9zLnl9KSxcbiAgICAgICAgICAgICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgICAgICAgICAgICAgIC50byh0aGlzLnNob3dUaW1lICogMC41LCB7IHk6IHRoaXMubV9taW5Qb3MueSArIDMwMCB9LCB7IGVhc2luZzogJ3F1YWRPdXQnIH0pXG4gICAgICAgICAgICAgICAgICAgIC50byh0aGlzLnNob3dUaW1lICogMC41LCB7IHk6IHRoaXMubV9taW5Qb3MueSB9LCB7IGVhc2luZzogJ3F1YWRJbicgfSksXG4gICAgICAgICAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50byh0aGlzLnNob3dUaW1lLCB7IHg6IHRoaXMubV9taW5Qb3MueCB9KSxcbiAgICAgICAgICAgICAgICBjYy50d2VlbigpLnRvKHRoaXMuc2hvd1RpbWUsIHsgc2NhbGVYOiB0aGlzLm1fbWluU2l6ZS53aWR0aCwgc2NhbGVZOiB0aGlzLm1fbWluU2l6ZS5oZWlnaHQgfSlcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmxiTmFtZUJvdHRvbS5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgdGhpcy5uZENvbnRlbnRMaXN0LnkgPSA1MTc7XG4gICAgICAgICAgICAgICAgdGhpcy5pc0FjdGlvbiA9IGZhbHNlO1xuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgICBjYy50d2Vlbih0aGlzLnN2TGlzdC5ub2RlKVxuICAgICAgICAgICAgLnRvKHRoaXMuc2hvd1RpbWUsIHsgc2NhbGVZOiAxNiAvIDkgfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgICBjYy50d2VlbihsYXlvdXQpXG4gICAgICAgICAgICAudG8odGhpcy5zaG93VGltZSwgeyBwYWRkaW5nVG9wOiAxNTQgKyA4Ni44IH0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBvbk1heCgpIHtcbiAgICAgICAgaWYgKHRoaXMuaXNBY3Rpb24pIHJldHVybjtcblxuICAgICAgICB0aGlzLmlzQWN0aW9uID0gdHJ1ZTtcbiAgICAgICAgLy8gdGhpcy5taW5NYXNrMi5hY3RpdmUgPSB0aGlzLm1pbk1hc2suZW5hYmxlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm1faXNNaW4gPSBmYWxzZTtcbiAgICAgICAgdGhpcy5sYk5hbWUubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5sYk5hbWVCb3R0b20ubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zdkxpc3QudmVydGljYWwgPSB0cnVlO1xuICAgICAgICB0aGlzLm5vZGUuekluZGV4ID0gMTtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IGxheW91dCA9IHRoaXMubmRDb250ZW50TGlzdC5nZXRDb21wb25lbnQoY2MuTGF5b3V0KTtcbiAgICAgICAgLy9cbiAgICAgICAgY2MuVHdlZW4uc3RvcEFsbEJ5VGFyZ2V0KHRoaXMubm9kZSk7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLnN2TGlzdC5ub2RlKTtcblxuICAgICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgICAgICAucGFyYWxsZWwoXG4gICAgICAgICAgICAgICAgLy8gY2MudHdlZW4oKS50byh0aGlzLnNob3dUaW1lLCB7eDogdGhpcy5tX21heFBvcy54LCB5OiB0aGlzLm1fbWF4UG9zLnl9KSxcbiAgICAgICAgICAgICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgICAgICAgICAgICAgIC50byh0aGlzLnNob3dUaW1lICogMC41LCB7IHk6IHRoaXMubV9tYXhQb3MueSArIDM3NSB9LCB7IGVhc2luZzogJ3F1YWRPdXQnIH0pXG4gICAgICAgICAgICAgICAgICAgIC50byh0aGlzLnNob3dUaW1lICogMC41LCB7IHk6IHRoaXMubV9tYXhQb3MueSB9LCB7IGVhc2luZzogJ3F1YWRJbicgfSksXG4gICAgICAgICAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50byh0aGlzLnNob3dUaW1lLCB7IHg6IHRoaXMubV9tYXhQb3MueCB9KSxcbiAgICAgICAgICAgICAgICBjYy50d2VlbigpLnRvKHRoaXMuc2hvd1RpbWUsIHsgc2NhbGU6IDEgfSlcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmxiTmFtZS5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgdGhpcy5taW5NYXNrMi5hY3RpdmUgPSB0aGlzLm1pbk1hc2suZW5hYmxlZCA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIHRoaXMuaXNBY3Rpb24gPSBmYWxzZTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5zdkxpc3Qubm9kZSlcbiAgICAgICAgICAgIC50byh0aGlzLnNob3dUaW1lLCB7IHNjYWxlWTogMSB9KVxuICAgICAgICAgICAgLnN0YXJ0KCk7XG4gICAgICAgIGNjLnR3ZWVuKGxheW91dClcbiAgICAgICAgICAgIC50byh0aGlzLnNob3dUaW1lLCB7IHBhZGRpbmdUb3A6IDg2LjggfSlcbiAgICAgICAgICAgIC5zdGFydCgpO1xuXG4gICAgfVxuXG4gICAgc2V0TWF4TWluUGFyYW0obWluUG9zOiBjYy5WZWMyLCBtYXhQb3M6IGNjLlZlYzIsIG1pblNpemU6IGNjLlNpemUpIHtcbiAgICAgICAgdGhpcy5tX21pblBvcyA9IG1pblBvcy5jbG9uZSgpO1xuICAgICAgICB0aGlzLm1fbWF4UG9zID0gbWF4UG9zLmNsb25lKCk7XG4gICAgICAgIHRoaXMubV9taW5TaXplID0gbWluU2l6ZS5jbG9uZSgpO1xuICAgIH1cblxuICAgIC8vXG4gICAgYmluZERhdGEoZGF0YTogRGVzay5EaXNHcm91cCkge1xuICAgICAgICB0aGlzLm1fZGF0YSA9IGRhdGE7XG4gICAgfVxufVxuIl19