
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level1/LevelLianXian1.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c57f9UkIzBLOp/WRN4XA8RO', 'LevelLianXian1');
// scripts/modes/normalMode/levelLianXian/level1/LevelLianXian1.ts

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
var LevelLianXian_1_1 = require("../base/LevelLianXian_1");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var LevelLianXian1 = /** @class */ (function (_super) {
    __extends(LevelLianXian1, _super);
    function LevelLianXian1() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.lbNode = null;
        _this.lbParentNode = null;
        return _this;
    }
    LevelLianXian1.prototype.binGoAni = function (num, str) {
        this.lbParentNode.destroyAllChildren();
        this.lbParentNode.removeAllChildren();
        var length = str.length;
        var isSigle = length % 2 == 0;
        var posXArr = [];
        var zposXArr = [];
        var fposYArr = [];
        for (var i = 0; i < Math.floor(length / 2); i++) {
            var zx = 0;
            var fx = 0;
            if (isSigle) {
                zx = 100 * (i + 1) - 50;
                fx = -(100 * (i + 1) - 50);
            }
            else {
                zx = 100 * (i + 1);
                fx = -(100 * (i + 1));
            }
            zposXArr.push(zx);
            fposYArr.push(fx);
        }
        if (isSigle) {
            posXArr = posXArr.concat(fposYArr.reverse()).concat(zposXArr);
        }
        else {
            posXArr = posXArr.concat(fposYArr.reverse());
            posXArr.push(0);
            posXArr = posXArr.concat(zposXArr);
        }
        for (var i = 0; i < length; i++) {
            var node = cc.instantiate(this.lbNode);
            this.lbParentNode.addChild(node);
            var lb = node.getComponent(cc.Label);
            lb.string = str[i];
            node.setPosition(posXArr[i], 1000);
            cc.tween(node).delay(0.1 * i).to(0.5, { y: 400 }, { easing: cc.easing.backOut }).start();
        }
    };
    __decorate([
        property({ type: cc.Node, displayName: "文本" })
    ], LevelLianXian1.prototype, "lbNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "文字父节点" })
    ], LevelLianXian1.prototype, "lbParentNode", void 0);
    LevelLianXian1 = __decorate([
        ccclass
    ], LevelLianXian1);
    return LevelLianXian1;
}(LevelLianXian_1_1.default));
exports.default = LevelLianXian1;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsTGlhblhpYW5cXGxldmVsMVxcTGV2ZWxMaWFuWGlhbjEudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsMkRBQXNEO0FBRWhELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQTRDLGtDQUFlO0lBQTNEO1FBQUEscUVBZ0RDO1FBN0NHLFlBQU0sR0FBVyxJQUFJLENBQUM7UUFHdEIsa0JBQVksR0FBVyxJQUFJLENBQUM7O0lBMENoQyxDQUFDO0lBeENHLGlDQUFRLEdBQVIsVUFBUyxHQUFVLEVBQUMsR0FBVTtRQUMxQixJQUFJLENBQUMsWUFBWSxDQUFDLGtCQUFrQixFQUFFLENBQUM7UUFDdkMsSUFBSSxDQUFDLFlBQVksQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO1FBQ3RDLElBQUksTUFBTSxHQUFHLEdBQUcsQ0FBQyxNQUFNLENBQUM7UUFDeEIsSUFBSSxPQUFPLEdBQVcsTUFBTSxHQUFDLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDcEMsSUFBSSxPQUFPLEdBQVksRUFBRSxDQUFDO1FBQzFCLElBQUksUUFBUSxHQUFZLEVBQUUsQ0FBQztRQUMzQixJQUFJLFFBQVEsR0FBWSxFQUFFLENBQUM7UUFDM0IsS0FBSSxJQUFJLENBQUMsR0FBRSxDQUFDLEVBQUMsQ0FBQyxHQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxHQUFDLENBQUMsQ0FBQyxFQUFDLENBQUMsRUFBRSxFQUFDO1lBQ3BDLElBQUksRUFBRSxHQUFVLENBQUMsQ0FBQztZQUNsQixJQUFJLEVBQUUsR0FBVSxDQUFDLENBQUM7WUFDbEIsSUFBRyxPQUFPLEVBQUM7Z0JBQ1AsRUFBRSxHQUFHLEdBQUcsR0FBQyxDQUFDLENBQUMsR0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUM7Z0JBQ3BCLEVBQUUsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFDLENBQUMsQ0FBQyxHQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO2FBQzFCO2lCQUFJO2dCQUNELEVBQUUsR0FBRyxHQUFHLEdBQUMsQ0FBQyxDQUFDLEdBQUMsQ0FBQyxDQUFDLENBQUM7Z0JBQ2YsRUFBRSxHQUFHLENBQUMsQ0FBQyxHQUFHLEdBQUMsQ0FBQyxDQUFDLEdBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQzthQUNyQjtZQUNELFFBQVEsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDbEIsUUFBUSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQztTQUNyQjtRQUNELElBQUcsT0FBTyxFQUFDO1lBQ1AsT0FBTyxHQUFHLE9BQU8sQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1NBQ2pFO2FBQUk7WUFDRCxPQUFPLEdBQUcsT0FBTyxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsT0FBTyxFQUFFLENBQUMsQ0FBQztZQUM3QyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ2hCLE9BQU8sR0FBRyxPQUFPLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1NBQ3RDO1FBRUQsS0FBSSxJQUFJLENBQUMsR0FBRSxDQUFDLEVBQUMsQ0FBQyxHQUFDLE1BQU0sRUFBQyxDQUFDLEVBQUUsRUFBQztZQUN0QixJQUFJLElBQUksR0FBRyxFQUFFLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUN2QyxJQUFJLENBQUMsWUFBWSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsQ0FBQztZQUNqQyxJQUFJLEVBQUUsR0FBWSxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUM5QyxFQUFFLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNuQixJQUFJLENBQUMsV0FBVyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBQyxJQUFJLENBQUMsQ0FBQztZQUNsQyxFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxDQUFDLEtBQUssQ0FBQyxHQUFHLEdBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBQyxFQUFDLENBQUMsRUFBQyxHQUFHLEVBQUMsRUFBQyxFQUFDLE1BQU0sRUFBQyxFQUFFLENBQUMsTUFBTSxDQUFDLE9BQU8sRUFBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7U0FDbEY7SUFFTCxDQUFDO0lBM0NEO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsV0FBVyxFQUFDLElBQUksRUFBQyxDQUFDO2tEQUNwQjtJQUd0QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLFdBQVcsRUFBQyxPQUFPLEVBQUMsQ0FBQzt3REFDakI7SUFOWCxjQUFjO1FBRGxDLE9BQU87T0FDYSxjQUFjLENBZ0RsQztJQUFELHFCQUFDO0NBaERELEFBZ0RDLENBaEQyQyx5QkFBZSxHQWdEMUQ7a0JBaERvQixjQUFjIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IExldmVsTGlhblhpYW5fMSBmcm9tIFwiLi4vYmFzZS9MZXZlbExpYW5YaWFuXzFcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMZXZlbExpYW5YaWFuMSBleHRlbmRzIExldmVsTGlhblhpYW5fMSB7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSxkaXNwbGF5TmFtZTpcIuaWh+acrFwifSlcbiAgICBsYk5vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSxkaXNwbGF5TmFtZTpcIuaWh+Wtl+eItuiKgueCuVwifSlcbiAgICBsYlBhcmVudE5vZGU6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBiaW5Hb0FuaShudW06bnVtYmVyLHN0cjpzdHJpbmcpe1xuICAgICAgICB0aGlzLmxiUGFyZW50Tm9kZS5kZXN0cm95QWxsQ2hpbGRyZW4oKTtcbiAgICAgICAgdGhpcy5sYlBhcmVudE5vZGUucmVtb3ZlQWxsQ2hpbGRyZW4oKTtcbiAgICAgICAgbGV0IGxlbmd0aCA9IHN0ci5sZW5ndGg7XG4gICAgICAgIGxldCBpc1NpZ2xlOmJvb2xlYW4gPSBsZW5ndGglMiA9PSAwO1xuICAgICAgICBsZXQgcG9zWEFycjpudW1iZXJbXSA9IFtdO1xuICAgICAgICBsZXQgenBvc1hBcnI6bnVtYmVyW10gPSBbXTtcbiAgICAgICAgbGV0IGZwb3NZQXJyOm51bWJlcltdID0gW107XG4gICAgICAgIGZvcihsZXQgaSA9MDtpPE1hdGguZmxvb3IobGVuZ3RoLzIpO2krKyl7XG4gICAgICAgICAgICBsZXQgeng6bnVtYmVyID0gMDtcbiAgICAgICAgICAgIGxldCBmeDpudW1iZXIgPSAwO1xuICAgICAgICAgICAgaWYoaXNTaWdsZSl7XG4gICAgICAgICAgICAgICAgenggPSAxMDAqKGkrMSkgLSA1MDtcbiAgICAgICAgICAgICAgICBmeCA9IC0oMTAwKihpKzEpIC0gNTApO1xuICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgenggPSAxMDAqKGkrMSk7XG4gICAgICAgICAgICAgICAgZnggPSAtKDEwMCooaSsxKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB6cG9zWEFyci5wdXNoKHp4KTtcbiAgICAgICAgICAgIGZwb3NZQXJyLnB1c2goZngpO1xuICAgICAgICB9XG4gICAgICAgIGlmKGlzU2lnbGUpe1xuICAgICAgICAgICAgcG9zWEFyciA9IHBvc1hBcnIuY29uY2F0KGZwb3NZQXJyLnJldmVyc2UoKSkuY29uY2F0KHpwb3NYQXJyKTtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICBwb3NYQXJyID0gcG9zWEFyci5jb25jYXQoZnBvc1lBcnIucmV2ZXJzZSgpKTtcbiAgICAgICAgICAgIHBvc1hBcnIucHVzaCgwKTtcbiAgICAgICAgICAgIHBvc1hBcnIgPSBwb3NYQXJyLmNvbmNhdCh6cG9zWEFycik7XG4gICAgICAgIH1cblxuICAgICAgICBmb3IobGV0IGkgPTA7aTxsZW5ndGg7aSsrKXtcbiAgICAgICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5sYk5vZGUpO1xuICAgICAgICAgICAgdGhpcy5sYlBhcmVudE5vZGUuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICBsZXQgbGI6Y2MuTGFiZWwgPSBub2RlLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgICAgICBsYi5zdHJpbmcgPSBzdHJbaV07XG4gICAgICAgICAgICBub2RlLnNldFBvc2l0aW9uKHBvc1hBcnJbaV0sMTAwMCk7XG4gICAgICAgICAgICBjYy50d2Vlbihub2RlKS5kZWxheSgwLjEqaSkudG8oMC41LHt5OjQwMH0se2Vhc2luZzpjYy5lYXNpbmcuYmFja091dH0pLnN0YXJ0KCk7XG4gICAgICAgIH1cblxuICAgIH1cblxufVxuIl19