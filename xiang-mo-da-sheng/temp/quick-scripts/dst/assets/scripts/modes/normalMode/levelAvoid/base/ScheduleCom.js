
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelAvoid/base/ScheduleCom.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'dd9bfNz9UJB3bCBu1vWod7X', 'ScheduleCom');
// scripts/modes/normalMode/levelAvoid/base/ScheduleCom.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScheduleCom = void 0;
/**定时触发组件 */
var ScheduleCom = /** @class */ (function () {
    function ScheduleCom() {
        this.funcs = [];
        this.isCreal = false;
    }
    ScheduleCom.prototype.update = function (dt) {
        if (this.isCreal) {
            this.funcs = [];
            this.isCreal = false;
            return;
        }
        if (this.funcs.length == 0)
            return;
        var temp = [];
        for (var i = 0; i < this.funcs.length; i++) {
            var element = this.funcs[i];
            if (element.isPause) {
                temp.push(element);
                continue;
            }
            if (element.nowTime <= 0) {
                element.cb();
                if (element.count <= -1) {
                    element.nowTime = element.interval;
                    temp.push(element);
                    continue;
                }
                element.count--;
                if (element.count > 0) {
                    element.nowTime = element.interval;
                    temp.push(element);
                }
            }
            else {
                temp.push(element);
            }
            element.nowTime -= dt;
        }
        this.funcs = temp;
    };
    ScheduleCom.prototype.add = function (cb, interval, count) {
        var temp = {
            cb: cb,
            interval: interval,
            nowTime: interval,
            count: (count) ? count : -1,
            isPause: false
        };
        this.funcs.push(temp);
        return temp;
    };
    ScheduleCom.prototype.clearAll = function () {
        this.funcs = [];
        this.isCreal = true;
    };
    return ScheduleCom;
}());
exports.ScheduleCom = ScheduleCom;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsQXZvaWRcXGJhc2VcXFNjaGVkdWxlQ29tLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVBLFlBQVk7QUFDWjtJQUFBO1FBQ0ksVUFBSyxHQUF5RixFQUFFLENBQUM7UUFDekYsWUFBTyxHQUFZLEtBQUssQ0FBQztJQXFEckMsQ0FBQztJQW5ERyw0QkFBTSxHQUFOLFVBQU8sRUFBVTtRQUNiLElBQUksSUFBSSxDQUFDLE9BQU8sRUFBRTtZQUNkLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDO1lBQ2hCLElBQUksQ0FBQyxPQUFPLEdBQUcsS0FBSyxDQUFDO1lBQ3JCLE9BQU87U0FDVjtRQUNELElBQUksSUFBSSxDQUFDLEtBQUssQ0FBQyxNQUFNLElBQUksQ0FBQztZQUFFLE9BQU87UUFDbkMsSUFBSSxJQUFJLEdBQUcsRUFBRSxDQUFBO1FBQ2IsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ3hDLElBQUksT0FBTyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDNUIsSUFBRyxPQUFPLENBQUMsT0FBTyxFQUFDO2dCQUNmLElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUM7Z0JBQ25CLFNBQVM7YUFDWjtZQUNELElBQUksT0FBTyxDQUFDLE9BQU8sSUFBSSxDQUFDLEVBQUU7Z0JBQ3RCLE9BQU8sQ0FBQyxFQUFFLEVBQUUsQ0FBQztnQkFDYixJQUFJLE9BQU8sQ0FBQyxLQUFLLElBQUksQ0FBQyxDQUFDLEVBQUU7b0JBQ3JCLE9BQU8sQ0FBQyxPQUFPLEdBQUcsT0FBTyxDQUFDLFFBQVEsQ0FBQTtvQkFDbEMsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztvQkFDbkIsU0FBUztpQkFDWjtnQkFDRCxPQUFPLENBQUMsS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLElBQUksT0FBTyxDQUFDLEtBQUssR0FBRyxDQUFDLEVBQUU7b0JBQ25CLE9BQU8sQ0FBQyxPQUFPLEdBQUcsT0FBTyxDQUFDLFFBQVEsQ0FBQTtvQkFDbEMsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztpQkFDdEI7YUFDSjtpQkFBTTtnQkFDSCxJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDO2FBQ3RCO1lBQ0QsT0FBTyxDQUFDLE9BQU8sSUFBSSxFQUFFLENBQUM7U0FDekI7UUFDRCxJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQTtJQUNyQixDQUFDO0lBRUQseUJBQUcsR0FBSCxVQUFJLEVBQVksRUFBRSxRQUFnQixFQUFFLEtBQWM7UUFDOUMsSUFBSSxJQUFJLEdBQUc7WUFDUCxFQUFFLElBQUE7WUFDRixRQUFRLFVBQUE7WUFDUixPQUFPLEVBQUUsUUFBUTtZQUNqQixLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDM0IsT0FBTyxFQUFDLEtBQUs7U0FDaEIsQ0FBQTtRQUNELElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFBO1FBRXJCLE9BQU8sSUFBSSxDQUFBO0lBQ2YsQ0FBQztJQUVELDhCQUFRLEdBQVI7UUFDSSxJQUFJLENBQUMsS0FBSyxHQUFHLEVBQUUsQ0FBQztRQUNoQixJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztJQUN4QixDQUFDO0lBQ0wsa0JBQUM7QUFBRCxDQXZEQSxBQXVEQyxJQUFBO0FBdkRZLGtDQUFXIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiXG5cbi8qKuWumuaXtuinpuWPkee7hOS7tiAqL1xuZXhwb3J0IGNsYXNzIFNjaGVkdWxlQ29tIHtcbiAgICBmdW5jczogeyBjYjogKCk9PnZvaWQsIGludGVydmFsOiBudW1iZXIsIGNvdW50OiBudW1iZXIsIG5vd1RpbWU6IG51bWJlciAsaXNQYXVzZTpib29sZWFufVtdID0gW107XG4gICAgcHJpdmF0ZSBpc0NyZWFsOiBib29sZWFuID0gZmFsc2U7XG5cbiAgICB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBpZiAodGhpcy5pc0NyZWFsKSB7XG4gICAgICAgICAgICB0aGlzLmZ1bmNzID0gW107XG4gICAgICAgICAgICB0aGlzLmlzQ3JlYWwgPSBmYWxzZTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5mdW5jcy5sZW5ndGggPT0gMCkgcmV0dXJuO1xuICAgICAgICBsZXQgdGVtcCA9IFtdXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5mdW5jcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgbGV0IGVsZW1lbnQgPSB0aGlzLmZ1bmNzW2ldO1xuICAgICAgICAgICAgaWYoZWxlbWVudC5pc1BhdXNlKXtcbiAgICAgICAgICAgICAgICB0ZW1wLnB1c2goZWxlbWVudCk7XG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoZWxlbWVudC5ub3dUaW1lIDw9IDApIHtcbiAgICAgICAgICAgICAgICBlbGVtZW50LmNiKCk7XG4gICAgICAgICAgICAgICAgaWYgKGVsZW1lbnQuY291bnQgPD0gLTEpIHtcbiAgICAgICAgICAgICAgICAgICAgZWxlbWVudC5ub3dUaW1lID0gZWxlbWVudC5pbnRlcnZhbFxuICAgICAgICAgICAgICAgICAgICB0ZW1wLnB1c2goZWxlbWVudCk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbGVtZW50LmNvdW50LS07XG4gICAgICAgICAgICAgICAgaWYgKGVsZW1lbnQuY291bnQgPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIGVsZW1lbnQubm93VGltZSA9IGVsZW1lbnQuaW50ZXJ2YWxcbiAgICAgICAgICAgICAgICAgICAgdGVtcC5wdXNoKGVsZW1lbnQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGVtcC5wdXNoKGVsZW1lbnQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxlbWVudC5ub3dUaW1lIC09IGR0O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZnVuY3MgPSB0ZW1wXG4gICAgfVxuXG4gICAgYWRkKGNiOiAoKT0+dm9pZCwgaW50ZXJ2YWw6IG51bWJlciwgY291bnQ/OiBudW1iZXIpIHtcbiAgICAgICAgbGV0IHRlbXAgPSB7XG4gICAgICAgICAgICBjYixcbiAgICAgICAgICAgIGludGVydmFsLFxuICAgICAgICAgICAgbm93VGltZTogaW50ZXJ2YWwsXG4gICAgICAgICAgICBjb3VudDogKGNvdW50KSA/IGNvdW50IDogLTEsXG4gICAgICAgICAgICBpc1BhdXNlOmZhbHNlXG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5mdW5jcy5wdXNoKHRlbXApXG5cbiAgICAgICAgcmV0dXJuIHRlbXBcbiAgICB9XG5cbiAgICBjbGVhckFsbCgpIHtcbiAgICAgICAgdGhpcy5mdW5jcyA9IFtdO1xuICAgICAgICB0aGlzLmlzQ3JlYWwgPSB0cnVlO1xuICAgIH1cbn1cblxuIl19