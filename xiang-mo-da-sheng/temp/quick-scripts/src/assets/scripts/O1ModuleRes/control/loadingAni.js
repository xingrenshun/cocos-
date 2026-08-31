"use strict";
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