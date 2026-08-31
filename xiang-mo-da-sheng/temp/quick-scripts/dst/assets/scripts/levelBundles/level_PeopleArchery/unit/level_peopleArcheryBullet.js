
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBullet.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2aa1a00GStDnrQOYAoyscZU', 'level_peopleArcheryBullet');
// scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBullet.ts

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
var level_PeopleArcheryUnitBase_1 = require("../base/level_PeopleArcheryUnitBase");
var peopleArcheryConst_1 = require("../const/peopleArcheryConst");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level_PeopleArcheryBullet = /** @class */ (function (_super) {
    __extends(level_PeopleArcheryBullet, _super);
    function level_PeopleArcheryBullet() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.moveDis = 0;
        _this.maxDis = 0;
        _this.bulletAni = null;
        return _this;
    }
    level_PeopleArcheryBullet.prototype.setMaxDis = function (maxDis) {
        this.maxDis = maxDis;
    };
    level_PeopleArcheryBullet.prototype.initBullet = function () {
        this.moveDis = 0;
        this.isDeath = false;
        this.node.getComponent(cc.Collider).enabled = true;
        cc.Tween.stopAllByTarget(this.node);
        this.node.opacity = 255;
    };
    level_PeopleArcheryBullet.prototype.onEnable = function () {
        switch (this.level.role.profile) {
            case "0": {
                this.bulletAni.play("putong");
                break;
            }
            case "1": {
                this.bulletAni.play("xian");
                break;
            }
            case "2": {
                this.bulletAni.play("mo");
                break;
            }
        }
    };
    level_PeopleArcheryBullet.prototype.onCollisionEnter = function (other, self) {
        switch (other.tag) {
            case peopleArcheryConst_1.peopleArcheryUnitTag.enemy: {
                var os = other.node.getComponent(level_PeopleArcheryUnitBase_1.default);
                var criticalFlag = false;
                // if(!os.isDeath){
                var atk = this.atk;
                if (Math.random() < this.criticalPro) {
                    // 暴击 计算暴击伤害
                    var addition = Math.floor(atk * this.criticalAddition);
                    atk += addition;
                    criticalFlag = true;
                }
                var shotLeech = this.shotLeech;
                var hpRecover = 0;
                if (shotLeech > 0) {
                    //射击吸血 计算吸血量
                    hpRecover = atk * shotLeech;
                }
                if (hpRecover > 0) {
                    var data = { param_type: "0", option_param: hpRecover, reCoverMaxHp: "0", additionFlag: false };
                    this.level.parseDataAddPeople(data);
                }
                os.unitBeHurt(atk, "0", criticalFlag);
                this.unitDeath();
                this.unitDestroy();
                // }
                break;
            }
        }
    };
    level_PeopleArcheryBullet.prototype.update = function (dt) {
        // super.update(dt);
        if (this.level.gamePauseFlag || this.isDeath) {
            return;
        }
        var curFrameMoveDis = this.moveSpd * dt;
        this.moveDis += curFrameMoveDis;
        this.node.y += curFrameMoveDis;
        // 超过移动距离
        if (this.moveDis >= this.maxDis) {
            // 销毁
            this.unitDeath();
        }
    };
    level_PeopleArcheryBullet.prototype.unitDestroy = function () {
        this.level.bulletPool.put(this.node);
        this.node.removeFromParent(false);
    };
    __decorate([
        property({ type: cc.Animation, tooltip: "子弹动画" })
    ], level_PeopleArcheryBullet.prototype, "bulletAni", void 0);
    level_PeopleArcheryBullet = __decorate([
        ccclass
    ], level_PeopleArcheryBullet);
    return level_PeopleArcheryBullet;
}(level_PeopleArcheryUnitBase_1.default));
exports.default = level_PeopleArcheryBullet;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbGV2ZWxCdW5kbGVzXFxsZXZlbF9QZW9wbGVBcmNoZXJ5XFx1bml0XFxsZXZlbF9wZW9wbGVBcmNoZXJ5QnVsbGV0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNBLG1GQUE4RTtBQUM5RSxrRUFBbUU7QUFFN0QsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBdUQsNkNBQTJCO0lBQWxGO1FBQUEscUVBNEZDO1FBMUZHLGFBQU8sR0FBVSxDQUFDLENBQUM7UUFFbkIsWUFBTSxHQUFVLENBQUMsQ0FBQztRQUdsQixlQUFTLEdBQWdCLElBQUksQ0FBQzs7SUFxRmxDLENBQUM7SUFuRkcsNkNBQVMsR0FBVCxVQUFVLE1BQWE7UUFDbkIsSUFBSSxDQUFDLE1BQU0sR0FBRyxNQUFNLENBQUM7SUFDekIsQ0FBQztJQUVELDhDQUFVLEdBQVY7UUFDSSxJQUFJLENBQUMsT0FBTyxHQUFHLENBQUMsQ0FBQztRQUNqQixJQUFJLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQztRQUNyQixJQUFJLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsUUFBUSxDQUFDLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUNuRCxFQUFFLENBQUMsS0FBSyxDQUFDLGVBQWUsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDcEMsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDO0lBQzVCLENBQUM7SUFFRCw0Q0FBUSxHQUFSO1FBQ0ksUUFBTyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUM7WUFDM0IsS0FBSyxHQUFHLENBQUMsQ0FBQTtnQkFDTCxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQztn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LE1BQU0sRUFBQyxDQUFDO2dFQUNmO0lBUGIseUJBQXlCO1FBRDdDLE9BQU87T0FDYSx5QkFBeUIsQ0E0RjdDO0lBQUQsZ0NBQUM7Q0E1RkQsQUE0RkMsQ0E1RnNELHFDQUEyQixHQTRGakY7a0JBNUZvQix5QkFBeUIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2xpYnMvZGF0YV9jb250cm9sXCI7XG5pbXBvcnQgbGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlIGZyb20gXCIuLi9iYXNlL2xldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZVwiO1xuaW1wb3J0IHsgcGVvcGxlQXJjaGVyeVVuaXRUYWcgfSBmcm9tIFwiLi4vY29uc3QvcGVvcGxlQXJjaGVyeUNvbnN0XCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWxfUGVvcGxlQXJjaGVyeUJ1bGxldCBleHRlbmRzIGxldmVsX1Blb3BsZUFyY2hlcnlVbml0QmFzZSB7XG5cbiAgICBtb3ZlRGlzOm51bWJlciA9IDA7XG5cbiAgICBtYXhEaXM6bnVtYmVyID0gMDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5BbmltYXRpb24sdG9vbHRpcDpcIuWtkOW8ueWKqOeUu1wifSlcbiAgICBidWxsZXRBbmk6Y2MuQW5pbWF0aW9uID0gbnVsbDtcblxuICAgIHNldE1heERpcyhtYXhEaXM6bnVtYmVyKXtcbiAgICAgICAgdGhpcy5tYXhEaXMgPSBtYXhEaXM7XG4gICAgfVxuXG4gICAgaW5pdEJ1bGxldCgpe1xuICAgICAgICB0aGlzLm1vdmVEaXMgPSAwO1xuICAgICAgICB0aGlzLmlzRGVhdGggPSBmYWxzZTtcbiAgICAgICAgdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5Db2xsaWRlcikuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIGNjLlR3ZWVuLnN0b3BBbGxCeVRhcmdldCh0aGlzLm5vZGUpO1xuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDI1NTtcbiAgICB9XG5cbiAgICBvbkVuYWJsZSgpe1xuICAgICAgICBzd2l0Y2godGhpcy5sZXZlbC5yb2xlLnByb2ZpbGUpe1xuICAgICAgICAgICAgY2FzZSBcIjBcIjp7XG4gICAgICAgICAgICAgICAgdGhpcy5idWxsZXRBbmkucGxheShcInB1dG9uZ1wiKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCIxXCI6e1xuICAgICAgICAgICAgICAgIHRoaXMuYnVsbGV0QW5pLnBsYXkoXCJ4aWFuXCIpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBcIjJcIjp7XG4gICAgICAgICAgICAgICAgdGhpcy5idWxsZXRBbmkucGxheShcIm1vXCIpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgb25Db2xsaXNpb25FbnRlcihvdGhlcjogY2MuQ29sbGlkZXIsIHNlbGY6IGNjLkNvbGxpZGVyKTogdm9pZCB7XG4gICAgICAgIHN3aXRjaChvdGhlci50YWcpe1xuICAgICAgICAgICAgY2FzZSBwZW9wbGVBcmNoZXJ5VW5pdFRhZy5lbmVteTp7XG4gICAgICAgICAgICAgICAgbGV0IG9zID0gb3RoZXIubm9kZS5nZXRDb21wb25lbnQobGV2ZWxfUGVvcGxlQXJjaGVyeVVuaXRCYXNlKTtcbiAgICAgICAgICAgICAgICBsZXQgY3JpdGljYWxGbGFnOmJvb2xlYW4gPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAvLyBpZighb3MuaXNEZWF0aCl7XG4gICAgICAgICAgICAgICAgICAgIGxldCBhdGsgOm51bWJlciA9IHRoaXMuYXRrO1xuICAgICAgICAgICAgICAgICAgICBpZihNYXRoLnJhbmRvbSgpIDwgdGhpcy5jcml0aWNhbFBybyl7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyDmmrTlh7sg6K6h566X5pq05Ye75Lyk5a6zXG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgYWRkaXRpb246bnVtYmVyID0gTWF0aC5mbG9vcihhdGsgKiB0aGlzLmNyaXRpY2FsQWRkaXRpb24pO1xuICAgICAgICAgICAgICAgICAgICAgICAgYXRrICs9IGFkZGl0aW9uO1xuICAgICAgICAgICAgICAgICAgICAgICAgY3JpdGljYWxGbGFnID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGxldCBzaG90TGVlY2g6bnVtYmVyID0gdGhpcy5zaG90TGVlY2g7XG4gICAgICAgICAgICAgICAgICAgIGxldCBocFJlY292ZXI6bnVtYmVyID0gMDtcbiAgICAgICAgICAgICAgICAgICAgaWYoc2hvdExlZWNoID4gMCl7XG4gICAgICAgICAgICAgICAgICAgICAgICAvL+WwhOWHu+WQuOihgCDorqHnrpflkLjooYDph49cbiAgICAgICAgICAgICAgICAgICAgICAgIGhwUmVjb3ZlciA9IGF0ayAqIHNob3RMZWVjaDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBpZihocFJlY292ZXIgPiAwKXtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6XCIwXCIsb3B0aW9uX3BhcmFtOmhwUmVjb3ZlcixyZUNvdmVyTWF4SHA6XCIwXCIsYWRkaXRpb25GbGFnOmZhbHNlfVxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbC5wYXJzZURhdGFBZGRQZW9wbGUoZGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgb3MudW5pdEJlSHVydChhdGssXCIwXCIsY3JpdGljYWxGbGFnKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51bml0RGVhdGgoKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51bml0RGVzdHJveSgpO1xuICAgICAgICAgICAgICAgIC8vIH1cbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIC8vIHN1cGVyLnVwZGF0ZShkdCk7XG4gICAgICAgIGlmKHRoaXMubGV2ZWwuZ2FtZVBhdXNlRmxhZyB8fCB0aGlzLmlzRGVhdGgpe1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCBjdXJGcmFtZU1vdmVEaXM6bnVtYmVyID0gdGhpcy5tb3ZlU3BkICogZHQ7XG4gICAgICAgIHRoaXMubW92ZURpcyArPSBjdXJGcmFtZU1vdmVEaXM7XG4gICAgICAgIHRoaXMubm9kZS55ICs9IGN1ckZyYW1lTW92ZURpcztcbiAgICAgICAgLy8g6LaF6L+H56e75Yqo6Led56a7XG4gICAgICAgIGlmKHRoaXMubW92ZURpcyA+PSB0aGlzLm1heERpcyl7XG4gICAgICAgICAgICAvLyDplIDmr4FcbiAgICAgICAgICAgIHRoaXMudW5pdERlYXRoKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1bml0RGVzdHJveSgpe1xuICAgICAgICB0aGlzLmxldmVsLmJ1bGxldFBvb2wucHV0KHRoaXMubm9kZSk7XG4gICAgICAgIHRoaXMubm9kZS5yZW1vdmVGcm9tUGFyZW50KGZhbHNlKTtcbiAgICB9XG5cblxufVxuIl19