
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/res/shouShi_database.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3067fH2FPhLBocVX+5UDOdn', 'shouShi_database');
// scripts/res/shouShi_database.ts

"use strict";
/**
 *
 * */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLICK_MIN_PIXEL = void 0;
var skill_map_pos_json_1 = require("./skill_map_pos_json");
exports.CLICK_MIN_PIXEL = 20;
var shouShiDataBase = /** @class */ (function () {
    function shouShiDataBase() {
    }
    shouShiDataBase.getCalcSkillIdOfMap = function (poss) {
        //
        console.log(this.getAllMap(), "this.getAllMap()");
        var matchArray = [];
        for (var _i = 0, _a = this.getAllMap(); _i < _a.length; _i++) {
            var map = _a[_i];
            var match = this.analysisMapAndPossMatch(map, poss);
            matchArray.push({ id: map.id, match: match });
        }
        //按匹配度排序
        matchArray.sort(function (left, right) {
            return right.match - left.match;
        });
        console.log('排序后', matchArray);
        return matchArray[0].id;
    };
    shouShiDataBase.getAllMap = function () {
        if (this.allMap == null || this.allMap.length <= 0) {
            this.initMap();
        }
        return this.allMap;
    };
    shouShiDataBase.getMapOfId = function (id) {
        for (var _i = 0, _a = this.getAllMap(); _i < _a.length; _i++) {
            var map = _a[_i];
            if (map.id == id) {
                return map;
            }
        }
        return null;
    };
    /**
     * 此处可提前调用来初始化 如不提前初始化，请勿在内部直接调用 this.allMap, 而是调用 this.getAllMap()来访问 this.allMap;
     * */
    shouShiDataBase.initMap = function () {
        var count = 0;
        this.allMap = [];
        for (var id in skill_map_pos_json_1.default) {
            //
            this.allMap.push({
                id: id,
                i: count++,
                name: '',
                pos: skill_map_pos_json_1.default[id]
            });
        }
    };
    /**
     * 对齐点集
     * @param poss 源点集
     * @param length 对齐长度
     * @return 目标点集
     * */
    shouShiDataBase.alignmentPointSet = function (poss, length) {
        var rtPoints = [];
        //
        var addPointCount = length - poss.length;
        var scalePoint = addPointCount / poss.length;
        //需要添加才能对齐
        if (addPointCount > 0) {
            var needAdd = 0;
            //最后一个不动
            for (var i = 0; i < poss.length - 1; i++) {
                var curPos = poss[i];
                var nextPos = poss[i + 1];
                //源坐标先放入
                rtPoints.push({ x: curPos.x, y: curPos.y });
                //
                needAdd += scalePoint;
                //至少需要添加一个
                if (needAdd > 1) {
                    //取整数
                    var IntNeedAdd = Math.floor(needAdd);
                    //坐标差
                    var posLess = { x: nextPos.x - curPos.x, y: nextPos.y - curPos.y };
                    //插入n个 就分n+1段
                    var splitNum = IntNeedAdd + 1;
                    var scaleNum = 1 / splitNum;
                    //每一段的坐标偏移
                    var posScaleAdd = { x: posLess.x * scaleNum, y: posLess.y * scaleNum };
                    //
                    for (var i_1 = 0; i_1 < IntNeedAdd; i_1++) {
                        var x = posScaleAdd.x + posScaleAdd.x * i_1;
                        var y = posScaleAdd.y + posScaleAdd.y * i_1;
                        rtPoints.push({ x: curPos.x + x, y: curPos.y + y });
                    }
                    //添加完成 去掉整数
                    needAdd -= IntNeedAdd;
                }
            }
        }
        else if (addPointCount < 0) { //减少
            var needLess = 0;
            var lessPointCount = -addPointCount;
            var lessScalePoint = lessPointCount / length;
            for (var i = 0; i < poss.length - lessScalePoint; i++) {
                var currPos = poss[i];
                needLess += lessScalePoint;
                rtPoints.push({ x: currPos.x, y: currPos.y });
                while (needLess > 1) {
                    //跳过
                    i++;
                    //
                    needLess--;
                }
            }
            var lastPoint = poss[poss.length - 1];
            rtPoints.push({ x: lastPoint.x, y: lastPoint.y });
        }
        else { //已经对齐了
            for (var _i = 0, poss_1 = poss; _i < poss_1.length; _i++) {
                var pot = poss_1[_i];
                rtPoints.push({ x: pot.x, y: pot.y });
            }
        }
        //
        return rtPoints;
    };
    shouShiDataBase.isClick = function (poss) {
        var maxDistance = 0;
        var firstPos = poss[0];
        for (var _i = 0, poss_2 = poss; _i < poss_2.length; _i++) {
            var pot = poss_2[_i];
            var distance = pot.sub(firstPos).mag();
            maxDistance = Math.max(distance, maxDistance);
        }
        return maxDistance <= exports.CLICK_MIN_PIXEL;
    };
    /**
     * 分析镜像和坐标集的匹配度 [0,1]
     * @param map 映射镜像
     * @param poss 有序坐标集合
     * @return 匹配度百分比 0:完全不匹配 1:完全匹配 0.5:50%匹配
     * */
    shouShiDataBase.analysisMapAndPossMatch = function (map, poss) {
        //
        var o1Poss = this.alignmentPointSet(poss, map.pos.length);
        //开始分析
        var currMatchCount = 0;
        var currMatchSum = 0;
        //
        for (var i = 0; i < o1Poss.length - 1 && i < map.pos.length - 1; i++) {
            var currSkillPos = map.pos[i];
            var currCommandPos = o1Poss[i];
            var nextSkillPos = map.pos[i + 1];
            var nextCommandPos = o1Poss[i + 1];
            var skillRelations = this.getTwoPointRelations(currSkillPos, nextSkillPos);
            var commandRelations = this.getTwoPointRelations(currCommandPos, nextCommandPos);
            // console.log(`${map.name}角度--------------------`);
            // console.log(`${map.name}镜像角度`, skillRelations, currSkillPos, nextSkillPos);
            // console.log(`${map.name}指令角度`, commandRelations, currCommandPos, nextCommandPos);
            var currMatch = this.getRelationsMatchNumber(skillRelations, commandRelations);
            // console.log(i, '匹配度', currMatch);
            currMatchSum += currMatch;
            currMatchCount++;
        }
        var averageMatch = currMatchSum / currMatchCount;
        // console.log('总匹配度', averageMatch);
        return averageMatch;
    };
    /**
     * 比较相对关系
     * @param relationsPot1 角度1
     * @param relationsPot2 角度2
     * */
    shouShiDataBase.getRelationsMatchNumber = function (relationsPot1, relationsPot2) {
        var absAngle = Math.abs(relationsPot2 - relationsPot1);
        if (absAngle > 180)
            absAngle = 360 - absAngle;
        var match = (180 - absAngle) / 180;
        return match;
    };
    /**
     * 获取两点相对关系 角度
     * @return 角度
     * */
    shouShiDataBase.getTwoPointRelations = function (firstPot, nextPot) {
        var lp = cc.v2(firstPot.x, firstPot.y);
        var rp = cc.v2(nextPot.x, nextPot.y);
        var pot = rp.sub(lp);
        pot = this.clearZero(pot);
        var potXY0 = cc.v2(Math.abs(pot.x), 0.00001);
        var radian = potXY0.signAngle(pot);
        // console.log('下角度', pot, radian);
        //
        return this.radianToAngle(radian);
    };
    shouShiDataBase.clearZero = function (v2) {
        if (v2.x == 0) {
            v2.x = 0.001;
        }
        if (v2.y == 0) {
            v2.y = 0.001;
        }
        return v2;
    };
    //弧度转角度
    shouShiDataBase.radianToAngle = function (radian) {
        return radian * 180 / Math.PI;
    };
    //角度转弧度
    shouShiDataBase.angleTorDian = function (angle) {
        return angle * Math.PI / 180;
    };
    shouShiDataBase.allMap = [];
    return shouShiDataBase;
}());
exports.default = shouShiDataBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xccmVzXFxzaG91U2hpX2RhdGFiYXNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7S0FFSzs7O0FBRUwsMkRBQWlEO0FBd0JwQyxRQUFBLGVBQWUsR0FBVyxFQUFFLENBQUM7QUFFMUM7SUFBQTtJQXFOQSxDQUFDO0lBbk5VLG1DQUFtQixHQUExQixVQUEyQixJQUFlO1FBQ3RDLEVBQUU7UUFDRixPQUFPLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsRUFBQyxrQkFBa0IsQ0FBQyxDQUFBO1FBQ2hELElBQUksVUFBVSxHQUFrQixFQUFFLENBQUM7UUFDbkMsS0FBZ0IsVUFBZ0IsRUFBaEIsS0FBQSxJQUFJLENBQUMsU0FBUyxFQUFFLEVBQWhCLGNBQWdCLEVBQWhCLElBQWdCLEVBQUU7WUFBN0IsSUFBSSxHQUFHLFNBQUE7WUFDUixJQUFJLEtBQUssR0FBRyxJQUFJLENBQUMsdUJBQXVCLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDO1lBQ3BELFVBQVUsQ0FBQyxJQUFJLENBQUMsRUFBQyxFQUFFLEVBQUUsR0FBRyxDQUFDLEVBQUUsRUFBRSxLQUFLLE9BQUEsRUFBQyxDQUFDLENBQUM7U0FDeEM7UUFDRCxRQUFRO1FBQ1IsVUFBVSxDQUFDLElBQUksQ0FBQyxVQUFDLElBQWlCLEVBQUUsS0FBa0I7WUFDbEQsT0FBTyxLQUFLLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUM7UUFDcEMsQ0FBQyxDQUFDLENBQUM7UUFDSCxPQUFPLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBRSxVQUFVLENBQUMsQ0FBQztRQUMvQixPQUFPLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7SUFDNUIsQ0FBQztJQUVNLHlCQUFTLEdBQWhCO1FBQ0ksSUFBSSxJQUFJLENBQUMsTUFBTSxJQUFJLElBQUksSUFBSSxJQUFJLENBQUMsTUFBTSxDQUFDLE1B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LENBQUMsSUFBSSxDQUFDLEVBQUU7WUFDWCxFQUFFLENBQUMsQ0FBQyxHQUFHLEtBQUssQ0FBQztTQUNoQjtRQUNELE9BQU8sRUFBRSxDQUFDO0lBQ2QsQ0FBQztJQUVELE9BQU87SUFDUSw2QkFBYSxHQUE1QixVQUE2QixNQUFjO1FBQ3ZDLE9BQU8sTUFBTSxHQUFHLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDO0lBQ2xDLENBQUM7SUFFRCxPQUFPO0lBQ1EsNEJBQVksR0FBM0IsVUFBNEIsS0FBYTtRQUNyQyxPQUFPLEtBQUssR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztJQUNqQyxDQUFDO0lBaktjLHNCQUFNLEdBQWtCLEVBQUUsQ0FBQztJQWtLOUMsc0JBQUM7Q0FyTkQsQUFxTkMsSUFBQTtrQkFyTm9CLGVBQWUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqXG4gKiAqL1xuXG5pbXBvcnQgU0tJTExfTUFQX1BPUyBmcm9tIFwiLi9za2lsbF9tYXBfcG9zX2pzb25cIjtcblxuZXhwb3J0IGludGVyZmFjZSBvMVBvaW50IHtcbiAgICB4OiBudW1iZXI7XG4gICAgeTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIHNob3VTaGlJdGVtIHtcbiAgICAvL0lEXG4gICAgaWQ6IHN0cmluZztcbiAgICAvL+WdkOagh+aVsOe7hFxuICAgIHBvczogbzFQb2ludFtdO1xuICAgIC8v5ZCN56ewXG4gICAgbmFtZT86IHN0cmluZztcbiAgICAvL+WKqOaAgea4uOagh1xuICAgIGk6IG51bWJlcjtcbn1cblxuLy/ljLnphY3luqZcbmV4cG9ydCBpbnRlcmZhY2UgbWF0Y2hJZEl0ZW0ge1xuICAgIGlkOiBzdHJpbmc7XG4gICAgbWF0Y2g6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IENMSUNLX01JTl9QSVhFTDogbnVtYmVyID0gMjA7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIHNob3VTaGlEYXRhQmFzZSB7XG5cbiAgICBzdGF0aWMgZ2V0Q2FsY1NraWxsSWRPZk1hcChwb3NzOiBjYy5WZWMyW10pOiBzdHJpbmcge1xuICAgICAgICAvL1xuICAgICAgICBjb25zb2xlLmxvZyh0aGlzLmdldEFsbE1hcCgpLFwidGhpcy5nZXRBbGxNYXAoKVwiKVxuICAgICAgICBsZXQgbWF0Y2hBcnJheTogbWF0Y2hJZEl0ZW1bXSA9IFtdO1xuICAgICAgICBmb3IgKGxldCBtYXAgb2YgdGhpcy5nZXRBbGxNYXAoKSkge1xuICAgICAgICAgICAgbGV0IG1hdGNoID0gdGhpcy5hbmFseXNpc01hcEFuZFBvc3NNYXRjaChtYXAsIHBvc3MpO1xuICAgICAgICAgICAgbWF0Y2hBcnJheS5wdXNoKHtpZDogbWFwLmlkLCBtYXRjaH0pO1xuICAgICAgICB9XG4gICAgICAgIC8v5oyJ5Yy56YWN5bqm5o6S5bqPXG4gICAgICAgIG1hdGNoQXJyYXkuc29ydCgobGVmdDogbWF0Y2hJZEl0ZW0sIHJpZ2h0OiBtYXRjaElkSXRlbSkgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIHJpZ2h0Lm1hdGNoIC0gbGVmdC5tYXRjaDtcbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnNvbGUubG9nKCfmjpLluo/lkI4nLCBtYXRjaEFycmF5KTtcbiAgICAgICAgcmV0dXJuIG1hdGNoQXJyYXlbMF0uaWQ7XG4gICAgfVxuXG4gICAgc3RhdGljIGdldEFsbE1hcCgpIHtcbiAgICAgICAgaWYgKHRoaXMuYWxsTWFwID09IG51bGwgfHwgdGhpcy5hbGxNYXAubGVuZ3RoIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuaW5pdE1hcCgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLmFsbE1hcDtcbiAgICB9XG5cbiAgICBzdGF0aWMgZ2V0TWFwT2ZJZChpZDogc3RyaW5nKSB7XG4gICAgICAgIGZvciAobGV0IG1hcCBvZiB0aGlzLmdldEFsbE1hcCgpKSB7XG4gICAgICAgICAgICBpZiAobWFwLmlkID09IGlkKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG1hcDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmraTlpITlj6/mj5DliY3osIPnlKjmnaXliJ3lp4vljJYg5aaC5LiN5o+Q5YmN5Yid5aeL5YyW77yM6K+35Yu/5Zyo5YaF6YOo55u05o6l6LCD55SoIHRoaXMuYWxsTWFwLCDogIzmmK/osIPnlKggdGhpcy5nZXRBbGxNYXAoKeadpeiuv+mXriB0aGlzLmFsbE1hcDtcbiAgICAgKiAqL1xuICAgIHN0YXRpYyBpbml0TWFwKCkge1xuICAgICAgICBsZXQgY291bnQgPSAwO1xuICAgICAgICB0aGlzLmFsbE1hcCA9IFtdXG4gICAgICAgIGZvciAobGV0IGlkIGluIFNLSUxMX01BUF9QT1MpIHtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICB0aGlzLmFsbE1hcC5wdXNoKHtcbiAgICAgICAgICAgICAgICBpZCxcbiAgICAgICAgICAgICAgICBpOiBjb3VudCsrLFxuICAgICAgICAgICAgICAgIG5hbWU6ICcnLFxuICAgICAgICAgICAgICAgIHBvczogU0tJTExfTUFQX1BPU1tpZF1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzdGF0aWMgYWxsTWFwOiBzaG91U2hpSXRlbVtdID0gW107XG5cbiAgICAvKipcbiAgICAgKiDlr7npvZDngrnpm4ZcbiAgICAgKiBAcGFyYW0gcG9zcyDmupDngrnpm4ZcbiAgICAgKiBAcGFyYW0gbGVuZ3RoIOWvuem9kOmVv+W6plxuICAgICAqIEByZXR1cm4g55uu5qCH54K56ZuGXG4gICAgICogKi9cbiAgICBwcml2YXRlIHN0YXRpYyBhbGlnbm1lbnRQb2ludFNldChwb3NzOiBjYy5WZWMyW10sIGxlbmd0aDogbnVtYmVyKTogbzFQb2ludFtdIHtcbiAgICAgICAgbGV0IHJ0UG9pbnRzOiBvMVBvaW50W10gPSBbXTtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IGFkZFBvaW50Q291bnQgPSBsZW5ndGggLSBwb3NzLmxlbmd0aDtcbiAgICAgICAgbGV0IHNjYWxlUG9pbnQgPSBhZGRQb2ludENvdW50IC8gcG9zcy5sZW5ndGg7XG4gICAgICAgIC8v6ZyA6KaB5re75Yqg5omN6IO95a+56b2QXG4gICAgICAgIGlmIChhZGRQb2ludENvdW50ID4gMCkge1xuICAgICAgICAgICAgbGV0IG5lZWRBZGQgPSAwO1xuICAgICAgICAgICAgLy/mnIDlkI7kuIDkuKrkuI3liqhcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcG9zcy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgICAgICAgICAgICBsZXQgY3VyUG9zID0gcG9zc1tpXTtcbiAgICAgICAgICAgICAgICBsZXQgbmV4dFBvcyA9IHBvc3NbaSArIDFdO1xuICAgICAgICAgICAgICAgIC8v5rqQ5Z2Q5qCH5YWI5pS+5YWlXG4gICAgICAgICAgICAgICAgcnRQb2ludHMucHVzaCh7eDogY3VyUG9zLngsIHk6IGN1clBvcy55fSk7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICBuZWVkQWRkICs9IHNjYWxlUG9pbnQ7XG4gICAgICAgICAgICAgICAgLy/oh7PlsJHpnIDopoHmt7vliqDkuIDkuKpcbiAgICAgICAgICAgICAgICBpZiAobmVlZEFkZCA+IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgLy/lj5bmlbTmlbBcbiAgICAgICAgICAgICAgICAgICAgbGV0IEludE5lZWRBZGQgPSBNYXRoLmZsb29yKG5lZWRBZGQpO1xuICAgICAgICAgICAgICAgICAgICAvL+WdkOagh+W3rlxuICAgICAgICAgICAgICAgICAgICBsZXQgcG9zTGVzczogbzFQb2ludCA9IHt4OiBuZXh0UG9zLnggLSBjdXJQb3MueCwgeTogbmV4dFBvcy55IC0gY3VyUG9zLnl9O1xuICAgICAgICAgICAgICAgICAgICAvL+aPkuWFpW7kuKog5bCx5YiGbisx5q61XG4gICAgICAgICAgICAgICAgICAgIGxldCBzcGxpdE51bSA9IEludE5lZWRBZGQgKyAxO1xuICAgICAgICAgICAgICAgICAgICBsZXQgc2NhbGVOdW0gPSAxIC8gc3BsaXROdW07XG4gICAgICAgICAgICAgICAgICAgIC8v5q+P5LiA5q6155qE5Z2Q5qCH5YGP56e7XG4gICAgICAgICAgICAgICAgICAgIGxldCBwb3NTY2FsZUFkZDogbzFQb2ludCA9IHt4OiBwb3NMZXNzLnggKiBzY2FsZU51bSwgeTogcG9zTGVzcy55ICogc2NhbGVOdW19O1xuICAgICAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IEludE5lZWRBZGQ7IGkrKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHggPSBwb3NTY2FsZUFkZC54ICsgcG9zU2NhbGVBZGQueCAqIGk7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgeSA9IHBvc1NjYWxlQWRkLnkgKyBwb3NTY2FsZUFkZC55ICogaTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJ0UG9pbnRzLnB1c2goe3g6IGN1clBvcy54ICsgeCwgeTogY3VyUG9zLnkgKyB5fSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgLy/mt7vliqDlrozmiJAg5Y675o6J5pW05pWwXG4gICAgICAgICAgICAgICAgICAgIG5lZWRBZGQgLT0gSW50TmVlZEFkZDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoYWRkUG9pbnRDb3VudCA8IDApIHsvL+WHj+WwkVxuICAgICAgICAgICAgbGV0IG5lZWRMZXNzID0gMDtcbiAgICAgICAgICAgIGNvbnN0IGxlc3NQb2ludENvdW50ID0gLWFkZFBvaW50Q291bnQ7XG4gICAgICAgICAgICBjb25zdCBsZXNzU2NhbGVQb2ludCA9IGxlc3NQb2ludENvdW50IC8gbGVuZ3RoO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwb3NzLmxlbmd0aCAtIGxlc3NTY2FsZVBvaW50OyBpKyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCBjdXJyUG9zID0gcG9zc1tpXTtcbiAgICAgICAgICAgICAgICBuZWVkTGVzcyArPSBsZXNzU2NhbGVQb2ludDtcbiAgICAgICAgICAgICAgICBydFBvaW50cy5wdXNoKHt4OiBjdXJyUG9zLngsIHk6IGN1cnJQb3MueX0pO1xuICAgICAgICAgICAgICAgIHdoaWxlIChuZWVkTGVzcyA+IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgLy/ot7Pov4dcbiAgICAgICAgICAgICAgICAgICAgaSsrO1xuICAgICAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgICAgICBuZWVkTGVzcy0tO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGxhc3RQb2ludCA9IHBvc3NbcG9zcy5sZW5ndGggLSAxXTtcbiAgICAgICAgICAgIHJ0UG9pbnRzLnB1c2goe3g6IGxhc3RQb2ludC54LCB5OiBsYXN0UG9pbnQueX0pO1xuICAgICAgICB9IGVsc2Ugey8v5bey57uP5a+56b2Q5LqGXG4gICAgICAgICAgICBmb3IgKGxldCBwb3Qgb2YgcG9zcykge1xuICAgICAgICAgICAgICAgIHJ0UG9pbnRzLnB1c2goe3g6IHBvdC54LCB5OiBwb3QueX0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIHJldHVybiBydFBvaW50cztcbiAgICB9XG5cbiAgICBwcml2YXRlIHN0YXRpYyBpc0NsaWNrKHBvc3M6IGNjLlZlYzJbXSkge1xuICAgICAgICBsZXQgbWF4RGlzdGFuY2UgPSAwO1xuICAgICAgICBsZXQgZmlyc3RQb3MgPSBwb3NzWzBdO1xuICAgICAgICBmb3IgKGxldCBwb3Qgb2YgcG9zcykge1xuICAgICAgICAgICAgbGV0IGRpc3RhbmNlID0gcG90LnN1YihmaXJzdFBvcykubWFnKCk7XG4gICAgICAgICAgICBtYXhEaXN0YW5jZSA9IE1hdGgubWF4KGRpc3RhbmNlLCBtYXhEaXN0YW5jZSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG1heERpc3RhbmNlIDw9IENMSUNLX01JTl9QSVhFTDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDliIbmnpDplZzlg4/lkozlnZDmoIfpm4bnmoTljLnphY3luqYgWzAsMV1cbiAgICAgKiBAcGFyYW0gbWFwIOaYoOWwhOmVnOWDj1xuICAgICAqIEBwYXJhbSBwb3NzIOacieW6j+WdkOagh+mbhuWQiFxuICAgICAqIEByZXR1cm4g5Yy56YWN5bqm55m+5YiG5q+UIDA65a6M5YWo5LiN5Yy56YWNIDE65a6M5YWo5Yy56YWNIDAuNTo1MCXljLnphY1cbiAgICAgKiAqL1xuICAgIHByaXZhdGUgc3RhdGljIGFuYWx5c2lzTWFwQW5kUG9zc01hdGNoKG1hcDogc2hvdVNoaUl0ZW0sIHBvc3M6IGNjLlZlYzJbXSk6IG51bWJlciB7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBvMVBvc3MgPSB0aGlzLmFsaWdubWVudFBvaW50U2V0KHBvc3MsIG1hcC5wb3MubGVuZ3RoKTtcbiAgICAgICAgLy/lvIDlp4vliIbmnpBcbiAgICAgICAgbGV0IGN1cnJNYXRjaENvdW50ID0gMDtcbiAgICAgICAgbGV0IGN1cnJNYXRjaFN1bSA9IDA7XG4gICAgICAgIC8vXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbzFQb3NzLmxlbmd0aCAtIDEgJiYgaSA8IG1hcC5wb3MubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBjdXJyU2tpbGxQb3MgPSBtYXAucG9zW2ldO1xuICAgICAgICAgICAgY29uc3QgY3VyckNvbW1hbmRQb3MgPSBvMVBvc3NbaV07XG4gICAgICAgICAgICBjb25zdCBuZXh0U2tpbGxQb3MgPSBtYXAucG9zW2kgKyAxXTtcbiAgICAgICAgICAgIGNvbnN0IG5leHRDb21tYW5kUG9zID0gbzFQb3NzW2kgKyAxXTtcbiAgICAgICAgICAgIGxldCBza2lsbFJlbGF0aW9ucyA9IHRoaXMuZ2V0VHdvUG9pbnRSZWxhdGlvbnMoY3VyclNraWxsUG9zLCBuZXh0U2tpbGxQb3MpO1xuICAgICAgICAgICAgbGV0IGNvbW1hbmRSZWxhdGlvbnMgPSB0aGlzLmdldFR3b1BvaW50UmVsYXRpb25zKGN1cnJDb21tYW5kUG9zLCBuZXh0Q29tbWFuZFBvcyk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhgJHttYXAubmFtZX3op5LluqYtLS0tLS0tLS0tLS0tLS0tLS0tLWApO1xuICAgICAgICAgICAgLy8gY29uc29sZS5sb2coYCR7bWFwLm5hbWV96ZWc5YOP6KeS5bqmYCwgc2tpbGxSZWxhdGlvbnMsIGN1cnJTa2lsbFBvcywgbmV4dFNraWxsUG9zKTtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKGAke21hcC5uYW1lfeaMh+S7pOinkuW6pmAsIGNvbW1hbmRSZWxhdGlvbnMsIGN1cnJDb21tYW5kUG9zLCBuZXh0Q29tbWFuZFBvcyk7XG4gICAgICAgICAgICBsZXQgY3Vyck1hdGNoID0gdGhpcy5nZXRSZWxhdGlvbnNNYXRjaE51bWJlcihza2lsbFJlbGF0aW9ucywgY29tbWFuZFJlbGF0aW9ucyk7XG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhpLCAn5Yy56YWN5bqmJywgY3Vyck1hdGNoKTtcbiAgICAgICAgICAgIGN1cnJNYXRjaFN1bSArPSBjdXJyTWF0Y2g7XG4gICAgICAgICAgICBjdXJyTWF0Y2hDb3VudCsrO1xuICAgICAgICB9XG4gICAgICAgIGxldCBhdmVyYWdlTWF0Y2ggPSBjdXJyTWF0Y2hTdW0gLyBjdXJyTWF0Y2hDb3VudDtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ+aAu+WMuemFjeW6picsIGF2ZXJhZ2VNYXRjaCk7XG5cbiAgICAgICAgcmV0dXJuIGF2ZXJhZ2VNYXRjaDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmr5TovoPnm7jlr7nlhbPns7tcbiAgICAgKiBAcGFyYW0gcmVsYXRpb25zUG90MSDop5LluqYxXG4gICAgICogQHBhcmFtIHJlbGF0aW9uc1BvdDIg6KeS5bqmMlxuICAgICAqICovXG4gICAgcHJpdmF0ZSBzdGF0aWMgZ2V0UmVsYXRpb25zTWF0Y2hOdW1iZXIocmVsYXRpb25zUG90MTogbnVtYmVyLCByZWxhdGlvbnNQb3QyOiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICBsZXQgYWJzQW5nbGUgPSBNYXRoLmFicyhyZWxhdGlvbnNQb3QyIC0gcmVsYXRpb25zUG90MSk7XG4gICAgICAgIGlmIChhYnNBbmdsZSA+IDE4MCkgYWJzQW5nbGUgPSAzNjAgLSBhYnNBbmdsZTtcbiAgICAgICAgbGV0IG1hdGNoID0gKDE4MCAtIGFic0FuZ2xlKSAvIDE4MDtcbiAgICAgICAgcmV0dXJuIG1hdGNoO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+WPluS4pOeCueebuOWvueWFs+ezuyDop5LluqZcbiAgICAgKiBAcmV0dXJuIOinkuW6plxuICAgICAqICovXG4gICAgcHJpdmF0ZSBzdGF0aWMgZ2V0VHdvUG9pbnRSZWxhdGlvbnMoZmlyc3RQb3Q6IG8xUG9pbnQsIG5leHRQb3Q6IG8xUG9pbnQpOiBudW1iZXIge1xuICAgICAgICBsZXQgbHAgPSBjYy52MihmaXJzdFBvdC54LCBmaXJzdFBvdC55KTtcbiAgICAgICAgbGV0IHJwID0gY2MudjIobmV4dFBvdC54LCBuZXh0UG90LnkpO1xuICAgICAgICBsZXQgcG90ID0gcnAuc3ViKGxwKTtcbiAgICAgICAgcG90ID0gdGhpcy5jbGVhclplcm8ocG90KTtcbiAgICAgICAgbGV0IHBvdFhZMCA9IGNjLnYyKE1hdGguYWJzKHBvdC54KSwgMC4wMDAwMSk7XG4gICAgICAgIGxldCByYWRpYW4gPSBwb3RYWTAuc2lnbkFuZ2xlKHBvdCk7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKCfkuIvop5LluqYnLCBwb3QsIHJhZGlhbik7XG4gICAgICAgIC8vXG4gICAgICAgIHJldHVybiB0aGlzLnJhZGlhblRvQW5nbGUocmFkaWFuKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHN0YXRpYyBjbGVhclplcm8odjI6IGNjLlZlYzIpIHtcbiAgICAgICAgaWYgKHYyLnggPT0gMCkge1xuICAgICAgICAgICAgdjIueCA9IDAuMDAxO1xuICAgICAgICB9XG4gICAgICAgIGlmICh2Mi55ID09IDApIHtcbiAgICAgICAgICAgIHYyLnkgPSAwLjAwMTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdjI7XG4gICAgfVxuXG4gICAgLy/lvKfluqbovazop5LluqZcbiAgICBwcml2YXRlIHN0YXRpYyByYWRpYW5Ub0FuZ2xlKHJhZGlhbjogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHJhZGlhbiAqIDE4MCAvIE1hdGguUEk7XG4gICAgfVxuXG4gICAgLy/op5LluqbovazlvKfluqZcbiAgICBwcml2YXRlIHN0YXRpYyBhbmdsZVRvckRpYW4oYW5nbGU6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIHJldHVybiBhbmdsZSAqIE1hdGguUEkgLyAxODA7XG4gICAgfVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==