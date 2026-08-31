
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/utilsModel.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7d347xSqhlOOqy63ajT4s0L', 'utilsModel');
// scripts/engines/libs/utilsModel.ts

"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var gameEngine_1 = require("../gameEngine");
var FileKind_1 = require("./FileKind");
var ParseCSV_1 = require("./ParseCSV");
var utilsModel = /** @class */ (function () {
    function utilsModel() {
    }
    /**
     * 读取csv文件
     * @param bundle
     * @param filename
     * @param func
     * @returns
     */
    utilsModel.readCsvData = function (bundle, filename, func) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        bundle = bundle || cc.resources;
                        bundle.load(filename, function (err, string) {
                            if (err) {
                                console.error("csv\u8BFB\u53D6\u9519\u8BEF filename = " + filename + "  ", err.message || err);
                                resolve(null);
                                return;
                            }
                            // cc.log("read finish ", string.toString());
                            var array = ParseCSV_1.default.csvToArray(string.toString());
                            cc.assetManager.releaseAsset(string);
                            // cc.log('arr ', array);
                            if (func) {
                                func(array);
                            }
                            resolve(array);
                        });
                    })];
            });
        });
    };
    /**
     * 解析csv数据
     * @param array
     * @param bFirstMap
     * @returns
     */
    utilsModel.parseCsvData = function (array, bFirstMap) {
        var _a;
        if (bFirstMap === void 0) { bFirstMap = false; }
        var data = {};
        data['title'] = {};
        for (var i in array[1]) {
            data['title'][array[1][i]] = i;
        }
        var idIndex = (_a = data['title'].id) !== null && _a !== void 0 ? _a : 0;
        for (var i = 2; i < array.length; i++) {
            if (bFirstMap) {
                if (!data[array[i][idIndex]]) {
                    data[array[i][idIndex]] = [];
                }
                data[array[i][idIndex]].push(array[i]);
            }
            else {
                data[array[i][idIndex]] = array[i];
            }
        }
        return data;
    };
    utilsModel.transCsvDataLine = function (csvData, id) {
        var _title = csvData.title;
        var info = csvData[id];
        if (!info) {
            return null;
        }
        var result = {};
        for (var n in _title) {
            result[n] = info[_title[n]];
        }
        return result;
    };
    /**
     * 是否有效数值
     * @param value
     */
    utilsModel.isValidNumberValue = function (value) {
        if (value == undefined || value == null
            || value == -1) {
            return false;
        }
        if (typeof value == 'number' && isNaN(value)) {
            return false;
        }
        if (typeof value == 'string' && value == '') {
            return false;
        }
        return true;
    };
    /**
     * 获取json数据长度
     * @param jsonData
     */
    utilsModel.getJsonDataLength = function (jsonData) {
        if (!jsonData) {
            return 0;
        }
        var count = 0;
        for (var i in jsonData) {
            count++;
        }
        return count;
    };
    /**
     * 加载并显示视频广告
     * @param successCallback 成功回调
     * @param errorCallback 失败回调
     * @param completeCallback 完成回调
     * @param reportAnalyticsExplain 成功上报描述
     */
    utilsModel.loadAndShowVideoAdTrans = function (successCallback, errorCallback, completeCallback, reportAnalyticsExplain) {
        var _this = this;
        if (this.bLookAding) {
            console.log('重复点击广告');
            return;
        }
        this.bLookAding = true;
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
            _this.bLookAding = false;
            if (successCallback) {
                successCallback();
            }
        }, function (error) {
            _this.bLookAding = false;
            if (errorCallback) {
                errorCallback(error);
            }
        }, function () {
            _this.bLookAding = false;
            if (completeCallback) {
                completeCallback();
            }
        }, reportAnalyticsExplain);
    };
    utilsModel.splitLineFeed = function (strParse) {
        var splitType = FileKind_1.FileKind.ResParseType.BIG_ITEM;
        if (!strParse.includes(splitType)) {
            splitType = FileKind_1.FileKind.ResParseType.BIG_ITEM2;
        }
        return strParse.split(splitType);
    };
    /** 是否在观看广告中 */
    utilsModel.bLookAding = false;
    return utilsModel;
}());
exports.default = utilsModel;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xcdXRpbHNNb2RlbC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNBLDRDQUFpQztBQUNqQyx1Q0FBc0M7QUFDdEMsdUNBQWtDO0FBRWxDO0lBQUE7SUFrS0EsQ0FBQztJQWhLRzs7Ozs7O09BTUc7SUFDVSxzQkFBVyxHQUF4QixVQUF5QixNQUE4QixFQUFFLFFBQWdCLEVBQUUsSUFBMkI7OztnQkFDbEcsc0JBQU8sSUFBSSxPQUFPLENBQU0sVUFBQSxPQUFPO3dCQUMzQixNQUFNLEdBQUcsTUFBTSxJQUFJLEVBQUUsQ0FBQyxTQUFTLENBQUM7d0JBQ2hDLE1BQU0sQ0FBQyxJQUFJLENBQUMsUUFBUSxFQUFFLFVBQVUsR0FBRyxFQUFFLE1BQU07NEJBQ3ZDLElBQUksR0FBRyxFQUFFO2dDQUNMLE9BQU8sQ0FBQyxLQUFLLENBQUMsNENBQXNCLFFBQVEsT0FBSSxFQUFFLEdBQUcsQ0FBQyxPQUFPLElBQUksR0FBRyxDQUFDLENBQUM7Z0NBQ3RFLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQztnQ0FDZCxPQUFPOzZCQUNWOzRCQUVELDZDQUE2Qzs0QkFFN0MsSUFBSSxLQUFLLEdBQUcsa0JBQVEsQ0FBQyxVQUFVLENBQUMsTUFBTSxDQUFDLFFBQVEsRUFBRSxDQUFDLENBQUE7NEJBRWxELEVBQUUsQ0FBQyxZQUFZLENBQUMsWUFBWSxDQUFDLE1BQU0sQ0FBQyxDQUFDOzRCQUVyQyx5QkFBeUI7NEJBQ3pCLElBQUksSUFBSSxFQUFFO2dDQUNOLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQTs2QkFDZDs0QkFDRCxPQUFPLENBQUMsS0FBSyxDQUFDLENBQUM7d0JBQ25CLENBQUMsQ0FBQyxDQUFDO29CQUNQLENBQUMsQ0FBQyxFQUFDOzs7S0FDTjtJQUVEOzs7OztPQUtHO0lBQ0ksdUJBQVksR0FBbkIsVUFBb0IsS0FBVSxFQUFFLFNBQTBCOztRQUExQiwwQkFBQSxFQUFBLGlCQUEwQjtRQUN0RCxJQUFJLElBQUksR0FBRyxFQUFFLENBQUM7UUFDZCxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsRUFBRSxDQUFBO1FBRWxCLEtBQUssSUFBSSxDQUFDLElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQyxFQUFFO1lBQ3BCLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7U0FDbEM7UUFFRCxJQUFJLE9BQU8sU0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUMsRUFBRSxtQ0FBSSxDQUFDLENBQUM7UUFDcEMsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEtBQUssQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDbkMsSUFBSSxTQUFTLEVBQUU7Z0JBQ1gsSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsRUFBRTtvQkFDMUIsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQztpQkFDaEM7Z0JBQ0QsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQzthQUMxQztpQkFBTTtnQkFDSCxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLEdBQUcsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDO2FBQ3RDO1NBRUo7UUFDRCxPQUFPLElBQUksQ0FBQztJQUNoQixDQUFDO0lBRU0sMkJBQWdCLEdBQXZCLFVBQXdCLE9BQVksRUFBRSxFQUFVO1FBQzVDLElBQUksTUFBTSxHQUFHLE9BQU8sQ0FBQyxLQUFLLENBQUM7UUFDM0IsSUFBSSxJQUFJLEdBQUcsT0FBTyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxJQUFJLEVBQUU7WUFDUCxPQUFPLElBQUksQ0FBQztTQUNmO1FBQ0QsSUFBSSxNQUFNLEdBQUcsRUFBRSxDQUFDO1FBQ2hCLEtBQUssSUFBSSxDQUFDLElBQUksTUFBTSxFQUFFO1lBQ2xCLE1BQU0sQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDL0I7UUFDRCxPQUFPLE1BQU0sQ0FBQztJQUNsQixDQUFDO0lBRUQ7OztPQUdHO0lBQ0ksNkJBQWtCLEdBQXpCLFVBQTBCLEtBQXNCO1FBQzVDLElBQUksS0FBSyxJQUFJLFNBQVMsSUFBSSxLQUFLLElBQUksSUFBSTtlQUNoQyxLQUFLLElBQUksQ0FBQyxDQUFDLEVBQ2hCO1lBQ0UsT0FBTyxLQUFLLENBQUM7U0FDaEI7UUFDRCxJQUFJLE9BQU8sS0FBSyxJQUFJLFFBQVEsSUFBSSxLQUFLLENBQUMsS0FBSyxDQUFDLEVBQUU7WUFDMUMsT0FBTyxLQUFLLENBQUM7U0FDaEI7UUFDRCxJQUFJLE9BQU8sS0FBSyxJQUFJLFFBQVEsSUFBSSxLQUFLLElBQUksRUFBRSxFQUFFO1lBQ3pDLE9BQU8sS0FBSyxDQUFDO1NBQ2hCO1FBQ0QsT0FBTyxJQUFJLENBQUM7SUFDaEIsQ0FBQztJQUVEOzs7T0FHRztJQUNJLDRCQUFpQixHQUF4QixVQUF5QixRQUFhO1FBQ2xDLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDWCxPQUFPLENBQUMsQ0FBQztTQUNaO1FBRUQsSUFBSSxLQUFLLEdBQUcsQ0FBQyxDQUFDO1FBQ2QsS0FBSyxJQUFJLENBQUMsSUFBSSxRQUFRLEVBQUU7WUFDcEIsS0FBSyxFQUFFLENBQUM7U0FDWDtRQUNELE9BQU8sS0FBSyxDQUFDO0lBQ2pCLENBQUM7SUFJRDs7Ozs7O09BTUc7SUFDSSxrQ0FBdUIsR0FBOUIsVUFDSSxlQUEyQixFQUMzQixhQUFtQyxFQUNuQyxnQkFBNkIsRUFDN0Isc0JBQStCO1FBSm5DLGlCQWdDQztRQTFCRyxJQUFJLElBQUksQ0FBQyxVQUFVLEVBQUU7WUFDakIsT0FBTyxDQUFDLEdBQUcsQ0FBQyxRQUFRLENBQUMsQ0FBQztZQUN0QixPQUFPO1NBQ1Y7UUFDRCxJQUFJLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQztRQUN2QixvQkFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDLGtCQUFrQixDQUNqRTtZQUNJLEtBQUksQ0FBQyxVQUFVLEdBQUcsS0FBSyxDQUFDO1lBQ3hCLElBQUksZUFBZSxFQUFFO2dCQUNqQixlQUFlLEVBQUUsQ0FBQzthQUNyQjtRQUNMLENBQUMsRUFDQyxVQUFDLEtBQUs7WUFDSixLQUFJLENBQUMsVUFBVSxHQUFHLEtBQUssQ0FBQztZQUN4QixJQUFJLGFBQWEsRUFBRTtnQkFDZixhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7YUFDeEI7UUFDTCxDQUFDLEVBQ0M7WUFDRSxLQUFJLENBQUMsVUFBVSxHQUFHLEtBQUssQ0FBQztZQUN4QixJQUFJLGdCQUFnQixFQUFFO2dCQUNsQixnQkFBZ0IsRUFBRSxDQUFDO2FBQ3RCO1FBQ0wsQ0FBQyxFQUNDLHNCQUFzQixDQUMzQixDQUFDO0lBQ04sQ0FBQztJQUVNLHdCQUFhLEdBQXBCLFVBQXFCLFFBQWdCO1FBQ2pDLElBQUksU0FBUyxHQUFHLG1CQUFRLENBQUMsWUFBWSxDQUFDLFFBQVEsQ0FBQztRQUMvQyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsRUFBRTtZQUMvQixTQUFTLEdBQUcsbUJBQVEsQ0FBQyxZQUFZLENBQUMsU0FBUyxDQUFDO1NBQy9DO1FBQ0QsT0FBTyxRQUFRLENBQUMsS0FBSyxDQUFDLFNBQVMsQ0FBQyxDQUFDO0lBQ3JDLENBQUM7SUFqREQsZUFBZTtJQUNSLHFCQUFVLEdBQUcsS0FBSyxDQUFDO0lBa0Q5QixpQkFBQztDQWxLRCxBQWtLQyxJQUFBO2tCQWxLb0IsVUFBVSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBkb3V5aW4gZnJvbSBcIi4uLy4uL2RvdXlpblwiO1xuaW1wb3J0IE8xSEQgZnJvbSBcIi4uL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IEZpbGVLaW5kIH0gZnJvbSBcIi4vRmlsZUtpbmRcIjtcbmltcG9ydCBQYXJzZUNTViBmcm9tIFwiLi9QYXJzZUNTVlwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyB1dGlsc01vZGVsIHtcblxuICAgIC8qKlxuICAgICAqIOivu+WPlmNzduaWh+S7tlxuICAgICAqIEBwYXJhbSBidW5kbGUgXG4gICAgICogQHBhcmFtIGZpbGVuYW1lIFxuICAgICAqIEBwYXJhbSBmdW5jIFxuICAgICAqIEByZXR1cm5zIFxuICAgICAqL1xuICAgIHN0YXRpYyBhc3luYyByZWFkQ3N2RGF0YShidW5kbGU6IGNjLkFzc2V0TWFuYWdlci5CdW5kbGUsIGZpbGVuYW1lOiBzdHJpbmcsIGZ1bmM/OiAoYXJyYXk6IGFueSkgPT4gdm9pZCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8YW55PihyZXNvbHZlID0+IHtcbiAgICAgICAgICAgIGJ1bmRsZSA9IGJ1bmRsZSB8fCBjYy5yZXNvdXJjZXM7XG4gICAgICAgICAgICBidW5kbGUubG9hZChmaWxlbmFtZSwgZnVuY3Rpb24gKGVyciwgc3RyaW5nKSB7XG4gICAgICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKGBjc3bor7vlj5bplJnor68gZmlsZW5hbWUgPSAke2ZpbGVuYW1lfSAgYCwgZXJyLm1lc3NhZ2UgfHwgZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShudWxsKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC8vIGNjLmxvZyhcInJlYWQgZmluaXNoIFwiLCBzdHJpbmcudG9TdHJpbmcoKSk7XG5cbiAgICAgICAgICAgICAgICBsZXQgYXJyYXkgPSBQYXJzZUNTVi5jc3ZUb0FycmF5KHN0cmluZy50b1N0cmluZygpKVxuXG4gICAgICAgICAgICAgICAgY2MuYXNzZXRNYW5hZ2VyLnJlbGVhc2VBc3NldChzdHJpbmcpO1xuXG4gICAgICAgICAgICAgICAgLy8gY2MubG9nKCdhcnIgJywgYXJyYXkpO1xuICAgICAgICAgICAgICAgIGlmIChmdW5jKSB7XG4gICAgICAgICAgICAgICAgICAgIGZ1bmMoYXJyYXkpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJlc29sdmUoYXJyYXkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOino+aekGNzduaVsOaNrlxuICAgICAqIEBwYXJhbSBhcnJheSBcbiAgICAgKiBAcGFyYW0gYkZpcnN0TWFwIFxuICAgICAqIEByZXR1cm5zIFxuICAgICAqL1xuICAgIHN0YXRpYyBwYXJzZUNzdkRhdGEoYXJyYXk6IGFueSwgYkZpcnN0TWFwOiBib29sZWFuID0gZmFsc2UpIHtcbiAgICAgICAgbGV0IGRhdGEgPSB7fTtcbiAgICAgICAgZGF0YVsndGl0bGUnXSA9IHt9XG5cbiAgICAgICAgZm9yIChsZXQgaSBpbiBhcnJheVsxXSkge1xuICAgICAgICAgICAgZGF0YVsndGl0bGUnXVthcnJheVsxXVtpXV0gPSBpO1xuICAgICAgICB9XG5cbiAgICAgICAgbGV0IGlkSW5kZXggPSBkYXRhWyd0aXRsZSddLmlkID8/IDA7XG4gICAgICAgIGZvciAobGV0IGkgPSAyOyBpIDwgYXJyYXkubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGlmIChiRmlyc3RNYXApIHtcbiAgICAgICAgICAgICAgICBpZiAoIWRhdGFbYXJyYXlbaV1baWRJbmRleF1dKSB7XG4gICAgICAgICAgICAgICAgICAgIGRhdGFbYXJyYXlbaV1baWRJbmRleF1dID0gW107XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRhdGFbYXJyYXlbaV1baWRJbmRleF1dLnB1c2goYXJyYXlbaV0pO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBkYXRhW2FycmF5W2ldW2lkSW5kZXhdXSA9IGFycmF5W2ldO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfVxuXG4gICAgc3RhdGljIHRyYW5zQ3N2RGF0YUxpbmUoY3N2RGF0YTogYW55LCBpZDogc3RyaW5nKTogYW55IHtcbiAgICAgICAgbGV0IF90aXRsZSA9IGNzdkRhdGEudGl0bGU7XG4gICAgICAgIGxldCBpbmZvID0gY3N2RGF0YVtpZF07XG4gICAgICAgIGlmICghaW5mbykge1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHJlc3VsdCA9IHt9O1xuICAgICAgICBmb3IgKGxldCBuIGluIF90aXRsZSkge1xuICAgICAgICAgICAgcmVzdWx0W25dID0gaW5mb1tfdGl0bGVbbl1dO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5piv5ZCm5pyJ5pWI5pWw5YC8XG4gICAgICogQHBhcmFtIHZhbHVlIFxuICAgICAqL1xuICAgIHN0YXRpYyBpc1ZhbGlkTnVtYmVyVmFsdWUodmFsdWU6IG51bWJlciB8IHN0cmluZykge1xuICAgICAgICBpZiAodmFsdWUgPT0gdW5kZWZpbmVkIHx8IHZhbHVlID09IG51bGxcbiAgICAgICAgICAgIHx8IHZhbHVlID09IC0xXG4gICAgICAgICkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0eXBlb2YgdmFsdWUgPT0gJ251bWJlcicgJiYgaXNOYU4odmFsdWUpKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHR5cGVvZiB2YWx1ZSA9PSAnc3RyaW5nJyAmJiB2YWx1ZSA9PSAnJykge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiOt+WPlmpzb27mlbDmja7plb/luqZcbiAgICAgKiBAcGFyYW0ganNvbkRhdGEgXG4gICAgICovXG4gICAgc3RhdGljIGdldEpzb25EYXRhTGVuZ3RoKGpzb25EYXRhOiBhbnkpIHtcbiAgICAgICAgaWYgKCFqc29uRGF0YSkge1xuICAgICAgICAgICAgcmV0dXJuIDA7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgY291bnQgPSAwO1xuICAgICAgICBmb3IgKGxldCBpIGluIGpzb25EYXRhKSB7XG4gICAgICAgICAgICBjb3VudCsrO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBjb3VudDtcbiAgICB9XG5cbiAgICAvKiog5piv5ZCm5Zyo6KeC55yL5bm/5ZGK5LitICovXG4gICAgc3RhdGljIGJMb29rQWRpbmcgPSBmYWxzZTtcbiAgICAvKipcbiAgICAgKiDliqDovb3lubbmmL7npLrop4bpopHlub/lkYpcbiAgICAgKiBAcGFyYW0gc3VjY2Vzc0NhbGxiYWNrIOaIkOWKn+Wbnuiwg1xuICAgICAqIEBwYXJhbSBlcnJvckNhbGxiYWNrIOWksei0peWbnuiwg1xuICAgICAqIEBwYXJhbSBjb21wbGV0ZUNhbGxiYWNrIOWujOaIkOWbnuiwg1xuICAgICAqIEBwYXJhbSByZXBvcnRBbmFseXRpY3NFeHBsYWluIOaIkOWKn+S4iuaKpeaPj+i/sFxuICAgICAqL1xuICAgIHN0YXRpYyBsb2FkQW5kU2hvd1ZpZGVvQWRUcmFucyhcbiAgICAgICAgc3VjY2Vzc0NhbGxiYWNrOiAoKSA9PiB2b2lkLFxuICAgICAgICBlcnJvckNhbGxiYWNrOiAoZXJyb3I6IGFueSkgPT4gdm9pZCxcbiAgICAgICAgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQsXG4gICAgICAgIHJlcG9ydEFuYWx5dGljc0V4cGxhaW4/OiBzdHJpbmdcbiAgICApOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuYkxvb2tBZGluZykge1xuICAgICAgICAgICAgY29uc29sZS5sb2coJ+mHjeWkjeeCueWHu+W5v+WRiicpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYkxvb2tBZGluZyA9IHRydWU7XG4gICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZChcbiAgICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmJMb29rQWRpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICBpZiAoc3VjY2Vzc0NhbGxiYWNrKSB7XG4gICAgICAgICAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgICwgKGVycm9yKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5iTG9va0FkaW5nID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgaWYgKGVycm9yQ2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhlcnJvcik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5iTG9va0FkaW5nID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgaWYgKGNvbXBsZXRlQ2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgY29tcGxldGVDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgICwgcmVwb3J0QW5hbHl0aWNzRXhwbGFpblxuICAgICAgICApO1xuICAgIH1cblxuICAgIHN0YXRpYyBzcGxpdExpbmVGZWVkKHN0clBhcnNlOiBzdHJpbmcpIHtcbiAgICAgICAgbGV0IHNwbGl0VHlwZSA9IEZpbGVLaW5kLlJlc1BhcnNlVHlwZS5CSUdfSVRFTTtcbiAgICAgICAgaWYgKCFzdHJQYXJzZS5pbmNsdWRlcyhzcGxpdFR5cGUpKSB7XG4gICAgICAgICAgICBzcGxpdFR5cGUgPSBGaWxlS2luZC5SZXNQYXJzZVR5cGUuQklHX0lURU0yO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBzdHJQYXJzZS5zcGxpdChzcGxpdFR5cGUpO1xuICAgIH1cblxufVxuXG4iXX0=