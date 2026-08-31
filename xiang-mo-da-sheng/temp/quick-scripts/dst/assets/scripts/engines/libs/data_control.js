
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/data_control.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'f11acgVgU1AQqD2zO7INjrB', 'data_control');
// scripts/engines/libs/data_control.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AStarPot = void 0;
/**
 * class 数据控制集
 * */
var NUMBER_FORMATS = [
    { numValue: 1e3, text: 'K' },
    { numValue: 1e6, text: 'M' },
    { numValue: 1e9, text: 'G' },
    { numValue: 1e12, text: 'T' },
    { numValue: 1e15, text: 'P' },
    { numValue: 1e18, text: 'E' },
    { numValue: 1e21, text: 'Z' },
    { numValue: 1e24, text: 'Y' },
    { numValue: 1e27, text: 'B' },
    { numValue: 1e30, text: 'N' },
    { numValue: 1e33, text: 'D' },
    { numValue: 1e36, text: 'aa' },
    { numValue: 1e39, text: 'bb' },
    { numValue: 1e42, text: 'cc' },
    { numValue: 1e45, text: 'dd' },
    { numValue: 1e48, text: 'ee' },
    { numValue: 1e51, text: 'ff' },
    { numValue: 1e54, text: 'gg' },
    { numValue: 1e57, text: 'hh' },
    { numValue: 1e60, text: 'ii' },
    { numValue: 1e63, text: 'jj' },
    { numValue: 1e66, text: 'kk' },
    { numValue: 1e69, text: 'll' },
    { numValue: 1e72, text: 'mm' },
    { numValue: 1e75, text: 'nn' },
    { numValue: 1e78, text: 'oo' },
    { numValue: 1e81, text: 'pp' },
    { numValue: 1e84, text: 'qq' },
    { numValue: 1e87, text: 'rr' },
    { numValue: 1e90, text: 'ss' },
    { numValue: 1e93, text: 'tt' },
    { numValue: 1e96, text: 'uu' },
    { numValue: 1e99, text: 'vv' }
];
/*
* 载、十载、百载、千载
极、十极、百极、千极
恒河沙、十恒河沙、百恒河沙、千恒河沙
阿僧祗、十阿僧祗、百阿僧祗、千阿僧祗
那由他、十那由他、百那由他、千那由他
不可思议、十不可思议、百不可思议、千不可思议
无量、十无量、百无量、千无量
大数、十大数、百大数、千大数*/
var data_control = /** @class */ (function () {
    function data_control() {
    }
    /**
     * @param Len 长度
     * @return ID
     */
    data_control.getRandId = function (Len) {
        if (Len === void 0) { Len = 16; }
        var id = '';
        for (var i = 0; i < Len; i++) {
            var ip = Math.floor(Math.random() * this.IDs.length);
            id += this.IDs[ip];
        }
        return id;
    };
    /**
     * 使值取区间内
     * @param value 源值
     * @param minValue 最小值
     * @param maxValue 最大值
     * */
    data_control.getValueOfAreaMinMax = function (value, minValue, maxValue) {
        if (value < minValue)
            return minValue;
        if (value > maxValue)
            return maxValue;
        return value;
    };
    /**
     * 使值循环于区间内
     * @param value 源值
     * @param minValue 最小值
     * @param maxValue 最大值
     * */
    data_control.getNumLoopOfAreaMinMax = function (value, minValue, maxValue) {
        if (value < minValue)
            return maxValue;
        if (value > maxValue)
            return minValue;
        return value;
    };
    /**
     * 求和
     * */
    data_control.sum = function (array) {
        var sumValue = 0;
        for (var _i = 0, array_1 = array; _i < array_1.length; _i++) {
            var num = array_1[_i];
            sumValue += num;
        }
        return sumValue;
    };
    /**
     * 从数组里随机取一个成员返回
     * @param ary 源数组
     * */
    data_control.getRandItemOfArray = function (ary) {
        var i = Math.floor(Math.random() * ary.length);
        return ary[i];
    };
    /**
     * 从区间里取值 [最小值,最大值]
     * */
    data_control.getRandNumberOfArrayTwo = function (array) {
        if (array.length != 2 || array[0] > array[1]) {
            console.error('#40 data_control 错误的区间', array);
            return NaN;
        }
        return array[0] + Math.random() * (array[1] - array[0]);
    };
    /**
     * 通过一组权重获取数组获取随机下标
     * @param weights 权重数组
     */
    data_control.getRandIPosByWeights = function (weights) {
        //
        var weightSum = this.sum(weights);
        var randSum = Math.random() * weightSum;
        //
        for (var i = 0; i < weights.length; i++) {
            randSum -= weights[i];
            if (randSum <= 0) {
                return i;
            }
        }
        console.error('#114 data_control 不可能的错误', weights);
        return NaN;
    };
    /**
     * 对数组进行乱序操作
     * @param array 源数组
     */
    data_control.randomSortArray = function (array) {
        array.sort(function (a, b) {
            return Math.random() - 0.5;
        });
        return array;
    };
    /**
     * @param {Number} num
     * @return {String} 单位格式
     * */
    data_control.getNumberFormat = function (num, fixedLen) {
        if (fixedLen === void 0) { fixedLen = 2; }
        //常量里是从小到大的，所以要反序
        var ary = NUMBER_FORMATS;
        for (var i = ary.length - 1; i >= 0; i--) {
            var _a = ary[i], numValue = _a.numValue, text = _a.text;
            if (num >= numValue) {
                return "" + Number((num / numValue).toFixed(fixedLen)) + text;
            }
        }
        return '' + Number(Number(num).toFixed(fixedLen));
    };
    data_control.getNumberSplitCharString = function (num, char) {
        if (char === void 0) { char = ','; }
        var n = String(Math.floor(num));
        n = n.replace(/(?=(?!\b)(?:\d{3})+(?!\d))/g, char);
        return n;
    };
    /**
     * 返回一个保留指定位数小数的字符串
     * @param srcNumber 源数值
     * @param tail 保留的位数，默认两位
     * @param isClearLastZero 是否去除小数点后末尾多余的零 默认否
     * @returns 最终数值字符表现
     */
    data_control.keepDecimals = function (srcNumber, tail, isClearLastZero) {
        if (tail === void 0) { tail = 2; }
        if (isClearLastZero === void 0) { isClearLastZero = false; }
        //
        var srcString = String(srcNumber);
        var strArray = srcString.split('.');
        //
        var left = strArray[0];
        var right = strArray[1] || '';
        //先去保留
        if (right.length > tail) {
            right = right.substring(0, tail);
        }
        //小数点后面末尾的0去除
        if (isClearLastZero) {
            var rightNumber = Number(right);
            //小数点后面没值
            if (rightNumber == 0) {
                return left;
            }
        }
        else { //不去除则补0
            right = right.padEnd(tail, '0');
        }
        return left + "." + right;
    };
    /**
     * 将数字转大写
     * */
    data_control.getChineseNum = function (str) {
        str = String(str);
        if (!/^([1-9]\d*)/.test(str)) {
            return '非法数据';
        }
        var unit = '千百十亿千百十万千百十个';
        if (str.length > unit.length) {
            return '数据过长';
        }
        var newStr = '';
        var nLength = str.length;
        unit = unit.substr(unit.length - nLength);
        for (var i = 0; i < nLength; i++) {
            newStr += '零一二三四五六七八九'.charAt(Number(str[i])) + unit.charAt(i);
        }
        console.log(newStr);
        newStr = newStr.substr(0, newStr.length - 1);
        console.log(newStr);
        newStr = newStr.replace(/零(千|百|十)/g, '零').replace(/(零)+/g, '零').replace(/零(亿|万)/g, '$1');
        return newStr;
    };
    /**
     * @param timeNum 秒
     * return 返回 hh:mm:ss 格式 如 3600秒返回 01:00:00
     * */
    data_control.getTimeFormatClock = function (timeNum) {
        var m = 60 * 1;
        var t = 60 * m;
        var str = '';
        //时
        var strT = Math.floor(timeNum / t);
        if (strT > 0) {
            str += String(strT).padStart(2, '0') + ":";
        }
        //分
        var strM = Math.floor(timeNum % t / m);
        str += String(strM).padStart(2, '0') + ":";
        //秒
        str += String(timeNum % m).padStart(2, '0');
        return str;
    };
    /**
     * 获取当天的日期格式
     * */
    data_control.getCurrDateDayString = function () {
        var d = new Date();
        var str = d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
        return str;
    };
    data_control.MinusToHours = function (minus) {
        var hour = Math.floor(minus / 60) ? Math.floor(minus / 60) + "\u5C0F\u65F6" : '';
        var minu = (minus % 60) ? (minus % 60) + "\u5206\u949F" : '';
        return "" + hour + minu;
    };
    /**
     * 输入两个向量，计算第一个相对于第二个的夹角∠
     * @param targetVec 目标向量
     * @param originVec 基准向量,默认为（0，1）
     */
    data_control.GetAngle = function (targetVec, originVec) {
        if (originVec === void 0) { originVec = cc.v2(0, 1); }
        var nor = cc.v2(targetVec.normalize());
        var nor2 = cc.v2(originVec.normalize());
        var acos = nor.dot(nor2);
        var cross = nor.cross(nor2); //this.PointCross(nor,nor2) ;//
        var angle = Math.acos(acos);
        if (cross == 0) {
            cross = acos < 0 ? 1 : 0;
        }
        angle *= Math.sign(cross);
        angle *= 180 / Math.PI;
        // console.log(`nor:${nor.x},${nor.y}\nnor2:${nor2.x},${nor2.y}\nacos:${acos}\ncross:${cross}\nangle:${angle}`);
        // angle = Math.round(angle);
        if (isNaN(angle)) {
            angle = acos < 0 ? 180 : 0;
        }
        return angle;
    };
    /**计算两个点的角度 */
    data_control.getV2Angle = function (pos1, pos2) {
        var theangle = Math.atan2(pos1.y - pos2.y, pos1.x - pos2.x); //弧度  
        var theta = theangle * 180 / Math.PI; //角度  
        // console.info("theta",theta)
        return theta;
    };
    data_control.GetWorldPos = function (localPos) {
        var res = localPos.parent.convertToWorldSpaceAR(localPos.getPosition());
        res.addSelf(cc.v2(cc.winSize.width * -0.5, cc.winSize.height * -0.5));
        return res;
    };
    data_control.AllArraySum = function (arr) {
        var res = cc.v2();
        for (var i = 0; i < arr.length; i++) {
            res.x += arr[i].x;
            res.y += arr[i].y;
        }
        return res;
    };
    data_control.GetLineCrossLine = function (x1, y1, x2, y2, x3, y3, x4, y4) {
        if (!(Math.min(x1, x2) <= Math.max(x3, x4) && Math.min(y3, y4) <= Math.max(y1, y2) && Math.min(x3, x4) <= Math.max(x1, x2) && Math.min(y1, y2) <= Math.max(y3, y4))) {
            return false;
        }
        var u, v, w, z;
        u = (x3 - x1) * (y2 - y1) - (x2 - x1) * (y3 - y1);
        v = (x4 - x1) * (y2 - y1) - (x2 - x1) * (y4 - y1);
        w = (x1 - x3) * (y4 - y3) - (x4 - x3) * (y1 - y3);
        z = (x2 - x3) * (y4 - y3) - (x4 - x3) * (y2 - y3);
        return (u * v <= 0.00000001 && w * z <= 0.00000001);
    };
    data_control.numberInTheArea = function (rootNum, min, max) {
        return rootNum >= min && rootNum <= max;
    };
    data_control.GetDirEqual = function (dir1, dir2) {
        if (dir2 == null || dir1 == null) {
            return false;
        }
        return (dir1.x == dir2.x) && (dir2.y == dir1.y);
    };
    /**判断points1是否包含于points2*/
    data_control.checkHasBaoHan = function (points1, points2) {
        for (var _i = 0, points1_1 = points1; _i < points1_1.length; _i++) {
            var point = points1_1[_i];
            if (!cc.Intersection.pointInPolygon(point, points2))
                return false;
        }
        return true;
    };
    /**判断points1与points2相交 包含也算相交*/
    data_control.checkHasXJ = function (points1, points2) {
        return cc.Intersection.polygonPolygon(points1, points2);
    };
    /**
     * 获取贝塞尔曲线 插值点
     * @param posList 坐标列表：起码三个点
     * @param t
     */
    data_control.getBerziPos = function (posList, t) {
        var xList = [];
        var yList = [];
        for (var _i = 0, posList_1 = posList; _i < posList_1.length; _i++) {
            var pos = posList_1[_i];
            xList.push(pos.x);
            yList.push(pos.y);
        }
        return cc.v2(this.getBerziNum(xList, t), this.getBerziNum(yList, t));
    };
    data_control.getBerziNum = function (numList, t) {
        if (numList.length == 1) {
            return numList[0];
        }
        var chazhi = [];
        for (var i = 0, len = numList.length; i < len; i++) {
            var p0 = numList[i];
            var p1 = numList[i + 1];
            if (p0 != null && p1 != null) {
                chazhi.push((1 - t) * p0 + t * p1);
            }
            else {
                return this.getBerziNum(chazhi, t);
            }
        }
    };
    /**
     * A*寻路
     * @param map 地图二维数组
     * @param startPot 寻路起始点
     * @param endPot 寻路终点
     * @param openList 开合队列 默认传startPot
     * @param closeList 闭合队列
     * @param findNextPos 下个节点可走路径迭代数组
     * @param trafficConditions 可行走规则
     * @param outPathPots  out参数 最终路径
     * @return 最终路径
     */
    data_control.aStarPathFind = function (map, startPot, endPot, openList, closeList, findNextPos, trafficConditions, outPathPots) {
        /*
         *   调用示例
            const list: AStarPot[] = [];
            const openList = [new AStarPot(0, 0, null)];
            const startPot = new AStarPot(0, 0, null);
            const endPot = new AStarPot(this.cellSize - 1, this.cellSize - 1, null);
            const findPots = [
                new AStarPot(0, 1, null),
                new AStarPot(0, -1, null),
                new AStarPot(1, 0, null),
                new AStarPot(-1, 0, null),
            ];
            data_control.aStarPathFind(
                this.m_desk,
                startPot,
                endPot,
                openList,
                {},
                findPots,
                currFind => {
                    return currFind.type != PotType.STOP;
                },
                list
            );
        */
        //找到open队列里 gh距离最近的点
        if (openList.length > 0) {
            var fi = 0;
            var minDistance = null;
            for (var i = 0; i < openList.length; i++) {
                var currI = openList[i];
                // let distanceI = Math.sqrt(
                //     //Math.abs(currI.i - startPot.i)
                //     //Math.abs(currI.parentCount)
                //     Math.pow(Math.abs(currI.parentCount), 2) + Math.pow(Math.abs(currI.j - startPot.j), 2)
                // );
                var distanceS = Math.sqrt(Math.pow(Math.abs(currI.i - startPot.i), 2) + Math.pow(Math.abs(currI.j - startPot.j), 2));
                var distanceE = Math.sqrt(Math.pow(Math.abs(currI.i - endPot.i), 2) + Math.pow(Math.abs(currI.j - endPot.j), 2));
                var distanceI = distanceS + distanceE;
                if (minDistance == null || distanceI < minDistance) {
                    fi = i;
                    minDistance = distanceI;
                }
            }
            var fPotUnit = openList[fi];
            // O1HD.emit('drawOne', fPotUnit, cc.Color.GRAY);
            //到达目标点
            if (fPotUnit.i == endPot.i && fPotUnit.j == endPot.j) {
                //
                outPathPots.length = 0;
                var p = fPotUnit;
                //反向找出路径
                while (p) {
                    outPathPots.push(p);
                    p = p.parent;
                }
                //倒序即为路径
                outPathPots.reverse();
            }
            else {
                closeList[fPotUnit.i + "-" + fPotUnit.j] = true;
                // closeList.push(fPotUnit);
                openList.splice(fi, 1);
                //方向
                for (var _i = 0, findNextPos_1 = findNextPos; _i < findNextPos_1.length; _i++) {
                    var dir = findNextPos_1[_i];
                    var cuDir = new AStarPot(fPotUnit.i + dir.i, fPotUnit.j + dir.j, fPotUnit);
                    //边界外 不加
                    if (cuDir.i >= map.length || cuDir.i < 0 || cuDir.j >= map[0].length || cuDir.j < 0)
                        continue;
                    //不满足条件格子 不加
                    if (!trafficConditions(map[fPotUnit.i][fPotUnit.j], map[cuDir.i][cuDir.j]))
                        continue;
                    //已经在关闭队列 不加
                    if (closeList[cuDir.i + "-" + cuDir.j])
                        continue;
                    //不在打开队列 加入
                    if (!cuDir.inList(openList)) {
                        openList.push(cuDir);
                    }
                }
                //打开队列有点
                if (openList.length > 0) {
                    this.aStarPathFind(map, startPot, endPot, openList, closeList, findNextPos, trafficConditions, outPathPots);
                }
            }
        }
        else {
            console.log('没有到达目标终点');
            // outPathPots.length = 0;
        }
        return outPathPots;
    };
    /**
     * 获得随机数（包含小数部分）
     * @param minNum
     * @param maxNum
     * @returns
     */
    data_control.randomNum = function (minNum, maxNum) {
        switch (arguments.length) {
            case 1:
                return Math.random() * minNum + 1;
            case 2:
                return Math.random() * (maxNum - minNum) + minNum;
            default:
                return 0;
        }
    };
    /**
     * 获得随机数，只取整数部分
     * @param minNum
     * @param maxNum
     * @returns
     */
    data_control.randomNumInt = function (minNum, maxNum) {
        var num = this.randomNum(minNum, maxNum);
        return Math.round(num);
    };
    /**
     * 随机获得多个随机数
     * @param minNum
     * @param maxNum
     * @param count
     * @returns
     */
    data_control.randomIntNum = function (minNum, maxNum, count) {
        var space = maxNum - minNum + 1;
        if (count > space) {
            count = space;
        }
        var retNum = [];
        while (count > 0) {
            var num = this.randomNumInt(minNum, maxNum);
            if (retNum.indexOf(num) == -1) {
                retNum.push(num);
                count--;
            }
        }
        return retNum;
    };
    data_control.IDs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';
    return data_control;
}());
exports.default = data_control;
var AStarPot = /** @class */ (function () {
    function AStarPot(i, j, parent) {
        this.i = i;
        this.j = j;
        this.parent = parent;
        this.parentCount = 0;
        if (parent) {
            this.parentCount = parent.parentCount + 1;
        }
    }
    AStarPot.prototype.equals = function (other) {
        return other.i == this.i && other.j == this.j;
    };
    AStarPot.prototype.inList = function (list) {
        for (var _i = 0, list_1 = list; _i < list_1.length; _i++) {
            var p = list_1[_i];
            if (this.equals(p)) {
                return true;
            }
        }
        return false;
    };
    return AStarPot;
}());
exports.AStarPot = AStarPot;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xcZGF0YV9jb250cm9sLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVBOztLQUVLO0FBQ0wsSUFBTSxjQUFjLEdBQUc7SUFDbkIsRUFBRSxRQUFRLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDNUIsRUFBRSxRQUFRLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDNUIsRUFBRSxRQUFRLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDNUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUU7SUFDN0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUU7SUFDOUIsRUFBRSxRQUFRLEVBQUUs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QztJQUNMLENBQUM7SUFFRCx5QkFBTSxHQUFOLFVBQU8sS0FBZTtRQUNsQixPQUFPLEtBQUssQ0FBQyxDQUFDLElBQUksSUFBSSxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsQ0FBQyxJQUFJLElBQUksQ0FBQyxDQUFDLENBQUM7SUFDbEQsQ0FBQztJQUVELHlCQUFNLEdBQU4sVUFBTyxJQUFnQjtRQUNuQixLQUFjLFVBQUksRUFBSixhQUFJLEVBQUosa0JBQUksRUFBSixJQUFJLEVBQUU7WUFBZixJQUFJLENBQUMsYUFBQTtZQUNOLElBQUksSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRTtnQkFDaEIsT0FBTyxJQUFJLENBQUM7YUFDZjtTQUNKO1FBQ0QsT0FBTyxLQUFLLENBQUM7SUFDakIsQ0FBQztJQUNMLGVBQUM7QUFBRCxDQTVCQSxBQTRCQyxJQUFBO0FBNUJZLDRCQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgSURpciB9IGZyb20gXCIuLi8uLi9HYW1lL0ludGVyZmFjZVwiO1xuXG4vKipcbiAqIGNsYXNzIOaVsOaNruaOp+WItumbhlxuICogKi9cbmNvbnN0IE5VTUJFUl9GT1JNQVRTID0gW1xuICAgIHsgbnVtVmFsdWU6IDFlMywgdGV4dDogJ0snIH0sXG4gICAgeyBudW1WYWx1ZTogMWU2LCB0ZXh0OiAnTScgfSxcbiAgICB7IG51bVZhbHVlOiAxZTksIHRleHQ6ICdHJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMTIsIHRleHQ6ICdUJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMTUsIHRleHQ6ICdQJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMTgsIHRleHQ6ICdFJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMjEsIHRleHQ6ICdaJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMjQsIHRleHQ6ICdZJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMjcsIHRleHQ6ICdCJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMzAsIHRleHQ6ICdOJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMzMsIHRleHQ6ICdEJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlMzYsIHRleHQ6ICdhYScgfSxcbiAgICB7IG51bVZhbHVlOiAxZTM5LCB0ZXh0OiAnYmInIH0sXG4gICAgeyBudW1WYWx1ZTogMWU0MiwgdGV4dDogJ2NjJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlNDUsIHRleHQ6ICdkZCcgfSxcbiAgICB7IG51bVZhbHVlOiAxZTQ4LCB0ZXh0OiAnZWUnIH0sXG4gICAgeyBudW1WYWx1ZTogMWU1MSwgdGV4dDogJ2ZmJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlNTQsIHRleHQ6ICdnZycgfSxcbiAgICB7IG51bVZhbHVlOiAxZTU3LCB0ZXh0OiAnaGgnIH0sXG4gICAgeyBudW1WYWx1ZTogMWU2MCwgdGV4dDogJ2lpJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlNjMsIHRleHQ6ICdqaicgfSxcbiAgICB7IG51bVZhbHVlOiAxZTY2LCB0ZXh0OiAna2snIH0sXG4gICAgeyBudW1WYWx1ZTogMWU2OSwgdGV4dDogJ2xsJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlNzIsIHRleHQ6ICdtbScgfSxcbiAgICB7IG51bVZhbHVlOiAxZTc1LCB0ZXh0OiAnbm4nIH0sXG4gICAgeyBudW1WYWx1ZTogMWU3OCwgdGV4dDogJ29vJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlODEsIHRleHQ6ICdwcCcgfSxcbiAgICB7IG51bVZhbHVlOiAxZTg0LCB0ZXh0OiAncXEnIH0sXG4gICAgeyBudW1WYWx1ZTogMWU4NywgdGV4dDogJ3JyJyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlOTAsIHRleHQ6ICdzcycgfSxcbiAgICB7IG51bVZhbHVlOiAxZTkzLCB0ZXh0OiAndHQnIH0sXG4gICAgeyBudW1WYWx1ZTogMWU5NiwgdGV4dDogJ3V1JyB9LFxuICAgIHsgbnVtVmFsdWU6IDFlOTksIHRleHQ6ICd2dicgfVxuXTtcblxuLypcbiog6L2944CB5Y2B6L2944CB55m+6L2944CB5Y2D6L29XG7mnoHjgIHljYHmnoHjgIHnmb7mnoHjgIHljYPmnoFcbuaBkuays+aymeOAgeWNgeaBkuays+aymeOAgeeZvuaBkuays+aymeOAgeWNg+aBkuays+aymVxu6Zi/5YOn56WX44CB5Y2B6Zi/5YOn56WX44CB55m+6Zi/5YOn56WX44CB5Y2D6Zi/5YOn56WXXG7pgqPnlLHku5bjgIHljYHpgqPnlLHku5bjgIHnmb7pgqPnlLHku5bjgIHljYPpgqPnlLHku5ZcbuS4jeWPr+aAneiuruOAgeWNgeS4jeWPr+aAneiuruOAgeeZvuS4jeWPr+aAneiuruOAgeWNg+S4jeWPr+aAneiurlxu5peg6YeP44CB5Y2B5peg6YeP44CB55m+5peg6YeP44CB5Y2D5peg6YePXG7lpKfmlbDjgIHljYHlpKfmlbDjgIHnmb7lpKfmlbDjgIHljYPlpKfmlbAqL1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBkYXRhX2NvbnRyb2wge1xuICAgIHByaXZhdGUgc3RhdGljIHJlYWRvbmx5IElEcyA9ICdBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWjEyMzQ1Njc4OTAnO1xuXG4gICAgLyoqXG4gICAgICogQHBhcmFtIExlbiDplb/luqZcbiAgICAgKiBAcmV0dXJuIElEXG4gICAgICovXG4gICAgc3RhdGljIGdldFJhbmRJZChMZW46IG51bWJlciA9IDE2KTogc3RyaW5nIHtcbiAgICAgICAgbGV0IGlkID0gJyc7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTGVuOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBpcCA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHRoaXMuSURzLmxlbmd0aCk7XG4gICAgICAgICAgICBpZCArPSB0aGlzLklEc1tpcF07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGlkO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOS9v+WAvOWPluWMuumXtOWGhVxuICAgICAqIEBwYXJhbSB2YWx1ZSDmupDlgLxcbiAgICAgKiBAcGFyYW0gbWluVmFsdWUg5pyA5bCP5YC8XG4gICAgICogQHBhcmFtIG1heFZhbHVlIOacgOWkp+WAvFxuICAgICAqICovXG4gICAgc3RhdGljIGdldFZhbHVlT2ZBcmVhTWluTWF4KHZhbHVlOiBudW1iZXIsIG1pblZhbHVlOiBudW1iZXIsIG1heFZhbHVlOiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICBpZiAodmFsdWUgPCBtaW5WYWx1ZSkgcmV0dXJuIG1pblZhbHVlO1xuICAgICAgICBpZiAodmFsdWUgPiBtYXhWYWx1ZSkgcmV0dXJuIG1heFZhbHVlO1xuICAgICAgICByZXR1cm4gdmFsdWU7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5L2/5YC85b6q546v5LqO5Yy66Ze05YaFXG4gICAgICogQHBhcmFtIHZhbHVlIOa6kOWAvFxuICAgICAqIEBwYXJhbSBtaW5WYWx1ZSDmnIDlsI/lgLxcbiAgICAgKiBAcGFyYW0gbWF4VmFsdWUg5pyA5aSn5YC8XG4gICAgICogKi9cbiAgICBzdGF0aWMgZ2V0TnVtTG9vcE9mQXJlYU1pbk1heCh2YWx1ZTogbnVtYmVyLCBtaW5WYWx1ZTogbnVtYmVyLCBtYXhWYWx1ZTogbnVtYmVyKTogbnVtYmVyIHtcbiAgICAgICAgaWYgKHZhbHVlIDwgbWluVmFsdWUpIHJldHVybiBtYXhWYWx1ZTtcbiAgICAgICAgaWYgKHZhbHVlID4gbWF4VmFsdWUpIHJldHVybiBtaW5WYWx1ZTtcbiAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOaxguWSjFxuICAgICAqICovXG4gICAgc3RhdGljIHN1bShhcnJheTogbnVtYmVyW10pIHtcbiAgICAgICAgbGV0IHN1bVZhbHVlID0gMDtcbiAgICAgICAgZm9yIChsZXQgbnVtIG9mIGFycmF5KSB7XG4gICAgICAgICAgICBzdW1WYWx1ZSArPSBudW07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHN1bVZhbHVlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOS7juaVsOe7hOmHjOmaj+acuuWPluS4gOS4quaIkOWRmOi/lOWbnlxuICAgICAqIEBwYXJhbSBhcnkg5rqQ5pWw57uEXG4gICAgICogKi9cbiAgICBzdGF0aWMgZ2V0UmFuZEl0ZW1PZkFycmF5PFQ+KGFyeTogVFtdKTogVCB7XG4gICAgICAgIGxldCBpID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogYXJ5Lmxlbmd0aCk7XG4gICAgICAgIHJldHVybiBhcnlbaV07XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5LuO5Yy66Ze06YeM5Y+W5YC8IFvmnIDlsI/lgLws5pyA5aSn5YC8XVxuICAgICAqICovXG4gICAgc3RhdGljIGdldFJhbmROdW1iZXJPZkFycmF5VHdvKGFycmF5OiBudW1iZXJbXSkge1xuICAgICAgICBpZiAoYXJyYXkubGVuZ3RoICE9IDIgfHwgYXJyYXlbMF0gPiBhcnJheVsxXSkge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzQwIGRhdGFfY29udHJvbCDplJnor6/nmoTljLrpl7QnLCBhcnJheSk7XG4gICAgICAgICAgICByZXR1cm4gTmFOO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBhcnJheVswXSArIE1hdGgucmFuZG9tKCkgKiAoYXJyYXlbMV0gLSBhcnJheVswXSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6YCa6L+H5LiA57uE5p2D6YeN6I635Y+W5pWw57uE6I635Y+W6ZqP5py65LiL5qCHXG4gICAgICogQHBhcmFtIHdlaWdodHMg5p2D6YeN5pWw57uEXG4gICAgICovXG4gICAgcHVibGljIHN0YXRpYyBnZXRSYW5kSVBvc0J5V2VpZ2h0cyh3ZWlnaHRzOiBudW1iZXJbXSk6IG51bWJlciB7XG4gICAgICAgIC8vXG4gICAgICAgIGNvbnN0IHdlaWdodFN1bSA9IHRoaXMuc3VtKHdlaWdodHMpO1xuICAgICAgICBsZXQgcmFuZFN1bSA9IE1hdGgucmFuZG9tKCkgKiB3ZWlnaHRTdW07XG4gICAgICAgIC8vXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgd2VpZ2h0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgcmFuZFN1bSAtPSB3ZWlnaHRzW2ldO1xuICAgICAgICAgICAgaWYgKHJhbmRTdW0gPD0gMCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJyMxMTQgZGF0YV9jb250cm9sIOS4jeWPr+iDveeahOmUmeivrycsIHdlaWdodHMpO1xuICAgICAgICByZXR1cm4gTmFOO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWvueaVsOe7hOi/m+ihjOS5seW6j+aTjeS9nFxuICAgICAqIEBwYXJhbSBhcnJheSDmupDmlbDnu4RcbiAgICAgKi9cbiAgICBwdWJsaWMgc3RhdGljIHJhbmRvbVNvcnRBcnJheTxUPihhcnJheTogVFtdKTogVFtdIHtcbiAgICAgICAgYXJyYXkuc29ydCgoYSwgYikgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIE1hdGgucmFuZG9tKCkgLSAwLjU7XG4gICAgICAgIH0pXG4gICAgICAgIHJldHVybiBhcnJheTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAcGFyYW0ge051bWJlcn0gbnVtXG4gICAgICogQHJldHVybiB7U3RyaW5nfSDljZXkvY3moLzlvI9cbiAgICAgKiAqL1xuICAgIHN0YXRpYyBnZXROdW1iZXJGb3JtYXQobnVtOiBudW1iZXIsIGZpeGVkTGVuID0gMik6IHN0cmluZyB7XG4gICAgICAgIC8v5bi46YeP6YeM5piv5LuO5bCP5Yiw5aSn55qE77yM5omA5Lul6KaB5Y+N5bqPXG4gICAgICAgIGNvbnN0IGFyeSA9IE5VTUJFUl9GT1JNQVRTO1xuICAgICAgICBmb3IgKGxldCBpID0gYXJ5Lmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICAgICAgICBjb25zdCB7IG51bVZhbHVlLCB0ZXh0IH0gPSBhcnlbaV07XG4gICAgICAgICAgICBpZiAobnVtID49IG51bVZhbHVlKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGAke051bWJlcigobnVtIC8gbnVtVmFsdWUpLnRvRml4ZWQoZml4ZWRMZW4pKX0ke3RleHR9YDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gJycgKyBOdW1iZXIoTnVtYmVyKG51bSkudG9GaXhlZChmaXhlZExlbikpO1xuICAgIH1cblxuICAgIHN0YXRpYyBnZXROdW1iZXJTcGxpdENoYXJTdHJpbmcobnVtOiBudW1iZXIsIGNoYXI6IHN0cmluZyA9ICcsJyk6IHN0cmluZyB7XG4gICAgICAgIGxldCBuID0gU3RyaW5nKE1hdGguZmxvb3IobnVtKSk7XG4gICAgICAgIG4gPSBuLnJlcGxhY2UoLyg/PSg/IVxcYikoPzpcXGR7M30pKyg/IVxcZCkpL2csIGNoYXIpO1xuICAgICAgICByZXR1cm4gbjtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDov5Tlm57kuIDkuKrkv53nlZnmjIflrprkvY3mlbDlsI/mlbDnmoTlrZfnrKbkuLJcbiAgICAgKiBAcGFyYW0gc3JjTnVtYmVyIOa6kOaVsOWAvFxuICAgICAqIEBwYXJhbSB0YWlsIOS/neeVmeeahOS9jeaVsO+8jOm7mOiupOS4pOS9jVxuICAgICAqIEBwYXJhbSBpc0NsZWFyTGFzdFplcm8g5piv5ZCm5Y676Zmk5bCP5pWw54K55ZCO5pyr5bC+5aSa5L2Z55qE6Zu2IOm7mOiupOWQplxuICAgICAqIEByZXR1cm5zIOacgOe7iOaVsOWAvOWtl+espuihqOeOsFxuICAgICAqL1xuICAgIHN0YXRpYyBrZWVwRGVjaW1hbHMoc3JjTnVtYmVyOiBudW1iZXIsIHRhaWw6IG51bWJlciA9IDIsIGlzQ2xlYXJMYXN0WmVybyA9IGZhbHNlKTogc3RyaW5nIHtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IHNyY1N0cmluZyA9IFN0cmluZyhzcmNOdW1iZXIpO1xuICAgICAgICBsZXQgc3RyQXJyYXkgPSBzcmNTdHJpbmcuc3BsaXQoJy4nKTtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IGxlZnQgPSBzdHJBcnJheVswXTtcbiAgICAgICAgbGV0IHJpZ2h0ID0gc3RyQXJyYXlbMV0gfHwgJyc7XG4gICAgICAgIC8v5YWI5Y675L+d55WZXG4gICAgICAgIGlmIChyaWdodC5sZW5ndGggPiB0YWlsKSB7XG4gICAgICAgICAgICByaWdodCA9IHJpZ2h0LnN1YnN0cmluZygwLCB0YWlsKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8v5bCP5pWw54K55ZCO6Z2i5pyr5bC+55qEMOWOu+mZpFxuICAgICAgICBpZiAoaXNDbGVhckxhc3RaZXJvKSB7XG4gICAgICAgICAgICBsZXQgcmlnaHROdW1iZXIgPSBOdW1iZXIocmlnaHQpO1xuICAgICAgICAgICAgLy/lsI/mlbDngrnlkI7pnaLmsqHlgLxcbiAgICAgICAgICAgIGlmIChyaWdodE51bWJlciA9PSAwKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGxlZnQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7Ly/kuI3ljrvpmaTliJnooaUwXG4gICAgICAgICAgICByaWdodCA9IHJpZ2h0LnBhZEVuZCh0YWlsLCAnMCcpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGAke2xlZnR9LiR7cmlnaHR9YDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDlsIbmlbDlrZfovazlpKflhplcbiAgICAgKiAqL1xuICAgIHN0YXRpYyBnZXRDaGluZXNlTnVtKHN0cjogc3RyaW5nIHwgbnVtYmVyKSB7XG4gICAgICAgIHN0ciA9IFN0cmluZyhzdHIpO1xuICAgICAgICBpZiAoIS9eKFsxLTldXFxkKikvLnRlc3Qoc3RyKSkge1xuICAgICAgICAgICAgcmV0dXJuICfpnZ7ms5XmlbDmja4nO1xuICAgICAgICB9XG4gICAgICAgIGxldCB1bml0ID0gJ+WNg+eZvuWNgeS6v+WNg+eZvuWNgeS4h+WNg+eZvuWNgeS4qic7XG4gICAgICAgIGlmIChzdHIubGVuZ3RoID4gdW5pdC5sZW5ndGgpIHtcbiAgICAgICAgICAgIHJldHVybiAn5pWw5o2u6L+H6ZW/JztcbiAgICAgICAgfVxuICAgICAgICBsZXQgbmV3U3RyID0gJyc7XG4gICAgICAgIGxldCBuTGVuZ3RoID0gc3RyLmxlbmd0aDtcbiAgICAgICAgdW5pdCA9IHVuaXQuc3Vic3RyKHVuaXQubGVuZ3RoIC0gbkxlbmd0aCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbkxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBuZXdTdHIgKz0gJ+mbtuS4gOS6jOS4ieWbm+S6lOWFreS4g+WFq+S5nScuY2hhckF0KE51bWJlcihzdHJbaV0pKSArIHVuaXQuY2hhckF0KGkpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnNvbGUubG9nKG5ld1N0cik7XG4gICAgICAgIG5ld1N0ciA9IG5ld1N0ci5zdWJzdHIoMCwgbmV3U3RyLmxlbmd0aCAtIDEpO1xuICAgICAgICBjb25zb2xlLmxvZyhuZXdTdHIpO1xuICAgICAgICBuZXdTdHIgPSBuZXdTdHIucmVwbGFjZSgv6Zu2KOWNg3znmb585Y2BKS9nLCAn6Zu2JykucmVwbGFjZSgvKOmbtikrL2csICfpm7YnKS5yZXBsYWNlKC/pm7Yo5Lq/fOS4hykvZywgJyQxJyk7XG4gICAgICAgIHJldHVybiBuZXdTdHI7XG4gICAgfVxuXG5cbiAgICAvKipcbiAgICAgKiBAcGFyYW0gdGltZU51bSDnp5JcbiAgICAgKiByZXR1cm4g6L+U5ZueIGhoOm1tOnNzIOagvOW8jyDlpoIgMzYwMOenkui/lOWbniAwMTowMDowMFxuICAgICAqICovXG4gICAgc3RhdGljIGdldFRpbWVGb3JtYXRDbG9jayh0aW1lTnVtOiBudW1iZXIpOiBzdHJpbmcge1xuICAgICAgICBjb25zdCBtID0gNjAgKiAxO1xuICAgICAgICBjb25zdCB0ID0gNjAgKiBtO1xuICAgICAgICBsZXQgc3RyID0gJyc7XG4gICAgICAgIC8v5pe2XG4gICAgICAgIGxldCBzdHJUID0gTWF0aC5mbG9vcih0aW1lTnVtIC8gdCk7XG4gICAgICAgIGlmIChzdHJUID4gMCkge1xuICAgICAgICAgICAgc3RyICs9IGAke1N0cmluZyhzdHJUKS5wYWRTdGFydCgyLCAnMCcpfTpgO1xuICAgICAgICB9XG4gICAgICAgIC8v5YiGXG4gICAgICAgIGxldCBzdHJNID0gTWF0aC5mbG9vcih0aW1lTnVtICUgdCAvIG0pO1xuICAgICAgICBzdHIgKz0gYCR7U3RyaW5nKHN0ck0pLnBhZFN0YXJ0KDIsICcwJyl9OmA7XG4gICAgICAgIC8v56eSXG4gICAgICAgIHN0ciArPSBTdHJpbmcodGltZU51bSAlIG0pLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgICAgIHJldHVybiBzdHI7XG5cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDojrflj5blvZPlpKnnmoTml6XmnJ/moLzlvI9cbiAgICAgKiAqL1xuICAgIHN0YXRpYyBnZXRDdXJyRGF0ZURheVN0cmluZygpOiBzdHJpbmcge1xuICAgICAgICBjb25zdCBkID0gbmV3IERhdGUoKTtcbiAgICAgICAgbGV0IHN0ciA9IGAke2QuZ2V0RnVsbFllYXIoKX0tJHtkLmdldE1vbnRoKCl9LSR7ZC5nZXREYXRlKCl9YDtcbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG5cbiAgICBzdGF0aWMgTWludXNUb0hvdXJzKG1pbnVzOiBudW1iZXIpOiBzdHJpbmcge1xuICAgICAgICBsZXQgaG91cjogc3RyaW5nID0gTWF0aC5mbG9vcihtaW51cyAvIDYwKSA/IGAke01hdGguZmxvb3IobWludXMgLyA2MCl95bCP5pe2YCA6ICcnO1xuICAgICAgICBsZXQgbWludTogc3RyaW5nID0gKG1pbnVzICUgNjApID8gYCR7KG1pbnVzICUgNjApfeWIhumSn2AgOiAnJztcblxuICAgICAgICByZXR1cm4gYCR7aG91cn0ke21pbnV9YDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDovpPlhaXkuKTkuKrlkJHph4/vvIzorqHnrpfnrKzkuIDkuKrnm7jlr7nkuo7nrKzkuozkuKrnmoTlpLnop5LiiKBcbiAgICAgKiBAcGFyYW0gdGFyZ2V0VmVjIOebruagh+WQkemHj1xuICAgICAqIEBwYXJhbSBvcmlnaW5WZWMg5Z+65YeG5ZCR6YePLOm7mOiupOS4uu+8iDDvvIwx77yJXG4gICAgICovXG4gICAgcHVibGljIHN0YXRpYyBHZXRBbmdsZSh0YXJnZXRWZWM6IGNjLlZlYzIsIG9yaWdpblZlYzogY2MuVmVjMiA9IGNjLnYyKDAsIDEpKTogbnVtYmVyIHtcbiAgICAgICAgbGV0IG5vciA9IGNjLnYyKHRhcmdldFZlYy5ub3JtYWxpemUoKSk7XG4gICAgICAgIGxldCBub3IyID0gY2MudjIob3JpZ2luVmVjLm5vcm1hbGl6ZSgpKTtcblxuICAgICAgICBsZXQgYWNvczogbnVtYmVyID0gbm9yLmRvdChub3IyKTtcbiAgICAgICAgbGV0IGNyb3NzID0gbm9yLmNyb3NzKG5vcjIpOy8vdGhpcy5Qb2ludENyb3NzKG5vcixub3IyKSA7Ly9cbiAgICAgICAgbGV0IGFuZ2xlOiBudW1iZXIgPSBNYXRoLmFjb3MoYWNvcyk7XG5cbiAgICAgICAgaWYgKGNyb3NzID09IDApIHtcbiAgICAgICAgICAgIGNyb3NzID0gYWNvcyA8IDAgPyAxIDogMDtcbiAgICAgICAgfVxuXG4gICAgICAgIGFuZ2xlICo9IE1hdGguc2lnbihjcm9zcyk7XG5cbiAgICAgICAgYW5nbGUgKj0gMTgwIC8gTWF0aC5QSTtcbiAgICAgICAgLy8gY29uc29sZS5sb2coYG5vcjoke25vci54fSwke25vci55fVxcbm5vcjI6JHtub3IyLnh9LCR7bm9yMi55fVxcbmFjb3M6JHthY29zfVxcbmNyb3NzOiR7Y3Jvc3N9XFxuYW5nbGU6JHthbmdsZX1gKTtcbiAgICAgICAgLy8gYW5nbGUgPSBNYXRoLnJvdW5kKGFuZ2xlKTtcbiAgICAgICAgaWYgKGlzTmFOKGFuZ2xlKSkge1xuICAgICAgICAgICAgYW5nbGUgPSBhY29zIDwgMCA/IDE4MCA6IDA7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gYW5nbGU7XG4gICAgfVxuICAgIC8qKuiuoeeul+S4pOS4queCueeahOinkuW6piAqL1xuICAgIHN0YXRpYyBnZXRWMkFuZ2xlKHBvczE6IGNjLlZlYzIsIHBvczI6IGNjLlZlYzIpIHtcblxuICAgICAgICBsZXQgdGhlYW5nbGUgPSBNYXRoLmF0YW4yKHBvczEueSAtIHBvczIueSwgcG9zMS54IC0gcG9zMi54KSDCoC8v5byn5bqmIMKgXG5cbiAgICAgICAgbGV0IHRoZXRhID0gdGhlYW5nbGUgKiAxODAgLyBNYXRoLlBJOyDCoC8v6KeS5bqmIMKgXG4gICAgICAgIC8vIGNvbnNvbGUuaW5mbyhcInRoZXRhXCIsdGhldGEpXG4gICAgICAgIHJldHVybiB0aGV0YVxuXG4gICAgfVxuXG4gICAgcHVibGljIHN0YXRpYyBHZXRXb3JsZFBvcyhsb2NhbFBvczogY2MuTm9kZSk6IGNjLlZlYzIge1xuICAgICAgICBsZXQgcmVzID0gbG9jYWxQb3MucGFyZW50LmNvbnZlcnRUb1dvcmxkU3BhY2VBUihsb2NhbFBvcy5nZXRQb3NpdGlvbigpKTtcbiAgICAgICAgcmVzLmFkZFNlbGYoY2MudjIoY2Mud2luU2l6ZS53aWR0aCAqIC0wLjUsIGNjLndpblNpemUuaGVpZ2h0ICogLTAuNSkpO1xuXG4gICAgICAgIHJldHVybiByZXM7XG4gICAgfVxuXG4gICAgcHVibGljIHN0YXRpYyBBbGxBcnJheVN1bShhcnI6IGNjLlZlYzJbXSk6IGNjLlZlYzIge1xuICAgICAgICBsZXQgcmVzOiBjYy5WZWMyID0gY2MudjIoKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFyci5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgcmVzLnggKz0gYXJyW2ldLng7XG4gICAgICAgICAgICByZXMueSArPSBhcnJbaV0ueTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiByZXM7XG4gICAgfVxuXG4gICAgc3RhdGljIEdldExpbmVDcm9zc0xpbmUoeDE6IG51bWJlciwgeTE6IG51bWJlciwgeDI6IG51bWJlciwgeTI6IG51bWJlciwgeDM6IG51bWJlciwgeTM6IG51bWJlciwgeDQ6IG51bWJlciwgeTQ6IG51bWJlcikge1xuICAgICAgICBpZiAoIShNYXRoLm1pbih4MSwgeDIpIDw9IE1hdGgubWF4KHgzLCB4NCkgJiYgTWF0aC5taW4oeTMsIHk0KSA8PSBNYXRoLm1heCh5MSwgeTIpICYmIE1hdGgubWluKHgzLCB4NCkgPD0gTWF0aC5tYXgoeDEsIHgyKSAmJiBNYXRoLm1pbih5MSwgeTIpIDw9IE1hdGgubWF4KHkzLCB5NCkpKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCB1LCB2LCB3LCB6XG4gICAgICAgIHUgPSAoeDMgLSB4MSkgKiAoeTIgLSB5MSkgLSAoeDIgLSB4MSkgKiAoeTMgLSB5MSk7XG4gICAgICAgIHYgPSAoeDQgLSB4MSkgKiAoeTIgLSB5MSkgLSAoeDIgLSB4MSkgKiAoeTQgLSB5MSk7XG4gICAgICAgIHcgPSAoeDEgLSB4MykgKiAoeTQgLSB5MykgLSAoeDQgLSB4MykgKiAoeTEgLSB5Myk7XG4gICAgICAgIHogPSAoeDIgLSB4MykgKiAoeTQgLSB5MykgLSAoeDQgLSB4MykgKiAoeTIgLSB5Myk7XG4gICAgICAgIHJldHVybiAodSAqIHYgPD0gMC4wMDAwMDAwMSAmJiB3ICogeiA8PSAwLjAwMDAwMDAxKTtcbiAgICB9XG5cbiAgICBzdGF0aWMgbnVtYmVySW5UaGVBcmVhKHJvb3ROdW06IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyKSB7XG4gICAgICAgIHJldHVybiByb290TnVtID49IG1pbiAmJiByb290TnVtIDw9IG1heDtcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RhdGljIEdldERpckVxdWFsKGRpcjE6IElEaXIsIGRpcjI6IElEaXIpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKGRpcjIgPT0gbnVsbCB8fCBkaXIxID09IG51bGwpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gKGRpcjEueCA9PSBkaXIyLngpICYmIChkaXIyLnkgPT0gZGlyMS55KTtcbiAgICB9XG5cbiAgICAvKirliKTmlq1wb2ludHMx5piv5ZCm5YyF5ZCr5LqOcG9pbnRzMiovXG4gICAgcHVibGljIHN0YXRpYyBjaGVja0hhc0Jhb0hhbihwb2ludHMxOiBjYy5WZWMyW10sIHBvaW50czI6IGNjLlZlYzJbXSkge1xuICAgICAgICBmb3IgKGxldCBwb2ludCBvZiBwb2ludHMxKSB7XG4gICAgICAgICAgICBpZiAoIWNjLkludGVyc2VjdGlvbi5wb2ludEluUG9seWdvbihwb2ludCwgcG9pbnRzMikpIHJldHVybiBmYWxzZVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuXG4gICAgLyoq5Yik5patcG9pbnRzMeS4jnBvaW50czLnm7jkuqQg5YyF5ZCr5Lmf566X55u45LqkKi9cbiAgICBwdWJsaWMgc3RhdGljIGNoZWNrSGFzWEoocG9pbnRzMTogY2MuVmVjMltdLCBwb2ludHMyOiBjYy5WZWMyW10pIHtcbiAgICAgICAgcmV0dXJuIGNjLkludGVyc2VjdGlvbi5wb2x5Z29uUG9seWdvbihwb2ludHMxLCBwb2ludHMyKVxuICAgIH1cblxuXG4gICAgLyoqXG4gICAgICog6I635Y+W6LSd5aGe5bCU5puy57q/IOaPkuWAvOeCuSBcbiAgICAgKiBAcGFyYW0gcG9zTGlzdCDlnZDmoIfliJfooajvvJrotbfnoIHkuInkuKrngrlcbiAgICAgKiBAcGFyYW0gdCBcbiAgICAgKi9cbiAgICBwdWJsaWMgc3RhdGljIGdldEJlcnppUG9zKHBvc0xpc3Q6IGNjLlZlYzJbXSwgdDogbnVtYmVyKSB7XG4gICAgICAgIGxldCB4TGlzdDogbnVtYmVyW10gPSBbXTtcbiAgICAgICAgbGV0IHlMaXN0OiBudW1iZXJbXSA9IFtdO1xuICAgICAgICBmb3IgKGxldCBwb3Mgb2YgcG9zTGlzdCkge1xuICAgICAgICAgICAgeExpc3QucHVzaChwb3MueClcbiAgICAgICAgICAgIHlMaXN0LnB1c2gocG9zLnkpXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGNjLnYyKHRoaXMuZ2V0QmVyemlOdW0oeExpc3QsIHQpLCB0aGlzLmdldEJlcnppTnVtKHlMaXN0LCB0KSlcbiAgICB9XG4gICAgcHJpdmF0ZSBzdGF0aWMgZ2V0QmVyemlOdW0obnVtTGlzdDogbnVtYmVyW10sIHQ6IG51bWJlcikge1xuICAgICAgICBpZiAobnVtTGlzdC5sZW5ndGggPT0gMSkge1xuICAgICAgICAgICAgcmV0dXJuIG51bUxpc3RbMF07XG4gICAgICAgIH1cbiAgICAgICAgbGV0IGNoYXpoaTogbnVtYmVyW10gPSBbXTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDAsIGxlbiA9IG51bUxpc3QubGVuZ3RoOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBwMCA9IG51bUxpc3RbaV07XG4gICAgICAgICAgICBsZXQgcDEgPSBudW1MaXN0W2kgKyAxXTtcbiAgICAgICAgICAgIGlmIChwMCAhPSBudWxsICYmIHAxICE9IG51bGwpIHtcbiAgICAgICAgICAgICAgICBjaGF6aGkucHVzaCgoMSAtIHQpICogcDAgKyB0ICogcDEpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5nZXRCZXJ6aU51bShjaGF6aGksIHQpXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgLyoqXG4gICAgICogQSrlr7vot69cbiAgICAgKiBAcGFyYW0gbWFwIOWcsOWbvuS6jOe7tOaVsOe7hFxuICAgICAqIEBwYXJhbSBzdGFydFBvdCDlr7vot6/otbflp4vngrlcbiAgICAgKiBAcGFyYW0gZW5kUG90IOWvu+i3r+e7iOeCuVxuICAgICAqIEBwYXJhbSBvcGVuTGlzdCDlvIDlkIjpmJ/liJcg6buY6K6k5Lygc3RhcnRQb3RcbiAgICAgKiBAcGFyYW0gY2xvc2VMaXN0IOmXreWQiOmYn+WIl1xuICAgICAqIEBwYXJhbSBmaW5kTmV4dFBvcyDkuIvkuKroioLngrnlj6/otbDot6/lvoTov63ku6PmlbDnu4RcbiAgICAgKiBAcGFyYW0gdHJhZmZpY0NvbmRpdGlvbnMg5Y+v6KGM6LWw6KeE5YiZXG4gICAgICogQHBhcmFtIG91dFBhdGhQb3RzICBvdXTlj4LmlbAg5pyA57uI6Lev5b6EXG4gICAgICogQHJldHVybiDmnIDnu4jot6/lvoRcbiAgICAgKi9cbiAgICBzdGF0aWMgYVN0YXJQYXRoRmluZDxUPihcbiAgICAgICAgbWFwOiBUW11bXSxcbiAgICAgICAgc3RhcnRQb3Q6IEFTdGFyUG90LFxuICAgICAgICBlbmRQb3Q6IEFTdGFyUG90LFxuICAgICAgICBvcGVuTGlzdDogQVN0YXJQb3RbXSxcbiAgICAgICAgY2xvc2VMaXN0OiBDbG9zZUFTdGFyUG90TWFwLFxuICAgICAgICBmaW5kTmV4dFBvczogQVN0YXJQb3RbXSxcbiAgICAgICAgdHJhZmZpY0NvbmRpdGlvbnM6IChub3dQb3Q6IFQsIG5leHRQb3Q6IFQpID0+IGJvb2xlYW4sXG4gICAgICAgIG91dFBhdGhQb3RzOiBBU3RhclBvdFtdKTogQVN0YXJQb3RbXSB7XG4gICAgICAgIC8qXG4gICAgICAgICAqICAg6LCD55So56S65L6LXG4gICAgICAgICAgICBjb25zdCBsaXN0OiBBU3RhclBvdFtdID0gW107XG4gICAgICAgICAgICBjb25zdCBvcGVuTGlzdCA9IFtuZXcgQVN0YXJQb3QoMCwgMCwgbnVsbCldO1xuICAgICAgICAgICAgY29uc3Qgc3RhcnRQb3QgPSBuZXcgQVN0YXJQb3QoMCwgMCwgbnVsbCk7XG4gICAgICAgICAgICBjb25zdCBlbmRQb3QgPSBuZXcgQVN0YXJQb3QodGhpcy5jZWxsU2l6ZSAtIDEsIHRoaXMuY2VsbFNpemUgLSAxLCBudWxsKTtcbiAgICAgICAgICAgIGNvbnN0IGZpbmRQb3RzID0gW1xuICAgICAgICAgICAgICAgIG5ldyBBU3RhclBvdCgwLCAxLCBudWxsKSxcbiAgICAgICAgICAgICAgICBuZXcgQVN0YXJQb3QoMCwgLTEsIG51bGwpLFxuICAgICAgICAgICAgICAgIG5ldyBBU3RhclBvdCgxLCAwLCBudWxsKSxcbiAgICAgICAgICAgICAgICBuZXcgQVN0YXJQb3QoLTEsIDAsIG51bGwpLFxuICAgICAgICAgICAgXTtcbiAgICAgICAgICAgIGRhdGFfY29udHJvbC5hU3RhclBhdGhGaW5kKFxuICAgICAgICAgICAgICAgIHRoaXMubV9kZXNrLFxuICAgICAgICAgICAgICAgIHN0YXJ0UG90LFxuICAgICAgICAgICAgICAgIGVuZFBvdCxcbiAgICAgICAgICAgICAgICBvcGVuTGlzdCxcbiAgICAgICAgICAgICAgICB7fSxcbiAgICAgICAgICAgICAgICBmaW5kUG90cyxcbiAgICAgICAgICAgICAgICBjdXJyRmluZCA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBjdXJyRmluZC50eXBlICE9IFBvdFR5cGUuU1RPUDtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGxpc3RcbiAgICAgICAgICAgICk7XG4gICAgICAgICovXG4gICAgICAgIC8v5om+5Yiwb3BlbumYn+WIl+mHjCBnaOi3neemu+acgOi/keeahOeCuVxuICAgICAgICBpZiAob3Blbkxpc3QubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgbGV0IGZpID0gMDtcbiAgICAgICAgICAgIGxldCBtaW5EaXN0YW5jZSA9IG51bGw7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG9wZW5MaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgY3VyckkgPSBvcGVuTGlzdFtpXTtcbiAgICAgICAgICAgICAgICAvLyBsZXQgZGlzdGFuY2VJID0gTWF0aC5zcXJ0KFxuICAgICAgICAgICAgICAgIC8vICAgICAvL01hdGguYWJzKGN1cnJJLmkgLSBzdGFydFBvdC5pKVxuICAgICAgICAgICAgICAgIC8vICAgICAvL01hdGguYWJzKGN1cnJJLnBhcmVudENvdW50KVxuICAgICAgICAgICAgICAgIC8vICAgICBNYXRoLnBvdyhNYXRoLmFicyhjdXJySS5wYXJlbnRDb3VudCksIDIpICsgTWF0aC5wb3coTWF0aC5hYnMoY3VyckkuaiAtIHN0YXJ0UG90LmopLCAyKVxuICAgICAgICAgICAgICAgIC8vICk7XG4gICAgICAgICAgICAgICAgbGV0IGRpc3RhbmNlUyA9IE1hdGguc3FydChcbiAgICAgICAgICAgICAgICAgICAgTWF0aC5wb3coTWF0aC5hYnMoY3VyckkuaSAtIHN0YXJ0UG90LmkpLCAyKSArIE1hdGgucG93KE1hdGguYWJzKGN1cnJJLmogLSBzdGFydFBvdC5qKSwgMilcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIGxldCBkaXN0YW5jZUUgPSBNYXRoLnNxcnQoXG4gICAgICAgICAgICAgICAgICAgIE1hdGgucG93KE1hdGguYWJzKGN1cnJJLmkgLSBlbmRQb3QuaSksIDIpICsgTWF0aC5wb3coTWF0aC5hYnMoY3VyckkuaiAtIGVuZFBvdC5qKSwgMilcbiAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgIGxldCBkaXN0YW5jZUkgPSBkaXN0YW5jZVMgKyBkaXN0YW5jZUU7XG4gICAgICAgICAgICAgICAgaWYgKG1pbkRpc3RhbmNlID09IG51bGwgfHwgZGlzdGFuY2VJIDwgbWluRGlzdGFuY2UpIHtcbiAgICAgICAgICAgICAgICAgICAgZmkgPSBpO1xuICAgICAgICAgICAgICAgICAgICBtaW5EaXN0YW5jZSA9IGRpc3RhbmNlSTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZXQgZlBvdFVuaXQgPSBvcGVuTGlzdFtmaV07XG4gICAgICAgICAgICAvLyBPMUhELmVtaXQoJ2RyYXdPbmUnLCBmUG90VW5pdCwgY2MuQ29sb3IuR1JBWSk7XG4gICAgICAgICAgICAvL+WIsOi+vuebruagh+eCuVxuICAgICAgICAgICAgaWYgKGZQb3RVbml0LmkgPT0gZW5kUG90LmkgJiYgZlBvdFVuaXQuaiA9PSBlbmRQb3Quaikge1xuICAgICAgICAgICAgICAgIC8vXG4gICAgICAgICAgICAgICAgb3V0UGF0aFBvdHMubGVuZ3RoID0gMDtcbiAgICAgICAgICAgICAgICBsZXQgcCA9IGZQb3RVbml0O1xuICAgICAgICAgICAgICAgIC8v5Y+N5ZCR5om+5Ye66Lev5b6EXG4gICAgICAgICAgICAgICAgd2hpbGUgKHApIHtcbiAgICAgICAgICAgICAgICAgICAgb3V0UGF0aFBvdHMucHVzaChwKTtcbiAgICAgICAgICAgICAgICAgICAgcCA9IHAucGFyZW50O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAvL+WAkuW6j+WNs+S4uui3r+W+hFxuICAgICAgICAgICAgICAgIG91dFBhdGhQb3RzLnJldmVyc2UoKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY2xvc2VMaXN0W2Ake2ZQb3RVbml0Lml9LSR7ZlBvdFVuaXQuan1gXSA9IHRydWU7XG4gICAgICAgICAgICAgICAgLy8gY2xvc2VMaXN0LnB1c2goZlBvdFVuaXQpO1xuICAgICAgICAgICAgICAgIG9wZW5MaXN0LnNwbGljZShmaSwgMSk7XG4gICAgICAgICAgICAgICAgLy/mlrnlkJFcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBkaXIgb2YgZmluZE5leHRQb3MpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGN1RGlyID0gbmV3IEFTdGFyUG90KGZQb3RVbml0LmkgKyBkaXIuaSwgZlBvdFVuaXQuaiArIGRpci5qLCBmUG90VW5pdCk7XG4gICAgICAgICAgICAgICAgICAgIC8v6L6555WM5aSWIOS4jeWKoFxuICAgICAgICAgICAgICAgICAgICBpZiAoY3VEaXIuaSA+PSBtYXAubGVuZ3RoIHx8IGN1RGlyLmkgPCAwIHx8IGN1RGlyLmogPj0gbWFwWzBdLmxlbmd0aCB8fCBjdURpci5qIDwgMCkgY29udGludWU7XG4gICAgICAgICAgICAgICAgICAgIC8v5LiN5ruh6Laz5p2h5Lu25qC85a2QIOS4jeWKoFxuICAgICAgICAgICAgICAgICAgICBpZiAoIXRyYWZmaWNDb25kaXRpb25zKG1hcFtmUG90VW5pdC5pXVtmUG90VW5pdC5qXSwgbWFwW2N1RGlyLmldW2N1RGlyLmpdKSkgY29udGludWU7XG4gICAgICAgICAgICAgICAgICAgIC8v5bey57uP5Zyo5YWz6Zet6Zif5YiXIOS4jeWKoFxuICAgICAgICAgICAgICAgICAgICBpZiAoY2xvc2VMaXN0W2Ake2N1RGlyLml9LSR7Y3VEaXIuan1gXSkgY29udGludWU7XG4gICAgICAgICAgICAgICAgICAgIC8v5LiN5Zyo5omT5byA6Zif5YiXIOWKoOWFpVxuICAgICAgICAgICAgICAgICAgICBpZiAoIWN1RGlyLmluTGlzdChvcGVuTGlzdCkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG9wZW5MaXN0LnB1c2goY3VEaXIpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIC8v5omT5byA6Zif5YiX5pyJ54K5XG4gICAgICAgICAgICAgICAgaWYgKG9wZW5MaXN0Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5hU3RhclBhdGhGaW5kKG1hcCwgc3RhcnRQb3QsIGVuZFBvdCwgb3Blbkxpc3QsIGNsb3NlTGlzdCwgZmluZE5leHRQb3MsIHRyYWZmaWNDb25kaXRpb25zLCBvdXRQYXRoUG90cyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ+ayoeacieWIsOi+vuebruagh+e7iOeCuScpO1xuICAgICAgICAgICAgLy8gb3V0UGF0aFBvdHMubGVuZ3RoID0gMDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gb3V0UGF0aFBvdHM7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIOiOt+W+l+maj+acuuaVsO+8iOWMheWQq+Wwj+aVsOmDqOWIhu+8iVxuICAgICAqIEBwYXJhbSBtaW5OdW0gXG4gICAgICogQHBhcmFtIG1heE51bSBcbiAgICAgKiBAcmV0dXJucyBcbiAgICAgKi9cbiAgICBzdGF0aWMgcmFuZG9tTnVtKG1pbk51bTogbnVtYmVyLCBtYXhOdW06IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIHN3aXRjaCAoYXJndW1lbnRzLmxlbmd0aCkge1xuICAgICAgICAgICAgY2FzZSAxOlxuICAgICAgICAgICAgICAgIHJldHVybiBNYXRoLnJhbmRvbSgpICogbWluTnVtICsgMTtcbiAgICAgICAgICAgIGNhc2UgMjpcbiAgICAgICAgICAgICAgICByZXR1cm4gTWF0aC5yYW5kb20oKSAqIChtYXhOdW0gLSBtaW5OdW0pICsgbWluTnVtO1xuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm4gMDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+W+l+maj+acuuaVsO+8jOWPquWPluaVtOaVsOmDqOWIhlxuICAgICAqIEBwYXJhbSBtaW5OdW0gXG4gICAgICogQHBhcmFtIG1heE51bSBcbiAgICAgKiBAcmV0dXJucyBcbiAgICAgKi9cbiAgICBzdGF0aWMgcmFuZG9tTnVtSW50KG1pbk51bTogbnVtYmVyLCBtYXhOdW06IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIGxldCBudW0gPSB0aGlzLnJhbmRvbU51bShtaW5OdW0sIG1heE51bSk7XG4gICAgICAgIHJldHVybiBNYXRoLnJvdW5kKG51bSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6ZqP5py66I635b6X5aSa5Liq6ZqP5py65pWwXG4gICAgICogQHBhcmFtIG1pbk51bSBcbiAgICAgKiBAcGFyYW0gbWF4TnVtIFxuICAgICAqIEBwYXJhbSBjb3VudCBcbiAgICAgKiBAcmV0dXJucyBcbiAgICAgKi9cbiAgICBzdGF0aWMgcmFuZG9tSW50TnVtKG1pbk51bTogbnVtYmVyLCBtYXhOdW06IG51bWJlciwgY291bnQ6IG51bWJlcikge1xuICAgICAgICBsZXQgc3BhY2UgPSBtYXhOdW0gLSBtaW5OdW0rMTtcbiAgICAgICAgaWYgKGNvdW50ID4gc3BhY2UpIHtcbiAgICAgICAgICAgIGNvdW50ID0gc3BhY2U7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHJldE51bTogbnVtYmVyW10gPSBbXTtcbiAgICAgICAgd2hpbGUoY291bnQgPiAwKSB7XG4gICAgICAgICAgICBsZXQgbnVtID0gdGhpcy5yYW5kb21OdW1JbnQobWluTnVtLCBtYXhOdW0pO1xuICAgICAgICAgICAgaWYgKHJldE51bS5pbmRleE9mKG51bSkgPT0gLTEpIHtcbiAgICAgICAgICAgICAgICByZXROdW0ucHVzaChudW0pO1xuICAgICAgICAgICAgICAgIGNvdW50LS07XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJldE51bTtcbiAgICB9XG59XG5leHBvcnQgaW50ZXJmYWNlIENsb3NlQVN0YXJQb3RNYXAge1xuICAgIFtpajogc3RyaW5nXTogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGNsYXNzIEFTdGFyUG90IHtcbiAgICBpOiBudW1iZXI7XG4gICAgajogbnVtYmVyO1xuICAgIHBhcmVudDogQVN0YXJQb3Q7XG4gICAgcGFyZW50Q291bnQ6IG51bWJlcjtcblxuICAgIGNvbnN0cnVjdG9yKGk6IG51bWJlciwgajogbnVtYmVyLCBwYXJlbnQ6IEFTdGFyUG90KSB7XG4gICAgICAgIHRoaXMuaSA9IGk7XG4gICAgICAgIHRoaXMuaiA9IGo7XG4gICAgICAgIHRoaXMucGFyZW50ID0gcGFyZW50O1xuICAgICAgICB0aGlzLnBhcmVudENvdW50ID0gMDtcbiAgICAgICAgaWYgKHBhcmVudCkge1xuICAgICAgICAgICAgdGhpcy5wYXJlbnRDb3VudCA9IHBhcmVudC5wYXJlbnRDb3VudCArIDE7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBlcXVhbHMob3RoZXI6IEFTdGFyUG90KTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiBvdGhlci5pID09IHRoaXMuaSAmJiBvdGhlci5qID09IHRoaXMuajtcbiAgICB9XG5cbiAgICBpbkxpc3QobGlzdDogQVN0YXJQb3RbXSk6IGJvb2xlYW4ge1xuICAgICAgICBmb3IgKGxldCBwIG9mIGxpc3QpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmVxdWFscyhwKSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=