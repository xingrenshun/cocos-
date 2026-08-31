
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/start/realNameATT.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxzdGFydFxccmVhbE5hbWVBVFQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdURBQTJEO0FBQzNELHVDQUFxQztBQUUvQixJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF5QywrQkFBWTtJQUFyRDtRQUFBLHFFQWdHQztRQTdGRyxjQUFRLEdBQWUsSUFBSSxDQUFDO1FBRTVCLGNBQVEsR0FBZSxJQUFJLENBQUM7UUFFNUIsd0JBQXdCO1FBRXhCLGVBQWU7UUFDTixjQUFRLEdBQUcsZ0JBQWdCLENBQUM7UUFDckMsRUFBRTtRQUNGLHFCQUFlLEdBQWUsSUFBSSxDQUFDOztRQW1GbkMsaUJBQWlCO0lBQ3JCLENBQUM7SUFsRlMsZ0NBQVUsR0FBaEI7Ozs7Z0JBQ0ksU0FBUztnQkFDVCxLQUFJLHdCQUF3QixJQUFJLENBQUMsWUFBWSxFQUFFLEVBQUU7b0JBQzdDLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztvQkFDekIsc0JBQU8sT0FBTyxDQUFDLE9BQU8sRUFBRSxFQUFDO2lCQUM1QjtxQkFBTTtvQkFDSCxzQkFBTyxJQUFJLE9BQU8sQ0FBTyxVQUFBLE9BQU87NEJBQzVCLEtBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQzs0QkFDeEIsS0FBSSxDQUFDLGVBQWUsR0FBRztnQ0FDbkIsT0FBTyxFQUFFLENBQUM7NEJBQ2QsQ0FBQyxDQUFBO3dCQUNMLENBQUMsQ0FBQyxFQUFBO2lCQUNMOzs7O0tBQ0o7SUFFRCwyQkFBSyxHQUFMO0lBQ0EsQ0FBQztJQUVELGtDQUFZLEdBQVo7UUFDSSxJQUFJLElBQUksR0FBRyxxQkFBUSxFQUFFLENBQUMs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QUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7Z0JBQ3pCLG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsY0FBYyxDQUFDLFNBQVMsQ0FBQyxDQUFDO2dCQUNwRCxVQUFVLENBQUM7b0JBQ1AsS0FBSSxDQUFDLGVBQWUsRUFBRSxDQUFDO2dCQUMzQixDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUM7WUFDYixDQUFDLENBQUE7U0FDSjtRQUNELG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsV0FBVyxDQUFDLElBQUksRUFBRSxPQUFPLENBQUMsQ0FBQyxJQUFJLENBQUM7WUFDdEQsS0FBSSxDQUFDLFlBQVksQ0FBQztnQkFDZCxPQUFPLEVBQUUsQ0FBQztZQUNkLENBQUMsRUFBRSxHQUFHLEdBQUcsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ2hDLENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQztJQXpGRDtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsT0FBTyxDQUFDO2lEQUNPO0lBRTVCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxPQUFPLENBQUM7aURBQ087SUFMWCxXQUFXO1FBRC9CLE9BQU87T0FDYSxXQUFXLENBZ0cvQjtJQUFELGtCQUFDO0NBaEdELEFBZ0dDLENBaEd3QyxFQUFFLENBQUMsU0FBUyxHQWdHcEQ7a0JBaEdvQixXQUFXIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHttb2R1bGVzLCBzZXJ2aWNlc30gZnJvbSBcIi4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZVwiO1xuaW1wb3J0IHskUmVhbENvZGV9IGZyb20gXCIuL2NvZGVIZWFkXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgcmVhbE5hbWVBVFQgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLkVkaXRCb3gpXG4gICAgZWRpdENvZGU6IGNjLkVkaXRCb3ggPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5FZGl0Qm94KVxuICAgIGVkaXROYW1lOiBjYy5FZGl0Qm94ID0gbnVsbDtcblxuICAgIC8vIExJRkUtQ1lDTEUgQ0FMTEJBQ0tTOlxuXG4gICAgLy8gb25Mb2FkICgpIHt9XG4gICAgcmVhZG9ubHkgSlNPTl9LRVkgPSAncmVhbC1uYW1lLWNvZGUnO1xuICAgIC8vXG4gICAgbV9jb21taXRTdWNjZXNzOiAoKSA9PiB2b2lkID0gbnVsbDtcblxuICAgIGFzeW5jIG9uUmVhbE5hbWUoKSB7XG4gICAgICAgIC8vd2Vi5oiW5bey6K6k6K+BXG4gICAgICAgIGlmICgvKiFjYy5zeXMuaXNOYXRpdmUgfHwgKi90aGlzLmlzUmVhbE5hbWVFZCgpKSB7XG4gICAgICAgICAgICB0aGlzLm5vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgdGhpcy5tX2NvbW1pdFN1Y2Nlc3MgPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgc3RhcnQoKSB7XG4gICAgfVxuXG4gICAgaXNSZWFsTmFtZUVkKCkge1xuICAgICAgICBsZXQgZGF0YSA9IHNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2UodGhpcy5KU09OX0tFWSwgZmFsc2UpO1xuICAgICAgICByZXR1cm4gQm9vbGVhbihkYXRhKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgc2lnbmVkKElEOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICAgICAgLy/liY025L2N5Z+O5biCXG4gICAgICAgIGxldCBzaXhTdHIgPSBJRC5zdWJzdHJpbmcoMCwgNik7XG4gICAgICAgIGlmIChudWxsID09ICRSZWFsQ29kZS5QUkVfU0lYW3NpeFN0cl0pIHtcbiAgICAgICAgICAgIGNvbnNvbGUud2Fybign5LiN5a2Y5Zyo55qE5Z+O5biC56CBJywgc2l4U3RyKTtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICAvL+acgOWQjuS4gOS9jeagoemqjOeggVxuICAgICAgICBsZXQgYW5zID0gMDtcbiAgICAgICAgbGV0IGFyciA9IFs3LCA5LCAxMCwgNSwgOCwgNCwgMiwgMSwgNiwgMywgNywgOSwgMTAsIDUsIDgsIDQsIDJdO1xuICAgICAgICBsZXQgbWFwOiBzdHJpbmcgPSBcIjEwWDk4NzY1NDMyXCI7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTc7IGkrKykge1xuICAgICAgICAgICAgYW5zICs9IE51bWJlcihJRFtpXSkgKiBhcnJbaV07XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG1hcFthbnMgJSAxMV0gIT0gSURbMTddKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgb25CdG5Db21taXQoKSB7XG4gICAgICAgIGxldCBuYW1lID0gdGhpcy5lZGl0TmFtZS5zdHJpbmc7XG4gICAgICAgIGxldCBjb2RlID0gdGhpcy5lZGl0Q29kZS5zdHJpbmc7XG4gICAgICAgIGlmICghKC9eKD86W1xcdTRlMDAtXFx1OWZhNcK3XXsyLDE2fSkkLykudGVzdChuYW1lKSkge1xuICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn6K+36L6T5YWl5q2j56Gu55qE5aeT5ZCNJyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGNvZGUubGVuZ3RoIDwgMTgpIHtcbiAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goJ+ivt+i+k+WFpeato+ehrueahOi6q+S7veivgeWPt+eggScpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGxldCByZXNGdW5jOiAoKSA9PiB2b2lkO1xuICAgICAgICBpZiAoISgvXlsxLTldXFxkezV9KD86MTh8MTl8MjApXFxkezJ9KD86MFxcZHwxMHwxMXwxMikoPzowWzEtOV18WzEtMl1cXGR8MzB8MzEpXFxkezN9W1xcZFh4XSQvKS50ZXN0KGNvZGUpIHx8ICF0aGlzLnNpZ25lZChjb2RlKSkge1xuICAgICAgICAgICAgcmVzRnVuYyA9ICgpID0+IHtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLmhpZGVMb2FkaW5nKCk7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KCflrp7lkI3orqTor4HlpLHotKXvvIzor7fmo4Dmn6XkvaDnmoTovpPlhaUnKTtcbiAgICAgICAgICAgIH07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXNGdW5jID0gKCkgPT4ge1xuICAgICAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuaGlkZUxvYWRpbmcoKTtcbiAgICAgICAgICAgICAgICAvL+aIkOWKn1xuICAgICAgICAgICAgICAgIHNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UodGhpcy5KU09OX0tFWSwgSlNPTi5zdHJpbmdpZnkoe2NvZGUsIG5hbWV9KSwgZmFsc2UpO1xuICAgICAgICAgICAgICAgIHRoaXMubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KCflrp7lkI3orqTor4HmiJDlip8uJyk7XG4gICAgICAgICAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubV9jb21taXRTdWNjZXNzKCk7XG4gICAgICAgICAgICAgICAgfSwgMTUwMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TG9hZGluZyhudWxsLCAn5q2j5Zyo6K6k6K+B4oCmJykudGhlbigoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVzRnVuYygpO1xuICAgICAgICAgICAgfSwgMC4zICsgTWF0aC5yYW5kb20oKSAqIDEpO1xuICAgICAgICB9KTtcbiAgICB9XG5cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=