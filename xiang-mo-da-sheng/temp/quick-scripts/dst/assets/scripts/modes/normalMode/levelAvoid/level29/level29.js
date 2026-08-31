
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelAvoid/level29/level29.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '78191tmYM1PfZyPmF52ZY59', 'level29');
// scripts/modes/normalMode/levelAvoid/level29/level29.ts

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
var data_control_1 = require("../../../../engines/libs/data_control");
var levelAvoidPlayer_1 = require("../base/levelAvoidPlayer");
var levelAvoidBase_1 = require("../levelAvoidBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level29 = /** @class */ (function (_super) {
    __extends(level29, _super);
    function level29() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.waveNode = [];
        return _this;
    }
    level29.prototype.Init = function (info) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.Init.call(this, info)];
                    case 1:
                        _a.sent();
                        gameEngine_1.default.getManagers().soundMgr.loadSoundBundle("fontChase");
                        return [2 /*return*/];
                }
            });
        });
    };
    level29.prototype.setGameStart = function () {
        _super.prototype.setGameStart.call(this);
        // managers().soundMgr.playSound("level29/sound/startGame", () => { })
        this.wave1();
        // this.wave3();
    };
    level29.prototype.wave1 = function () {
        var _this = this;
        var zuoUpPos = [
            cc.v2(-1, 0).rotateSelf(40 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(55 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(70 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(85 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(100 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(115 * Math.PI / 180),
        ];
        var youUpPos = [
            cc.v2(-1, 0).rotateSelf(90 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(100 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(110 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(120 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(130 * Math.PI / 180),
            cc.v2(-1, 0).rotateSelf(140 * Math.PI / 180),
        ];
        var zuoDownPos = [
            cc.v2(1, 0).rotateSelf(90 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(100 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(110 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(120 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(130 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(140 * Math.PI / 180),
        ];
        var youDownPos = [
            cc.v2(1, 0).rotateSelf(60 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(70 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(80 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(90 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(100 * Math.PI / 180),
            cc.v2(1, 0).rotateSelf(110 * Math.PI / 180),
        ];
        var chats = ["咀", "嚼", "吞", "咽", "啖", "肉", "食", "吃", "喝", "饕", "餮"];
        this.scheduleOn(function () {
            var _loop_1 = function (j) {
                var _loop_2 = function (i) {
                    var chat = data_control_1.default.getRandItemOfArray(chats);
                    _this.scheduleOn(function () {
                        var LabNode = _this.newLabNode();
                        var pos = j % 2 == 0 ? zuoUpPos[i] : youUpPos[i];
                        LabNode.init(chat, _this.player.getComponent(levelAvoidPlayer_1.default), {
                            moveType: 1,
                            moveSpeed: 5,
                            startPos: cc.v2(0, 355),
                            moveDirection: pos
                        }, _this);
                        LabNode.startAvoid();
                        _this.waveNode.push(LabNode.node);
                        _this.scheduleOn(function () {
                            gameEngine_1.managers().soundMgr.playSound("fontChase/shot", function () {
                            });
                        }, 0.5);
                    }, j * 0.5);
                };
                for (var i = 0; i < 6; i++) {
                    _loop_2(i);
                }
            };
            for (var j = 0; j < 3; j++) {
                _loop_1(j);
            }
        }, 1);
        this.scheduleOn(function () {
            var _loop_3 = function (j) {
                var _loop_4 = function (i) {
                    var chat = data_control_1.default.getRandItemOfArray(chats);
                    _this.scheduleOn(function () {
                        var LabNode = _this.newLabNode();
                        var pos = j % 2 == 0 ? youDownPos[i] : zuoDownPos[i];
                        LabNode.init(chat, _this.player.getComponent(levelAvoidPlayer_1.default), {
                            moveType: 1,
                            moveSpeed: 5,
                            startPos: cc.v2(0, -355),
                            moveDirection: pos
                        }, _this);
                        LabNode.startAvoid();
                        _this.waveNode.push(LabNode.node);
                        _this.scheduleOn(function () {
                            gameEngine_1.managers().soundMgr.playSound("fontChase/shot", function () {
                            });
                        }, 0.3);
                    }, j * 0.5);
                };
                for (var i = 0; i < 6; i++) {
                    _loop_4(i);
                }
            };
            for (var j = 0; j < 3; j++) {
                _loop_3(j);
            }
        }, 4);
        this.scheduleOn(function () {
            for (var _i = 0, _a = _this.waveNode; _i < _a.length; _i++) {
                var node = _a[_i];
                node.destroy();
            }
            _this.waveNode = [];
            _this.wave4();
        }, 8);
    };
    level29.prototype.wave2 = function () {
        // managers().soundMgr.playSound("level29/sound/mztc")
        // cc.tween(this.node_ma.node)
        //     .to(0.2, { scale: 0 })
        //     .delay(1)
        //     .call(() => {
        //         this.node_ma.lab.string = "人"
        //         this.node_ma.node.getChildByName("maren").active = true;
        var _this = this;
        //         managers().soundMgr.playSound("level29/sound/maren")
        //         this.scheduleOn(() => {
        //             this.node_ma.node.getChildByName("maren").active = false;
        //         }, 4)
        //     })
        //     .to(0.2, { scale: 1 })
        //     .start()
        var strList = [
            "你\n好\n，\n小\n肥\n猫",
            "心\n广\n体\n肥",
            "体\n重\n焦\n虑",
            "胖\n得\n相\n亲\n对\n象\n连\n夜\n跑\n路\n",
            "你\n这\n么\n胖\n，\n根\n本\n买\n不\n到\n衣\n服",
            "你\n胖\n成\n这\n样\n，\n还\n能\n嫁\n的\n出\n去",
            "你\n走\n过\n的\n时\n候\n，\n我\n感\n觉\n地\n在\n颤\n抖",
            "你\n不\n胖\n，\n只\n是\n照\n片\n的\n空\n间\n小\n了\n点",
            "每\n天\n都\n在\n横\n向\n发\n展",
            "电\n梯\n超\n重\n，\n大\n家\n全\n都\n看\n着\n你",
            "一\n白\n遮\n百\n丑\n，\n一\n胖\n毁\n所\n有\n",
            "只\n是\n骨\n架\n大\n，\n才\n不\n是\n胖\n",
            "不\n好\n意\n思\n，\n这\n里\n没\n有\n你\n的\n尺\n码",
            "站\n远\n点\n，\n你\n挡\n我\n信\n号\n了",
            "燕\n瘦\n环\n肥\n，\n你\n是\n最\n后\n一\n项"
        ];
        var posYList = [-250, -200, -150, -75, 0, 75, 150, 200, 250];
        var yList = posYList.concat();
        var tempStrList = strList.concat();
        strList.sort(function (a, b) { return Math.random() < 0.5 ? 1 : -1; });
        for (var i = 0; i < 30; i++) {
            this.scheduleOn(function () {
                // cc.tween(this.node)
                //     .delay(i * 0.5)
                // .call(() => {
                var x = Math.random() < 0.5 ? -1000 : 1000;
                if (yList.length == 0)
                    yList = posYList.concat();
                var indexof = Math.floor(data_control_1.default.getRandNumberOfArrayTwo([0, yList.length]));
                var startPos = cc.v2(yList[indexof], x);
                yList.splice(indexof, 1);
                var moveDirection = cc.v2(0, x > 0 ? -1 : 1);
                var LabNode = _this.newLabNode();
                if (tempStrList.length == 0)
                    tempStrList = strList.concat();
                var strIndex = Math.floor(data_control_1.default.getRandNumberOfArrayTwo([0, tempStrList.length]));
                var str = tempStrList[strIndex];
                tempStrList.splice(strIndex, 0);
                LabNode.init(str, _this.player.getComponent(levelAvoidPlayer_1.default), {
                    moveType: 1,
                    moveSpeed: 5,
                    startPos: startPos,
                    moveDirection: moveDirection
                }, _this);
                LabNode.startAvoid();
                _this.waveNode.push(LabNode.node);
                // })
                // .start()
            }, i * 0.5);
        }
        this.scheduleOn(function () {
            for (var _i = 0, _a = _this.waveNode; _i < _a.length; _i++) {
                var node = _a[_i];
                node.destroy();
            }
            _this.waveNode = [];
            _this.wave3();
        }, 20);
    };
    level29.prototype.wave3 = function () {
        var _this = this;
        // this.node_ma.startAvoid(false);
        var labList = ["肥", "胖", "丑", "油", "腻"];
        var posList = [cc.v2(-280, 280), cc.v2(-280, 0), cc.v2(-280, -280), cc.v2(280, 280), cc.v2(280, 0), cc.v2(280, -280)];
        for (var i = 0; i < labList.length; i++) {
            var LabNode = this.newLabNode();
            this.waveNode.push(LabNode.node);
            LabNode.init(labList[i], this.player.getComponent(levelAvoidPlayer_1.default), {
                moveType: 0,
                moveSpeed: 1.5,
                startPos: posList[i] //cc.v2(data_control.getRandNumberOfArrayTwo([-280, 280]), data_control.getRandNumberOfArrayTwo([-380, 380]))
            }, this, 1.25);
            LabNode.startAvoid();
        }
        this.scheduleAny(function () {
            var lab = labList[Math.floor(data_control_1.default.getRandNumberOfArrayTwo([0, labList.length]))];
            var LabNode = _this.newLabNode();
            _this.waveNode.push(LabNode.node);
            LabNode.node.scale = 1.5;
            LabNode.init(lab, _this.player.getComponent(levelAvoidPlayer_1.default), {
                moveType: 0,
                moveSpeed: 1.5,
                startPos: cc.v2(data_control_1.default.getRandNumberOfArrayTwo([-280, 280]), data_control_1.default.getRandNumberOfArrayTwo([-380, 380]))
            }, _this, 1.25);
            LabNode.startAvoid();
        }, 0.5);
    };
    level29.prototype.wave4 = function () {
        var _this = this;
        var posAry = [
            cc.v2(-255, 355),
            cc.v2(255, 355),
            cc.v2(-255, -355),
            cc.v2(255, -355),
        ];
        var posAryCopy = data_control_1.default.randomSortArray(posAry.concat());
        var chats = ["披萨", "熏火腿", "五香豆", "担担面", "叉烧包", "虾饺", "章鱼小丸子", "紫菜", "奥尔良烤翅", "狗不理包子", "黑森林", "布朗尼", "提拉米苏", "牛排", "牛肉干", "奶昔", "奶茶", "双皮奶", "手抓饼", "巧克力", "咖喱鱼丸", "鱼腐", "寿司", "北极贝", "三文鱼", "冰激凌", "炒面", "三文治", "鸡翅", "意大利面", "烧烤", "鳗鱼饭三吃", "拉面", "熟寿司", "荞麦面"];
        var createCount = 10;
        var interval = 1;
        var chatCopy = data_control_1.default.randomSortArray(chats.concat());
        for (var i = 0; i < createCount; i++) {
            this.scheduleOn(function () {
                if (chatCopy.length <= 0) {
                    chatCopy = data_control_1.default.randomSortArray(chats.concat());
                }
                var chat = chatCopy.pop();
                var LabNode = _this.newLabNode();
                if (posAryCopy.length <= 0) {
                    posAryCopy = data_control_1.default.randomSortArray(posAry.concat());
                }
                var pos = posAryCopy.pop();
                var dir = _this.player.getPosition().sub(pos).normalize();
                LabNode.init(chat, _this.player.getComponent(levelAvoidPlayer_1.default), {
                    moveType: 1,
                    moveSpeed: 6,
                    startPos: pos,
                    moveDirection: dir
                }, _this);
                LabNode.startAvoid();
                _this.waveNode.push(LabNode.node);
            }, i * interval);
        }
        this.scheduleOn(function () {
            _this.wave2();
        }, createCount * interval + 3);
    };
    level29.prototype.Lose = function (time) {
        this.unscheduleAllCallbacks();
        var pos = this.player;
        var jumpTime = cc.v3(100, -1000).sub(this.player.position).mag() / 800;
        // managers().soundMgr.playSound("fontChase/death").then();
        cc.tween(this.player)
            .parallel(cc.tween(this.player).bezierTo(jumpTime, this.player.getPosition(), cc.v2(this.player.x + 200, this.player.y + 500), cc.v2(this.player.x + 400, this.player.y - 1000)), cc.tween(this.player).to(4, { angle: -3000 }))
            .start();
        _super.prototype.Lose.call(this, jumpTime);
    };
    level29.prototype.Win = function (time, jyIndex, userStr) {
        var _this = this;
        this.unscheduleAllCallbacks();
        var endScale = this.player.scale;
        gameEngine_1.managers().soundMgr.playSound("fontChase/win", function () { });
        cc.tween(this.player)
            .to(0.2, { scale: 0.6 })
            .call(function () {
            _this.player.getChildByName("spwin").active = true;
        })
            .delay(2)
            .call(function () {
            var bo = _this.player.getChildByName("bo");
            bo.active = true;
            cc.tween(bo)
                .to(1, { scale: 5 })
                .call(function () {
                bo.active = false;
            })
                .start();
        })
            .to(0.2, { scale: 1 })
            .call(function () {
            var _loop_5 = function (node) {
                cc.tween(node)
                    .to(0.1, { scale: 1.1, opacity: 255 })
                    .to(0.1, { scale: 1, opacity: 100 })
                    .to(0.1, { scale: 1.1, opacity: 255 })
                    .to(0.1, { scale: 1, opacity: 100 })
                    .to(0.3, { scaleX: 1.2, scaleY: 0.8, opacity: 0 })
                    .call(function () {
                    node.destroy();
                })
                    .start();
            };
            for (var _i = 0, _a = _this.waveNode; _i < _a.length; _i++) {
                var node = _a[_i];
                _loop_5(node);
            }
            _super.prototype.Win.call(_this, 3);
        })
            .start();
    };
    level29 = __decorate([
        ccclass
    ], level29);
    return level29;
}(levelAvoidBase_1.default));
exports.default = level29;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsQXZvaWRcXGxldmVsMjlcXGxldmVsMjkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkRBQWdFO0FBQ2hFLHNFQUFpRTtBQUlqRSw2REFBd0Q7QUFDeEQsb0RBQStDO0FBRXpDLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBRzVDO0lBQXFDLDJCQUFjO0lBQW5EO1FBQUEscUVBcVVDO1FBL1NHLGNBQVEsR0FBYyxFQUFFLENBQUM7O0lBK1M3QixDQUFDO0lBcFVTLHNCQUFJLEdBQVYsVUFBVyxJQUF3Qjt1Q0FBRyxPQUFPOzs7NEJBQ3pDLHFCQUFNLGlCQUFNLElBQUksWUFBQyxJQUFJLENBQUMsRUFBQTs7d0JBQXRCLFNBQXNCLENBQUE7d0JBQ3RCLG9CQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsUUFBUSxDQUFDLGVBQWUsQ0FBQyxXQUFXLENBQUMsQ0FBQzs7Ozs7S0FTNUQ7SUFFRCw4QkFBWSxHQUFaO1FBQ0ksaUJBQU0sWUFBWSxXQUFFLENBQUM7UUFFckIsc0VBQXNFO1FBQ3RFLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQztRQUNiLGdCQUFnQjtJQUVwQixDQUFDO0lBRUQsdUJBQUssR0FBTDtRQUFBLGlCQTZGQztRQTNGRyxJQUFJLFFBQVEsR0FBYztZQUN0QixFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUM7WUFDM0MsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO1lBQzNDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEVBQUUsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztZQUMzQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUM7WUFDM0MsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO1lBQzVDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztTQUMvQyxDQUFBO1FBQ0QsSUFBSSxRQUFRLEdBQWM7WUFDdEIsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsRUFBRSxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO1lBQzNDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztZQUM1QyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUM7WUFDNUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO1lBQzVDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztZQUM1QyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUM7U0FDL0MsQ0FBQTtRQUVELElBQUksVUFBVSxHQUFjO1lBQ3hCLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxFQUFFLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUM7WUFDMUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztZQUMzQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO1lBQzNDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxHQUFHLENBQUM7WUFDM0MsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxHQUFHLEdBQUcsQ0FBQztZQUMzQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsR0FBRyxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO1NBQzlDLENBQUE7UUFFRCxJQUFJLFVBQVUsR0FBYztZQUN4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RSxLQUFLLEVBQUUsR0FBRyxFQUFFLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQztxQkFDckMsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLEtBQUssRUFBRSxDQUFDLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDO3FCQUNuQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsTUFBTSxFQUFFLEdBQUcsRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsQ0FBQztxQkFDakQsSUFBSSxDQUFDO29CQUNGLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQTtnQkFDbEIsQ0FBQyxDQUFDO3FCQUNELEtBQUssRUFBRSxDQUFBOztZQVZoQixLQUFpQixVQUFhLEVBQWIsS0FBQSxLQUFJLENBQUMsUUFBUSxFQUFiLGNBQWEsRUFBYixJQUFhO2dCQUF6QixJQUFJLElBQUksU0FBQTt3QkFBSixJQUFJO2FBV1o7WUFDRCxpQkFBTSxHQUFHLGFBQUMsQ0FBQyxDQUFDLENBQUE7UUFDaEIsQ0FBQyxDQUFDO2FBQ0QsS0FBSyxFQUFFLENBQUE7SUFFaEIsQ0FBQztJQXBVZ0IsT0FBTztRQUQzQixPQUFPO09BQ2EsT0FBTyxDQXFVM0I7SUFBRCxjQUFDO0NBclVELEFBcVVDLENBclVvQyx3QkFBYyxHQXFVbEQ7a0JBclVvQixPQUFPIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IE8xSEQsIHsgbWFuYWdlcnMgfSBmcm9tIFwiLi4vLi4vLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2xpYnMvZGF0YV9jb250cm9sXCI7XG5pbXBvcnQgeyBJTm9ybWFsTGV2ZWxTdHJ1Y3QgfSBmcm9tIFwiLi4vLi4vLi4vLi4vR2FtZS9JbnRlcmZhY2VcIjtcbmltcG9ydCB0aXBzUGFnZVNwTm9kZSBmcm9tIFwiLi4vLi4vLi4vLi4vR2FtZS9PYmovdGlwc1BhZ2VTcE5vZGVcIjtcbmltcG9ydCBsZXZlbEF2b2lkRW5lbXksIHsgRW5lbXlNb3ZlVHlwZSB9IGZyb20gXCIuLi9iYXNlL2xldmVsQXZvaWRFbmVteVwiO1xuaW1wb3J0IGxldmVsQXZvaWRQbGF5ZXIgZnJvbSBcIi4uL2Jhc2UvbGV2ZWxBdm9pZFBsYXllclwiO1xuaW1wb3J0IGxldmVsQXZvaWRCYXNlIGZyb20gXCIuLi9sZXZlbEF2b2lkQmFzZVwiO1xuXG5jb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgbGV2ZWwyOSBleHRlbmRzIGxldmVsQXZvaWRCYXNlIHtcbiAgICBhc3luYyBJbml0KGluZm86IElOb3JtYWxMZXZlbFN0cnVjdCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBhd2FpdCBzdXBlci5Jbml0KGluZm8pXG4gICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5zb3VuZE1nci5sb2FkU291bmRCdW5kbGUoXCJmb250Q2hhc2VcIik7XG4gICAgICAgIC8vIHRoaXMubm9kZV9tYS5ub2RlLm9wYWNpdHkgPSAwO1xuICAgICAgICAvLyB0aGlzLm5vZGVfbWEuaW5pdChcIumprFwiLCB0aGlzLnBsYXllci5nZXRDb21wb25lbnQobGV2ZWxBdm9pZFBsYXllciksIHtcbiAgICAgICAgLy8gICAgIG1vdmVUeXBlOiAyLFxuICAgICAgICAvLyAgICAgbW92ZVNwZWVkOiAxMCxcbiAgICAgICAgLy8gICAgIHN0YXJ0UG9zOiB0aGlzLm5vZGVfbWEubm9kZS5nZXRQb3NpdGlvbigpLFxuICAgICAgICAvLyAgICAgYXR0UmFuZ2xlUG9zOiBjYy52MigzMDAsIDEwMClcbiAgICAgICAgLy8gfSwgdGhpcylcbiAgICAgICAgLy8gdGhpcy5ub2RlX21hLnN0YXJ0QXZvaWQoKVxuICAgIH1cblxuICAgIHNldEdhbWVTdGFydCgpIHtcbiAgICAgICAgc3VwZXIuc2V0R2FtZVN0YXJ0KCk7XG5cbiAgICAgICAgLy8gbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJsZXZlbDI5L3NvdW5kL3N0YXJ0R2FtZVwiLCAoKSA9PiB7IH0pXG4gICAgICAgIHRoaXMud2F2ZTEoKTtcbiAgICAgICAgLy8gdGhpcy53YXZlMygpO1xuXG4gICAgfVxuICAgIHdhdmVOb2RlOiBjYy5Ob2RlW10gPSBbXTtcbiAgICB3YXZlMSgpIHtcblxuICAgICAgICBsZXQgenVvVXBQb3M6IGNjLlZlYzJbXSA9IFtcbiAgICAgICAgICAgIGNjLnYyKC0xLCAwKS5yb3RhdGVTZWxmKDQwICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgICAgICBjYy52MigtMSwgMCkucm90YXRlU2VsZig1NSAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoLTEsIDApLnJvdGF0ZVNlbGYoNzAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKC0xLCAwKS5yb3RhdGVTZWxmKDg1ICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgICAgICBjYy52MigtMSwgMCkucm90YXRlU2VsZigxMDAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKC0xLCAwKS5yb3RhdGVTZWxmKDExNSAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICBdXG4gICAgICAgIGxldCB5b3VVcFBvczogY2MuVmVjMltdID0gW1xuICAgICAgICAgICAgY2MudjIoLTEsIDApLnJvdGF0ZVNlbGYoOTAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKC0xLCAwKS5yb3RhdGVTZWxmKDEwMCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoLTEsIDApLnJvdGF0ZVNlbGYoMTEwICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgICAgICBjYy52MigtMSwgMCkucm90YXRlU2VsZigxMjAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKC0xLCAwKS5yb3RhdGVTZWxmKDEzMCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoLTEsIDApLnJvdGF0ZVNlbGYoMTQwICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgIF1cblxuICAgICAgICBsZXQgenVvRG93blBvczogY2MuVmVjMltdID0gW1xuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZig5MCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZigxMDAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKDEsIDApLnJvdGF0ZVNlbGYoMTEwICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgICAgICBjYy52MigxLCAwKS5yb3RhdGVTZWxmKDEyMCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZigxMzAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKDEsIDApLnJvdGF0ZVNlbGYoMTQwICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgIF1cblxuICAgICAgICBsZXQgeW91RG93blBvczogY2MuVmVjMltdID0gW1xuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZig2MCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZig3MCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZig4MCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZig5MCAqIE1hdGguUEkgLyAxODApLFxuICAgICAgICAgICAgY2MudjIoMSwgMCkucm90YXRlU2VsZigxMDAgKiBNYXRoLlBJIC8gMTgwKSxcbiAgICAgICAgICAgIGNjLnYyKDEsIDApLnJvdGF0ZVNlbGYoMTEwICogTWF0aC5QSSAvIDE4MCksXG4gICAgICAgIF1cblxuICAgICAgICBsZXQgY2hhdHM6c3RyaW5nW10gPSBbXCLlkoBcIixcIuWavFwiLFwi5ZCeXCIsXCLlkr1cIixcIuWVllwiLFwi6IKJXCIsXCLpo59cIixcIuWQg1wiLFwi5ZadXCIsXCLppZVcIixcIumkrlwiXTtcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uKCgpID0+IHtcbiAgICAgICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwzOyBqKyspIHtcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgICAgICAgICAgICAgICAgICBsZXQgY2hhdDpzdHJpbmcgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KGNoYXRzKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zY2hlZHVsZU9uKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBMYWJOb2RlID0gdGhpcy5uZXdMYWJOb2RlKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgcG9zID0gaiAlIDIgPT0gMCA/IHp1b1VwUG9zW2ldIDogeW91VXBQb3NbaV1cbiAgICAgICAgICAgICAgICAgICAgICAgIExhYk5vZGUuaW5pdChjaGF0LCB0aGlzLnBsYXllci5nZXRDb21wb25lbnQobGV2ZWxBdm9pZFBsYXllciksIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb3ZlVHlwZTogMSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb3ZlU3BlZWQ6IDUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhcnRQb3M6IGNjLnYyKDAsMzU1KSwgIC8vdGhpcy5ub2RlX21hLm5vZGUuZ2V0UG9zaXRpb24oKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb3ZlRGlyZWN0aW9uOiBwb3NcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIHRoaXMpXG4gICAgICAgICAgICAgICAgICAgICAgICBMYWJOb2RlLnN0YXJ0QXZvaWQoKVxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy53YXZlTm9kZS5wdXNoKExhYk5vZGUubm9kZSlcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJmb250Q2hhc2Uvc2hvdFwiLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIDAuNSk7XG4gICAgICAgICAgICAgICAgICAgIH0sIGogKiAwLjUpXG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sIDEpO1xuXG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbigoKSA9PiB7XG4gICAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IDM7IGorKykge1xuICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICAgICAgICAgICAgICAgIGxldCBjaGF0OnN0cmluZyA9IGRhdGFfY29udHJvbC5nZXRSYW5kSXRlbU9mQXJyYXkoY2hhdHMpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IExhYk5vZGUgPSB0aGlzLm5ld0xhYk5vZGUoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBwb3MgPSBqICUgMiA9PSAwID8geW91RG93blBvc1tpXSA6IHp1b0Rvd25Qb3NbaV1cbiAgICAgICAgICAgICAgICAgICAgICAgIExhYk5vZGUuaW5pdChjaGF0LCB0aGlzLnBsYXllci5nZXRDb21wb25lbnQobGV2ZWxBdm9pZFBsYXllciksIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb3ZlVHlwZTogMSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb3ZlU3BlZWQ6IDUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhcnRQb3M6IGNjLnYyKDAsLTM1NSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbW92ZURpcmVjdGlvbjogcG9zXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCB0aGlzKVxuICAgICAgICAgICAgICAgICAgICAgICAgTGFiTm9kZS5zdGFydEF2b2lkKClcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMud2F2ZU5vZGUucHVzaChMYWJOb2RlLm5vZGUpXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCkgPT4ge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJmb250Q2hhc2Uvc2hvdFwiLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sIDAuMylcbiAgICAgICAgICAgICAgICAgICAgfSwgaiAqIDAuNSlcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgfSwgNClcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uKCgpID0+IHtcbiAgICAgICAgICAgIGZvciAobGV0IG5vZGUgb2YgdGhpcy53YXZlTm9kZSkgbm9kZS5kZXN0cm95KClcbiAgICAgICAgICAgIHRoaXMud2F2ZU5vZGUgPSBbXVxuICAgICAgICAgICAgdGhpcy53YXZlNCgpXG4gICAgICAgIH0sIDgpXG4gICAgfVxuICAgIHdhdmUyKCkge1xuXG4gICAgICAgIC8vIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKFwibGV2ZWwyOS9zb3VuZC9tenRjXCIpXG4gICAgICAgIC8vIGNjLnR3ZWVuKHRoaXMubm9kZV9tYS5ub2RlKVxuICAgICAgICAvLyAgICAgLnRvKDAuMiwgeyBzY2FsZTogMCB9KVxuICAgICAgICAvLyAgICAgLmRlbGF5KDEpXG4gICAgICAgIC8vICAgICAuY2FsbCgoKSA9PiB7XG4gICAgICAgIC8vICAgICAgICAgdGhpcy5ub2RlX21hLmxhYi5zdHJpbmcgPSBcIuS6ulwiXG4gICAgICAgIC8vICAgICAgICAgdGhpcy5ub2RlX21hLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJtYXJlblwiKS5hY3RpdmUgPSB0cnVlO1xuXG4gICAgICAgIC8vICAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJsZXZlbDI5L3NvdW5kL21hcmVuXCIpXG4gICAgICAgIC8vICAgICAgICAgdGhpcy5zY2hlZHVsZU9uKCgpID0+IHtcbiAgICAgICAgLy8gICAgICAgICAgICAgdGhpcy5ub2RlX21hLm5vZGUuZ2V0Q2hpbGRCeU5hbWUoXCJtYXJlblwiKS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgLy8gICAgICAgICB9LCA0KVxuICAgICAgICAvLyAgICAgfSlcbiAgICAgICAgLy8gICAgIC50bygwLjIsIHsgc2NhbGU6IDEgfSlcbiAgICAgICAgLy8gICAgIC5zdGFydCgpXG5cbiAgICAgICAgbGV0IHN0ckxpc3Q6IHN0cmluZ1tdID0gW1xuICAgICAgICAgICAgXCLkvaBcXG7lpb1cXG7vvIxcXG7lsI9cXG7ogqVcXG7njKtcIixcbiAgICAgICAgICAgIFwi5b+DXFxu5bm/XFxu5L2TXFxu6IKlXCIsXG4gICAgICAgICAgICBcIuS9k1xcbumHjVxcbueEplxcbuiZkVwiLFxuICAgICAgICAgICAgXCLog5ZcXG7lvpdcXG7nm7hcXG7kurJcXG7lr7lcXG7osaFcXG7ov55cXG7lpJxcXG7ot5FcXG7ot69cXG5cIixcbiAgICAgICAgICAgIFwi5L2gXFxu6L+ZXFxu5LmIXFxu6IOWXFxu77yMXFxu5qC5XFxu5pysXFxu5LmwXFxu5LiNXFxu5YiwXFxu6KGjXFxu5pyNXCIsXG4gICAgICAgICAgICBcIuS9oFxcbuiDllxcbuaIkFxcbui/mVxcbuagt1xcbu+8jFxcbui/mFxcbuiDvVxcbuWrgVxcbueahFxcbuWHulxcbuWOu1wiLFxuICAgICAgICAgICAgXCLkvaBcXG7otbBcXG7ov4dcXG7nmoRcXG7ml7ZcXG7lgJlcXG7vvIxcXG7miJFcXG7mhJ9cXG7op4lcXG7lnLBcXG7lnKhcXG7poqRcXG7mipZcIixcbiAgICAgICAgICAgIFwi5L2gXFxu5LiNXFxu6IOWXFxu77yMXFxu5Y+qXFxu5pivXFxu54WnXFxu54mHXFxu55qEXFxu56m6XFxu6Ze0XFxu5bCPXFxu5LqGXFxu54K5XCIsXG4gICAgICAgICAgICBcIuavj1xcbuWkqVxcbumDvVxcbuWcqFxcbuaoqlxcbuWQkVxcbuWPkVxcbuWxlVwiLFxuICAgICAgICAgICAgXCLnlLVcXG7moq9cXG7otoVcXG7ph41cXG7vvIxcXG7lpKdcXG7lrrZcXG7lhahcXG7pg71cXG7nnItcXG7nnYBcXG7kvaBcIixcbiAgICAgICAgICAgIFwi5LiAXFxu55m9XFxu6YGuXFxu55m+XFxu5LiRXFxu77yMXFxu5LiAXFxu6IOWXFxu5q+BXFxu5omAXFxu5pyJXFxuXCIsXG4gICAgICAgICAgICBcIuWPqlxcbuaYr1xcbumqqFxcbuaetlxcbuWkp1xcbu+8jFxcbuaJjVxcbuS4jVxcbuaYr1xcbuiDllxcblwiLFxuICAgICAgICAgICAgXCLkuI1cXG7lpb1cXG7mhI9cXG7mgJ1cXG7vvIxcXG7ov5lcXG7ph4xcXG7msqFcXG7mnIlcXG7kvaBcXG7nmoRcXG7lsLpcXG7noIFcIixcbiAgICAgICAgICAgIFwi56uZXFxu6L+cXFxu54K5XFxu77yMXFxu5L2gXFxu5oyhXFxu5oiRXFxu5L+hXFxu5Y+3XFxu5LqGXCIsXG4gICAgICAgICAgICBcIueHlVxcbueYplxcbueOr1xcbuiCpVxcbu+8jFxcbuS9oFxcbuaYr1xcbuacgFxcbuWQjlxcbuS4gFxcbumhuVwiXG4gICAgICAgIF1cbiAgICAgICAgbGV0IHBvc1lMaXN0ID0gWy0yNTAsIC0yMDAsIC0xNTAsIC03NSwgMCwgNzUsIDE1MCwgMjAwLCAyNTBdXG4gICAgICAgIGxldCB5TGlzdCA9IHBvc1lMaXN0LmNvbmNhdCgpXG4gICAgICAgIGxldCB0ZW1wU3RyTGlzdCA9IHN0ckxpc3QuY29uY2F0KCk7XG4gICAgICAgIHN0ckxpc3Quc29ydCgoYSwgYikgPT4geyByZXR1cm4gTWF0aC5yYW5kb20oKSA8IDAuNSA/IDEgOiAtMSB9KVxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDMwOyBpKyspIHtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gY2MudHdlZW4odGhpcy5ub2RlKVxuICAgICAgICAgICAgICAgIC8vICAgICAuZGVsYXkoaSAqIDAuNSlcbiAgICAgICAgICAgICAgICAvLyAuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IHggPSBNYXRoLnJhbmRvbSgpIDwgMC41ID8gLTEwMDAgOiAxMDAwO1xuXG4gICAgICAgICAgICAgICAgaWYgKHlMaXN0Lmxlbmd0aCA9PSAwKSB5TGlzdCA9IHBvc1lMaXN0LmNvbmNhdCgpXG4gICAgICAgICAgICAgICAgbGV0IGluZGV4b2YgPSBNYXRoLmZsb29yKGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbMCwgeUxpc3QubGVuZ3RoXSkpXG4gICAgICAgICAgICAgICAgbGV0IHN0YXJ0UG9zID0gY2MudjIoeUxpc3RbaW5kZXhvZl0seCk7XG4gICAgICAgICAgICAgICAgeUxpc3Quc3BsaWNlKGluZGV4b2YsIDEpXG5cbiAgICAgICAgICAgICAgICBsZXQgbW92ZURpcmVjdGlvbiA9IGNjLnYyKDAseCA+IDAgPyAtMSA6IDEpXG4gICAgICAgICAgICAgICAgbGV0IExhYk5vZGUgPSB0aGlzLm5ld0xhYk5vZGUoKTtcblxuICAgICAgICAgICAgICAgIGlmICh0ZW1wU3RyTGlzdC5sZW5ndGggPT0gMCkgdGVtcFN0ckxpc3QgPSBzdHJMaXN0LmNvbmNhdCgpO1xuICAgICAgICAgICAgICAgIGxldCBzdHJJbmRleCA9IE1hdGguZmxvb3IoZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFswLCB0ZW1wU3RyTGlzdC5sZW5ndGhdKSlcbiAgICAgICAgICAgICAgICBsZXQgc3RyID0gdGVtcFN0ckxpc3Rbc3RySW5kZXhdO1xuICAgICAgICAgICAgICAgIHRlbXBTdHJMaXN0LnNwbGljZShzdHJJbmRleCwgMClcblxuICAgICAgICAgICAgICAgIExhYk5vZGUuaW5pdChzdHIsIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgICAgICAgICAgICAgICAgICBtb3ZlVHlwZTogMSxcbiAgICAgICAgICAgICAgICAgICAgbW92ZVNwZWVkOiA1LFxuICAgICAgICAgICAgICAgICAgICBzdGFydFBvczogc3RhcnRQb3MsXG4gICAgICAgICAgICAgICAgICAgIG1vdmVEaXJlY3Rpb246IG1vdmVEaXJlY3Rpb25cbiAgICAgICAgICAgICAgICB9LCB0aGlzKVxuICAgICAgICAgICAgICAgIExhYk5vZGUuc3RhcnRBdm9pZCgpXG4gICAgICAgICAgICAgICAgdGhpcy53YXZlTm9kZS5wdXNoKExhYk5vZGUubm9kZSlcbiAgICAgICAgICAgICAgICAvLyB9KVxuICAgICAgICAgICAgICAgIC8vIC5zdGFydCgpXG4gICAgICAgICAgICB9LCBpICogMC41KVxuICAgICAgICB9XG5cblxuICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCkgPT4ge1xuXG4gICAgICAgICAgICBmb3IgKGxldCBub2RlIG9mIHRoaXMud2F2ZU5vZGUpIG5vZGUuZGVzdHJveSgpXG4gICAgICAgICAgICB0aGlzLndhdmVOb2RlID0gW11cbiAgICAgICAgICAgIHRoaXMud2F2ZTMoKVxuICAgICAgICB9LCAyMClcbiAgICB9XG5cbiAgICB3YXZlMygpIHtcbiAgICAgICAgLy8gdGhpcy5ub2RlX21hLnN0YXJ0QXZvaWQoZmFsc2UpO1xuICAgICAgICBsZXQgbGFiTGlzdDogc3RyaW5nW10gPSBbXCLogqVcIiwgXCLog5ZcIiwgXCLkuJFcIiwgXCLmsrlcIiwgXCLohbtcIl1cbiAgICAgICAgbGV0IHBvc0xpc3Q6IGNjLlZlYzJbXSA9IFtjYy52MigtMjgwLCAyODApLCBjYy52MigtMjgwLCAwKSwgY2MudjIoLTI4MCwgLTI4MCksIGNjLnYyKDI4MCwgMjgwKSwgY2MudjIoMjgwLCAwKSwgY2MudjIoMjgwLCAtMjgwKV1cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsYWJMaXN0Lmxlbmd0aDsgaSsrKSB7XG5cbiAgICAgICAgICAgIGxldCBMYWJOb2RlID0gdGhpcy5uZXdMYWJOb2RlKCk7XG4gICAgICAgICAgICB0aGlzLndhdmVOb2RlLnB1c2goTGFiTm9kZS5ub2RlKVxuICAgICAgICAgICAgTGFiTm9kZS5pbml0KGxhYkxpc3RbaV0sIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgICAgICAgICAgICAgIG1vdmVUeXBlOiAwLFxuICAgICAgICAgICAgICAgIG1vdmVTcGVlZDogMS41LFxuICAgICAgICAgICAgICAgIHN0YXJ0UG9zOiBwb3NMaXN0W2ldLy9jYy52MihkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWy0yODAsIDI4MF0pLCBkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWy0zODAsIDM4MF0pKVxuICAgICAgICAgICAgfSwgdGhpcywxLjI1KVxuICAgICAgICAgICAgTGFiTm9kZS5zdGFydEF2b2lkKClcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNjaGVkdWxlQW55KCgpID0+IHtcbiAgICAgICAgICAgIGxldCBsYWIgPSBsYWJMaXN0W01hdGguZmxvb3IoZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFswLCBsYWJMaXN0Lmxlbmd0aF0pKV1cbiAgICAgICAgICAgIGxldCBMYWJOb2RlID0gdGhpcy5uZXdMYWJOb2RlKCk7XG4gICAgICAgICAgICB0aGlzLndhdmVOb2RlLnB1c2goTGFiTm9kZS5ub2RlKVxuICAgICAgICAgICAgTGFiTm9kZS5ub2RlLnNjYWxlID0gMS41XG4gICAgICAgICAgICBMYWJOb2RlLmluaXQobGFiLCB0aGlzLnBsYXllci5nZXRDb21wb25lbnQobGV2ZWxBdm9pZFBsYXllciksIHtcbiAgICAgICAgICAgICAgICBtb3ZlVHlwZTogMCxcbiAgICAgICAgICAgICAgICBtb3ZlU3BlZWQ6IDEuNSxcbiAgICAgICAgICAgICAgICBzdGFydFBvczogY2MudjIoZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFstMjgwLCAyODBdKSwgZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFstMzgwLCAzODBdKSlcbiAgICAgICAgICAgIH0sIHRoaXMsMS4yNSlcbiAgICAgICAgICAgIExhYk5vZGUuc3RhcnRBdm9pZCgpXG4gICAgICAgIH0sIDAuNSlcbiAgICB9XG5cbiAgICB3YXZlNCgpe1xuICAgICAgICBsZXQgcG9zQXJ5OmNjLlZlYzJbXSA9IFtcbiAgICAgICAgICAgIGNjLnYyKC0yNTUsMzU1KSxcbiAgICAgICAgICAgIGNjLnYyKDI1NSwzNTUpLFxuICAgICAgICAgICAgY2MudjIoLTI1NSwtMzU1KSxcbiAgICAgICAgICAgIGNjLnYyKDI1NSwtMzU1KSxcbiAgICAgICAgXTtcblxuICAgICAgICBsZXQgcG9zQXJ5Q29weTpjYy5WZWMyW10gPSBkYXRhX2NvbnRyb2wucmFuZG9tU29ydEFycmF5KHBvc0FyeS5jb25jYXQoKSk7XG5cbiAgICAgICAgbGV0IGNoYXRzOnN0cmluZ1tdID0gW1wi5oqr6JCoXCIsXCLnho/ngavohb9cIixcIuS6lOmmmeixhlwiLFwi5ouF5ouF6Z2iXCIsXCLlj4nng6fljIVcIixcIuiZvumlulwiLFwi56ug6bG85bCP5Li45a2QXCIsXCLntKvoj5xcIixcIuWlpeWwlOiJr+eDpOe/hVwiLFwi54uX5LiN55CG5YyF5a2QXCIsXCLpu5Hmo67mnpdcIixcIuW4g+acl+WwvFwiLFwi5o+Q5ouJ57Gz6IuPXCIsXCLniZvmjpJcIixcIueJm+iCieW5slwiLFwi5aW25piUXCIsXCLlpbbojLZcIixcIuWPjOearuWltlwiLFwi5omL5oqT6aW8XCIsXCLlt6flhYvliptcIixcIuWSluWWsemxvOS4uFwiLFwi6bG86IWQXCIsXCLlr7/lj7hcIixcIuWMl+aegei0nVwiLFwi5LiJ5paH6bG8XCIsXCLlhrDmv4Dlh4xcIixcIueCkumdolwiLFwi5LiJ5paH5rK7XCIsXCLpuKHnv4VcIixcIuaEj+Wkp+WIqemdolwiLFwi54On54OkXCIsXCLps5fpsbzppa3kuInlkINcIixcIuaLiemdolwiLFwi54af5a+/5Y+4XCIsXCLojZ7puqbpnaJcIl1cblxuICAgICAgICBsZXQgY3JlYXRlQ291bnQ6bnVtYmVyID0gMTA7XG4gICAgICAgIGxldCBpbnRlcnZhbDpudW1iZXIgPSAxO1xuICAgICAgICBsZXQgY2hhdENvcHkgPSBkYXRhX2NvbnRyb2wucmFuZG9tU29ydEFycmF5KGNoYXRzLmNvbmNhdCgpKTtcbiAgICAgICAgZm9yKGxldCBpID0gMDtpPGNyZWF0ZUNvdW50O2krKyl7XG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCk9PntcbiAgICAgICAgICAgICAgICBpZihjaGF0Q29weS5sZW5ndGggPD0wKXtcbiAgICAgICAgICAgICAgICAgICAgY2hhdENvcHkgPSBkYXRhX2NvbnRyb2wucmFuZG9tU29ydEFycmF5KGNoYXRzLmNvbmNhdCgpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGV0IGNoYXQ6c3RyaW5nID0gY2hhdENvcHkucG9wKCk7XG4gICAgICAgICAgICAgICAgbGV0IExhYk5vZGUgPSB0aGlzLm5ld0xhYk5vZGUoKTtcbiAgICAgICAgICAgICAgICBpZihwb3NBcnlDb3B5Lmxlbmd0aCA8PSAwKXtcbiAgICAgICAgICAgICAgICAgICAgcG9zQXJ5Q29weSA9IGRhdGFfY29udHJvbC5yYW5kb21Tb3J0QXJyYXkocG9zQXJ5LmNvbmNhdCgpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGV0IHBvcyA9IHBvc0FyeUNvcHkucG9wKCk7XG4gICAgICAgICAgICAgICAgbGV0IGRpciA9IHRoaXMucGxheWVyLmdldFBvc2l0aW9uKCkuc3ViKHBvcykubm9ybWFsaXplKCk7XG4gICAgICAgICAgICAgICAgTGFiTm9kZS5pbml0KGNoYXQsIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgICAgICAgICAgICAgICAgICBtb3ZlVHlwZTogMSxcbiAgICAgICAgICAgICAgICAgICAgbW92ZVNwZWVkOiA2LFxuICAgICAgICAgICAgICAgICAgICBzdGFydFBvczogcG9zLFxuICAgICAgICAgICAgICAgICAgICBtb3ZlRGlyZWN0aW9uOiBkaXJcbiAgICAgICAgICAgICAgICB9LCB0aGlzKVxuICAgICAgICAgICAgICAgIExhYk5vZGUuc3RhcnRBdm9pZCgpXG4gICAgICAgICAgICAgICAgdGhpcy53YXZlTm9kZS5wdXNoKExhYk5vZGUubm9kZSk7XG4gICAgICAgICAgICB9LGkgKiBpbnRlcnZhbCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCk9PntcbiAgICAgICAgICAgIHRoaXMud2F2ZTIoKTtcbiAgICAgICAgfSxjcmVhdGVDb3VudCAqIGludGVydmFsICsgMyk7XG4gICAgfVxuXG5cbiAgICBMb3NlKHRpbWU/OiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy51bnNjaGVkdWxlQWxsQ2FsbGJhY2tzKClcbiAgICAgICAgbGV0IHBvcyA9IHRoaXMucGxheWVyXG4gICAgICAgIGxldCBqdW1wVGltZSA9IGNjLnYzKDEwMCwgLTEwMDApLnN1Yih0aGlzLnBsYXllci5wb3NpdGlvbikubWFnKCkgLyA4MDBcbiAgICAgICAgLy8gbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJmb250Q2hhc2UvZGVhdGhcIikudGhlbigpO1xuICAgICAgICBjYy50d2Vlbih0aGlzLnBsYXllcilcbiAgICAgICAgICAgIC5wYXJhbGxlbChcbiAgICAgICAgICAgICAgICBjYy50d2Vlbih0aGlzLnBsYXllcikuYmV6aWVyVG8oanVtcFRpbWUsIHRoaXMucGxheWVyLmdldFBvc2l0aW9uKCksIGNjLnYyKHRoaXMucGxheWVyLnggKyAyMDAsIHRoaXMucGxheWVyLnkgKyA1MDApLCBjYy52Mih0aGlzLnBsYXllci54ICsgNDAwLCB0aGlzLnBsYXllci55IC0gMTAwMCkpLFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMucGxheWVyKS50byg0LCB7IGFuZ2xlOiAtMzAwMCB9KVxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgc3VwZXIuTG9zZShqdW1wVGltZSlcblxuICAgIH1cbiAgICBXaW4odGltZT86IG51bWJlciwganlJbmRleD86IG51bWJlciwgdXNlclN0cj86IHN0cmluZyk6IHZvaWQge1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGVBbGxDYWxsYmFja3MoKVxuICAgICAgICBsZXQgZW5kU2NhbGUgPSB0aGlzLnBsYXllci5zY2FsZVxuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImZvbnRDaGFzZS93aW5cIiwgKCkgPT4geyB9KVxuICAgICAgICBjYy50d2Vlbih0aGlzLnBsYXllcilcbiAgICAgICAgICAgIC50bygwLjIsIHsgc2NhbGU6IDAuNiB9KVxuICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMucGxheWVyLmdldENoaWxkQnlOYW1lKFwic3B3aW5cIikuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuZGVsYXkoMilcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICBsZXQgYm8gPSB0aGlzLnBsYXllci5nZXRDaGlsZEJ5TmFtZShcImJvXCIpXG4gICAgICAgICAgICAgICAgYm8uYWN0aXZlID0gdHJ1ZTtcblxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKGJvKVxuICAgICAgICAgICAgICAgICAgICAudG8oMSwgeyBzY2FsZTogNSB9KVxuICAgICAgICAgICAgICAgICAgICAuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBiby5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiAxIH0pXG4gICAgICAgICAgICAuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgZm9yIChsZXQgbm9kZSBvZiB0aGlzLndhdmVOb2RlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNjLnR3ZWVuKG5vZGUpXG4gICAgICAgICAgICAgICAgICAgICAgICAudG8oMC4xLCB7IHNjYWxlOiAxLjEsIG9wYWNpdHk6IDI1NSB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnRvKDAuMSwgeyBzY2FsZTogMSwgb3BhY2l0eTogMTAwIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAudG8oMC4xLCB7IHNjYWxlOiAxLjEsIG9wYWNpdHk6IDI1NSB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnRvKDAuMSwgeyBzY2FsZTogMSwgb3BhY2l0eTogMTAwIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAudG8oMC4zLCB7IHNjYWxlWDogMS4yLCBzY2FsZVk6IDAuOCwgb3BhY2l0eTogMCB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgc3VwZXIuV2luKDMpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLnN0YXJ0KClcblxuICAgIH1cbn0iXX0=