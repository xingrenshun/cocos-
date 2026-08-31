
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/addUserProp.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8e0cctcEbZO37/60kD776BI', 'addUserProp');
// scripts/O1ModuleRes/control/addUserProp.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var gameEngine_1 = require("../../engines/gameEngine");
var userInterface_1 = require("../../engines/services/userContent/userInterface");
var data_control_1 = require("../../engines/libs/data_control");
var gameConfig_1 = require("../../engines/configs/gameConfig");
var videoBtn_1 = require("../../Game/Obj/videoBtn");
var MainRoot_1 = require("../../Game/MainRoot");
var Enum_1 = require("../../Game/Enum");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var addUserProp = /** @class */ (function (_super) {
    __extends(addUserProp, _super);
    function addUserProp() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.detail = null;
        _this.title = null;
        _this.showNum = null;
        _this.spIcon = null;
        _this.spfIcons = [];
        _this.titleImg = null;
        _this.messageImg = null;
        _this.infinityBtn = null;
        _this.lbInfinityNum = null;
        _this.hintNode = null;
        _this.videoBtn = null;
        _this.m_propType = null;
        _this.m_propCount = null;
        _this.infinityStr = [
            "再看两次就好啦",
            "看最后一次，谢谢老板",
        ];
        return _this;
    }
    addUserProp_1 = addUserProp;
    // LIFE-CYCLE CALLBACKS:
    addUserProp.prototype.onLoad = function () {
    };
    addUserProp.prototype.start = function () {
        this.initView();
        this.node.zIndex = cc.macro.MAX_ZINDEX;
    };
    addUserProp.prototype.setData = function (propType, propNumber) {
        this.m_propType = propType;
        this.m_propCount = propNumber;
        // this.m_propType = REWARD_TYPE.propType;
        // this.m_propCount = 1;
        // if(propType == REWARD_TYPE.POWER){
        //     O1HD.getModules().uiControlModule.showInfinityPower(gameConfig.CLICK_POWER_INFINITY_PROBABILITY, mainRoot.UIRoot);
        // }
    };
    addUserProp.prototype.initView = function () {
        // if (this.m_propType == null) {
        //     console.error('#505131 添加用户道具错误');
        //     return;
        // }
        //出场动画
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.detail, true);
        //
        this.showNum.string = "+" + data_control_1.default.getNumberFormat(this.m_propCount);
        this.showNum.node.active = this.m_propType != 0;
        // this.videoBtn.enabled = this.m_propType != 0;
        // this.showNum.string = `:${data_control.getNumberFormat(this.m_propCount)}`;
        this.spIcon.spriteFrame = this.spfIcons[this.m_propType];
        this.infinityBtn.active = this.m_propType != 0 && !gameEngine_1.default.getServices().userSrv.getInfinityPower();
        this.UpdateLookLabel();
        this.title.string = ['获取免广告币', '获取体力', '获取钻石'][this.m_propType];
        // let imgUrl = [null,'GetPowerTitle',null][this.m_propType];
        // this.title.node.active = (imgUrl==null);
        // node_component.loadResourcesPicture(`Img/${imgUrl}`,this.titleImg);
    };
    addUserProp.prototype.onBtnClose = function () {
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu').then();
        this.onClose();
    };
    addUserProp.prototype.onClose = function () {
        var _this = this;
        gameEngine_1.modules().uiControlModule.showHideDialogAnimation(this.detail, false, function () {
            _this.node.destroy();
        });
    };
    addUserProp.prototype.onBtnGet = function () {
        var _this = this;
        gameEngine_1.managers().soundMgr.playSound('mainSound/anNiu').then();
        var lookString = '未定义获取道具说明';
        var lookOverFunction = null;
        var rewardType = null;
        lookOverFunction = function () {
            gameEngine_1.services().userSrv.addPowerOfVideo();
        };
        rewardType = userInterface_1.REWARD_TYPE.COIN;
        // lookString = '获取体力';
        // let lookString = '未定义获取道具说明';
        // let lookOverFunction: () => void = null;
        // let rewardType: REWARD_TYPE = null;
        switch (this.m_propType) {
            case userInterface_1.REWARD_TYPE.COIN: {
                lookOverFunction = function () {
                    gameEngine_1.services().userSrv.setCoins(_this.m_propCount, true);
                };
                rewardType = userInterface_1.REWARD_TYPE.COIN;
                lookString = '获取免广告币';
                break;
            }
            case userInterface_1.REWARD_TYPE.POWER: {
                lookOverFunction = function () {
                    gameEngine_1.services().userSrv.addPowerOfVideo();
                };
                rewardType = userInterface_1.REWARD_TYPE.POWER;
                lookString = '获取体力';
                break;
            }
            // case REWARD_TYPE.DIAMOND: {
            //     lookOverFunction = () => {
            //         console.warn('#841801 钻石未定义');
            //     }
            //     rewardType = REWARD_TYPE.DIAMOND;
            //     lookString = '获取钻石';
            //     break;
            // }
            default: {
                throw '#900224 未知定义道具';
            }
        }
        var videoFun = function () {
            cc.director.pause();
            gameEngine_1.services().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                lookOverFunction();
                //
                if (_this.m_propType == userInterface_1.REWARD_TYPE.COIN && gameEngine_1.default.getServices().userSrv.getExtraAd() != "1") {
                    // 打开额外的界面
                    MainRoot_1.default.UISystem.OpenPage(Enum_1.PAGE.EXTRA_AD_PAGE);
                }
                else {
                    gameEngine_1.modules().uiControlModule.showGetRewarded(rewardType, _this.m_propCount);
                }
                cc.director.resume();
            }, function () {
                cc.director.resume();
            }, function () {
                cc.director.resume();
            }, lookString);
        };
        //查看视频
        if (this.m_propType == userInterface_1.REWARD_TYPE.COIN) {
            videoFun();
        }
        else {
            if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
                gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
                lookOverFunction();
                gameEngine_1.modules().uiControlModule.showGetRewarded(rewardType, this.m_propCount);
            }
            else {
                videoFun();
            }
        }
    };
    addUserProp.prototype.OnLookInfinityBtn = function () {
        var _this = this;
        gameEngine_1.default.getManagers().soundMgr.playSound('mainSound/anNiu').then();
        var getFun = function () {
            var str = _this.infinityStr[addUserProp_1.lookedTimes];
            _this.showHintLb(str);
            addUserProp_1.lookedTimes++;
            _this.UpdateLookLabel();
            if (addUserProp_1.lookedTimes == gameConfig_1.default.INFINTY_VIDEO_TIME) {
                //进入无限体力模式
                gameEngine_1.default.getServices().userSrv.setPower(999, true, true);
                gameEngine_1.default.getServices().userSrv.setInfinity(1);
                gameEngine_1.default.getServices().userSrv.setInfinityTime();
                gameEngine_1.default.getModules().uiControlModule.showGetRewarded(userInterface_1.REWARD_TYPE.POWER, 999, '获得体力');
                _this.onClose();
            }
        };
        if (addUserProp_1.lookedTimes < gameConfig_1.default.INFINTY_VIDEO_TIME) {
            if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
                gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
                getFun();
            }
            else {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                    getFun();
                }, function () {
                }, null, '解锁无限体力');
            }
        }
    };
    addUserProp.prototype.showHintLb = function (str) {
        if (str != null) {
            var node_1 = cc.instantiate(this.hintNode);
            var hintLb = node_1.getChildByName("label").getComponent(cc.Label);
            hintLb.string = str;
            node_1.active = true;
            node_1.parent = this.hintNode.parent;
            cc.tween(node_1).by(2, { y: 100 }).call(function () {
                node_1.destroy();
            }).start();
        }
    };
    addUserProp.prototype.UpdateLookLabel = function () {
        if (this.lbInfinityNum) {
            this.lbInfinityNum.string = "(" + addUserProp_1.lookedTimes.toString() + "/" + gameConfig_1.default.INFINTY_VIDEO_TIME + ")";
        }
    };
    var addUserProp_1;
    addUserProp.lookedTimes = 0;
    __decorate([
        property(cc.Node)
    ], addUserProp.prototype, "detail", void 0);
    __decorate([
        property(cc.Label)
    ], addUserProp.prototype, "title", void 0);
    __decorate([
        property(cc.Label)
    ], addUserProp.prototype, "showNum", void 0);
    __decorate([
        property(cc.Sprite)
    ], addUserProp.prototype, "spIcon", void 0);
    __decorate([
        property([cc.SpriteFrame])
    ], addUserProp.prototype, "spfIcons", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "标题图片" })
    ], addUserProp.prototype, "titleImg", void 0);
    __decorate([
        property({ type: cc.Sprite, displayName: "内容图片" })
    ], addUserProp.prototype, "messageImg", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "无限体力" })
    ], addUserProp.prototype, "infinityBtn", void 0);
    __decorate([
        property({ type: cc.Label, tooltip: "无限体力次数文本" })
    ], addUserProp.prototype, "lbInfinityNum", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "提示节点" })
    ], addUserProp.prototype, "hintNode", void 0);
    __decorate([
        property({ type: videoBtn_1.default })
    ], addUserProp.prototype, "videoBtn", void 0);
    addUserProp = addUserProp_1 = __decorate([
        ccclass
    ], addUserProp);
    return addUserProp;
}(cc.Component));
exports.default = addUserProp;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXGFkZFVzZXJQcm9wLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUEyRTtBQUMzRSxrRkFBNkU7QUFDN0UsZ0VBQTJEO0FBQzNELCtEQUEwRDtBQUMxRCxvREFBK0M7QUFDL0MsZ0RBQTJDO0FBQzNDLHdDQUF1QztBQUVqQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF5QywrQkFBWTtJQUFyRDtRQUFBLHFFQTBOQztRQXhORyxZQUFNLEdBQVksSUFBSSxDQUFDO1FBRXZCLFdBQUssR0FBYSxJQUFJLENBQUM7UUFFYixhQUFPLEdBQWEsSUFBSSxDQUFDO1FBRXpCLFlBQU0sR0FBYyxJQUFJLENBQUM7UUFFekIsY0FBUSxHQUFxQixFQUFFLENBQUM7UUFFbEMsY0FBUSxHQUFlLElBQUksQ0FBQztRQUU1QixnQkFBVSxHQUFlLElBQUksQ0FBQztRQUd0QyxpQkFBVyxHQUFXLElBQUksQ0FBQztRQUczQixtQkFBYSxHQUFZLElBQUksQ0FBQztRQUc5QixjQUFRLEdBQVcsSUFBSSxDQUFDO1FBR3hCLGNBQVEsR0FBWSxJQUFJLENBQUM7UUEwQmpCLGdCQUFVLEdBQWdCLElBQUksQ0FBQztRQUMvQixpQkFBVyxHQUFXLElBQUksQ0FBQztRQTRHbkMsaUJBQVcsR0FBWTtZQUNuQixTQUFTO1lBQ1QsWUFBWTtTQUNmLENBQUE7O0lBc0RMLENBQUM7b0JBMU5vQixXQUFXO0lBK0I1Qix3QkFBd0I7SUFDZCw0QkFBTSxHQUFoQjtJQUNBLENBQUM7SUFFUywyQkFBSyxHQUFmO1FBQ0ksSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO1FBQ2hCLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsVUFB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LEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxNQUFNLEVBQUMsV0FBVyxFQUFDLE1BQU0sRUFBQyxDQUFDO2lEQUNWO0lBRXBDO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxNQUFNLEVBQUMsV0FBVyxFQUFDLE1BQU0sRUFBQyxDQUFDO21EQUNSO0lBR3RDO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO29EQUNiO0lBRzNCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxLQUFLLEVBQUMsT0FBTyxFQUFDLFVBQVUsRUFBQyxDQUFDO3NEQUNmO0lBRzlCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLE1BQU0sRUFBQyxDQUFDO2lEQUNoQjtJQUd4QjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxrQkFBUSxFQUFDLENBQUM7aURBQ0Q7SUExQlIsV0FBVztRQUQvQixPQUFPO09BQ2EsV0FBVyxDQTBOL0I7SUFBRCxrQkFBQztDQTFORCxBQTBOQyxDQTFOd0MsRUFBRSxDQUFDLFNBQVMsR0EwTnBEO2tCQTFOb0IsV0FBVyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhELCB7bWFuYWdlcnMsIG1vZHVsZXMsIHNlcnZpY2VzfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQge1JFV0FSRF9UWVBFfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy91c2VyQ29udGVudC91c2VySW50ZXJmYWNlXCI7XG5pbXBvcnQgZGF0YV9jb250cm9sIGZyb20gXCIuLi8uLi9lbmdpbmVzL2xpYnMvZGF0YV9jb250cm9sXCI7XG5pbXBvcnQgZ2FtZUNvbmZpZyBmcm9tIFwiLi4vLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCB2aWRlb0J0biBmcm9tIFwiLi4vLi4vR2FtZS9PYmovdmlkZW9CdG5cIjtcbmltcG9ydCBtYWluUm9vdCBmcm9tIFwiLi4vLi4vR2FtZS9NYWluUm9vdFwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi8uLi9HYW1lL0VudW1cIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBhZGRVc2VyUHJvcCBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgZGV0YWlsOiBjYy5Ob2RlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgdGl0bGU6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgcHJvdGVjdGVkIHNob3dOdW06IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuU3ByaXRlKVxuICAgIHByb3RlY3RlZCBzcEljb246IGNjLlNwcml0ZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KFtjYy5TcHJpdGVGcmFtZV0pXG4gICAgcHJvdGVjdGVkIHNwZkljb25zOiBjYy5TcHJpdGVGcmFtZVtdID0gW107XG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLlNwcml0ZSxkaXNwbGF5TmFtZTpcIuagh+mimOWbvueJh1wifSlcbiAgICBwcml2YXRlIHRpdGxlSW1nIDogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlLGRpc3BsYXlOYW1lOlwi5YaF5a655Zu+54mHXCJ9KVxuICAgIHByaXZhdGUgbWVzc2FnZUltZyA6IGNjLlNwcml0ZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5peg6ZmQ5L2T5YqbXCJ9KVxuICAgIGluZmluaXR5QnRuOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLkxhYmVsLHRvb2x0aXA6XCLml6DpmZDkvZPlipvmrKHmlbDmlofmnKxcIn0pXG4gICAgbGJJbmZpbml0eU51bTpjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi5o+Q56S66IqC54K5XCJ9KVxuICAgIGhpbnROb2RlOmNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOnZpZGVvQnRufSlcbiAgICB2aWRlb0J0bjp2aWRlb0J0biA9IG51bGw7XG5cblxuICAgIHByaXZhdGUgc3RhdGljIGxvb2tlZFRpbWVzOiBudW1iZXIgPSAwXG5cbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcbiAgICBwcm90ZWN0ZWQgb25Mb2FkKCkge1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBzdGFydCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5pbml0VmlldygpO1xuICAgICAgICB0aGlzLm5vZGUuekluZGV4ID0gY2MubWFjcm8uTUFYX1pJTkRFWDtcbiAgICB9XG5cblxuICAgIHNldERhdGEocHJvcFR5cGU6IFJFV0FSRF9UWVBFLCBwcm9wTnVtYmVyOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5tX3Byb3BUeXBlID0gcHJvcFR5cGU7XG4gICAgICAgIHRoaXMubV9wcm9wQ291bnQgPSBwcm9wTnVtYmVyO1xuXG4gICAgICAgIC8vIHRoaXMubV9wcm9wVHlwZSA9IFJFV0FSRF9UWVBFLnByb3BUeXBlO1xuICAgICAgICAvLyB0aGlzLm1fcHJvcENvdW50ID0gMTtcbiAgICAgICAgLy8gaWYocHJvcFR5cGUgPT0gUkVXQVJEX1RZUEUuUE9XRVIpe1xuICAgICAgICAvLyAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dJbmZpbml0eVBvd2VyKGdhbWVDb25maWcuQ0xJQ0tfUE9XRVJfSU5GSU5JVFlfUFJPQkFCSUxJVFksIG1haW5Sb290LlVJUm9vdCk7XG4gICAgICAgIC8vIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG1fcHJvcFR5cGU6IFJFV0FSRF9UWVBFID0gbnVsbDtcbiAgICBwcml2YXRlIG1fcHJvcENvdW50OiBudW1iZXIgPSBudWxsO1xuXG4gICAgcHJvdGVjdGVkIGluaXRWaWV3KCkge1xuICAgICAgICAvLyBpZiAodGhpcy5tX3Byb3BUeXBlID09IG51bGwpIHtcbiAgICAgICAgLy8gICAgIGNvbnNvbGUuZXJyb3IoJyM1MDUxMzEg5re75Yqg55So5oi36YGT5YW36ZSZ6K+vJyk7XG4gICAgICAgIC8vICAgICByZXR1cm47XG4gICAgICAgIC8vIH1cbiAgICAgICAgLy/lh7rlnLrliqjnlLtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLmRldGFpbCwgdHJ1ZSk7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMuc2hvd051bS5zdHJpbmcgPSBgKyR7ZGF0YV9jb250cm9sLmdldE51bWJlckZvcm1hdCh0aGlzLm1fcHJvcENvdW50KX1gO1xuICAgICAgICB0aGlzLnNob3dOdW0ubm9kZS5hY3RpdmUgPSB0aGlzLm1fcHJvcFR5cGUgIT0gMDtcbiAgICAgICAgLy8gdGhpcy52aWRlb0J0bi5lbmFibGVkID0gdGhpcy5tX3Byb3BUeXBlICE9IDA7XG4gICAgICAgIC8vIHRoaXMuc2hvd051bS5zdHJpbmcgPSBgOiR7ZGF0YV9jb250cm9sLmdldE51bWJlckZvcm1hdCh0aGlzLm1fcHJvcENvdW50KX1gO1xuICAgICAgICB0aGlzLnNwSWNvbi5zcHJpdGVGcmFtZSA9IHRoaXMuc3BmSWNvbnNbdGhpcy5tX3Byb3BUeXBlXTtcbiAgICAgICAgdGhpcy5pbmZpbml0eUJ0bi5hY3RpdmUgPSB0aGlzLm1fcHJvcFR5cGUgIT0wICYmICFPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRJbmZpbml0eVBvd2VyKCk7XG4gICAgICAgIHRoaXMuVXBkYXRlTG9va0xhYmVsKCk7XG4gICAgICAgIHRoaXMudGl0bGUuc3RyaW5nID0gWyfojrflj5blhY3lub/lkYrluIEnLCAn6I635Y+W5L2T5YqbJywgJ+iOt+WPlumSu+efsyddW3RoaXMubV9wcm9wVHlwZV07XG4gICAgICAgIC8vIGxldCBpbWdVcmwgPSBbbnVsbCwnR2V0UG93ZXJUaXRsZScsbnVsbF1bdGhpcy5tX3Byb3BUeXBlXTtcbiAgICAgICAgLy8gdGhpcy50aXRsZS5ub2RlLmFjdGl2ZSA9IChpbWdVcmw9PW51bGwpO1xuICAgICAgICAvLyBub2RlX2NvbXBvbmVudC5sb2FkUmVzb3VyY2VzUGljdHVyZShgSW1nLyR7aW1nVXJsfWAsdGhpcy50aXRsZUltZyk7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uQnRuQ2xvc2UoKSB7XG4gICAgICAgIG1hbmFnZXJzKCkuc291bmRNZ3IucGxheVNvdW5kKCdtYWluU291bmQvYW5OaXUnKS50aGVuKCk7XG4gICAgICAgIHRoaXMub25DbG9zZSgpO1xuICAgIH1cblxuICAgIG9uQ2xvc2UoKXtcbiAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93SGlkZURpYWxvZ0FuaW1hdGlvbih0aGlzLmRldGFpbCwgZmFsc2UsICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvbkJ0bkdldCgpIHtcbiAgICAgICAgbWFuYWdlcnMoKS5zb3VuZE1nci5wbGF5U291bmQoJ21haW5Tb3VuZC9hbk5pdScpLnRoZW4oKTtcbiAgICAgICAgbGV0IGxvb2tTdHJpbmcgPSAn5pyq5a6a5LmJ6I635Y+W6YGT5YW36K+05piOJztcbiAgICAgICAgbGV0IGxvb2tPdmVyRnVuY3Rpb246ICgpID0+IHZvaWQgPSBudWxsO1xuICAgICAgICBsZXQgcmV3YXJkVHlwZTogUkVXQVJEX1RZUEUgPSBudWxsO1xuICAgICAgICBsb29rT3ZlckZ1bmN0aW9uID0gKCkgPT4ge1xuICAgICAgICAgICAgc2VydmljZXMoKS51c2VyU3J2LmFkZFBvd2VyT2ZWaWRlbygpO1xuICAgICAgICB9XG4gICAgICAgIHJld2FyZFR5cGUgPSBSRVdBUkRfVFlQRS5DT0lOO1xuICAgICAgICAvLyBsb29rU3RyaW5nID0gJ+iOt+WPluS9k+WKmyc7XG4gICAgICAgIC8vIGxldCBsb29rU3RyaW5nID0gJ+acquWumuS5ieiOt+WPlumBk+WFt+ivtOaYjic7XG4gICAgICAgIC8vIGxldCBsb29rT3ZlckZ1bmN0aW9uOiAoKSA9PiB2b2lkID0gbnVsbDtcbiAgICAgICAgLy8gbGV0IHJld2FyZFR5cGU6IFJFV0FSRF9UWVBFID0gbnVsbDtcbiAgICAgICAgc3dpdGNoICh0aGlzLm1fcHJvcFR5cGUpIHtcbiAgICAgICAgICAgIGNhc2UgUkVXQVJEX1RZUEUuQ09JTjoge1xuICAgICAgICAgICAgICAgIGxvb2tPdmVyRnVuY3Rpb24gPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucyh0aGlzLm1fcHJvcENvdW50LCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmV3YXJkVHlwZSA9IFJFV0FSRF9UWVBFLkNPSU47XG4gICAgICAgICAgICAgICAgbG9va1N0cmluZyA9ICfojrflj5blhY3lub/lkYrluIEnO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBSRVdBUkRfVFlQRS5QT1dFUjoge1xuICAgICAgICAgICAgICAgIGxvb2tPdmVyRnVuY3Rpb24gPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHNlcnZpY2VzKCkudXNlclNydi5hZGRQb3dlck9mVmlkZW8oKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmV3YXJkVHlwZSA9IFJFV0FSRF9UWVBFLlBPV0VSO1xuICAgICAgICAgICAgICAgIGxvb2tTdHJpbmcgPSAn6I635Y+W5L2T5YqbJztcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIGNhc2UgUkVXQVJEX1RZUEUuRElBTU9ORDoge1xuICAgICAgICAgICAgLy8gICAgIGxvb2tPdmVyRnVuY3Rpb24gPSAoKSA9PiB7XG4gICAgICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUud2FybignIzg0MTgwMSDpkrvnn7PmnKrlrprkuYknKTtcbiAgICAgICAgICAgIC8vICAgICB9XG4gICAgICAgICAgICAvLyAgICAgcmV3YXJkVHlwZSA9IFJFV0FSRF9UWVBFLkRJQU1PTkQ7XG4gICAgICAgICAgICAvLyAgICAgbG9va1N0cmluZyA9ICfojrflj5bpkrvnn7MnO1xuICAgICAgICAgICAgLy8gICAgIGJyZWFrO1xuICAgICAgICAgICAgLy8gfVxuICAgICAgICAgICAgZGVmYXVsdDoge1xuICAgICAgICAgICAgICAgIHRocm93ICcjOTAwMjI0IOacquefpeWumuS5iemBk+WFtyc7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgdmlkZW9GdW4gPSAoKT0+e1xuICAgICAgICAgICAgY2MuZGlyZWN0b3IucGF1c2UoKTtcbiAgICAgICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5sb2FkQW5kU2hvd1ZpZGVvQWQoKCkgPT4ge1xuICAgICAgICAgICAgICAgIGxvb2tPdmVyRnVuY3Rpb24oKTtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGlmKHRoaXMubV9wcm9wVHlwZSA9PSBSRVdBUkRfVFlQRS5DT0lOICYmIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldEV4dHJhQWQoKSAhPSBcIjFcIil7XG4gICAgICAgICAgICAgICAgICAgIC8vIOaJk+W8gOmineWklueahOeVjOmdolxuICAgICAgICAgICAgICAgICAgICBtYWluUm9vdC5VSVN5c3RlbS5PcGVuUGFnZShQQUdFLkVYVFJBX0FEX1BBR0UpO1xuICAgICAgICAgICAgICAgIH1lbHNleyAgICBcbiAgICAgICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93R2V0UmV3YXJkZWQocmV3YXJkVHlwZSwgdGhpcy5tX3Byb3BDb3VudCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNjLmRpcmVjdG9yLnJlc3VtZSgpXG4gICAgICAgICAgICB9LCAoKT0+e2NjLmRpcmVjdG9yLnJlc3VtZSgpXG4gICAgICAgICAgICB9LCAoKT0+e2NjLmRpcmVjdG9yLnJlc3VtZSgpXG4gICAgICAgICAgICB9LCBsb29rU3RyaW5nKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8v5p+l55yL6KeG6aKRXG4gICAgICAgIGlmKHRoaXMubV9wcm9wVHlwZSA9PSBSRVdBUkRfVFlQRS5DT0lOKXtcbiAgICAgICAgICAgIHZpZGVvRnVuKCk7XG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgaWYoTzFIRC5nZXRTZXJ2aWNlcygpLnVzZXJTcnYuZ2V0Q29pbnMoKSA+IDApe1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldENvaW5zKC0xLHRydWUpO1xuICAgICAgICAgICAgICAgIGxvb2tPdmVyRnVuY3Rpb24oKTtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dHZXRSZXdhcmRlZChyZXdhcmRUeXBlLCB0aGlzLm1fcHJvcENvdW50KTtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIHZpZGVvRnVuKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpbmZpbml0eVN0cjpzdHJpbmdbXSA9IFtcbiAgICAgICAgXCLlho3nnIvkuKTmrKHlsLHlpb3llaZcIixcbiAgICAgICAgXCLnnIvmnIDlkI7kuIDmrKHvvIzosKLosKLogIHmnb9cIixcbiAgICBdXG5cbiAgICBPbkxvb2tJbmZpbml0eUJ0bigpIHtcbiAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLnNvdW5kTWdyLnBsYXlTb3VuZCgnbWFpblNvdW5kL2FuTml1JykudGhlbigpO1xuICAgICAgICBsZXQgZ2V0RnVuID0gKCk9PntcbiAgICAgICAgICAgIGxldCBzdHIgPSB0aGlzLmluZmluaXR5U3RyW2FkZFVzZXJQcm9wLmxvb2tlZFRpbWVzXTtcbiAgICAgICAgICAgIHRoaXMuc2hvd0hpbnRMYihzdHIpO1xuICAgICAgICAgICAgYWRkVXNlclByb3AubG9va2VkVGltZXMrK1xuICAgICAgICAgICAgdGhpcy5VcGRhdGVMb29rTGFiZWwoKVxuICAgICAgICAgICAgaWYgKGFkZFVzZXJQcm9wLmxvb2tlZFRpbWVzID09IGdhbWVDb25maWcuSU5GSU5UWV9WSURFT19USU1FKSB7XG4gICAgICAgICAgICAgICAgLy/ov5vlhaXml6DpmZDkvZPlipvmqKHlvI9cbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRQb3dlcig5OTksIHRydWUsIHRydWUpO1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldEluZmluaXR5KDEpO1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldEluZmluaXR5VGltZSgpO1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93R2V0UmV3YXJkZWQoUkVXQVJEX1RZUEUuUE9XRVIsIDk5OSwgJ+iOt+W+l+S9k+WKmycpO1xuICAgICAgICAgICAgICAgIHRoaXMub25DbG9zZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGFkZFVzZXJQcm9wLmxvb2tlZFRpbWVzIDwgZ2FtZUNvbmZpZy5JTkZJTlRZX1ZJREVPX1RJTUUpIHtcbiAgICAgICAgICAgIGlmKE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LmdldENvaW5zKCkgPjApe1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldENvaW5zKC0xLHRydWUpO1xuICAgICAgICAgICAgICAgIGdldEZ1bigpO1xuICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkubG9hZEFuZFNob3dWaWRlb0FkKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGdldEZ1bigpO1xuICAgICAgICAgICAgICAgICAgICB9LCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIG51bGwsXG4gICAgICAgICAgICAgICAgICAgICfop6PplIHml6DpmZDkvZPlipsnXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgIH1cbiAgICB9XG4gICAgXG4gICAgc2hvd0hpbnRMYihzdHI6c3RyaW5nKXtcbiAgICAgICAgaWYoc3RyIT0gbnVsbCl7XG4gICAgICAgICAgICBsZXQgbm9kZTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5oaW50Tm9kZSk7XG4gICAgICAgICAgICBsZXQgaGludExiOmNjLkxhYmVsID0gbm9kZS5nZXRDaGlsZEJ5TmFtZShcImxhYmVsXCIpLmdldENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgICAgICBoaW50TGIuc3RyaW5nID0gc3RyO1xuICAgICAgICAgICAgbm9kZS5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgbm9kZS5wYXJlbnQgPSB0aGlzLmhpbnROb2RlLnBhcmVudDtcbiAgICAgICAgICAgIGNjLnR3ZWVuKG5vZGUpLmJ5KDIse3k6MTAwfSkuY2FsbCgoKT0+e1xuICAgICAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgfSkuc3RhcnQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIFVwZGF0ZUxvb2tMYWJlbCgpIHtcbiAgICAgICAgaWYgKHRoaXMubGJJbmZpbml0eU51bSkge1xuICAgICAgICAgICAgdGhpcy5sYkluZmluaXR5TnVtLnN0cmluZyA9IGAoJHthZGRVc2VyUHJvcC5sb29rZWRUaW1lcy50b1N0cmluZygpfS8ke2dhbWVDb25maWcuSU5GSU5UWV9WSURFT19USU1FfSlgO1xuICAgICAgICB9XG4gICAgfVxufVxuIl19