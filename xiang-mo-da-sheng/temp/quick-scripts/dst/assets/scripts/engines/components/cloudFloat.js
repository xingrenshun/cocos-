
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/cloudFloat.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '70dfadr/ndMdJZXyjmqdzIw', 'cloudFloat');
// scripts/engines/components/cloudFloat.ts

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
var data_control_1 = require("../libs/data_control");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var cloudFloat = /** @class */ (function (_super) {
    __extends(cloudFloat, _super);
    function cloudFloat() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.minTime = 1;
        _this.maxTime = 3;
        _this.targetYMinDistance = 20;
        _this.targetYMaxDistance = 50;
        _this.initY = 0;
        return _this;
    }
    cloudFloat.prototype.start = function () {
        this.initY = this.node.y;
        this.cloudAni();
    };
    cloudFloat.prototype.cloudAni = function () {
        var _this = this;
        var randTime = data_control_1.default.getRandNumberOfArrayTwo([this.minTime, this.maxTime]);
        var targetY = this.initY + data_control_1.default.getRandNumberOfArrayTwo([this.targetYMinDistance, this.targetYMaxDistance]);
        cc.tween(this.node).to(randTime / 2, { y: targetY }).delay(0.1).to(randTime / 2, { y: this.initY }).delay(0.1).call(function () {
            _this.cloudAni();
        }).start();
    };
    __decorate([
        property({ tooltip: "最短时间" })
    ], cloudFloat.prototype, "minTime", void 0);
    __decorate([
        property({ tooltip: "最长时间" })
    ], cloudFloat.prototype, "maxTime", void 0);
    __decorate([
        property({ tooltip: "对于初始位置Y轴的最短目标距离" })
    ], cloudFloat.prototype, "targetYMinDistance", void 0);
    __decorate([
        property({ tooltip: "对于初始位置Y轴的最长目标距离" })
    ], cloudFloat.prototype, "targetYMaxDistance", void 0);
    cloudFloat = __decorate([
        ccclass
    ], cloudFloat);
    return cloudFloat;
}(cc.Component));
exports.default = cloudFloat;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcY2xvdWRGbG9hdC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxxREFBZ0Q7QUFFMUMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUE2QkM7UUExQkcsYUFBTyxHQUFVLENBQUMsQ0FBQztRQUduQixhQUFPLEdBQVUsQ0FBQyxDQUFDO1FBR25CLHdCQUFrQixHQUFVLEVBQUUsQ0FBQztRQUcvQix3QkFBa0IsR0FBVSxFQUFFLENBQUM7UUFFL0IsV0FBSyxHQUFVLENBQUMsQ0FBQzs7SUFlckIsQ0FBQztJQWJHLDBCQUFLLEdBQUw7UUFDSSxJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDO1FBQ3pCLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNwQixDQUFDO0lBRUQsNkJBQVEsR0FBUjtRQUFBLGlCQU1DO1FBTEcsSUFBSSxRQUFRLEdBQVUsc0JBQVksQ0FBQyx1QkFBdUIsQ0FBQyxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUM7UUFDeEYsSUFBSSxPQUFPLEdBQVUsSUFBSSxDQUFDLEtBQUssR0FBRyxzQkFBWSxDQUFDLHVCQUF1QixDQUFDLENBQUMsSUFBSSxDQUFDLGtCQUFrQixFQUFDLElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDLENBQUM7UUFDMUgsRUFBRSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsRUFBRSxDQUFDLFFBQVEsR0FBRyxDQUFDLEVBQUMsRUFBQyxDQUFDLEVBQUMsT0FBTyxFQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLFFBQVEsR0FBRyxDQUFDLEVBQUMsRUFBQyxDQUFDLEVBQUMsSUFBSSxDQUFDLEtBQUssRUFBQyxDQUFDLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQztZQUN4RyxLQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7UUFDcEIsQ0FBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7SUFDZixDQUFDO0lBeEJEO1FBREMsUUFBUSxDQUFDLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDOytDQUNSO0lBR25CO1FBREMsUUFBUSxDQUFDLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDOytDQUNSO0lBR25CO1FBREMsUUFBUSxDQUFDLEVBQUMsT0FBTyxFQUFDLGlCQUFpQixFQUFDLENBQUM7MERBQ1A7SUFHL0I7UUFEQyxRQUFRLENBQUMsRUFBQyxPQUFPLEVBQUMsaUJBQWlCLEVBQUMsQ0FBQzswREFDUDtJQVpkLFVBQVU7UUFEOUIsT0FBTztPQUNhLFVBQVUsQ0E2QjlCO0lBQUQsaUJBQUM7Q0E3QkQsQUE2QkMsQ0E3QnVDLEVBQUUsQ0FBQyxTQUFTLEdBNkJuRDtrQkE3Qm9CLFVBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi9saWJzL2RhdGFfY29udHJvbFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGNsb3VkRmxvYXQgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHt0b29sdGlwOlwi5pyA55+t5pe26Ze0XCJ9KVxuICAgIG1pblRpbWU6bnVtYmVyID0gMTtcblxuICAgIEBwcm9wZXJ0eSh7dG9vbHRpcDpcIuacgOmVv+aXtumXtFwifSlcbiAgICBtYXhUaW1lOm51bWJlciA9IDM7XG5cbiAgICBAcHJvcGVydHkoe3Rvb2x0aXA6XCLlr7nkuo7liJ3lp4vkvY3nva5Z6L2055qE5pyA55+t55uu5qCH6Led56a7XCJ9KVxuICAgIHRhcmdldFlNaW5EaXN0YW5jZTpudW1iZXIgPSAyMDtcblxuICAgIEBwcm9wZXJ0eSh7dG9vbHRpcDpcIuWvueS6juWIneWni+S9jee9rlnovbTnmoTmnIDplb/nm67moIfot53nprtcIn0pXG4gICAgdGFyZ2V0WU1heERpc3RhbmNlOm51bWJlciA9IDUwO1xuXG4gICAgaW5pdFk6bnVtYmVyID0gMDtcblxuICAgIHN0YXJ0KCl7XG4gICAgICAgIHRoaXMuaW5pdFkgPSB0aGlzLm5vZGUueTtcbiAgICAgICAgdGhpcy5jbG91ZEFuaSgpO1xuICAgIH1cblxuICAgIGNsb3VkQW5pKCl7XG4gICAgICAgIGxldCByYW5kVGltZTpudW1iZXIgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oW3RoaXMubWluVGltZSx0aGlzLm1heFRpbWVdKTtcbiAgICAgICAgbGV0IHRhcmdldFk6bnVtYmVyID0gdGhpcy5pbml0WSArIGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbdGhpcy50YXJnZXRZTWluRGlzdGFuY2UsdGhpcy50YXJnZXRZTWF4RGlzdGFuY2VdKTtcbiAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS50byhyYW5kVGltZSAvIDIse3k6dGFyZ2V0WX0pLmRlbGF5KDAuMSkudG8ocmFuZFRpbWUgLyAyLHt5OnRoaXMuaW5pdFl9KS5kZWxheSgwLjEpLmNhbGwoKCk9PntcbiAgICAgICAgICAgIHRoaXMuY2xvdWRBbmkoKTtcbiAgICAgICAgfSkuc3RhcnQoKTtcbiAgICB9XG5cbn1cbiJdfQ==