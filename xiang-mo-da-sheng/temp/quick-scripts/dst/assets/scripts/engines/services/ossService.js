
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/ossService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '276fa4+CkNFwqIQs4fAazmI', 'ossService');
// scripts/engines/services/ossService.ts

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
var gameConfig_1 = require("../configs/gameConfig");
var miniGameService_1 = require("./miniGameService");
var logConfig_1 = require("../configs/logConfig");
var gameEngine_1 = require("../gameEngine");
var ossService = /** @class */ (function (_super) {
    __extends(ossService, _super);
    function ossService() {
        var _this = _super.call(this) || this;
        _this.className = 'oss服务';
        //地址
        _this.m_httpUrl = 'https://cdn.tobetopone.com/oss/twsjwzb/#.json';
        _this.m_ossVersion = '1.0.0';
        //
        _this.m_platform = 'wx';
        return _this;
    }
    ossService.prototype.getVersion = function () {
        return this.m_ossVersion;
    };
    ossService.prototype.getPlatform = function () {
        return this.m_platform;
    };
    //
    ossService.prototype.showOssPathMiniGameJumpIcon = function (iconId, sprite) {
        var url = this.getPlatformJumpUrl(iconId);
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().drawUrlImage(url, function (spf) {
            sprite.spriteFrame = spf;
        });
    };
    ossService.prototype.getPlatformJumpUrl = function (iconId) {
        var path = this.m_httpUrl.replace('.json', '/');
        path = path.replace('#', this.m_platform);
        path += iconId + ".jpg";
        console.log('跳转小游戏图标 最终路径', path);
        return path;
    };
    ossService.prototype.loadService = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadService.call(this)];
                    case 1:
                        _a.sent();
                        this.onSetPlatform();
                        return [2 /*return*/];
                }
            });
        });
    };
    ossService.prototype.getPlatformUrl = function () {
        var fileName = this.m_platform + '-' + this.m_ossVersion;
        var timer = "?time=" + Math.floor(Date.now() / (1000 * 60 * 5));
        //
        if (!miniGameService_1.default.getMiniGameAppStatic().isProduction()) {
            var cdnTestTime = this.m_httpUrl.replace(/#/g, fileName + '-test') + timer;
            return cdnTestTime;
        }
        var cdnTime = this.m_httpUrl.replace(/#/g, fileName) + timer;
        return cdnTime;
    };
    ossService.prototype.onSetPlatform = function () {
        switch (cc.sys.platform) {
            case cc.sys.WECHAT_GAME:
            case cc.sys.WECHAT_GAME_SUB: {
                this.m_platform = 'ks';
                break;
            }
            case cc.sys.BYTEDANCE_GAME:
            case cc.sys.BYTEDANCE_GAME_SUB: {
                this.m_platform = 'tt';
                break;
            }
            case cc.sys.HUAWEI_GAME: {
                console.log('华为快游戏');
                this.m_platform = 'huawei';
                break;
            }
            case cc.sys.VIVO_GAME: {
                console.log('vivo快游戏');
                this.m_platform = 'vivo';
                break;
            }
            case cc.sys.OPPO_GAME: {
                console.log('oppo快游戏');
                this.m_platform = 'oppo';
                break;
            }
            default: {
                if (cc.sys.isNative) {
                    if (cc.sys.os == cc.sys.OS_ANDROID) {
                        console.log('Android 游戏');
                        this.m_platform = 'app/Android';
                    }
                    else if (cc.sys.os == cc.sys.OS_IOS) {
                        console.log('iOS 游戏');
                        this.m_platform = 'app/iOS';
                    }
                    else {
                        this.m_platform = 'tt';
                    }
                }
                else {
                    if (cc.sys.platform == 3 || cc.sys.platform == 4) {
                        console.log('快手小游戏');
                        this.m_platform = 'ks';
                    }
                    else {
                        console.log('h5小游戏');
                        this.m_platform = 'h5';
                    }
                }
                break;
            }
        }
        // 测试
        // this.m_platform = 'app/Android';
    };
    ossService.prototype.loadConfig = function () {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                //
                return [2 /*return*/, new Promise(function (resolve) {
                        //
                        var url = _this.getPlatformUrl();
                        cc.assetManager.loadRemote(url, function (err, textAsset) {
                            if (err) {
                                console.error(logConfig_1.DEEP_NEXT_SPLIT, '#20错误的加载', err);
                                setTimeout(function () {
                                    cc.game.restart();
                                }, 1500);
                                return;
                            }
                            var json = textAsset.json;
                            console.log(logConfig_1.DEEP_NEXT_SPLIT, 'oss 加载到的数值', json);
                            //修改配置
                            var keys = Object.keys(gameConfig_1.default);
                            for (var key in json) {
                                if (keys.includes(key)) {
                                    // console.log(DEEP_NEXT_SPLIT, 'oss 重写', key, json[key]);
                                    gameConfig_1.default[key] = json[key];
                                }
                            }
                            resolve();
                        });
                    })];
            });
        });
    };
    return ossService;
}(superService_1.default));
exports.default = ossService;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG9zc1NlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsK0NBQTBDO0FBQzFDLG9EQUErQztBQUMvQyxxREFBZ0Q7QUFDaEQsa0RBQXVEO0FBQ3ZELDRDQUFpQztBQUVqQztJQUF3Qyw4QkFBWTtJQVVoRDtRQUFBLFlBQ0ksaUJBQU8sU0FDVjtRQVZTLGVBQVMsR0FBVyxPQUFPLENBQUM7UUFFdEMsSUFBSTtRQUNhLGVBQVMsR0FBVywrQ0FBK0MsQ0FBQztRQUNwRSxrQkFBWSxHQUFXLE9BQU8sQ0FBQztRQUNoRCxFQUFFO1FBQ00sZ0JBQVUsR0FBVyxJQUFJLENBQUM7O0lBSWxDLENBQUM7SUFFRCwrQkFBVSxHQUFWO1FBQ0ksT0FBTyxJQUFJLENBQUMsWUFBWSxDQUFDO0lBQzdCLENBQUM7SUFFRCxnQ0FBVyxHQUFYO1FBQ0ksT0FBTyxJQUFJLENBQUMsVUFBVSxDQUFDO0lBQzNCLENBQUM7SUFFRCxFQUFFO0lBQ0YsZ0RBQTJCLEdBQTNCLFVBQTRCLE1BQWMsRUFBRSxNQUFpQjtRQUN6RCxJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUMsa0JBQWtCLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDMUMsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxXQUFXLENBQUMsaUJBQWlCLEVBQUUsQ0FBQyxZQUFZLENBQUMsR0FBRyxFQUFFLFVBQUEsR0FBRztZQUNwRSxNQUFNLENBQUMsV0FBVyxHQUFHLEdBQUcsQ0FBQztRQUM3QixDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFFTyx1Q0FBa0IsR0FBMUIsVUFBMkIsTUFBYztRQUNyQyxJQUFJLElBQUksR0FBRyxJQUFJLENBQUMsU0FBUyxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFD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dEIsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDO2dDQUNULE9BQU87NkJBQ1Y7NEJBRUQsSUFBTSxJQUFJLEdBQUcsU0FBUyxDQUFDLElBQUksQ0FBQzs0QkFDNUIsT0FBTyxDQUFDLEdBQUcsQ0FBQywyQkFBZSxFQUFFLFlBQVksRUFBRSxJQUFJLENBQUMsQ0FBQzs0QkFFakQsTUFBTTs0QkFDTixJQUFJLElBQUksR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLG9CQUFVLENBQUMsQ0FBQzs0QkFDbkMsS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLEVBQUU7Z0NBQ2xCLElBQUksSUFBSSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUMsRUFBRTtvQ0FDcEIsMERBQTBEO29DQUMxRCxvQkFBVSxDQUFDLEdBQUcsQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQztpQ0FDL0I7NkJBQ0o7NEJBRUQsT0FBTyxFQUFFLENBQUM7d0JBQ2QsQ0FBQyxDQUFDLENBQUM7b0JBQ1AsQ0FBQyxDQUFDLEVBQUM7OztLQUNOO0lBQ0wsaUJBQUM7QUFBRCxDQTlJQSxBQThJQyxDQTlJdUMsc0JBQVksR0E4SW5EIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHN1cGVyU2VydmljZSBmcm9tIFwiLi9zdXBlclNlcnZpY2VcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBtaW5pR2FtZVNlcnZpY2UgZnJvbSBcIi4vbWluaUdhbWVTZXJ2aWNlXCI7XG5pbXBvcnQgeyBERUVQX05FWFRfU1BMSVQgfSBmcm9tIFwiLi4vY29uZmlncy9sb2dDb25maWdcIjtcbmltcG9ydCBPMUhEIGZyb20gXCIuLi9nYW1lRW5naW5lXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIG9zc1NlcnZpY2UgZXh0ZW5kcyBzdXBlclNlcnZpY2Uge1xuXG4gICAgcHJvdGVjdGVkIGNsYXNzTmFtZTogc3RyaW5nID0gJ29zc+acjeWKoSc7XG5cbiAgICAvL+WcsOWdgFxuICAgIHByaXZhdGUgcmVhZG9ubHkgbV9odHRwVXJsOiBzdHJpbmcgPSAnaHR0cHM6Ly9jZG4udG9iZXRvcG9uZS5jb20vb3NzL3R3c2p3emIvIy5qc29uJztcbiAgICBwcml2YXRlIHJlYWRvbmx5IG1fb3NzVmVyc2lvbjogc3RyaW5nID0gJzEuMC4wJztcbiAgICAvL1xuICAgIHByaXZhdGUgbV9wbGF0Zm9ybTogc3RyaW5nID0gJ3d4JztcblxuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICBzdXBlcigpO1xuICAgIH1cblxuICAgIGdldFZlcnNpb24oKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fb3NzVmVyc2lvbjtcbiAgICB9XG5cbiAgICBnZXRQbGF0Zm9ybSgpOiBzdHJpbmcge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3BsYXRmb3JtO1xuICAgIH1cblxuICAgIC8vXG4gICAgc2hvd09zc1BhdGhNaW5pR2FtZUp1bXBJY29uKGljb25JZDogc3RyaW5nLCBzcHJpdGU6IGNjLlNwcml0ZSkge1xuICAgICAgICBsZXQgdXJsID0gdGhpcy5nZXRQbGF0Zm9ybUp1bXBVcmwoaWNvbklkKTtcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuZHJhd1VybEltYWdlKHVybCwgc3BmID0+IHtcbiAgICAgICAgICAgIHNwcml0ZS5zcHJpdGVGcmFtZSA9IHNwZjtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBnZXRQbGF0Zm9ybUp1bXBVcmwoaWNvbklkOiBzdHJpbmcpIHtcbiAgICAgICAgbGV0IHBhdGggPSB0aGlzLm1faHR0cFVybC5yZXBsYWNlKCcuanNvbicsICcvJyk7XG4gICAgICAgIHBhdGggPSBwYXRoLnJlcGxhY2UoJyMnLCB0aGlzLm1fcGxhdGZvcm0pO1xuICAgICAgICBwYXRoICs9IGAke2ljb25JZH0uanBnYDtcbiAgICAgICAgY29uc29sZS5sb2coJ+i3s+i9rOWwj+a4uOaIj+WbvuaghyDmnIDnu4jot6/lvoQnLCBwYXRoKTtcbiAgICAgICAgcmV0dXJuIHBhdGg7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZFNlcnZpY2UoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIGF3YWl0IHN1cGVyLmxvYWRTZXJ2aWNlKCk7XG4gICAgICAgIHRoaXMub25TZXRQbGF0Zm9ybSgpO1xuICAgICAgICAvL3JldHVybiB0aGlzLmxvYWRDb25maWcoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdldFBsYXRmb3JtVXJsKCkge1xuICAgICAgICBsZXQgZmlsZU5hbWUgPSB0aGlzLm1fcGxhdGZvcm0gKyAnLScgKyB0aGlzLm1fb3NzVmVyc2lvbjtcblxuICAgICAgICBsZXQgdGltZXIgPSBgP3RpbWU9JHtNYXRoLmZsb29yKERhdGUubm93KCkgLyAoMTAwMCAqIDYwICogNSkpfWA7XG4gICAgICAgIC8vXG4gICAgICAgIGlmICghbWluaUdhbWVTZXJ2aWNlLmdldE1pbmlHYW1lQXBwU3RhdGljKCkuaXNQcm9kdWN0aW9uKCkpIHtcbiAgICAgICAgICAgIGNvbnN0IGNkblRlc3RUaW1lID0gdGhpcy5tX2h0dHBVcmwucmVwbGFjZSgvIy9nLCBmaWxlTmFtZSArICctdGVzdCcpICsgdGltZXI7XG4gICAgICAgICAgICByZXR1cm4gY2RuVGVzdFRpbWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgY2RuVGltZSA9IHRoaXMubV9odHRwVXJsLnJlcGxhY2UoLyMvZywgZmlsZU5hbWUpICsgdGltZXI7XG4gICAgICAgIHJldHVybiBjZG5UaW1lO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25TZXRQbGF0Zm9ybSgpIHtcbiAgICAgICAgc3dpdGNoIChjYy5zeXMucGxhdGZvcm0pIHtcbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLldFQ0hBVF9HQU1FOlxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuV0VDSEFUX0dBTUVfU1VCOiB7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3BsYXRmb3JtID0gJ2tzJztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLkJZVEVEQU5DRV9HQU1FOlxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuQllURURBTkNFX0dBTUVfU1VCOiB7XG4gICAgICAgICAgICAgICAgdGhpcy5tX3BsYXRmb3JtID0gJ3R0JztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgY2Muc3lzLkhVQVdFSV9HQU1FOiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ+WNjuS4uuW/q+a4uOaIjycpO1xuICAgICAgICAgICAgICAgIHRoaXMubV9wbGF0Zm9ybSA9ICdodWF3ZWknO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBjYy5zeXMuVklWT19HQU1FOiB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ3Zpdm/lv6vmuLjmiI8nKTtcbiAgICAgICAgICAgICAgICB0aGlzLm1fcGxhdGZvcm0gPSAndml2byc7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXNlIGNjLnN5cy5PUFBPX0dBTUU6IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygnb3Bwb+W/q+a4uOaIjycpO1xuICAgICAgICAgICAgICAgIHRoaXMubV9wbGF0Zm9ybSA9ICdvcHBvJztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAgICAgICBpZiAoY2Muc3lzLmlzTmF0aXZlKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChjYy5zeXMub3MgPT0gY2Muc3lzLk9TX0FORFJPSUQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdBbmRyb2lkIOa4uOaIjycpO1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5tX3BsYXRmb3JtID0gJ2FwcC9BbmRyb2lkJztcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChjYy5zeXMub3MgPT0gY2Muc3lzLk9TX0lPUykge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ2lPUyDmuLjmiI8nKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9wbGF0Zm9ybSA9ICdhcHAvaU9TJztcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9wbGF0Zm9ybSA9ICd0dCc7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBpZiAoY2Muc3lzLnBsYXRmb3JtID09IDMgfHwgY2Muc3lzLnBsYXRmb3JtID09IDQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCflv6vmiYvlsI/muLjmiI8nKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9wbGF0Zm9ybSA9ICdrcyc7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygnaDXlsI/muLjmiI8nKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubV9wbGF0Zm9ybSA9ICdoNSc7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy8g5rWL6K+VXG4gICAgICAgIC8vIHRoaXMubV9wbGF0Zm9ybSA9ICdhcHAvQW5kcm9pZCc7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhc3luYyBsb2FkQ29uZmlnKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICAvL1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgY29uc3QgdXJsID0gdGhpcy5nZXRQbGF0Zm9ybVVybCgpO1xuXG4gICAgICAgICAgICBjYy5hc3NldE1hbmFnZXIubG9hZFJlbW90ZSh1cmwsIChlcnIsIHRleHRBc3NldDogY2MuSnNvbkFzc2V0KSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKERFRVBfTkVYVF9TUExJVCwgJyMyMOmUmeivr+eahOWKoOi9vScsIGVycik7XG4gICAgICAgICAgICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgY2MuZ2FtZS5yZXN0YXJ0KCk7XG4gICAgICAgICAgICAgICAgICAgIH0sIDE1MDApO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgY29uc3QganNvbiA9IHRleHRBc3NldC5qc29uO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKERFRVBfTkVYVF9TUExJVCwgJ29zcyDliqDovb3liLDnmoTmlbDlgLwnLCBqc29uKTtcblxuICAgICAgICAgICAgICAgIC8v5L+u5pS56YWN572uXG4gICAgICAgICAgICAgICAgbGV0IGtleXMgPSBPYmplY3Qua2V5cyhnYW1lQ29uZmlnKTtcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBrZXkgaW4ganNvbikge1xuICAgICAgICAgICAgICAgICAgICBpZiAoa2V5cy5pbmNsdWRlcyhrZXkpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhERUVQX05FWFRfU1BMSVQsICdvc3Mg6YeN5YaZJywga2V5LCBqc29uW2tleV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgZ2FtZUNvbmZpZ1trZXldID0ganNvbltrZXldO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=