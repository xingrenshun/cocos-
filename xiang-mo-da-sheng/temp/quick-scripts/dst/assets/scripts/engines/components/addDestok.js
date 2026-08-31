
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/components/addDestok.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd8293B5ciNMf61djWZgvP0z', 'addDestok');
// scripts/engines/components/addDestok.ts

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
var MainRoot_1 = require("../../Game/MainRoot");
var gameEngine_1 = require("../gameEngine");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
/**添加快捷方式 桌面 */
var addDestok = /** @class */ (function (_super) {
    __extends(addDestok, _super);
    function addDestok() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.ShortcutBtn = null;
        _this.arrowNode = null;
        _this.FirstKey = "get-First-Add";
        /**最后一次进入的日期 日 */
        _this.TimeDay = "get-End-timeDay";
        _this.tt = null;
        return _this;
        // update (dt) {}
    }
    addDestok.prototype.arrowAni = function () {
        var tween = cc.tween(this.arrowNode).by(1, { y: 20 }).by(1, { y: -20 });
        cc.tween(this.arrowNode).repeatForever(tween).start();
    };
    addDestok.prototype.hideArrow = function () {
        this.arrowNode.active = false;
    };
    addDestok.prototype.onLoad = function () {
        this.tt = window['tt'];
        this.ShortcutBtn.on(cc.Node.EventType.TOUCH_END, this.onBtnMe, this);
        var that = this;
        console.info("添加快捷方式 onBtnMe", this.tt);
        this.arrowAni();
        this.hideArrow();
        if (this.tt) {
            //字节跳动 字节跳动lite 和西瓜拒审 关闭
            if (!MainRoot_1.default.isShortcutOpen()) {
                this.node.active = false;
                this.hideArrow();
                return;
            }
            this.tt.onShow(function (res) {
                console.log("启动参数如下：", res);
                console.log("启动参数如下：", res.query);
                console.log("来源信息如下：", res.refererInfo);
            });
            this.check();
            this.tt.checkShortcut({
                success: function (res) {
                    console.info("success快捷方式", res);
                    if (res.status.exist) {
                        that.node.active = false;
                        console.info("success快捷方式存在");
                    }
                    else {
                        console.info("success快捷方式不存在");
                    }
                    //获取快捷方式是否存在 res.status.exist
                },
                fail: function (res) {
                    console.info("fail快捷方式检查onLoad", res.errMsg);
                }
            });
        }
        else {
            // this.node.active = false
        }
    };
    addDestok.prototype.onBtnMe = function () {
        console.info("添加快捷方式 onBtnMe");
        // O1HD.getModules().uiControlModule.showMessageBox("添加失败");
        var self = this;
        if (this.tt) {
            console.info("添加快捷方式");
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().reportAnalytics('addDestok', { addDestok: "主界面点击添加桌面" });
            this.tt.addShortcut({
                success: function (res) {
                    self.node.active = false;
                    self.hideArrow();
                    var key = gameEngine_1.default.getServices().localStorageSrv.getStorage(self.FirstKey);
                    if (key && Number(key) == 1) {
                        console.info("已经添加过快捷方式");
                    }
                    else {
                        console.info("添加快捷方式成功");
                        self.addRewarded();
                        gameEngine_1.default.getServices().localStorageSrv.setStorage(self.FirstKey, 1);
                        gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().reportAnalytics('addDestok', { addDestok: "主界面点击添加桌面成功" });
                    }
                },
                fail: function (res) {
                    console.info("添加快捷方式失败", res);
                    gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().reportAnalytics('addDestok', { addDestok: "主界面点击添加桌面失败" });
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox("添加失败");
                }
            });
        }
        else {
            this.addRewarded();
            gameEngine_1.default.getServices().localStorageSrv.setStorage(self.FirstKey, 1);
        }
    };
    addDestok.prototype.start = function () {
        //弹窗出来的 添加 打点一次  
    };
    //从桌面进打点        
    addDestok.prototype.check = function () {
        //刷新时间 为0点
        var options = this.tt.getLaunchOptionsSync();
        console.info("checkoptions", options);
        if (options.scene == "021020") //抖音桌面图标
         {
            console.info("check");
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().reportAnalytics('addDestok', { addDestok: "抖音桌面进入" });
            var curTime = new Date().getDate();
            console.info("checkcurTime", curTime);
            var key = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.TimeDay);
            if (key) { //
                if (Number(key) == curTime) { //当天重复进 不给奖励
                    console.info("checkcurTime 不给奖励", curTime);
                }
                else { //刷新  给奖励
                    console.info("checkcurTime 给奖励", curTime);
                    this.addRewarded();
                    gameEngine_1.default.getServices().localStorageSrv.setStorage(this.TimeDay, curTime);
                }
            }
            else { //第一次进  给奖励
                console.info("checkcurTime  第一次进给奖励", curTime);
                this.addRewarded();
                gameEngine_1.default.getServices().localStorageSrv.setStorage(this.TimeDay, curTime);
            }
        }
    };
    addDestok.prototype.addRewarded = function () {
        // services().userSrv.addPowerOfVideo();
        // O1HD.getServices().userSrv.setCoins(1,true);
        // modules().uiControlModule.showGetRewarded(REWARD_TYPE.COIN,1,"恭喜");
    };
    __decorate([
        property({ type: cc.Node, displayName: "快捷方式按钮" })
    ], addDestok.prototype, "ShortcutBtn", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "箭头节点" })
    ], addDestok.prototype, "arrowNode", void 0);
    addDestok = __decorate([
        ccclass
    ], addDestok);
    return addDestok;
}(cc.Component));
exports.default = addDestok;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29tcG9uZW50c1xcYWRkRGVzdG9rLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLGdEQUEyQztBQUUzQyw0Q0FBd0Q7QUFHbEQsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFFMUMsZUFBZTtBQUVmO0lBQXVDLDZCQUFZO0lBQW5EO1FBQUEscUVBNEpDO1FBekpXLGlCQUFXLEdBQVMsSUFBSSxDQUFDO1FBR2pDLGVBQVMsR0FBVyxJQUFJLENBQUM7UUFFUCxjQUFRLEdBQVEsZUFBZSxDQUFDO1FBRWxELGlCQUFpQjtRQUNDLGFBQU8sR0FBUSxpQkFBaUIsQ0FBQztRQUUzQyxRQUFFLEdBQVEsSUFBSSxDQUFBOztRQThJdEIsaUJBQWlCO0lBQ3JCLENBQUM7SUE3SUcsNEJBQVEsR0FBUjtRQUNJLElBQUksS0FBSyxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUMsRUFBQyxDQUFDLEVBQUMsRUFBRSxFQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFDLEVBQUMsQ0FBQyxFQUFDLENBQUMsRUFBRSxFQUFDLENBQUMsQ0FBQztRQUNoRSxFQUFFLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUM7SUFDMUQsQ0FBQztJQUVELDZCQUFTLEdBQVQ7UUFDSSxJQUFJLENBQUMsU0FBUyxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUM7SUFDbEMsQ0FBQztJQUVELDBCQUFNLEdBQU47UUFDSSxJQUFJLENBQUMsRUFBRSxHQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQTtRQUNyQixJQUFJLENBQUMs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Q0FBQyxXQUFXLEVBQUUsQ0FBQyxlQUFlLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUMsT0FBTyxDQUFDLENBQUM7YUFDdkU7U0FDSjtJQUNMLENBQUM7SUFFRCwrQkFBVyxHQUFYO1FBQ0ksd0NBQXdDO1FBQ3hDLCtDQUErQztRQUMvQyxzRUFBc0U7SUFDMUUsQ0FBQztJQXBKRDtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLFdBQVcsRUFBQyxRQUFRLEVBQUMsQ0FBQztrREFDYjtJQUdqQztRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsSUFBSSxFQUFDLE9BQU8sRUFBQyxNQUFNLEVBQUMsQ0FBQztnREFDZjtJQU5SLFNBQVM7UUFEN0IsT0FBTztPQUNhLFNBQVMsQ0E0SjdCO0lBQUQsZ0JBQUM7Q0E1SkQsQUE0SkMsQ0E1SnNDLEVBQUUsQ0FBQyxTQUFTLEdBNEpsRDtrQkE1Sm9CLFNBQVMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uLy4uL0dhbWUvTWFpblJvb3RcIjtcbmltcG9ydCBnYW1lQ29uZmlnIGZyb20gXCIuLi9jb25maWdzL2dhbWVDb25maWdcIjtcbmltcG9ydCBPMUhELCB7IG1vZHVsZXMsIHNlcnZpY2VzIH0gZnJvbSBcIi4uL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IFJFV0FSRF9UWVBFIH0gZnJvbSBcIi4uL3NlcnZpY2VzL3VzZXJDb250ZW50L3VzZXJJbnRlcmZhY2VcIjtcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbi8qKua3u+WKoOW/q+aNt+aWueW8jyDmoYzpnaIgKi9cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBhZGREZXN0b2sgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHt0eXBlOmNjLk5vZGUsZGlzcGxheU5hbWU6XCLlv6vmjbfmlrnlvI/mjInpkq5cIn0pXG4gICAgcHJpdmF0ZSBTaG9ydGN1dEJ0bjpjYy5Ob2RlPW51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwi566t5aS06IqC54K5XCJ9KVxuICAgIGFycm93Tm9kZTpjYy5Ob2RlID0gbnVsbDtcblxuICAgIHByaXZhdGUgcmVhZG9ubHkgIEZpcnN0S2V5OnN0cmluZz1cImdldC1GaXJzdC1BZGRcIjtcblxuICAgIC8qKuacgOWQjuS4gOasoei/m+WFpeeahOaXpeacnyDml6UgKi9cbiAgICBwcml2YXRlIHJlYWRvbmx5ICBUaW1lRGF5OnN0cmluZz1cImdldC1FbmQtdGltZURheVwiO1xuXG4gICAgcHJpdmF0ZSB0dCA6YW55ID0gbnVsbFxuXG4gICAgYXJyb3dBbmkoKXtcbiAgICAgICAgbGV0IHR3ZWVuID0gY2MudHdlZW4odGhpcy5hcnJvd05vZGUpLmJ5KDEse3k6MjB9KS5ieSgxLHt5Oi0yMH0pO1xuICAgICAgICBjYy50d2Vlbih0aGlzLmFycm93Tm9kZSkucmVwZWF0Rm9yZXZlcih0d2Vlbikuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBoaWRlQXJyb3coKXtcbiAgICAgICAgdGhpcy5hcnJvd05vZGUuYWN0aXZlID0gZmFsc2U7XG4gICAgfVxuXG4gICAgb25Mb2FkICgpIHtcbiAgICAgICAgdGhpcy50dCA9d2luZG93Wyd0dCddXG4gICAgICAgIHRoaXMuU2hvcnRjdXRCdG4ub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELHRoaXMub25CdG5NZSx0aGlzKVxuICAgICAgICBsZXQgdGhhdCA9IHRoaXNcbiAgICAgICAgY29uc29sZS5pbmZvKFwi5re75Yqg5b+r5o235pa55byPIG9uQnRuTWVcIiwgdGhpcy50dClcbiAgICAgICAgdGhpcy5hcnJvd0FuaSgpO1xuICAgICAgICB0aGlzLmhpZGVBcnJvdygpO1xuICAgICAgICBpZiggdGhpcy50dCl7XG4gICAgICAgICAgICAvL+Wtl+iKgui3s+WKqCDlrZfoioLot7PliqhsaXRlIOWSjOilv+eTnOaLkuWuoSDlhbPpl61cbiAgICAgICAgICAgIGlmKCFtYWluUm9vdC5pc1Nob3J0Y3V0T3BlbigpKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5ub2RlLmFjdGl2ZSA9IGZhbHNlXG4gICAgICAgICAgICAgICAgdGhpcy5oaWRlQXJyb3coKTtcbiAgICAgICAgICAgICAgICByZXR1cm5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMudHQub25TaG93KChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWQr+WKqOWPguaVsOWmguS4i++8mlwiLCByZXMpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi5ZCv5Yqo5Y+C5pWw5aaC5LiL77yaXCIsIHJlcy5xdWVyeSk7XG4gICAgICAgICAgICAgICAgY29uc29sZS5sb2coXCLmnaXmupDkv6Hmga/lpoLkuIvvvJpcIiwgcmVzLnJlZmVyZXJJbmZvKTtcbiAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgdGhpcy5jaGVjaygpICBcblxuICAgICAgICAgICAgdGhpcy50dC5jaGVja1Nob3J0Y3V0KHtcbiAgICAgICAgICAgICAgICBzdWNjZXNzOiBmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcInN1Y2Nlc3Plv6vmjbfmlrnlvI9cIixyZXMpXG4gICAgICAgICAgICAgICAgICAgIGlmKHJlcy5zdGF0dXMuZXhpc3Qpe1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhhdC5ub2RlLmFjdGl2ZSA9IGZhbHNlXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmluZm8oXCJzdWNjZXNz5b+r5o235pa55byP5a2Y5ZyoXCIpXG4gICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwic3VjY2Vzc+W/q+aNt+aWueW8j+S4jeWtmOWcqFwiKVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIC8v6I635Y+W5b+r5o235pa55byP5piv5ZCm5a2Y5ZyoIHJlcy5zdGF0dXMuZXhpc3RcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGZhaWw6IGZ1bmN0aW9uIChyZXMpIHtcbiAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5pbmZvKFwiZmFpbOW/q+aNt+aWueW8j+ajgOafpW9uTG9hZFwiLCAgcmVzLmVyck1zZylcbiAgICAgICAgICAgICAgICAgIFxuXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAvLyB0aGlzLm5vZGUuYWN0aXZlID0gZmFsc2VcblxuICAgICAgICB9XG4gICAgfVxuXG5cbiAgICBvbkJ0bk1lKCl7XG4gICAgICAgIGNvbnNvbGUuaW5mbyhcIua3u+WKoOW/q+aNt+aWueW8jyBvbkJ0bk1lXCIpXG4gICAgICAgIC8vIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveChcIua3u+WKoOWksei0pVwiKTtcbiAgICAgICAgbGV0IHNlbGY9dGhpc1xuICAgICAgICBpZiggdGhpcy50dCl7XG4gICAgICAgICAgICBjb25zb2xlLmluZm8oXCLmt7vliqDlv6vmjbfmlrnlvI9cIilcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLnJlcG9ydEFuYWx5dGljcygnYWRkRGVzdG9rJyx7YWRkRGVzdG9rOlwi5Li755WM6Z2i54K55Ye75re75Yqg5qGM6Z2iXCJ9ICk7XG4gICAgICAgICAgICB0aGlzLnR0LmFkZFNob3J0Y3V0KHtcbiAgICAgICAgICAgICAgICBzdWNjZXNzOiBmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlbGYubm9kZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgc2VsZi5oaWRlQXJyb3coKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGtleT1PMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LmdldFN0b3JhZ2Uoc2VsZi5GaXJzdEtleSk7XG4gICAgICAgICAgICAgICAgICAgIGlmKGtleSYmTnVtYmVyKGtleSk9PTEpXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcIuW3sue7j+a3u+WKoOi/h+W/q+aNt+aWueW8j1wiKVxuICAgICAgICAgICAgICAgICAgICB9ZWxzZVxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmluZm8oXCLmt7vliqDlv6vmjbfmlrnlvI/miJDlip9cIilcbiAgICAgICAgICAgICAgICAgICAgICAgIHNlbGYuYWRkUmV3YXJkZWQoKVxuICAgICAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHNlbGYuRmlyc3RLZXksMSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5yZXBvcnRBbmFseXRpY3MoJ2FkZERlc3Rvaycse2FkZERlc3RvazpcIuS4u+eVjOmdoueCueWHu+a3u+WKoOahjOmdouaIkOWKn1wifSApO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICBmYWlsOiBmdW5jdGlvbiAocmVzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcIua3u+WKoOW/q+aNt+aWueW8j+Wksei0pVwiLHJlcylcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkucmVwb3J0QW5hbHl0aWNzKCdhZGREZXN0b2snLHthZGREZXN0b2s6XCLkuLvnlYzpnaLngrnlh7vmt7vliqDmoYzpnaLlpLHotKVcIn0gKTtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KFwi5re75Yqg5aSx6LSlXCIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgIH1lbHNle1xuICAgICAgICAgICAgdGhpcy5hZGRSZXdhcmRlZCgpXG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2Uoc2VsZi5GaXJzdEtleSwxKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHN0YXJ0ICgpIHtcbiAgICAgICAgICAgIC8v5by556qX5Ye65p2l55qEIOa3u+WKoCDmiZPngrnkuIDmrKEgIFxuXG4gICAgICAgICAgXG4gICAgfVxuXG4gICAgLy/ku47moYzpnaLov5vmiZPngrkgICAgICAgIFxuICAgIGNoZWNrKCl7XG4gICAgICAgIC8v5Yi35paw5pe26Ze0IOS4ujDngrlcbiAgXG4gICAgICAgIGxldCBvcHRpb25zICA9IHRoaXMudHQuZ2V0TGF1bmNoT3B0aW9uc1N5bmMoKTtcbiAgICAgICAgY29uc29sZS5pbmZvKFwiY2hlY2tvcHRpb25zXCIsb3B0aW9ucylcbiAgICAgICAgaWYob3B0aW9ucy5zY2VuZSA9PSBcIjAyMTAyMFwiICkgLy/mipbpn7PmoYzpnaLlm77moIdcbiAgICAgICAgeyBcbiAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcImNoZWNrXCIpXG4gICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5yZXBvcnRBbmFseXRpY3MoJ2FkZERlc3Rvaycse2FkZERlc3RvazpcIuaKlumfs+ahjOmdoui/m+WFpVwifSApO1xuXG5cbiAgICAgICAgICAgIGxldCBjdXJUaW1lID0gbmV3IERhdGUoKS5nZXREYXRlKClcbiAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcImNoZWNrY3VyVGltZVwiLGN1clRpbWUpXG4gICAgICAgICAgICBsZXQga2V5PU8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLlRpbWVEYXkpO1xuICAgICAgICAgICAgaWYoa2V5KXsgIC8vXG4gICAgICAgICAgICAgICAgaWYoTnVtYmVyKGtleSk9PWN1clRpbWUpeyAgLy/lvZPlpKnph43lpI3ov5sg5LiN57uZ5aWW5YqxXG4gICAgXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcImNoZWNrY3VyVGltZSDkuI3nu5nlpZblirFcIixjdXJUaW1lKVxuICAgICAgICAgICAgICAgIH1lbHNleyAvL+WIt+aWsCAg57uZ5aWW5YqxXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcImNoZWNrY3VyVGltZSDnu5nlpZblirFcIixjdXJUaW1lKVxuICAgICAgICAgICAgICAgICAgICB0aGlzLmFkZFJld2FyZGVkKClcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuVGltZURheSxjdXJUaW1lKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgXG4gICAgICAgICAgICB9ZWxzZXsgLy/nrKzkuIDmrKHov5sgIOe7meWlluWKsVxuICAgICAgICAgICAgICAgIGNvbnNvbGUuaW5mbyhcImNoZWNrY3VyVGltZSAg56ys5LiA5qyh6L+b57uZ5aWW5YqxXCIsY3VyVGltZSlcbiAgICAgICAgICAgICAgICB0aGlzLmFkZFJld2FyZGVkKClcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UodGhpcy5UaW1lRGF5LGN1clRpbWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgYWRkUmV3YXJkZWQoKXtcbiAgICAgICAgLy8gc2VydmljZXMoKS51c2VyU3J2LmFkZFBvd2VyT2ZWaWRlbygpO1xuICAgICAgICAvLyBPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5zZXRDb2lucygxLHRydWUpO1xuICAgICAgICAvLyBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dHZXRSZXdhcmRlZChSRVdBUkRfVFlQRS5DT0lOLDEsXCLmga3llpxcIik7XG4gICAgfVxuXG5cblxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=