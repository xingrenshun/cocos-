"use strict";
cc._RF.push(module, '788a2KVfN9OL6lWWj671mPM', 'realNameATT');
// scripts/scenes/start/realNameATT.ts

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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var gameEngine_1 = require("../../engines/gameEngine");
var codeHead_1 = require("./codeHead");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var realNameATT = /** @class */ (function (_super) {
    __extends(realNameATT, _super);
    function realNameATT() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.editCode = null;
        _this.editName = null;
        // LIFE-CYCLE CALLBACKS:
        // onLoad () {}
        _this.JSON_KEY = 'real-name-code';
        //
        _this.m_commitSuccess = null;
        return _this;
        // update (dt) {}
    }
    realNameATT.prototype.onRealName = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                //web或已认证
                if ( /*!cc.sys.isNative || */this.isRealNameEd()) {
                    this.node.active = false;
                    return [2 /*return*/, Promise.resolve()];
                }
                else {
                    return [2 /*return*/, new Promise(function (resolve) {
                            _this.node.active = true;
                            _this.m_commitSuccess = function () {
                                resolve();
                            };
                        })];
                }
                return [2 /*return*/];
            });
        });
    };
    realNameATT.prototype.start = function () {
    };
    realNameATT.prototype.isRealNameEd = function () {
        var data = gameEngine_1.services().localStorageSrv.getStorage(this.JSON_KEY, false);
        return Boolean(data);
    };
    realNameATT.prototype.signed = function (ID) {
        //前6位城市
        var sixStr = ID.substring(0, 6);
        if (null == codeHead_1.$RealCode.PRE_SIX[sixStr]) {
            console.warn('不存在的城市码', sixStr);
            return false;
        }
        //最后一位校验码
        var ans = 0;
        var arr = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
        var map = "10X98765432";
        for (var i = 0; i < 17; i++) {
            ans += Number(ID[i]) * arr[i];
        }
        if (map[ans % 11] != ID[17]) {
            return false;
        }
        return true;
    };
    realNameATT.prototype.onBtnCommit = function () {
        var _this = this;
        var name = this.editName.string;
        var code = this.editCode.string;
        if (!(/^(?:[\u4e00-\u9fa5·]{2,16})$/).test(name)) {
            gameEngine_1.modules().uiControlModule.showMessageBox('请输入正确的姓名');
            return;
        }
        if (code.length < 18) {
            gameEngine_1.modules().uiControlModule.showMessageBox('请输入正确的身份证号码');
            return;
        }
        var resFunc;
        if (!(/^[1-9]\d{5}(?:18|19|20)\d{2}(?:0\d|10|11|12)(?:0[1-9]|[1-2]\d|30|31)\d{3}[\dXx]$/).test(code) || !this.signed(code)) {
            resFunc = function () {
                gameEngine_1.modules().uiControlModule.hideLoading();
                //
                gameEngine_1.modules().uiControlModule.showMessageBox('实名认证失败，请检查你的输入');
            };
        }
        else {
            resFunc = function () {
                gameEngine_1.modules().uiControlModule.hideLoading();
                //成功
                gameEngine_1.services().localStorageSrv.setStorage(_this.JSON_KEY, JSON.stringify({ code: code, name: name }), false);
                _this.node.active = false;
                gameEngine_1.modules().uiControlModule.showMessageBox('实名认证成功.');
                setTimeout(function () {
                    _this.m_commitSuccess();
                }, 1500);
            };
        }
        gameEngine_1.modules().uiControlModule.showLoading(null, '正在认证…').then(function () {
            _this.scheduleOnce(function () {
                resFunc();
            }, 0.3 + Math.random() * 1);
        });
    };
    __decorate([
        property(cc.EditBox)
    ], realNameATT.prototype, "editCode", void 0);
    __decorate([
        property(cc.EditBox)
    ], realNameATT.prototype, "editName", void 0);
    realNameATT = __decorate([
        ccclass
    ], realNameATT);
    return realNameATT;
}(cc.Component));
exports.default = realNameATT;

cc._RF.pop();