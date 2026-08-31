
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/ziManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c8cc2IitoJBTb4uc8CWiD5w', 'ziManager');
// scripts/engines/managers/ziManager.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ziDiMap = exports.ziBiMap = void 0;
var ziBi_json_1 = require("../configs/ziBi_json");
var zi_json_1 = require("../configs/zi_json");
var zi_jsonTwo_1 = require("../configs/zi_jsonTwo");
var superManager_1 = require("./superManager");
var ziBiMap = /** @class */ (function () {
    function ziBiMap() {
    }
    return ziBiMap;
}());
exports.ziBiMap = ziBiMap;
var ziDiMap = /** @class */ (function () {
    function ziDiMap() {
    }
    return ziDiMap;
}());
exports.ziDiMap = ziDiMap;
var ziManager = /** @class */ (function (_super) {
    __extends(ziManager, _super);
    function ziManager() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        //
        _this.className = '字管理';
        //字表映射
        _this.m_ziBiList = [];
        _this.m_ziBiMap = new ziBiMap();
        //字表 按笔画的2维数组
        _this.m_ziDiList = [];
        _this.m_ziDiHuaList = [];
        _this.m_ziDiHuaMap = [];
        _this.m_ziDiMap = new ziDiMap();
        //字表 按笔画的2维数组 俩笔模式
        _this.m_ziDiListOfWT = [];
        _this.m_ziDiHuaListOfWT = [];
        _this.m_ziDiHuaMapOfWT = [];
        _this.m_ziDiMapOfWT = new ziDiMap();
        return _this;
    }
    ziManager.prototype.loadManager = function () {
        var _this = this;
        return new Promise(function (resolve, reject) {
            _super.prototype.loadManager.call(_this);
            //字
            _this.m_ziBiList = ziBi_json_1.ziBi_json();
            for (var _i = 0, _a = _this.m_ziBiList; _i < _a.length; _i++) {
                var zb = _a[_i];
                _this.m_ziBiMap[zb.id] = zb;
            }
            //字笔划
            _this.m_ziDiList = zi_json_1.ziDi_json();
            for (var _b = 0, _c = _this.m_ziDiList; _b < _c.length; _b++) {
                var zd = _c[_b];
                var biCount = zd.biCount;
                //
                if (null == _this.m_ziDiHuaList[biCount]) {
                    _this.m_ziDiHuaList[biCount] = [];
                }
                _this.m_ziDiHuaList[biCount].push(zd);
                //笔划MAP
                if (null == _this.m_ziDiHuaMap[biCount]) {
                    _this.m_ziDiHuaMap[biCount] = new ziDiMap();
                }
                _this.m_ziDiHuaMap[biCount][zd.id] = zd;
                //
                _this.m_ziDiMap[zd.id] = zd;
            }
            _this.m_ziDiListOfWT = zi_jsonTwo_1.ziDi_jsonWT();
            for (var _d = 0, _e = _this.m_ziDiListOfWT; _d < _e.length; _d++) {
                var zd = _e[_d];
                var biCount = zd.biCount;
                //
                if (null == _this.m_ziDiHuaListOfWT[biCount]) {
                    _this.m_ziDiHuaListOfWT[biCount] = [];
                }
                _this.m_ziDiHuaListOfWT[biCount].push(zd);
                //笔划MAP
                if (null == _this.m_ziDiHuaMapOfWT[biCount]) {
                    _this.m_ziDiHuaMapOfWT[biCount] = new ziDiMap();
                }
                _this.m_ziDiHuaMapOfWT[biCount][zd.id] = zd;
                //
                _this.m_ziDiMapOfWT[zd.id] = zd;
            }
            resolve();
        });
    };
    /**
     * 获取字信息
     * @param id
     */
    ziManager.prototype.getZiDiInfo = function (id) {
        return this.m_ziDiMap[id];
    };
    ziManager.prototype.getZiDiInfoOfWT = function (id) {
        return this.m_ziDiMapOfWT[id];
    };
    /**
     * 获取指定笔画数所有字
     * @param biCount
     */
    ziManager.prototype.getZiDiMapOfBiCount = function (biCount) {
        return this.m_ziDiHuaMap[biCount];
    };
    ziManager.prototype.getZiDiMapOfBiCountOfWT = function (biCount) {
        return this.m_ziDiHuaMapOfWT[biCount];
    };
    /**
     * 获取笔划信息
     * @param id
     * */
    ziManager.prototype.getZiBiInfo = function (id) {
        return this.m_ziBiMap[id];
    };
    ziManager.prototype.getMakeZi = function (zId, bId, makeP) {
        var zInfo = this.getZiDiInfo(zId);
        //
        var descBiCount = zInfo.biCount + 1;
        //获取对应笔画的字
        var ziMap = this.getZiDiMapOfBiCount(descBiCount);
        //
        var isHaveBf = false;
        //
        for (var ziId in ziMap) {
            var zi = ziMap[ziId];
            //
            if (!zi.makeList)
                continue;
            for (var _i = 0, _a = zi.makeList; _i < _a.length; _i++) {
                var make = _a[_i];
                //单字 和 字笔划对应
                if (make.z == zId && make.b == bId) {
                    isHaveBf = true;
                    //并且位置合法
                    for (var _b = 0, _c = make.zbPoss; _b < _c.length; _b++) {
                        var pos = _c[_b];
                        if (makeP.start == pos.start && makeP.end == pos.end) {
                            return ziId;
                        }
                    }
                }
            }
        }
        if (isHaveBf) {
            return 'have';
        }
        return null;
    };
    ziManager.prototype.getMakeZiEx = function (zId, bId, makeP) {
        var zInfo = this.getZiDiInfoOfWT(zId);
        //
        var descBiCount = zInfo.biCount + 2;
        //获取对应笔画的字
        var ziMap = this.getZiDiMapOfBiCountOfWT(descBiCount);
        //
        var isHaveBf = false;
        //
        for (var ziId in ziMap) {
            var zi = ziMap[ziId];
            //
            if (!zi.makeList)
                continue;
            for (var _i = 0, _a = zi.makeList; _i < _a.length; _i++) {
                var make = _a[_i];
                //
                var ziBiArray = make.b.split(" ", 2);
                if (!(make.z == zId))
                    continue;
                var eachOfWord = this.splitZbPosArray(zId, ziBiArray, make.zbPoss);
                //单字 和 字笔划对应
                if (make.z == zId) {
                    isHaveBf = true;
                    //并且位置合法
                    var location = this.isLocation(makeP, eachOfWord, bId);
                    if (location) {
                        return ziId;
                    }
                }
            }
        }
        if (isHaveBf) {
            return 'have';
        }
        return null;
    };
    /**
    * 判断笔划对应位置是否合法
    * @param finger
    * @param afterSplit
    * @param wStructArray
    * @return ziMake[]
    */
    ziManager.prototype.isLocation = function (finger, afterSplit, wStructArray) {
        var isLocaLeagl = false;
        var isFristLegl = false; //第一笔合法
        for (var _i = 0, wStructArray_1 = wStructArray; _i < wStructArray_1.length; _i++) {
            var iWStruct = wStructArray_1[_i];
            var _loop_1 = function (iZiMake) {
                if (iZiMake.b == iWStruct.id) {
                    for (var _i = 0, _a = iZiMake.zbPoss; _i < _a.length; _i++) {
                        var pos = _a[_i];
                        //第一笔
                        if (!isFristLegl && finger[0].start == pos.start && finger[0].end == pos.end) {
                            isFristLegl = true;
                            break;
                        }
                        if (isFristLegl && finger[1].start == pos.start && finger[1].end == pos.end) {
                            isLocaLeagl = true;
                            break;
                        }
                    }
                    afterSplit = afterSplit.filter(function (item) { return item != iZiMake; });
                    return "break";
                }
            };
            for (var _a = 0, afterSplit_1 = afterSplit; _a < afterSplit_1.length; _a++) {
                var iZiMake = afterSplit_1[_a];
                var state_1 = _loop_1(iZiMake);
                if (state_1 === "break")
                    break;
            }
        }
        return isLocaLeagl;
    };
    /**
     * 根据start：0 end：0划分数组 每一笔划对应一个位置数组
     * @param zId
     * @param wordTwo(俩笔)
     * @param posArrOfMPos
     * @return ziMake[]
     */
    ziManager.prototype.splitZbPosArray = function (zId, wordTwo, posArrOfMPos) {
        //
        var ziMakeArray = [];
        var isSentinel = false; //哨兵start:0 end:0 
        // let isSentinels: number = 0;//哨兵start:0 end:0        
        var mPosFrist = [];
        var mPosSecond = [];
        var array = {};
        for (var _i = 0, posArrOfMPos_1 = posArrOfMPos; _i < posArrOfMPos_1.length; _i++) {
            var pos = posArrOfMPos_1[_i];
            if (!(pos.start == 0 && pos.end == 0)) {
                if (isSentinel) {
                    mPosSecond.push(pos);
                    // array[isSentinels].zbPoss.push(pos);
                    continue;
                }
                mPosFrist.push(pos);
            }
            if (pos.start == 0 && pos.end == 0) {
                isSentinel = true;
                // isSentinels++;
                continue;
            }
        }
        for (var index = 0; index < wordTwo.length; index++) {
            var ziMakeMessage = void 0;
            if (index == 0) {
                ziMakeMessage = {
                    z: zId,
                    b: wordTwo[index],
                    zbPoss: mPosFrist,
                };
            }
            if (index == 1) {
                ziMakeMessage = {
                    z: zId,
                    b: wordTwo[index],
                    zbPoss: mPosSecond,
                };
            }
            ziMakeArray.push(ziMakeMessage);
        }
        return ziMakeArray;
    };
    /**
     * 获取坐标对应的田字坐标
     * @param vc2
     */
    ziManager.prototype.getMakePosOfVec2 = function (vc2, size) {
        var oneSize = size.width / 3;
        var oneHref = oneSize / 2;
        //
        var x = 1;
        if (vc2.x > -oneHref && vc2.x < oneHref)
            x = 2;
        else if (vc2.x > oneHref)
            x = 3;
        //
        var y = 0;
        if (vc2.y < oneHref && vc2.y > -oneHref)
            y = 1;
        else if (vc2.y < -oneHref)
            y = 2;
        //
        var xy = y * 3 + x;
        return xy;
    };
    /**
     * 获取能组成的所有字
     * @param srcZiId 单字
     */
    ziManager.prototype.getCanMakeDoZiIds = function (srcZiId) {
        var srcZiInfo = this.getZiDiInfo(srcZiId);
        var allCountZis = this.getZiDiMapOfBiCount(srcZiInfo.biCount + 1);
        var ziIdList = [];
        for (var id in allCountZis) {
            var zi = allCountZis[id];
            //
            if (!zi.makeList)
                continue;
            for (var _i = 0, _a = zi.makeList; _i < _a.length; _i++) {
                var make = _a[_i];
                if (make.z == srcZiId) {
                    ziIdList.push(zi.id);
                }
            }
        }
        return ziIdList;
    };
    /**
     * 获取能组成的所有字 俩笔
     * @param srcZiId 单字
     */
    ziManager.prototype.getCanMakeDoZiIdsEx = function (srcZiId) {
        var srcZiInfo = this.getZiDiInfoOfWT(srcZiId);
        var allCountZis = this.getZiDiMapOfBiCountOfWT(srcZiInfo.biCount + 2);
        var ziIdList = [];
        for (var id in allCountZis) {
            var zi = allCountZis[id];
            //
            if (!zi.makeList)
                continue;
            for (var _i = 0, _a = zi.makeList; _i < _a.length; _i++) {
                var make = _a[_i];
                if (make.z == srcZiId) {
                    ziIdList.push(zi.id);
                }
            }
        }
        return ziIdList;
    };
    /**
     * 查找能组成的字
     * @param biIds 有序笔划
     * */
    ziManager.prototype.findCanMakZiIds = function (biIds) {
        var biCount = biIds.length;
        var srcZiArray = this.getZiDiMapOfBiCount(biCount);
        var ziOks = [];
        //
        for (var id in srcZiArray) {
            var zi = srcZiArray[id];
            if (this.isCalcSuccessZiIdOfBiIds(zi, biIds)) {
                ziOks.push(zi.id);
            }
        }
        //
        return ziOks;
    };
    ziManager.prototype.findCanMakZiIdsOfWT = function (biIds) {
        var biCount = biIds.length;
        var srcZiArray = this.getZiDiMapOfBiCountOfWT(biCount);
        var ziOks = [];
        //
        for (var id in srcZiArray) {
            var zi = srcZiArray[id];
            if (this.isCalcSuccessZiIdOfBiIds(zi, biIds)) {
                ziOks.push(zi.id);
            }
        }
        //
        return ziOks;
    };
    /**
     * 是否匹配
     * @param ziId 字ID
     * @param biIds 笔划有序ID
     */
    ziManager.prototype.isCalcSuccessZiIdOfBiIds = function (ziInfo, biIds) {
        //
        var orderBiList = ziInfo.orderBiList;
        //
        if (!orderBiList)
            return false;
        //
        if (biIds.length != orderBiList.length) {
            return false;
        }
        //
        var needRightCount = orderBiList.length;
        //容错次数
        var canWrongCount = 0;
        if (needRightCount >= 20) {
            canWrongCount = 2;
        }
        else if (needRightCount >= 10) {
            canWrongCount = 1;
        }
        else {
            canWrongCount = 0;
        }
        for (var i = 0; i < biIds.length; i++) {
            if (biIds[i] == orderBiList[i])
                continue;
            //模糊判断
            if (orderBiList[i] == '丶' && biIds[i] == '㇏') {
            }
            else {
                canWrongCount--;
            }
            //错次数太多
            if (canWrongCount < 0) {
                return false;
            }
        }
        return true;
    };
    return ziManager;
}(superManager_1.default));
exports.default = ziManager;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXHppTWFuYWdlci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0Esa0RBQWlEO0FBQ2pELDhDQUErQztBQUMvQyxvREFBb0Q7QUFDcEQsK0NBQTBDO0FBaUQxQztJQUFBO0lBRUEsQ0FBQztJQUFELGNBQUM7QUFBRCxDQUZBLEFBRUMsSUFBQTtBQUZZLDBCQUFPO0FBSXBCO0lBQUE7SUFFQSxDQUFDO0lBQUQsY0FBQztBQUFELENBRkEsQUFFQyxJQUFBO0FBRlksMEJBQU87QUFJcEI7SUFBdUMsNkJBQVk7SUFBbkQ7UUFBQSxxRUFzWEM7UUFwWEcsRUFBRTtRQUNRLGVBQVMsR0FBVyxLQUFLLENBQUM7UUFDcEMsTUFBTTtRQUNFLGdCQUFVLEdBQVcsRUFBRSxDQUFDO1FBQ3hCLGVBQVMsR0FBWSxJQUFJLE9BQU8sRUFBRSxDQUFDO1FBQzNDLGFBQWE7UUFDTCxnQkFBVSxHQUFXLEVBQUUsQ0FBQztRQUN4QixtQkFBYSxHQUFhLEVBQUUsQ0FBQztRQUM3QixrQkFBWSxHQUFjLEVBQUUsQ0FBQztRQUM3QixlQUFTLEdBQVksSUFBSSxPQUFPLEVBQUUsQ0FBQztRQUMzQyxrQkFBa0I7UUFDVixvQkFBYyxHQUFXLEVBQUUsQ0FBQztRQUM1Qix1QkFBaUIsR0FBYSxFQUFFLENBQUM7UUFDakMsc0JBQWdCLEdBQWMsRUFBRSxDQUFDO1FBQ2pDLG1CQUFhLEdBQVksSUFBSSxPQUFPLEVBQUUsQ0FBQzs7SUFzV25ELENBQUM7SUFwV0csK0JBQVcsR0FBWDtRQUFBLGlCQTJDQztRQTFDRyxPQUFPLElBQUksT0FBTyxDQUFPLFVBQUMsT0FBTyxFQUFDLE1BQU07WUFDcEMsaUJBQU0sV0FBVyxZQUFFLENBQUM7WUFDcEIsR0FBRztZQUNILEtBQUksQ0FBQyxVQUFVLEdBQUcscUJBQVMsRUFBRSxDQUFDO1lBQzlCLEtBQWUsVUFBZSxFQUFmLEtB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QUFHLENBQUMsQ0FBQztRQUN0QixJQUFJLGNBQWMsSUFBSSxFQUFFLEVBQUU7WUFDdEIsYUFBYSxHQUFHLENBQUMsQ0FBQztTQUNyQjthQUFNLElBQUksY0FBYyxJQUFJLEVBQUUsRUFBRTtZQUM3QixhQUFhLEdBQUcsQ0FBQyxDQUFDO1NBQ3JCO2FBQU07WUFDSCxhQUFhLEdBQUcsQ0FBQyxDQUFDO1NBQ3JCO1FBQ0QsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEtBQUssQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDbkMsSUFBSSxLQUFLLENBQUMsQ0FBQyxDQUFDLElBQUksV0FBVyxDQUFDLENBQUMsQ0FBQztnQkFBRSxTQUFTO1lBQ3pDLE1BQU07WUFDTixJQUFJLFdBQVcsQ0FBQyxDQUFDLENBQUMsSUFBSSxHQUFHLElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQyxJQUFJLEdBQUcsRUFBRTthQUM3QztpQkFBTTtnQkFDSCxhQUFhLEVBQUUsQ0FBQzthQUNuQjtZQUNELE9BQU87WUFDUCxJQUFJLGFBQWEsR0FBRyxDQUFDLEVBQUU7Z0JBQ25CLE9BQU8sS0FBSyxDQUFDO2FBQ2hCO1NBQ0o7UUFDRCxPQUFPLElBQUksQ0FBQztJQUNoQixDQUFDO0lBQ0wsZ0JBQUM7QUFBRCxDQXRYQSxBQXNYQyxDQXRYc0Msc0JBQVksR0FzWGxEIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiXG5pbXBvcnQgeyB6aUJpX2pzb24gfSBmcm9tIFwiLi4vY29uZmlncy96aUJpX2pzb25cIjtcbmltcG9ydCB7IHppRGlfanNvbiB9IGZyb20gXCIuLi9jb25maWdzL3ppX2pzb25cIjtcbmltcG9ydCB7IHppRGlfanNvbldUIH0gZnJvbSBcIi4uL2NvbmZpZ3MvemlfanNvblR3b1wiO1xuaW1wb3J0IHN1cGVyTWFuYWdlciBmcm9tIFwiLi9zdXBlck1hbmFnZXJcIjtcblxuZXhwb3J0IGludGVyZmFjZSB6aUJpIHtcbiAgICAvL0lEIOW7uuiurueUqOWtl1xuICAgIGlkOiBzdHJpbmcsXG4gICAgLy9cbiAgICBuYW1lOiBzdHJpbmcsXG4gICAgLy/or7TmmI5cbiAgICBleHBsYWluOiBzdHJpbmcsXG59XG5cbi8v57uE5ZCI5Z2Q5qCHXG5leHBvcnQgaW50ZXJmYWNlIG1ha2VQb3Mge1xuICAgIHN0YXJ0OiBudW1iZXI7XG4gICAgZW5kOiBudW1iZXI7XG59XG5cbi8v57uE5oiQXG5leHBvcnQgaW50ZXJmYWNlIHppTWFrZSB7XG4gICAgLy/kuIDkuKrlrZdcbiAgICB6OiBzdHJpbmc7XG4gICAgLy/kuIDkuKrnrJTliJJcbiAgICBiOiBzdHJpbmc7XG4gICAgLyoqIOWFgeiuuOeahOS9jee9ruS/oeaBryDlpoLmsqHmnIkg5YiZ5peg5qGG5YaF6KeE5YiZXG4gICAgICogICDnlLBcbiAgICAgKiAgIDEgMiAzXG4gICAgICogICA0IDUgNlxuICAgICAqICAgNyA4IDlcbiAgICAgKi9cbiAgICB6YlBvc3M6IG1ha2VQb3NbXSxcbn1cblxuZXhwb3J0IGludGVyZmFjZSB6aURpIHtcbiAgICAvL0lE5bu66K6u55So5a2XXG4gICAgaWQ6IHN0cmluZztcbiAgICAvL1xuICAgIG5hbWU6IHN0cmluZztcbiAgICAvL+aAu+eslOWIklxuICAgIGJpQ291bnQ6IG51bWJlcjtcbiAgICAvL+aLvOmfs1xuICAgIHB5OiBzdHJpbmc7XG4gICAgLy/or7TmmI5cbiAgICBleHBsYWluOiBzdHJpbmc7XG4gICAgLy/lj6/mnaXoh6rnu4TlkIhcbiAgICBtYWtlTGlzdD86IHppTWFrZVtdO1xuICAgIC8v5pyJ5bqP56yU5YiS57uE5oiQXG4gICAgb3JkZXJCaUxpc3Q/OiBzdHJpbmdbXTtcbn1cblxuZXhwb3J0IGNsYXNzIHppQmlNYXAge1xuICAgIFtpZDogc3RyaW5nXTogemlCaTtcbn1cblxuZXhwb3J0IGNsYXNzIHppRGlNYXAge1xuICAgIFtpZDogc3RyaW5nXTogemlEaTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgemlNYW5hZ2VyIGV4dGVuZHMgc3VwZXJNYW5hZ2VyIHtcblxuICAgIC8vXG4gICAgcHJvdGVjdGVkIGNsYXNzTmFtZTogc3RyaW5nID0gJ+Wtl+euoeeQhic7XG4gICAgLy/lrZfooajmmKDlsIRcbiAgICBwcml2YXRlIG1femlCaUxpc3Q6IHppQmlbXSA9IFtdO1xuICAgIHByaXZhdGUgbV96aUJpTWFwOiB6aUJpTWFwID0gbmV3IHppQmlNYXAoKTtcbiAgICAvL+Wtl+ihqCDmjInnrJTnlLvnmoQy57u05pWw57uEXG4gICAgcHJpdmF0ZSBtX3ppRGlMaXN0OiB6aURpW10gPSBbXTtcbiAgICBwcml2YXRlIG1femlEaUh1YUxpc3Q6IHppRGlbXVtdID0gW107XG4gICAgcHJpdmF0ZSBtX3ppRGlIdWFNYXA6IHppRGlNYXBbXSA9IFtdO1xuICAgIHByaXZhdGUgbV96aURpTWFwOiB6aURpTWFwID0gbmV3IHppRGlNYXAoKTtcbiAgICAvL+Wtl+ihqCDmjInnrJTnlLvnmoQy57u05pWw57uEIOS/qeeslOaooeW8j1xuICAgIHByaXZhdGUgbV96aURpTGlzdE9mV1Q6IHppRGlbXSA9IFtdO1xuICAgIHByaXZhdGUgbV96aURpSHVhTGlzdE9mV1Q6IHppRGlbXVtdID0gW107XG4gICAgcHJpdmF0ZSBtX3ppRGlIdWFNYXBPZldUOiB6aURpTWFwW10gPSBbXTtcbiAgICBwcml2YXRlIG1femlEaU1hcE9mV1Q6IHppRGlNYXAgPSBuZXcgemlEaU1hcCgpO1xuXG4gICAgbG9hZE1hbmFnZXIoKSB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSxyZWplY3QpPT57XG4gICAgICAgICAgICBzdXBlci5sb2FkTWFuYWdlcigpO1xuICAgICAgICAgICAgLy/lrZdcbiAgICAgICAgICAgIHRoaXMubV96aUJpTGlzdCA9IHppQmlfanNvbigpO1xuICAgICAgICAgICAgZm9yIChsZXQgemIgb2YgdGhpcy5tX3ppQmlMaXN0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3ppQmlNYXBbemIuaWRdID0gemI7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvL+Wtl+eslOWIklxuICAgICAgICAgICAgdGhpcy5tX3ppRGlMaXN0ID0gemlEaV9qc29uKCk7XG4gICAgICAgICAgICBmb3IgKGxldCB6ZCBvZiB0aGlzLm1femlEaUxpc3QpIHtcbiAgICAgICAgICAgICAgICBsZXQge2JpQ291bnR9ID0gemQ7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICBpZiAobnVsbCA9PSB0aGlzLm1femlEaUh1YUxpc3RbYmlDb3VudF0pIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX3ppRGlIdWFMaXN0W2JpQ291bnRdID0gW107XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubV96aURpSHVhTGlzdFtiaUNvdW50XS5wdXNoKHpkKTtcbiAgICAgICAgICAgICAgICAvL+eslOWIkk1BUFxuICAgICAgICAgICAgICAgIGlmIChudWxsID09IHRoaXMubV96aURpSHVhTWFwW2JpQ291bnRdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubV96aURpSHVhTWFwW2JpQ291bnRdID0gbmV3IHppRGlNYXAoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5tX3ppRGlIdWFNYXBbYmlDb3VudF1bemQuaWRdID0gemQ7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICB0aGlzLm1femlEaU1hcFt6ZC5pZF0gPSB6ZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMubV96aURpTGlzdE9mV1QgPSB6aURpX2pzb25XVCgpO1xuICAgICAgICAgICAgZm9yIChsZXQgemQgb2YgdGhpcy5tX3ppRGlMaXN0T2ZXVCkge1xuICAgICAgICAgICAgICAgIGxldCB7YmlDb3VudH0gPSB6ZDtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGlmIChudWxsID09IHRoaXMubV96aURpSHVhTGlzdE9mV1RbYmlDb3VudF0pIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tX3ppRGlIdWFMaXN0T2ZXVFtiaUNvdW50XSA9IFtdO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLm1femlEaUh1YUxpc3RPZldUW2JpQ291bnRdLnB1c2goemQpO1xuICAgICAgICAgICAgICAgIC8v56yU5YiSTUFQXG4gICAgICAgICAgICAgICAgaWYgKG51bGwgPT0gdGhpcy5tX3ppRGlIdWFNYXBPZldUW2JpQ291bnRdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubV96aURpSHVhTWFwT2ZXVFtiaUNvdW50XSA9IG5ldyB6aURpTWFwKCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubV96aURpSHVhTWFwT2ZXVFtiaUNvdW50XVt6ZC5pZF0gPSB6ZDtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIHRoaXMubV96aURpTWFwT2ZXVFt6ZC5pZF0gPSB6ZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6I635Y+W5a2X5L+h5oGvXG4gICAgICogQHBhcmFtIGlkXG4gICAgICovXG4gICAgZ2V0WmlEaUluZm8oaWQ6IHN0cmluZykge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3ppRGlNYXBbaWRdO1xuICAgIH1cbiAgICBnZXRaaURpSW5mb09mV1QoaWQ6IHN0cmluZykge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3ppRGlNYXBPZldUW2lkXTtcbiAgICB9XG4gICAgLyoqXG4gICAgICog6I635Y+W5oyH5a6a56yU55S75pWw5omA5pyJ5a2XXG4gICAgICogQHBhcmFtIGJpQ291bnRcbiAgICAgKi9cbiAgICBnZXRaaURpTWFwT2ZCaUNvdW50KGJpQ291bnQ6IG51bWJlcik6IHppRGlNYXAge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3ppRGlIdWFNYXBbYmlDb3VudF07XG4gICAgfVxuICAgIGdldFppRGlNYXBPZkJpQ291bnRPZldUKGJpQ291bnQ6IG51bWJlcik6IHppRGlNYXAge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3ppRGlIdWFNYXBPZldUW2JpQ291bnRdO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+WPlueslOWIkuS/oeaBr1xuICAgICAqIEBwYXJhbSBpZFxuICAgICAqICovXG4gICAgZ2V0WmlCaUluZm8oaWQ6IHN0cmluZykge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3ppQmlNYXBbaWRdO1xuICAgIH1cblxuICAgIGdldE1ha2VaaSh6SWQ6IHN0cmluZywgYklkOiBzdHJpbmcsIG1ha2VQOiBtYWtlUG9zKTogc3RyaW5nIHtcbiAgICAgICAgbGV0IHpJbmZvID0gdGhpcy5nZXRaaURpSW5mbyh6SWQpO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgZGVzY0JpQ291bnQgPSB6SW5mby5iaUNvdW50ICsgMTtcbiAgICAgICAgLy/ojrflj5blr7nlupTnrJTnlLvnmoTlrZdcbiAgICAgICAgbGV0IHppTWFwID0gdGhpcy5nZXRaaURpTWFwT2ZCaUNvdW50KGRlc2NCaUNvdW50KTtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IGlzSGF2ZUJmOiBib29sZWFuID0gZmFsc2U7XG4gICAgICAgIC8vXG4gICAgICAgIGZvciAobGV0IHppSWQgaW4gemlNYXApIHtcbiAgICAgICAgICAgIGxldCB6aSA9IHppTWFwW3ppSWRdO1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIGlmICghemkubWFrZUxpc3QpIGNvbnRpbnVlO1xuICAgICAgICAgICAgZm9yIChsZXQgbWFrZSBvZiB6aS5tYWtlTGlzdCkge1xuICAgICAgICAgICAgICAgIC8v5Y2V5a2XIOWSjCDlrZfnrJTliJLlr7nlupRcbiAgICAgICAgICAgICAgICBpZiAobWFrZS56ID09IHpJZCAmJiBtYWtlLmIgPT0gYklkKSB7XG4gICAgICAgICAgICAgICAgICAgIGlzSGF2ZUJmID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgLy/lubbkuJTkvY3nva7lkIjms5VcbiAgICAgICAgICAgICAgICAgICAgZm9yIChsZXQgcG9zIG9mIG1ha2UuemJQb3NzKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAobWFrZVAuc3RhcnQgPT0gcG9zLnN0YXJ0ICYmIG1ha2VQLmVuZCA9PSBwb3MuZW5kKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHppSWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGlzSGF2ZUJmKSB7XG4gICAgICAgICAgICByZXR1cm4gJ2hhdmUnO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBnZXRNYWtlWmlFeCh6SWQ6IHN0cmluZywgYklkOiB6aUJpW10sIG1ha2VQOiBtYWtlUG9zW10pOiBzdHJpbmcge1xuICAgICAgICBsZXQgekluZm8gPSB0aGlzLmdldFppRGlJbmZvT2ZXVCh6SWQpO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgZGVzY0JpQ291bnQgPSB6SW5mby5iaUNvdW50ICsgMjtcbiAgICAgICAgLy/ojrflj5blr7nlupTnrJTnlLvnmoTlrZdcbiAgICAgICAgbGV0IHppTWFwID0gdGhpcy5nZXRaaURpTWFwT2ZCaUNvdW50T2ZXVChkZXNjQmlDb3VudCk7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBpc0hhdmVCZjogYm9vbGVhbiA9IGZhbHNlO1xuICAgICAgICAvL1xuICAgICAgICBmb3IgKGxldCB6aUlkIGluIHppTWFwKSB7XG4gICAgICAgICAgICBsZXQgemkgPSB6aU1hcFt6aUlkXTtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBpZiAoIXppLm1ha2VMaXN0KSBjb250aW51ZTtcbiAgICAgICAgICAgIGZvciAobGV0IG1ha2Ugb2YgemkubWFrZUxpc3QpIHtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGxldCB6aUJpQXJyYXk6IHN0cmluZ1tdID0gbWFrZS5iLnNwbGl0KFwiIFwiLCAyKTtcbiAgICAgICAgICAgICAgICBpZiAoIShtYWtlLnogPT0geklkKSkgY29udGludWU7XG4gICAgICAgICAgICAgICAgbGV0IGVhY2hPZldvcmQ6IHppTWFrZVtdID0gdGhpcy5zcGxpdFpiUG9zQXJyYXkoeklkLHppQmlBcnJheSwgbWFrZS56YlBvc3MpO1xuXG4gICAgICAgICAgICAgICAgLy/ljZXlrZcg5ZKMIOWtl+eslOWIkuWvueW6lFxuICAgICAgICAgICAgICAgIGlmIChtYWtlLnogPT0geklkKSB7XG4gICAgICAgICAgICAgICAgICAgIGlzSGF2ZUJmID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgLy/lubbkuJTkvY3nva7lkIjms5VcbiAgICAgICAgICAgICAgICAgICAgbGV0IGxvY2F0aW9uOiBib29sZWFuID0gdGhpcy5pc0xvY2F0aW9uKG1ha2VQLGVhY2hPZldvcmQsYklkKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGxvY2F0aW9uKXtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB6aUlkO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChpc0hhdmVCZikge1xuICAgICAgICAgICAgcmV0dXJuICdoYXZlJztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgIC8qKlxuICAgICAqIOWIpOaWreeslOWIkuWvueW6lOS9jee9ruaYr+WQpuWQiOazlVxuICAgICAqIEBwYXJhbSBmaW5nZXIgXG4gICAgICogQHBhcmFtIGFmdGVyU3BsaXRcbiAgICAgKiBAcGFyYW0gd1N0cnVjdEFycmF5XG4gICAgICogQHJldHVybiB6aU1ha2VbXVxuICAgICAqL1xuICAgIGlzTG9jYXRpb24oZmluZ2VyOiBtYWtlUG9zW10sIGFmdGVyU3BsaXQ6IHppTWFrZVtdLCB3U3RydWN0QXJyYXk6IHppQmlbXSk6IGJvb2xlYW57XG4gICAgICAgIGxldCBpc0xvY2FMZWFnbDogYm9vbGVhbiA9IGZhbHNlO1xuICAgICAgICBsZXQgaXNGcmlzdExlZ2w6Ym9vbGVhbiA9IGZhbHNlOy8v56ys5LiA56yU5ZCI5rOVXG4gICAgICAgIGZvciAobGV0IGlXU3RydWN0IG9mIHdTdHJ1Y3RBcnJheSl7XG4gICAgICAgICAgICBmb3IobGV0IGlaaU1ha2Ugb2YgYWZ0ZXJTcGxpdCl7ICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgaWYgKGlaaU1ha2UuYiA9PSBpV1N0cnVjdC5pZCl7XG4gICAgICAgICAgICAgICAgICAgIGZvciAobGV0IHBvcyBvZiBpWmlNYWtlLnpiUG9zcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgLy/nrKzkuIDnrJRcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICghaXNGcmlzdExlZ2wgJiYgZmluZ2VyWzBdLnN0YXJ0ID09IHBvcy5zdGFydCAmJiBmaW5nZXJbMF0uZW5kID09IHBvcy5lbmQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ZyaXN0TGVnbCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7ICBcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpc0ZyaXN0TGVnbCAmJiBmaW5nZXJbMV0uc3RhcnQgPT0gcG9zLnN0YXJ0ICYmIGZpbmdlclsxXS5lbmQgPT0gcG9zLmVuZCl7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNMb2NhTGVhZ2wgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrOyBcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBhZnRlclNwbGl0ID0gYWZ0ZXJTcGxpdC5maWx0ZXIoaXRlbSA9PiBpdGVtICE9IGlaaU1ha2UpO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGlzTG9jYUxlYWdsXG4gICAgfVxuICAgIC8qKlxuICAgICAqIOagueaNrnN0YXJ077yaMCBlbmTvvJow5YiS5YiG5pWw57uEIOavj+S4gOeslOWIkuWvueW6lOS4gOS4quS9jee9ruaVsOe7hFxuICAgICAqIEBwYXJhbSB6SWQgIFxuICAgICAqIEBwYXJhbSB3b3JkVHdvKOS/qeeslClcbiAgICAgKiBAcGFyYW0gcG9zQXJyT2ZNUG9zXG4gICAgICogQHJldHVybiB6aU1ha2VbXVxuICAgICAqL1xuICAgIHNwbGl0WmJQb3NBcnJheSh6SWQ6c3RyaW5nLCB3b3JkVHdvOiBzdHJpbmdbXSwgcG9zQXJyT2ZNUG9zOiBtYWtlUG9zW10pOiB6aU1ha2VbXXtcbiAgICAgICAgLy9cbiAgICAgICAgbGV0IHppTWFrZUFycmF5OiB6aU1ha2VbXSA9IFtdO1xuICAgICAgICBsZXQgaXNTZW50aW5lbDogYm9vbGVhbiA9IGZhbHNlOy8v5ZOo5YW1c3RhcnQ6MCBlbmQ6MCBcbiAgICAgICAgLy8gbGV0IGlzU2VudGluZWxzOiBudW1iZXIgPSAwOy8v5ZOo5YW1c3RhcnQ6MCBlbmQ6MCAgICAgICAgXG4gICAgICAgIGxldCBtUG9zRnJpc3Q6IG1ha2VQb3NbXSA9IFtdO1xuICAgICAgICBsZXQgbVBvc1NlY29uZDogbWFrZVBvc1tdID0gW107XG4gICAgICAgIGxldCBhcnJheTogYW55ID0ge307XG4gICAgICAgIGZvcihsZXQgcG9zIG9mIHBvc0Fyck9mTVBvcyl7XG4gICAgICAgICAgICBpZighKHBvcy5zdGFydCA9PSAwICYmIHBvcy5lbmQgPT0gMCkpe1xuICAgICAgICAgICAgICAgIGlmIChpc1NlbnRpbmVsKXtcbiAgICAgICAgICAgICAgICAgICAgbVBvc1NlY29uZC5wdXNoKHBvcyk7XG4gICAgICAgICAgICAgICAgICAgIC8vIGFycmF5W2lzU2VudGluZWxzXS56YlBvc3MucHVzaChwb3MpO1xuICAgICAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbVBvc0ZyaXN0LnB1c2gocG9zKTsgXG4gICAgICAgICAgICB9IFxuICAgICAgICAgICAgaWYocG9zLnN0YXJ0ID09IDAgJiYgcG9zLmVuZCA9PSAwKXtcbiAgICAgICAgICAgICAgICBpc1NlbnRpbmVsID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAvLyBpc1NlbnRpbmVscysrO1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfSAgXG4gICAgICAgIH1cbiAgICAgICAgZm9yKGxldCBpbmRleCA9IDA7IGluZGV4IDwgd29yZFR3by5sZW5ndGg7IGluZGV4Kyspe1xuICAgICAgICAgICAgbGV0IHppTWFrZU1lc3NhZ2U6IHppTWFrZTtcbiAgICAgICAgICAgIGlmIChpbmRleCA9PSAwKXtcbiAgICAgICAgICAgICAgICB6aU1ha2VNZXNzYWdlID0ge1xuICAgICAgICAgICAgICAgICAgICB6IDogeklkLFxuICAgICAgICAgICAgICAgICAgICBiIDogd29yZFR3b1tpbmRleF0sXG4gICAgICAgICAgICAgICAgICAgIHpiUG9zcyA6IG1Qb3NGcmlzdCxcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoaW5kZXggPT0gMSl7XG4gICAgICAgICAgICAgICAgemlNYWtlTWVzc2FnZSA9IHtcbiAgICAgICAgICAgICAgICAgICAgeiA6IHpJZCxcbiAgICAgICAgICAgICAgICAgICAgYiA6IHdvcmRUd29baW5kZXhdLFxuICAgICAgICAgICAgICAgICAgICB6YlBvc3MgOiBtUG9zU2Vjb25kLFxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHppTWFrZUFycmF5LnB1c2goemlNYWtlTWVzc2FnZSk7IFxuICAgICAgICB9XG4gICAgICAgICBcbiAgICAgICAgcmV0dXJuIHppTWFrZUFycmF5O1xuICAgIH1cbiAgICAvKipcbiAgICAgKiDojrflj5blnZDmoIflr7nlupTnmoTnlLDlrZflnZDmoIdcbiAgICAgKiBAcGFyYW0gdmMyXG4gICAgICovXG4gICAgZ2V0TWFrZVBvc09mVmVjMih2YzI6IGNjLlZlYzIsIHNpemU6IGNjLlNpemUpOiBudW1iZXIge1xuICAgICAgICBsZXQgb25lU2l6ZSA9IHNpemUud2lkdGggLyAzO1xuICAgICAgICBsZXQgb25lSHJlZiA9IG9uZVNpemUgLyAyO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgeCA9IDE7XG4gICAgICAgIGlmICh2YzIueCA+IC1vbmVIcmVmICYmIHZjMi54IDwgb25lSHJlZikgeCA9IDI7XG4gICAgICAgIGVsc2UgaWYgKHZjMi54ID4gb25lSHJlZikgeCA9IDM7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCB5ID0gMDtcbiAgICAgICAgaWYgKHZjMi55IDwgb25lSHJlZiAmJiB2YzIueSA+IC1vbmVIcmVmKSB5ID0gMTtcbiAgICAgICAgZWxzZSBpZiAodmMyLnkgPCAtb25lSHJlZikgeSA9IDI7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCB4eSA9IHkgKiAzICsgeDtcbiAgICAgICAgcmV0dXJuIHh5O1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+WPluiDvee7hOaIkOeahOaJgOacieWtl1xuICAgICAqIEBwYXJhbSBzcmNaaUlkIOWNleWtl1xuICAgICAqL1xuICAgIGdldENhbk1ha2VEb1ppSWRzKHNyY1ppSWQ6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgICAgICAgbGV0IHNyY1ppSW5mbyA9IHRoaXMuZ2V0WmlEaUluZm8oc3JjWmlJZCk7XG4gICAgICAgIGxldCBhbGxDb3VudFppcyA9IHRoaXMuZ2V0WmlEaU1hcE9mQmlDb3VudChzcmNaaUluZm8uYmlDb3VudCArIDEpO1xuICAgICAgICBsZXQgemlJZExpc3Q6IHN0cmluZ1tdID0gW107XG4gICAgICAgIGZvciAobGV0IGlkIGluIGFsbENvdW50WmlzKSB7XG4gICAgICAgICAgICBsZXQgemkgPSBhbGxDb3VudFppc1tpZF07XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgaWYgKCF6aS5tYWtlTGlzdCkgY29udGludWU7XG4gICAgICAgICAgICBmb3IgKGxldCBtYWtlIG9mIHppLm1ha2VMaXN0KSB7XG4gICAgICAgICAgICAgICAgaWYgKG1ha2UueiA9PSBzcmNaaUlkKSB7XG4gICAgICAgICAgICAgICAgICAgIHppSWRMaXN0LnB1c2goemkuaWQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gemlJZExpc3Q7XG4gICAgfVxuICAgIC8qKlxuICAgICAqIOiOt+WPluiDvee7hOaIkOeahOaJgOacieWtlyDkv6nnrJRcbiAgICAgKiBAcGFyYW0gc3JjWmlJZCDljZXlrZdcbiAgICAgKi9cbiAgICBnZXRDYW5NYWtlRG9aaUlkc0V4KHNyY1ppSWQ6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgICAgICAgbGV0IHNyY1ppSW5mbyA9IHRoaXMuZ2V0WmlEaUluZm9PZldUKHNyY1ppSWQpO1xuICAgICAgICBsZXQgYWxsQ291bnRaaXMgPSB0aGlzLmdldFppRGlNYXBPZkJpQ291bnRPZldUKHNyY1ppSW5mby5iaUNvdW50ICsgMik7XG4gICAgICAgIGxldCB6aUlkTGlzdDogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgZm9yIChsZXQgaWQgaW4gYWxsQ291bnRaaXMpIHtcbiAgICAgICAgICAgIGxldCB6aSA9IGFsbENvdW50WmlzW2lkXTtcbiAgICAgICAgICAgIC8vXG4gICAgICAgICAgICBpZiAoIXppLm1ha2VMaXN0KSBjb250aW51ZTtcbiAgICAgICAgICAgIGZvciAobGV0IG1ha2Ugb2YgemkubWFrZUxpc3QpIHtcbiAgICAgICAgICAgICAgICBpZiAobWFrZS56ID09IHNyY1ppSWQpIHtcbiAgICAgICAgICAgICAgICAgICAgemlJZExpc3QucHVzaCh6aS5pZCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB6aUlkTGlzdDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmn6Xmib7og73nu4TmiJDnmoTlrZdcbiAgICAgKiBAcGFyYW0gYmlJZHMg5pyJ5bqP56yU5YiSXG4gICAgICogKi9cbiAgICBmaW5kQ2FuTWFrWmlJZHMoYmlJZHM6IHN0cmluZ1tdKTogc3RyaW5nW10ge1xuICAgICAgICBsZXQgYmlDb3VudCA9IGJpSWRzLmxlbmd0aDtcbiAgICAgICAgbGV0IHNyY1ppQXJyYXkgPSB0aGlzLmdldFppRGlNYXBPZkJpQ291bnQoYmlDb3VudCk7XG4gICAgICAgIGxldCB6aU9rczogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgLy9cbiAgICAgICAgZm9yIChsZXQgaWQgaW4gc3JjWmlBcnJheSkge1xuICAgICAgICAgICAgbGV0IHppID0gc3JjWmlBcnJheVtpZF07XG4gICAgICAgICAgICBpZiAodGhpcy5pc0NhbGNTdWNjZXNzWmlJZE9mQmlJZHMoemksIGJpSWRzKSkge1xuICAgICAgICAgICAgICAgIHppT2tzLnB1c2goemkuaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIHJldHVybiB6aU9rcztcbiAgICB9XG4gICAgZmluZENhbk1ha1ppSWRzT2ZXVChiaUlkczogc3RyaW5nW10pOiBzdHJpbmdbXSB7XG4gICAgICAgIGxldCBiaUNvdW50ID0gYmlJZHMubGVuZ3RoO1xuICAgICAgICBsZXQgc3JjWmlBcnJheSA9IHRoaXMuZ2V0WmlEaU1hcE9mQmlDb3VudE9mV1QoYmlDb3VudCk7XG4gICAgICAgIGxldCB6aU9rczogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgLy9cbiAgICAgICAgZm9yIChsZXQgaWQgaW4gc3JjWmlBcnJheSkge1xuICAgICAgICAgICAgbGV0IHppID0gc3JjWmlBcnJheVtpZF07XG4gICAgICAgICAgICBpZiAodGhpcy5pc0NhbGNTdWNjZXNzWmlJZE9mQmlJZHMoemksIGJpSWRzKSkge1xuICAgICAgICAgICAgICAgIHppT2tzLnB1c2goemkuaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIHJldHVybiB6aU9rcztcbiAgICB9XG5cblxuICAgIC8qKlxuICAgICAqIOaYr+WQpuWMuemFjVxuICAgICAqIEBwYXJhbSB6aUlkIOWtl0lEXG4gICAgICogQHBhcmFtIGJpSWRzIOeslOWIkuacieW6j0lEXG4gICAgICovXG4gICAgcHJpdmF0ZSBpc0NhbGNTdWNjZXNzWmlJZE9mQmlJZHMoemlJbmZvOiB6aURpLCBiaUlkczogc3RyaW5nW10pOiBib29sZWFuIHtcbiAgICAgICAgLy9cbiAgICAgICAgY29uc3Qge29yZGVyQmlMaXN0fSA9IHppSW5mbztcbiAgICAgICAgLy9cbiAgICAgICAgaWYgKCFvcmRlckJpTGlzdCkgcmV0dXJuIGZhbHNlO1xuICAgICAgICAvL1xuICAgICAgICBpZiAoYmlJZHMubGVuZ3RoICE9IG9yZGVyQmlMaXN0Lmxlbmd0aCkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIGNvbnN0IG5lZWRSaWdodENvdW50ID0gb3JkZXJCaUxpc3QubGVuZ3RoO1xuICAgICAgICAvL+WuuemUmeasoeaVsFxuICAgICAgICBsZXQgY2FuV3JvbmdDb3VudCA9IDA7XG4gICAgICAgIGlmIChuZWVkUmlnaHRDb3VudCA+PSAyMCkge1xuICAgICAgICAgICAgY2FuV3JvbmdDb3VudCA9IDI7XG4gICAgICAgIH0gZWxzZSBpZiAobmVlZFJpZ2h0Q291bnQgPj0gMTApIHtcbiAgICAgICAgICAgIGNhbldyb25nQ291bnQgPSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY2FuV3JvbmdDb3VudCA9IDA7XG4gICAgICAgIH1cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBiaUlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgaWYgKGJpSWRzW2ldID09IG9yZGVyQmlMaXN0W2ldKSBjb250aW51ZTtcbiAgICAgICAgICAgIC8v5qih57OK5Yik5patXG4gICAgICAgICAgICBpZiAob3JkZXJCaUxpc3RbaV0gPT0gJ+S4ticgJiYgYmlJZHNbaV0gPT0gJ+OHjycpIHtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY2FuV3JvbmdDb3VudC0tO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy/plJnmrKHmlbDlpKrlpJpcbiAgICAgICAgICAgIGlmIChjYW5Xcm9uZ0NvdW50IDwgMCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==