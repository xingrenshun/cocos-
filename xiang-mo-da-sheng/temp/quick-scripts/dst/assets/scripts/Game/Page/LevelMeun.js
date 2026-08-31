
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/LevelMeun.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '458130T0AxA6I/r0SY2/GFE', 'LevelMeun');
// scripts/Game/Page/LevelMeun.ts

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
var data_control_1 = require("../../engines/libs/data_control");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var PageBase_1 = require("../Base/PageBase");
var Enum_1 = require("../Enum");
var MainRoot_1 = require("../MainRoot");
var LevelBtn_1 = require("../Obj/LevelBtn");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var LevelMeun = /** @class */ (function (_super) {
    __extends(LevelMeun, _super);
    function LevelMeun() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.pagePrefab = null;
        _this.btnPrefab = null;
        _this.pageNode = null;
        _this.pageTagNode = null;
        _this.lbMode = null;
        _this.lbAddition = null;
        _this.lbHpAddition = null;
        _this.atkAdditionNode = null;
        _this.btn_unlockAll = null;
        _this.gouZiNode = null;
        _this.lb_GouZi = null;
        /** 神奇汉字--模式 */
        _this.ShenQiHanZi = null;
        _this.level_Save_Content = "level_Save_Content"; // 所有模式的关卡信息存储键值
        _this.pages = [];
        _this.curPageIndex = 0;
        _this.pageAddNum = 0;
        return _this;
    }
    LevelMeun.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var object, keyLength, objectNum, key, needPageNum, i, page, farLevel, allContent, object_1, curPageIndex;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _super.prototype.OnPageOpen.call(this, prams);
                        object = MainRoot_1.default.LevelSystem.GetModeLevelInfo(this.m_mode);
                        keyLength = Object.keys(object).length;
                        if (this.m_mode == gameMode_json_1.GAME_MODE.NORMAL) {
                            object[keyLength + 1] = {
                                mode: 0,
                                subPower: 2,
                                //@ts-ignore
                                levelImg: "jjj_xuanguan_5",
                                bundleName: "normalMode",
                                name: "level_abb_00002",
                                level: 5,
                                levelType: 1,
                                gameAloneBundle: "level_abb_00002",
                                tips: "下",
                                title: "无尽模式",
                                winText: "救命，AI绘画把我画成狗了！",
                                loseText: "救命，AI绘画把我画成狗了！",
                                levelTitle: "无尽模式",
                                infinityFlag: true,
                                levelNum: keyLength + 1,
                            };
                        }
                        objectNum = 0;
                        for (key in object) {
                            // console.log(object[key]["hot"] == "hot");
                            objectNum += 1;
                        }
                        needPageNum = Math.ceil(objectNum / 6);
                        for (i = 0; i < needPageNum; i++) {
                            page = cc.instantiate(this.pagePrefab);
                            this.pageNode.getComponent(cc.PageView).addPage(page);
                            this.pages.push(page);
                        }
                        this.lbMode.string = gameMode_json_1.default()[this.m_mode].explain;
                        this.refrenshAtkAddition();
                        return [4 /*yield*/, this.Init(object)];
                    case 1:
                        _a.sent();
                        farLevel = 0;
                        allContent = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.level_Save_Content);
                        if (allContent) {
                            object_1 = JSON.parse(allContent);
                            farLevel = object_1[this.m_mode].currLevel;
                        }
                        curPageIndex = Math.ceil(farLevel / 6);
                        this.pageNode.getComponent(cc.PageView).setCurrentPageIndex(curPageIndex - 1);
                        delete object[keyLength + 1];
                        return [2 /*return*/];
                }
            });
        });
    };
    LevelMeun.prototype.refrenshAtkAddition = function () {
        this.atkAdditionNode.active = this.m_mode == gameMode_json_1.GAME_MODE.NORMAL;
        this.lbAddition.string = "永久攻击：" + data_control_1.default.getNumberFormat(gameEngine_1.default.getManagers().peopleArcheryManager.getData().atkAddition);
        this.lbHpAddition.string = "永久回血：" + data_control_1.default.getNumberFormat(gameEngine_1.default.getManagers().peopleArcheryManager.getData().revitAlize);
        this.gouZiNode.active = this.m_mode == gameMode_json_1.GAME_MODE.LIANXIAN;
        this.lb_GouZi.string = data_control_1.default.getNumberFormat(gameEngine_1.default.getManagers().goldMinerManager.getData().hookLevel);
    };
    LevelMeun.prototype.Init = function (object) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) { return __awaiter(_this, void 0, void 0, function () {
                        var lastBtn, key, node, leftNum, btn;
                        return __generator(this, function (_a) {
                            lastBtn = null;
                            for (key in object) {
                                node = cc.instantiate(this.btnPrefab);
                                this.pages[this.curPageIndex].addChild(node);
                                leftNum = this.curPageIndex + 1;
                                this.pageTagNode.getComponent(cc.Label).string = leftNum + "/" + this.pages.length;
                                if (object[key]["hot"] == "hot") {
                                }
                                this.pageAddNum += 1;
                                if (this.pageAddNum >= 6) {
                                    this.curPageIndex += 1;
                                    this.pageAddNum = 0;
                                }
                                btn = node.getComponent(LevelBtn_1.default);
                                btn.Init(Number(key), this.m_mode, object[key]);
                                btn.lastBtn = lastBtn;
                                lastBtn = btn;
                            }
                            this.scheduleOnce(resolve, 0.1);
                            return [2 /*return*/];
                        });
                    }); })];
            });
        });
    };
    LevelMeun.prototype.pageEvents = function () {
    };
    LevelMeun.prototype.update = function (dt) {
        var ccPage = this.pageNode.getComponent(cc.PageView);
        var leftNum = ccPage.getCurrentPageIndex() + 1;
        this.pageTagNode.getComponent(cc.Label).string = leftNum + "/" + ccPage.getPages().length;
        this.btn_unlockAll.active = !gameEngine_1.default.getServices().userSrv.getLevelAllUnlockFlag();
    };
    // private readonly
    LevelMeun.prototype.onUnLockAllLevel = function (e, custom) {
        var _this = this;
        if (!MainRoot_1.default.LevelSystem.getIsUnLockAll()) {
            MainRoot_1.default.UIModel.showMessageBox("\u6240\u6709\u5173\u5361\u5DF2\u89E3\u9501");
            return;
        }
        var prams = {
            mode: this.m_mode,
            unlockCall: function () { },
            isShowOne: false,
            allCall: function () {
                MainRoot_1.default.UIModel.showMessageBox("\u6240\u6709\u5173\u5361\u5DF2\u89E3\u9501");
                MainRoot_1.default.LevelSystem.unAllLock(_this.m_mode);
                gameEngine_1.default.emit('refrashAll');
            },
            cancel: null
        };
        if (custom) {
            MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.UNLOCKALLPAGE, prams);
        }
        else {
            MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.UNLOCKPAGE, prams);
        }
    };
    __decorate([
        property({ type: cc.Prefab, displayName: "选关页面预制体" })
    ], LevelMeun.prototype, "pagePrefab", void 0);
    __decorate([
        property({ type: cc.Prefab, displayName: "选关按钮预制体" })
    ], LevelMeun.prototype, "btnPrefab", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "翻页插件" })
    ], LevelMeun.prototype, "pageNode", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "页面标签" })
    ], LevelMeun.prototype, "pageTagNode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "模式文本" })
    ], LevelMeun.prototype, "lbMode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "永久攻击加成文本" })
    ], LevelMeun.prototype, "lbAddition", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "永久回血加成文本" })
    ], LevelMeun.prototype, "lbHpAddition", void 0);
    __decorate([
        property({ type: cc.Node, displayName: "永久攻击加成节点" })
    ], LevelMeun.prototype, "atkAdditionNode", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "全部解锁按钮" })
    ], LevelMeun.prototype, "btn_unlockAll", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "钩子强化等级节点" })
    ], LevelMeun.prototype, "gouZiNode", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "钩子文本" })
    ], LevelMeun.prototype, "lb_GouZi", void 0);
    LevelMeun = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/选关页')
    ], LevelMeun);
    return LevelMeun;
}(PageBase_1.default));
exports.default = LevelMeun;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcTGV2ZWxNZXVuLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUFvRTtBQUNwRSxnRUFBMkQ7QUFDM0Qsa0ZBQTRGO0FBQzVGLDZDQUF3QztBQUN4QyxnQ0FBK0I7QUFFL0Isd0NBQW1DO0FBQ25DLDRDQUF1QztBQUVqQyxJQUFBLEtBQWdELEVBQUUsQ0FBQyxVQUFVLEVBQTNELE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBQSxFQUFFLGdCQUFnQixzQkFBa0IsQ0FBQztBQUtwRTtJQUF1Qyw2QkFBUTtJQUEvQztRQUFBLHFFQXVLQztRQXJLVyxnQkFBVSxHQUFjLElBQUksQ0FBQztRQUc3QixlQUFTLEdBQWMsSUFBSSxDQUFDO1FBRzVCLGNBQVEsR0FBWSxJQUFJLENBQUM7UUFHekIsaUJBQVcsR0FBWSxJQUFJLENBQUM7UUFHcEMsWUFBTSxHQUFZLElBQUksQ0FBQztRQUd2QixnQkFBVSxHQUFZLElBQUksQ0FBQztRQUczQixrQkFBWSxHQUFZLElBQUksQ0FBQztRQUdyQixxQkFBZSxHQUFZLElBQUksQ0FBQztRQUd4QyxtQkFBYSxHQUFXLElBQUksQ0FBQztRQUc3QixlQUFTLEdBQVcsSUFBSSxDQUFDO1FBR3pCLGNBQVEsR0FBWSxJQUFJLENBQUM7UUFFekIsZUFBZTtRQUNQLGlCQUFXLEdBQWMsSUFBSSxDQUFDO1FBRXJCLHdCQUFrQixHQUFXLG9CQUFvQixDQUFDLENBQUMsZ0JBQWdCO1FBQzVFLFdBQUssR0FBYyxFQUFFLENBQUM7UUFDdEIsa0JBQVksR0FBVyxDQUFDLENBQUM7UUFxRXpCLGdCQUFVLEdBQVcsQ0FBQyxDQUFDOztJQTJEbkMsQ0FBQztJQS9IUyw4QkFBVSxHQUFoQixVQUFpQixLQUFxQjs7Ozs7O3dCQUNsQyxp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aEIsSUFBSSxDQUFDLFVBQVUsQ0FBQztPQUNJLFNBQVMsQ0F1SzdCO0lBQUQsZ0JBQUM7Q0F2S0QsQUF1S0MsQ0F2S3NDLGtCQUFRLEdBdUs5QztrQkF2S29CLFNBQVMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCwgeyBtYW5hZ2Vycywgc2VydmljZXMgfSBmcm9tICcuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmUnO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tICcuLi8uLi9lbmdpbmVzL2xpYnMvZGF0YV9jb250cm9sJztcbmltcG9ydCBnYW1lTW9kZV9qc29uLCB7IEdBTUVfTU9ERSB9IGZyb20gJy4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvbic7XG5pbXBvcnQgUGFnZUJhc2UgZnJvbSAnLi4vQmFzZS9QYWdlQmFzZSc7XG5pbXBvcnQgeyBQQUdFIH0gZnJvbSAnLi4vRW51bSc7XG5pbXBvcnQgeyBJTGV2ZWxNYXAsIElQYWdlUHJhbXNCYXNlLCBJVW5sb2NrUGFnZVByYW1zIH0gZnJvbSAnLi4vSW50ZXJmYWNlJztcbmltcG9ydCBtYWluUm9vdCBmcm9tICcuLi9NYWluUm9vdCc7XG5pbXBvcnQgTGV2ZWxCdG4gZnJvbSAnLi4vT2JqL0xldmVsQnRuJztcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSwgZGlzYWxsb3dNdWx0aXBsZSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBkaXNhbGxvd011bHRpcGxlXG5AbWVudSgn5ri45oiP6aG16Z2iL+mAieWFs+mhtScpXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBMZXZlbE1ldW4gZXh0ZW5kcyBQYWdlQmFzZSB7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuUHJlZmFiLCBkaXNwbGF5TmFtZTogXCLpgInlhbPpobXpnaLpooTliLbkvZNcIiB9KVxuICAgIHByaXZhdGUgcGFnZVByZWZhYjogY2MuUHJlZmFiID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLlByZWZhYiwgZGlzcGxheU5hbWU6IFwi6YCJ5YWz5oyJ6ZKu6aKE5Yi25L2TXCIgfSlcbiAgICBwcml2YXRlIGJ0blByZWZhYjogY2MuUHJlZmFiID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7IHR5cGU6IGNjLk5vZGUsIGRpc3BsYXlOYW1lOiBcIue/u+mhteaPkuS7tlwiIH0pXG4gICAgcHJpdmF0ZSBwYWdlTm9kZTogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLpobXpnaLmoIfnrb5cIiB9KVxuICAgIHByaXZhdGUgcGFnZVRhZ05vZGU6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLmqKHlvI/mlofmnKxcIn0pXG4gICAgbGJNb2RlOmNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi5rC45LmF5pS75Ye75Yqg5oiQ5paH5pysXCJ9KVxuICAgIGxiQWRkaXRpb246Y2MuTGFiZWwgPSBudWxsO1xuICAgIFxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5MYWJlbCx0b29sdGlwOlwi5rC45LmF5Zue6KGA5Yqg5oiQ5paH5pysXCJ9KVxuICAgIGxiSHBBZGRpdGlvbjpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5Ob2RlLCBkaXNwbGF5TmFtZTogXCLmsLjkuYXmlLvlh7vliqDmiJDoioLngrlcIiB9KVxuICAgIHByaXZhdGUgYXRrQWRkaXRpb25Ob2RlOiBjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLlhajpg6jop6PplIHmjInpkq5cIn0pXG4gICAgYnRuX3VubG9ja0FsbDpjYy5Ob2RlID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCLpkqnlrZDlvLrljJbnrYnnuqfoioLngrlcIn0pXG4gICAgZ291WmlOb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLpkqnlrZDmlofmnKxcIn0pXG4gICAgbGJfR291Wmk6Y2MuTGFiZWwgPSBudWxsO1xuXG4gICAgLyoqIOelnuWlh+axieWtly0t5qih5byPICovXG4gICAgcHJpdmF0ZSBTaGVuUWlIYW5aaTogSUxldmVsTWFwID0gbnVsbDtcblxuICAgIHByaXZhdGUgcmVhZG9ubHkgbGV2ZWxfU2F2ZV9Db250ZW50OiBzdHJpbmcgPSBcImxldmVsX1NhdmVfQ29udGVudFwiOyAvLyDmiYDmnInmqKHlvI/nmoTlhbPljaHkv6Hmga/lrZjlgqjplK7lgLxcbiAgICBwcml2YXRlIHBhZ2VzOiBjYy5Ob2RlW10gPSBbXTtcbiAgICBwcml2YXRlIGN1clBhZ2VJbmRleDogbnVtYmVyID0gMDtcbiAgICBhc3luYyBPblBhZ2VPcGVuKHByYW1zOiBJUGFnZVByYW1zQmFzZSkge1xuICAgICAgICBzdXBlci5PblBhZ2VPcGVuKHByYW1zKTtcbiAgICAgICAgbGV0IG9iamVjdDogSUxldmVsTWFwID0gbWFpblJvb3QuTGV2ZWxTeXN0ZW0uR2V0TW9kZUxldmVsSW5mbyh0aGlzLm1fbW9kZSk7XG4gICAgICAgIGxldCBrZXlMZW5ndGggPSBPYmplY3Qua2V5cyhvYmplY3QpLmxlbmd0aDtcbiAgICAgICAgaWYodGhpcy5tX21vZGUgPT0gR0FNRV9NT0RFLk5PUk1BTCl7XG4gICAgICAgICAgICBvYmplY3Rba2V5TGVuZ3RoICsgMV0gPSB7XG4gICAgICAgICAgICAgICAgbW9kZTowLFxuICAgICAgICAgICAgICAgIHN1YlBvd2VyOjIsXG4gICAgICAgICAgICAgICAgLy9AdHMtaWdub3JlXG4gICAgICAgICAgICAgICAgbGV2ZWxJbWc6XCJqampfeHVhbmd1YW5fNVwiLFxuICAgICAgICAgICAgICAgIGJ1bmRsZU5hbWU6IFwibm9ybWFsTW9kZVwiLFxuICAgICAgICAgICAgICAgIG5hbWU6IFwibGV2ZWxfYWJiXzAwMDAyXCIsXG4gICAgICAgICAgICAgICAgbGV2ZWw6NSxcbiAgICAgICAgICAgICAgICBsZXZlbFR5cGU6MSxcbiAgICAgICAgICAgICAgICBnYW1lQWxvbmVCdW5kbGU6IFwibGV2ZWxfYWJiXzAwMDAyXCIsXG4gICAgICAgICAgICAgICAgdGlwczogXCLkuItcIixcbiAgICAgICAgICAgICAgICB0aXRsZTogXCLml6DlsL3mqKHlvI9cIixcbiAgICAgICAgICAgICAgICB3aW5UZXh0OiBcIuaVkeWRve+8jEFJ57uY55S75oqK5oiR55S75oiQ54uX5LqG77yBXCIsXG4gICAgICAgICAgICAgICAgbG9zZVRleHQ6IFwi5pWR5ZG977yMQUnnu5jnlLvmiormiJHnlLvmiJDni5fkuobvvIFcIixcbiAgICAgICAgICAgICAgICBsZXZlbFRpdGxlOiBcIuaXoOWwveaooeW8j1wiLFxuICAgICAgICAgICAgICAgIGluZmluaXR5RmxhZzp0cnVlLFxuICAgICAgICAgICAgICAgIGxldmVsTnVtOmtleUxlbmd0aCArIDEsXG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgbGV0IG9iamVjdE51bSA9IDA7XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG9iamVjdCkge1xuICAgICAgICAgICAgLy8gY29uc29sZS5sb2cob2JqZWN0W2tleV1bXCJob3RcIl0gPT0gXCJob3RcIik7XG4gICAgICAgICAgICBvYmplY3ROdW0gKz0gMTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgbmVlZFBhZ2VOdW0gPSBNYXRoLmNlaWwob2JqZWN0TnVtIC8gNik7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbmVlZFBhZ2VOdW07IGkrKykge1xuICAgICAgICAgICAgbGV0IHBhZ2UgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnBhZ2VQcmVmYWIpO1xuXG4gICAgICAgICAgICB0aGlzLnBhZ2VOb2RlLmdldENvbXBvbmVudChjYy5QYWdlVmlldykuYWRkUGFnZShwYWdlKTtcbiAgICAgICAgICAgIHRoaXMucGFnZXMucHVzaChwYWdlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMubGJNb2RlLnN0cmluZyA9IGdhbWVNb2RlX2pzb24oKVt0aGlzLm1fbW9kZV0uZXhwbGFpbjtcbiAgICAgICAgdGhpcy5yZWZyZW5zaEF0a0FkZGl0aW9uKCk7XG4gICAgICAgIGF3YWl0IHRoaXMuSW5pdChvYmplY3QpO1xuXG4gICAgICAgIGxldCBmYXJMZXZlbDogbnVtYmVyID0gMDtcbiAgICAgICAgbGV0IGFsbENvbnRlbnQ6IHN0cmluZyA9IE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLmxldmVsX1NhdmVfQ29udGVudCk7XG4gICAgICAgIGlmIChhbGxDb250ZW50KSB7XG4gICAgICAgICAgICBsZXQgb2JqZWN0ID0gSlNPTi5wYXJzZShhbGxDb250ZW50KTtcblxuICAgICAgICAgICAgZmFyTGV2ZWwgPSBvYmplY3RbdGhpcy5tX21vZGVdLmN1cnJMZXZlbDtcbiAgICAgICAgfVxuICAgICAgICBsZXQgY3VyUGFnZUluZGV4ID0gTWF0aC5jZWlsKGZhckxldmVsIC8gNik7XG4gICAgICAgIHRoaXMucGFnZU5vZGUuZ2V0Q29tcG9uZW50KGNjLlBhZ2VWaWV3KS5zZXRDdXJyZW50UGFnZUluZGV4KGN1clBhZ2VJbmRleCAtIDEpO1xuXG4gICAgICAgIGRlbGV0ZSBvYmplY3Rba2V5TGVuZ3RoICsgMV07XG5cbiAgICAgICAgLy8gdGhpcy5zY2hlZHVsZU9uY2UoKCk9PntcbiAgICAgICAgLy8gICAgIC8vIHRoaXMuTG9nKHRoaXMubWFpblZpZXcuY29udGVudC5jaGlsZHJlblttYWluUm9vdC5MZXZlbFN5c3RlbS5HZXRGYXJMZXZlbCh0aGlzLm1fbW9kZSktMV0uZ2V0UG9zaXRpb24oKS55LHRoaXMubWFpblZpZXcuY29udGVudC5oZWlnaHQpO1xuICAgICAgICAvLyAgICAgLy8gdGhpcy5tYWluVmlldy5zY3JvbGxUb09mZnNldChjYy52MigwLC00MDAtdGhpcy5tYWluVmlldy5jb250ZW50LmNoaWxkcmVuW21haW5Sb290LkxldmVsU3lzdGVtLkdldEZhckxldmVsKHRoaXMubV9tb2RlKS0xXS5nZXRQb3NpdGlvbigpLnkpKTtcbiAgICAgICAgLy8gICAgIC8vIHRoaXMubWFpblZpZXcuc2Nyb2xsVG9PZmZzZXQoY2MudjIoMCwyMDAwKSk7XG4gICAgICAgIC8vIH0sLjEpO1xuICAgIH1cblxuICAgIHJlZnJlbnNoQXRrQWRkaXRpb24oKXtcbiAgICAgICAgdGhpcy5hdGtBZGRpdGlvbk5vZGUuYWN0aXZlID0gdGhpcy5tX21vZGUgPT0gR0FNRV9NT0RFLk5PUk1BTDtcbiAgICAgICAgdGhpcy5sYkFkZGl0aW9uLnN0cmluZyA9IFwi5rC45LmF5pS75Ye777yaXCIgKyBkYXRhX2NvbnRyb2wuZ2V0TnVtYmVyRm9ybWF0KE8xSEQuZ2V0TWFuYWdlcnMoKS5wZW9wbGVBcmNoZXJ5TWFuYWdlci5nZXREYXRhKCkuYXRrQWRkaXRpb24pO1xuICAgICAgICB0aGlzLmxiSHBBZGRpdGlvbi5zdHJpbmcgPSBcIuawuOS5heWbnuihgO+8mlwiICsgZGF0YV9jb250cm9sLmdldE51bWJlckZvcm1hdChPMUhELmdldE1hbmFnZXJzKCkucGVvcGxlQXJjaGVyeU1hbmFnZXIuZ2V0RGF0YSgpLnJldml0QWxpemUpO1xuICAgICAgICB0aGlzLmdvdVppTm9kZS5hY3RpdmUgPSB0aGlzLm1fbW9kZSA9PSBHQU1FX01PREUuTElBTlhJQU47XG4gICAgICAgIHRoaXMubGJfR291Wmkuc3RyaW5nID0gZGF0YV9jb250cm9sLmdldE51bWJlckZvcm1hdChPMUhELmdldE1hbmFnZXJzKCkuZ29sZE1pbmVyTWFuYWdlci5nZXREYXRhKCkuaG9va0xldmVsKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHBhZ2VBZGROdW06IG51bWJlciA9IDA7XG4gICAgYXN5bmMgSW5pdChvYmplY3QpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPHZvaWQ+KGFzeW5jIChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgIGxldCBsYXN0QnRuOiBMZXZlbEJ0biA9IG51bGw7XG4gICAgICAgICAgICBmb3IgKGNvbnN0IGtleSBpbiBvYmplY3QpIHtcbiAgICAgICAgICAgICAgICBsZXQgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuYnRuUHJlZmFiKTtcbiAgICAgICAgICAgICAgICB0aGlzLnBhZ2VzW3RoaXMuY3VyUGFnZUluZGV4XS5hZGRDaGlsZChub2RlKTtcbiAgICAgICAgICAgICAgICBsZXQgbGVmdE51bSA9IHRoaXMuY3VyUGFnZUluZGV4ICsgMTtcbiAgICAgICAgICAgICAgICB0aGlzLnBhZ2VUYWdOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gbGVmdE51bSArIFwiL1wiICsgdGhpcy5wYWdlcy5sZW5ndGg7XG4gICAgICAgICAgICAgICAgaWYgKG9iamVjdFtrZXldW1wiaG90XCJdID09IFwiaG90XCIpIHtcblxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLnBhZ2VBZGROdW0gKz0gMTtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5wYWdlQWRkTnVtID49IDYpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jdXJQYWdlSW5kZXggKz0gMTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wYWdlQWRkTnVtID0gMDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgbGV0IGJ0biA9IG5vZGUuZ2V0Q29tcG9uZW50KExldmVsQnRuKTtcbiAgICAgICAgICAgICAgICBidG4uSW5pdChOdW1iZXIoa2V5KSwgdGhpcy5tX21vZGUsIG9iamVjdFtrZXldKTtcbiAgICAgICAgICAgICAgICBidG4ubGFzdEJ0biA9IGxhc3RCdG47XG4gICAgICAgICAgICAgICAgbGFzdEJ0biA9IGJ0bjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKHJlc29sdmUsIDAuMSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBwYWdlRXZlbnRzKCkge1xuXG4gICAgfVxuICAgIHByb3RlY3RlZCB1cGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBsZXQgY2NQYWdlID0gdGhpcy5wYWdlTm9kZS5nZXRDb21wb25lbnQoY2MuUGFnZVZpZXcpO1xuICAgICAgICBsZXQgbGVmdE51bSA9IGNjUGFnZS5nZXRDdXJyZW50UGFnZUluZGV4KCkgKyAxO1xuICAgICAgICB0aGlzLnBhZ2VUYWdOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gbGVmdE51bSArIFwiL1wiICsgY2NQYWdlLmdldFBhZ2VzKCkubGVuZ3RoO1xuICAgICAgICB0aGlzLmJ0bl91bmxvY2tBbGwuYWN0aXZlID0gIU8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldExldmVsQWxsVW5sb2NrRmxhZygpO1xuICAgIH1cbiAgICAvLyBwcml2YXRlIHJlYWRvbmx5XG5cbiAgICBvblVuTG9ja0FsbExldmVsKGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCxjdXN0b206c3RyaW5nKSB7XG4gICAgICAgIGlmKCFtYWluUm9vdC5MZXZlbFN5c3RlbS5nZXRJc1VuTG9ja0FsbCgpKVxuICAgICAgICB7XG4gICAgICAgICAgICBtYWluUm9vdC5VSU1vZGVsLnNob3dNZXNzYWdlQm94KGDmiYDmnInlhbPljaHlt7Lop6PplIFgKTtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHByYW1zOklVbmxvY2tQYWdlUHJhbXM9e1xuICAgICAgICAgICAgbW9kZTogdGhpcy5tX21vZGUsXG4gICAgICAgICAgICB1bmxvY2tDYWxsOigpPT57fSxcbiAgICAgICAgICAgIGlzU2hvd09uZTpmYWxzZSxcbiAgICAgICAgICAgIGFsbENhbGw6KCk9PntcbiAgICAgICAgICAgICAgICBtYWluUm9vdC5VSU1vZGVsLnNob3dNZXNzYWdlQm94KGDmiYDmnInlhbPljaHlt7Lop6PplIFgKTtcbiAgICAgICAgICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS51bkFsbExvY2sodGhpcy5tX21vZGUpXG4gICAgICAgICAgICAgICAgTzFIRC5lbWl0KCdyZWZyYXNoQWxsJyk7XG4gICAgICAgICAgICB9LGNhbmNlbDpudWxsXG5cbiAgICAgICAgfVxuICAgICAgICBpZihjdXN0b20pe1xuICAgICAgICAgICAgbWFpblJvb3QuVUlTeXN0ZW0uT3BlblBhZ2UoUEFHRS5VTkxPQ0tBTExQQUdFLCBwcmFtcylcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLlVOTE9DS1BBR0UsIHByYW1zKVxuICAgICAgICB9XG4gICAgfVxufSJdfQ==