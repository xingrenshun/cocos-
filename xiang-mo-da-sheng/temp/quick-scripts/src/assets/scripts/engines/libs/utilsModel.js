"use strict";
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