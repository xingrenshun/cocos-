
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteBase.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9c6feWZfrdOs4K8isu4pX7Z', 'levelFindSpriteBase');
// scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteBase.ts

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
exports.EDownTimeSwitch = void 0;
var gameEngine_1 = require("../../../../engines/gameEngine");
var LevelBase_1 = require("../../../../Game/Base/LevelBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var EDownTimeSwitch;
(function (EDownTimeSwitch) {
    EDownTimeSwitch[EDownTimeSwitch["OPEN"] = 0] = "OPEN";
    EDownTimeSwitch[EDownTimeSwitch["CLOSE"] = 1] = "CLOSE";
})(EDownTimeSwitch = exports.EDownTimeSwitch || (exports.EDownTimeSwitch = {}));
var levelFindSprieBase = /** @class */ (function (_super) {
    __extends(levelFindSprieBase, _super);
    function levelFindSprieBase() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.answerSprites = [];
        _this.answerNode = null;
        _this.answerContent = null;
        _this.AMPNode = null;
        _this.isNeedResturn = true;
        _this.floatContent = null;
        _this.isOpenDownTime = EDownTimeSwitch.CLOSE;
        _this.countDownTime = 10;
        _this.countDown = true;
        _this.nowCountDownTime = 0;
        _this.isPlaySound = false;
        _this.currentOkNum = 0;
        _this.needCount = 0;
        _this.firstPos = cc.v2(-294, 89);
        return _this;
    }
    //private lab_countDown: cc.Label = null;
    levelFindSprieBase.prototype.Init = function (info) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                _super.prototype.Init.call(this, info);
                return [2 /*return*/];
            });
        });
    };
    levelFindSprieBase.prototype.onLoad = function () {
        _super.prototype.onLoad.call(this);
        this.nowCountDownTime = this.countDownTime;
        if (this.isOpenDownTime == EDownTimeSwitch.OPEN) {
            this.countDown = true;
            // this.node.getChildByName("lab_countDown").active = true;
            // this.lab_countDown = this.node.getChildByName("lab_countDown").getComponent(cc.Label);
        }
    };
    levelFindSprieBase.prototype.start = function () {
        _super.prototype.start.call(this);
        this.init();
    };
    levelFindSprieBase.prototype.pauseGame = function () {
    };
    levelFindSprieBase.prototype.resumeGame = function () {
    };
    levelFindSprieBase.prototype.update = function (dt) {
        if (this.isOpenDownTime == EDownTimeSwitch.CLOSE)
            return;
        if (!this.countDown)
            return;
        this.nowCountDownTime -= dt;
        this.showCountDownLab();
    };
    levelFindSprieBase.prototype.showCountDownLab = function () {
        // let time = Math.ceil(this.nowCountDownTime);
        // time = Math.max(0, time);
        // if (time <= 0) {
        //     this.countDown = false;
        // }
        // if (time.toString() != this.lab_countDown.string) {
        //     this.lab_countDown.string = `${time}`;
        //     this.lab_countDown.fontSize = time <= 9 ? 50 : 40;
        //     this.lab_countDown.node.color = time <= 5 ? cc.Color.RED : cc.Color.BLACK;
        //     if (time <= 5) {
        //         cc.tween(this.lab_countDown.node)
        //             .to(0.3, {scale: 1.3})
        //             .to(0.3, {scale: 1.0})
        //             .call(() => {
        //                 if (time <= 0) {
        //                     //失败
        //                     this.Lose();
        //                 }
        //             })
        //             .start();
        //     }
        // }
    };
    levelFindSprieBase.prototype.decreaseMoney = function (tag) {
    };
    levelFindSprieBase.prototype.touchScene = function (e) {
        var pos = e.getLocation();
        pos = this.node.convertToNodeSpaceAR(pos);
        // let node = cc.instantiate(this.md);
        // mainRoot.UIRoot.addChild(node);
        // node.setPosition(pos);
        // node.getComponent(comSpSkeleton).playAnimation("animation").start(false).onComplete(1, () => {
        //     node.removeFromParent();
        // });
    };
    levelFindSprieBase.prototype.addOneAnswer = function (tag) {
        var spriteFrame = this.answerSprites[tag];
        var node = cc.instantiate(this.answerNode);
        node.getComponent(cc.Sprite).spriteFrame = spriteFrame;
        this.answerContent.addChild(node);
    };
    levelFindSprieBase.prototype.addOneFloatAnswer = function (tag, pos) {
    };
    levelFindSprieBase.prototype.addOneFloatAnswerByNode = function (tag, node) {
    };
    levelFindSprieBase.prototype.winAni = function () {
        var _this = this;
        return new Promise(function (resolve) {
            if (!_this.isNeedResturn) {
                resolve();
            }
            else {
                var speed = 2;
                var time = Math.abs(_this.AMPNode.scale - 1) / speed;
                cc.tween(_this.AMPNode).to(time, { scale: 1, x: 0, y: 0 }, { easing: cc.easing.backIn }).call(function () {
                    resolve();
                }).start();
            }
        });
    };
    levelFindSprieBase.prototype.loseAni = function () {
        return new Promise(function (resolve) {
            resolve();
        });
    };
    levelFindSprieBase.prototype.init = function () {
    };
    levelFindSprieBase.prototype.playSound = function (name, overCb) {
        gameEngine_1.managers().soundMgr.stopAllEffect();
        gameEngine_1.managers().soundMgr.playSound(name, overCb);
    };
    __decorate([
        property({ type: cc.SpriteFrame, displayName: "所有答案的图片" })
    ], levelFindSprieBase.prototype, "answerSprites", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "答案节点" })
    ], levelFindSprieBase.prototype, "answerNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "答案content" })
    ], levelFindSprieBase.prototype, "answerContent", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "放大节点" })
    ], levelFindSprieBase.prototype, "AMPNode", void 0);
    __decorate([
        property({ displayName: "是否完成后需要归位" })
    ], levelFindSprieBase.prototype, "isNeedResturn", void 0);
    __decorate([
        property({ type: cc.Node, displayName: '浮空content' })
    ], levelFindSprieBase.prototype, "floatContent", void 0);
    __decorate([
        property({ type: cc.Enum(EDownTimeSwitch), displayName: '是否开启倒计时' })
    ], levelFindSprieBase.prototype, "isOpenDownTime", void 0);
    __decorate([
        property({ displayName: "倒计时时间", visible: function () {
                return this.isOpenDownTime == EDownTimeSwitch.OPEN;
            } })
    ], levelFindSprieBase.prototype, "countDownTime", void 0);
    __decorate([
        property({ displayName: "需要答对的数量" })
    ], levelFindSprieBase.prototype, "needCount", void 0);
    __decorate([
        property({ displayName: '第一个answer坐标' })
    ], levelFindSprieBase.prototype, "firstPos", void 0);
    levelFindSprieBase = __decorate([
        ccclass
    ], levelFindSprieBase);
    return levelFindSprieBase;
}(LevelBase_1.default));
exports.default = levelFindSprieBase;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsRmluZFNwcml0ZVxcYmFzZVxcbGV2ZWxGaW5kU3ByaXRlQmFzZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0EsNkRBQTBEO0FBQzFELDZEQUE4RDtBQUl4RCxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUU1QyxJQUFZLGVBR1g7QUFIRCxXQUFZLGVBQWU7SUFDdkIscURBQUksQ0FBQTtJQUNKLHVEQUFLLENBQUE7QUFDVCxDQUFDLEVBSFcsZUFBZSxHQUFmLHVCQUFlLEtBQWYsdUJBQWUsUUFHMUI7QUFHRDtJQUFnRCxzQ0FBZTtJQUEvRDtRQUFBLHFFQXlLQztRQXRLRyxtQkFBYSxHQUFxQixFQUFFLENBQUM7UUFHckMsZ0JBQVUsR0FBWSxJQUFJLENBQUM7UUFHM0IsbUJBQWEsR0FBWSxJQUFJLENBQUM7UUFHOUIsYUFBTyxHQUFZLElBQUksQ0FBQztRQUV4QixtQkFBYSxHQUFZLElBQUksQ0FBQztRQUc5QixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUc3QixvQkFBYyxHQUFvQixlQUFlLENBQUMsS0FBSyxDQUFDO1FBS3hELG1CQUFhLEdBQVcsRUFBRSxDQUFDO1FBRW5CLGVBQVMsR0FBWSxJQUFJLENBQUM7UUFDMUIsc0JBQWdCLEdBQVcsQ0FBQyxDQUFDO1FBb0lyQyxpQkFBVyxHQUFZLEtBQUssQ0FBQztRQUM3QixrQkFBWSxHQUFXLENBQUMsQ0FBQztRQUd6QixlQUFTLEdBQVcsQ0FBQyxDQUFDO1FBR3RCLGNBQVEsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDOztJQUUvQixDQUFDO0lBNUlHLHlDQUF5QztJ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O0lBRzlCO1FBREMsUUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsQ0FBQyxJQUFJLEVBQUUsV0FBVyxFQUFFLE1BQU0sRUFBRSxDQUFDO3VEQUN6QjtJQUV4QjtRQURDLFFBQVEsQ0FBQyxFQUFFLFdBQVcsRUFBRSxXQUFXLEVBQUUsQ0FBQzs2REFDVDtJQUc5QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBRSxFQUFFLENBQUMsSUFBSSxFQUFFLFdBQVcsRUFBRSxXQUFXLEVBQUMsQ0FBQzs0REFDdkI7SUFHN0I7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUksQ0FBQyxlQUFlLENBQUMsRUFBRSxXQUFXLEVBQUUsU0FBUyxFQUFDLENBQUM7OERBQ1g7SUFLeEQ7UUFIQyxRQUFRLENBQUMsRUFBRSxXQUFXLEVBQUUsT0FBTyxFQUFFLE9BQU87Z0JBQ3JDLE9BQU8sSUFBSSxDQUFDLGNBQWMsSUFBSSxlQUFlLENBQUMsSUFBSSxDQUFDO1lBQ3ZELENBQUMsRUFBRSxDQUFDOzZEQUN1QjtJQTJJM0I7UUFEQyxRQUFRLENBQUMsRUFBRSxXQUFXLEVBQUUsU0FBUyxFQUFFLENBQUM7eURBQ2Y7SUFHdEI7UUFEQyxRQUFRLENBQUMsRUFBQyxXQUFXLEVBQUUsYUFBYSxFQUFDLENBQUM7d0RBQ1o7SUF2S1Ysa0JBQWtCO1FBRHRDLE9BQU87T0FDYSxrQkFBa0IsQ0F5S3RDO0lBQUQseUJBQUM7Q0F6S0QsQUF5S0MsQ0F6SytDLG1CQUFlLEdBeUs5RDtrQkF6S29CLGtCQUFrQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBjb21TcFNrZWxldG9uIGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2NvbXBvbmVudHMvY29tU3BTa2VsZXRvblwiO1xuaW1wb3J0IHsgbWFuYWdlcnMgfSBmcm9tIFwiLi4vLi4vLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgTm9ybWFsTGV2ZWxCYXNlIGZyb20gXCIuLi8uLi8uLi8uLi9HYW1lL0Jhc2UvTGV2ZWxCYXNlXCI7XG5pbXBvcnQgeyBJTm9ybWFsTGV2ZWxTdHJ1Y3QgfSBmcm9tIFwiLi4vLi4vLi4vLi4vR2FtZS9JbnRlcmZhY2VcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5leHBvcnQgZW51bSBFRG93blRpbWVTd2l0Y2gge1xuICAgIE9QRU4sXG4gICAgQ0xPU0Vcbn1cblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGxldmVsRmluZFNwcmllQmFzZSBleHRlbmRzIE5vcm1hbExldmVsQmFzZSB7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TcHJpdGVGcmFtZSwgZGlzcGxheU5hbWU6IFwi5omA5pyJ562U5qGI55qE5Zu+54mHXCIgfSlcbiAgICBhbnN3ZXJTcHJpdGVzOiBjYy5TcHJpdGVGcmFtZVtdID0gW107XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLnrZTmoYjoioLngrlcIiB9KVxuICAgIGFuc3dlck5vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuTm9kZSwgZGlzcGxheU5hbWU6IFwi562U5qGIY29udGVudFwiIH0pXG4gICAgYW5zd2VyQ29udGVudDogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLmlL7lpKfoioLngrlcIiB9KVxuICAgIEFNUE5vZGU6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuaYr+WQpuWujOaIkOWQjumcgOimgeW9kuS9jVwiIH0pXG4gICAgaXNOZWVkUmVzdHVybjogYm9vbGVhbiA9IHRydWU7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiAn5rWu56m6Y29udGVudCd9KVxuICAgIGZsb2F0Q29udGVudDogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6IGNjLkVudW0oRURvd25UaW1lU3dpdGNoKSwgZGlzcGxheU5hbWU6ICfmmK/lkKblvIDlkK/lgJLorqHml7YnfSlcbiAgICBpc09wZW5Eb3duVGltZTogRURvd25UaW1lU3dpdGNoID0gRURvd25UaW1lU3dpdGNoLkNMT1NFO1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi5YCS6K6h5pe25pe26Ze0XCIsIHZpc2libGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmlzT3BlbkRvd25UaW1lID09IEVEb3duVGltZVN3aXRjaC5PUEVOO1xuICAgIH0gfSlcbiAgICBjb3VudERvd25UaW1lOiBudW1iZXIgPSAxMDtcblxuICAgIHByaXZhdGUgY291bnREb3duOiBib29sZWFuID0gdHJ1ZTtcbiAgICBwcml2YXRlIG5vd0NvdW50RG93blRpbWU6IG51bWJlciA9IDA7XG4gICAgLy9wcml2YXRlIGxhYl9jb3VudERvd246IGNjLkxhYmVsID0gbnVsbDtcblxuXG5cbiAgICBhc3luYyBJbml0KGluZm86IElOb3JtYWxMZXZlbFN0cnVjdCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBzdXBlci5Jbml0KGluZm8pO1xuICAgIH1cblxuICAgIG9uTG9hZCgpIHtcbiAgICAgICAgc3VwZXIub25Mb2FkKCk7XG4gICAgICAgIHRoaXMubm93Q291bnREb3duVGltZSA9IHRoaXMuY291bnREb3duVGltZTtcbiAgICAgICAgaWYgKHRoaXMuaXNPcGVuRG93blRpbWUgPT0gRURvd25UaW1lU3dpdGNoLk9QRU4pIHtcbiAgICAgICAgICAgIHRoaXMuY291bnREb3duID0gdHJ1ZTtcbiAgICAgICAgICAgIC8vIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImxhYl9jb3VudERvd25cIikuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIC8vIHRoaXMubGFiX2NvdW50RG93biA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImxhYl9jb3VudERvd25cIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHN0YXJ0KCkge1xuICAgICAgICBzdXBlci5zdGFydCgpO1xuICAgICAgICB0aGlzLmluaXQoKTtcbiAgICB9XG5cbiAgICBwYXVzZUdhbWUoKTogdm9pZCB7XG5cbiAgICB9XG4gICAgcmVzdW1lR2FtZSgpOiB2b2lkIHtcblxuICAgIH1cblxuICAgIFxuICAgIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIGlmICh0aGlzLmlzT3BlbkRvd25UaW1lID09IEVEb3duVGltZVN3aXRjaC5DTE9TRSkgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMuY291bnREb3duKSByZXR1cm47XG5cbiAgICAgICAgdGhpcy5ub3dDb3VudERvd25UaW1lIC09IGR0O1xuICAgICAgICB0aGlzLnNob3dDb3VudERvd25MYWIoKTtcbiAgICB9XG5cbiAgICBzaG93Q291bnREb3duTGFiKCkge1xuICAgICAgICAvLyBsZXQgdGltZSA9IE1hdGguY2VpbCh0aGlzLm5vd0NvdW50RG93blRpbWUpO1xuICAgICAgICAvLyB0aW1lID0gTWF0aC5tYXgoMCwgdGltZSk7XG5cbiAgICAgICAgLy8gaWYgKHRpbWUgPD0gMCkge1xuICAgICAgICAvLyAgICAgdGhpcy5jb3VudERvd24gPSBmYWxzZTtcbiAgICAgICAgLy8gfVxuXG4gICAgICAgIC8vIGlmICh0aW1lLnRvU3RyaW5nKCkgIT0gdGhpcy5sYWJfY291bnREb3duLnN0cmluZykge1xuICAgICAgICAvLyAgICAgdGhpcy5sYWJfY291bnREb3duLnN0cmluZyA9IGAke3RpbWV9YDtcblxuICAgICAgICAvLyAgICAgdGhpcy5sYWJfY291bnREb3duLmZvbnRTaXplID0gdGltZSA8PSA5ID8gNTAgOiA0MDtcbiAgICAgICAgLy8gICAgIHRoaXMubGFiX2NvdW50RG93bi5ub2RlLmNvbG9yID0gdGltZSA8PSA1ID8gY2MuQ29sb3IuUkVEIDogY2MuQ29sb3IuQkxBQ0s7XG5cbiAgICAgICAgLy8gICAgIGlmICh0aW1lIDw9IDUpIHtcbiAgICAgICAgLy8gICAgICAgICBjYy50d2Vlbih0aGlzLmxhYl9jb3VudERvd24ubm9kZSlcbiAgICAgICAgLy8gICAgICAgICAgICAgLnRvKDAuMywge3NjYWxlOiAxLjN9KVxuICAgICAgICAvLyAgICAgICAgICAgICAudG8oMC4zLCB7c2NhbGU6IDEuMH0pXG4gICAgICAgIC8vICAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgLy8gICAgICAgICAgICAgICAgIGlmICh0aW1lIDw9IDApIHtcbiAgICAgICAgLy8gICAgICAgICAgICAgICAgICAgICAvL+Wksei0pVxuICAgICAgICAvLyAgICAgICAgICAgICAgICAgICAgIHRoaXMuTG9zZSgpO1xuICAgICAgICAvLyAgICAgICAgICAgICAgICAgfVxuICAgICAgICAvLyAgICAgICAgICAgICB9KVxuICAgICAgICAvLyAgICAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuICAgIH1cblxuICAgIGRlY3JlYXNlTW9uZXkodGFnOiBudW1iZXIpIHtcbiAgICAgICAgXG4gICAgfVxuXG5cbiAgICB0b3VjaFNjZW5lKGU6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgbGV0IHBvczogY2MuVmVjMiA9IGUuZ2V0TG9jYXRpb24oKTtcbiAgICAgICAgcG9zID0gdGhpcy5ub2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHBvcyk7XG4gICAgICAgIC8vIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5tZCk7XG4gICAgICAgIC8vIG1haW5Sb290LlVJUm9vdC5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgLy8gbm9kZS5zZXRQb3NpdGlvbihwb3MpO1xuICAgICAgICAvLyBub2RlLmdldENvbXBvbmVudChjb21TcFNrZWxldG9uKS5wbGF5QW5pbWF0aW9uKFwiYW5pbWF0aW9uXCIpLnN0YXJ0KGZhbHNlKS5vbkNvbXBsZXRlKDEsICgpID0+IHtcbiAgICAgICAgLy8gICAgIG5vZGUucmVtb3ZlRnJvbVBhcmVudCgpO1xuICAgICAgICAvLyB9KTtcbiAgICB9XG5cbiAgICBhZGRPbmVBbnN3ZXIodGFnOiBudW1iZXIpIHtcbiAgICAgICAgbGV0IHNwcml0ZUZyYW1lID0gdGhpcy5hbnN3ZXJTcHJpdGVzW3RhZ107XG4gICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5hbnN3ZXJOb2RlKTtcbiAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKS5zcHJpdGVGcmFtZSA9IHNwcml0ZUZyYW1lO1xuICAgICAgICB0aGlzLmFuc3dlckNvbnRlbnQuYWRkQ2hpbGQobm9kZSk7XG4gICAgfVxuXG5cbiAgICBhZGRPbmVGbG9hdEFuc3dlcih0YWc6IG51bWJlciwgcG9zOiBjYy5WZWMyKSB7XG4gICAgICAgIFxuXG4gICAgfVxuXG4gICAgYWRkT25lRmxvYXRBbnN3ZXJCeU5vZGUodGFnOiBudW1iZXIsIG5vZGU6IGNjLk5vZGUpIHtcblxuICAgIH1cblxuXG4gICAgd2luQW5pKCkge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICBpZiAoIXRoaXMuaXNOZWVkUmVzdHVybikge1xuICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgbGV0IHNwZWVkOiBudW1iZXIgPSAyO1xuICAgICAgICAgICAgICAgIGxldCB0aW1lID0gTWF0aC5hYnModGhpcy5BTVBOb2RlLnNjYWxlIC0gMSkgLyBzcGVlZFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMuQU1QTm9kZSkudG8odGltZSwgeyBzY2FsZTogMSwgeDogMCwgeTogMCB9LCB7IGVhc2luZzogY2MuZWFzaW5nLmJhY2tJbiB9KS5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIH0pLnN0YXJ0KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgbG9zZUFuaSgpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPHZvaWQ+KHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICB9KVxuICAgIH1cblxuICAgIGluaXQoKSB7XG5cbiAgICB9XG5cbiAgICBwbGF5U291bmQobmFtZTogc3RyaW5nLCBvdmVyQ2I/OiAoKSA9PiB2b2lkKSB7XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcEFsbEVmZmVjdCgpO1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChuYW1lLCBvdmVyQ2IpO1xuICAgIH1cblxuICAgIGlzUGxheVNvdW5kOiBib29sZWFuID0gZmFsc2U7XG4gICAgY3VycmVudE9rTnVtOiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHsgZGlzcGxheU5hbWU6IFwi6ZyA6KaB562U5a+555qE5pWw6YePXCIgfSlcbiAgICBuZWVkQ291bnQ6IG51bWJlciA9IDA7XG5cbiAgICBAcHJvcGVydHkoe2Rpc3BsYXlOYW1lOiAn56ys5LiA5LiqYW5zd2Vy5Z2Q5qCHJ30pXG4gICAgZmlyc3RQb3MgPSBjYy52MigtMjk0LCA4OSk7XG5cbn1cbiJdfQ==