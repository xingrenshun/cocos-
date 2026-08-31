
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/LevelPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '811beMkf01BAJeeJca4O4oe', 'LevelPage');
// scripts/Game/Page/LevelPage.ts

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
var LevelPagePre = /** @class */ (function (_super) {
    __extends(LevelPagePre, _super);
    function LevelPagePre() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.md = null;
        return _this;
    }
    // LIFE-CYCLE CALLBACKS:
    LevelPagePre.prototype.onLoad = function () {
        this.node.on(cc.Node.EventType.TOUCH_START, this.touchScene.bind(this));
    };
    LevelPagePre.prototype.start = function () {
    };
    // update (dt) {}
    LevelPagePre.prototype.touchScene = function (e) {
        var pos = e.getLocation();
        pos = this.node.convertToNodeSpaceAR(pos);
        // let node = cc.instantiate(this.md);
        // this.node.addChild(node);
        // node.setPosition(pos);
        // node.getComponent(comSpSkeleton).playAnimation("animation").start(false).onComplete(1,()=>{
        //     node.removeFromParent();
        // });
    };
    __decorate([
        property(cc.Prefab)
    ], LevelPagePre.prototype, "md", void 0);
    LevelPagePre = __decorate([
        ccclass
    ], LevelPagePre);
    return LevelPagePre;
}(cc.Component));
exports.default = LevelPagePre;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcTGV2ZWxQYWdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVNLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQTBDLGdDQUFZO0lBQXREO1FBQUEscUVBMEJDO1FBeEJHLFFBQUUsR0FBYyxJQUFJLENBQUM7O0lBd0J6QixDQUFDO0lBdEJHLHdCQUF3QjtJQUV4Qiw2QkFBTSxHQUFOO1FBQ0ksSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsV0FBVyxFQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7SUFDM0UsQ0FBQztJQUVELDRCQUFLLEdBQUw7SUFFQSxDQUFDO0lBRUQsaUJBQWlCO0lBRWpCLGlDQUFVLEdBQVYsVUFBVyxDQUFxQjtRQUM1QixJQUFJLEdBQUcsR0FBVyxDQUFDLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDbEMsR0FBRyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsb0JBQW9CLENBQUMsR0FBRyxDQUFDLENBQUM7UUFDMUMsc0NBQXNDO1FBQ3RDLDRCQUE0QjtRQUM1Qix5QkFBeUI7UUFDekIsOEZBQThGO1FBQzlGLCtCQUErQjtRQUMvQixNQUFNO0lBQ1YsQ0FBQztJQXZCRDtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDOzRDQUNDO0lBRkosWUFBWTtRQURoQyxPQUFPO09BQ2EsWUFBWSxDQTBCaEM7SUFBRCxtQkFBQztDQTFCRCxBQTBCQyxDQTFCeUMsRUFBRSxDQUFDLFNBQVMsR0EwQnJEO2tCQTFCb0IsWUFBWSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBjb21TcFNrZWxldG9uIGZyb20gXCIuLi8uLi9lbmdpbmVzL2NvbXBvbmVudHMvY29tU3BTa2VsZXRvblwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsUGFnZVByZSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KGNjLlByZWZhYilcbiAgICBtZDogY2MuUHJlZmFiID0gbnVsbDtcblxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuXG4gICAgb25Mb2FkICgpIHtcbiAgICAgICAgdGhpcy5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULHRoaXMudG91Y2hTY2VuZS5iaW5kKHRoaXMpKTtcbiAgICB9XG5cbiAgICBzdGFydCAoKSB7XG5cbiAgICB9XG5cbiAgICAvLyB1cGRhdGUgKGR0KSB7fVxuXG4gICAgdG91Y2hTY2VuZShlOmNjLkV2ZW50LkV2ZW50VG91Y2gpe1xuICAgICAgICBsZXQgcG9zOmNjLlZlYzIgPSBlLmdldExvY2F0aW9uKCk7XG4gICAgICAgIHBvcyA9IHRoaXMubm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihwb3MpO1xuICAgICAgICAvLyBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMubWQpO1xuICAgICAgICAvLyB0aGlzLm5vZGUuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgIC8vIG5vZGUuc2V0UG9zaXRpb24ocG9zKTtcbiAgICAgICAgLy8gbm9kZS5nZXRDb21wb25lbnQoY29tU3BTa2VsZXRvbikucGxheUFuaW1hdGlvbihcImFuaW1hdGlvblwiKS5zdGFydChmYWxzZSkub25Db21wbGV0ZSgxLCgpPT57XG4gICAgICAgIC8vICAgICBub2RlLnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICAgICAgLy8gfSk7XG4gICAgfVxufVxuIl19