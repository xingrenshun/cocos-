
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/o1SceneBundles/hall/test/test.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '0f3a6XzTYNL95w8m8fuuDLM', 'test');
// o1SceneBundles/hall/test/test.ts

"use strict";
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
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
var testConfig_1 = require("./testConfig");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var test = /** @class */ (function (_super) {
    __extends(test, _super);
    function test() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.bgGdi = null;
        _this.gdi = null;
        _this.oneSize = 10;
        _this.nNextTime = 1;
        _this.xyCount = 70;
        _this.falseColor = cc.color();
        _this.trueColor = cc.color();
        // LIFE-CYCLE CALLBACKS:
        // onLoad () {}
        _this.m_ary = [];
        _this.m_currOffspring = 0;
        return _this;
    }
    test.prototype.start = function () {
        this.initGame();
        this.oneOffspring();
        this.schedule(this.onNextStep.bind(this), this.nNextTime);
    };
    test.prototype.initGame = function () {
        //
        for (var i = 0; i < this.xyCount; i++) {
            if (i % 10 == 0) {
                this.bgGdi.lineWidth = 1.5;
            }
            else {
                this.bgGdi.lineWidth = 1;
            }
            this.bgGdi.moveTo(0, i * this.oneSize);
            this.bgGdi.lineTo(this.oneSize * this.xyCount, i * this.oneSize);
            this.bgGdi.moveTo(i * this.oneSize, 0);
            this.bgGdi.lineTo(i * this.oneSize, this.oneSize * this.xyCount);
            this.bgGdi.stroke();
            this.m_ary[i] = [];
            for (var j = 0; j < this.xyCount; j++) {
                this.m_ary[i][j] = false;
                this.showOne(i, j, false);
            }
        }
        this.bgGdi.lineWidth = 1.5;
        this.bgGdi.moveTo(0, this.xyCount * this.oneSize);
        this.bgGdi.lineTo(this.oneSize * this.xyCount, this.xyCount * this.oneSize);
        this.bgGdi.moveTo(this.xyCount * this.oneSize, 0);
        this.bgGdi.lineTo(this.xyCount * this.oneSize, this.oneSize * this.xyCount);
        this.bgGdi.stroke();
        this.gdi.stroke();
        //
    };
    test.prototype.isCanLife = function (i, j, currLife, srcArray) {
        var roundCount = 0;
        for (var x = i - 1; x <= i + 1; x++) {
            for (var y = j - 1; y <= j + 1; y++) {
                if (srcArray[x] && srcArray[x][y]) {
                    if (x == i && y == j)
                        continue;
                    roundCount++;
                }
            }
        }
        if (roundCount == 3)
            return true;
        if (roundCount == 2)
            return currLife;
        return false;
    };
    //第一代
    test.prototype.oneOffspring = function () {
        var xy = Math.floor(this.xyCount / 2);
        var ary = testConfig_1.getRankInit(xy - 40, xy + 20, 50);
        for (var i = 0; i < ary.length; i++) {
            var x = ary[i].i;
            var y = ary[i].j;
            this.m_ary[x][y] = true;
            this.showOne(x, y, true);
        }
        this.gdi.stroke();
        this.m_currOffspring = 1;
    };
    test.prototype.onNextStep = function () {
        var srcArray = JSON.parse(JSON.stringify(this.m_ary));
        for (var i = 0; i < this.xyCount; i++) {
            for (var j = 0; j < this.xyCount; j++) {
                var curLife = this.m_ary[i][j];
                this.m_ary[i][j] = this.isCanLife(i, j, this.m_ary[i][j], srcArray);
                if (curLife != this.m_ary[i][j]) {
                    this.showOne(i, j, this.m_ary[i][j]);
                }
            }
        }
        this.gdi.stroke();
        this.m_currOffspring++;
    };
    test.prototype.showOne = function (i, j, isLife) {
        this.gdi.fillColor = isLife ? this.trueColor : this.falseColor;
        this.gdi.fillRect(i * this.oneSize + 1, j * this.oneSize + 1, this.oneSize - 2, this.oneSize - 2);
    };
    __decorate([
        property(cc.Graphics)
    ], test.prototype, "bgGdi", void 0);
    __decorate([
        property(cc.Graphics)
    ], test.prototype, "gdi", void 0);
    __decorate([
        property()
    ], test.prototype, "oneSize", void 0);
    __decorate([
        property()
    ], test.prototype, "nNextTime", void 0);
    __decorate([
        property()
    ], test.prototype, "xyCount", void 0);
    __decorate([
        property(cc.Color)
    ], test.prototype, "falseColor", void 0);
    __decorate([
        property(cc.Color)
    ], test.prototype, "trueColor", void 0);
    test = __decorate([
        ccclass
    ], test);
    return test;
}(cc.Component));
exports.default = test;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcbzFTY2VuZUJ1bmRsZXNcXGhhbGxcXHRlc3RcXHRlc3QudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9CQUFvQjtBQUNwQix3RUFBd0U7QUFDeEUsbUJBQW1CO0FBQ25CLGtGQUFrRjtBQUNsRiw4QkFBOEI7QUFDOUIsa0ZBQWtGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFbEYsMkNBQW1EO0FBRTdDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQWtDLHdCQUFZO0lBQTlDO1FBQUEscUVBNEdDO1FBekdHLFdBQUssR0FBZ0IsSUFBSSxDQUFDO1FBRTFCLFNBQUcsR0FBZ0IsSUFBSSxDQUFDO1FBRXhCLGFBQU8sR0FBVyxFQUFFLENBQUM7UUFFckIsZUFBUyxHQUFXLENBQUMsQ0FBQztRQUV0QixhQUFPLEdBQVcsRUFBRSxDQUFDO1FBRXJCLGdCQUFVLEdBQWEsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO1FBRWxDLGVBQVMsR0FBYSxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7UUFFakMsd0JBQXdCO1FBRXhCLGVBQWU7UUFFUCxXQUFLLEdBQWdCLEVBQUUsQ0FBQztRQUN4QixxQkFBZSxHQUFXLENBQUMsQ0FBQzs7SUFzRnhDLENBQUM7SUFwRmEsb0JBQUssR0FBZjtRQUNJLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztRQUNoQixJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDcEIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsRUFBRSxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUM7SUFDOUQsQ0FBQztJQUVTLHVCQUFRLEdBQWxCO1FBQ0ksRUFBRTtRQUNGLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ25DLElBQUksQ0FBQyxHQUFHLEVBQUUsSUFBSSxDQUFDLEVBQUU7Z0JBQ2IsSUFBSSxDQUFDLEtBQUssQ0FBQyxTQUFTLEdBQUcsR0FBRyxDQUFDO2FBQzlCO2lCQUFNO2dCQUNILElBQUksQ0FBQyxLQUFLLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQzthQUM1QjtZQUNELElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQ3ZDLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQ2pFLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUMsQ0FBQyxDQUFDO1lBQ3ZDLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQ2pFLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxFQUFFLENBQUM7WUFFcEIsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUM7WUFDbkIsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxFQUFFLEVBQUU7Z0JBQ25DLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsS0FBSyxDQUFDO2dCQUN6QixJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsS0FBSyxDQUFDLENBQUM7YUFDN0I7U0FDSjtRQUNELElBQUksQ0FBQyxLQUFLLENBQUMsU0FBUyxHQUFHLEdBQUcsQ0FBQztRQUMzQixJQUFJLENBQUMsS0FBSyxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDbEQsSUFBSSxDQUFDLEtBQUssQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1FBQzVFLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNsRCxJQUFJLENBQUMsS0FBSyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDNUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxNQUFNLEVBQUUsQ0FBQztRQUNwQixJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBQ2xCLEVBQUU7SUFDTixDQUFDO0lBRVMsd0JBQVMsR0FBbkIsVUFBb0IsQ0FBUyxFQUFFLENBQVMsRUFBRSxRQUFpQixFQUFFLFFBQW9CO1FBQzdFLElBQUksVUFBVSxHQUFHLENBQUMsQ0FBQztRQUNuQixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDakMsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFO2dCQUNqQyxJQUFJLFFBQVEsQ0FBQyxDQUFDLENBQUMsSUFBSSxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUU7b0JBQy9CLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQzt3QkFBRSxTQUFTO29CQUMvQixVQUFVLEVBQUUsQ0FBQztpQkFDaEI7YUFDSjtTQUNKO1FBQ0QsSUFBSSxVQUFVLElBQUksQ0FBQztZQUFFLE9BQU8sSUFBSSxDQUFDO1FBQ2pDLElBQUksVUFBVSxJQUFJLENBQUM7WUFBRSxPQUFPLFFBQVEsQ0FBQztRQUNyQyxPQUFPLEtBQUssQ0FBQztJQUNqQixDQUFDO0lBRUQsS0FBSztJQUNLLDJCQUFZLEdBQXRCO1FBQ0ksSUFBSSxFQUFFLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsT0FBTyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3RDLElBQU0sR0FBRyxHQUFHLHdCQUFXLENBQUMsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQzlDLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxHQUFHLENBQUMsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ2pDLElBQUksQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDakIsSUFBSSxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQTtZQUNoQixJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQztZQUN4QixJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUE7U0FDM0I7UUFDRCxJQUFJLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBQ2xCLElBQUksQ0FBQyxlQUFlLEdBQUcsQ0FBQyxDQUFDO0lBQzdCLENBQUM7SUFFUyx5QkFBVSxHQUFwQjtRQUNJLElBQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQztRQUN4RCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNuQyxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE9BQU8sRUFBRSxDQUFDLEVBQUUsRUFBRTtnQkFDbkMsSUFBSSxPQUFPLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztnQkFDL0IsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxRQUFRLENBQUMsQ0FBQztnQkFDcEUsSUFBSSxPQUFPLElBQUksSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRTtvQkFDN0IsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztpQkFDeEM7YUFDSjtTQUNKO1FBQ0QsSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNLEVBQUUsQ0FBQztRQUNsQixJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7SUFDM0IsQ0FBQztJQUVTLHNCQUFPLEdBQWpCLFVBQWtCLENBQVMsRUFBRSxDQUFTLEVBQUUsTUFBZTtRQUNuRCxJQUFJLENBQUMsR0FBRyxDQUFDLFNBQVMsR0FBRyxNQUFNLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUM7UUFDL0QsSUFBSSxDQUFDLEdBQUcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxPQUFPLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsT0FBTyxHQUFHLENBQUMsRUFBRSxJQUFJLENBQUMsT0FBTyxHQUFHLENBQUMsRUFBRSxJQUFJLENBQUMsT0FBTyxHQUFHLENBQUMsQ0FBQyxDQUFDO0lBQ3RHLENBQUM7SUF4R0Q7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQzt1Q0FDSTtJQUUxQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsUUFBUSxDQUFDO3FDQUNFO0lBRXhCO1FBREMsUUFBUSxFQUFFO3lDQUNVO0lBRXJCO1FBREMsUUFBUSxFQUFFOzJDQUNXO0lBRXRCO1FBREMsUUFBUSxFQUFFO3lDQUNVO0lBRXJCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7NENBQ2U7SUFFbEM7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQzsyQ0FDYztJQWZoQixJQUFJO1FBRHhCLE9BQU87T0FDYSxJQUFJLENBNEd4QjtJQUFELFdBQUM7Q0E1R0QsQUE0R0MsQ0E1R2lDLEVBQUUsQ0FBQyxTQUFTLEdBNEc3QztrQkE1R29CLElBQUkiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBMZWFybiBUeXBlU2NyaXB0OlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvdHlwZXNjcmlwdC5odG1sXG4vLyBMZWFybiBBdHRyaWJ1dGU6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy9yZWZlcmVuY2UvYXR0cmlidXRlcy5odG1sXG4vLyBMZWFybiBsaWZlLWN5Y2xlIGNhbGxiYWNrczpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL2xpZmUtY3ljbGUtY2FsbGJhY2tzLmh0bWxcblxuaW1wb3J0IHtnZXRJbml0cywgZ2V0UmFua0luaXR9IGZyb20gXCIuL3Rlc3RDb25maWdcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyB0ZXN0IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIEBwcm9wZXJ0eShjYy5HcmFwaGljcylcbiAgICBiZ0dkaTogY2MuR3JhcGhpY3MgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5HcmFwaGljcylcbiAgICBnZGk6IGNjLkdyYXBoaWNzID0gbnVsbDtcbiAgICBAcHJvcGVydHkoKVxuICAgIG9uZVNpemU6IG51bWJlciA9IDEwO1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgbk5leHRUaW1lOiBudW1iZXIgPSAxO1xuICAgIEBwcm9wZXJ0eSgpXG4gICAgeHlDb3VudDogbnVtYmVyID0gNzA7XG4gICAgQHByb3BlcnR5KGNjLkNvbG9yKVxuICAgIGZhbHNlQ29sb3I6IGNjLkNvbG9yID0gY2MuY29sb3IoKTtcbiAgICBAcHJvcGVydHkoY2MuQ29sb3IpXG4gICAgdHJ1ZUNvbG9yOiBjYy5Db2xvciA9IGNjLmNvbG9yKCk7XG5cbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcblxuICAgIC8vIG9uTG9hZCAoKSB7fVxuXG4gICAgcHJpdmF0ZSBtX2FyeTogYm9vbGVhbltdW10gPSBbXTtcbiAgICBwcml2YXRlIG1fY3Vyck9mZnNwcmluZzogbnVtYmVyID0gMDtcblxuICAgIHByb3RlY3RlZCBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5pbml0R2FtZSgpO1xuICAgICAgICB0aGlzLm9uZU9mZnNwcmluZygpO1xuICAgICAgICB0aGlzLnNjaGVkdWxlKHRoaXMub25OZXh0U3RlcC5iaW5kKHRoaXMpLCB0aGlzLm5OZXh0VGltZSk7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGluaXRHYW1lKCkge1xuICAgICAgICAvL1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMueHlDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAoaSAlIDEwID09IDApIHtcbiAgICAgICAgICAgICAgICB0aGlzLmJnR2RpLmxpbmVXaWR0aCA9IDEuNTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5iZ0dkaS5saW5lV2lkdGggPSAxO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5iZ0dkaS5tb3ZlVG8oMCwgaSAqIHRoaXMub25lU2l6ZSk7XG4gICAgICAgICAgICB0aGlzLmJnR2RpLmxpbmVUbyh0aGlzLm9uZVNpemUgKiB0aGlzLnh5Q291bnQsIGkgKiB0aGlzLm9uZVNpemUpO1xuICAgICAgICAgICAgdGhpcy5iZ0dkaS5tb3ZlVG8oaSAqIHRoaXMub25lU2l6ZSwgMCk7XG4gICAgICAgICAgICB0aGlzLmJnR2RpLmxpbmVUbyhpICogdGhpcy5vbmVTaXplLCB0aGlzLm9uZVNpemUgKiB0aGlzLnh5Q291bnQpO1xuICAgICAgICAgICAgdGhpcy5iZ0dkaS5zdHJva2UoKTtcblxuICAgICAgICAgICAgdGhpcy5tX2FyeVtpXSA9IFtdO1xuICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCB0aGlzLnh5Q291bnQ7IGorKykge1xuICAgICAgICAgICAgICAgIHRoaXMubV9hcnlbaV1bal0gPSBmYWxzZTtcbiAgICAgICAgICAgICAgICB0aGlzLnNob3dPbmUoaSwgaiwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuYmdHZGkubGluZVdpZHRoID0gMS41O1xuICAgICAgICB0aGlzLmJnR2RpLm1vdmVUbygwLCB0aGlzLnh5Q291bnQgKiB0aGlzLm9uZVNpemUpO1xuICAgICAgICB0aGlzLmJnR2RpLmxpbmVUbyh0aGlzLm9uZVNpemUgKiB0aGlzLnh5Q291bnQsIHRoaXMueHlDb3VudCAqIHRoaXMub25lU2l6ZSk7XG4gICAgICAgIHRoaXMuYmdHZGkubW92ZVRvKHRoaXMueHlDb3VudCAqIHRoaXMub25lU2l6ZSwgMCk7XG4gICAgICAgIHRoaXMuYmdHZGkubGluZVRvKHRoaXMueHlDb3VudCAqIHRoaXMub25lU2l6ZSwgdGhpcy5vbmVTaXplICogdGhpcy54eUNvdW50KTtcbiAgICAgICAgdGhpcy5iZ0dkaS5zdHJva2UoKTtcbiAgICAgICAgdGhpcy5nZGkuc3Ryb2tlKCk7XG4gICAgICAgIC8vXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIGlzQ2FuTGlmZShpOiBudW1iZXIsIGo6IG51bWJlciwgY3VyckxpZmU6IGJvb2xlYW4sIHNyY0FycmF5OiBudW1iZXJbXVtdKTogYm9vbGVhbiB7XG4gICAgICAgIGxldCByb3VuZENvdW50ID0gMDtcbiAgICAgICAgZm9yIChsZXQgeCA9IGkgLSAxOyB4IDw9IGkgKyAxOyB4KyspIHtcbiAgICAgICAgICAgIGZvciAobGV0IHkgPSBqIC0gMTsgeSA8PSBqICsgMTsgeSsrKSB7XG4gICAgICAgICAgICAgICAgaWYgKHNyY0FycmF5W3hdICYmIHNyY0FycmF5W3hdW3ldKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh4ID09IGkgJiYgeSA9PSBqKSBjb250aW51ZTtcbiAgICAgICAgICAgICAgICAgICAgcm91bmRDb3VudCsrO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAocm91bmRDb3VudCA9PSAzKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgaWYgKHJvdW5kQ291bnQgPT0gMikgcmV0dXJuIGN1cnJMaWZlO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgLy/nrKzkuIDku6NcbiAgICBwcm90ZWN0ZWQgb25lT2Zmc3ByaW5nKCkge1xuICAgICAgICBsZXQgeHkgPSBNYXRoLmZsb29yKHRoaXMueHlDb3VudCAvIDIpO1xuICAgICAgICBjb25zdCBhcnkgPSBnZXRSYW5rSW5pdCh4eSAtIDQwLCB4eSArIDIwLCA1MCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYXJ5Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgeCA9IGFyeVtpXS5pO1xuICAgICAgICAgICAgbGV0IHkgPSBhcnlbaV0ualxuICAgICAgICAgICAgdGhpcy5tX2FyeVt4XVt5XSA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnNob3dPbmUoeCwgeSwgdHJ1ZSlcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmdkaS5zdHJva2UoKTtcbiAgICAgICAgdGhpcy5tX2N1cnJPZmZzcHJpbmcgPSAxO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvbk5leHRTdGVwKCkge1xuICAgICAgICBjb25zdCBzcmNBcnJheSA9IEpTT04ucGFyc2UoSlNPTi5zdHJpbmdpZnkodGhpcy5tX2FyeSkpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMueHlDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHRoaXMueHlDb3VudDsgaisrKSB7XG4gICAgICAgICAgICAgICAgbGV0IGN1ckxpZmUgPSB0aGlzLm1fYXJ5W2ldW2pdO1xuICAgICAgICAgICAgICAgIHRoaXMubV9hcnlbaV1bal0gPSB0aGlzLmlzQ2FuTGlmZShpLCBqLCB0aGlzLm1fYXJ5W2ldW2pdLCBzcmNBcnJheSk7XG4gICAgICAgICAgICAgICAgaWYgKGN1ckxpZmUgIT0gdGhpcy5tX2FyeVtpXVtqXSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnNob3dPbmUoaSwgaiwgdGhpcy5tX2FyeVtpXVtqXSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuZ2RpLnN0cm9rZSgpO1xuICAgICAgICB0aGlzLm1fY3Vyck9mZnNwcmluZysrO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBzaG93T25lKGk6IG51bWJlciwgajogbnVtYmVyLCBpc0xpZmU6IGJvb2xlYW4pIHtcbiAgICAgICAgdGhpcy5nZGkuZmlsbENvbG9yID0gaXNMaWZlID8gdGhpcy50cnVlQ29sb3IgOiB0aGlzLmZhbHNlQ29sb3I7XG4gICAgICAgIHRoaXMuZ2RpLmZpbGxSZWN0KGkgKiB0aGlzLm9uZVNpemUgKyAxLCBqICogdGhpcy5vbmVTaXplICsgMSwgdGhpcy5vbmVTaXplIC0gMiwgdGhpcy5vbmVTaXplIC0gMik7XG4gICAgfVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==