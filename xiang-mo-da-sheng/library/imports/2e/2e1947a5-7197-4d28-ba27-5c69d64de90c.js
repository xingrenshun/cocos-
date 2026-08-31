"use strict";
cc._RF.push(module, '2e194elcZdNKLonXGnWTekM', 'miniGameService');
// scripts/engines/services/miniGameService.ts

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
var superService_1 = require("./superService");
var h5Api_1 = require("./miniGameContent/h5/h5Api");
var ttApi_1 = require("./miniGameContent/tt/ttApi");
var native_1 = require("./miniGameContent/native/native");
var KSAPI_1 = require("./miniGameContent/ks/KSAPI");
var vivoApi_1 = require("./miniGameContent/vivo/vivoApi");
var oppoApi_1 = require("./miniGameContent/oppo/oppoApi");
var MiniGameService = /** @class */ (function (_super) {
    __extends(MiniGameService, _super);
    function MiniGameService() {
        var _this = _super.call(this) || this;
        _this.className = '游戏平台服务';
        _this.m_miniApp = null;
        //平台
        switch (cc.sys.platform) {
            case cc.sys.WECHAT_GAME_SUB:
            case cc.sys.WECHAT_GAME: {
                // MiniGameService.m_MiniAppClass = WxApi;
                MiniGameService.m_MiniAppClass = KSAPI_1.default;
                break;
            }
            case cc.sys.BYTEDANCE_GAME:
            case cc.sys.BYTEDANCE_GAME_SUB: {
                MiniGameService.m_MiniAppClass = ttApi_1.default;
                break;
            }
            case cc.sys.VIVO_GAME: {
                MiniGameService.m_MiniAppClass = vivoApi_1.default;
                break;
            }
            case cc.sys.OPPO_GAME: {
                MiniGameService.m_MiniAppClass = oppoApi_1.default;
                break;
            }
            default: {
                if (cc.sys.isNative) {
                    MiniGameService.m_MiniAppClass = native_1.default;
                }
                else {
                    if (cc.sys.platform == 3 || cc.sys.platform == 4) {
                        MiniGameService.m_MiniAppClass = KSAPI_1.default;
                    }
                    else {
                        MiniGameService.m_MiniAppClass = h5Api_1.default;
                    }
                }
                break;
            }
        }
        return _this;
    }
    MiniGameService.prototype.loadService = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadService.call(this)];
                    case 1:
                        _a.sent();
                        this.m_miniApp = new MiniGameService.m_MiniAppClass();
                        //验证授权
                        this.m_miniApp.validAppId();
                        //预先加载
                        this.m_miniApp.preCreateUnits();
                        //
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    MiniGameService.prototype.getAppApiInstance = function () {
        return this.m_miniApp;
    };
    MiniGameService.getMiniGameAppStatic = function () {
        return MiniGameService.m_MiniAppClass;
    };
    MiniGameService.m_MiniAppClass = null;
    return MiniGameService;
}(superService_1.default));
exports.default = MiniGameService;

cc._RF.pop();