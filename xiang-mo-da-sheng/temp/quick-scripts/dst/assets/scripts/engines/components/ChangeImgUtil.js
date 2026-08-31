
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/ChangeImgUtil.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'c397bMGjMJN+rsM7DvJxo1e', 'ChangeImgUtil');
// scripts/engines/components/ChangeImgUtil.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu;
var ChangeImgUtil = /** @class */ (function (_super) {
    __extends(ChangeImgUtil, _super);
    function ChangeImgUtil() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.sfs = [];
        _this.loop = false;
        _this.spriteComponent = null;
        _this.nowIdx = 0;
        _this.tiem = 0;
        _this.tiem2 = 0;
        _this.time = 0;
        return _this;
    }
    Object.defineProperty(ChangeImgUtil.prototype, "sprite", {
        get: function () {
            if (this.spriteComponent == null)
                this.sprite = this.node.getComponent(cc.Sprite);
            return this.spriteComponent;
        },
        set: function (sp) {
            this.spriteComponent = sp;
        },
        enumerable: false,
        configurable: true
    });
    ChangeImgUtil.prototype.changeImgById = function (idx) {
        if (!this.sprite) {
            this.sprite = this.node.getComponent(cc.Sprite);
        }
        if (!this.sprite) {
            cc.warn("current node can not find cc.Sprite!");
        }
        else {
            if (this.sfs[idx] == null) {
                console.warn("没有对应的图片，图片id:", idx);
            }
            this.sprite.spriteFrame = this.sfs[idx];
            this.nowIdx = idx;
        }
    };
    ChangeImgUtil.prototype.next = function () {
        this.nowIdx++;
        if (this.nowIdx > this.sfs.length - 1) {
            if (this.loop) {
                this.nowIdx = 0;
            }
            else {
                cc.warn("it's last one");
            }
        }
        else {
        }
        this.changeImgById(this.nowIdx);
    };
    ChangeImgUtil.prototype.last = function () {
        this.nowIdx--;
        if (this.nowIdx < 0) {
            if (this.loop) {
                this.nowIdx = this.sfs.length - 1;
            }
            else {
                cc.warn("it's first one");
            }
        }
        else {
        }
        this.changeImgById(this.nowIdx);
    };
    /**
     * 播放
     * @param sum 单位帧
     * @param time 暂停时间
     * */
    ChangeImgUtil.prototype.onPlay = function (sum, time) {
        this.onStop();
        this.tiem = 0;
        this.tiem2 = sum;
        this.time = time;
        this.schedule(this.onTime, sum * 0.033);
    };
    ChangeImgUtil.prototype.onTime = function () {
        this.tiem = this.tiem + this.tiem2 * 0.033;
        if (this.nowIdx >= this.sfs.length) {
            this.nowIdx = 0;
        }
        if (this.tiem >= this.time) {
            this.tiem = 0;
            this.nowIdx = 0;
            this.next();
        }
        else {
            this.next();
        }
    };
    /**暂停播放 */
    ChangeImgUtil.prototype.onStop = function () {
        this.unschedule(this.onTime);
    };
    __decorate([
        property([cc.SpriteFrame])
    ], ChangeImgUtil.prototype, "sfs", void 0);
    __decorate([
        property({ displayName: "是否循环" })
    ], ChangeImgUtil.prototype, "loop", void 0);
    ChangeImgUtil = __decorate([
        ccclass,
        menu("自定义组件/ChangeImgUtil")
    ], ChangeImgUtil);
    return ChangeImgUtil;
}(cc.Component));
exports.default = ChangeImgUtil;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcQ2hhbmdlSW1nVXRpbC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQThCLEVBQUUsQ0FBQyxVQUFVLEVBQXpDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBQSxFQUFFLElBQUksVUFBa0IsQ0FBQztBQUlsRDtJQUEyQyxpQ0FBWTtJQUF2RDtRQUFBLHFFQXNGQztRQXBGRyxTQUFHLEdBQXFCLEVBQUUsQ0FBQztRQUUzQixVQUFJLEdBQVksS0FBSyxDQUFDO1FBQ2QscUJBQWUsR0FBYyxJQUFJLENBQUE7UUFRekMsWUFBTSxHQUFXLENBQUMsQ0FBQztRQUNuQixVQUFJLEdBQVcsQ0FBQyxDQUFDO1FBQ2pCLFdBQUssR0FBVyxDQUFDLENBQUM7UUFDbEIsVUFBSSxHQUFXLENBQUMsQ0FBQzs7SUFzRXJCLENBQUM7SUFoRkcsc0JBQUksaUNBQU07YUFBVjtZQUNJLElBQUksSUFBSSxDQUFDLGVBQWUsSUFBSSxJQUFJO2dCQUFFLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1lBQ2xGLE9BQU8sSUFBSSxDQUFDLGVBQWUsQ0FBQTtRQUMvQixDQUFDO2FBQ0QsVUFBVyxFQUFhO1lBQ3BCLElBQUksQ0FBQyxlQUFlLEdBQUcsRUFBRSxDQUFBO1FBQzdCLENBQUM7OztPQUhBO0lBUUQscUNBQWEsR0FBYixVQUFjLEdBQVc7UUFDckIsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDZCxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztTQUNuRDtRQUNELElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFO1lBQ2QsRUFBRSxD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LE9BQU87UUFDUCxJQUFJLENBQUMscUJBQXFCLENBQUM7T0FDUCxhQUFhLENBc0ZqQztJQUFELG9CQUFDO0NBdEZELEFBc0ZDLENBdEYwQyxFQUFFLENBQUMsU0FBUyxHQXNGdEQ7a0JBdEZvQixhQUFhIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBtZW51KFwi6Ieq5a6a5LmJ57uE5Lu2L0NoYW5nZUltZ1V0aWxcIilcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENoYW5nZUltZ1V0aWwgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICAgIEBwcm9wZXJ0eShbY2MuU3ByaXRlRnJhbWVdKVxuICAgIHNmczogY2MuU3ByaXRlRnJhbWVbXSA9IFtdO1xuICAgIEBwcm9wZXJ0eSh7IGRpc3BsYXlOYW1lOiBcIuaYr+WQpuW+queOr1wiIH0pXG4gICAgbG9vcDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgc3ByaXRlQ29tcG9uZW50OiBjYy5TcHJpdGUgPSBudWxsXG4gICAgZ2V0IHNwcml0ZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuc3ByaXRlQ29tcG9uZW50ID09IG51bGwpIHRoaXMuc3ByaXRlID0gdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICByZXR1cm4gdGhpcy5zcHJpdGVDb21wb25lbnRcbiAgICB9XG4gICAgc2V0IHNwcml0ZShzcDogY2MuU3ByaXRlKSB7XG4gICAgICAgIHRoaXMuc3ByaXRlQ29tcG9uZW50ID0gc3BcbiAgICB9XG4gICAgbm93SWR4OiBudW1iZXIgPSAwO1xuICAgIHRpZW06IG51bWJlciA9IDA7XG4gICAgdGllbTI6IG51bWJlciA9IDA7XG4gICAgdGltZTogbnVtYmVyID0gMDtcbiAgICBjaGFuZ2VJbWdCeUlkKGlkeDogbnVtYmVyKSB7XG4gICAgICAgIGlmICghdGhpcy5zcHJpdGUpIHtcbiAgICAgICAgICAgIHRoaXMuc3ByaXRlID0gdGhpcy5ub2RlLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICB9XG4gICAgICAgIGlmICghdGhpcy5zcHJpdGUpIHtcbiAgICAgICAgICAgIGNjLndhcm4oXCJjdXJyZW50IG5vZGUgY2FuIG5vdCBmaW5kIGNjLlNwcml0ZSFcIik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZiAodGhpcy5zZnNbaWR4XSA9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS53YXJuKFwi5rKh5pyJ5a+55bqU55qE5Zu+54mH77yM5Zu+54mHaWQ6XCIsIGlkeClcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMuc3ByaXRlLnNwcml0ZUZyYW1lID0gdGhpcy5zZnNbaWR4XTtcbiAgICAgICAgICAgIHRoaXMubm93SWR4ID0gaWR4O1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgbmV4dCgpIHtcbiAgICAgICAgdGhpcy5ub3dJZHgrKztcbiAgICAgICAgaWYgKHRoaXMubm93SWR4ID4gdGhpcy5zZnMubGVuZ3RoLTEpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmxvb3ApIHtcbiAgICAgICAgICAgICAgICB0aGlzLm5vd0lkeCA9IDA7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGNjLndhcm4oXCJpdCdzIGxhc3Qgb25lXCIpXG4gICAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jaGFuZ2VJbWdCeUlkKHRoaXMubm93SWR4KTtcbiAgICB9XG5cbiAgICBsYXN0KCkge1xuICAgICAgICB0aGlzLm5vd0lkeC0tO1xuICAgICAgICBpZiAodGhpcy5ub3dJZHggPCAwKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5sb29wKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5ub3dJZHggPSB0aGlzLnNmcy5sZW5ndGggLSAxO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjYy53YXJuKFwiaXQncyBmaXJzdCBvbmVcIilcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNoYW5nZUltZ0J5SWQodGhpcy5ub3dJZHgpO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiDmkq3mlL5cbiAgICAgKiBAcGFyYW0gc3VtIOWNleS9jeW4pyBcbiAgICAgKiBAcGFyYW0gdGltZSDmmoLlgZzml7bpl7RcbiAgICAgKiAqL1xuICAgIG9uUGxheShzdW06IG51bWJlciwgdGltZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMub25TdG9wKCk7XG4gICAgICAgIHRoaXMudGllbSA9IDA7XG4gICAgICAgIHRoaXMudGllbTIgPSBzdW1cbiAgICAgICAgdGhpcy50aW1lID0gdGltZTtcbiAgICAgICAgdGhpcy5zY2hlZHVsZSh0aGlzLm9uVGltZSwgc3VtICogMC4wMzMpXG4gICAgfVxuICAgIG9uVGltZSgpIHtcbiAgICAgICAgdGhpcy50aWVtID0gdGhpcy50aWVtICsgdGhpcy50aWVtMiAqIDAuMDMzXG4gICAgICAgIGlmICh0aGlzLm5vd0lkeCA+PSB0aGlzLnNmcy5sZW5ndGgpIHtcbiAgICAgICAgICAgIHRoaXMubm93SWR4ID0gMDtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy50aWVtID49IHRoaXMudGltZSkge1xuICAgICAgICAgICAgdGhpcy50aWVtID0gMDtcbiAgICAgICAgICAgIHRoaXMubm93SWR4ID0gMDtcbiAgICAgICAgICAgIHRoaXMubmV4dCgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5uZXh0KCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgLyoq5pqC5YGc5pKt5pS+ICovXG4gICAgb25TdG9wKCkge1xuICAgICAgICB0aGlzLnVuc2NoZWR1bGUodGhpcy5vblRpbWUpO1xuICAgIH1cbn1cbiJdfQ==