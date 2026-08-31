
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/O1ModuleRes/control/recordVoiceChange.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bee6alUiDRD7aZoPUL7YQOU', 'recordVoiceChange');
// scripts/O1ModuleRes/control/recordVoiceChange.ts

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
exports.RECORD_VOICE_STATE = void 0;
/**
 * 录音和变声合集预制
 * */
var btButton_1 = require("./btButton");
var gameEngine_1 = require("../../engines/gameEngine");
var RECORD_VOICE_STATE;
(function (RECORD_VOICE_STATE) {
    RECORD_VOICE_STATE[RECORD_VOICE_STATE["NULL"] = 0] = "NULL";
    RECORD_VOICE_STATE[RECORD_VOICE_STATE["READY"] = 1] = "READY";
    RECORD_VOICE_STATE[RECORD_VOICE_STATE["RECORD"] = 2] = "RECORD";
    RECORD_VOICE_STATE[RECORD_VOICE_STATE["OVER"] = 3] = "OVER";
    RECORD_VOICE_STATE[RECORD_VOICE_STATE["PLAY"] = 4] = "PLAY";
})(RECORD_VOICE_STATE = exports.RECORD_VOICE_STATE || (exports.RECORD_VOICE_STATE = {}));
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var recordVoiceChange = /** @class */ (function (_super) {
    __extends(recordVoiceChange, _super);
    function recordVoiceChange() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // LIFE-CYCLE CALLBACKS:
        _this.btList = null;
        _this.effectBtNode = null;
        _this.lbState = null;
        _this.editInput = null;
        _this.m_currState = RECORD_VOICE_STATE.READY;
        _this.m_recordTime = 0;
        _this.m_effectList = [
            { name: '调皮猴', numScale: 0.55 },
            { name: '机灵兔', numScale: 0.75 },
            { name: '复读机', numScale: 1 },
            { name: '憨憨象', numScale: 1.25 },
            { name: '老怪物', numScale: 1.5 },
        ];
        _this.m_timeBind = null;
        return _this;
    }
    recordVoiceChange.prototype.onLoad = function () {
        //
        this.OnLoadSetBts();
    };
    recordVoiceChange.prototype.start = function () {
        this.m_currState = RECORD_VOICE_STATE.READY;
    };
    recordVoiceChange.prototype.getTimeFunction = function () {
        if (this.m_timeBind == null) {
            this.m_timeBind = this.OnTimer.bind(this);
        }
        return this.m_timeBind;
    };
    recordVoiceChange.prototype.OnTimer = function () {
        this.m_recordTime++;
    };
    recordVoiceChange.prototype.OnBtnStartRecordVoice = function () {
        if (this.m_currState != RECORD_VOICE_STATE.NULL &&
            this.m_currState != RECORD_VOICE_STATE.READY &&
            this.m_currState != RECORD_VOICE_STATE.OVER) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox('还不能开始录音');
            return;
        }
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().StartRecordSound();
        this.m_currState = RECORD_VOICE_STATE.RECORD;
        this.m_recordTime = 0;
        this.schedule(this.getTimeFunction(), 1);
    };
    recordVoiceChange.prototype.OnBtnStopRecordVoice = function () {
        var _this = this;
        if (this.m_currState != RECORD_VOICE_STATE.RECORD) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox('还没有开始录音');
            return;
        }
        this.unschedule(this.getTimeFunction());
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().StopRecordSound(function () {
            _this.m_currState = RECORD_VOICE_STATE.OVER;
        });
    };
    recordVoiceChange.prototype.OnBtnExit = function () {
        this.node.destroy();
    };
    recordVoiceChange.prototype.OnBtnPlaySetNum = function () {
        this.OnBtnListEffect({ name: '手动调', numScale: Number(this.editInput.string) });
    };
    recordVoiceChange.prototype.OnBtnListEffect = function (data) {
        var _this = this;
        if (this.m_currState != RECORD_VOICE_STATE.OVER) {
            if (this.m_currState == RECORD_VOICE_STATE.PLAY) {
                gameEngine_1.default.getModules().uiControlModule.showMessageBox('正在播放中');
            }
            else {
                gameEngine_1.default.getModules().uiControlModule.showMessageBox('没有录音操作');
            }
            return;
        }
        this.m_currState = RECORD_VOICE_STATE.PLAY;
        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().PlayLastRecordSound(data.numScale, function () {
            _this.m_currState = RECORD_VOICE_STATE.OVER;
        }, function () {
            _this.m_currState = RECORD_VOICE_STATE.OVER;
        });
    };
    recordVoiceChange.prototype.OnLoadSetBts = function () {
        var _this = this;
        var _loop_1 = function (i) {
            var data = this_1.m_effectList[i];
            var currNode = this_1.effectBtNode;
            if (i > 0) {
                currNode = cc.instantiate(currNode);
                this_1.btList.addChild(currNode);
            }
            var currBt = currNode.getComponent(btButton_1.default);
            currBt.setButtonText(data.name);
            currNode.off('click');
            currNode.on('click', function () {
                _this.OnBtnListEffect(data);
            });
        };
        var this_1 = this;
        for (var i = 0; i < this.m_effectList.length; i++) {
            _loop_1(i);
        }
    };
    recordVoiceChange.prototype.OnUpdateState = function () {
        switch (this.m_currState) {
            case RECORD_VOICE_STATE.NULL: {
                this.lbState.string = '等待录音';
            }
            case RECORD_VOICE_STATE.READY: {
                this.lbState.string = '播放完毕';
                break;
            }
            case RECORD_VOICE_STATE.RECORD: {
                this.lbState.string = "\u5F55\u97F3\u4E2D:[" + this.m_recordTime + "s]";
                break;
            }
            case RECORD_VOICE_STATE.OVER: {
                this.lbState.string = "\u5F55\u97F3\u5B8C\u6BD5";
                break;
            }
            case RECORD_VOICE_STATE.PLAY: {
                this.lbState.string = "\u6B63\u5728\u64AD\u653E";
                break;
            }
        }
    };
    recordVoiceChange.prototype.update = function (dt) {
        this.OnUpdateState();
    };
    __decorate([
        property(cc.Node)
    ], recordVoiceChange.prototype, "btList", void 0);
    __decorate([
        property(cc.Node)
    ], recordVoiceChange.prototype, "effectBtNode", void 0);
    __decorate([
        property(cc.Label)
    ], recordVoiceChange.prototype, "lbState", void 0);
    __decorate([
        property(cc.EditBox) //输入框
    ], recordVoiceChange.prototype, "editInput", void 0);
    recordVoiceChange = __decorate([
        ccclass
    ], recordVoiceChange);
    return recordVoiceChange;
}(cc.Component));
exports.default = recordVoiceChange;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTzFNb2R1bGVSZXNcXGNvbnRyb2xcXHJlY29yZFZvaWNlQ2hhbmdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7S0FFSztBQUNMLHVDQUFrQztBQUNsQyx1REFBNEM7QUFHNUMsSUFBWSxrQkFNWDtBQU5ELFdBQVksa0JBQWtCO0lBQzFCLDJEQUFJLENBQUE7SUFDSiw2REFBSyxDQUFBO0lBQ0wsK0RBQU0sQ0FBQTtJQUNOLDJEQUFJLENBQUE7SUFDSiwyREFBSSxDQUFBO0FBQ1IsQ0FBQyxFQU5XLGtCQUFrQixHQUFsQiwwQkFBa0IsS0FBbEIsMEJBQWtCLFFBTTdCO0FBU0ssSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBK0MscUNBQVk7SUFBM0Q7UUFBQSxxRUF5SUM7UUF2SUcsd0JBQXdCO1FBRXhCLFlBQU0sR0FBWSxJQUFJLENBQUM7UUFFdkIsa0JBQVksR0FBWSxJQUFJLENBQUM7UUFFN0IsYUFBTyxHQUFhLElBQUksQ0FBQztRQUV6QixlQUFTLEdBQWUsSUFBSSxDQUFDO1FBT3JCLGlCQUFXLEdBQXVCLGtCQUFrQixDQUFDLEtBQUssQ0FBQztRQUMzRCxrQkFBWSxHQUFXLENBQUMsQ0FBQztRQUNoQixrQkFBWSxHQUFpQjtZQUMxQyxFQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBQztZQUM3QixFQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBQztZQUM3QixFQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLENBQUMsRUFBQztZQUMxQixFQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBQztZQUM3QixFQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsUUFBUSxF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QUM7Q0F6SUQsQUF5SUMsQ0F6SThDLEVBQUUsQ0FBQyxTQUFTLEdBeUkxRDtrQkF6SW9CLGlCQUFpQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICog5b2V6Z+z5ZKM5Y+Y5aOw5ZCI6ZuG6aKE5Yi2XG4gKiAqL1xuaW1wb3J0IGJ0QnV0dG9uIGZyb20gXCIuL2J0QnV0dG9uXCI7XG5pbXBvcnQgTzFIRCBmcm9tIFwiLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQgdHRBcGkgZnJvbSBcIi4uLy4uL2VuZ2luZXMvc2VydmljZXMvbWluaUdhbWVDb250ZW50L3R0L3R0QXBpXCI7XG5cbmV4cG9ydCBlbnVtIFJFQ09SRF9WT0lDRV9TVEFURSB7XG4gICAgTlVMTCxcbiAgICBSRUFEWSxcbiAgICBSRUNPUkQsXG4gICAgT1ZFUixcbiAgICBQTEFZLFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIEVmZmVjdFR5cGUge1xuICAgIC8vXG4gICAgbmFtZTogc3RyaW5nO1xuICAgIC8v5pWw5YC8XG4gICAgbnVtU2NhbGU6IG51bWJlcjtcbn1cblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyByZWNvcmRWb2ljZUNoYW5nZSBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG5cbiAgICAvLyBMSUZFLUNZQ0xFIENBTExCQUNLUzpcbiAgICBAcHJvcGVydHkoY2MuTm9kZSlcbiAgICBidExpc3Q6IGNjLk5vZGUgPSBudWxsO1xuICAgIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICAgIGVmZmVjdEJ0Tm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxiU3RhdGU6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBAcHJvcGVydHkoY2MuRWRpdEJveCkvL+i+k+WFpeahhlxuICAgIGVkaXRJbnB1dDogY2MuRWRpdEJveCA9IG51bGw7XG5cbiAgICBvbkxvYWQoKSB7XG4gICAgICAgIC8vXG4gICAgICAgIHRoaXMuT25Mb2FkU2V0QnRzKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBtX2N1cnJTdGF0ZTogUkVDT1JEX1ZPSUNFX1NUQVRFID0gUkVDT1JEX1ZPSUNFX1NUQVRFLlJFQURZO1xuICAgIHByaXZhdGUgbV9yZWNvcmRUaW1lOiBudW1iZXIgPSAwO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgbV9lZmZlY3RMaXN0OiBFZmZlY3RUeXBlW10gPSBbXG4gICAgICAgIHtuYW1lOiAn6LCD55qu54y0JywgbnVtU2NhbGU6IDAuNTV9LFxuICAgICAgICB7bmFtZTogJ+acuueBteWFlCcsIG51bVNjYWxlOiAwLjc1fSxcbiAgICAgICAge25hbWU6ICflpI3or7vmnLonLCBudW1TY2FsZTogMX0sXG4gICAgICAgIHtuYW1lOiAn5oao5oao6LGhJywgbnVtU2NhbGU6IDEuMjV9LFxuICAgICAgICB7bmFtZTogJ+iAgeaAqueJqScsIG51bVNjYWxlOiAxLjV9LFxuICAgIF07XG5cbiAgICBzdGFydCgpIHtcbiAgICAgICAgdGhpcy5tX2N1cnJTdGF0ZSA9IFJFQ09SRF9WT0lDRV9TVEFURS5SRUFEWTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG1fdGltZUJpbmQ6ICgpID0+IHZvaWQgPSBudWxsO1xuXG4gICAgZ2V0VGltZUZ1bmN0aW9uKCkge1xuICAgICAgICBpZiAodGhpcy5tX3RpbWVCaW5kID09IG51bGwpIHtcbiAgICAgICAgICAgIHRoaXMubV90aW1lQmluZCA9IHRoaXMuT25UaW1lci5iaW5kKHRoaXMpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLm1fdGltZUJpbmQ7XG4gICAgfVxuXG4gICAgT25UaW1lcigpIHtcbiAgICAgICAgdGhpcy5tX3JlY29yZFRpbWUrKztcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgT25CdG5TdGFydFJlY29yZFZvaWNlKCkge1xuICAgICAgICBpZiAodGhpcy5tX2N1cnJTdGF0ZSAhPSBSRUNPUkRfVk9JQ0VfU1RBVEUuTlVMTCAmJlxuICAgICAgICAgICAgdGhpcy5tX2N1cnJTdGF0ZSAhPSBSRUNPUkRfVk9JQ0VfU1RBVEUuUkVBRFkgJiZcbiAgICAgICAgICAgIHRoaXMubV9jdXJyU3RhdGUgIT0gUkVDT1JEX1ZPSUNFX1NUQVRFLk9WRVIpIHtcbiAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn6L+Y5LiN6IO95byA5aeL5b2V6Z+zJyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuU3RhcnRSZWNvcmRTb3VuZCgpO1xuICAgICAgICB0aGlzLm1fY3VyclN0YXRlID0gUkVDT1JEX1ZPSUNFX1NUQVRFLlJFQ09SRDtcbiAgICAgICAgdGhpcy5tX3JlY29yZFRpbWUgPSAwO1xuICAgICAgICB0aGlzLnNjaGVkdWxlKHRoaXMuZ2V0VGltZUZ1bmN0aW9uKCksIDEpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBPbkJ0blN0b3BSZWNvcmRWb2ljZSgpIHtcbiAgICAgICAgaWYgKHRoaXMubV9jdXJyU3RhdGUgIT0gUkVDT1JEX1ZPSUNFX1NUQVRFLlJFQ09SRCkge1xuICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KCfov5jmsqHmnInlvIDlp4vlvZXpn7MnKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5nZXRUaW1lRnVuY3Rpb24oKSk7XG4gICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLlN0b3BSZWNvcmRTb3VuZCgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm1fY3VyclN0YXRlID0gUkVDT1JEX1ZPSUNFX1NUQVRFLk9WRVI7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBPbkJ0bkV4aXQoKSB7XG4gICAgICAgIHRoaXMubm9kZS5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIE9uQnRuUGxheVNldE51bSgpIHtcbiAgICAgICAgdGhpcy5PbkJ0bkxpc3RFZmZlY3Qoe25hbWU6ICfmiYvliqjosIMnLCBudW1TY2FsZTogTnVtYmVyKHRoaXMuZWRpdElucHV0LnN0cmluZyl9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIE9uQnRuTGlzdEVmZmVjdChkYXRhOiBFZmZlY3RUeXBlKSB7XG4gICAgICAgIGlmICh0aGlzLm1fY3VyclN0YXRlICE9IFJFQ09SRF9WT0lDRV9TVEFURS5PVkVSKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5tX2N1cnJTdGF0ZSA9PSBSRUNPUkRfVk9JQ0VfU1RBVEUuUExBWSkge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn5q2j5Zyo5pKt5pS+5LitJyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn5rKh5pyJ5b2V6Z+z5pON5L2cJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5tX2N1cnJTdGF0ZSA9IFJFQ09SRF9WT0lDRV9TVEFURS5QTEFZO1xuICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5QbGF5TGFzdFJlY29yZFNvdW5kKGRhdGEubnVtU2NhbGUsICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMubV9jdXJyU3RhdGUgPSBSRUNPUkRfVk9JQ0VfU1RBVEUuT1ZFUjtcbiAgICAgICAgfSwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5tX2N1cnJTdGF0ZSA9IFJFQ09SRF9WT0lDRV9TVEFURS5PVkVSO1xuICAgICAgICB9KVxuICAgIH1cblxuICAgIHByaXZhdGUgT25Mb2FkU2V0QnRzKCkge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMubV9lZmZlY3RMaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBkYXRhID0gdGhpcy5tX2VmZmVjdExpc3RbaV07XG4gICAgICAgICAgICBsZXQgY3Vyck5vZGUgPSB0aGlzLmVmZmVjdEJ0Tm9kZTtcbiAgICAgICAgICAgIGlmIChpID4gMCkge1xuICAgICAgICAgICAgICAgIGN1cnJOb2RlID0gY2MuaW5zdGFudGlhdGUoY3Vyck5vZGUpO1xuICAgICAgICAgICAgICAgIHRoaXMuYnRMaXN0LmFkZENoaWxkKGN1cnJOb2RlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGxldCBjdXJyQnQgPSBjdXJyTm9kZS5nZXRDb21wb25lbnQoYnRCdXR0b24pO1xuICAgICAgICAgICAgY3VyckJ0LnNldEJ1dHRvblRleHQoZGF0YS5uYW1lKTtcbiAgICAgICAgICAgIGN1cnJOb2RlLm9mZignY2xpY2snKTtcbiAgICAgICAgICAgIGN1cnJOb2RlLm9uKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLk9uQnRuTGlzdEVmZmVjdChkYXRhKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIE9uVXBkYXRlU3RhdGUoKSB7XG4gICAgICAgIHN3aXRjaCAodGhpcy5tX2N1cnJTdGF0ZSkge1xuICAgICAgICAgICAgY2FzZSBSRUNPUkRfVk9JQ0VfU1RBVEUuTlVMTDoge1xuICAgICAgICAgICAgICAgIHRoaXMubGJTdGF0ZS5zdHJpbmcgPSAn562J5b6F5b2V6Z+zJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgUkVDT1JEX1ZPSUNFX1NUQVRFLlJFQURZOiB7XG4gICAgICAgICAgICAgICAgdGhpcy5sYlN0YXRlLnN0cmluZyA9ICfmkq3mlL7lrozmr5UnO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBSRUNPUkRfVk9JQ0VfU1RBVEUuUkVDT1JEOiB7XG4gICAgICAgICAgICAgICAgdGhpcy5sYlN0YXRlLnN0cmluZyA9IGDlvZXpn7PkuK06WyR7dGhpcy5tX3JlY29yZFRpbWV9c11gO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2FzZSBSRUNPUkRfVk9JQ0VfU1RBVEUuT1ZFUjoge1xuICAgICAgICAgICAgICAgIHRoaXMubGJTdGF0ZS5zdHJpbmcgPSBg5b2V6Z+z5a6M5q+VYDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgUkVDT1JEX1ZPSUNFX1NUQVRFLlBMQVk6IHtcbiAgICAgICAgICAgICAgICB0aGlzLmxiU3RhdGUuc3RyaW5nID0gYOato+WcqOaSreaUvmA7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGUoZHQpIHtcbiAgICAgICAgdGhpcy5PblVwZGF0ZVN0YXRlKCk7XG4gICAgfVxufVxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuIl19