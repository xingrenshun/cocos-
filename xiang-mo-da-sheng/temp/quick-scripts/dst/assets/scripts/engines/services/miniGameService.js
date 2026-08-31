
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lU2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSwrQ0FBMEM7QUFHMUMsb0RBQStDO0FBQy9DLG9EQUErQztBQUMvQywwREFBd0Q7QUFDeEQsb0RBQStDO0FBQy9DLDBEQUFxRDtBQUNyRCwwREFBcUQ7QUFFckQ7SUFBNkMsbUNBQVk7SUFPckQ7UUFBQSxZQUNJLGlCQUFPLFNBbUNWO1FBekNTLGVBQVMsR0FBVyxRQUFRLENBQUM7UUFHL0IsZUFBUyxHQUFZLElBQUksQ0FBQztRQUk5QixJQUFJO1FBQ0osUUFBUSxFQUFFLENBQUMsR0FBRyxDQUFDLFFBQVEsRUFBRTtZQUNyQixLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsZUFBZSxDQUFDO1lBQzVCLEtBQUssRUFBRSxDQUFDLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQztnQkFDckIsMENBQTBDO2dCQUMxQyxlQUFlLENBQUMsY0FBYyxHQUFHLGVBQUssQ0FBQztnQkFDdkMsTUFBTTthQUNUO1lBQ0QsS0FBSyxFQUFFLENBQUMsR0FBRyxDQUFDLGNBQWMsQ0FBQztZQUMzQixLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsa0JBQWtCLENBQUMsQ0FBQztnQkFDNUIsZUFBZSxDQUFDLGNBQWMsR0FBRyxlQUFLLENBQUM7Z0JBQ3ZDLE1BQU07YUFDVDtZQUNELEtBQUssRUFBRSxDQUFDLEdBQUcsQ0FBQyxTQUFTLENBQUMsQ0FBQztnQkFDbkIsZUFBZSxDQUFDLGNBQWMsR0FBRyxpQkFBTyxDQUFDO2dCQUN6QyxNQUFNO2FBQ1Q7WUFDRCxLQUFLLEVBQUUsQ0FBQyxHQUFHLENBQUMsU0FBUyxDQUFDLENBQUM7Z0JBQ25CLGVBQWUsQ0FBQyxjQUFjLEdBQUcsaUJBQU8sQ0FBQztnQkFDekMsTUFBTTthQUNUO1lBQ0QsT0FBTyxDQUFDLENBQUM7Z0JBQ0wsSUFBSSxFQUFFLENBQUMsR0FBRyxDQUFDLFFBQVEsRUFBRTtvQkFDakIsZUFBZSxDQUFDLGNBQWMsR0FBRyxnQkFBUyxDQUFDO2lCQUM5QztxQkFBTTtvQkFDSCxJQUFJLEVBQUUsQ0FBQyxHQUFHLENBQUMsUUFBUSxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUMsR0FBRyxDQUFDLFFBQVEsSUFBSSxDQUFDLEVBQUU7d0JBQzlDLGVBQWUsQ0FBQyxjQUFjLEdBQUcsZUFBSyxDQUFDO3FCQUMxQzt5QkFBTTt3QkFDSCxlQUFlLENBQUMsY0FBYyxHQUFHLGVBQUssQ0FBQztxQkFDMUM7aUJBQ0o7Z0JBQ0QsTUFBTTthQUNUO1NBQ0o7O0lBQ0wsQ0FBQztJQUVLLHFDQUFXLEdBQWpCO3VDQUFxQixPQUFPOzs7NEJBQ3hCLHFCQUFNLGlCQUFNLFdBQVcsV0FBRSxFQUFBOzt3QkFBekIsU0FBeUIsQ0FBQzt3QkFDMUIsSUFBSSxDQUFDLFNBQVMsR0FBWSxJQUFJLGVBQWUsQ0FBQyxjQUFjLEVBQUUsQ0FBQzt3QkFDL0QsTUFBTTt3QkFDTixJQUFJLENBQUMsU0FBUyxDQUFDLFVBQVUsRUFBRSxDQUFDO3dCQUM1QixNQUFNO3dCQUNOLElBQUksQ0FBQyxTQUFTLENBQUMsY0FBYyxFQUFFLENBQUM7d0JBQ2hDLEVBQUU7d0JBQ0Ysc0JBQU8sT0FBTyxDQUFDLE9BQU8sRUFBRSxFQUFDOzs7O0tBQzVCO0lBRUQsMkNBQWlCLEdBQWpCO1FBQ0ksT0FBTyxJQUFJLENBQUMsU0FBUyxDQUFDO0lBQzFCLENBQUM7SUFFTSxvQ0FBb0IsR0FBM0I7UUFDSSxPQUFPLGVBQWUsQ0FBQyxjQUFjLENBQUM7SUFDMUMsQ0FBQztJQTFEYyw4QkFBYyxHQUF5QixJQUFJLENBQUM7SUEyRC9ELHNCQUFDO0NBL0RELEFBK0RDLENBL0Q0QyxzQkFBWSxHQStEeEQ7a0JBL0RvQixlQUFlIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHN1cGVyU2VydmljZSBmcm9tIFwiLi9zdXBlclNlcnZpY2VcIjtcbmltcG9ydCBNaW5pQXBwIGZyb20gXCIuL21pbmlHYW1lQ29udGVudC9taW5pQXBwXCI7XG5pbXBvcnQgV3hBcGkgZnJvbSBcIi4vbWluaUdhbWVDb250ZW50L3d4L3d4QXBpXCI7XG5pbXBvcnQgSDVBcGkgZnJvbSBcIi4vbWluaUdhbWVDb250ZW50L2g1L2g1QXBpXCI7XG5pbXBvcnQgVHRBcGkgZnJvbSBcIi4vbWluaUdhbWVDb250ZW50L3R0L3R0QXBpXCI7XG5pbXBvcnQgTmF0aXZlQXBpIGZyb20gXCIuL21pbmlHYW1lQ29udGVudC9uYXRpdmUvbmF0aXZlXCI7XG5pbXBvcnQga3NBcGkgZnJvbSBcIi4vbWluaUdhbWVDb250ZW50L2tzL0tTQVBJXCI7XG5pbXBvcnQgVml2b0FwaSBmcm9tIFwiLi9taW5pR2FtZUNvbnRlbnQvdml2by92aXZvQXBpXCI7XG5pbXBvcnQgT3Bwb0FwaSBmcm9tIFwiLi9taW5pR2FtZUNvbnRlbnQvb3Bwby9vcHBvQXBpXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1pbmlHYW1lU2VydmljZSBleHRlbmRzIHN1cGVyU2VydmljZSB7XG5cbiAgICBwcm90ZWN0ZWQgY2xhc3NOYW1lOiBzdHJpbmcgPSAn5ri45oiP5bmz5Y+w5pyN5YqhJztcblxuICAgIHByaXZhdGUgc3RhdGljIG1fTWluaUFwcENsYXNzOiB0eXBlb2YgTWluaUFwcCB8IGFueSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtX21pbmlBcHA6IE1pbmlBcHAgPSBudWxsO1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKCk7XG4gICAgICAgIC8v5bmz5Y+wXG4gICAgICAgIHN3aXRjaCAoY2Muc3lzLnBsYXRmb3JtKSB7XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5XRUNIQVRfR0FNRV9TVUI6XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5XRUNIQVRfR0FNRToge1xuICAgICAgICAgICAgICAgIC8vIE1pbmlHYW1lU2VydmljZS5tX01pbmlBcHBDbGFzcyA9IFd4QXBpO1xuICAgICAgICAgICAgICAgIE1pbmlHYW1lU2VydmljZS5tX01pbmlBcHBDbGFzcyA9IGtzQXBpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuQllURURBTkNFX0dBTUU6XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5CWVRFREFOQ0VfR0FNRV9TVUI6IHtcbiAgICAgICAgICAgICAgICBNaW5pR2FtZVNlcnZpY2UubV9NaW5pQXBwQ2xhc3MgPSBUdEFwaTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLlZJVk9fR0FNRToge1xuICAgICAgICAgICAgICAgIE1pbmlHYW1lU2VydmljZS5tX01pbmlBcHBDbGFzcyA9IFZpdm9BcGk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5PUFBPX0dBTUU6IHtcbiAgICAgICAgICAgICAgICBNaW5pR2FtZVNlcnZpY2UubV9NaW5pQXBwQ2xhc3MgPSBPcHBvQXBpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZGVmYXVsdDoge1xuICAgICAgICAgICAgICAgIGlmIChjYy5zeXMuaXNOYXRpdmUpIHtcbiAgICAgICAgICAgICAgICAgICAgTWluaUdhbWVTZXJ2aWNlLm1fTWluaUFwcENsYXNzID0gTmF0aXZlQXBpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChjYy5zeXMucGxhdGZvcm0gPT0gMyB8fCBjYy5zeXMucGxhdGZvcm0gPT0gNCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgTWluaUdhbWVTZXJ2aWNlLm1fTWluaUFwcENsYXNzID0ga3NBcGk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBNaW5pR2FtZVNlcnZpY2UubV9NaW5pQXBwQ2xhc3MgPSBINUFwaTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGFzeW5jIGxvYWRTZXJ2aWNlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBhd2FpdCBzdXBlci5sb2FkU2VydmljZSgpO1xuICAgICAgICB0aGlzLm1fbWluaUFwcCA9IDxNaW5pQXBwPm5ldyBNaW5pR2FtZVNlcnZpY2UubV9NaW5pQXBwQ2xhc3MoKTtcbiAgICAgICAgLy/pqozor4HmjojmnYNcbiAgICAgICAgdGhpcy5tX21pbmlBcHAudmFsaWRBcHBJZCgpO1xuICAgICAgICAvL+mihOWFiOWKoOi9vVxuICAgICAgICB0aGlzLm1fbWluaUFwcC5wcmVDcmVhdGVVbml0cygpO1xuICAgICAgICAvL1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgfVxuXG4gICAgZ2V0QXBwQXBpSW5zdGFuY2UoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fbWluaUFwcDtcbiAgICB9XG5cbiAgICBzdGF0aWMgZ2V0TWluaUdhbWVBcHBTdGF0aWMoKTogdHlwZW9mIE1pbmlBcHAge1xuICAgICAgICByZXR1cm4gTWluaUdhbWVTZXJ2aWNlLm1fTWluaUFwcENsYXNzO1xuICAgIH1cbn0iXX0=