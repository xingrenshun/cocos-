
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1Item.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '589e1d8lDhC3rDN5tvInanv', 'LevelLianXian_1Item');
// scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1Item.ts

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
var gameEngine_1 = require("../../../../engines/gameEngine");
var MainRoot_1 = require("../../../../Game/MainRoot");
var LevelLianXian_1_1 = require("./LevelLianXian_1");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var NODEROTATION;
(function (NODEROTATION) {
    NODEROTATION[NODEROTATION["LEFT"] = 0] = "LEFT";
    NODEROTATION[NODEROTATION["RIGHT"] = 1] = "RIGHT";
})(NODEROTATION || (NODEROTATION = {}));
var LevelLianXian_1Item = /** @class */ (function (_super) {
    __extends(LevelLianXian_1Item, _super);
    function LevelLianXian_1Item() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**当前标签 */
        _this.currentNum = 0;
        /** 对应标签 */
        _this.tagNum = [];
        /** 音频时间 */
        _this.soundTimeLeft = 0;
        /** 毫秒 */
        _this.soundTimeRight = 0;
        _this.nodeRotation = NODEROTATION.LEFT;
        _this.clickIsPlaySound = true;
        _this.oldSoundTime = 0;
        _this.levelNode = null;
        /** level140脚本 */
        _this.level1Script = null;
        /** 是否不能选中 */
        _this.isBuNengSelect = false;
        /**是否在抖动的动画中 */
        _this.isTweenAni = false;
        _this.currentTime = 0;
        _this.startCount = false;
        _this.isStartSoundTime = false;
        _this.startTouchTime = 0;
        /** 触摸屏幕的初始位置 */
        _this.startTouchPos = cc.Vec2.ZERO;
        /** 当前颜色 */
        _this.currentColor = null;
        _this.soundAni = null;
        _this.blackSoundAni = null;
        _this.graySoundAni = null;
        _this.timeLabel = null;
        _this.lb = null;
        _this.currentWayPoint = null;
        _this.currentLianItem = null;
        _this.nowLianNum = -1;
        _this.itemBg = null;
        _this.sigleSound = "";
        return _this;
    }
    LevelLianXian_1Item_1 = LevelLianXian_1Item;
    LevelLianXian_1Item.prototype.onLoad = function () {
        this.blackSoundAni = this.node.getChildByName("soundAni").getComponent(cc.Animation);
        this.graySoundAni = this.node.getChildByName("soundAniGray").getComponent(cc.Animation);
        this.timeLabel = this.node.getChildByName("timeLabel").getComponent(cc.Label);
        this.itemBg = this.node.getChildByName("itemBg");
        this.lb = this.node.getChildByName("lb").getComponent(cc.Label);
        this.soundAni = this.blackSoundAni;
        this.addEvent();
        this.init();
    };
    LevelLianXian_1Item.prototype.changeAniNode = function (isGray) {
        var _this = this;
        this.soundAni = this.graySoundAni;
        var grayActive = this.graySoundAni.node.active;
        var blackActive = this.blackSoundAni.node.active;
        this.graySoundAni.node.active = blackActive;
        this.blackSoundAni.node.active = grayActive;
        if (isGray) {
            this.timeLabel.node.color = cc.Color.GRAY;
            this.lb.node.color = cc.Color.GRAY;
            MainRoot_1.default.LevelSystem.getOneTypeBundle(this.level1Script.getLevelInfo().levelType).load("kuang4", cc.SpriteFrame, function (err, asset) {
                if (err) {
                    console.log(err);
                    return;
                }
                _this.node.getChildByName("bg").getComponent(cc.Sprite).spriteFrame = asset;
            });
        }
        else {
            this.timeLabel.node.color = cc.Color.WHITE;
            this.lb.node.color = cc.Color.BLACK;
            MainRoot_1.default.LevelSystem.getOneTypeBundle(this.level1Script.getLevelInfo().levelType).load("kuang2", cc.SpriteFrame, function (err, asset) {
                if (err) {
                    console.log(err);
                    return;
                }
                _this.node.getChildByName("bg").getComponent(cc.Sprite).spriteFrame = asset;
            });
        }
    };
    LevelLianXian_1Item.prototype.update = function (dt) {
        if (this.isStartSoundTime) {
            this.currentTime -= dt;
            var num = this.currentTime.toFixed(1);
            this.node.getChildByName("timeLabel").getComponent(cc.Label).string = "" + num + "s";
            if (this.currentTime <= 0) {
                this.currentTime = this.oldSoundTime;
                this.isStartSoundTime = false;
                var num1 = this.currentTime.toFixed(1);
                this.node.getChildByName("timeLabel").getComponent(cc.Label).string = "" + num1 + "s";
                this.soundAni.play("soundAniIdle");
                this.level1Script.isPlaySoundNode = null;
                this.level1Script.isPlaySound = false;
            }
        }
    };
    LevelLianXian_1Item.prototype.init = function () {
        this.level1Script = this.levelNode.getComponent(LevelLianXian_1_1.default);
        this.currentTime = this.soundTimeLeft + (this.soundTimeRight / 10);
        var soundTimeNum = this.currentTime.toFixed(1);
        this.node.getChildByName("timeLabel").getComponent(cc.Label).string = "" + soundTimeNum + "s";
        this.oldSoundTime = this.currentTime;
    };
    LevelLianXian_1Item.prototype.stopSoundAni = function () {
        if (this.level1Script.isPlaySoundNode)
            this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).soundAni.play("soundAniIdle");
        this.isStartSoundTime = false;
    };
    LevelLianXian_1Item.prototype.addEvent = function () {
        this.node.on(cc.Node.EventType.TOUCH_START, this.moveComponentStart, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.moveComponentMove, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this.moveComponentEnd, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.moveComponentCancel, this);
    };
    LevelLianXian_1Item.prototype.removeEvent = function () {
        this.node.off(cc.Node.EventType.TOUCH_START, this.moveComponentStart, this);
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this.moveComponentMove, this);
        this.node.off(cc.Node.EventType.TOUCH_END, this.moveComponentEnd, this);
        this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.moveComponentCancel, this);
    };
    /** 播放音频的动画 */
    LevelLianXian_1Item.prototype.playSoundAnimation = function () {
        return __awaiter(this, void 0, void 0, function () {
            var path, num2_1, num2, path;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.level1Script.sounds[this.currentNum - 1] || this.level1Script.sounds[this.currentNum - 1] == "" || !this.clickIsPlaySound) {
                            return [2 /*return*/];
                        }
                        if (!this.level1Script.itemVaildIsClick && this.isBuNengSelect)
                            return [2 /*return*/];
                        if (!!this.level1Script.isPlaySoundNode) return [3 /*break*/, 2];
                        this.isStartSoundTime = true;
                        path = this.level1Script.levelName + "/" + this.level1Script.sounds[this.currentNum - 1];
                        gameEngine_1.managers().soundMgr.stopAllSound();
                        return [4 /*yield*/, gameEngine_1.managers().soundMgr.playSound(path).then(function (id) {
                                _this.level1Script.soundId = id;
                            })];
                    case 1:
                        _a.sent(); // 播放对应音效
                        this.level1Script.isPlaySoundNode = this.node;
                        this.soundAni.play("soundAniPlay");
                        return [3 /*break*/, 3];
                    case 2:
                        if (this.level1Script.isPlaySoundNode) {
                            gameEngine_1.managers().soundMgr.stopAllSound();
                            if (this.level1Script.isPlaySoundNode.uuid == this.node.uuid) {
                                this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).isStartSoundTime = false;
                                this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).currentTime = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).oldSoundTime;
                                num2_1 = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).currentTime.toFixed(1);
                                this.level1Script.isPlaySoundNode.getChildByName("timeLabel").getComponent(cc.Label).string = "" + num2_1 + "s";
                                this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).soundAni.play("soundAniIdle");
                                this.level1Script.isPlaySoundNode = null;
                                return [2 /*return*/];
                            }
                            this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).isStartSoundTime = false;
                            this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).currentTime = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).oldSoundTime;
                            num2 = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).currentTime.toFixed(1);
                            this.level1Script.isPlaySoundNode.getChildByName("timeLabel").getComponent(cc.Label).string = "" + num2 + "s";
                            this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).soundAni.play("soundAniIdle");
                            this.isStartSoundTime = true;
                            path = this.level1Script.levelName + "/" + this.level1Script.sounds[this.currentNum - 1];
                            gameEngine_1.managers().soundMgr.playSound(path); // 播放对应音效
                            this.level1Script.isPlaySoundNode = this.node;
                            this.soundAni.play("soundAniPlay");
                        }
                        _a.label = 3;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    LevelLianXian_1Item.prototype.moveComponentStart = function (touchEvent) {
        if (!this.level1Script.canTouch)
            return;
        this.level1Script.redrawAllPointPath();
        if (!this.level1Script.isPlaySound) {
            // touchEvent.stopPropagation();
            if (!this.level1Script.isStartTime)
                this.level1Script.isStartTime = true;
            // if (this.level1Script.currentSelectNode == null && !this.isBuNengSelect) {
            if (this.level1Script.currentSelectNode == null) {
                if (!this.level1Script.itemVaildIsClick && this.isBuNengSelect) {
                    return;
                }
                this.level1Script.currentSelectNode = this.node;
                this.startTouchPos = touchEvent.getLocation();
                this.currentColors();
            }
        }
        this.node.scale = 1.1;
    };
    LevelLianXian_1Item.prototype.moveComponentMove = function (touchEvent) {
        var _a;
        if (!this.level1Script.canTouch)
            return;
        if (!this.level1Script.isPlaySound) {
            touchEvent.stopPropagation();
            if (this.level1Script.currentSelectNode != null) {
                var touchPos = touchEvent.getLocation();
                var distance = Math.sqrt((touchPos.y - this.startTouchPos.y) * (touchPos.y - this.startTouchPos.y) + (touchPos.x - this.startTouchPos.x) * (touchPos.x - this.startTouchPos.x));
                var nextPos = this.node.parent.convertToNodeSpaceAR(touchPos);
                var pos = this.getNodePos(this.level1Script.currentSelectNode);
                if (!this.currentColor) {
                    this.currentColors();
                }
                if (this.level1Script.cishuNum == 1 && distance >= 10) {
                    this.level1Script.ctx1.strokeColor = this.currentColor;
                    this.level1Script.ctx1.moveTo(pos.x, pos.y);
                    this.level1Script.ctx1.lineTo(nextPos.x, nextPos.y);
                    this.level1Script.ctx1.stroke();
                    this.level1Script.cishuNum++;
                    gameEngine_1.managers().soundMgr.playSound('mainSound/clickWord'); // 点击音效
                }
                else if (this.level1Script.cishuNum != 1 && distance >= 10) {
                    this.level1Script.ctx1.clear();
                    this.level1Script.ctx1.strokeColor = this.currentColor;
                    this.level1Script.ctx1.moveTo(pos.x, pos.y);
                    this.level1Script.ctx1.lineTo(nextPos.x, nextPos.y);
                    this.level1Script.ctx1.stroke();
                    var tag = this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1).tagNum;
                    var nodeType = this.nodeRotation;
                    var pNode = null;
                    switch (nodeType) {
                        case NODEROTATION.LEFT: {
                            pNode = this.level1Script.rightNode;
                            break;
                        }
                        case NODEROTATION.RIGHT: {
                            pNode = this.level1Script.leftNode;
                            break;
                        }
                    }
                    var pcNodes = pNode.children;
                    var _loop_1 = function (i) {
                        var cNode = pcNodes[i];
                        var cns = cNode.getComponent(LevelLianXian_1Item_1);
                        var bound = cNode.getBoundingBoxToWorld();
                        // if(bound.contains(touchEvent.getLocation())&&!cns.isBuNengSelect&&!cns.isTweenAni){
                        if (bound.contains(touchEvent.getLocation()) && !cns.isTweenAni && (cNode.getComponent(LevelLianXian_1Item_1).currentNum != this_1.nowLianNum)) {
                            if (cns.isBuNengSelect && !this_1.level1Script.itemVaildIsClick)
                                return "continue";
                            cns.isTweenAni = true;
                            this_1.level1Script.afterSelectNode = cNode;
                            gameEngine_1.managers().soundMgr.playSound('mainSound/clickWord');
                            cNode.scale = 1.1;
                            this_1.level1Script.redrawAllPointPath();
                            // cc.tween(cNode).to(0.1, { scale: 1.1 }).start();
                            this_1.scheduleOnce(function () {
                                cns.isTweenAni = false;
                            }, 0.4);
                            // break;
                        }
                        else if (!bound.contains(touchEvent.getLocation())) {
                            cNode.scale = 1;
                            this_1.level1Script.redrawAllPointPath();
                            cns.isTweenAni = false;
                            if (this_1.level1Script.afterSelectNode && ((_a = this_1.level1Script.afterSelectNode) === null || _a === void 0 ? void 0 : _a.uuid) == cns.node.uuid) {
                                this_1.level1Script.afterSelectNode = null;
                            }
                        }
                    };
                    var this_1 = this;
                    for (var i = 0; i < pcNodes.length; i++) {
                        _loop_1(i);
                    }
                }
            }
        }
        else {
            this.level1Script.ctx1.clear();
        }
    };
    LevelLianXian_1Item.prototype.moveComponentEnd = function (touchEvent) {
        if (!this.level1Script.canTouch)
            return;
        gameEngine_1.default.getManagers().soundMgr.playSound("mainSound/clickWord");
        var bound = this.node.getBoundingBoxToWorld();
        touchEvent.stopPropagation();
        if (!this.level1Script.itemVaildIsClick && this.isBuNengSelect) {
            return;
        }
        // console.log(this.isStartSoundTime,">>>>>>>>怎么回事>>>>>>>>>>")
        if (this.level1Script.currentSelectNode) {
            // 判断是否是同一个类型的节点
            var ns = this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1);
            if (ns.nodeRotation == this.nodeRotation) {
                // 切换节点
                this.level1Script.currentSelectNode = this.node;
            }
            else {
                this.level1Script.afterSelectNode = this.node;
                this.moveComponentCancel(touchEvent);
                return;
            }
        }
        if (!this.isStartSoundTime) {
            if (bound.contains(touchEvent.getLocation())) {
                // this.level1Script.stopSound();
                // console.log(">>>>>>>>>>")
                this.playSoundAnimation();
            }
        }
        else {
            this.level1Script.stopSound();
            this.stopSoundAni();
            this.level1Script.isPlaySound = false;
        }
        // if(this.level1Script.currentSelectNode)
        // this.level1Script.currentSelectNode.scale = 1;
        // this.level1Script.redrawAllPointPath();
        // this.level1Script.currentSelectNode = null;
        // this.level1Script.ctx1.clear();
        // this.level1Script.cishuNum = 1;
        // let nodeType= this.nodeRotation;
        // let pNode:cc.Node = null;
        // switch(nodeType){
        //     case NODEROTATION.LEFT:{
        //             pNode = this.level1Script.rightNode;
        //         break;
        //     }
        //     case NODEROTATION.RIGHT:{
        //             pNode = this.level1Script.leftNode;
        //         break;
        //     }
        // }
        // let pcNodes = pNode.children;
        // for(let i=0;i<pcNodes.length;i++){
        //     let cNode = pcNodes[i];
        //     let cns = cNode.getComponent(LevelLianXian_1Item);
        //     cns.isTweenAni = false;
        // }
    };
    LevelLianXian_1Item.prototype.bingoAni = function (tag, index, isLeft) {
        this.level1Script.binGoAni(tag, index, isLeft);
    };
    LevelLianXian_1Item.prototype.moveComponentCancel = function (touchEvent) {
        var _this = this;
        var _a;
        if (!this.level1Script.canTouch)
            return;
        if (!this.level1Script.isPlaySound && this.level1Script.currentSelectNode) {
            // this.level1Script.leftNode.children.forEach((n:cc.Node)=>{
            //     n.scale = 1;
            // });
            // this.level1Script.rightNode.children.forEach((n:cc.Node)=>{
            //     n.scale = 1;
            // });
            this.level1Script.currentSelectNode.scale = 1;
            this.level1Script.redrawAllPointPath();
            var tag = this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1).tagNum;
            var currentNum = (_a = this.level1Script.afterSelectNode) === null || _a === void 0 ? void 0 : _a.getComponent(LevelLianXian_1Item_1).currentNum;
            if (this.level1Script.afterSelectNode && tag.includes(currentNum) && this.level1Script.afterSelectNode && (this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1).currentNum != this.nowLianNum || this.currentNum == -1)) {
                this.level1Script.afterSelectNode.scale = 1;
                this.level1Script.redrawAllPointPath();
                this.bingo(this.getNodePos(this.level1Script.currentSelectNode), this.getNodePos(this.level1Script.afterSelectNode), this.currentColor, this.level1Script.afterSelectNode);
                var index = tag.indexOf(currentNum);
                this.bingoAni(currentNum, index);
                this.changeAniNode(true);
                this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1).changeAniNode(true);
                // this.le
                var path = this.level1Script.levelName + "/" + this.level1Script.sounds[currentNum - 1];
                this.level1Script.isAllCheckDone();
                if (this.level1Script.sounds[currentNum - 1] && this.level1Script.sounds[currentNum - 1] != "") {
                    gameEngine_1.managers().soundMgr.playSound(path, function () {
                        _this.level1Script.checkWin();
                    });
                }
                else {
                    if (this.sigleSound == "" || this.sigleSound == null) {
                        this.level1Script.checkWin();
                    }
                }
                if (this.sigleSound != "") {
                    gameEngine_1.managers().soundMgr.stopAllSound();
                    path = this.level1Script.levelName + "/" + this.sigleSound;
                    gameEngine_1.managers().soundMgr.playSound(path, function () {
                        _this.level1Script.checkWin();
                    });
                }
                else {
                    if (this.level1Script.sounds[currentNum - 1] == null || this.level1Script.sounds[currentNum - 1] == "") {
                        this.level1Script.checkWin();
                    }
                }
                if ((this.level1Script.sounds[currentNum - 1] == null || this.level1Script.sounds[currentNum - 1] == "") && (this.level1Script.sounds[currentNum - 1] && this.level1Script.sounds[currentNum - 1] != "")) {
                    this.level1Script.checkWin();
                }
                /** 答对之后，停止音效 */
                if (this.level1Script.isPlaySoundNode) {
                    gameEngine_1.managers().soundMgr.stopAllSound();
                    this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).isStartSoundTime = false;
                    this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).currentTime = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).oldSoundTime;
                    var num2 = this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).currentTime.toFixed(1);
                    this.level1Script.isPlaySoundNode.getChildByName("timeLabel").getComponent(cc.Label).string = "" + num2 + "s";
                    this.level1Script.isPlaySoundNode.getComponent(LevelLianXian_1Item_1).soundAni.play("soundAniIdle");
                }
                this.level1Script.isPlaySound = false;
                this.level1Script.isPlaySoundNode = null;
                this.level1Script.currentSelectNode.getComponent(LevelLianXian_1Item_1).isBuNengSelect = true;
                this.level1Script.currentSelectNode = null;
                this.level1Script.afterSelectNode.scale = 1;
                this.level1Script.redrawAllPointPath();
                this.level1Script.afterSelectNode = null;
                return;
            }
            else if (this.level1Script.afterSelectNode) {
                this.level1Script.errorSubTime();
                gameEngine_1.managers().soundMgr.playSound('mainSound/error'); // 错误音效
                this.level1Script.currentSelectNode = null;
                this.level1Script.afterSelectNode.scale = 1;
                this.level1Script.redrawAllPointPath();
                this.level1Script.afterSelectNode = null;
                this.level1Script.ctx1.clear();
                this.level1Script.cishuNum = 1;
                return;
            }
            else {
                this.level1Script.currentSelectNode = null;
                this.level1Script.ctx1.clear();
                this.level1Script.cishuNum = 1;
                return;
            }
        }
    };
    LevelLianXian_1Item.prototype.onDestroy = function () {
        this.removeEvent();
    };
    LevelLianXian_1Item.prototype.bingo = function (moveTo, lineTo, colors, otherNode) {
        gameEngine_1.managers().soundMgr.playSound('mainSound/hcy1'); // 答对的音效
        var meCurrentItem = this.currentLianItem;
        if (meCurrentItem) {
            var meotherItem = meCurrentItem.currentLianItem;
            var mecurrentWayPoint = meCurrentItem.currentWayPoint;
            this.currentLianItem = null;
            this.nowLianNum = -1;
            meCurrentItem.nowLianNum = -1;
            meotherItem.currentLianItem = null;
            this.level1Script.removeOnePointPath(mecurrentWayPoint);
            this.currentWayPoint = null;
            meotherItem.currentWayPoint = null;
            this.level1Script.currentYesNum--;
            this.changeAniNode(false);
            meCurrentItem.changeAniNode(false);
            if (meCurrentItem.currentLianItem) {
                var t = meCurrentItem.currentLianItem;
                var meotherItem2 = t.currentLianItem;
                var mecurrentWayPoint2 = t.currentWayPoint;
                meCurrentItem.currentLianItem = null;
                if (meotherItem2 && meotherItem2.nowLianNum) {
                    meotherItem2.nowLianNum = -1;
                }
                t.nowLianNum = -1;
                if (meotherItem2 && meotherItem2.currentLianItem) {
                    meotherItem2.currentLianItem = null;
                }
                this.level1Script.removeOnePointPath(mecurrentWayPoint2);
                t.currentWayPoint = null;
                if (meotherItem2 && meotherItem2.currentWayPoint) {
                    meotherItem2.currentWayPoint = null;
                }
                // this.level1Script.currentYesNum --;
                this.changeAniNode(false);
                t.changeAniNode(false);
            }
        }
        if (otherNode.uuid == this.node.uuid) {
            if (this.node.uuid == this.level1Script.currentSelectNode.uuid) {
                otherNode = this.level1Script.afterSelectNode;
            }
            else {
                otherNode = this.level1Script.currentSelectNode;
            }
        }
        if (otherNode) {
            var os = otherNode.getComponent(LevelLianXian_1Item_1);
            var oCurrentItem = os.currentLianItem;
            if (oCurrentItem) {
                os.nowLianNum = -1;
                oCurrentItem.nowLianNum = -1;
                oCurrentItem.currentLianItem = null;
                os.currentLianItem = null;
                this.level1Script.removeOnePointPath(oCurrentItem.currentWayPoint);
                os.currentWayPoint = null;
                oCurrentItem.currentWayPoint = null;
                this.level1Script.currentYesNum--;
                os.changeAniNode(false);
                oCurrentItem.changeAniNode(false);
            }
        }
        this.level1Script.afterSelectNode.getComponent(LevelLianXian_1Item_1).isBuNengSelect = true;
        this.level1Script.ctx1.clear();
        // let ctx = this.level1Script.DrawingBoard1.getComponent(cc.Graphics);
        // ctx.strokeColor = colors;
        // ctx.moveTo(moveTo.x, moveTo.y);
        // ctx.lineTo(lineTo.x, lineTo.y);
        // ctx.stroke();
        var oneWayPoint = {
            startNode: this.node,
            endNode: otherNode,
            color: colors
        };
        this.currentWayPoint = oneWayPoint;
        this.level1Script.addOnePointPath(oneWayPoint);
        this.currentLianItem = otherNode.getComponent(LevelLianXian_1Item_1);
        otherNode.getComponent(LevelLianXian_1Item_1).currentLianItem = this;
        otherNode.getComponent(LevelLianXian_1Item_1).currentWayPoint = oneWayPoint;
        this.nowLianNum = otherNode.getComponent(LevelLianXian_1Item_1).currentNum;
        otherNode.getComponent(LevelLianXian_1Item_1).nowLianNum = this.currentNum;
        this.level1Script.redrawAllPointPath();
        this.level1Script.currentYesNum++;
        this.level1Script.cishuNum = 1;
    };
    LevelLianXian_1Item.prototype.getNodePos = function (node) {
        var ns = node.getComponent(LevelLianXian_1Item_1);
        switch (ns.nodeRotation) {
            case NODEROTATION.LEFT: {
                var bg = node.getChildByName("bg");
                return cc.v2(node.x + bg.width / 2 * node.scale, node.y);
            }
            case NODEROTATION.RIGHT: {
                var bg = node.getChildByName("bg");
                return cc.v2(node.x - bg.width / 2 * node.scale, node.y);
                break;
            }
        }
    };
    LevelLianXian_1Item.prototype.currentColors = function () {
        var _a;
        var tagNums = (_a = this.level1Script.currentSelectNode) === null || _a === void 0 ? void 0 : _a.getComponent(LevelLianXian_1Item_1).currentNum;
        this.currentColor = cc.color(195, 215, 242);
        while (tagNums) {
            if (tagNums == 1) {
                this.currentColor = cc.color(195, 215, 242);
                return;
            }
            if (tagNums == 2) {
                this.currentColor = cc.color(246, 207, 128);
                return;
            }
            if (tagNums == 3) {
                this.currentColor = cc.color(223, 221, 108);
                return;
            }
            if (tagNums == 4) {
                this.currentColor = cc.color(248, 134, 170);
                return;
            }
            if (tagNums == 5) {
                this.currentColor = cc.color(253, 140, 100);
                return;
            }
            if (tagNums == 6) {
                this.currentColor = cc.color(154, 219, 197);
                return;
            }
            if (tagNums == 7) {
                this.currentColor = cc.color(86, 203, 249);
                return;
            }
            if (tagNums == 8) {
                this.currentColor = cc.color(211, 89, 126);
                return;
            }
            if (tagNums == 9) {
                this.currentColor = cc.color(147, 183, 177);
                return;
            }
            if (tagNums == 10) {
                this.currentColor = cc.color(119, 140, 207);
                return;
            }
            if (tagNums == 11) {
                this.currentColor = cc.color(67, 26, 9);
                return;
            }
            if (tagNums == 12) {
                this.currentColor = cc.color(195, 215, 242);
                return;
            }
            if (tagNums == 13) {
                this.currentColor = cc.color(246, 207, 128);
                return;
            }
            if (tagNums == 14) {
                this.currentColor = cc.color(223, 221, 108);
                return;
            }
            if (tagNums == 15) {
                this.currentColor = cc.color(248, 134, 170);
                return;
            }
            if (tagNums == 16) {
                this.currentColor = cc.color(253, 140, 100);
                return;
            }
            if (tagNums == 17) {
                this.currentColor = cc.color(154, 219, 197);
                return;
            }
            if (tagNums == 18) {
                this.currentColor = cc.color(86, 203, 249);
                return;
            }
            if (tagNums == 19) {
                this.currentColor = cc.color(211, 89, 126);
                return;
            }
            if (tagNums == 20) {
                this.currentColor = cc.color(147, 183, 177);
                return;
            }
            if (tagNums == 21) {
                this.currentColor = cc.color(119, 140, 207);
                return;
            }
            if (tagNums == 22) {
                this.currentColor = cc.color(67, 26, 9);
                return;
            }
            if (tagNums == 23) {
                this.currentColor = cc.color(195, 215, 242);
                return;
            }
            if (tagNums == 24) {
                this.currentColor = cc.color(246, 207, 128);
                return;
            }
            if (tagNums == 25) {
                this.currentColor = cc.color(223, 221, 108);
                return;
            }
            if (tagNums == 26) {
                this.currentColor = cc.color(248, 134, 170);
                return;
            }
        }
    };
    var LevelLianXian_1Item_1;
    __decorate([
        property({ type: cc.Integer, displayName: "当前item标签" })
    ], LevelLianXian_1Item.prototype, "currentNum", void 0);
    __decorate([
        property({ type: cc.Integer, displayName: "对应标签" })
    ], LevelLianXian_1Item.prototype, "tagNum", void 0);
    __decorate([
        property({ type: cc.Integer, displayName: "音频时间/秒" })
    ], LevelLianXian_1Item.prototype, "soundTimeLeft", void 0);
    __decorate([
        property({ type: cc.Integer, displayName: "音频时间/毫秒" })
    ], LevelLianXian_1Item.prototype, "soundTimeRight", void 0);
    __decorate([
        property({ type: cc.Enum(NODEROTATION) })
    ], LevelLianXian_1Item.prototype, "nodeRotation", void 0);
    __decorate([
        property({ displayName: "点击是否播放音效" })
    ], LevelLianXian_1Item.prototype, "clickIsPlaySound", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "关卡脚本" })
    ], LevelLianXian_1Item.prototype, "levelNode", void 0);
    __decorate([
        property()
    ], LevelLianXian_1Item.prototype, "sigleSound", void 0);
    LevelLianXian_1Item = LevelLianXian_1Item_1 = __decorate([
        ccclass
    ], LevelLianXian_1Item);
    return LevelLianXian_1Item;
}(cc.Component));
exports.default = LevelLianXian_1Item;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsTGlhblhpYW5cXGJhc2VcXExldmVsTGlhblhpYW5fMUl0ZW0udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0EsNkRBQWdFO0FBQ2hFLHNEQUFpRDtBQUVqRCxxREFBc0U7QUFFaEUsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFFMUMsSUFBSyxZQUdKO0FBSEQsV0FBSyxZQUFZO0lBQ2IsK0NBQUksQ0FBQTtJQUNKLGlEQUFLLENBQUE7QUFDVCxDQUFDLEVBSEksWUFBWSxLQUFaLFlBQVksUUFHaEI7QUFHRDtJQUFpRCx1Q0FBWTtJQUE3RDtRQUFBLHFFQTZvQkM7UUEzb0JHLFVBQVU7UUFFVixnQkFBVSxHQUFVLENBQUMsQ0FBQztRQUN0QixXQUFXO1FBRVgsWUFBTSxHQUFhLEVBQUUsQ0FBQztRQUN0QixXQUFXO1FBRVgsbUJBQWEsR0FBVyxDQUFDLENBQUM7UUFDMUIsU0FBUztRQUVULG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBRzNCLGtCQUFZLEdBQWdCLFlBQVksQ0FBQyxJQUFJLENBQUM7UUFHOUMsc0JBQWdCLEdBQVcsSUFBSSxDQUFDO1FBRWhDLGtCQUFZLEdBQVcsQ0FBQyxDQUFDO1FBR3pCLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFFekIsaUJBQWlCO1FBQ2pCLGtCQUFZLEdBQW9CLElBQUksQ0FBQztRQUNyQyxhQUFhO1FBQ2Isb0JBQWMsR0FBWSxLQUFLLENBQUM7UUFDaEMsZUFBZTtRQUNmLGdCQUFVLEdBQVcsS0FBSyxDQUFDO1FBRTNCLGlCQUFXLEdBQVUsQ0FBQyxDQUFDO1FBRXZCLGdCQUFVLEdBQVksS0FBSyxDQUFDO1FBRTVCLHNCQUFnQixHQUFZLEtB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LG1CQUFtQixDQTZvQnZDO0lBQUQsMEJBQUM7Q0E3b0JELEFBNm9CQyxDQTdvQmdELEVBQUUsQ0FBQyxTQUFTLEdBNm9CNUQ7a0JBN29Cb0IsbUJBQW1CIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGNvbVNwU2tlbGV0b24gZnJvbSBcIi4uLy4uLy4uLy4uL2VuZ2luZXMvY29tcG9uZW50cy9jb21TcFNrZWxldG9uXCI7XG5pbXBvcnQgTzFIRCwgeyBtYW5hZ2VycyB9IGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuaW1wb3J0IEluR2FtZVBhZ2UgZnJvbSBcIi4uLy4uLy4uLy4uL0dhbWUvUGFnZS9JbkdhbWVQYWdlXCI7XG5pbXBvcnQgTGV2ZWxMaWFuWGlhbl8xLCB7IExpYW5YaWFuV2F5UG9pbnQgfSBmcm9tIFwiLi9MZXZlbExpYW5YaWFuXzFcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbmVudW0gTk9ERVJPVEFUSU9Oe1xuICAgIExFRlQsXG4gICAgUklHSFRcbn1cblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsTGlhblhpYW5fMUl0ZW0gZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgLyoq5b2T5YmN5qCH562+ICovXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkludGVnZXIsZGlzcGxheU5hbWU6XCLlvZPliY1pdGVt5qCH562+XCJ9KVxuICAgIGN1cnJlbnROdW06bnVtYmVyID0gMDtcbiAgICAvKiog5a+55bqU5qCH562+ICovXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkludGVnZXIsZGlzcGxheU5hbWU6IFwi5a+55bqU5qCH562+XCIgfSlcbiAgICB0YWdOdW06IG51bWJlcltdID0gW107XG4gICAgLyoqIOmfs+mikeaXtumXtCAqL1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkludGVnZXIsIGRpc3BsYXlOYW1lOiBcIumfs+mikeaXtumXtC/np5JcIiB9KVxuICAgIHNvdW5kVGltZUxlZnQ6IG51bWJlciA9IDA7XG4gICAgLyoqIOavq+enkiAqL1xuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLkludGVnZXIsIGRpc3BsYXlOYW1lOiBcIumfs+mikeaXtumXtC/mr6vnp5JcIiB9KVxuICAgIHNvdW5kVGltZVJpZ2h0OiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkVudW0oTk9ERVJPVEFUSU9OKX0pXG4gICAgbm9kZVJvdGF0aW9uOk5PREVST1RBVElPTiA9IE5PREVST1RBVElPTi5MRUZUO1xuXG4gICAgQHByb3BlcnR5KHtkaXNwbGF5TmFtZTpcIueCueWHu+aYr+WQpuaSreaUvumfs+aViFwifSlcbiAgICBjbGlja0lzUGxheVNvdW5kOmJvb2xlYW4gPSB0cnVlO1xuXG4gICAgb2xkU291bmRUaW1lOiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCLlhbPljaHohJrmnKxcIn0pXG4gICAgbGV2ZWxOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgLyoqIGxldmVsMTQw6ISa5pysICovXG4gICAgbGV2ZWwxU2NyaXB0OiBMZXZlbExpYW5YaWFuXzEgPSBudWxsO1xuICAgIC8qKiDmmK/lkKbkuI3og73pgInkuK0gKi9cbiAgICBpc0J1TmVuZ1NlbGVjdDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIC8qKuaYr+WQpuWcqOaKluWKqOeahOWKqOeUu+S4rSAqL1xuICAgIGlzVHdlZW5Bbmk6Ym9vbGVhbiA9IGZhbHNlO1xuXG4gICAgY3VycmVudFRpbWU6bnVtYmVyID0gMDtcblxuICAgIHN0YXJ0Q291bnQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIGlzU3RhcnRTb3VuZFRpbWU6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAgIHN0YXJ0VG91Y2hUaW1lOiBudW1iZXIgPSAwO1xuICAgIC8qKiDop6bmkbjlsY/luZXnmoTliJ3lp4vkvY3nva4gKi9cbiAgICBzdGFydFRvdWNoUG9zOiBjYy5WZWMyID0gY2MuVmVjMi5aRVJPO1xuICAgIC8qKiDlvZPliY3popzoibIgKi9cbiAgICBjdXJyZW50Q29sb3IgPSBudWxsO1xuXG4gICAgc291bmRBbmk6Y2MuQW5pbWF0aW9uID0gbnVsbDtcbiAgICBibGFja1NvdW5kQW5pOmNjLkFuaW1hdGlvbiA9IG51bGw7XG4gICAgZ3JheVNvdW5kQW5pOmNjLkFuaW1hdGlvbiA9IG51bGw7XG5cbiAgICB0aW1lTGFiZWw6Y2MuTGFiZWwgPSBudWxsO1xuICAgIGxiOmNjLkxhYmVsID0gbnVsbDtcblxuICAgIGN1cnJlbnRXYXlQb2ludDpMaWFuWGlhbldheVBvaW50ID0gbnVsbDtcblxuICAgIGN1cnJlbnRMaWFuSXRlbTpMZXZlbExpYW5YaWFuXzFJdGVtID0gbnVsbDtcblxuICAgIG5vd0xpYW5OdW06bnVtYmVyID0gLTE7XG5cbiAgICBpdGVtQmc6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIHRoaXMuYmxhY2tTb3VuZEFuaSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcInNvdW5kQW5pXCIpLmdldENvbXBvbmVudChjYy5BbmltYXRpb24pO1xuICAgICAgICB0aGlzLmdyYXlTb3VuZEFuaSA9IHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcInNvdW5kQW5pR3JheVwiKS5nZXRDb21wb25lbnQoY2MuQW5pbWF0aW9uKTtcbiAgICAgICAgdGhpcy50aW1lTGFiZWwgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJ0aW1lTGFiZWxcIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKTtcbiAgICAgICAgdGhpcy5pdGVtQmcgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJpdGVtQmdcIik7XG4gICAgICAgIHRoaXMubGIgPSB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJsYlwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICB0aGlzLnNvdW5kQW5pID0gdGhpcy5ibGFja1NvdW5kQW5pO1xuICAgICAgICB0aGlzLmFkZEV2ZW50KCk7XG4gICAgICAgIHRoaXMuaW5pdCgpO1xuICAgIH1cblxuICAgIGNoYW5nZUFuaU5vZGUoaXNHcmF5OmJvb2xlYW4pe1xuICAgICAgICB0aGlzLnNvdW5kQW5pID0gdGhpcy5ncmF5U291bmRBbmk7XG4gICAgICAgIGxldCBncmF5QWN0aXZlID0gdGhpcy5ncmF5U291bmRBbmkubm9kZS5hY3RpdmU7XG4gICAgICAgIGxldCBibGFja0FjdGl2ZSA9IHRoaXMuYmxhY2tTb3VuZEFuaS5ub2RlLmFjdGl2ZTtcbiAgICAgICAgdGhpcy5ncmF5U291bmRBbmkubm9kZS5hY3RpdmUgPSBibGFja0FjdGl2ZTtcbiAgICAgICAgdGhpcy5ibGFja1NvdW5kQW5pLm5vZGUuYWN0aXZlID0gZ3JheUFjdGl2ZTtcbiAgICAgICAgaWYoaXNHcmF5KXtcbiAgICAgICAgICAgIHRoaXMudGltZUxhYmVsLm5vZGUuY29sb3IgPSBjYy5Db2xvci5HUkFZO1xuICAgICAgICAgICAgdGhpcy5sYi5ub2RlLmNvbG9yID0gY2MuQ29sb3IuR1JBWTtcbiAgICAgICAgICAgIG1haW5Sb290LkxldmVsU3lzdGVtLmdldE9uZVR5cGVCdW5kbGUodGhpcy5sZXZlbDFTY3JpcHQuZ2V0TGV2ZWxJbmZvKCkubGV2ZWxUeXBlKS5sb2FkKFwia3Vhbmc0XCIsY2MuU3ByaXRlRnJhbWUsKGVycixhc3NldDpjYy5TcHJpdGVGcmFtZSk9PntcbiAgICAgICAgICAgICAgICBpZihlcnIpe1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhlcnIpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcImJnXCIpLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gYXNzZXQ7XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIHRoaXMudGltZUxhYmVsLm5vZGUuY29sb3IgPSBjYy5Db2xvci5XSElURTtcbiAgICAgICAgICAgIHRoaXMubGIubm9kZS5jb2xvciA9IGNjLkNvbG9yLkJMQUNLO1xuICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uZ2V0T25lVHlwZUJ1bmRsZSh0aGlzLmxldmVsMVNjcmlwdC5nZXRMZXZlbEluZm8oKS5sZXZlbFR5cGUpLmxvYWQoXCJrdWFuZzJcIixjYy5TcHJpdGVGcmFtZSwoZXJyLGFzc2V0OmNjLlNwcml0ZUZyYW1lKT0+e1xuICAgICAgICAgICAgICAgIGlmKGVycil7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGVycik7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwiYmdcIikuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBhc3NldDtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICB9XG5cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKSB7XG4gICAgICAgIGlmICh0aGlzLmlzU3RhcnRTb3VuZFRpbWUpIHtcbiAgICAgICAgICAgIHRoaXMuY3VycmVudFRpbWUgLT0gZHQ7XG4gICAgICAgICAgICBsZXQgbnVtID0gdGhpcy5jdXJyZW50VGltZS50b0ZpeGVkKDEpO1xuICAgICAgICAgICAgdGhpcy5ub2RlLmdldENoaWxkQnlOYW1lKFwidGltZUxhYmVsXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gXCJcIiArIG51bSArIFwic1wiO1xuICAgICAgICAgICAgaWYgKHRoaXMuY3VycmVudFRpbWUgPD0gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudFRpbWUgPSB0aGlzLm9sZFNvdW5kVGltZTtcbiAgICAgICAgICAgICAgICB0aGlzLmlzU3RhcnRTb3VuZFRpbWUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICBsZXQgbnVtMSA9IHRoaXMuY3VycmVudFRpbWUudG9GaXhlZCgxKTtcbiAgICAgICAgICAgICAgICB0aGlzLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJ0aW1lTGFiZWxcIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIlwiICsgbnVtMSArIFwic1wiO1xuICAgICAgICAgICAgICAgIHRoaXMuc291bmRBbmkucGxheShcInNvdW5kQW5pSWRsZVwiKTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUgPSBudWxsO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kID0gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpbml0KCkge1xuICAgICAgICB0aGlzLmxldmVsMVNjcmlwdCA9IHRoaXMubGV2ZWxOb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzEpO1xuICAgICAgICB0aGlzLmN1cnJlbnRUaW1lID0gdGhpcy5zb3VuZFRpbWVMZWZ0ICsgKHRoaXMuc291bmRUaW1lUmlnaHQgLyAxMCk7XG4gICAgICAgIGxldCBzb3VuZFRpbWVOdW0gPSB0aGlzLmN1cnJlbnRUaW1lLnRvRml4ZWQoMSk7XG4gICAgICAgIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShcInRpbWVMYWJlbFwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IFwiXCIgKyBzb3VuZFRpbWVOdW0gKyBcInNcIjtcbiAgICAgICAgdGhpcy5vbGRTb3VuZFRpbWUgPSB0aGlzLmN1cnJlbnRUaW1lO1xuICAgIH1cblxuICAgIHN0b3BTb3VuZEFuaSgpe1xuICAgICAgICBpZih0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUpXG4gICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuc291bmRBbmkucGxheShcInNvdW5kQW5pSWRsZVwiKTtcbiAgICAgICAgdGhpcy5pc1N0YXJ0U291bmRUaW1lID0gZmFsc2U7XG4gICAgfVxuXG4gICAgYWRkRXZlbnQoKSB7XG4gICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9TVEFSVCwgdGhpcy5tb3ZlQ29tcG9uZW50U3RhcnQsIHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgdGhpcy5tb3ZlQ29tcG9uZW50TW92ZSwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHRoaXMubW92ZUNvbXBvbmVudEVuZCwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9DQU5DRUwsIHRoaXMubW92ZUNvbXBvbmVudENhbmNlbCwgdGhpcyk7XG4gICAgfVxuICAgIHJlbW92ZUV2ZW50KCkge1xuICAgICAgICB0aGlzLm5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULCB0aGlzLm1vdmVDb21wb25lbnRTdGFydCwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfTU9WRSwgdGhpcy5tb3ZlQ29tcG9uZW50TW92ZSwgdGhpcyk7XG4gICAgICAgIHRoaXMubm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm1vdmVDb21wb25lbnRFbmQsIHRoaXMpO1xuICAgICAgICB0aGlzLm5vZGUub2ZmKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgdGhpcy5tb3ZlQ29tcG9uZW50Q2FuY2VsLCB0aGlzKTtcbiAgICB9XG5cbiAgICAvKiog5pKt5pS+6Z+z6aKR55qE5Yqo55S7ICovXG4gICAgYXN5bmMgcGxheVNvdW5kQW5pbWF0aW9uKCkge1xuICAgICAgICBpZighdGhpcy5sZXZlbDFTY3JpcHQuc291bmRzW3RoaXMuY3VycmVudE51bS0xXSB8fCB0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbdGhpcy5jdXJyZW50TnVtLTFdID09IFwiXCJ8fCF0aGlzLmNsaWNrSXNQbGF5U291bmQpe1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmKCF0aGlzLmxldmVsMVNjcmlwdC5pdGVtVmFpbGRJc0NsaWNrJiZ0aGlzLmlzQnVOZW5nU2VsZWN0KSByZXR1cm47XG4gICAgICAgIGlmICghdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlKSB7XG4gICAgICAgICAgICB0aGlzLmlzU3RhcnRTb3VuZFRpbWUgPSB0cnVlO1xuICAgICAgICAgICAgbGV0IHBhdGg6IHN0cmluZyA9IHRoaXMubGV2ZWwxU2NyaXB0LmxldmVsTmFtZStcIi9cIiArIHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1t0aGlzLmN1cnJlbnROdW0gLSAxXTtcbiAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcEFsbFNvdW5kKCk7XG4gICAgICAgICAgICBhd2FpdCBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChwYXRoKS50aGVuKChpZDpudW1iZXIpPT57XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuc291bmRJZCA9IGlkO1xuICAgICAgICAgICAgfSk7IC8vIOaSreaUvuWvueW6lOmfs+aViFxuXG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUgPSB0aGlzLm5vZGU7XG4gICAgICAgICAgICB0aGlzLnNvdW5kQW5pLnBsYXkoXCJzb3VuZEFuaVBsYXlcIik7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlKSB7XG4gICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnN0b3BBbGxTb3VuZCgpO1xuICAgICAgICAgICAgaWYgKHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS51dWlkID09IHRoaXMubm9kZS51dWlkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5pc1N0YXJ0U291bmRUaW1lID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50VGltZSA9IHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkub2xkU291bmRUaW1lO1xuICAgICAgICAgICAgICAgIGxldCBudW0yID0gdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50VGltZS50b0ZpeGVkKDEpO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDaGlsZEJ5TmFtZShcInRpbWVMYWJlbFwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IFwiXCIgKyBudW0yICsgXCJzXCI7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5zb3VuZEFuaS5wbGF5KFwic291bmRBbmlJZGxlXCIpO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5pc1N0YXJ0U291bmRUaW1lID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmN1cnJlbnRUaW1lID0gdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5vbGRTb3VuZFRpbWU7XG4gICAgICAgICAgICBsZXQgbnVtMiA9IHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuY3VycmVudFRpbWUudG9GaXhlZCgxKTtcbiAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDaGlsZEJ5TmFtZShcInRpbWVMYWJlbFwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IFwiXCIgKyBudW0yICsgXCJzXCI7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLnNvdW5kQW5pLnBsYXkoXCJzb3VuZEFuaUlkbGVcIik7XG4gICAgICAgICAgICB0aGlzLmlzU3RhcnRTb3VuZFRpbWUgPSB0cnVlO1xuICAgICAgICAgICAgbGV0IHBhdGg6IHN0cmluZyA9IHRoaXMubGV2ZWwxU2NyaXB0LmxldmVsTmFtZStcIi9cIiArIHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1t0aGlzLmN1cnJlbnROdW0gLSAxXTtcbiAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKHBhdGgpOyAvLyDmkq3mlL7lr7nlupTpn7PmlYhcbiAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZSA9IHRoaXMubm9kZTtcbiAgICAgICAgICAgIHRoaXMuc291bmRBbmkucGxheShcInNvdW5kQW5pUGxheVwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIG1vdmVDb21wb25lbnRTdGFydCh0b3VjaEV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKTogdm9pZCB7XG4gICAgICAgIGlmKCF0aGlzLmxldmVsMVNjcmlwdC5jYW5Ub3VjaCkgcmV0dXJuO1xuICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZWRyYXdBbGxQb2ludFBhdGgoKTtcbiAgICAgICAgaWYgKCF0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZCkge1xuICAgICAgICAgICAgLy8gdG91Y2hFdmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgICAgICAgIGlmICghdGhpcy5sZXZlbDFTY3JpcHQuaXNTdGFydFRpbWUpXG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1N0YXJ0VGltZSA9IHRydWU7XG4gICAgICAgICAgICAvLyBpZiAodGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUgPT0gbnVsbCAmJiAhdGhpcy5pc0J1TmVuZ1NlbGVjdCkge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSA9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmKCF0aGlzLmxldmVsMVNjcmlwdC5pdGVtVmFpbGRJc0NsaWNrICYmIHRoaXMuaXNCdU5lbmdTZWxlY3Qpe1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlID0gdGhpcy5ub2RlO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0VG91Y2hQb3MgPSB0b3VjaEV2ZW50LmdldExvY2F0aW9uKCk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9ycygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMubm9kZS5zY2FsZSA9IDEuMTtcbiAgICB9XG5cbiAgICBtb3ZlQ29tcG9uZW50TW92ZSh0b3VjaEV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKTogdm9pZCB7XG4gICAgICAgIGlmKCF0aGlzLmxldmVsMVNjcmlwdC5jYW5Ub3VjaCkgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kKSB7XG4gICAgICAgICAgICB0b3VjaEV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICAgICAgaWYgKHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlICE9IG51bGwpIHtcbiAgICAgICAgICAgICAgICBsZXQgdG91Y2hQb3M6IGNjLlZlYzIgPSB0b3VjaEV2ZW50LmdldExvY2F0aW9uKCk7XG4gICAgICAgICAgICAgICAgbGV0IGRpc3RhbmNlID0gTWF0aC5zcXJ0KCh0b3VjaFBvcy55IC0gdGhpcy5zdGFydFRvdWNoUG9zLnkpICogKHRvdWNoUG9zLnkgLSB0aGlzLnN0YXJ0VG91Y2hQb3MueSkgKyAodG91Y2hQb3MueCAtIHRoaXMuc3RhcnRUb3VjaFBvcy54KSAqICh0b3VjaFBvcy54IC0gdGhpcy5zdGFydFRvdWNoUG9zLngpKTtcbiAgICAgICAgICAgICAgICBsZXQgbmV4dFBvczogY2MuVmVjMiA9IHRoaXMubm9kZS5wYXJlbnQuY29udmVydFRvTm9kZVNwYWNlQVIodG91Y2hQb3MpO1xuICAgICAgICAgICAgICAgIGxldCBwb3MgPSB0aGlzLmdldE5vZGVQb3ModGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUpO1xuICAgICAgICAgICAgICAgIGlmKCF0aGlzLmN1cnJlbnRDb2xvcil7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9ycygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAodGhpcy5sZXZlbDFTY3JpcHQuY2lzaHVOdW0gPT0gMSAmJiBkaXN0YW5jZSA+PSAxMCkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLnN0cm9rZUNvbG9yID0gdGhpcy5jdXJyZW50Q29sb3I7XG5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3R4MS5tb3ZlVG8ocG9zLngscG9zLnkpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLmxpbmVUbyhuZXh0UG9zLngsIG5leHRQb3MueSk7ICAgICBcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3R4MS5zdHJva2UoKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY2lzaHVOdW0rKztcbiAgICAgICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9jbGlja1dvcmQnKTsgLy8g54K55Ye76Z+z5pWIXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKHRoaXMubGV2ZWwxU2NyaXB0LmNpc2h1TnVtICE9IDEgJiYgZGlzdGFuY2UgPj0gMTApIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3R4MS5jbGVhcigpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLnN0cm9rZUNvbG9yID0gdGhpcy5jdXJyZW50Q29sb3I7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN0eDEubW92ZVRvKHBvcy54LHBvcy55KTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3R4MS5saW5lVG8obmV4dFBvcy54LCBuZXh0UG9zLnkpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLnN0cm9rZSgpO1xuICAgICAgICAgICAgICAgICAgICBsZXQgdGFnID0gdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLnRhZ051bTtcblxuICAgICAgICAgICAgICAgICAgICBsZXQgbm9kZVR5cGU9IHRoaXMubm9kZVJvdGF0aW9uO1xuICAgICAgICAgICAgICAgICAgICBsZXQgcE5vZGU6Y2MuTm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIHN3aXRjaChub2RlVHlwZSl7XG4gICAgICAgICAgICAgICAgICAgICAgICBjYXNlIE5PREVST1RBVElPTi5MRUZUOntcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcE5vZGUgPSB0aGlzLmxldmVsMVNjcmlwdC5yaWdodE5vZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBjYXNlIE5PREVST1RBVElPTi5SSUdIVDp7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBOb2RlID0gdGhpcy5sZXZlbDFTY3JpcHQubGVmdE5vZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgbGV0IHBjTm9kZXMgPSBwTm9kZS5jaGlsZHJlbjtcbiAgICAgICAgICAgICAgICAgICAgZm9yKGxldCBpPTA7aTxwY05vZGVzLmxlbmd0aDtpKyspe1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGNOb2RlID0gcGNOb2Rlc1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBjbnMgPSBjTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgYm91bmQgPSBjTm9kZS5nZXRCb3VuZGluZ0JveFRvV29ybGQoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIGlmKGJvdW5kLmNvbnRhaW5zKHRvdWNoRXZlbnQuZ2V0TG9jYXRpb24oKSkmJiFjbnMuaXNCdU5lbmdTZWxlY3QmJiFjbnMuaXNUd2VlbkFuaSl7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZihib3VuZC5jb250YWlucyh0b3VjaEV2ZW50LmdldExvY2F0aW9uKCkpJiYhY25zLmlzVHdlZW5BbmkmJihjTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuY3VycmVudE51bSAhPSB0aGlzLm5vd0xpYW5OdW0pKXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZihjbnMuaXNCdU5lbmdTZWxlY3QmJiF0aGlzLmxldmVsMVNjcmlwdC5pdGVtVmFpbGRJc0NsaWNrKSBjb250aW51ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbnMuaXNUd2VlbkFuaSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlID0gY05vZGU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9jbGlja1dvcmQnKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjTm9kZS5zY2FsZSA9IDEuMTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZWRyYXdBbGxQb2ludFBhdGgoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBjYy50d2VlbihjTm9kZSkudG8oMC4xLCB7IHNjYWxlOiAxLjEgfSkuc3RhcnQoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKT0+e1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbnMuaXNUd2VlbkFuaSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sMC40KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgICAgIH1lbHNlIGlmKCFib3VuZC5jb250YWlucyh0b3VjaEV2ZW50LmdldExvY2F0aW9uKCkpKXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjTm9kZS5zY2FsZSA9IDE7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQucmVkcmF3QWxsUG9pbnRQYXRoKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY25zLmlzVHdlZW5BbmkgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZih0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGUmJnRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZT8udXVpZCA9PSBjbnMubm9kZS51dWlkKXtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLmNsZWFyKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBtb3ZlQ29tcG9uZW50RW5kKHRvdWNoRXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpOiB2b2lkIHtcbiAgICAgICAgaWYoIXRoaXMubGV2ZWwxU2NyaXB0LmNhblRvdWNoKSByZXR1cm47XG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvY2xpY2tXb3JkXCIpO1xuICAgICAgICBsZXQgYm91bmQgPSB0aGlzLm5vZGUuZ2V0Qm91bmRpbmdCb3hUb1dvcmxkKCk7XG4gICAgICAgIHRvdWNoRXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIGlmKCF0aGlzLmxldmVsMVNjcmlwdC5pdGVtVmFpbGRJc0NsaWNrICYmIHRoaXMuaXNCdU5lbmdTZWxlY3Qpe1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKHRoaXMuaXNTdGFydFNvdW5kVGltZSxcIj4+Pj4+Pj4+5oCO5LmI5Zue5LqLPj4+Pj4+Pj4+PlwiKVxuICAgICAgICBpZih0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSl7XG4gICAgICAgICAgICAvLyDliKTmlq3mmK/lkKbmmK/lkIzkuIDkuKrnsbvlnovnmoToioLngrlcbiAgICAgICAgICAgIGxldCBucyA9IHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKTtcbiAgICAgICAgICAgIGlmKG5zLm5vZGVSb3RhdGlvbiA9PSB0aGlzLm5vZGVSb3RhdGlvbil7XG4gICAgICAgICAgICAgICAgLy8g5YiH5o2i6IqC54K5XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUgPSB0aGlzLm5vZGU7XG4gICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGUgPSB0aGlzLm5vZGU7XG4gICAgICAgICAgICAgICAgdGhpcy5tb3ZlQ29tcG9uZW50Q2FuY2VsKHRvdWNoRXZlbnQpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoIXRoaXMuaXNTdGFydFNvdW5kVGltZSkge1xuICAgICAgICAgICAgaWYoYm91bmQuY29udGFpbnModG91Y2hFdmVudC5nZXRMb2NhdGlvbigpKSl7XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5sZXZlbDFTY3JpcHQuc3RvcFNvdW5kKCk7XG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCI+Pj4+Pj4+Pj4+XCIpXG4gICAgICAgICAgICAgICAgdGhpcy5wbGF5U291bmRBbmltYXRpb24oKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5zdG9wU291bmQoKTtcbiAgICAgICAgICAgIHRoaXMuc3RvcFNvdW5kQW5pKCk7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZCA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIC8vIGlmKHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlKVxuICAgICAgICAvLyB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS5zY2FsZSA9IDE7XG4gICAgICAgIC8vIHRoaXMubGV2ZWwxU2NyaXB0LnJlZHJhd0FsbFBvaW50UGF0aCgpO1xuICAgICAgICAvLyB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSA9IG51bGw7XG4gICAgICAgIC8vIHRoaXMubGV2ZWwxU2NyaXB0LmN0eDEuY2xlYXIoKTtcbiAgICAgICAgLy8gdGhpcy5sZXZlbDFTY3JpcHQuY2lzaHVOdW0gPSAxO1xuICAgICAgICAvLyBsZXQgbm9kZVR5cGU9IHRoaXMubm9kZVJvdGF0aW9uO1xuICAgICAgICAvLyBsZXQgcE5vZGU6Y2MuTm9kZSA9IG51bGw7XG4gICAgICAgIC8vIHN3aXRjaChub2RlVHlwZSl7XG4gICAgICAgIC8vICAgICBjYXNlIE5PREVST1RBVElPTi5MRUZUOntcbiAgICAgICAgLy8gICAgICAgICAgICAgcE5vZGUgPSB0aGlzLmxldmVsMVNjcmlwdC5yaWdodE5vZGU7XG4gICAgICAgIC8vICAgICAgICAgYnJlYWs7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vICAgICBjYXNlIE5PREVST1RBVElPTi5SSUdIVDp7XG4gICAgICAgIC8vICAgICAgICAgICAgIHBOb2RlID0gdGhpcy5sZXZlbDFTY3JpcHQubGVmdE5vZGU7XG4gICAgICAgIC8vICAgICAgICAgYnJlYWs7XG4gICAgICAgIC8vICAgICB9XG4gICAgICAgIC8vIH1cbiAgICAgICAgLy8gbGV0IHBjTm9kZXMgPSBwTm9kZS5jaGlsZHJlbjtcbiAgICAgICAgLy8gZm9yKGxldCBpPTA7aTxwY05vZGVzLmxlbmd0aDtpKyspe1xuICAgICAgICAvLyAgICAgbGV0IGNOb2RlID0gcGNOb2Rlc1tpXTtcbiAgICAgICAgLy8gICAgIGxldCBjbnMgPSBjTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSk7XG4gICAgICAgIC8vICAgICBjbnMuaXNUd2VlbkFuaSA9IGZhbHNlO1xuICAgICAgICAvLyB9XG4gICAgfVxuXG4gICAgYmluZ29BbmkodGFnOm51bWJlcixpbmRleDpudW1iZXIsaXNMZWZ0Pzpib29sZWFuKXtcbiAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYmluR29BbmkodGFnLGluZGV4LGlzTGVmdCk7XG4gICAgfVxuXG4gICAgbW92ZUNvbXBvbmVudENhbmNlbCh0b3VjaEV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKTogdm9pZCB7XG4gICAgICAgIGlmKCF0aGlzLmxldmVsMVNjcmlwdC5jYW5Ub3VjaCkgcmV0dXJuO1xuICAgICAgICBpZiAoIXRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kJiZ0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSkge1xuICAgICAgICAgICAgLy8gdGhpcy5sZXZlbDFTY3JpcHQubGVmdE5vZGUuY2hpbGRyZW4uZm9yRWFjaCgobjpjYy5Ob2RlKT0+e1xuICAgICAgICAgICAgLy8gICAgIG4uc2NhbGUgPSAxO1xuICAgICAgICAgICAgLy8gfSk7XG4gICAgICAgICAgICAvLyB0aGlzLmxldmVsMVNjcmlwdC5yaWdodE5vZGUuY2hpbGRyZW4uZm9yRWFjaCgobjpjYy5Ob2RlKT0+e1xuICAgICAgICAgICAgLy8gICAgIG4uc2NhbGUgPSAxO1xuICAgICAgICAgICAgLy8gfSk7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS5zY2FsZSA9IDE7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZWRyYXdBbGxQb2ludFBhdGgoKTtcbiAgICAgICAgICAgIGxldCB0YWcgPSB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkudGFnTnVtO1xuICAgICAgICAgICAgbGV0IGN1cnJlbnROdW0gPSB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGU/LmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50TnVtO1xuICAgICAgICAgICAgaWYgKHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSAmJiB0YWcuaW5jbHVkZXMoY3VycmVudE51bSkmJnRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSYmKHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuY3VycmVudE51bSAhPSB0aGlzLm5vd0xpYW5OdW0gfHwgdGhpcy5jdXJyZW50TnVtID09LTEpKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlLnNjYWxlID0gMTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZWRyYXdBbGxQb2ludFBhdGgoKTtcbiAgICAgICAgICAgICAgICB0aGlzLmJpbmdvKHRoaXMuZ2V0Tm9kZVBvcyh0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSksdGhpcy5nZXROb2RlUG9zKHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSksIHRoaXMuY3VycmVudENvbG9yLHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSk7XG4gICAgICAgICAgICAgICAgbGV0IGluZGV4ID0gdGFnLmluZGV4T2YoY3VycmVudE51bSk7XG4gICAgICAgICAgICAgICAgdGhpcy5iaW5nb0FuaShjdXJyZW50TnVtLGluZGV4KTtcbiAgICAgICAgICAgICAgICB0aGlzLmNoYW5nZUFuaU5vZGUodHJ1ZSk7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jaGFuZ2VBbmlOb2RlKHRydWUpO1xuICAgICAgICAgICAgICAgIC8vIHRoaXMubGVcbiAgICAgICAgICAgICAgICBsZXQgcGF0aDogc3RyaW5nID0gdGhpcy5sZXZlbDFTY3JpcHQubGV2ZWxOYW1lK1wiL1wiICsgdGhpcy5sZXZlbDFTY3JpcHQuc291bmRzW2N1cnJlbnROdW0gLSAxXTtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc0FsbENoZWNrRG9uZSgpO1xuICAgICAgICAgICAgICAgIGlmKCB0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bSAtIDFdICYmIHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1tjdXJyZW50TnVtLTFdICE9IFwiXCIpe1xuICAgICAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChwYXRoLCgpPT57XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jaGVja1dpbigpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICAgICAgaWYodGhpcy5zaWdsZVNvdW5kPT1cIlwifHx0aGlzLnNpZ2xlU291bmQ9PW51bGwpe1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY2hlY2tXaW4oKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZih0aGlzLnNpZ2xlU291bmQgIT0gXCJcIil7XG4gICAgICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcEFsbFNvdW5kKCk7XG4gICAgICAgICAgICAgICAgICAgIHBhdGggPSB0aGlzLmxldmVsMVNjcmlwdC5sZXZlbE5hbWUrXCIvXCIgKyB0aGlzLnNpZ2xlU291bmQ7XG4gICAgICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKHBhdGgsKCk9PntcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmNoZWNrV2luKCk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICBpZih0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bSAtIDFdID09IG51bGwgfHwgdGhpcy5sZXZlbDFTY3JpcHQuc291bmRzW2N1cnJlbnROdW0tMV0gPT0gXCJcIil7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jaGVja1dpbigpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYoKHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1tjdXJyZW50TnVtIC0gMV0gPT0gbnVsbCB8fCB0aGlzLmxldmVsMVNjcmlwdC5zb3VuZHNbY3VycmVudE51bS0xXSA9PSBcIlwiKSYmKHRoaXMubGV2ZWwxU2NyaXB0LnNvdW5kc1tjdXJyZW50TnVtIC0gMV0gJiYgdGhpcy5sZXZlbDFTY3JpcHQuc291bmRzW2N1cnJlbnROdW0tMV0gIT0gXCJcIikpe1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jaGVja1dpbigpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIC8qKiDnrZTlr7nkuYvlkI7vvIzlgZzmraLpn7PmlYggKi9cbiAgICAgICAgICAgICAgICBpZiAodGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlKSB7XG4gICAgICAgICAgICAgICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3Iuc3RvcEFsbFNvdW5kKCk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaXNTdGFydFNvdW5kVGltZSA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLmN1cnJlbnRUaW1lID0gdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5vbGRTb3VuZFRpbWU7XG4gICAgICAgICAgICAgICAgICAgIGxldCBudW0yID0gdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50VGltZS50b0ZpeGVkKDEpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJ0aW1lTGFiZWxcIikuZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBcIlwiICsgbnVtMiArIFwic1wiO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5pc1BsYXlTb3VuZE5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLnNvdW5kQW5pLnBsYXkoXCJzb3VuZEFuaUlkbGVcIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmlzUGxheVNvdW5kID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuaXNQbGF5U291bmROb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaXNCdU5lbmdTZWxlY3QgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRTZWxlY3ROb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGUuc2NhbGUgPSAxO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LnJlZHJhd0FsbFBvaW50UGF0aCgpO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfWVsc2UgaWYodGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlKXtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5lcnJvclN1YlRpbWUoKTtcbiAgICAgICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2Vycm9yJyk7Ly8g6ZSZ6K+v6Z+z5pWIXG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGUgPSBudWxsO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZS5zY2FsZSA9IDE7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQucmVkcmF3QWxsUG9pbnRQYXRoKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuYWZ0ZXJTZWxlY3ROb2RlID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLmNsZWFyKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY2lzaHVOdW0gPSAxO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1lbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZSA9IG51bGw7XG4gICAgICAgICAgICAgICAgdGhpcy5sZXZlbDFTY3JpcHQuY3R4MS5jbGVhcigpO1xuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmNpc2h1TnVtID0gMTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBAcHJvcGVydHkoKVxuICAgIHNpZ2xlU291bmQ6c3RyaW5nID0gXCJcIjtcblxuICAgIHByb3RlY3RlZCBvbkRlc3Ryb3koKTogdm9pZCB7XG4gICAgICAgIHRoaXMucmVtb3ZlRXZlbnQoKTtcbiAgICB9XG5cbiAgICBiaW5nbyhtb3ZlVG8sIGxpbmVUbywgY29sb3JzOiBjYy5Db2xvcixvdGhlck5vZGU6Y2MuTm9kZSkge1xuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2hjeTEnKTsvLyDnrZTlr7nnmoTpn7PmlYhcbiAgICAgICAgbGV0IG1lQ3VycmVudEl0ZW0gPSB0aGlzLmN1cnJlbnRMaWFuSXRlbTtcbiAgICAgICAgaWYobWVDdXJyZW50SXRlbSl7XG4gICAgICAgICAgICBsZXQgbWVvdGhlckl0ZW0gPSBtZUN1cnJlbnRJdGVtLmN1cnJlbnRMaWFuSXRlbTtcbiAgICAgICAgICAgIGxldCBtZWN1cnJlbnRXYXlQb2ludCA9IG1lQ3VycmVudEl0ZW0uY3VycmVudFdheVBvaW50O1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50TGlhbkl0ZW0gPSBudWxsO1xuICAgICAgICAgICAgdGhpcy5ub3dMaWFuTnVtID0gLTE7XG4gICAgICAgICAgICBtZUN1cnJlbnRJdGVtLm5vd0xpYW5OdW0gPSAtMTtcbiAgICAgICAgICAgIG1lb3RoZXJJdGVtLmN1cnJlbnRMaWFuSXRlbSA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZW1vdmVPbmVQb2ludFBhdGgobWVjdXJyZW50V2F5UG9pbnQpO1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50V2F5UG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgbWVvdGhlckl0ZW0uY3VycmVudFdheVBvaW50ID0gbnVsbDtcbiAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmN1cnJlbnRZZXNOdW0gLS07XG4gICAgICAgICAgICB0aGlzLmNoYW5nZUFuaU5vZGUoZmFsc2UpO1xuICAgICAgICAgICAgbWVDdXJyZW50SXRlbS5jaGFuZ2VBbmlOb2RlKGZhbHNlKTtcbiAgICAgICAgICAgIGlmKG1lQ3VycmVudEl0ZW0uY3VycmVudExpYW5JdGVtKXtcbiAgICAgICAgICAgICAgICBsZXQgdCA9IG1lQ3VycmVudEl0ZW0uY3VycmVudExpYW5JdGVtO1xuICAgICAgICAgICAgICAgIGxldCBtZW90aGVySXRlbTIgPSB0LmN1cnJlbnRMaWFuSXRlbTtcbiAgICAgICAgICAgICAgICBsZXQgbWVjdXJyZW50V2F5UG9pbnQyID0gdC5jdXJyZW50V2F5UG9pbnQ7XG4gICAgICAgICAgICAgICAgbWVDdXJyZW50SXRlbS5jdXJyZW50TGlhbkl0ZW0gPSBudWxsO1xuICAgICAgICAgICAgICAgIGlmKG1lb3RoZXJJdGVtMiAmJiBtZW90aGVySXRlbTIubm93TGlhbk51bSl7XG4gICAgICAgICAgICAgICAgICAgIG1lb3RoZXJJdGVtMi5ub3dMaWFuTnVtID0gLTE7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHQubm93TGlhbk51bSA9IC0xO1xuICAgICAgICAgICAgICAgIGlmKG1lb3RoZXJJdGVtMiAmJiBtZW90aGVySXRlbTIuY3VycmVudExpYW5JdGVtKXtcbiAgICAgICAgICAgICAgICAgICAgbWVvdGhlckl0ZW0yLmN1cnJlbnRMaWFuSXRlbSA9IG51bGw7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LnJlbW92ZU9uZVBvaW50UGF0aChtZWN1cnJlbnRXYXlQb2ludDIpO1xuICAgICAgICAgICAgICAgIHQuY3VycmVudFdheVBvaW50ID0gbnVsbDtcbiAgICAgICAgICAgICAgICBpZihtZW90aGVySXRlbTIgJiYgbWVvdGhlckl0ZW0yLmN1cnJlbnRXYXlQb2ludCl7XG4gICAgICAgICAgICAgICAgICAgIG1lb3RoZXJJdGVtMi5jdXJyZW50V2F5UG9pbnQgPSBudWxsO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAvLyB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50WWVzTnVtIC0tO1xuICAgICAgICAgICAgICAgIHRoaXMuY2hhbmdlQW5pTm9kZShmYWxzZSk7XG4gICAgICAgICAgICAgICAgdC5jaGFuZ2VBbmlOb2RlKGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZihvdGhlck5vZGUudXVpZCA9PSB0aGlzLm5vZGUudXVpZCl7XG4gICAgICAgICAgICBpZih0aGlzLm5vZGUudXVpZCA9PSB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZS51dWlkKXtcbiAgICAgICAgICAgICAgICBvdGhlck5vZGUgPSB0aGlzLmxldmVsMVNjcmlwdC5hZnRlclNlbGVjdE5vZGU7XG4gICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICBvdGhlck5vZGUgPSB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50U2VsZWN0Tm9kZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmKG90aGVyTm9kZSl7XG4gICAgICAgICAgICBsZXQgb3MgPSBvdGhlck5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pO1xuICAgICAgICAgICAgbGV0IG9DdXJyZW50SXRlbSA9IG9zLmN1cnJlbnRMaWFuSXRlbTtcbiAgICAgICAgICAgIGlmKG9DdXJyZW50SXRlbSl7XG4gICAgICAgICAgICAgICAgb3Mubm93TGlhbk51bSA9IC0xO1xuICAgICAgICAgICAgICAgIG9DdXJyZW50SXRlbS5ub3dMaWFuTnVtID0gLTE7XG4gICAgICAgICAgICAgICAgb0N1cnJlbnRJdGVtLmN1cnJlbnRMaWFuSXRlbSA9IG51bGw7XG4gICAgICAgICAgICAgICAgb3MuY3VycmVudExpYW5JdGVtID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5yZW1vdmVPbmVQb2ludFBhdGgob0N1cnJlbnRJdGVtLmN1cnJlbnRXYXlQb2ludCk7XG4gICAgICAgICAgICAgICAgb3MuY3VycmVudFdheVBvaW50ID0gbnVsbDtcbiAgICAgICAgICAgICAgICBvQ3VycmVudEl0ZW0uY3VycmVudFdheVBvaW50ID0gbnVsbDtcbiAgICAgICAgICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50WWVzTnVtIC0tO1xuICAgICAgICAgICAgICAgIG9zLmNoYW5nZUFuaU5vZGUoZmFsc2UpO1xuICAgICAgICAgICAgICAgIG9DdXJyZW50SXRlbS5jaGFuZ2VBbmlOb2RlKGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmFmdGVyU2VsZWN0Tm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuaXNCdU5lbmdTZWxlY3QgPSB0cnVlO1xuICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdHgxLmNsZWFyKCk7XG4gICAgICAgIC8vIGxldCBjdHggPSB0aGlzLmxldmVsMVNjcmlwdC5EcmF3aW5nQm9hcmQxLmdldENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIC8vIGN0eC5zdHJva2VDb2xvciA9IGNvbG9ycztcbiAgICAgICAgLy8gY3R4Lm1vdmVUbyhtb3ZlVG8ueCwgbW92ZVRvLnkpO1xuICAgICAgICAvLyBjdHgubGluZVRvKGxpbmVUby54LCBsaW5lVG8ueSk7XG4gICAgICAgIC8vIGN0eC5zdHJva2UoKTtcbiAgICAgICAgbGV0IG9uZVdheVBvaW50OkxpYW5YaWFuV2F5UG9pbnQgPSB7XG4gICAgICAgICAgICBzdGFydE5vZGU6IHRoaXMubm9kZSxcbiAgICAgICAgICAgIGVuZE5vZGU6IG90aGVyTm9kZSxcbiAgICAgICAgICAgIGNvbG9yOiBjb2xvcnNcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmN1cnJlbnRXYXlQb2ludCA9IG9uZVdheVBvaW50O1xuICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5hZGRPbmVQb2ludFBhdGgob25lV2F5UG9pbnQpO1xuICAgICAgICB0aGlzLmN1cnJlbnRMaWFuSXRlbSA9IG90aGVyTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSk7XG4gICAgICAgIG90aGVyTm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSkuY3VycmVudExpYW5JdGVtID0gdGhpcztcbiAgICAgICAgb3RoZXJOb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50V2F5UG9pbnQgPSBvbmVXYXlQb2ludDtcbiAgICAgICAgdGhpcy5ub3dMaWFuTnVtID0gb3RoZXJOb2RlLmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50TnVtO1xuICAgICAgICBvdGhlck5vZGUuZ2V0Q29tcG9uZW50KExldmVsTGlhblhpYW5fMUl0ZW0pLm5vd0xpYW5OdW0gPSB0aGlzLmN1cnJlbnROdW07XG4gICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LnJlZHJhd0FsbFBvaW50UGF0aCgpO1xuICAgICAgICB0aGlzLmxldmVsMVNjcmlwdC5jdXJyZW50WWVzTnVtKys7XG4gICAgICAgIHRoaXMubGV2ZWwxU2NyaXB0LmNpc2h1TnVtID0gMTtcblxuICAgIH1cblxuICAgIGdldE5vZGVQb3Mobm9kZTpjYy5Ob2RlKXtcbiAgICAgICAgbGV0IG5zID0gbm9kZS5nZXRDb21wb25lbnQoTGV2ZWxMaWFuWGlhbl8xSXRlbSk7XG4gICAgICAgIHN3aXRjaChucy5ub2RlUm90YXRpb24pe1xuICAgICAgICAgICAgY2FzZSBOT0RFUk9UQVRJT04uTEVGVDp7XG4gICAgICAgICAgICAgICAgbGV0IGJnID0gbm9kZS5nZXRDaGlsZEJ5TmFtZShcImJnXCIpO1xuICAgICAgICAgICAgICAgIHJldHVybiBjYy52Mihub2RlLnggKyBiZy53aWR0aC8yKm5vZGUuc2NhbGUsbm9kZS55KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgTk9ERVJPVEFUSU9OLlJJR0hUOntcbiAgICAgICAgICAgICAgICBsZXQgYmcgPSBub2RlLmdldENoaWxkQnlOYW1lKFwiYmdcIik7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGNjLnYyKG5vZGUueCAtIGJnLndpZHRoLzIqbm9kZS5zY2FsZSxub2RlLnkpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIFxuICAgIGN1cnJlbnRDb2xvcnMoKSB7XG4gICAgICAgIGxldCB0YWdOdW1zID0gdGhpcy5sZXZlbDFTY3JpcHQuY3VycmVudFNlbGVjdE5vZGU/LmdldENvbXBvbmVudChMZXZlbExpYW5YaWFuXzFJdGVtKS5jdXJyZW50TnVtO1xuICAgICAgICB0aGlzLmN1cnJlbnRDb2xvciA9IGNjLmNvbG9yKDE5NSwgMjE1LCAyNDIpO1xuICAgICAgICB3aGlsZSAodGFnTnVtcykge1xuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMSkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMTk1LCAyMTUsIDI0Mik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMikge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjQ2LCAyMDcsIDEyOCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMykge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjIzLCAyMjEsIDEwOCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gNCkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjQ4LCAxMzQsIDE3MCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gNSkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjUzLCAxNDAsIDEwMCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gNikge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMTU0LCAyMTksIDE5Nyk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gNykge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoODYsIDIwMywgMjQ5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSA4KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcigyMTEsIDg5LCAxMjYpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDkpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRDb2xvciA9IGNjLmNvbG9yKDE0NywgMTgzLCAxNzcpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDEwKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcigxMTksIDE0MCwgMjA3KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAxMSkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoNjcsIDI2LCA5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAxMikge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMTk1LCAyMTUsIDI0Mik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMTMpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRDb2xvciA9IGNjLmNvbG9yKDI0NiwgMjA3LCAxMjgpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDE0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcigyMjMsIDIyMSwgMTA4KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAxNSkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjQ4LCAxMzQsIDE3MCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMTYpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRDb2xvciA9IGNjLmNvbG9yKDI1MywgMTQwLCAxMDApO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDE3KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcigxNTQsIDIxOSwgMTk3KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAxOCkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoODYsIDIwMywgMjQ5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAxOSkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjExLCA4OSwgMTI2KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAyMCkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMTQ3LCAxODMsIDE3Nyk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMjEpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRDb2xvciA9IGNjLmNvbG9yKDExOSwgMTQwLCAyMDcpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDIyKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcig2NywgMjYsIDkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDIzKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcigxOTUsIDIxNSwgMjQyKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGFnTnVtcyA9PSAyNCkge1xuICAgICAgICAgICAgICAgIHRoaXMuY3VycmVudENvbG9yID0gY2MuY29sb3IoMjQ2LCAyMDcsIDEyOCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRhZ051bXMgPT0gMjUpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmN1cnJlbnRDb2xvciA9IGNjLmNvbG9yKDIyMywgMjIxLCAxMDgpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICh0YWdOdW1zID09IDI2KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5jdXJyZW50Q29sb3IgPSBjYy5jb2xvcigyNDgsIDEzNCwgMTcwKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfVxuICAgIH1cblxufVxuIl19