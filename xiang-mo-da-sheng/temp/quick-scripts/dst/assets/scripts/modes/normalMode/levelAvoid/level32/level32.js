
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/levelAvoid/level32/level32.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '408d7F0WBNK/qXu4IOgS3aQ', 'level32');
// scripts/modes/normalMode/levelAvoid/level32/level32.ts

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
var levelAvoidEnemy_1 = require("../base/levelAvoidEnemy");
var levelAvoidPlayer_1 = require("../base/levelAvoidPlayer");
var levelAvoidBase_1 = require("../levelAvoidBase");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var level32 = /** @class */ (function (_super) {
    __extends(level32, _super);
    function level32() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.waveNode = [];
        _this.wave1Node = [];
        _this.wave2Node = [];
        return _this;
    }
    level32.prototype.Init = function (info) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.Init.call(this, info)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    level32.prototype.setGameStart = function () {
        _super.prototype.setGameStart.call(this);
        // managers().soundMgr.playSound("level29/sound/startGame", () => { })
        this.wave3();
        // this.wave2();
        // this.wave3();
    };
    level32.prototype.wave1 = function () {
        var _this = this;
        this.scheduleOn(function () {
            gameEngine_1.managers().soundMgr.playSound("level32/sound/one", function () { });
        }, 2);
        var strListTargetY = 300;
        var strList = [
            "呃嘿哈喽，呃嘿呃就是",
            "刚刚在那边看到你",
            "感觉你闺蜜旁边的你",
            "还蛮可爱的"
        ];
        var starPosList = [
            cc.v2(-450, -300),
            cc.v2(-450, -600),
            cc.v2(0, -600),
            cc.v2(450, -600),
            cc.v2(450, -300)
        ];
        var delayTime = 0;
        var index = 0;
        for (var i = 0; i < strList.length; i++) {
            for (var j = 0; j < strList[i].length; j++) {
                index++;
            }
        }
        // 总时间为12秒
        var onceTime = 12 / index;
        index = 0;
        var speed = 30;
        var _loop_1 = function (i) {
            var list = strList[i].split("");
            var startPos = cc.v2((-44 * list.length / 2) + 22, strListTargetY - i * 60);
            var _loop_3 = function (j) {
                this_1.scheduleOn(function () {
                    var LabNode = _this.newLabNode();
                    _this.waveNode.push(LabNode.node);
                    _this.wave1Node.push(LabNode.node);
                    LabNode.init(list[j], _this.player.getComponent(levelAvoidPlayer_1.default), {
                        moveType: levelAvoidEnemy_1.EnemyMoveType.four,
                        moveSpeed: speed,
                        startPos: starPosList[index],
                        targetPos: [cc.v2(startPos.x + j * 44, startPos.y)]
                    }, _this);
                    LabNode.startAvoid();
                    index++;
                    index = index >= starPosList.length ? 0 : index;
                }, delayTime + j * onceTime);
            };
            for (var j = 0; j < list.length; j++) {
                _loop_3(j);
            }
            delayTime += list.length * onceTime;
        };
        var this_1 = this;
        for (var i = 0; i < strList.length; i++) {
            _loop_1(i);
        }
        var starPos2List = [
            cc.v2(-1000, -500),
            cc.v2(-1000, -1000),
            cc.v2(0, -1000),
            cc.v2(1000, -1000),
            cc.v2(1000, -500)
        ].sort(function () { return -1; });
        // 2
        delayTime = 0;
        var _loop_2 = function (i) {
            var list = strList[i].split("");
            var startPos = cc.v2((-44 * list.length / 2) + 22, strListTargetY - i * 60);
            var _loop_4 = function (j) {
                this_2.scheduleOn(function () {
                    var LabNode = _this.newLabNode();
                    _this.waveNode.push(LabNode.node);
                    _this.wave1Node.push(LabNode.node);
                    LabNode.init(list[j], _this.player.getComponent(levelAvoidPlayer_1.default), {
                        moveType: levelAvoidEnemy_1.EnemyMoveType.four,
                        moveSpeed: speed,
                        startPos: starPos2List[index],
                        targetPos: [cc.v2(startPos.x + j * 44, startPos.y)]
                    }, _this);
                    LabNode.startAvoid();
                    index++;
                    index = index >= starPosList.length ? 0 : index;
                }, delayTime + j * onceTime);
            };
            for (var j = 0; j < list.length; j++) {
                _loop_4(j);
            }
            delayTime += list.length * onceTime;
        };
        var this_2 = this;
        for (var i = 0; i < strList.length; i++) {
            _loop_2(i);
        }
        this.scheduleOn(function () {
            for (var _i = 0, _a = _this.wave1Node; _i < _a.length; _i++) {
                var node = _a[_i];
                var enemy = node.getComponent(levelAvoidEnemy_1.default);
                enemy.changeMoveData({
                    moveType: levelAvoidEnemy_1.EnemyMoveType.two,
                    moveSpeed: 30,
                    startPos: node.getPosition(),
                    moveDirection: cc.v2(0, -1)
                });
            }
        }, delayTime + 2);
        delayTime += 2;
        this.scheduleOn(function () {
            for (var _i = 0, _a = _this.waveNode; _i < _a.length; _i++) {
                var node = _a[_i];
                node.destroy();
            }
            _this.waveNode = [];
            _this.wave2();
        }, delayTime + 1);
    };
    level32.prototype.wave2 = function () { };
    level32.prototype.wave3 = function () {
        var _this = this;
        // this.node_ma.startAvoid(false);
        var labList = ["肥", "胖", "丑", "矮", "穷"];
        var posList = [cc.v2(-280, 280), cc.v2(-280, 0), cc.v2(-280, -280), cc.v2(280, 280), cc.v2(280, 0), cc.v2(280, -280)];
        for (var i = 0; i < labList.length; i++) {
            var LabNode = this.newLabNode();
            this.waveNode.push(LabNode.node);
            LabNode.init(labList[i], this.player.getComponent(levelAvoidPlayer_1.default), {
                moveType: 0,
                moveSpeed: 3,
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
                moveSpeed: 3,
                startPos: cc.v2(data_control_1.default.getRandNumberOfArrayTwo([-280, 280]), data_control_1.default.getRandNumberOfArrayTwo([-380, 380]))
            }, _this, 1.25);
            LabNode.startAvoid();
        }, 2);
    };
    // wave3() {
    //     this.node_tuo.startAvoid(false);
    //     // managers().soundMgr.playSound("mainSound/duobi/wave3_0")
    //     let labList: string[] = ["矮", "挫", "穷", "丑", "胖"]
    //     cc.tween(this.node_tuo.node)
    //         .to(0.5, { scale: 0 })
    //         .call(() => {
    //             this.node_tuo.node.destroy()
    //             // this.node_tuo.lab.fontSize = 60;
    //             // this.node_tuo.init("尬", this.player.getComponent(levelAvoidPlayer), {
    //             //     moveType: 0,
    //             //     moveSpeed: 3,
    //             //     startPos: cc.v2(0, 0)
    //             // }, this)
    //             // this.node_tuo.startAvoid();
    //         })
    //         .start()
    //     let posList: cc.Vec2[] = [cc.v2(-280, 280), cc.v2(-280, 0), cc.v2(-280, -280), cc.v2(280, 280), cc.v2(280, 0), cc.v2(280, -280)]
    //     let minScale = 0.5;
    //     let maxScale = 6;
    //     for (let i = 0; i < 6; i++) {
    //         let scale = data_control.getRandNumberOfArrayTwo([minScale, maxScale]);
    //         let LabNode = this.newLabNode();
    //         this.waveNode.push(LabNode.node)
    //         LabNode.init(labList[i], this.player.getComponent(levelAvoidPlayer), {
    //             moveType: EnemyMoveType.five,
    //             moveSpeed:3,
    //             startPos: posList[i],//cc.v2(data_control.getRandNumberOfArrayTwo([-280, 280]), data_control.getRandNumberOfArrayTwo([-380, 380]))
    //             rangleV4: new cc.Vec4(-280, 280, -380, 380)
    //         }, this, scale)
    //         LabNode.startAvoid()
    //         let way = 1;
    //         this.scheduleAny(() => {
    //             if (LabNode.scale > maxScale) {
    //                 way = -1;
    //             }
    //             else if (LabNode.scale < minScale) {
    //                 way = 1;
    //             }
    //             LabNode.scale += way * 0.06;
    //         })
    //     }
    //     // this.scheduleAny(() => {
    //     //     let lab = "尬";
    //     //     let LabNode = this.newLabNode();
    //     //     this.waveNode.push(LabNode.node)
    //     //     LabNode.node.scale = 1.5
    //     //     LabNode.init(lab, this.player.getComponent(levelAvoidPlayer), {
    //     //         moveType: 0,
    //     //         moveSpeed: 3,
    //     //         startPos: cc.v2((Math.random() > 0.5 ? 1 : -1) *data_control.getRandNumberOfArrayTwo([100, 280]), (Math.random() > 0.5 ? 1 : -1) * data_control.getRandNumberOfArrayTwo([100, 380]))
    //     //     }, this, 1.25)
    //     //     LabNode.startAvoid()
    //     // }, 1)
    // }
    level32.prototype.Lose = function (time) {
        this.unscheduleAllCallbacks();
        var pos = this.player;
        var jumpTime = cc.v3(100, -1000).sub(this.player.position).mag() / 800;
        // managers().soundMgr.playSound('mainSound/duobi/death').then();
        cc.tween(this.player)
            .parallel(cc.tween(this.player).bezierTo(jumpTime, this.player.getPosition(), cc.v2(this.player.x + 200, this.player.y + 500), cc.v2(this.player.x + 400, this.player.y - 1000)), cc.tween(this.player).to(4, { angle: -3000 }))
            .start();
        _super.prototype.Lose.call(this, jumpTime);
    };
    level32.prototype.Win = function (time, jyIndex, userStr) {
        var _this = this;
        this.unscheduleAllCallbacks();
        var endScale = this.player.scale;
        gameEngine_1.managers().soundMgr.playSound("fontChase/win").then();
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
    level32 = __decorate([
        ccclass
    ], level32);
    return level32;
}(levelAvoidBase_1.default));
exports.default = level32;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsQXZvaWRcXGxldmVsMzJcXGxldmVsMzIudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNkRBQWdFO0FBQ2hFLHNFQUFpRTtBQUVqRSwyREFBeUU7QUFDekUsNkRBQXdEO0FBQ3hELG9EQUErQztBQUV6QyxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUc1QztJQUFxQywyQkFBYztJQUFuRDtRQUFBLHFFQTJRQztRQTlQRyxjQUFRLEdBQWMsRUFBRSxDQUFDO1FBQ3pCLGVBQVMsR0FBYyxFQUFFLENBQUM7UUF3RzFCLGVBQVMsR0FBYyxFQUFFLENBQUE7O0lBcUo3QixDQUFDO0lBMVFTLHNCQUFJLEdBQVYsVUFBVyxJQUF3Qjt1Q0FBRyxPQUFPOzs7NEJBQ3pDLHFCQUFNLGlCQUFNLElBQUksWUFBQyxJQUFJLENBQUMsRUFBQTs7d0JBQXRCLFNBQXNCLENBQUE7Ozs7O0tBQ3pCO0lBQ0QsOEJBQVksR0FBWjtRQUNJLGlCQUFNLFlBQVksV0FBRSxDQUFDO1FBRXJCLHNFQUFzRTtRQUN0RSxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUM7UUFDYixnQkFBZ0I7UUFDaEIsZ0JBQWdCO0lBRXBCLENBQUM7SUFHRCx1QkFBSyxHQUFMO1FBQUEsaUJBc0dDO1FBckdHLElBQUksQ0FBQyxVQUFVLENBQUM7WUFDWixxQkFBUSxFQUFFLENBQUMsUUFBUSxDQUFDLFNBQVMsQ0FBQyxtQkFBbUIsRUFBRSxjQUFRLENBQUMsQ0FBQyxDQUFBO1FBQUEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxDQUFBO1FBQ3JFLElBQUksY0FBYyxHQUFXLEdBQUcsQ0FBQztRQUNqQyxJQUFJLE9BQU8sR0FBYTtZQUNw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IGZyb20gXCIuLi8uLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBkYXRhX2NvbnRyb2wgZnJvbSBcIi4uLy4uLy4uLy4uL2VuZ2luZXMvbGlicy9kYXRhX2NvbnRyb2xcIjtcbmltcG9ydCB7IElOb3JtYWxMZXZlbFN0cnVjdCB9IGZyb20gXCIuLi8uLi8uLi8uLi9HYW1lL0ludGVyZmFjZVwiO1xuaW1wb3J0IGxldmVsQXZvaWRFbmVteSwgeyBFbmVteU1vdmVUeXBlIH0gZnJvbSBcIi4uL2Jhc2UvbGV2ZWxBdm9pZEVuZW15XCI7XG5pbXBvcnQgbGV2ZWxBdm9pZFBsYXllciBmcm9tIFwiLi4vYmFzZS9sZXZlbEF2b2lkUGxheWVyXCI7XG5pbXBvcnQgbGV2ZWxBdm9pZEJhc2UgZnJvbSBcIi4uL2xldmVsQXZvaWRCYXNlXCI7XG5cbmNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBsZXZlbDMyIGV4dGVuZHMgbGV2ZWxBdm9pZEJhc2Uge1xuICAgIGFzeW5jIEluaXQoaW5mbzogSU5vcm1hbExldmVsU3RydWN0KTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIGF3YWl0IHN1cGVyLkluaXQoaW5mbylcbiAgICB9XG4gICAgc2V0R2FtZVN0YXJ0KCkge1xuICAgICAgICBzdXBlci5zZXRHYW1lU3RhcnQoKTtcblxuICAgICAgICAvLyBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImxldmVsMjkvc291bmQvc3RhcnRHYW1lXCIsICgpID0+IHsgfSlcbiAgICAgICAgdGhpcy53YXZlMygpO1xuICAgICAgICAvLyB0aGlzLndhdmUyKCk7XG4gICAgICAgIC8vIHRoaXMud2F2ZTMoKTtcblxuICAgIH1cbiAgICB3YXZlTm9kZTogY2MuTm9kZVtdID0gW107XG4gICAgd2F2ZTFOb2RlOiBjYy5Ob2RlW10gPSBbXTtcbiAgICB3YXZlMSgpIHtcbiAgICAgICAgdGhpcy5zY2hlZHVsZU9uKCgpPT57XG4gICAgICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImxldmVsMzIvc291bmQvb25lXCIsICgpID0+IHsgfSl9LDIpXG4gICAgICAgIGxldCBzdHJMaXN0VGFyZ2V0WTogbnVtYmVyID0gMzAwO1xuICAgICAgICBsZXQgc3RyTGlzdDogc3RyaW5nW10gPSBbXG4gICAgICAgICAgICBcIuWRg+WYv+WTiOWWve+8jOWRg+WYv+WRg+WwseaYr1wiLFxuICAgICAgICAgICAgXCLliJrliJrlnKjpgqPovrnnnIvliLDkvaBcIixcbiAgICAgICAgICAgIFwi5oSf6KeJ5L2g6Ze66Jyc5peB6L6555qE5L2gXCIsXG4gICAgICAgICAgICBcIui/mOibruWPr+eIseeahFwiXG4gICAgICAgIF1cbiAgICAgICAgbGV0IHN0YXJQb3NMaXN0OiBjYy5WZWMyW10gPSBbXG4gICAgICAgICAgICBjYy52MigtNDUwLCAtMzAwKSxcbiAgICAgICAgICAgIGNjLnYyKC00NTAsIC02MDApLFxuICAgICAgICAgICAgY2MudjIoMCwgLTYwMCksXG4gICAgICAgICAgICBjYy52Mig0NTAsIC02MDApLFxuICAgICAgICAgICAgY2MudjIoNDUwLCAtMzAwKVxuICAgICAgICBdXG4gICAgICAgIGxldCBkZWxheVRpbWUgPSAwO1xuICAgICAgICBsZXQgaW5kZXggPSAwO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ckxpc3QubGVuZ3RoOyBpKyspIHtcblxuICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCBzdHJMaXN0W2ldLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgICAgaW5kZXgrK1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIC8vIOaAu+aXtumXtOS4ujEy56eSXG4gICAgICAgIGxldCBvbmNlVGltZSA9IDEyIC8gaW5kZXg7XG4gICAgICAgIGluZGV4ID0gMDtcbiAgICAgICAgbGV0IHNwZWVkID0gMzBcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdHJMaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgbGlzdCA9IHN0ckxpc3RbaV0uc3BsaXQoXCJcIilcbiAgICAgICAgICAgIGxldCBzdGFydFBvcyA9IGNjLnYyKCgtNDQgKiBsaXN0Lmxlbmd0aCAvIDIpICsgMjIsIHN0ckxpc3RUYXJnZXRZIC0gaSAqIDYwKVxuICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCBsaXN0Lmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zY2hlZHVsZU9uKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IExhYk5vZGUgPSB0aGlzLm5ld0xhYk5vZGUoKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy53YXZlTm9kZS5wdXNoKExhYk5vZGUubm9kZSlcbiAgICAgICAgICAgICAgICAgICAgdGhpcy53YXZlMU5vZGUucHVzaChMYWJOb2RlLm5vZGUpXG4gICAgICAgICAgICAgICAgICAgIExhYk5vZGUuaW5pdChsaXN0W2pdLCB0aGlzLnBsYXllci5nZXRDb21wb25lbnQobGV2ZWxBdm9pZFBsYXllciksIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG1vdmVUeXBlOiBFbmVteU1vdmVUeXBlLmZvdXIsXG4gICAgICAgICAgICAgICAgICAgICAgICBtb3ZlU3BlZWQ6IHNwZWVkLFxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhcnRQb3M6IHN0YXJQb3NMaXN0W2luZGV4XSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldFBvczogW2NjLnYyKHN0YXJ0UG9zLnggKyBqICogNDQsIHN0YXJ0UG9zLnkpXVxuICAgICAgICAgICAgICAgICAgICB9LCB0aGlzKVxuICAgICAgICAgICAgICAgICAgICBMYWJOb2RlLnN0YXJ0QXZvaWQoKVxuXG4gICAgICAgICAgICAgICAgICAgIGluZGV4Kys7XG4gICAgICAgICAgICAgICAgICAgIGluZGV4ID0gaW5kZXggPj0gc3RhclBvc0xpc3QubGVuZ3RoID8gMCA6IGluZGV4XG4gICAgICAgICAgICAgICAgfSwgZGVsYXlUaW1lICsgaiAqIG9uY2VUaW1lKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBkZWxheVRpbWUgKz0gbGlzdC5sZW5ndGggKiBvbmNlVGltZVxuICAgICAgICB9XG4gICAgICAgIGxldCBzdGFyUG9zMkxpc3Q6IGNjLlZlYzJbXSA9IFtcbiAgICAgICAgICAgIGNjLnYyKC0xMDAwLCAtNTAwKSxcbiAgICAgICAgICAgIGNjLnYyKC0xMDAwLCAtMTAwMCksXG4gICAgICAgICAgICBjYy52MigwLCAtMTAwMCksXG4gICAgICAgICAgICBjYy52MigxMDAwLCAtMTAwMCksXG4gICAgICAgICAgICBjYy52MigxMDAwLCAtNTAwKVxuICAgICAgICBdLnNvcnQoKCkgPT4gLTEpXG4gICAgICAgIC8vIDJcbiAgICAgICAgZGVsYXlUaW1lID0gMFxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ckxpc3QubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGxldCBsaXN0ID0gc3RyTGlzdFtpXS5zcGxpdChcIlwiKVxuICAgICAgICAgICAgbGV0IHN0YXJ0UG9zID0gY2MudjIoKC00NCAqIGxpc3QubGVuZ3RoIC8gMikgKyAyMiwgc3RyTGlzdFRhcmdldFkgLSBpICogNjApXG4gICAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IGxpc3QubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBsZXQgTGFiTm9kZSA9IHRoaXMubmV3TGFiTm9kZSgpO1xuICAgICAgICAgICAgICAgICAgICB0aGlzLndhdmVOb2RlLnB1c2goTGFiTm9kZS5ub2RlKVxuICAgICAgICAgICAgICAgICAgICB0aGlzLndhdmUxTm9kZS5wdXNoKExhYk5vZGUubm9kZSlcbiAgICAgICAgICAgICAgICAgICAgTGFiTm9kZS5pbml0KGxpc3Rbal0sIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgbW92ZVR5cGU6IEVuZW15TW92ZVR5cGUuZm91cixcbiAgICAgICAgICAgICAgICAgICAgICAgIG1vdmVTcGVlZDogc3BlZWQsXG4gICAgICAgICAgICAgICAgICAgICAgICBzdGFydFBvczogc3RhclBvczJMaXN0W2luZGV4XSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldFBvczogW2NjLnYyKHN0YXJ0UG9zLnggKyBqICogNDQsIHN0YXJ0UG9zLnkpXVxuICAgICAgICAgICAgICAgICAgICB9LCB0aGlzKVxuICAgICAgICAgICAgICAgICAgICBMYWJOb2RlLnN0YXJ0QXZvaWQoKVxuXG4gICAgICAgICAgICAgICAgICAgIGluZGV4Kys7XG4gICAgICAgICAgICAgICAgICAgIGluZGV4ID0gaW5kZXggPj0gc3RhclBvc0xpc3QubGVuZ3RoID8gMCA6IGluZGV4XG4gICAgICAgICAgICAgICAgfSwgZGVsYXlUaW1lICsgaiAqIG9uY2VUaW1lKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBkZWxheVRpbWUgKz0gbGlzdC5sZW5ndGggKiBvbmNlVGltZVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2NoZWR1bGVPbigoKSA9PiB7XG4gICAgICAgICAgICBmb3IgKGxldCBub2RlIG9mIHRoaXMud2F2ZTFOb2RlKSB7XG4gICAgICAgICAgICAgICAgbGV0IGVuZW15ID0gbm9kZS5nZXRDb21wb25lbnQobGV2ZWxBdm9pZEVuZW15KVxuICAgICAgICAgICAgICAgIGVuZW15LmNoYW5nZU1vdmVEYXRhKHtcbiAgICAgICAgICAgICAgICAgICAgbW92ZVR5cGU6IEVuZW15TW92ZVR5cGUudHdvLFxuICAgICAgICAgICAgICAgICAgICBtb3ZlU3BlZWQ6IDMwLFxuICAgICAgICAgICAgICAgICAgICBzdGFydFBvczogbm9kZS5nZXRQb3NpdGlvbigpLFxuICAgICAgICAgICAgICAgICAgICBtb3ZlRGlyZWN0aW9uOiBjYy52MigwLCAtMSlcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCBkZWxheVRpbWUgKyAyKVxuICAgICAgICBkZWxheVRpbWUgKz0gMlxuICAgICAgICB0aGlzLnNjaGVkdWxlT24oKCkgPT4ge1xuXG4gICAgICAgICAgICBmb3IgKGxldCBub2RlIG9mIHRoaXMud2F2ZU5vZGUpIG5vZGUuZGVzdHJveSgpXG4gICAgICAgICAgICB0aGlzLndhdmVOb2RlID0gW11cbiAgICAgICAgICAgIHRoaXMud2F2ZTIoKTtcbiAgICAgICAgfSwgZGVsYXlUaW1lICsgMSlcbiAgICB9XG4gICAgd2F2ZTJOb2RlOiBjYy5Ob2RlW10gPSBbXVxuICAgIHdhdmUyKCkge31cblxuICAgIFxuICAgIHdhdmUzKCkge1xuICAgICAgICAvLyB0aGlzLm5vZGVfbWEuc3RhcnRBdm9pZChmYWxzZSk7XG4gICAgICAgIGxldCBsYWJMaXN0OiBzdHJpbmdbXSA9IFtcIuiCpVwiLCBcIuiDllwiLCBcIuS4kVwiLCBcIuefrlwiLCBcIuept1wiXTtcbiAgICAgICAgbGV0IHBvc0xpc3Q6IGNjLlZlYzJbXSA9IFtjYy52MigtMjgwLCAyODApLCBjYy52MigtMjgwLCAwKSwgY2MudjIoLTI4MCwgLTI4MCksIGNjLnYyKDI4MCwgMjgwKSwgY2MudjIoMjgwLCAwKSwgY2MudjIoMjgwLCAtMjgwKV1cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsYWJMaXN0Lmxlbmd0aDsgaSsrKSB7XG5cbiAgICAgICAgICAgIGxldCBMYWJOb2RlID0gdGhpcy5uZXdMYWJOb2RlKCk7XG4gICAgICAgICAgICB0aGlzLndhdmVOb2RlLnB1c2goTGFiTm9kZS5ub2RlKVxuICAgICAgICAgICAgTGFiTm9kZS5pbml0KGxhYkxpc3RbaV0sIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgICAgICAgICAgICAgIG1vdmVUeXBlOiAwLFxuICAgICAgICAgICAgICAgIG1vdmVTcGVlZDogMyxcbiAgICAgICAgICAgICAgICBzdGFydFBvczogcG9zTGlzdFtpXS8vY2MudjIoZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFstMjgwLCAyODBdKSwgZGF0YV9jb250cm9sLmdldFJhbmROdW1iZXJPZkFycmF5VHdvKFstMzgwLCAzODBdKSlcbiAgICAgICAgICAgIH0sIHRoaXMsMS4yNSlcbiAgICAgICAgICAgIExhYk5vZGUuc3RhcnRBdm9pZCgpXG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zY2hlZHVsZUFueSgoKSA9PiB7XG4gICAgICAgICAgICBsZXQgbGFiID0gbGFiTGlzdFtNYXRoLmZsb29yKGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbMCwgbGFiTGlzdC5sZW5ndGhdKSldXG4gICAgICAgICAgICBsZXQgTGFiTm9kZSA9IHRoaXMubmV3TGFiTm9kZSgpO1xuICAgICAgICAgICAgdGhpcy53YXZlTm9kZS5wdXNoKExhYk5vZGUubm9kZSlcbiAgICAgICAgICAgIExhYk5vZGUubm9kZS5zY2FsZSA9IDEuNVxuICAgICAgICAgICAgTGFiTm9kZS5pbml0KGxhYiwgdGhpcy5wbGF5ZXIuZ2V0Q29tcG9uZW50KGxldmVsQXZvaWRQbGF5ZXIpLCB7XG4gICAgICAgICAgICAgICAgbW92ZVR5cGU6IDAsXG4gICAgICAgICAgICAgICAgbW92ZVNwZWVkOiAzLFxuICAgICAgICAgICAgICAgIHN0YXJ0UG9zOiBjYy52MihkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWy0yODAsIDI4MF0pLCBkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWy0zODAsIDM4MF0pKVxuICAgICAgICAgICAgfSwgdGhpcywxLjI1KVxuICAgICAgICAgICAgTGFiTm9kZS5zdGFydEF2b2lkKClcbiAgICAgICAgfSwgMilcbiAgICB9XG5cbiAgICAvLyB3YXZlMygpIHtcbiAgICAvLyAgICAgdGhpcy5ub2RlX3R1by5zdGFydEF2b2lkKGZhbHNlKTtcbiAgICAvLyAgICAgLy8gbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoXCJtYWluU291bmQvZHVvYmkvd2F2ZTNfMFwiKVxuXG4gICAgLy8gICAgIGxldCBsYWJMaXN0OiBzdHJpbmdbXSA9IFtcIuefrlwiLCBcIuaMq1wiLCBcIuept1wiLCBcIuS4kVwiLCBcIuiDllwiXVxuICAgIC8vICAgICBjYy50d2Vlbih0aGlzLm5vZGVfdHVvLm5vZGUpXG4gICAgLy8gICAgICAgICAudG8oMC41LCB7IHNjYWxlOiAwIH0pXG4gICAgLy8gICAgICAgICAuY2FsbCgoKSA9PiB7XG4gICAgLy8gICAgICAgICAgICAgdGhpcy5ub2RlX3R1by5ub2RlLmRlc3Ryb3koKVxuICAgIC8vICAgICAgICAgICAgIC8vIHRoaXMubm9kZV90dW8ubGFiLmZvbnRTaXplID0gNjA7XG4gICAgLy8gICAgICAgICAgICAgLy8gdGhpcy5ub2RlX3R1by5pbml0KFwi5bCsXCIsIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgIC8vICAgICAgICAgICAgIC8vICAgICBtb3ZlVHlwZTogMCxcbiAgICAvLyAgICAgICAgICAgICAvLyAgICAgbW92ZVNwZWVkOiAzLFxuICAgIC8vICAgICAgICAgICAgIC8vICAgICBzdGFydFBvczogY2MudjIoMCwgMClcbiAgICAvLyAgICAgICAgICAgICAvLyB9LCB0aGlzKVxuICAgIC8vICAgICAgICAgICAgIC8vIHRoaXMubm9kZV90dW8uc3RhcnRBdm9pZCgpO1xuICAgIC8vICAgICAgICAgfSlcbiAgICAvLyAgICAgICAgIC5zdGFydCgpXG4gICAgLy8gICAgIGxldCBwb3NMaXN0OiBjYy5WZWMyW10gPSBbY2MudjIoLTI4MCwgMjgwKSwgY2MudjIoLTI4MCwgMCksIGNjLnYyKC0yODAsIC0yODApLCBjYy52MigyODAsIDI4MCksIGNjLnYyKDI4MCwgMCksIGNjLnYyKDI4MCwgLTI4MCldXG5cbiAgICAvLyAgICAgbGV0IG1pblNjYWxlID0gMC41O1xuICAgIC8vICAgICBsZXQgbWF4U2NhbGUgPSA2O1xuXG5cbiAgICAvLyAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAvLyAgICAgICAgIGxldCBzY2FsZSA9IGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbbWluU2NhbGUsIG1heFNjYWxlXSk7XG5cbiAgICAvLyAgICAgICAgIGxldCBMYWJOb2RlID0gdGhpcy5uZXdMYWJOb2RlKCk7XG4gICAgLy8gICAgICAgICB0aGlzLndhdmVOb2RlLnB1c2goTGFiTm9kZS5ub2RlKVxuICAgIC8vICAgICAgICAgTGFiTm9kZS5pbml0KGxhYkxpc3RbaV0sIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgIC8vICAgICAgICAgICAgIG1vdmVUeXBlOiBFbmVteU1vdmVUeXBlLmZpdmUsXG4gICAgLy8gICAgICAgICAgICAgbW92ZVNwZWVkOjMsXG4gICAgLy8gICAgICAgICAgICAgc3RhcnRQb3M6IHBvc0xpc3RbaV0sLy9jYy52MihkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWy0yODAsIDI4MF0pLCBkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWy0zODAsIDM4MF0pKVxuICAgIC8vICAgICAgICAgICAgIHJhbmdsZVY0OiBuZXcgY2MuVmVjNCgtMjgwLCAyODAsIC0zODAsIDM4MClcbiAgICAvLyAgICAgICAgIH0sIHRoaXMsIHNjYWxlKVxuXG4gICAgLy8gICAgICAgICBMYWJOb2RlLnN0YXJ0QXZvaWQoKVxuICAgIC8vICAgICAgICAgbGV0IHdheSA9IDE7XG4gICAgLy8gICAgICAgICB0aGlzLnNjaGVkdWxlQW55KCgpID0+IHtcbiAgICAvLyAgICAgICAgICAgICBpZiAoTGFiTm9kZS5zY2FsZSA+IG1heFNjYWxlKSB7XG4gICAgLy8gICAgICAgICAgICAgICAgIHdheSA9IC0xO1xuICAgIC8vICAgICAgICAgICAgIH1cbiAgICAvLyAgICAgICAgICAgICBlbHNlIGlmIChMYWJOb2RlLnNjYWxlIDwgbWluU2NhbGUpIHtcbiAgICAvLyAgICAgICAgICAgICAgICAgd2F5ID0gMTtcbiAgICAvLyAgICAgICAgICAgICB9XG4gICAgLy8gICAgICAgICAgICAgTGFiTm9kZS5zY2FsZSArPSB3YXkgKiAwLjA2O1xuICAgIC8vICAgICAgICAgfSlcbiAgICAvLyAgICAgfVxuICAgIC8vICAgICAvLyB0aGlzLnNjaGVkdWxlQW55KCgpID0+IHtcbiAgICAvLyAgICAgLy8gICAgIGxldCBsYWIgPSBcIuWwrFwiO1xuICAgIC8vICAgICAvLyAgICAgbGV0IExhYk5vZGUgPSB0aGlzLm5ld0xhYk5vZGUoKTtcbiAgICAvLyAgICAgLy8gICAgIHRoaXMud2F2ZU5vZGUucHVzaChMYWJOb2RlLm5vZGUpXG4gICAgLy8gICAgIC8vICAgICBMYWJOb2RlLm5vZGUuc2NhbGUgPSAxLjVcbiAgICAvLyAgICAgLy8gICAgIExhYk5vZGUuaW5pdChsYWIsIHRoaXMucGxheWVyLmdldENvbXBvbmVudChsZXZlbEF2b2lkUGxheWVyKSwge1xuICAgIC8vICAgICAvLyAgICAgICAgIG1vdmVUeXBlOiAwLFxuICAgIC8vICAgICAvLyAgICAgICAgIG1vdmVTcGVlZDogMyxcbiAgICAvLyAgICAgLy8gICAgICAgICBzdGFydFBvczogY2MudjIoKE1hdGgucmFuZG9tKCkgPiAwLjUgPyAxIDogLTEpICpkYXRhX2NvbnRyb2wuZ2V0UmFuZE51bWJlck9mQXJyYXlUd28oWzEwMCwgMjgwXSksIChNYXRoLnJhbmRvbSgpID4gMC41ID8gMSA6IC0xKSAqIGRhdGFfY29udHJvbC5nZXRSYW5kTnVtYmVyT2ZBcnJheVR3byhbMTAwLCAzODBdKSlcbiAgICAvLyAgICAgLy8gICAgIH0sIHRoaXMsIDEuMjUpXG4gICAgLy8gICAgIC8vICAgICBMYWJOb2RlLnN0YXJ0QXZvaWQoKVxuICAgIC8vICAgICAvLyB9LCAxKVxuICAgIC8vIH1cblxuICAgIExvc2UodGltZT86IG51bWJlcikge1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGVBbGxDYWxsYmFja3MoKVxuICAgICAgICBsZXQgcG9zID0gdGhpcy5wbGF5ZXJcbiAgICAgICAgbGV0IGp1bXBUaW1lID0gY2MudjMoMTAwLCAtMTAwMCkuc3ViKHRoaXMucGxheWVyLnBvc2l0aW9uKS5tYWcoKSAvIDgwMFxuICAgICAgICAvLyBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2R1b2JpL2RlYXRoJykudGhlbigpO1xuICAgICAgICBjYy50d2Vlbih0aGlzLnBsYXllcilcbiAgICAgICAgICAgIC5wYXJhbGxlbChcbiAgICAgICAgICAgICAgICBjYy50d2Vlbih0aGlzLnBsYXllcikuYmV6aWVyVG8oanVtcFRpbWUsIHRoaXMucGxheWVyLmdldFBvc2l0aW9uKCksIGNjLnYyKHRoaXMucGxheWVyLnggKyAyMDAsIHRoaXMucGxheWVyLnkgKyA1MDApLCBjYy52Mih0aGlzLnBsYXllci54ICsgNDAwLCB0aGlzLnBsYXllci55IC0gMTAwMCkpLFxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKHRoaXMucGxheWVyKS50byg0LCB7IGFuZ2xlOiAtMzAwMCB9KVxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgc3VwZXIuTG9zZShqdW1wVGltZSlcblxuICAgIH1cbiAgICBXaW4odGltZT86IG51bWJlciwganlJbmRleD86IG51bWJlciwgdXNlclN0cj86IHN0cmluZyk6IHZvaWQge1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGVBbGxDYWxsYmFja3MoKVxuICAgICAgICBsZXQgZW5kU2NhbGUgPSB0aGlzLnBsYXllci5zY2FsZVxuICAgICAgICBtYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZChcImZvbnRDaGFzZS93aW5cIikudGhlbigpO1xuICAgICAgICBjYy50d2Vlbih0aGlzLnBsYXllcilcbiAgICAgICAgICAgIC50bygwLjIsIHsgc2NhbGU6IDAuNiB9KVxuICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMucGxheWVyLmdldENoaWxkQnlOYW1lKFwic3B3aW5cIikuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuZGVsYXkoMilcbiAgICAgICAgICAgIC5jYWxsKCgpID0+IHtcbiAgICAgICAgICAgICAgICBsZXQgYm8gPSB0aGlzLnBsYXllci5nZXRDaGlsZEJ5TmFtZShcImJvXCIpXG4gICAgICAgICAgICAgICAgYm8uYWN0aXZlID0gdHJ1ZTtcblxuICAgICAgICAgICAgICAgIGNjLnR3ZWVuKGJvKVxuICAgICAgICAgICAgICAgICAgICAudG8oMSwgeyBzY2FsZTogNSB9KVxuICAgICAgICAgICAgICAgICAgICAuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBiby5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiAxIH0pXG4gICAgICAgICAgICAuY2FsbCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgZm9yIChsZXQgbm9kZSBvZiB0aGlzLndhdmVOb2RlKSB7XG4gICAgICAgICAgICAgICAgICAgIGNjLnR3ZWVuKG5vZGUpXG4gICAgICAgICAgICAgICAgICAgICAgICAudG8oMC4xLCB7IHNjYWxlOiAxLjEsIG9wYWNpdHk6IDI1NSB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnRvKDAuMSwgeyBzY2FsZTogMSwgb3BhY2l0eTogMTAwIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAudG8oMC4xLCB7IHNjYWxlOiAxLjEsIG9wYWNpdHk6IDI1NSB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnRvKDAuMSwgeyBzY2FsZTogMSwgb3BhY2l0eTogMTAwIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAudG8oMC4zLCB7IHNjYWxlWDogMS4yLCBzY2FsZVk6IDAuOCwgb3BhY2l0eTogMCB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgLnN0YXJ0KClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgc3VwZXIuV2luKDMpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLnN0YXJ0KClcblxuICAgIH1cbn0iXX0=