
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/localStorageService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9ba941av6lGZ6N6Qm4R8rVa', 'localStorageService');
// scripts/engines/services/localStorageService.ts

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
exports.LOCAL_STORAGE_VERSION = void 0;
var superService_1 = require("./superService");
//本地版本号
exports.LOCAL_STORAGE_VERSION = '1.0.0.01261542';
var localStorageService = /** @class */ (function (_super) {
    __extends(localStorageService, _super);
    function localStorageService() {
        var _this = _super.call(this) || this;
        _this.className = '本地缓存服务';
        return _this;
    }
    localStorageService.prototype.loadService = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadService.call(this)];
                    case 1:
                        _a.sent();
                        //
                        this.newVersionCheck();
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    localStorageService.prototype.setStorage = function (key, value, isAppVersionData) {
        if (isAppVersionData === void 0) { isAppVersionData = true; }
        var k = this.getKey(key, isAppVersionData);
        var v = value;
        cc.sys.localStorage.setItem(k, v);
    };
    localStorageService.prototype.getStorage = function (key, isAppVersionData) {
        if (isAppVersionData === void 0) { isAppVersionData = true; }
        var k = this.getKey(key, isAppVersionData);
        return cc.sys.localStorage.getItem(k);
    };
    localStorageService.prototype.newVersionCheck = function () {
        if (!this.isVersionAlso()) {
            this.clearAllStorage();
            this.setLocalVersion(exports.LOCAL_STORAGE_VERSION);
        }
    };
    localStorageService.prototype.getLocalVersion = function () {
        return cc.sys.localStorage.getItem("localVersion");
    };
    localStorageService.prototype.setLocalVersion = function (versionString) {
        cc.sys.localStorage.setItem("localVersion", versionString);
    };
    localStorageService.prototype.isVersionAlso = function () {
        return this.getLocalVersion() == exports.LOCAL_STORAGE_VERSION;
    };
    localStorageService.prototype.clearAllStorage = function () {
        cc.sys.localStorage.clear();
    };
    localStorageService.prototype.getKey = function (key, isAppVersionData) {
        if (isAppVersionData) {
            return exports.LOCAL_STORAGE_VERSION + "-" + key;
        }
        else {
            return key;
        }
    };
    return localStorageService;
}(superService_1.default));
exports.default = localStorageService;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXGxvY2FsU3RvcmFnZVNlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLCtDQUEwQztBQUUxQyxPQUFPO0FBQ00sUUFBQSxxQkFBcUIsR0FBVyxnQkFBZ0IsQ0FBQztBQUU5RDtJQUFpRCx1Q0FBWTtJQUl6RDtRQUFBLFlBQ0ksaUJBQU8sU0FDVjtRQUpTLGVBQVMsR0FBVyxRQUFRLENBQUM7O0lBSXZDLENBQUM7SUFFSyx5Q0FBVyxHQUFqQjt1Q0FBcUIsT0FBTzs7OzRCQUN4QixxQkFBTSxpQkFBTSxXQUFXLFdBQUUsRUFBQTs7d0JBQXpCLFNBQXlCLENBQUM7d0JBQzFCLEVBQUU7d0JBQ0YsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO3dCQUN2QixzQkFBTyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUM7Ozs7S0FDNUI7SUFFRCx3Q0FBVSxHQUFWLFVBQVcsR0FBVyxFQUFFLEtBQW1CLEVBQUUsZ0JBQXVCO1FBQXZCLGlDQUFBLEVBQUEsdUJBQXVCO1FBQ2hFLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxFQUFFLGdCQUFnQixDQUFDLENBQUM7UUFDM0MsSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDO1FBQ2QsRUFBRSxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUN0QyxDQUFDO0lBRUQsd0NBQVUsR0FBVixVQUFXLEdBQVcsRUFBRSxnQkFBdUI7UUFBdkIsaUNBQUEsRUFBQSx1QkFBdUI7UUFDM0MsSUFBSSxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLEVBQUUsZ0JBQWdCLENBQUMsQ0FBQztRQUMzQyxPQUFPLEVBQUUsQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUMxQyxDQUFDO0lBRU8sNkNBQWUsR0FBdkI7UUFDSSxJQUFJLENBQUMsSUFBSSxDQUFDLGFBQWEsRUFBRSxFQUFFO1lBQ3ZCLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQztZQUN2QixJQUFJLENBQUMsZUFBZSxDQUFDLDZCQUFxQixDQUFDLENBQUM7U0FDL0M7SUFDTCxDQUFDO0lBRU8sNkNBQWUsR0FBdkI7UUFDSSxPQUFPLEVBQUUsQ0FBQyxHQUFHLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxjQUFjLENBQUMsQ0FBQztJQUN2RCxDQUFDO0lBRU8sNkNBQWUsR0FBdkIsVUFBd0IsYUFBcUI7UUFDekMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLGNBQWMsRUFBRSxhQUFhLENBQUMsQ0FBQztJQUMvRCxDQUFDO0lBRU8sMkNBQWEsR0FBckI7UUFDSSxPQUFPLElBQUksQ0FBQyxlQUFlLEVBQUUsSUFBSSw2QkFBcUIsQ0FBQztJQUMzRCxDQUFDO0lBRU8sNkNBQWUsR0FBdkI7UUFDSSxFQUFFLENBQUMsR0FBRyxDQUFDLFlBQVksQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUNoQyxDQUFDO0lBRU8sb0NBQU0sR0FBZCxVQUFlLEdBQVcsRUFBRSxnQkFBZ0I7UUFDeEMsSUFBSSxnQkFBZ0IsRUFBRTtZQUNsQixPQUFVLDZCQUFxQixTQUFJLEdBQUssQ0FBQztTQUM1QzthQUFNO1lBQ0gsT0FBTyxHQUFHLENBQUM7U0FDZDtJQUNMLENBQUM7SUFDTCwwQkFBQztBQUFELENBeERBLEFBd0RDLENBeERnRCxzQkFBWSxHQXdENUQiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgc3VwZXJTZXJ2aWNlIGZyb20gXCIuL3N1cGVyU2VydmljZVwiO1xuXG4vL+acrOWcsOeJiOacrOWPt1xuZXhwb3J0IGNvbnN0IExPQ0FMX1NUT1JBR0VfVkVSU0lPTjogc3RyaW5nID0gJzEuMC4wLjAxMjYxNTQyJztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbG9jYWxTdG9yYWdlU2VydmljZSBleHRlbmRzIHN1cGVyU2VydmljZSB7XG5cbiAgICBwcm90ZWN0ZWQgY2xhc3NOYW1lOiBzdHJpbmcgPSAn5pys5Zyw57yT5a2Y5pyN5YqhJztcblxuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICBzdXBlcigpO1xuICAgIH1cblxuICAgIGFzeW5jIGxvYWRTZXJ2aWNlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBhd2FpdCBzdXBlci5sb2FkU2VydmljZSgpO1xuICAgICAgICAvL1xuICAgICAgICB0aGlzLm5ld1ZlcnNpb25DaGVjaygpO1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgfVxuXG4gICAgc2V0U3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHN0cmluZyB8IGFueSwgaXNBcHBWZXJzaW9uRGF0YSA9IHRydWUpIHtcbiAgICAgICAgbGV0IGsgPSB0aGlzLmdldEtleShrZXksIGlzQXBwVmVyc2lvbkRhdGEpO1xuICAgICAgICBsZXQgdiA9IHZhbHVlO1xuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oaywgdik7XG4gICAgfVxuXG4gICAgZ2V0U3RvcmFnZShrZXk6IHN0cmluZywgaXNBcHBWZXJzaW9uRGF0YSA9IHRydWUpOiBzdHJpbmcge1xuICAgICAgICBsZXQgayA9IHRoaXMuZ2V0S2V5KGtleSwgaXNBcHBWZXJzaW9uRGF0YSk7XG4gICAgICAgIHJldHVybiBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oayk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBuZXdWZXJzaW9uQ2hlY2soKSB7XG4gICAgICAgIGlmICghdGhpcy5pc1ZlcnNpb25BbHNvKCkpIHtcbiAgICAgICAgICAgIHRoaXMuY2xlYXJBbGxTdG9yYWdlKCk7XG4gICAgICAgICAgICB0aGlzLnNldExvY2FsVmVyc2lvbihMT0NBTF9TVE9SQUdFX1ZFUlNJT04pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBnZXRMb2NhbFZlcnNpb24oKTogc3RyaW5nIHtcbiAgICAgICAgcmV0dXJuIGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShgbG9jYWxWZXJzaW9uYCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzZXRMb2NhbFZlcnNpb24odmVyc2lvblN0cmluZzogc3RyaW5nKSB7XG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShgbG9jYWxWZXJzaW9uYCwgdmVyc2lvblN0cmluZyk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBpc1ZlcnNpb25BbHNvKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5nZXRMb2NhbFZlcnNpb24oKSA9PSBMT0NBTF9TVE9SQUdFX1ZFUlNJT047XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjbGVhckFsbFN0b3JhZ2UoKSB7XG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2UuY2xlYXIoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdldEtleShrZXk6IHN0cmluZywgaXNBcHBWZXJzaW9uRGF0YSk6IHN0cmluZyB7XG4gICAgICAgIGlmIChpc0FwcFZlcnNpb25EYXRhKSB7XG4gICAgICAgICAgICByZXR1cm4gYCR7TE9DQUxfU1RPUkFHRV9WRVJTSU9OfS0ke2tleX1gO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIGtleTtcbiAgICAgICAgfVxuICAgIH1cbn0iXX0=