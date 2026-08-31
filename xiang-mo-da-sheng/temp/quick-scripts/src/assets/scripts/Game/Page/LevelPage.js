"use strict";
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