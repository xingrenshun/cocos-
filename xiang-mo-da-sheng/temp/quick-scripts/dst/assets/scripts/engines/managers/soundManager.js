
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/soundManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '410d4OUWf5Dt6IVtna7cXDB', 'soundManager');
// scripts/engines/managers/soundManager.ts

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
exports.SOUND_LOCAL_KEY = void 0;
var superManager_1 = require("./superManager");
var gameEngine_1 = require("../gameEngine");
var miniApp_1 = require("../services/miniGameContent/miniApp");
exports.SOUND_LOCAL_KEY = 'sound-manager-key';
var soundManager = /** @class */ (function (_super) {
    __extends(soundManager, _super);
    function soundManager() {
        var _this = _super.call(this) || this;
        _this.className = '声音管理';
        _this.soundBundleMap = {};
        //
        _this.soundResPath = "";
        //声音开关
        _this.m_soundEnabled = true;
        //振动开头
        _this.m_vibrateEnabled = true;
        return _this;
    }
    //level1/normal_speak3
    soundManager.prototype.getSoundBundle = function (name) {
        var index = name.indexOf("/");
        var str = name.slice(0, index);
        return this.soundBundleMap[str];
    };
    soundManager.prototype.addOneSoundBundle = function (name, bundle) {
        this.soundBundleMap[name] = bundle;
    };
    soundManager.prototype.loadSoundBundle = function (level, gameAloneBundle) {
        var _this = this;
        if (gameAloneBundle === void 0) { gameAloneBundle = ''; }
        //加载独立分包
        if (gameAloneBundle) {
            return new Promise(function (resolve) {
                cc.assetManager.loadBundle(gameAloneBundle, null, function (err, bundle) {
                    if (err) {
                        resolve();
                        return;
                    }
                    _this.soundBundleMap[gameAloneBundle] = bundle;
                    resolve();
                });
            });
        }
        return new Promise(function (resolve) {
            if (level != null) {
                cc.assetManager.loadBundle(level, null, function (err, bundle) {
                    if (err) {
                        console.log("加载音效失败");
                        resolve();
                        return;
                    }
                    _this.soundBundleMap[level] = bundle;
                    resolve();
                });
            }
            else {
                cc.assetManager.loadBundle("mainSound", null, function (err, bundle) {
                    if (err) {
                        console.log("加载音效失败");
                        resolve();
                        return;
                    }
                    _this.soundBundleMap["mainSound"] = bundle;
                    // this.playMusic("mainSound/dating");
                    resolve();
                });
            }
        });
    };
    soundManager.prototype.loadManager = function () {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.loadManager.call(this)];
                    case 1:
                        _a.sent();
                        //
                        this.onReadSetting();
                        //
                        return [2 /*return*/, Promise.resolve()];
                }
            });
        });
    };
    Object.defineProperty(soundManager.prototype, "Volume", {
        get: function () {
            return cc.audioEngine.getMusicVolume();
        },
        set: function (value) {
            if (!this.isSoundEnabled()) {
                return;
            }
            cc.audioEngine.setMusicVolume(value);
        },
        enumerable: false,
        configurable: true
    });
    //获取声音的开关
    soundManager.prototype.isSoundEnabled = function () {
        return this.m_soundEnabled;
    };
    soundManager.prototype.isVibrateEnabled = function () {
        return this.m_vibrateEnabled;
    };
    soundManager.prototype.setVibrateEnabled = function (enabled) {
        this.m_vibrateEnabled = enabled;
        this.onSetWriteSetting();
    };
    //设置声音的开关
    soundManager.prototype.setSoundEnabled = function (enabled) {
        this.m_soundEnabled = enabled;
        if (!this.isSoundEnabled()) {
            this.stopMusic();
        }
        this.onSetWriteSetting();
    };
    soundManager.prototype.onSetWriteSetting = function () {
        var obj = {
            sound: this.m_soundEnabled,
            vibrate: this.m_vibrateEnabled,
        };
        gameEngine_1.services().localStorageSrv.setStorage(exports.SOUND_LOCAL_KEY, JSON.stringify(obj));
    };
    soundManager.prototype.onReadSetting = function () {
        var data = gameEngine_1.services().localStorageSrv.getStorage(exports.SOUND_LOCAL_KEY);
        if (data) {
            var obj = JSON.parse(data);
            this.m_soundEnabled = obj.sound;
            this.m_vibrateEnabled = obj.vibrate;
        }
    };
    //播放振动
    soundManager.prototype.playVibrate = function () {
        if (this.isVibrateEnabled()) {
            gameEngine_1.services().miniGameSrv.getAppApiInstance().vibrate(miniApp_1.VIBRATE_TYPE.SHORT);
        }
    };
    /**
     * 播放背景音
     * gameBundle/preload/sound/aaa.mp3  ryw_playBGM("aaa")
     * @param name 具体名字 不带后缀.mp3
     */
    soundManager.prototype.playMusic = function (name) {
        var _a;
        if (!this.isSoundEnabled())
            return;
        var url = this.getSoundUrl(name);
        //播放背景音乐
        (_a = this.getSoundBundle(name)) === null || _a === void 0 ? void 0 : _a.load(url, cc.AudioClip, function (err, clip) {
            if (err) {
                // cc.error(err);
                return;
            }
            cc.audioEngine.playMusic(clip, true);
        });
    };
    /**
     * 停止播放背景音乐
     */
    soundManager.prototype.stopMusic = function () {
        cc.audioEngine.stopMusic();
    };
    /**
     * 播放音效
     * @param name 具体名字 不带后缀.mp3
     * @returns 异步返回 播放的ID soundId
     */
    soundManager.prototype.playSound = function (name, overCb) {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        var _a;
                        if (!_this.isSoundEnabled()) {
                            overCb && overCb();
                            return resolve(null);
                        }
                        if (!name) {
                            overCb && overCb();
                            return resolve(null);
                        }
                        var url = _this.getSoundUrl(name);
                        // console.log(url,"urllllll",name,this.soundBundleMap)
                        //
                        (_a = _this.getSoundBundle(name)) === null || _a === void 0 ? void 0 : _a.load(url, cc.AudioClip, function (err, clip) {
                            if (err) {
                                //拿游戏资源包
                                // mainRoot.GetBundle(mainRoot.curLoadBundleName).
                                // load(`sounds/${name}`, cc.AudioClip, function (err, clip: cc.AudioClip) {
                                if (err) {
                                    console.info("存在音频问题");
                                    // cc.error(err);
                                    return resolve(null);
                                }
                            }
                            else {
                                try {
                                    if (clip) {
                                        var audioId = cc.audioEngine.play(clip, false, 1);
                                        if (audioId == -1)
                                            overCb && overCb();
                                        overCb && cc.audioEngine.setFinishCallback(audioId, overCb);
                                        resolve(audioId);
                                    }
                                    else {
                                        overCb && overCb();
                                        resolve(null);
                                    }
                                }
                                catch (e) {
                                    console.warn('#89警告 存在音频问题', url);
                                    overCb && overCb();
                                    resolve(null);
                                }
                            }
                        });
                    })];
            });
        });
    };
    /**
     * 停止音效
     * @param soundId
     */
    soundManager.prototype.stopSound = function (audioId) {
        cc.audioEngine.stop(audioId);
    };
    /**
     * 暂停音效
     * @param soundId
     */
    soundManager.prototype.pauseSound = function (audioId) {
        cc.audioEngine.pause(audioId);
    };
    soundManager.prototype.stopAllSound = function () {
        cc.audioEngine.stopAll();
    };
    soundManager.prototype.stopAllEffect = function () {
        cc.audioEngine.stopAllEffects();
    };
    /**
     * 恢复音效
     * @param soundId
     */
    soundManager.prototype.resumeSound = function (audioId) {
        cc.audioEngine.resume(audioId);
    };
    soundManager.prototype.getSoundUrl = function (name) {
        var url = this.soundResPath + name;
        var index = name.indexOf("/");
        var str = name.substring(index + 1);
        return str;
    };
    return soundManager;
}(superManager_1.default));
exports.default = soundManager;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXHNvdW5kTWFuYWdlci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsK0NBQTBDO0FBQzFDLDRDQUFrRDtBQUNsRCwrREFBbUU7QUFhdEQsUUFBQSxlQUFlLEdBQVcsbUJBQW1CLENBQUM7QUFFM0Q7SUFBMEMsZ0NBQVk7SUFNbEQ7UUFBQSxZQUNJLGlCQUFPLFNBQ1Y7UUFOUyxlQUFTLEdBQVcsTUFBTSxDQUFDO1FBRTNCLG9CQUFjLEdBQW1CLEVBQUUsQ0FBQztRQXlFOUMsRUFBRTtRQUNPLGtCQUFZLEdBQUcsRUFBRSxDQUFDO1FBRTNCLE1BQU07UUFDRSxvQkFBYyxHQUFZLElBQUksQ0FBQztRQUN2QyxNQUFNO1FBQ0Usc0JBQWdCLEdBQVksSUFBSSxDQUFDOztJQTNFekMsQ0FBQztJQUVELHNCQUFzQjtJQUN0QixxQ0FBYyxHQUFkLFVBQWUsSUFBWTtRQUN2QixJQUFJLEtBQUssR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQzlCLElBQUksR0FBRyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBQy9CLE9BQU8sSUFBSSxDQUFDLGNBQWMsQ0FBQyxHQUFHLENBQUMsQ0FBQztJQUNwQyxDQUFDO0lBRUQsd0NBQWlCLEdBQWpCLFVBQWtCLElBQVcsRUFBQyxNQUE2QjtRQUN2RCxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxHQUFHLE1BQU0sQ0FBQztJQUN2QyxDQUFDO0lBRUQsc0NBQWUsR0FBZixVQUFnQixLQUFjLEVBQUUsZUFBNEI7UUFBNUQsaUJBc0NDO1FBdEMrQixnQ0FBQSxFQUFBLG9CQUE0QjtRQUN4RCxRQUFRO1FBQ1IsSUFBSSxlQUFlLEVBQUU7WUFDakIsT0FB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QUFXLENBQUMsY0FBYyxFQUFFLENBQUM7SUFDcEMsQ0FBQztJQUVEOzs7T0FHRztJQUNILGtDQUFXLEdBQVgsVUFBWSxPQUFlO1FBQ3ZCLEVBQUUsQ0FBQyxXQUFXLENBQUMsTUFBTSxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQ25DLENBQUM7SUFFRCxrQ0FBVyxHQUFYLFVBQVksSUFBWTtRQUNwQixJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQztRQUNuQyxJQUFJLEtBQUssR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQzlCLElBQUksR0FBRyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3BDLE9BQU8sR0FBRyxDQUFDO0lBQ2YsQ0FBQztJQUNMLG1CQUFDO0FBQUQsQ0FyUEEsQUFxUEMsQ0FyUHlDLHNCQUFZLEdBcVByRCIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBzdXBlck1hbmFnZXIgZnJvbSBcIi4vc3VwZXJNYW5hZ2VyXCI7XG5pbXBvcnQgeyBtb2R1bGVzLCBzZXJ2aWNlcyB9IGZyb20gXCIuLi9nYW1lRW5naW5lXCI7XG5pbXBvcnQgeyBWSUJSQVRFX1RZUEUgfSBmcm9tIFwiLi4vc2VydmljZXMvbWluaUdhbWVDb250ZW50L21pbmlBcHBcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuXG4vL1xuZXhwb3J0IGludGVyZmFjZSBTb3VuZExvY2FsIHtcbiAgICBzb3VuZDogYm9vbGVhbjtcbiAgICB2aWJyYXRlOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNvdW5kQnVuZGxlTWFwIHtcbiAgICBbbmFtZTogc3RyaW5nXTogY2MuQXNzZXRNYW5hZ2VyLkJ1bmRsZTtcbn1cblxuZXhwb3J0IGNvbnN0IFNPVU5EX0xPQ0FMX0tFWTogc3RyaW5nID0gJ3NvdW5kLW1hbmFnZXIta2V5JztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3Mgc291bmRNYW5hZ2VyIGV4dGVuZHMgc3VwZXJNYW5hZ2VyIHtcblxuICAgIHByb3RlY3RlZCBjbGFzc05hbWU6IHN0cmluZyA9ICflo7Dpn7PnrqHnkIYnO1xuXG4gICAgcHJvdGVjdGVkIHNvdW5kQnVuZGxlTWFwOiBTb3VuZEJ1bmRsZU1hcCA9IHt9O1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKCk7XG4gICAgfVxuXG4gICAgLy9sZXZlbDEvbm9ybWFsX3NwZWFrM1xuICAgIGdldFNvdW5kQnVuZGxlKG5hbWU6IHN0cmluZykge1xuICAgICAgICBsZXQgaW5kZXggPSBuYW1lLmluZGV4T2YoXCIvXCIpO1xuICAgICAgICBsZXQgc3RyID0gbmFtZS5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgIHJldHVybiB0aGlzLnNvdW5kQnVuZGxlTWFwW3N0cl07XG4gICAgfVxuXG4gICAgYWRkT25lU291bmRCdW5kbGUobmFtZTpzdHJpbmcsYnVuZGxlOmNjLkFzc2V0TWFuYWdlci5CdW5kbGUpe1xuICAgICAgICB0aGlzLnNvdW5kQnVuZGxlTWFwW25hbWVdID0gYnVuZGxlO1xuICAgIH1cblxuICAgIGxvYWRTb3VuZEJ1bmRsZShsZXZlbD86IHN0cmluZywgZ2FtZUFsb25lQnVuZGxlOiBzdHJpbmcgPSAnJykge1xuICAgICAgICAvL+WKoOi9veeLrOeri+WIhuWMhVxuICAgICAgICBpZiAoZ2FtZUFsb25lQnVuZGxlKSB7XG4gICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICAgICAgY2MuYXNzZXRNYW5hZ2VyLmxvYWRCdW5kbGUoZ2FtZUFsb25lQnVuZGxlLCBudWxsLCAoZXJyLCBidW5kbGU6IGNjLkFzc2V0TWFuYWdlci5CdW5kbGUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc291bmRCdW5kbGVNYXBbZ2FtZUFsb25lQnVuZGxlXSA9IGJ1bmRsZTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPHZvaWQ+KHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgaWYgKGxldmVsICE9IG51bGwpIHtcbiAgICAgICAgICAgICAgICBjYy5hc3NldE1hbmFnZXIubG9hZEJ1bmRsZShsZXZlbCwgbnVsbCwgKGVyciwgYnVuZGxlOiBjYy5Bc3NldE1hbmFnZXIuQnVuZGxlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5Yqg6L296Z+z5pWI5aSx6LSlXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc291bmRCdW5kbGVNYXBbbGV2ZWxdID0gYnVuZGxlO1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNjLmFzc2V0TWFuYWdlci5sb2FkQnVuZGxlKGBtYWluU291bmRgLCBudWxsLCAoZXJyLCBidW5kbGU6IGNjLkFzc2V0TWFuYWdlci5CdW5kbGUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLliqDovb3pn7PmlYjlpLHotKVcIik7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zb3VuZEJ1bmRsZU1hcFtgbWFpblNvdW5kYF0gPSBidW5kbGU7XG4gICAgICAgICAgICAgICAgICAgIC8vIHRoaXMucGxheU11c2ljKFwibWFpblNvdW5kL2RhdGluZ1wiKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBhc3luYyBsb2FkTWFuYWdlcigpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgYXdhaXQgc3VwZXIubG9hZE1hbmFnZXIoKTtcbiAgICAgICAgLy9cbiAgICAgICAgdGhpcy5vblJlYWRTZXR0aW5nKCk7XG4gICAgICAgIC8vXG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0IFZvbHVtZSh2YWx1ZSkge1xuICAgICAgICBpZiAoIXRoaXMuaXNTb3VuZEVuYWJsZWQoKSkgeyByZXR1cm47IH1cbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc2V0TXVzaWNWb2x1bWUodmFsdWUpO1xuICAgIH1cbiAgICBwdWJsaWMgZ2V0IFZvbHVtZSgpIHtcbiAgICAgICAgcmV0dXJuIGNjLmF1ZGlvRW5naW5lLmdldE11c2ljVm9sdW1lKCk7XG4gICAgfVxuXG4gICAgLy9cbiAgICByZWFkb25seSBzb3VuZFJlc1BhdGggPSBcIlwiO1xuXG4gICAgLy/lo7Dpn7PlvIDlhbNcbiAgICBwcml2YXRlIG1fc291bmRFbmFibGVkOiBib29sZWFuID0gdHJ1ZTtcbiAgICAvL+aMr+WKqOW8gOWktFxuICAgIHByaXZhdGUgbV92aWJyYXRlRW5hYmxlZDogYm9vbGVhbiA9IHRydWU7XG5cbiAgICAvL+iOt+WPluWjsOmfs+eahOW8gOWFs1xuICAgIGlzU291bmRFbmFibGVkKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3NvdW5kRW5hYmxlZDtcbiAgICB9XG5cbiAgICBpc1ZpYnJhdGVFbmFibGVkKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5tX3ZpYnJhdGVFbmFibGVkO1xuICAgIH1cblxuICAgIHNldFZpYnJhdGVFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pIHtcbiAgICAgICAgdGhpcy5tX3ZpYnJhdGVFbmFibGVkID0gZW5hYmxlZDtcbiAgICAgICAgdGhpcy5vblNldFdyaXRlU2V0dGluZygpO1xuICAgIH1cblxuICAgIC8v6K6+572u5aOw6Z+z55qE5byA5YWzXG4gICAgc2V0U291bmRFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pIHtcbiAgICAgICAgdGhpcy5tX3NvdW5kRW5hYmxlZCA9IGVuYWJsZWQ7XG4gICAgICAgIGlmICghdGhpcy5pc1NvdW5kRW5hYmxlZCgpKSB7XG4gICAgICAgICAgICB0aGlzLnN0b3BNdXNpYygpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub25TZXRXcml0ZVNldHRpbmcoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uU2V0V3JpdGVTZXR0aW5nKCkge1xuICAgICAgICBsZXQgb2JqOiBTb3VuZExvY2FsID0ge1xuICAgICAgICAgICAgc291bmQ6IHRoaXMubV9zb3VuZEVuYWJsZWQsXG4gICAgICAgICAgICB2aWJyYXRlOiB0aGlzLm1fdmlicmF0ZUVuYWJsZWQsXG4gICAgICAgIH1cbiAgICAgICAgc2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuc2V0U3RvcmFnZShTT1VORF9MT0NBTF9LRVksIEpTT04uc3RyaW5naWZ5KG9iaikpO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25SZWFkU2V0dGluZygpIHtcbiAgICAgICAgbGV0IGRhdGEgPSBzZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKFNPVU5EX0xPQ0FMX0tFWSk7XG4gICAgICAgIGlmIChkYXRhKSB7XG4gICAgICAgICAgICBsZXQgb2JqOiBTb3VuZExvY2FsID0gSlNPTi5wYXJzZShkYXRhKTtcbiAgICAgICAgICAgIHRoaXMubV9zb3VuZEVuYWJsZWQgPSBvYmouc291bmQ7XG4gICAgICAgICAgICB0aGlzLm1fdmlicmF0ZUVuYWJsZWQgPSBvYmoudmlicmF0ZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8v5pKt5pS+5oyv5YqoXG4gICAgcGxheVZpYnJhdGUoKSB7XG4gICAgICAgIGlmICh0aGlzLmlzVmlicmF0ZUVuYWJsZWQoKSkge1xuICAgICAgICAgICAgc2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLnZpYnJhdGUoVklCUkFURV9UWVBFLlNIT1JUKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOaSreaUvuiDjOaZr+mfs1xuICAgICAqIGdhbWVCdW5kbGUvcHJlbG9hZC9zb3VuZC9hYWEubXAzICByeXdfcGxheUJHTShcImFhYVwiKVxuICAgICAqIEBwYXJhbSBuYW1lIOWFt+S9k+WQjeWtlyDkuI3luKblkI7nvIAubXAzXG4gICAgICovXG4gICAgcGxheU11c2ljKG5hbWU6IHN0cmluZykge1xuICAgICAgICBpZiAoIXRoaXMuaXNTb3VuZEVuYWJsZWQoKSlcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgbGV0IHVybCA9IHRoaXMuZ2V0U291bmRVcmwobmFtZSk7XG4gICAgICAgIC8v5pKt5pS+6IOM5pmv6Z+z5LmQXG4gICAgICAgIHRoaXMuZ2V0U291bmRCdW5kbGUobmFtZSk/LmxvYWQodXJsLCBjYy5BdWRpb0NsaXAsIGZ1bmN0aW9uIChlcnIsIGNsaXA6IGNjLkF1ZGlvQ2xpcCkge1xuICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgIC8vIGNjLmVycm9yKGVycik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2MuYXVkaW9FbmdpbmUucGxheU11c2ljKGNsaXAsIHRydWUpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDlgZzmraLmkq3mlL7og4zmma/pn7PkuZBcbiAgICAgKi9cbiAgICBzdG9wTXVzaWMoKSB7XG4gICAgICAgIGNjLmF1ZGlvRW5naW5lLnN0b3BNdXNpYygpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOaSreaUvumfs+aViFxuICAgICAqIEBwYXJhbSBuYW1lIOWFt+S9k+WQjeWtlyDkuI3luKblkI7nvIAubXAzXG4gICAgICogQHJldHVybnMg5byC5q2l6L+U5ZueIOaSreaUvueahElEIHNvdW5kSWRcbiAgICAgKi9cbiAgICBhc3luYyBwbGF5U291bmQobmFtZTogc3RyaW5nLCBvdmVyQ2I/OiAoKSA9PiB2b2lkKTogUHJvbWlzZTxudW1iZXI+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgaWYgKCF0aGlzLmlzU291bmRFbmFibGVkKCkpIHtcbiAgICAgICAgICAgICAgICBvdmVyQ2ImJm92ZXJDYigpO1xuICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKG51bGwpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYoIW5hbWUpe1xuICAgICAgICAgICAgICAgIG92ZXJDYiYmb3ZlckNiKCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHJlc29sdmUobnVsbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZXQgdXJsID0gdGhpcy5nZXRTb3VuZFVybChuYW1lKTtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKHVybCxcInVybGxsbGxsXCIsbmFtZSx0aGlzLnNvdW5kQnVuZGxlTWFwKVxuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIHRoaXMuZ2V0U291bmRCdW5kbGUobmFtZSk/LmxvYWQodXJsLCBjYy5BdWRpb0NsaXAsIGZ1bmN0aW9uIChlcnIsIGNsaXA6IGNjLkF1ZGlvQ2xpcCkge1xuICAgICAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgLy/mi7/muLjmiI/otYTmupDljIVcbiAgICAgICAgICAgICAgICAgICAgLy8gbWFpblJvb3QuR2V0QnVuZGxlKG1haW5Sb290LmN1ckxvYWRCdW5kbGVOYW1lKS5cbiAgICAgICAgICAgICAgICAgICAgLy8gbG9hZChgc291bmRzLyR7bmFtZX1gLCBjYy5BdWRpb0NsaXAsIGZ1bmN0aW9uIChlcnIsIGNsaXA6IGNjLkF1ZGlvQ2xpcCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmluZm8oXCLlrZjlnKjpn7PpopHpl67pophcIilcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIGNjLmVycm9yKGVycik7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZShudWxsKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIHRyeXtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjbGlwKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGF1ZGlvSWQgPSBjYy5hdWRpb0VuZ2luZS5wbGF5KGNsaXAsIGZhbHNlLCAxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZihhdWRpb0lkPT0tMSlvdmVyQ2ImJm92ZXJDYigpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3ZlckNiICYmIGNjLmF1ZGlvRW5naW5lLnNldEZpbmlzaENhbGxiYWNrKGF1ZGlvSWQsIG92ZXJDYik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShhdWRpb0lkKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG92ZXJDYiYmb3ZlckNiKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShudWxsKVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9Y2F0Y2goZSl7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oJyM4OeitpuWRiiDlrZjlnKjpn7PpopHpl67popgnLCB1cmwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgb3ZlckNiJiZvdmVyQ2IoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUobnVsbClcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWBnOatoumfs+aViFxuICAgICAqIEBwYXJhbSBzb3VuZElkXG4gICAgICovXG4gICAgc3RvcFNvdW5kKGF1ZGlvSWQ6IG51bWJlcikge1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5zdG9wKGF1ZGlvSWQpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOaaguWBnOmfs+aViFxuICAgICAqIEBwYXJhbSBzb3VuZElkXG4gICAgICovXG4gICAgcGF1c2VTb3VuZChhdWRpb0lkOiBudW1iZXIpIHtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUucGF1c2UoYXVkaW9JZCk7XG4gICAgfVxuXG4gICAgc3RvcEFsbFNvdW5kKCkge1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5zdG9wQWxsKCk7XG4gICAgfVxuXG4gICAgc3RvcEFsbEVmZmVjdCgpIHtcbiAgICAgICAgY2MuYXVkaW9FbmdpbmUuc3RvcEFsbEVmZmVjdHMoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmgaLlpI3pn7PmlYhcbiAgICAgKiBAcGFyYW0gc291bmRJZFxuICAgICAqL1xuICAgIHJlc3VtZVNvdW5kKGF1ZGlvSWQ6IG51bWJlcikge1xuICAgICAgICBjYy5hdWRpb0VuZ2luZS5yZXN1bWUoYXVkaW9JZCk7XG4gICAgfVxuXG4gICAgZ2V0U291bmRVcmwobmFtZTogc3RyaW5nKTogc3RyaW5nIHtcbiAgICAgICAgbGV0IHVybCA9IHRoaXMuc291bmRSZXNQYXRoICsgbmFtZTtcbiAgICAgICAgbGV0IGluZGV4ID0gbmFtZS5pbmRleE9mKFwiL1wiKTtcbiAgICAgICAgbGV0IHN0ciA9IG5hbWUuc3Vic3RyaW5nKGluZGV4ICsgMSk7XG4gICAgICAgIHJldHVybiBzdHI7XG4gICAgfVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=