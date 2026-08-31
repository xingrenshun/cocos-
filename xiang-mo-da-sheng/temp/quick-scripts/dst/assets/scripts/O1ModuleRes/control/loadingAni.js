
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/loadingAni.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ad797sy+P9I7aNpTmmdNQfY', 'loadingAni');
// scripts/O1ModuleRes/control/loadingAni.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var loadingAni = /** @class */ (function (_super) {
    __extends(loadingAni, _super);
    function loadingAni() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isAuto = false;
        _this.aniSpeed = 1;
        _this.aniNode = null;
        _this.progress = null;
        // autoAni(){
        //     // let tween = cc.tween(this.progress).to(4,{fillRange:-1}).call(()=>{
        //     //     this.progress.fillRange = 0;
        //     // });
        //     // cc.tween(this.progress).repeatForever(tween).start();
        //     this.schedule(()=>{
        //         this.setProgress()
        //     })
        // }
        _this.autoprogress = 0;
        return _this;
    }
    loadingAni.prototype.onLoad = function () {
        this.fontAni();
        // if(this.isAuto){
        //     this.autoAni();
        // }
    };
    loadingAni.prototype.fontAni = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                this.initLoading();
                return [2 /*return*/, new Promise(function (resolve) {
                        _this.aniNode.children.forEach(function (n, index) { return __awaiter(_this, void 0, void 0, function () {
                            var _this = this;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, this.setTimeOut(0.3 * index)];
                                    case 1:
                                        _a.sent();
                                        n.opacity = 0;
                                        n.scale = 0;
                                        cc.tween(n).to(0.5, { opacity: 255, scale: 1 }, { easing: cc.easing.backOut }).delay(0.2).call(function () {
                                            if (index == _this.aniNode.childrenCount - 1) {
                                                _this.initAniNode();
                                                _this.fontAni();
                                                resolve();
                                            }
                                        }).start();
                                        return [2 /*return*/];
                                }
                            });
                        }); });
                    })];
            });
        });
    };
    loadingAni.prototype.initAniNode = function () {
        this.aniNode.children.forEach(function (element) {
            element.opacity = 0;
        });
    };
    loadingAni.prototype.initLoading = function () {
        // this.progress.fillRange = 0;
        this.progress.children.forEach(function (n) {
            n.width = 0;
        });
        this.initAniNode();
    };
    loadingAni.prototype.setProgress = function (progress) {
        // cc.tween(this.progress).to(0.2,{fillRange:progress}).start();
        var p = progress;
        var pCopy = progress;
        var progressArr = [0.125, 0.375, 0.125, 0.375];
        var progressWidthArr = [199, 530, 206, 530];
        var index = 0;
        for (var i = 0; i < progressArr.length; i++) {
            p -= progressArr[i];
            if (p <= 0) {
                index = i;
                break;
            }
        }
        this.progress.children.forEach(function (n, nIndex) {
            if (nIndex < index) {
                n.width = progressWidthArr[nIndex];
            }
            else if (nIndex == index) {
                var needWidth = progressWidthArr[nIndex];
                var needProgress = progressArr[nIndex];
                var nowProgress = Math.abs(p);
                var nowWidth = (1 - nowProgress / needProgress) * needWidth;
                n.width = nowWidth;
            }
            else {
                n.width = 0;
            }
        });
    };
    loadingAni.prototype.update = function (dt) {
        if (this.isAuto) {
            this.autoprogress += dt;
            if (this.autoprogress >= 1) {
                this.autoprogress = 0;
            }
            this.setProgress(this.autoprogress);
        }
    };
    loadingAni.prototype.setTimeOut = function (time) {
        var _this = this;
        return new Promise(function (resolve) {
            cc.tween(_this.node).delay(time).call(resolve).start();
        });
    };
    __decorate([
        property({ displayName: "是否自动循环播" })
    ], loadingAni.prototype, "isAuto", void 0);
    __decorate([
        property({ displayName: "动画速度" })
    ], loadingAni.prototype, "aniSpeed", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "动画节点" })
    ], loadingAni.prototype, "aniNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "进度节点" })
    ], loadingAni.prototype, "progress", void 0);
    loadingAni = __decorate([
        ccclass
    ], loadingAni);
    return loadingAni;
}(cc.Component));
exports.default = loadingAni;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXGxvYWRpbmdBbmkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQU0sSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUFnSEM7UUE3R0csWUFBTSxHQUFXLEtBQUssQ0FBQztRQUd2QixjQUFRLEdBQVUsQ0FBQyxDQUFDO1FBR3BCLGFBQU8sR0FBVyxJQUFJLENBQUM7UUFHdkIsY0FBUSxHQUFXLElBQUksQ0FBQztRQXNFeEIsYUFBYTtRQUNiLDZFQUE2RTtRQUM3RSwwQ0FBMEM7UUFDMUMsYUFBYTtRQUNiLCtEQUErRDtRQUUvRCwwQkFBMEI7UUFDMUIsNkJBQTZCO1FBQzdCLFNBQVM7UUFFVCxJQUFJO1FBRUosa0JBQVksR0FBVSxDQUFDLENBQUM7O0lBa0I1QixDQUFDO0lBbEdHLDJCQUFNLEdBQU47UUFDSSxJQUFJLENBQUMsT0FBTyxFQUFFLENBQUM7UUFDZixtQkFBbUI7UUFDbkIsc0JBQXNCO1FBQ3RCLElBQUk7SUFDUixDQUFDO0lBRUssNEJBQU8sR0FBYjs7OztnQkFDSSxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUM7Z0JBQ25CLHNCQUFPLElBQUksT0FBTyxDQUFPLFVBQUEsT0FBTzt3QkFDNUIsS0FBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLFVBQU8sQ0FBUyxFQUFDLEtBQVk7Ozs7NENBQ3ZELHFCQUFNLElBQUksQ0FBQyxVQUFVLENBQUMsR0FBRyxHQUFDLEtBQUssQ0FBQyxFQUFBOzt3Q0FBaEMsU0FBZ0MsQ0FBQzt3Q0FDakMsQ0FBQyxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUM7d0NBQ2Qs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b25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxvYWRpbmdBbmkgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHtkaXNwbGF5TmFtZTpcIuaYr+WQpuiHquWKqOW+queOr+aSrVwifSlcbiAgICBpc0F1dG86Ym9vbGVhbiA9IGZhbHNlO1xuXG4gICAgQHByb3BlcnR5KHtkaXNwbGF5TmFtZTpcIuWKqOeUu+mAn+W6plwifSlcbiAgICBhbmlTcGVlZDpudW1iZXIgPSAxO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCLliqjnlLvoioLngrlcIn0pXG4gICAgYW5pTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLGRpc3BsYXlOYW1lOlwi6L+b5bqm6IqC54K5XCJ9KVxuICAgIHByb2dyZXNzOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgb25Mb2FkKCl7XG4gICAgICAgIHRoaXMuZm9udEFuaSgpO1xuICAgICAgICAvLyBpZih0aGlzLmlzQXV0byl7XG4gICAgICAgIC8vICAgICB0aGlzLmF1dG9BbmkoKTtcbiAgICAgICAgLy8gfVxuICAgIH1cblxuICAgIGFzeW5jIGZvbnRBbmkoKXtcbiAgICAgICAgdGhpcy5pbml0TG9hZGluZygpO1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZT0+e1xuICAgICAgICAgICAgdGhpcy5hbmlOb2RlLmNoaWxkcmVuLmZvckVhY2goYXN5bmMgKG46Y2MuTm9kZSxpbmRleDpudW1iZXIpPT57XG4gICAgICAgICAgICAgICAgYXdhaXQgdGhpcy5zZXRUaW1lT3V0KDAuMyppbmRleCk7XG4gICAgICAgICAgICAgICAgbi5vcGFjaXR5ID0gMDtcbiAgICAgICAgICAgICAgICBuLnNjYWxlID0gMDtcbiAgICAgICAgICAgICAgICBjYy50d2VlbihuKS50bygwLjUse29wYWNpdHk6MjU1LHNjYWxlOjF9LHtlYXNpbmc6Y2MuZWFzaW5nLmJhY2tPdXR9KS5kZWxheSgwLjIpLmNhbGwoKCk9PntcbiAgICAgICAgICAgICAgICAgICAgaWYoaW5kZXggPT0gdGhpcy5hbmlOb2RlLmNoaWxkcmVuQ291bnQtMSl7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmluaXRBbmlOb2RlKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmZvbnRBbmkoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pLnN0YXJ0KCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgaW5pdEFuaU5vZGUoKXtcbiAgICAgICAgdGhpcy5hbmlOb2RlLmNoaWxkcmVuLmZvckVhY2goKGVsZW1lbnQ6Y2MuTm9kZSk9PntcbiAgICAgICAgICAgIGVsZW1lbnQub3BhY2l0eSA9IDA7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGluaXRMb2FkaW5nKCl7XG4gICAgICAgIC8vIHRoaXMucHJvZ3Jlc3MuZmlsbFJhbmdlID0gMDtcbiAgICAgICAgdGhpcy5wcm9ncmVzcy5jaGlsZHJlbi5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBuLndpZHRoID0gMDtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuaW5pdEFuaU5vZGUoKTtcbiAgICB9XG5cbiAgICBzZXRQcm9ncmVzcyhwcm9ncmVzczpudW1iZXIpe1xuICAgICAgICAvLyBjYy50d2Vlbih0aGlzLnByb2dyZXNzKS50bygwLjIse2ZpbGxSYW5nZTpwcm9ncmVzc30pLnN0YXJ0KCk7XG4gICAgICAgIGxldCBwID0gcHJvZ3Jlc3M7XG4gICAgICAgIGxldCBwQ29weSA9IHByb2dyZXNzO1xuICAgICAgICBsZXQgcHJvZ3Jlc3NBcnI6bnVtYmVyW10gPSBbMC4xMjUsMC4zNzUsMC4xMjUsMC4zNzVdO1xuICAgICAgICBsZXQgcHJvZ3Jlc3NXaWR0aEFycjpudW1iZXJbXSA9IFsxOTksNTMwLDIwNiw1MzBdO1xuICAgICAgICBsZXQgaW5kZXg6bnVtYmVyID0gMDtcbiAgICAgICAgZm9yKGxldCBpID0wO2k8cHJvZ3Jlc3NBcnIubGVuZ3RoO2krKyl7XG4gICAgICAgICAgICBwIC09IHByb2dyZXNzQXJyW2ldO1xuICAgICAgICAgICAgaWYocDw9MCl7XG4gICAgICAgICAgICAgICAgaW5kZXggPSBpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMucHJvZ3Jlc3MuY2hpbGRyZW4uZm9yRWFjaCgobjpjYy5Ob2RlLG5JbmRleDpudW1iZXIpPT57XG4gICAgICAgICAgICBpZihuSW5kZXg8aW5kZXgpe1xuICAgICAgICAgICAgICAgIG4ud2lkdGggPSBwcm9ncmVzc1dpZHRoQXJyW25JbmRleF07XG4gICAgICAgICAgICB9ZWxzZSBpZihuSW5kZXggPT0gaW5kZXgpe1xuICAgICAgICAgICAgICAgIGxldCBuZWVkV2lkdGggPSBwcm9ncmVzc1dpZHRoQXJyW25JbmRleF07XG4gICAgICAgICAgICAgICAgbGV0IG5lZWRQcm9ncmVzcyA9IHByb2dyZXNzQXJyW25JbmRleF07XG4gICAgICAgICAgICAgICAgbGV0IG5vd1Byb2dyZXNzID0gTWF0aC5hYnMocCk7XG4gICAgICAgICAgICAgICAgbGV0IG5vd1dpZHRoID0gKDEgLSBub3dQcm9ncmVzcy9uZWVkUHJvZ3Jlc3MpICogbmVlZFdpZHRoO1xuICAgICAgICAgICAgICAgIG4ud2lkdGggPSBub3dXaWR0aDtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIG4ud2lkdGggPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBhdXRvQW5pKCl7XG4gICAgLy8gICAgIC8vIGxldCB0d2VlbiA9IGNjLnR3ZWVuKHRoaXMucHJvZ3Jlc3MpLnRvKDQse2ZpbGxSYW5nZTotMX0pLmNhbGwoKCk9PntcbiAgICAvLyAgICAgLy8gICAgIHRoaXMucHJvZ3Jlc3MuZmlsbFJhbmdlID0gMDtcbiAgICAvLyAgICAgLy8gfSk7XG4gICAgLy8gICAgIC8vIGNjLnR3ZWVuKHRoaXMucHJvZ3Jlc3MpLnJlcGVhdEZvcmV2ZXIodHdlZW4pLnN0YXJ0KCk7XG5cbiAgICAvLyAgICAgdGhpcy5zY2hlZHVsZSgoKT0+e1xuICAgIC8vICAgICAgICAgdGhpcy5zZXRQcm9ncmVzcygpXG4gICAgLy8gICAgIH0pXG5cbiAgICAvLyB9XG5cbiAgICBhdXRvcHJvZ3Jlc3M6bnVtYmVyID0gMDtcblxuICAgIHByb3RlY3RlZCB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBpZih0aGlzLmlzQXV0byl7XG4gICAgICAgICAgICB0aGlzLmF1dG9wcm9ncmVzcyArPSBkdDtcbiAgICAgICAgICAgIGlmKHRoaXMuYXV0b3Byb2dyZXNzPj0xKXtcbiAgICAgICAgICAgICAgICB0aGlzLmF1dG9wcm9ncmVzcyA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnNldFByb2dyZXNzKHRoaXMuYXV0b3Byb2dyZXNzKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldFRpbWVPdXQodGltZTpudW1iZXIpe1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZT0+e1xuICAgICAgICAgICAgY2MudHdlZW4odGhpcy5ub2RlKS5kZWxheSh0aW1lKS5jYWxsKHJlc29sdmUpLnN0YXJ0KCk7XG4gICAgICAgIH0pXG4gICAgfVxuICAgIFxufVxuIl19