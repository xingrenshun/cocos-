
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/TipsPage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c00f0k+gIZPppiKuAn3B2SQ', 'TipsPage');
// scripts/Game/Page/TipsPage.ts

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
var PageBase_1 = require("../Base/PageBase");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var tipsPageSpNode_1 = require("../Obj/tipsPageSpNode");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var TipsPage = /** @class */ (function (_super) {
    __extends(TipsPage, _super);
    function TipsPage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.tipsShow = null;
        _this.img = null;
        _this.boardFrame = null;
        _this.rewardBtn = null;
        _this.tipNode = null;
        _this.answerNode = null;
        _this.spScaleNode = null;
        _this.tipsAndAnswer = "";
        _this.autoShowSp = false;
        _this.tipsAndAnswerLength = 0;
        _this.answerScaleNode = null;
        _this.answerNodeCopy = null;
        return _this;
    }
    TipsPage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var tipsStr, tipAndAnswer, tipsType, tipFontLength, tipNode, sp_1, i, aLabel, needHang2, i, aLabel, answerStr, j;
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                tipsStr = prams.tips;
                tipAndAnswer = tipsStr.split("#");
                this.tipsAndAnswer = tipAndAnswer[1];
                this.tipsAndAnswerLength = tipAndAnswer[0].length;
                tipsType = tipAndAnswer[0].includes("$h");
                tipAndAnswer[0] = tipAndAnswer[0].replace("$h", "");
                tipFontLength = 10;
                tipNode = this.tipNode.getChildByName("lbSmallLayout");
                if (tipsType) {
                    tipNode = this.tipNode.getChildByName("lbHLayout");
                }
                else if (tipAndAnswer[0].length > 40) {
                    tipNode = this.tipNode.getChildByName("lbBigLayout");
                    tipFontLength = 16;
                }
                if (tipAndAnswer[0].indexOf("/") > -1) {
                    sp_1 = this.tipNode.getChildByName("mask").getChildByName("sp");
                    sp_1.active = true;
                    for (i = 0; i < tipNode.childrenCount; i++) {
                        aLabel = tipNode.getChildByName("Label" + i);
                        aLabel.active = false;
                    }
                    cc.resources.load(this.tipsAndAnswer, cc.SpriteFrame, function (err, asset) {
                        if (err) {
                            console.log("加载提示图片出错");
                            return;
                        }
                        sp_1.getComponent(cc.Sprite).spriteFrame = asset;
                        var width = asset.getTexture().width;
                        var height = asset.getTexture().height;
                        var wRadio = 208 / width;
                        var hRadio = 440 / height;
                        var radio = 1;
                        if (wRadio > hRadio) {
                            radio = wRadio;
                        }
                        else {
                            radio = hRadio;
                        }
                        sp_1.width = sp_1.width * radio;
                        sp_1.height = sp_1.height * radio;
                    });
                }
                else {
                    tipNode.active = true;
                    if (tipsType) {
                        tipNode.children[0].getComponent(cc.Label).string = tipAndAnswer[0];
                    }
                    else {
                        needHang2 = Math.ceil(tipAndAnswer[0].length / tipFontLength);
                        for (i = 0; i < tipNode.childrenCount; i++) {
                            aLabel = tipNode.getChildByName("Label" + i);
                            aLabel.active = i < needHang2;
                            answerStr = "";
                            for (j = i * tipFontLength; j < i * tipFontLength + tipFontLength; j++) {
                                if (tipAndAnswer[0][j])
                                    answerStr += tipAndAnswer[0][j];
                            }
                            aLabel.getComponent(cc.Label).string = answerStr;
                            if (i >= needHang2) {
                                aLabel.active = false;
                            }
                            else {
                                aLabel.active = true;
                            }
                        }
                    }
                }
                // this.tipNode.getChildByName("Label").getComponent(cc.Label).string = tipAndAnswer[0];
                // let answerType = tipAndAnswer[1].includes("$h");
                // tipAndAnswer[1] = tipAndAnswer[1].replace("$h","");
                // this.autoShowSp = tipAndAnswer[1].includes("!");
                // tipAndAnswer[1] = tipAndAnswer[1].replace("!","");
                // let answerNode = this.answerNode.getChildByName("lbSmallLayout");
                // let answerFontLength = 10;
                // if(answerType){
                //     answerNode = this.answerNode.getChildByName("lbHLayout")
                // }else if(tipAndAnswer[1].length>40) {
                //     answerNode = this.answerNode.getChildByName("lbBigLayout");
                //     answerFontLength = 16;
                // }
                // if (tipAndAnswer[1].indexOf("/") > -1) {
                //     this.answerNode.getComponent(cc.Button).interactable = false;
                //     const sp = this.answerNode.getChildByName("mask").getChildByName("sp");
                //     sp.active = true;
                //     for (let i = 0; i < answerNode.childrenCount; i++) {
                //         let aLabel = answerNode.getChildByName("Label" + i);
                //         aLabel.active = false;
                //     }
                //     cc.resources.load(tipAndAnswer[1], cc.SpriteFrame, (err, asset: cc.SpriteFrame) => {
                //         if (err) {
                //             console.log("加载提示图片出错");
                //             return;
                //         }
                //         sp.getComponent(cc.Sprite).spriteFrame = asset;
                //         let width = asset.getTexture().width;
                //         let height = asset.getTexture().height;
                //         let wRadio:number = 208/width;
                //         let hRadio:number = 440/height;
                //         let radio = 1;
                //         if(wRadio>hRadio){
                //             radio = wRadio;
                //         }else{
                //             radio = hRadio;
                //         }
                //         sp.width = sp.width*radio;
                //         sp.height = sp.height*radio;
                //     });
                // } else {
                //     answerNode.active = true;
                //     if(answerType){
                //         answerNode.children[0].getComponent(cc.Label).string = tipAndAnswer[1];
                //     }else{
                //         let needHang: number = Math.ceil(tipAndAnswer[1].length / answerFontLength);
                //         for (let i = 0; i < answerNode.childrenCount; i++) {
                //             let aLabel = answerNode.getChildByName("Label" + i);
                //             aLabel.active = i < needHang;
                //             let answerStr: string = "";
                //             for (let j = i * answerFontLength; j < i * answerFontLength + answerFontLength; j++) {
                //                 if (tipAndAnswer[1][j])
                //                     answerStr += tipAndAnswer[1][j];
                //             }
                //             aLabel.getComponent(cc.Label).string = answerStr;
                //         }
                //     }
                // }
                // let level = mainRoot.LevelSystem.GetCurrLevel(this.m_mode);
                // const content: INormalLevelStruct = mainRoot.LevelSystem.GetSignleLevelInfo(this.m_mode, level);
                // if(content.name == "Level_66"){
                // }
                // console.warn('获取1', mainRoot.GotTips);
                this.node.getChildByName("Content").getChildByName("ad1").active = false; //!mainRoot.GotTips;
                // console.error(mainRoot.GotTips)
                // this.tipNode.opacity = mainRoot.GotTips ? 255 : 0;
                this.node.getChildByName("Content").getChildByName("ad3").active = false; //!mainRoot.GotAnswer && !mainRoot.GotTips;
                this.node.getChildByName("Content").getChildByName("ad2").active = false; // !mainRoot.GotAnswer && mainRoot.GotTips;
                // this.answerNode.opacity = mainRoot.GotAnswer ? 255 : 0;
                gameEngine_1.default.emit(Enum_1.GAME_EVENT.GAME_PAUSE);
                return [2 /*return*/];
            });
        });
    };
    TipsPage.prototype.onClickTip = function () {
        var _this = this;
        cc.game.pause();
        gameEngine_1.services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
            _this.tipNode.opacity = 255;
            _this.node.getChildByName("Content").getChildByName("ad1").active = false;
            _this.node.getChildByName("Content").getChildByName("ad3").active = false;
            _this.node.getChildByName("Content").getChildByName("ad2").active = true;
            gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_TIPS_GOT);
            MainRoot_1.default.GotTips = true;
        }, function () {
            cc.game.resume();
        }, function () {
            cc.game.resume();
        }, "看视频获取提示");
    };
    TipsPage.prototype.onClickAnswer = function () {
        var _this = this;
        if (this.tipNode.opacity != 255) {
            gameEngine_1.modules().uiControlModule.showMessageBox("请先解锁提示");
            return;
        }
        if (MainRoot_1.default.GotAnswer) {
            return;
        }
        cc.game.pause();
        gameEngine_1.services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
            var level = MainRoot_1.default.LevelSystem.GetCurrLevel(_this.m_mode);
            var content = MainRoot_1.default.LevelSystem.GetSignleLevelInfo(_this.m_mode, level);
            _this.answerNode.opacity = 255;
            _this.node.getChildByName("Content").getChildByName("ad2").active = false;
            gameEngine_1.default.emit(Enum_1.GAME_EVENT.ON_ANSWER_GOT);
            MainRoot_1.default.GotAnswer = true;
            gameEngine_1.default.emit('level-to-hint');
            if (_this.autoShowSp) {
                _this.onShowSp(null, "answer");
            }
        }, function () {
            cc.game.resume();
        }, function () {
            cc.game.resume();
        }, "看视频获取答案");
    };
    TipsPage.prototype.OnRewardBtn = function () {
        PageBase_1.default.isPlaySound = false;
        gameEngine_1.default.emit(Enum_1.GAME_EVENT.GAME_RESUME);
        gameEngine_1.managers().soundMgr.playSound("mainSound/anNiu");
        this.onReward && this.onReward();
        this.ClosePage();
    };
    TipsPage.prototype.onShowSp = function (e, type) {
        var spTexture = null;
        switch (type) {
            case "tip": {
                spTexture = this.tipNode.getChildByName("mask").getChildByName("sp").getComponent(cc.Sprite).spriteFrame.clone();
                break;
            }
            case "answer": {
                var sp = this.answerNode.getChildByName("mask").getChildByName("sp").getComponent(cc.Sprite).spriteFrame;
                if (sp)
                    spTexture = sp.clone();
                break;
            }
        }
        if (spTexture) {
            this.spScaleNode.active = true;
            this.spScaleNode.opacity = 0;
            var spNode = this.spScaleNode.getChildByName("sp");
            spNode.setPosition(cc.v2(0, 0));
            spNode.getComponent(cc.Sprite).spriteFrame = spTexture;
            var width = spTexture.getTexture().width;
            var height = spTexture.getTexture().height;
            var canvasWidth = this.spScaleNode.width;
            var radio = canvasWidth / width;
            spNode.width = width * radio;
            spNode.height = height * radio;
            this.spScaleNode.getChildByName("bg").active = true;
            cc.tween(this.spScaleNode).to(0.5, { opacity: 255 }).start();
        }
    };
    TipsPage.prototype.closeSpScale = function () {
        this.spScaleNode.active = false;
    };
    TipsPage.prototype.onAnswerClick = function () {
        this.answerNodeCopy = cc.instantiate(this.answerNode);
        this.answerScaleNode.addChild(this.answerNodeCopy);
        this.answerNodeCopy.scale = 2;
        var ts = this.answerNodeCopy.addComponent(tipsPageSpNode_1.default);
        this.answerNodeCopy.removeComponent(cc.Button);
        ts.tipsPage = this;
        ts.scaleMul = 0.2;
        ts.maxScale = 3;
        this.answerScaleNode.active = true;
        this.answerNodeCopy.setPosition(cc.v2(0, 0));
        this.answerScaleNode.getChildByName("bg").active = true;
        cc.tween(this.answerScaleNode).to(0.5, { opacity: 255 }).start();
    };
    TipsPage.prototype.closeAnswerScale = function () {
        var _a, _b;
        this.answerNodeCopy && ((_a = this.answerNodeCopy) === null || _a === void 0 ? void 0 : _a.destroy());
        this.answerNodeCopy && ((_b = this.answerNodeCopy) === null || _b === void 0 ? void 0 : _b.removeFromParent());
        this.answerNodeCopy = null;
        this.answerScaleNode.active = false;
    };
    __decorate([
        property({ type: cc.Label, displayName: "提示展示" })
    ], TipsPage.prototype, "tipsShow", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "提示加载的图片" })
    ], TipsPage.prototype, "img", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "底板框" })
    ], TipsPage.prototype, "boardFrame", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "领取按钮" })
    ], TipsPage.prototype, "rewardBtn", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "提示" })
    ], TipsPage.prototype, "tipNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "答案" })
    ], TipsPage.prototype, "answerNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "spScaleNode" })
    ], TipsPage.prototype, "spScaleNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "spScaleNode" })
    ], TipsPage.prototype, "answerScaleNode", void 0);
    TipsPage = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/提示页面')
    ], TipsPage);
    return TipsPage;
}(PageBase_1.default));
exports.default = TipsPage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcVGlwc1BhZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdURBQTZFO0FBRTdFLDZDQUF3QztBQUN4QyxnQ0FBcUM7QUFFckMsd0NBQW1DO0FBQ25DLHdEQUFtRDtBQUU3QyxJQUFBLEtBQWdELEVBQUUsQ0FBQyxVQUFVLEVBQTNELE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBQSxFQUFFLGdCQUFnQixzQkFBa0IsQ0FBQztBQUtwRTtJQUFzQyw0QkFBUTtJQUE5QztRQUFBLHFFQXlTQztRQXZTVyxjQUFRLEdBQWEsSUFBSSxDQUFDO1FBRTFCLFNBQUcsR0FBYyxJQUFJLENBQUM7UUFFdEIsZ0JBQVUsR0FBWSxJQUFJLENBQUM7UUFFM0IsZUFBUyxHQUFZLElBQUksQ0FBQztRQUcxQixhQUFPLEdBQVksSUFBSSxDQUFDO1FBR3hCLGdCQUFVLEdBQVksSUFBSSxDQUFDO1FBR25DLGlCQUFXLEdBQVcsSUFBSSxDQUFDO1FBRTNCLG1CQUFhLEdBQVcsRUFBRSxDQUFDO1FBRTNCLGdCQUFVLEdBQVcsS0FBSyxDQUFDO1FBRTNCLHlCQUFtQixHQUFXLENBQUMsQ0FBQztRQXlQaEMscUJBQWUsR0FBVyxJQUFJLENBQUM7UUFFL0Isb0JBQWMsR0FBVyxJQUFJLENBQUM7O0lBdUJsQyxDQUFDO0lBalJTLDZCQUFVLEdBQWhCLFVBQWlCLEtBQXFCOzs7O2dCQUNsQyxpQkFBTSxVQUFVLFlBQUMsS0FBSyxDQUFDLENBQUM7Z0JBQ3BCLE9BQU8sR0FBVyxLQUFLLENBQUMsSUFBSSxDQUFDO2dCQUM3QixZQUFZLEdBQWEsT0FBTyxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQztnQkFDaEQsSUFBSSxDQUFDLGFBQWEsR0FBRyxZQUFZLENBQUMsQ0FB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QUQsZUFBQztDQXpTRCxBQXlTQyxDQXpTcUMsa0JBQVEsR0F5UzdDO2tCQXpTb0IsUUFBUSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7IG1hbmFnZXJzLCBtb2R1bGVzLCBzZXJ2aWNlcyB9IGZyb20gJy4uLy4uL2VuZ2luZXMvZ2FtZUVuZ2luZSc7XG5pbXBvcnQgbm9kZV9jb21wb25lbnQgZnJvbSAnLi4vLi4vZW5naW5lcy9saWJzL25vZGVfY29tcG9uZW50JztcbmltcG9ydCBQYWdlQmFzZSBmcm9tICcuLi9CYXNlL1BhZ2VCYXNlJztcbmltcG9ydCB7IEdBTUVfRVZFTlQgfSBmcm9tICcuLi9FbnVtJztcbmltcG9ydCB7IElOb3JtYWxMZXZlbFN0cnVjdCwgSVRpcHNQYWdlUHJhbXMgfSBmcm9tICcuLi9JbnRlcmZhY2UnO1xuaW1wb3J0IG1haW5Sb290IGZyb20gJy4uL01haW5Sb290JztcbmltcG9ydCB0aXBzUGFnZVNwTm9kZSBmcm9tICcuLi9PYmovdGlwc1BhZ2VTcE5vZGUnO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5LCBtZW51LCBkaXNhbGxvd011bHRpcGxlIH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuQGRpc2FsbG93TXVsdGlwbGVcbkBtZW51KCfmuLjmiI/pobXpnaIv5o+Q56S66aG16Z2iJylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpcHNQYWdlIGV4dGVuZHMgUGFnZUJhc2Uge1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkxhYmVsLCBkaXNwbGF5TmFtZTogXCLmj5DnpLrlsZXnpLpcIiB9KVxuICAgIHByaXZhdGUgdGlwc1Nob3c6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TcHJpdGUsIGRpc3BsYXlOYW1lOiBcIuaPkOekuuWKoOi9veeahOWbvueJh1wiIH0pXG4gICAgcHJpdmF0ZSBpbWc6IGNjLlNwcml0ZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi5bqV5p2/5qGGXCIgfSlcbiAgICBwcml2YXRlIGJvYXJkRnJhbWU6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIumihuWPluaMiemSrlwiIH0pXG4gICAgcHJpdmF0ZSByZXdhcmRCdG46IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi5o+Q56S6XCIgfSlcbiAgICBwcml2YXRlIHRpcE5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi562U5qGIXCIgfSlcbiAgICBwcml2YXRlIGFuc3dlck5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCJzcFNjYWxlTm9kZVwifSlcbiAgICBzcFNjYWxlTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIHRpcHNBbmRBbnN3ZXI6IHN0cmluZyA9IFwiXCI7XG5cbiAgICBhdXRvU2hvd1NwOmJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHRpcHNBbmRBbnN3ZXJMZW5ndGg6IG51bWJlciA9IDA7XG4gICAgYXN5bmMgT25QYWdlT3BlbihwcmFtczogSVRpcHNQYWdlUHJhbXMpIHtcbiAgICAgICAgc3VwZXIuT25QYWdlT3BlbihwcmFtcyk7XG4gICAgICAgIGxldCB0aXBzU3RyOiBzdHJpbmcgPSBwcmFtcy50aXBzO1xuICAgICAgICBsZXQgdGlwQW5kQW5zd2VyOiBzdHJpbmdbXSA9IHRpcHNTdHIuc3BsaXQoXCIjXCIpO1xuICAgICAgICB0aGlzLnRpcHNBbmRBbnN3ZXIgPSB0aXBBbmRBbnN3ZXJbMV07XG4gICAgICAgIHRoaXMudGlwc0FuZEFuc3dlckxlbmd0aCA9IHRpcEFuZEFuc3dlclswXS5sZW5ndGg7XG4gICAgICAgIGxldCB0aXBzVHlwZSA9IHRpcEFuZEFuc3dlclswXS5pbmNsdWRlcyhcIiRoXCIpO1xuICAgICAgICB0aXBBbmRBbnN3ZXJbMF0gPSB0aXBBbmRBbnN3ZXJbMF0ucmVwbGFjZShcIiRoXCIsXCJcIik7XG4gICAgICAgIGxldCB0aXBGb250TGVuZ3RoID0gMTA7XG4gICAgICAgIGxldCB0aXBOb2RlOmNjLk5vZGUgPSB0aGlzLnRpcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJsYlNtYWxsTGF5b3V0XCIpO1xuICAgICAgICBpZih0aXBzVHlwZSl7XG4gICAgICAgICAgICB0aXBOb2RlID0gdGhpcy50aXBOb2RlLmdldENoaWxkQnlOYW1lKFwibGJITGF5b3V0XCIpO1xuICAgICAgICB9ZWxzZSBpZih0aXBBbmRBbnN3ZXJbMF0ubGVuZ3RoPjQwKXtcbiAgICAgICAgICAgIHRpcE5vZGUgPSB0aGlzLnRpcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJsYkJpZ0xheW91dFwiKTtcbiAgICAgICAgICAgIHRpcEZvbnRMZW5ndGggPSAxNjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aXBBbmRBbnN3ZXJbMF0uaW5kZXhPZihcIi9cIikgPiAtMSkge1xuICAgICAgICAgICAgY29uc3Qgc3AgPSB0aGlzLnRpcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJtYXNrXCIpLmdldENoaWxkQnlOYW1lKFwic3BcIik7XG4gICAgICAgICAgICBzcC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aXBOb2RlLmNoaWxkcmVuQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgICAgIGxldCBhTGFiZWwgPSB0aXBOb2RlLmdldENoaWxkQnlOYW1lKFwiTGFiZWxcIiArIGkpO1xuICAgICAgICAgICAgICAgIGFMYWJlbC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNjLnJlc291cmNlcy5sb2FkKHRoaXMudGlwc0FuZEFuc3dlciwgY2MuU3ByaXRlRnJhbWUsIChlcnIsIGFzc2V0OiBjYy5TcHJpdGVGcmFtZSkgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChlcnIpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLliqDovb3mj5DnpLrlm77niYflh7rplJlcIik7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgc3AuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBhc3NldDtcblxuICAgICAgICAgICAgICAgIGxldCB3aWR0aCA9IGFzc2V0LmdldFRleHR1cmUoKS53aWR0aDtcbiAgICAgICAgICAgICAgICBsZXQgaGVpZ2h0ID0gYXNzZXQuZ2V0VGV4dHVyZSgpLmhlaWdodDtcblxuICAgICAgICAgICAgICAgIGxldCB3UmFkaW86bnVtYmVyID0gMjA4L3dpZHRoO1xuICAgICAgICAgICAgICAgIGxldCBoUmFkaW86bnVtYmVyID0gNDQwL2hlaWdodDtcblxuICAgICAgICAgICAgICAgIGxldCByYWRpbyA9IDE7XG4gICAgICAgICAgICAgICAgaWYod1JhZGlvPmhSYWRpbyl7XG4gICAgICAgICAgICAgICAgICAgIHJhZGlvID0gd1JhZGlvO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICByYWRpbyA9IGhSYWRpbztcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBzcC53aWR0aCA9IHNwLndpZHRoKnJhZGlvO1xuICAgICAgICAgICAgICAgIHNwLmhlaWdodCA9IHNwLmhlaWdodCpyYWRpbztcblxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgdGlwTm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgaWYodGlwc1R5cGUpe1xuICAgICAgICAgICAgICAgIHRpcE5vZGUuY2hpbGRyZW5bMF0uZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSB0aXBBbmRBbnN3ZXJbMF07XG4gICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICBsZXQgbmVlZEhhbmcyOiBudW1iZXIgPSBNYXRoLmNlaWwodGlwQW5kQW5zd2VyWzBdLmxlbmd0aCAvIHRpcEZvbnRMZW5ndGgpO1xuICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGlwTm9kZS5jaGlsZHJlbkNvdW50OyBpKyspIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGFMYWJlbCA9IHRpcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJMYWJlbFwiICsgaSk7XG4gICAgICAgICAgICAgICAgICAgIGFMYWJlbC5hY3RpdmUgPSBpIDwgbmVlZEhhbmcyO1xuICAgICAgICAgICAgICAgICAgICBsZXQgYW5zd2VyU3RyOiBzdHJpbmcgPSBcIlwiO1xuICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBqID0gaSAqIHRpcEZvbnRMZW5ndGg7IGogPCBpICogdGlwRm9udExlbmd0aCArIHRpcEZvbnRMZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHRpcEFuZEFuc3dlclswXVtqXSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbnN3ZXJTdHIgKz0gdGlwQW5kQW5zd2VyWzBdW2pdO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgIFxuICAgICAgICAgICAgICAgICAgICBhTGFiZWwuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBhbnN3ZXJTdHI7XG4gICAgICAgICAgICAgICAgICAgIGlmKGk+PW5lZWRIYW5nMil7XG4gICAgICAgICAgICAgICAgICAgICAgICBhTGFiZWwuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgYUxhYmVsLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuXG4gICAgICAgIC8vIHRoaXMudGlwTm9kZS5nZXRDaGlsZEJ5TmFtZShcIkxhYmVsXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gdGlwQW5kQW5zd2VyWzBdO1xuXG4gICAgICAgIC8vIGxldCBhbnN3ZXJUeXBlID0gdGlwQW5kQW5zd2VyWzFdLmluY2x1ZGVzKFwiJGhcIik7XG4gICAgICAgIC8vIHRpcEFuZEFuc3dlclsxXSA9IHRpcEFuZEFuc3dlclsxXS5yZXBsYWNlKFwiJGhcIixcIlwiKTtcbiAgICAgICAgLy8gdGhpcy5hdXRvU2hvd1NwID0gdGlwQW5kQW5zd2VyWzFdLmluY2x1ZGVzKFwiIVwiKTtcbiAgICAgICAgLy8gdGlwQW5kQW5zd2VyWzFdID0gdGlwQW5kQW5zd2VyWzFdLnJlcGxhY2UoXCIhXCIsXCJcIik7XG4gICAgICAgIC8vIGxldCBhbnN3ZXJOb2RlID0gdGhpcy5hbnN3ZXJOb2RlLmdldENoaWxkQnlOYW1lKFwibGJTbWFsbExheW91dFwiKTtcbiAgICAgICAgLy8gbGV0IGFuc3dlckZvbnRMZW5ndGggPSAxMDtcbiAgICAgICAgLy8gaWYoYW5zd2VyVHlwZSl7XG4gICAgICAgIC8vICAgICBhbnN3ZXJOb2RlID0gdGhpcy5hbnN3ZXJOb2RlLmdldENoaWxkQnlOYW1lKFwibGJITGF5b3V0XCIpXG4gICAgICAgIC8vIH1lbHNlIGlmKHRpcEFuZEFuc3dlclsxXS5sZW5ndGg+NDApIHtcbiAgICAgICAgLy8gICAgIGFuc3dlck5vZGUgPSB0aGlzLmFuc3dlck5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJsYkJpZ0xheW91dFwiKTtcbiAgICAgICAgLy8gICAgIGFuc3dlckZvbnRMZW5ndGggPSAxNjtcbiAgICAgICAgLy8gfVxuICAgICAgICAvLyBpZiAodGlwQW5kQW5zd2VyWzFdLmluZGV4T2YoXCIvXCIpID4gLTEpIHtcbiAgICAgICAgLy8gICAgIHRoaXMuYW5zd2VyTm9kZS5nZXRDb21wb25lbnQoY2MuQnV0dG9uKS5pbnRlcmFjdGFibGUgPSBmYWxzZTtcbiAgICAgICAgLy8gICAgIGNvbnN0IHNwID0gdGhpcy5hbnN3ZXJOb2RlLmdldENoaWxkQnlOYW1lKFwibWFza1wiKS5nZXRDaGlsZEJ5TmFtZShcInNwXCIpO1xuICAgICAgICAvLyAgICAgc3AuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgLy8gICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYW5zd2VyTm9kZS5jaGlsZHJlbkNvdW50OyBpKyspIHtcbiAgICAgICAgLy8gICAgICAgICBsZXQgYUxhYmVsID0gYW5zd2VyTm9kZS5nZXRDaGlsZEJ5TmFtZShcIkxhYmVsXCIgKyBpKTtcbiAgICAgICAgLy8gICAgICAgICBhTGFiZWwuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vICAgICBjYy5yZXNvdXJjZXMubG9hZCh0aXBBbmRBbnN3ZXJbMV0sIGNjLlNwcml0ZUZyYW1lLCAoZXJyLCBhc3NldDogY2MuU3ByaXRlRnJhbWUpID0+IHtcbiAgICAgICAgLy8gICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgIC8vICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5Yqg6L295o+Q56S65Zu+54mH5Ye66ZSZXCIpO1xuICAgICAgICAvLyAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgIC8vICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgIHNwLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gYXNzZXQ7XG5cbiAgICAgICAgLy8gICAgICAgICBsZXQgd2lkdGggPSBhc3NldC5nZXRUZXh0dXJlKCkud2lkdGg7XG4gICAgICAgIC8vICAgICAgICAgbGV0IGhlaWdodCA9IGFzc2V0LmdldFRleHR1cmUoKS5oZWlnaHQ7XG5cbiAgICAgICAgLy8gICAgICAgICBsZXQgd1JhZGlvOm51bWJlciA9IDIwOC93aWR0aDtcbiAgICAgICAgLy8gICAgICAgICBsZXQgaFJhZGlvOm51bWJlciA9IDQ0MC9oZWlnaHQ7XG5cblxuXG4gICAgICAgIC8vICAgICAgICAgbGV0IHJhZGlvID0gMTtcbiAgICAgICAgLy8gICAgICAgICBpZih3UmFkaW8+aFJhZGlvKXtcbiAgICAgICAgLy8gICAgICAgICAgICAgcmFkaW8gPSB3UmFkaW87XG4gICAgICAgIC8vICAgICAgICAgfWVsc2V7XG4gICAgICAgIC8vICAgICAgICAgICAgIHJhZGlvID0gaFJhZGlvO1xuICAgICAgICAvLyAgICAgICAgIH1cblxuICAgICAgICAvLyAgICAgICAgIHNwLndpZHRoID0gc3Aud2lkdGgqcmFkaW87XG4gICAgICAgIC8vICAgICAgICAgc3AuaGVpZ2h0ID0gc3AuaGVpZ2h0KnJhZGlvO1xuICAgICAgICAgICAgICAgIFxuICAgICAgICAvLyAgICAgfSk7XG4gICAgICAgIC8vIH0gZWxzZSB7XG4gICAgICAgIC8vICAgICBhbnN3ZXJOb2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIC8vICAgICBpZihhbnN3ZXJUeXBlKXtcbiAgICAgICAgLy8gICAgICAgICBhbnN3ZXJOb2RlLmNoaWxkcmVuWzBdLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gdGlwQW5kQW5zd2VyWzFdO1xuICAgICAgICAvLyAgICAgfWVsc2V7XG4gICAgICAgIC8vICAgICAgICAgbGV0IG5lZWRIYW5nOiBudW1iZXIgPSBNYXRoLmNlaWwodGlwQW5kQW5zd2VyWzFdLmxlbmd0aCAvIGFuc3dlckZvbnRMZW5ndGgpO1xuICAgICAgICAvLyAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYW5zd2VyTm9kZS5jaGlsZHJlbkNvdW50OyBpKyspIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgbGV0IGFMYWJlbCA9IGFuc3dlck5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJMYWJlbFwiICsgaSk7XG4gICAgICAgIC8vICAgICAgICAgICAgIGFMYWJlbC5hY3RpdmUgPSBpIDwgbmVlZEhhbmc7XG4gICAgICAgIC8vICAgICAgICAgICAgIGxldCBhbnN3ZXJTdHI6IHN0cmluZyA9IFwiXCI7XG4gICAgICAgIC8vICAgICAgICAgICAgIGZvciAobGV0IGogPSBpICogYW5zd2VyRm9udExlbmd0aDsgaiA8IGkgKiBhbnN3ZXJGb250TGVuZ3RoICsgYW5zd2VyRm9udExlbmd0aDsgaisrKSB7XG4gICAgICAgIC8vICAgICAgICAgICAgICAgICBpZiAodGlwQW5kQW5zd2VyWzFdW2pdKVxuICAgICAgICAvLyAgICAgICAgICAgICAgICAgICAgIGFuc3dlclN0ciArPSB0aXBBbmRBbnN3ZXJbMV1bal07XG4gICAgICAgIC8vICAgICAgICAgICAgIH1cbiAgICBcbiAgICAgICAgLy8gICAgICAgICAgICAgYUxhYmVsLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gYW5zd2VyU3RyO1xuICAgICAgICAvLyAgICAgICAgIH1cbiAgICAgICAgLy8gICAgIH1cblxuICAgICAgICAvLyB9XG5cblxuICAgICAgICAvLyBsZXQgbGV2ZWwgPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRDdXJyTGV2ZWwodGhpcy5tX21vZGUpO1xuICAgICAgICAvLyBjb25zdCBjb250ZW50OiBJTm9ybWFsTGV2ZWxTdHJ1Y3QgPSBtYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRTaWdubGVMZXZlbEluZm8odGhpcy5tX21vZGUsIGxldmVsKTtcbiAgICAgICAgLy8gaWYoY29udGVudC5uYW1lID09IFwiTGV2ZWxfNjZcIil7XG5cbiAgICAgICAgLy8gfVxuXG4gICAgICAgIC8vIGNvbnNvbGUud2Fybign6I635Y+WMScsIG1haW5Sb290LkdvdFRpcHMpO1xuICAgICAgICB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJDb250ZW50XCIpLmdldENoaWxkQnlOYW1lKFwiYWQxXCIpLmFjdGl2ZSA9IGZhbHNlOyAvLyFtYWluUm9vdC5Hb3RUaXBzO1xuICAgICAgICAvLyBjb25zb2xlLmVycm9yKG1haW5Sb290LkdvdFRpcHMpXG4gICAgICAgIC8vIHRoaXMudGlwTm9kZS5vcGFjaXR5ID0gbWFpblJvb3QuR290VGlwcyA/IDI1NSA6IDA7XG4gICAgICAgIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkNvbnRlbnRcIikuZ2V0Q2hpbGRCeU5hbWUoXCJhZDNcIikuYWN0aXZlID0gZmFsc2U7IC8vIW1haW5Sb290LkdvdEFuc3dlciAmJiAhbWFpblJvb3QuR290VGlwcztcbiAgICAgICAgdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiQ29udGVudFwiKS5nZXRDaGlsZEJ5TmFtZShcImFkMlwiKS5hY3RpdmUgPSAgZmFsc2U7IC8vICFtYWluUm9vdC5Hb3RBbnN3ZXIgJiYgbWFpblJvb3QuR290VGlwcztcbiAgICAgICAgLy8gdGhpcy5hbnN3ZXJOb2RlLm9wYWNpdHkgPSBtYWluUm9vdC5Hb3RBbnN3ZXIgPyAyNTUgOiAwO1xuICAgICAgICBPMUhELmVtaXQoR0FNRV9FVkVOVC5HQU1FX1BBVVNFKTtcbiAgICB9XG5cbiAgICBvbkNsaWNrVGlwKCkge1xuXG4gICAgICAgIGNjLmdhbWUucGF1c2UoKTtcbiAgICAgICAgc2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZCgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnRpcE5vZGUub3BhY2l0eSA9IDI1NTtcbiAgICAgICAgICAgIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcIkNvbnRlbnRcIikuZ2V0Q2hpbGRCeU5hbWUoXCJhZDFcIikuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJDb250ZW50XCIpLmdldENoaWxkQnlOYW1lKFwiYWQzXCIpLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiQ29udGVudFwiKS5nZXRDaGlsZEJ5TmFtZShcImFkMlwiKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgTzFIRC5lbWl0KEdBTUVfRVZFTlQuT05fVElQU19HT1QpO1xuICAgICAgICAgICAgbWFpblJvb3QuR290VGlwcyA9IHRydWU7XG4gICAgICAgIH0sICgpID0+IHtcbiAgICAgICAgICAgIGNjLmdhbWUucmVzdW1lKCk7XG4gICAgICAgIH0sICgpID0+IHtcbiAgICAgICAgICAgIGNjLmdhbWUucmVzdW1lKCk7XG4gICAgICAgIH0sIFwi55yL6KeG6aKR6I635Y+W5o+Q56S6XCIpO1xuICAgIH1cblxuICAgIG9uQ2xpY2tBbnN3ZXIoKSB7XG4gICAgICAgIGlmICh0aGlzLnRpcE5vZGUub3BhY2l0eSAhPSAyNTUpIHtcbiAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLor7flhYjop6PplIHmj5DnpLpcIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYobWFpblJvb3QuR290QW5zd2VyKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBjYy5nYW1lLnBhdXNlKCk7XG4gICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5sb2FkQW5kU2hvd1ZpZGVvQWQoKCkgPT4ge1xuICAgICAgICAgICAgbGV0IGxldmVsID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0Q3VyckxldmVsKHRoaXMubV9tb2RlKTtcbiAgICAgICAgICAgIGNvbnN0IGNvbnRlbnQ6IElOb3JtYWxMZXZlbFN0cnVjdCA9IG1haW5Sb290LkxldmVsU3lzdGVtLkdldFNpZ25sZUxldmVsSW5mbyh0aGlzLm1fbW9kZSwgbGV2ZWwpO1xuICAgICAgICAgICAgdGhpcy5hbnN3ZXJOb2RlLm9wYWNpdHkgPSAyNTU7XG4gICAgICAgICAgICB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJDb250ZW50XCIpLmdldENoaWxkQnlOYW1lKFwiYWQyXCIpLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgTzFIRC5lbWl0KEdBTUVfRVZFTlQuT05fQU5TV0VSX0dPVCk7XG4gICAgICAgICAgICBtYWluUm9vdC5Hb3RBbnN3ZXIgPSB0cnVlO1xuICAgICAgICAgICAgTzFIRC5lbWl0KCdsZXZlbC10by1oaW50Jyk7XG4gICAgICAgICAgICBpZih0aGlzLmF1dG9TaG93U3Ape1xuICAgICAgICAgICAgICAgIHRoaXMub25TaG93U3AobnVsbCxcImFuc3dlclwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgICAgY2MuZ2FtZS5yZXN1bWUoKTtcbiAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgICAgY2MuZ2FtZS5yZXN1bWUoKTtcbiAgICAgICAgfSwgXCLnnIvop4bpopHojrflj5bnrZTmoYhcIik7XG4gICAgfVxuXG4gICAgT25SZXdhcmRCdG4oKSB7XG4gICAgICAgIFBhZ2VCYXNlLmlzUGxheVNvdW5kID0gZmFsc2U7XG4gICAgICAgIE8xSEQuZW1pdChHQU1FX0VWRU5ULkdBTUVfUkVTVU1FKTtcbiAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvYW5OaXVcIik7XG4gICAgICAgIHRoaXMub25SZXdhcmQgJiYgdGhpcy5vblJld2FyZCgpO1xuICAgICAgICB0aGlzLkNsb3NlUGFnZSgpO1xuICAgIH1cblxuICAgIG9uU2hvd1NwKGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCx0eXBlOnN0cmluZyl7XG4gICAgICAgIGxldCBzcFRleHR1cmUgOmNjLlNwcml0ZUZyYW1lID0gbnVsbDtcbiAgICAgICAgc3dpdGNoKHR5cGUpe1xuICAgICAgICAgICAgY2FzZSBcInRpcFwiOntcbiAgICAgICAgICAgICAgICBzcFRleHR1cmUgPSB0aGlzLnRpcE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJtYXNrXCIpLmdldENoaWxkQnlOYW1lKFwic3BcIikuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUuY2xvbmUoKTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgXCJhbnN3ZXJcIjp7XG4gICAgICAgICAgICAgICAgbGV0IHNwID0gdGhpcy5hbnN3ZXJOb2RlLmdldENoaWxkQnlOYW1lKFwibWFza1wiKS5nZXRDaGlsZEJ5TmFtZShcInNwXCIpLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lO1xuICAgICAgICAgICAgICAgIGlmKHNwKVxuICAgICAgICAgICAgICAgIHNwVGV4dHVyZSA9IHNwLmNsb25lKCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYoc3BUZXh0dXJlKXtcbiAgICAgICAgICAgIHRoaXMuc3BTY2FsZU5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuc3BTY2FsZU5vZGUub3BhY2l0eSA9IDA7XG4gICAgICAgICAgICBsZXQgc3BOb2RlID0gdGhpcy5zcFNjYWxlTm9kZS5nZXRDaGlsZEJ5TmFtZShcInNwXCIpO1xuICAgICAgICAgICAgc3BOb2RlLnNldFBvc2l0aW9uKGNjLnYyKDAsMCkpO1xuICAgICAgICAgICAgc3BOb2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gc3BUZXh0dXJlO1xuICAgICAgICAgICAgbGV0IHdpZHRoID0gc3BUZXh0dXJlLmdldFRleHR1cmUoKS53aWR0aDtcbiAgICAgICAgICAgIGxldCBoZWlnaHQgPSBzcFRleHR1cmUuZ2V0VGV4dHVyZSgpLmhlaWdodDtcbiAgICAgICAgICAgIGxldCBjYW52YXNXaWR0aCA9IHRoaXMuc3BTY2FsZU5vZGUud2lkdGg7XG4gICAgICAgICAgICBsZXQgcmFkaW8gPSBjYW52YXNXaWR0aC93aWR0aDtcbiAgICAgICAgICAgIHNwTm9kZS53aWR0aCA9IHdpZHRoKnJhZGlvO1xuICAgICAgICAgICAgc3BOb2RlLmhlaWdodCA9IGhlaWdodCpyYWRpbztcbiAgICAgICAgICAgIHRoaXMuc3BTY2FsZU5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJiZ1wiKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgY2MudHdlZW4odGhpcy5zcFNjYWxlTm9kZSkudG8oMC41LHtvcGFjaXR5OjI1NX0pLnN0YXJ0KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjbG9zZVNwU2NhbGUoKXtcbiAgICAgICAgdGhpcy5zcFNjYWxlTm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSxkaXNwbGF5TmFtZTpcInNwU2NhbGVOb2RlXCJ9KVxuICAgIGFuc3dlclNjYWxlTm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIGFuc3dlck5vZGVDb3B5OmNjLk5vZGUgPSBudWxsO1xuXG4gICAgb25BbnN3ZXJDbGljaygpe1xuICAgICAgICB0aGlzLmFuc3dlck5vZGVDb3B5ID0gY2MuaW5zdGFudGlhdGUodGhpcy5hbnN3ZXJOb2RlKTtcbiAgICAgICAgdGhpcy5hbnN3ZXJTY2FsZU5vZGUuYWRkQ2hpbGQodGhpcy5hbnN3ZXJOb2RlQ29weSk7XG4gICAgICAgIHRoaXMuYW5zd2VyTm9kZUNvcHkuc2NhbGUgPSAyO1xuICAgICAgICBsZXQgdHMgPSB0aGlzLmFuc3dlck5vZGVDb3B5LmFkZENvbXBvbmVudCh0aXBzUGFnZVNwTm9kZSk7XG4gICAgICAgIHRoaXMuYW5zd2VyTm9kZUNvcHkucmVtb3ZlQ29tcG9uZW50KGNjLkJ1dHRvbik7XG4gICAgICAgIHRzLnRpcHNQYWdlID0gdGhpcztcbiAgICAgICAgdHMuc2NhbGVNdWwgPSAwLjI7XG4gICAgICAgIHRzLm1heFNjYWxlID0gMztcbiAgICAgICAgdGhpcy5hbnN3ZXJTY2FsZU5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5hbnN3ZXJOb2RlQ29weS5zZXRQb3NpdGlvbihjYy52MigwLDApKTtcbiAgICAgICAgdGhpcy5hbnN3ZXJTY2FsZU5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJiZ1wiKS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICBjYy50d2Vlbih0aGlzLmFuc3dlclNjYWxlTm9kZSkudG8oMC41LHtvcGFjaXR5OjI1NX0pLnN0YXJ0KCk7XG4gICAgfVxuXG4gICAgY2xvc2VBbnN3ZXJTY2FsZSgpe1xuICAgICAgICB0aGlzLmFuc3dlck5vZGVDb3B5JiZ0aGlzLmFuc3dlck5vZGVDb3B5Py5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuYW5zd2VyTm9kZUNvcHkmJnRoaXMuYW5zd2VyTm9kZUNvcHk/LnJlbW92ZUZyb21QYXJlbnQoKTtcbiAgICAgICAgdGhpcy5hbnN3ZXJOb2RlQ29weSA9IG51bGw7XG4gICAgICAgIHRoaXMuYW5zd2VyU2NhbGVOb2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIH1cbn0iXX0=