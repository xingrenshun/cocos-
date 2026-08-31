
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/comSpSkeleton.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '97b4cTo/t5GWZP8dO+4HhIG', 'comSpSkeleton');
// scripts/engines/components/comSpSkeleton.ts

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
var _a = cc._decorator, menu = _a.menu, ccclass = _a.ccclass;
var comSpSkeleton = /** @class */ (function (_super) {
    __extends(comSpSkeleton, _super);
    function comSpSkeleton() {
        var _this = _super.call(this) || this;
        //回调监听次数
        _this.m_completeCount = 0;
        //回调函数
        _this.m_completeCallback = null;
        //事件回调
        _this.m_trackEntryEventCallback = null;
        //事件回调监听几欠
        _this.m_trackEventCount = 0;
        //当前皮肤
        _this.m_currSkinName = null;
        return _this;
    }
    comSpSkeleton.prototype.start = function () {
        this.m_currSkinName = this.defaultSkin;
    };
    /**
     * 播放动画
     * @param animationName 动画名称
     */
    comSpSkeleton.prototype.playAnimation = function (animationName) {
        var _this = this;
        this.m_completeCount = 0;
        this.m_completeCallback = null;
        this.m_trackEventCount = 0;
        this.m_trackEntryEventCallback = null;
        //
        var then = {
            onComplete: function (callCount, callFunc) {
                _this.m_completeCount = callCount;
                _this.m_completeCallback = callFunc;
                return then;
            },
            onEvent: function (callCount, callFunc) {
                _this.m_trackEventCount = callCount;
                _this.m_trackEntryEventCallback = callFunc;
                return then;
            },
            start: function (loop) {
                //先监听回调
                _this.setCompleteListener(_this.onPlayAnimationOver.bind(_this));
                //
                var track = _this.setAnimation(0, animationName, loop);
                //事件监听
                _this.setEventListener(_this.onPlayEvent.bind(_this));
                // this.setTrackEventListener(track, this.onPlayEvent.bind(this));
                //
                return then;
            },
        };
        //
        return then;
    };
    comSpSkeleton.prototype.getCurrAnimation = function () {
        return this.getCurrent(0).animation;
    };
    //获取当前动作需要时间
    comSpSkeleton.prototype.getCurrAnimationEndTime = function () {
        if (this.getCurrAnimation()) {
            return this.getCurrAnimation().duration;
        }
    };
    //获取当前动作名称
    comSpSkeleton.prototype.getCurrAnimationName = function () {
        if (this.getCurrAnimation()) {
            return this.getCurrAnimation().name;
        }
    };
    //获取当前播放时间
    comSpSkeleton.prototype.getCurrAnimationPlayTime = function () {
        return this.getCurrent(0).trackTime;
    };
    //设置当前播放时间
    comSpSkeleton.prototype.setCurrAnimationPlayTime = function (time) {
        this.getCurrent(0).trackTime = time;
    };
    /**
     * 切换插槽附件
     * @param srcSlotName 源插槽
     * @param deskSlotName 目标插槽
     * @param srcSkeleton 源骨骼 默认为自身
     * @param srcSkin 源皮肤 默认为空 srcSkeleton与srcSkin不能同时缺省
     */
    comSpSkeleton.prototype.replaceTheSlot = function (srcSlotName, deskSlotName, srcSkeleton, srcSkin) {
        if (!srcSkeleton && !srcSkin) {
            console.error('#1171033 参数3、4不能同时为空');
            return;
        }
        var src = srcSkeleton || this;
        var meSlot = this.findSlot(deskSlotName);
        //
        var lastSrcSkin = src.getCurrSkinName();
        //
        if (srcSkin) {
            src.setSkin(srcSkin);
        }
        //
        var srcSlot = src.findSlot(srcSlotName);
        var srcAttachment = srcSlot.getAttachment();
        //
        src.setSkin(lastSrcSkin);
        meSlot.setAttachment(srcAttachment);
    };
    comSpSkeleton.prototype.setSkin = function (skinName) {
        _super.prototype.setSkin.call(this, skinName);
        this.m_currSkinName = skinName;
    };
    comSpSkeleton.prototype.getCurrSkinName = function () {
        return this.m_currSkinName;
    };
    comSpSkeleton.prototype.onPlayAnimationOver = function () {
        //有回调并且还有次数
        if (this.m_completeCallback && this.m_completeCount != 0) {
            this.m_completeCallback();
            this.m_completeCount--;
        }
        //事件回调也在播放一次时计数
        if (this.m_trackEntryEventCallback && this.m_trackEventCount != 0) {
            this.m_trackEventCount--;
        }
    };
    comSpSkeleton.prototype.onPlayEvent = function (trackEntry, event) {
        //
        if (this.m_trackEntryEventCallback && this.m_trackEventCount != 0) {
            this.m_trackEntryEventCallback(trackEntry, event);
        }
    };
    comSpSkeleton = __decorate([
        ccclass,
        menu('框架组件/骨骼动画')
    ], comSpSkeleton);
    return comSpSkeleton;
}(sp.Skeleton));
exports.default = comSpSkeleton;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcY29tU3BTa2VsZXRvbi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQWtCLEVBQUUsQ0FBQyxVQUFVLEVBQTlCLElBQUksVUFBQSxFQUFFLE9BQU8sYUFBaUIsQ0FBQztBQW9CdEM7SUFBMkMsaUNBQVc7SUFFbEQ7UUFBQSxZQUNJLGlCQUFPLFNBQ1Y7UUFFRCxRQUFRO1FBQ0EscUJBQWUsR0FBVyxDQUFDLENBQUM7UUFDcEMsTUFBTTtRQUNFLHdCQUFrQixHQUFlLElBQUksQ0FBQztRQUM5QyxNQUFNO1FBQ0UsK0JBQXlCLEdBQXFFLElBQUksQ0FBQztRQUMzRyxVQUFVO1FBQ0YsdUJBQWlCLEdBQVcsQ0FBQyxDQUFDO1FBQ3RDLE1BQU07UUFDRSxvQkFBYyxHQUFXLElBQUksQ0FBQzs7SUFYdEMsQ0FBQztJQWFTLDZCQUFLLEdBQWY7UUFDSSxJQUFJLENBQUMsY0FBYyxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUM7SUFDM0MsQ0FBQztJQUVEOzs7T0FHRztJQUNILHFDQUFhLEdBQWIsVUFBYyxhQUFxQjtRQUFuQyxpQkFnQ0M7UUEvQkcsSUFBSSxDQUFDLGVBQWUsR0FBRyxDQUFDLENBQUM7UUFDekIsSUFBSSxDQUFDLGtCQUFrQixHQUFHLElBQUksQ0FBQztRQUMvQixJQUFJLENBQUMsaUJBQWlCLEdBQUcsQ0FBQyxDQUFDO1FBQzNCLElBQUksQ0FBQyx5QkFBeUIsR0FBRyxJQUFJLENBQUM7UUFDdEMsRUFBRTtRQUNGLElBQUksSUFBSSxHQUFzQjtZQUMxQixVQUFVLEVBQUUsVUFBQyxTQUFTLEVBQUUsUUFBUTtnQkFDNUIsS0FBSSxDQUFDLGVBQWUsR0FBRyxTQUFTLENBQUM7Z0JBQ2pDLEtBQUksQ0FBQyxrQkFBa0IsR0FBRyxRQUFRLENBQUM7Z0JBQ25DLE9BQU8sSUFBSSxDQUFDO1lBQ2hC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Y0FBYyxHQUFHLFFBQVEsQ0FBQztJQUNuQyxDQUFDO0lBRUQsdUNBQWUsR0FBZjtRQUNJLE9BQU8sSUFBSSxDQUFDLGNBQWMsQ0FBQztJQUMvQixDQUFDO0lBRU8sMkNBQW1CLEdBQTNCO1FBQ0ksV0FBVztRQUNYLElBQUksSUFBSSxDQUFDLGtCQUFrQixJQUFJLElBQUksQ0FBQyxlQUFlLElBQUksQ0FBQyxFQUFFO1lBQ3RELElBQUksQ0FBQyxrQkFBa0IsRUFBRSxDQUFDO1lBQzFCLElBQUksQ0FBQyxlQUFlLEVBQUUsQ0FBQztTQUMxQjtRQUNELGVBQWU7UUFDZixJQUFJLElBQUksQ0FBQyx5QkFBeUIsSUFBSSxJQUFJLENBQUMsaUJBQWlCLElBQUksQ0FBQyxFQUFFO1lBQy9ELElBQUksQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO1NBQzVCO0lBQ0wsQ0FBQztJQUVPLG1DQUFXLEdBQW5CLFVBQW9CLFVBQStCLEVBQUUsS0FBcUI7UUFDdEUsRUFBRTtRQUNGLElBQUksSUFBSSxDQUFDLHlCQUF5QixJQUFJLElBQUksQ0FBQyxpQkFBaUIsSUFBSSxDQUFDLEVBQUU7WUFDL0QsSUFBSSxDQUFDLHlCQUF5QixDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUMsQ0FBQztTQUNyRDtJQUNMLENBQUM7SUE3SWdCLGFBQWE7UUFGakMsT0FBTztRQUNQLElBQUksQ0FBQyxXQUFXLENBQUM7T0FDRyxhQUFhLENBOElqQztJQUFELG9CQUFDO0NBOUlELEFBOElDLENBOUkwQyxFQUFFLENBQUMsUUFBUSxHQThJckQ7a0JBOUlvQixhQUFhIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3Qge21lbnUsIGNjY2xhc3N9ID0gY2MuX2RlY29yYXRvcjtcblxuLy/pk77lvI/lj4LmlbBcbmV4cG9ydCBpbnRlcmZhY2UgUGxheUFuaW1hdGlvblRoZW4ge1xuICAgIC8v5omn6KGMXG4gICAgc3RhcnQ6IChsb29wOiBib29sZWFuKSA9PiBQbGF5QW5pbWF0aW9uVGhlbjtcbiAgICAvL+WujOaIkOWbnuiwg1xuICAgIG9uQ29tcGxldGU6IChcbiAgICAgICAgY2FsbENvdW50OiBudW1iZXIsXG4gICAgICAgIGNhbGxGdW5jOiAoKSA9PiB2b2lkXG4gICAgKSA9PiBQbGF5QW5pbWF0aW9uVGhlbixcbiAgICAvL+W4p+S6i+S7tuWbnuiwg1xuICAgIG9uRXZlbnQ6IChcbiAgICAgICAgY2FsbENvdW50OiBudW1iZXIsXG4gICAgICAgIGNhbGxGdW5jOiAodHJhY2tFbnRyeTogc3Auc3BpbmUuVHJhY2tFbnRyeSwgZXZlbnQ6IHNwLnNwaW5lLkV2ZW50KSA9PiB2b2lkXG4gICAgKSA9PiBQbGF5QW5pbWF0aW9uVGhlbjtcbn1cblxuQGNjY2xhc3NcbkBtZW51KCfmoYbmnrbnu4Tku7Yv6aqo6aq85Yqo55S7JylcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIGNvbVNwU2tlbGV0b24gZXh0ZW5kcyBzcC5Ta2VsZXRvbiB7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgc3VwZXIoKTtcbiAgICB9XG5cbiAgICAvL+Wbnuiwg+ebkeWQrOasoeaVsFxuICAgIHByaXZhdGUgbV9jb21wbGV0ZUNvdW50OiBudW1iZXIgPSAwO1xuICAgIC8v5Zue6LCD5Ye95pWwXG4gICAgcHJpdmF0ZSBtX2NvbXBsZXRlQ2FsbGJhY2s6ICgpID0+IHZvaWQgPSBudWxsO1xuICAgIC8v5LqL5Lu25Zue6LCDXG4gICAgcHJpdmF0ZSBtX3RyYWNrRW50cnlFdmVudENhbGxiYWNrOiAodHJhY2tFbnRyeTogc3Auc3BpbmUuVHJhY2tFbnRyeSwgZXZlbnQ6IHNwLnNwaW5lLkV2ZW50KSA9PiB2b2lkID0gbnVsbDtcbiAgICAvL+S6i+S7tuWbnuiwg+ebkeWQrOWHoOasoFxuICAgIHByaXZhdGUgbV90cmFja0V2ZW50Q291bnQ6IG51bWJlciA9IDA7XG4gICAgLy/lvZPliY3nmq7ogqRcbiAgICBwcml2YXRlIG1fY3VyclNraW5OYW1lOiBzdHJpbmcgPSBudWxsO1xuXG4gICAgcHJvdGVjdGVkIHN0YXJ0KCkge1xuICAgICAgICB0aGlzLm1fY3VyclNraW5OYW1lID0gdGhpcy5kZWZhdWx0U2tpbjtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDmkq3mlL7liqjnlLtcbiAgICAgKiBAcGFyYW0gYW5pbWF0aW9uTmFtZSDliqjnlLvlkI3np7BcbiAgICAgKi9cbiAgICBwbGF5QW5pbWF0aW9uKGFuaW1hdGlvbk5hbWU6IHN0cmluZyk6IFBsYXlBbmltYXRpb25UaGVuIHtcbiAgICAgICAgdGhpcy5tX2NvbXBsZXRlQ291bnQgPSAwO1xuICAgICAgICB0aGlzLm1fY29tcGxldGVDYWxsYmFjayA9IG51bGw7XG4gICAgICAgIHRoaXMubV90cmFja0V2ZW50Q291bnQgPSAwO1xuICAgICAgICB0aGlzLm1fdHJhY2tFbnRyeUV2ZW50Q2FsbGJhY2sgPSBudWxsO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgdGhlbjogUGxheUFuaW1hdGlvblRoZW4gPSB7XG4gICAgICAgICAgICBvbkNvbXBsZXRlOiAoY2FsbENvdW50LCBjYWxsRnVuYykgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMubV9jb21wbGV0ZUNvdW50ID0gY2FsbENvdW50O1xuICAgICAgICAgICAgICAgIHRoaXMubV9jb21wbGV0ZUNhbGxiYWNrID0gY2FsbEZ1bmM7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRoZW47XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgb25FdmVudDogKGNhbGxDb3VudCwgY2FsbEZ1bmMpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLm1fdHJhY2tFdmVudENvdW50ID0gY2FsbENvdW50O1xuICAgICAgICAgICAgICAgIHRoaXMubV90cmFja0VudHJ5RXZlbnRDYWxsYmFjayA9IGNhbGxGdW5jO1xuICAgICAgICAgICAgICAgIHJldHVybiB0aGVuO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHN0YXJ0OiAobG9vcCkgPT4ge1xuICAgICAgICAgICAgICAgIC8v5YWI55uR5ZCs5Zue6LCDXG4gICAgICAgICAgICAgICAgdGhpcy5zZXRDb21wbGV0ZUxpc3RlbmVyKHRoaXMub25QbGF5QW5pbWF0aW9uT3Zlci5iaW5kKHRoaXMpKTtcbiAgICAgICAgICAgICAgICAvL1xuICAgICAgICAgICAgICAgIGxldCB0cmFjayA9IHRoaXMuc2V0QW5pbWF0aW9uKDAsIGFuaW1hdGlvbk5hbWUsIGxvb3ApO1xuICAgICAgICAgICAgICAgIC8v5LqL5Lu255uR5ZCsXG4gICAgICAgICAgICAgICAgdGhpcy5zZXRFdmVudExpc3RlbmVyKHRoaXMub25QbGF5RXZlbnQuYmluZCh0aGlzKSk7XG4gICAgICAgICAgICAgICAgLy8gdGhpcy5zZXRUcmFja0V2ZW50TGlzdGVuZXIodHJhY2ssIHRoaXMub25QbGF5RXZlbnQuYmluZCh0aGlzKSk7XG4gICAgICAgICAgICAgICAgLy9cbiAgICAgICAgICAgICAgICByZXR1cm4gdGhlbjtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH07XG5cbiAgICAgICAgLy9cbiAgICAgICAgcmV0dXJuIHRoZW47XG4gICAgfVxuXG4gICAgZ2V0Q3VyckFuaW1hdGlvbigpOiBzcC5zcGluZS5BbmltYXRpb24ge1xuICAgICAgICByZXR1cm4gdGhpcy5nZXRDdXJyZW50KDApLmFuaW1hdGlvbjtcbiAgICB9XG5cbiAgICAvL+iOt+WPluW9k+WJjeWKqOS9nOmcgOimgeaXtumXtFxuICAgIGdldEN1cnJBbmltYXRpb25FbmRUaW1lKCk6IG51bWJlciB7XG4gICAgICAgIGlmICh0aGlzLmdldEN1cnJBbmltYXRpb24oKSkge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuZ2V0Q3VyckFuaW1hdGlvbigpLmR1cmF0aW9uO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy/ojrflj5blvZPliY3liqjkvZzlkI3np7BcbiAgICBnZXRDdXJyQW5pbWF0aW9uTmFtZSgpOiBzdHJpbmcge1xuICAgICAgICBpZiAodGhpcy5nZXRDdXJyQW5pbWF0aW9uKCkpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLmdldEN1cnJBbmltYXRpb24oKS5uYW1lO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLy/ojrflj5blvZPliY3mkq3mlL7ml7bpl7RcbiAgICBnZXRDdXJyQW5pbWF0aW9uUGxheVRpbWUoKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuZ2V0Q3VycmVudCgwKS50cmFja1RpbWU7XG4gICAgfVxuXG4gICAgLy/orr7nva7lvZPliY3mkq3mlL7ml7bpl7RcbiAgICBzZXRDdXJyQW5pbWF0aW9uUGxheVRpbWUodGltZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuZ2V0Q3VycmVudCgwKS50cmFja1RpbWUgPSB0aW1lO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOWIh+aNouaPkuanvemZhOS7tlxuICAgICAqIEBwYXJhbSBzcmNTbG90TmFtZSDmupDmj5Lmp71cbiAgICAgKiBAcGFyYW0gZGVza1Nsb3ROYW1lIOebruagh+aPkuanvVxuICAgICAqIEBwYXJhbSBzcmNTa2VsZXRvbiDmupDpqqjpqrwg6buY6K6k5Li66Ieq6LqrXG4gICAgICogQHBhcmFtIHNyY1NraW4g5rqQ55qu6IKkIOm7mOiupOS4uuepuiBzcmNTa2VsZXRvbuS4jnNyY1NraW7kuI3og73lkIzml7bnvLrnnIFcbiAgICAgKi9cbiAgICByZXBsYWNlVGhlU2xvdChzcmNTbG90TmFtZTogc3RyaW5nLCBkZXNrU2xvdE5hbWU6IHN0cmluZywgc3JjU2tlbGV0b24/OiBjb21TcFNrZWxldG9uLCBzcmNTa2luPzogc3RyaW5nKSB7XG4gICAgICAgIGlmICghc3JjU2tlbGV0b24gJiYgIXNyY1NraW4pIHtcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJyMxMTcxMDMzIOWPguaVsDPjgIE05LiN6IO95ZCM5pe25Li656m6Jyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHNyYyA9IHNyY1NrZWxldG9uIHx8IHRoaXM7XG4gICAgICAgIGxldCBtZVNsb3QgPSB0aGlzLmZpbmRTbG90KGRlc2tTbG90TmFtZSk7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBsYXN0U3JjU2tpbiA9IHNyYy5nZXRDdXJyU2tpbk5hbWUoKTtcbiAgICAgICAgLy9cbiAgICAgICAgaWYgKHNyY1NraW4pIHtcbiAgICAgICAgICAgIHNyYy5zZXRTa2luKHNyY1NraW4pO1xuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBzcmNTbG90ID0gc3JjLmZpbmRTbG90KHNyY1Nsb3ROYW1lKTtcbiAgICAgICAgbGV0IHNyY0F0dGFjaG1lbnQgPSBzcmNTbG90LmdldEF0dGFjaG1lbnQoKTtcbiAgICAgICAgLy9cbiAgICAgICAgc3JjLnNldFNraW4obGFzdFNyY1NraW4pO1xuICAgICAgICBtZVNsb3Quc2V0QXR0YWNobWVudChzcmNBdHRhY2htZW50KTtcbiAgICB9XG5cbiAgICBzZXRTa2luKHNraW5OYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgICAgICAgc3VwZXIuc2V0U2tpbihza2luTmFtZSk7XG4gICAgICAgIHRoaXMubV9jdXJyU2tpbk5hbWUgPSBza2luTmFtZTtcbiAgICB9XG5cbiAgICBnZXRDdXJyU2tpbk5hbWUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1fY3VyclNraW5OYW1lO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25QbGF5QW5pbWF0aW9uT3ZlcigpIHtcbiAgICAgICAgLy/mnInlm57osIPlubbkuJTov5jmnInmrKHmlbBcbiAgICAgICAgaWYgKHRoaXMubV9jb21wbGV0ZUNhbGxiYWNrICYmIHRoaXMubV9jb21wbGV0ZUNvdW50ICE9IDApIHtcbiAgICAgICAgICAgIHRoaXMubV9jb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgICAgICAgICB0aGlzLm1fY29tcGxldGVDb3VudC0tO1xuICAgICAgICB9XG4gICAgICAgIC8v5LqL5Lu25Zue6LCD5Lmf5Zyo5pKt5pS+5LiA5qyh5pe26K6h5pWwXG4gICAgICAgIGlmICh0aGlzLm1fdHJhY2tFbnRyeUV2ZW50Q2FsbGJhY2sgJiYgdGhpcy5tX3RyYWNrRXZlbnRDb3VudCAhPSAwKSB7XG4gICAgICAgICAgICB0aGlzLm1fdHJhY2tFdmVudENvdW50LS07XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIG9uUGxheUV2ZW50KHRyYWNrRW50cnk6IHNwLnNwaW5lLlRyYWNrRW50cnksIGV2ZW50OiBzcC5zcGluZS5FdmVudCkge1xuICAgICAgICAvL1xuICAgICAgICBpZiAodGhpcy5tX3RyYWNrRW50cnlFdmVudENhbGxiYWNrICYmIHRoaXMubV90cmFja0V2ZW50Q291bnQgIT0gMCkge1xuICAgICAgICAgICAgdGhpcy5tX3RyYWNrRW50cnlFdmVudENhbGxiYWNrKHRyYWNrRW50cnksIGV2ZW50KTtcbiAgICAgICAgfVxuICAgIH1cbn0iXX0=