"use strict";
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