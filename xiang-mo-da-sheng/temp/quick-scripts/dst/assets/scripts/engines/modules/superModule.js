
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/superModule.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a3724VWghBCP7N/IQWcJrHu', 'superModule');
// scripts/engines/modules/superModule.ts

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
var superModule = /** @class */ (function () {
    //
    function superModule() {
        this.m_className = '模块超类';
    }
    /**
     * 预先加载
     * */
    superModule.prototype.preLoadModules = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                // console.log('预先加载模块', this.m_className);
                return [2 /*return*/, Promise.resolve()];
            });
        });
    };
    /**
     * 加载
     * */
    superModule.prototype.loadModule = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                // console.log('加载模块', this.m_className);
                return [2 /*return*/, Promise.resolve()];
            });
        });
    };
    superModule.prototype.onLoadedModule = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                // console.log('加载完毕', this.m_className);
                superModule.m_instance = this;
                return [2 /*return*/, Promise.resolve()];
            });
        });
    };
    //
    superModule.m_instance = null;
    return superModule;
}());
exports.default = superModule;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcc3VwZXJNb2R1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQTtJQUtJLEVBQUU7SUFDRjtRQUxVLGdCQUFXLEdBQVcsTUFBTSxDQUFDO0lBT3ZDLENBQUM7SUFFRDs7U0FFSztJQUNDLG9DQUFjLEdBQXBCO3VDQUF3QixPQUFPOztnQkFDM0IsMkNBQTJDO2dCQUMzQyxzQkFBTyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUM7OztLQUM1QjtJQUVEOztTQUVLO0lBQ0MsZ0NBQVUsR0FBaEI7dUNBQW9CLE9BQU87O2dCQUN2Qix5Q0FBeUM7Z0JBQ3pDLHNCQUFPLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBQzs7O0tBQzVCO0lBRUssb0NBQWMsR0FBcEI7dUNBQXdCLE9BQU87O2dCQUMzQix5Q0FBeUM7Z0JBQ3pDLFdBQVcsQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDO2dCQUM5QixzQkFBTyxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUM7OztLQUM1QjtJQTVCRCxFQUFFO0lBQ2Esc0JBQVUsR0FBZ0IsSUFBSSxDQUFDO0lBZ0NsRCxrQkFBQztDQW5DRCxBQW1DQyxJQUFBO2tCQW5Db0IsV0FBVyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIlxuZXhwb3J0IGRlZmF1bHQgY2xhc3Mgc3VwZXJNb2R1bGUge1xuICAgIHByb3RlY3RlZCBtX2NsYXNzTmFtZTogc3RyaW5nID0gJ+aooeWdl+i2heexuyc7XG4gICAgLy9cbiAgICBwcml2YXRlIHN0YXRpYyBtX2luc3RhbmNlOiBzdXBlck1vZHVsZSA9IG51bGw7XG5cbiAgICAvL1xuICAgIGNvbnN0cnVjdG9yKCkge1xuXG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6aKE5YWI5Yqg6L29XG4gICAgICogKi9cbiAgICBhc3luYyBwcmVMb2FkTW9kdWxlcygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ+mihOWFiOWKoOi9veaooeWdlycsIHRoaXMubV9jbGFzc05hbWUpO1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog5Yqg6L29XG4gICAgICogKi9cbiAgICBhc3luYyBsb2FkTW9kdWxlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICAvLyBjb25zb2xlLmxvZygn5Yqg6L295qih5Z2XJywgdGhpcy5tX2NsYXNzTmFtZSk7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICB9XG5cbiAgICBhc3luYyBvbkxvYWRlZE1vZHVsZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgLy8gY29uc29sZS5sb2coJ+WKoOi9veWujOavlScsIHRoaXMubV9jbGFzc05hbWUpO1xuICAgICAgICBzdXBlck1vZHVsZS5tX2luc3RhbmNlID0gdGhpcztcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgIH1cblxuICAgIC8vIHN0YXRpYyBnZXRJbnN0YW5jZTxUIGV4dGVuZHMgc3VwZXJNb2R1bGU+KG1lOiBuZXcgKCkgPT4gVCk6IFQge1xuICAgIC8vICAgICByZXR1cm4gPFQ+c3VwZXJNb2R1bGUubV9pbnN0YW5jZTtcbiAgICAvLyB9XG59Il19