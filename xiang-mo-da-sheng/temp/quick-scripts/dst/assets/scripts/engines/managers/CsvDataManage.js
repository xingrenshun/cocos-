
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/CsvDataManage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'dad82TfvodB7ZTO0/fteMPV', 'CsvDataManage');
// scripts/engines/managers/CsvDataManage.ts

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
var CsvFileKind_1 = require("../libs/CsvFileKind");
var data_control_1 = require("../libs/data_control");
var utilsModel_1 = require("../libs/utilsModel");
var superManager_1 = require("./superManager");
var CsvDataManage = /** @class */ (function (_super) {
    __extends(CsvDataManage, _super);
    function CsvDataManage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.gameCsvData = {};
        return _this;
    }
    CsvDataManage.prototype.loadManager = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve()];
            });
        });
    };
    CsvDataManage.prototype.initCsvList = function (loadBack, loadFinish) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        var CsvFile = CsvFileKind_1.CsvFileKind.CsvFile;
                        var csvFile = [
                            CsvFile.peopleArcheryTimeLine,
                            CsvFile.peopleArcheryTimeLineFile0,
                            CsvFile.peopleArcheryTimeLineFile1,
                            CsvFile.peopleArcheryTimeLineFile2,
                            CsvFile.peopleArcheryTimeLineFile3,
                            CsvFile.peopleArcheryOption,
                            CsvFile.peopleArcheryOptionDoor,
                            CsvFile.peopleArcheryBox,
                            CsvFile.cardCompositionLevel,
                            CsvFile.bunchbunchbunchLevel,
                            CsvFile.goldMinerLevel,
                            CsvFile.goldMinerHookLevel,
                            CsvFile.goldMinerHoookGooods,
                            CsvFile.goldMinerChats,
                            CsvFile.peopleArcheryTimeLineFile4,
                            CsvFile.peopleArcheryInfinityEnemyHp,
                            CsvFile.goldMinerProp,
                            CsvFile.peopleArcheryRole,
                            CsvFile.peopleArcheryTalent,
                            CsvFile.peopleArcheryMagicWeapon,
                            CsvFile.peopleArcherySurviveCatastrophe,
                        ];
                        var csvMapFile = [];
                        var csvFileIndx = 0;
                        var csvFileLength = csvFile.length;
                        for (var _i = 0, csvFile_1 = csvFile; _i < csvFile_1.length; _i++) {
                            var file = csvFile_1[_i];
                            _this.loadCsvFile(file, false, function () {
                                csvFileIndx++;
                                if (loadBack) {
                                    loadBack(csvFileIndx / csvFileLength);
                                }
                                if (csvFileLength <= csvFileIndx) {
                                    // 加载完成
                                    if (loadFinish) {
                                        loadFinish();
                                    }
                                    resolve();
                                }
                            });
                        }
                        for (var _a = 0, csvMapFile_1 = csvMapFile; _a < csvMapFile_1.length; _a++) {
                            var file = csvMapFile_1[_a];
                            _this.loadCsvFile(file, true);
                        }
                    })];
            });
        });
    };
    CsvDataManage.prototype.loadCsvFile = function (filePath, bFirstMap, onComplete) {
        var _this = this;
        if (bFirstMap === void 0) { bFirstMap = false; }
        var bundle = gameEngine_1.default.getModules().uiControlModule.getGameBundle();
        utilsModel_1.default.readCsvData(bundle, filePath, function (_data) {
            var _a;
            var data = {};
            data['title'] = {};
            for (var i in _data[1]) {
                data['title'][_data[1][i]] = i;
            }
            var idIndex = (_a = data['title'].id) !== null && _a !== void 0 ? _a : 0;
            for (var i = 2; i < _data.length; i++) {
                if (bFirstMap) {
                    if (!data[_data[i][idIndex]]) {
                        data[_data[i][idIndex]] = [];
                    }
                    data[_data[i][idIndex]].push(_data[i]);
                }
                else {
                    data[_data[i][idIndex]] = _data[i];
                }
            }
            _this.gameCsvData[filePath] = data;
            // Logger.logModel(`CSV File ${name} load Finish`);
            if (onComplete) {
                onComplete();
            }
        });
    };
    CsvDataManage.prototype.getCsvData = function (name) {
        if (this.gameCsvData == null)
            return null;
        if (this.gameCsvData[name] == null) {
            console.warn("\u6B64\u6587\u4EF6\u672A\u52A0\u8F7D " + name);
            return null;
        }
        return this.gameCsvData[name];
    };
    CsvDataManage.prototype.resetCsvData = function (name) {
        this.gameCsvData[name] = null;
    };
    /**
     * 获取csv中的数据
     * @param csvName 文件名
     * @param id id
     * @param itemName 字段名字，null则是全部字段
     * @returns
     */
    CsvDataManage.prototype.getCsvDataItem = function (csvName, id, itemName) {
        var _infos = this.getCsvData(csvName);
        if (!_infos) {
            return null;
        }
        var result = {};
        var _title = _infos.title;
        var info = _infos[id];
        if (!info) {
            return null;
        }
        if (!itemName) {
            for (var n in _title) {
                result[n] = info[_title[n]];
            }
        }
        else {
            for (var _i = 0, itemName_1 = itemName; _i < itemName_1.length; _i++) {
                var o = itemName_1[_i];
                result[o] = info[_title[o]];
            }
        }
        return result;
    };
    CsvDataManage.prototype.getCsvRandomId = function (csvName) {
        var csvInfos = this.getCsvData(csvName);
        if (!csvInfos) {
            console.error("\u6570\u636E\u672A\u627E\u5230");
            return null;
        }
        var idArr = this.getCsvIds(csvName);
        var randomIdx = data_control_1.default.randomNumInt(0, idArr.length - 1);
        var id = idArr[randomIdx];
        return id;
    };
    CsvDataManage.prototype.getCsvRandomIdArr = function (csvName, randomCount) {
        var csvInfos = this.getCsvData(csvName);
        if (!csvInfos) {
            console.error("\u6570\u636E\u672A\u627E\u5230");
            return null;
        }
        var idArr = this.getCsvIds(csvName);
        var randomIdx = data_control_1.default.randomIntNum(0, idArr.length - 1, randomCount);
        var retArr = [];
        for (var _i = 0, randomIdx_1 = randomIdx; _i < randomIdx_1.length; _i++) {
            var o = randomIdx_1[_i];
            retArr.push(idArr[o]);
        }
        return retArr;
    };
    CsvDataManage.prototype.getCsvIds = function (csvName) {
        var csvInfos = this.getCsvData(csvName);
        if (!csvInfos) {
            console.error("\u6570\u636E\u672A\u627E\u5230");
            return [];
        }
        var idArr = [];
        for (var i in csvInfos) {
            if (i == 'title' || i == '' || i.trim() == '') {
                continue;
            }
            idArr.push(i);
        }
        return idArr;
    };
    return CsvDataManage;
}(superManager_1.default));
exports.default = CsvDataManage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXENzdkRhdGFNYW5hZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNENBQWlDO0FBQ2pDLG1EQUFrRDtBQUNsRCxxREFBZ0Q7QUFDaEQsaURBQTRDO0FBQzVDLCtDQUEwQztBQUUxQztJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQTBMQztRQXBMRyxpQkFBVyxHQUFRLEVBQUUsQ0FBQzs7SUFvTDFCLENBQUM7SUF4TFMsbUNBQVcsR0FBakI7dUNBQXFCLE9BQU87O2dCQUN4QixzQkFBTyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUM7OztLQUM1QjtJQUlLLG1DQUFXLEdBQWpCLFVBQWtCLFFBQW1DLEVBQUUsVUFBc0I7Ozs7Z0JBQ3pFLHNCQUFPLElBQUksT0FBTyxDQUFPLFVBQUEsT0FBTzt3QkFDNUIsSUFBSSxPQUFPLEdBQUcseUJBQVcsQ0FBQyxPQUFPLENBQUM7d0JBQ2xDLElBQUksT0FBTyxHQUFHOzRCQUNWLE9BQU8sQ0FBQyxxQkFBcUI7NEJBQzdCLE9BQU8sQ0FBQywwQkFBMEI7NEJBQ2xDLE9BQU8sQ0FBQywwQkFBMEI7NEJBQ2xDLE9BQU8sQ0FBQywwQkFBMEI7NEJBQ2xDLE9BQU8sQ0FBQywwQkFBMEI7NEJBQ2xDLE9BQU8sQ0FBQyxtQkFBbUI7NEJBQzNCLE9BQU8sQ0FBQyx1QkFBdUI7NEJBQy9CLE9BQU8sQ0FBQyxnQkFBZ0I7NEJBQ3hCLE9BQU8sQ0FBQyxvQkFBb0I7NEJBQzVCLE9BQU8sQ0FBQyxvQkFBb0I7NEJBQzVCLE9BQU8sQ0FBQyxjQUFjOzRCQUN0QixPQUFPLENBQUMsa0JBQWtCOzRCQUMxQixPQUFPLENBQUMsb0JBQW9COzRCQUM1QixPQUFPLENBQUMsY0FBYzs0QkFDdEIsT0FBTyxDQUFDLDBCQUEwQjs0QkFDbEMsT0FBTyxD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QyxNQUFNLEdBQUMsQ0FBQyxFQUFFLFdBQVcsQ0FBQyxDQUFDO1FBQzFFLElBQUksTUFBTSxHQUFhLEVBQUUsQ0FBQztRQUMxQixLQUFjLFVBQVMsRUFBVCx1QkFBUyxFQUFULHVCQUFTLEVBQVQsSUFBUyxFQUFFO1lBQXBCLElBQUksQ0FBQyxrQkFBQTtZQUNOLE1BQU0sQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7U0FDekI7UUFDRCxPQUFPLE1BQU0sQ0FBQztJQUNsQixDQUFDO0lBRUQsaUNBQVMsR0FBVCxVQUFVLE9BQWM7UUFDcEIsSUFBSSxRQUFRLEdBQUcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsQ0FBQztRQUV4QyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ1gsT0FBTyxDQUFDLEtBQUssQ0FBQyxnQ0FBTyxDQUFDLENBQUM7WUFDdkIsT0FBTyxFQUFFLENBQUM7U0FDYjtRQUVELElBQUksS0FBSyxHQUFhLEVBQUUsQ0FBQztRQUN6QixLQUFLLElBQUksQ0FBQyxJQUFJLFFBQVEsRUFBRTtZQUNwQixJQUFJLENBQUMsSUFBSSxPQUFPLElBQUksQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxFQUFFO2dCQUMzQyxTQUFTO2FBQ1o7WUFDRCxLQUFLLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDO1NBQ2pCO1FBQ0QsT0FBTyxLQUFLLENBQUM7SUFDakIsQ0FBQztJQUVMLG9CQUFDO0FBQUQsQ0ExTEEsQUEwTEMsQ0ExTDBDLHNCQUFZLEdBMEx0RCIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi9nYW1lRW5naW5lXCI7XG5pbXBvcnQgeyBDc3ZGaWxlS2luZCB9IGZyb20gXCIuLi9saWJzL0NzdkZpbGVLaW5kXCI7XG5pbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi9saWJzL2RhdGFfY29udHJvbFwiO1xuaW1wb3J0IHV0aWxzTW9kZWwgZnJvbSBcIi4uL2xpYnMvdXRpbHNNb2RlbFwiO1xuaW1wb3J0IFN1cGVyTWFuYWdlciBmcm9tIFwiLi9zdXBlck1hbmFnZXJcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ3N2RGF0YU1hbmFnZSBleHRlbmRzIFN1cGVyTWFuYWdlcntcblxuICAgIGFzeW5jIGxvYWRNYW5hZ2VyKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgfVxuXG4gICAgZ2FtZUNzdkRhdGE6IGFueSA9IHt9O1xuXG4gICAgYXN5bmMgaW5pdENzdkxpc3QobG9hZEJhY2s/OiAocHJvZ3Jlc3M6IG51bWJlcik9PnZvaWQsIGxvYWRGaW5pc2g/OiAoKT0+IHZvaWQpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPHZvaWQ+KHJlc29sdmU9PiB7XG4gICAgICAgICAgICBsZXQgQ3N2RmlsZSA9IENzdkZpbGVLaW5kLkNzdkZpbGU7XG4gICAgICAgICAgICBsZXQgY3N2RmlsZSA9IFtcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLnBlb3BsZUFyY2hlcnlUaW1lTGluZSxcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLnBlb3BsZUFyY2hlcnlUaW1lTGluZUZpbGUwLFxuICAgICAgICAgICAgICAgIENzdkZpbGUucGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTEsXG4gICAgICAgICAgICAgICAgQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5VGltZUxpbmVGaWxlMixcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLnBlb3BsZUFyY2hlcnlUaW1lTGluZUZpbGUzLFxuICAgICAgICAgICAgICAgIENzdkZpbGUucGVvcGxlQXJjaGVyeU9wdGlvbixcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLnBlb3BsZUFyY2hlcnlPcHRpb25Eb29yLFxuICAgICAgICAgICAgICAgIENzdkZpbGUucGVvcGxlQXJjaGVyeUJveCxcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLmNhcmRDb21wb3NpdGlvbkxldmVsLFxuICAgICAgICAgICAgICAgIENzdkZpbGUuYnVuY2hidW5jaGJ1bmNoTGV2ZWwsXG4gICAgICAgICAgICAgICAgQ3N2RmlsZS5nb2xkTWluZXJMZXZlbCxcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLmdvbGRNaW5lckhvb2tMZXZlbCxcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLmdvbGRNaW5lckhvb29rR29vb2RzLFxuICAgICAgICAgICAgICAgIENzdkZpbGUuZ29sZE1pbmVyQ2hhdHMsXG4gICAgICAgICAgICAgICAgQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5VGltZUxpbmVGaWxlNCxcbiAgICAgICAgICAgICAgICBDc3ZGaWxlLnBlb3BsZUFyY2hlcnlJbmZpbml0eUVuZW15SHAsXG4gICAgICAgICAgICAgICAgQ3N2RmlsZS5nb2xkTWluZXJQcm9wLFxuICAgICAgICAgICAgICAgIENzdkZpbGUucGVvcGxlQXJjaGVyeVJvbGUsXG4gICAgICAgICAgICAgICAgQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5VGFsZW50LFxuICAgICAgICAgICAgICAgIENzdkZpbGUucGVvcGxlQXJjaGVyeU1hZ2ljV2VhcG9uLFxuICAgICAgICAgICAgICAgIENzdkZpbGUucGVvcGxlQXJjaGVyeVN1cnZpdmVDYXRhc3Ryb3BoZSxcbiAgICAgICAgICAgIF07XG4gICAgICAgICAgICBsZXQgY3N2TWFwRmlsZTogc3RyaW5nW10gPSBbXG4gICAgICAgICAgICBdO1xuICAgICAgICAgICAgbGV0IGNzdkZpbGVJbmR4ID0gMDtcbiAgICAgICAgICAgIGxldCBjc3ZGaWxlTGVuZ3RoID0gY3N2RmlsZS5sZW5ndGg7XG4gICAgICAgICAgICBmb3IgKGxldCBmaWxlIG9mIGNzdkZpbGUpe1xuICAgICAgICAgICAgICAgIHRoaXMubG9hZENzdkZpbGUoZmlsZSwgZmFsc2UsICgpPT4ge1xuICAgICAgICAgICAgICAgICAgICBjc3ZGaWxlSW5keCsrO1xuICAgICAgICAgICAgICAgICAgICBpZiAobG9hZEJhY2spIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxvYWRCYWNrKGNzdkZpbGVJbmR4IC8gY3N2RmlsZUxlbmd0aCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgaWYgKGNzdkZpbGVMZW5ndGggPD0gY3N2RmlsZUluZHgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIOWKoOi9veWujOaIkFxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGxvYWRGaW5pc2gpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkRmluaXNoKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgZm9yIChsZXQgZmlsZSBvZiBjc3ZNYXBGaWxlKXtcbiAgICAgICAgICAgICAgICB0aGlzLmxvYWRDc3ZGaWxlKGZpbGUsIHRydWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBsb2FkQ3N2RmlsZShmaWxlUGF0aDogc3RyaW5nLCBiRmlyc3RNYXA6IGJvb2xlYW4gPSBmYWxzZSwgb25Db21wbGV0ZT86ICgpPT52b2lkKSB7XG4gICAgICAgIGxldCBidW5kbGUgPSAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmdldEdhbWVCdW5kbGUoKTtcbiAgICAgICAgdXRpbHNNb2RlbC5yZWFkQ3N2RGF0YShidW5kbGUsIGZpbGVQYXRoLCAoX2RhdGEpPT57XG4gICAgICAgICAgICBsZXQgZGF0YSA9IHt9O1xuICAgICAgICAgICAgZGF0YVsndGl0bGUnXSA9IHt9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIGZvciAobGV0IGkgaW4gX2RhdGFbMV0pe1xuICAgICAgICAgICAgICAgIGRhdGFbJ3RpdGxlJ11bX2RhdGFbMV1baV1dID0gaTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbGV0IGlkSW5kZXggPSBkYXRhWyd0aXRsZSddLmlkID8/IDA7XG4gICAgICAgICAgICBmb3IobGV0IGkgPSAyOyBpIDwgX2RhdGEubGVuZ3RoOyBpKyspe1xuXG4gICAgICAgICAgICAgICAgaWYgKGJGaXJzdE1hcCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoIWRhdGFbX2RhdGFbaV1baWRJbmRleF1dKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhW19kYXRhW2ldW2lkSW5kZXhdXSA9IFtdO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGRhdGFbX2RhdGFbaV1baWRJbmRleF1dLnB1c2goX2RhdGFbaV0pO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGRhdGFbX2RhdGFbaV1baWRJbmRleF1dID0gX2RhdGFbaV07XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5nYW1lQ3N2RGF0YVtmaWxlUGF0aF0gPSBkYXRhO1xuXG4gICAgICAgICAgICAvLyBMb2dnZXIubG9nTW9kZWwoYENTViBGaWxlICR7bmFtZX0gbG9hZCBGaW5pc2hgKTtcblxuICAgICAgICAgICAgaWYgKG9uQ29tcGxldGUpIHtcbiAgICAgICAgICAgICAgICBvbkNvbXBsZXRlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGdldENzdkRhdGEobmFtZTogc3RyaW5nKXtcbiAgICAgICAgaWYgKHRoaXMuZ2FtZUNzdkRhdGEgPT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGlmICh0aGlzLmdhbWVDc3ZEYXRhW25hbWVdID09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnNvbGUud2Fybihg5q2k5paH5Lu25pyq5Yqg6L29ICR7bmFtZX1gKTtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLmdhbWVDc3ZEYXRhW25hbWVdO1xuICAgIH1cblxuICAgIHJlc2V0Q3N2RGF0YShuYW1lOiBzdHJpbmcpIHtcbiAgICAgICAgdGhpcy5nYW1lQ3N2RGF0YVtuYW1lXSA9IG51bGw7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6I635Y+WY3N25Lit55qE5pWw5o2uXG4gICAgICogQHBhcmFtIGNzdk5hbWUg5paH5Lu25ZCNXG4gICAgICogQHBhcmFtIGlkIGlkXG4gICAgICogQHBhcmFtIGl0ZW1OYW1lIOWtl+auteWQjeWtl++8jG51bGzliJnmmK/lhajpg6jlrZfmrrVcbiAgICAgKiBAcmV0dXJucyBcbiAgICAgKi9cbiAgICBnZXRDc3ZEYXRhSXRlbShjc3ZOYW1lOiBzdHJpbmcsIGlkOiBudW1iZXIgfCBzdHJpbmcsIGl0ZW1OYW1lPzogYW55KTogYW55IHtcbiAgICAgICAgbGV0IF9pbmZvcyA9IHRoaXMuZ2V0Q3N2RGF0YShjc3ZOYW1lKTtcbiAgICAgICAgaWYgKCFfaW5mb3Mpe1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgcmVzdWx0ID0ge307XG4gICAgICAgIGxldCBfdGl0bGUgPSBfaW5mb3MudGl0bGU7XG4gICAgICAgIGxldCBpbmZvID0gX2luZm9zW2lkXTtcbiAgICAgICAgaWYgKCFpbmZvKSB7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghaXRlbU5hbWUpIHtcbiAgICAgICAgICAgIGZvciAobGV0IG4gaW4gX3RpdGxlKSB7XG4gICAgICAgICAgICAgICAgcmVzdWx0W25dID0gaW5mb1tfdGl0bGVbbl1dO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZm9yIChsZXQgbyBvZiBpdGVtTmFtZSkge1xuICAgICAgICAgICAgICAgIHJlc3VsdFtvXSA9IGluZm9bX3RpdGxlW29dXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH1cblxuICAgIGdldENzdlJhbmRvbUlkKGNzdk5hbWU6IHN0cmluZykge1xuICAgICAgICBsZXQgY3N2SW5mb3MgPSB0aGlzLmdldENzdkRhdGEoY3N2TmFtZSk7XG4gICAgICAgIGlmICghY3N2SW5mb3MpIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoYOaVsOaNruacquaJvuWIsGApO1xuICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIGxldCBpZEFycjogc3RyaW5nW10gPSB0aGlzLmdldENzdklkcyhjc3ZOYW1lKTtcbiAgICAgICAgbGV0IHJhbmRvbUlkeCA9IGRhdGFfY29udHJvbC5yYW5kb21OdW1JbnQoMCwgaWRBcnIubGVuZ3RoLTEpO1xuICAgICAgICBsZXQgaWQgPSBpZEFycltyYW5kb21JZHhdO1xuICAgICAgICByZXR1cm4gaWQ7XG4gICAgfVxuXG4gICAgZ2V0Q3N2UmFuZG9tSWRBcnIoY3N2TmFtZTogc3RyaW5nLCByYW5kb21Db3VudDogbnVtYmVyKSB7XG4gICAgICAgIGxldCBjc3ZJbmZvcyA9IHRoaXMuZ2V0Q3N2RGF0YShjc3ZOYW1lKTtcbiAgICAgICAgaWYgKCFjc3ZJbmZvcykge1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcihg5pWw5o2u5pyq5om+5YiwYCk7XG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBpZEFycjogc3RyaW5nW10gPSB0aGlzLmdldENzdklkcyhjc3ZOYW1lKTtcblxuICAgICAgICBsZXQgcmFuZG9tSWR4ID0gZGF0YV9jb250cm9sLnJhbmRvbUludE51bSgwLCBpZEFyci5sZW5ndGgtMSwgcmFuZG9tQ291bnQpO1xuICAgICAgICBsZXQgcmV0QXJyOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICBmb3IgKGxldCBvIG9mIHJhbmRvbUlkeCkge1xuICAgICAgICAgICAgcmV0QXJyLnB1c2goaWRBcnJbb10pO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZXRBcnI7XG4gICAgfVxuXG4gICAgZ2V0Q3N2SWRzKGNzdk5hbWU6c3RyaW5nKXtcbiAgICAgICAgbGV0IGNzdkluZm9zID0gdGhpcy5nZXRDc3ZEYXRhKGNzdk5hbWUpO1xuICAgIFxuICAgICAgICBpZiAoIWNzdkluZm9zKSB7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKGDmlbDmja7mnKrmib7liLBgKTtcbiAgICAgICAgICAgIHJldHVybiBbXTtcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBpZEFycjogc3RyaW5nW10gPSBbXTtcbiAgICAgICAgZm9yIChsZXQgaSBpbiBjc3ZJbmZvcykge1xuICAgICAgICAgICAgaWYgKGkgPT0gJ3RpdGxlJyB8fCBpID09ICcnIHx8IGkudHJpbSgpID09ICcnKSB7XG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZEFyci5wdXNoKGkpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBpZEFycjtcbiAgICB9XG5cbn1cbiJdfQ==