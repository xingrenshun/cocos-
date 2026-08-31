"use strict";
cc._RF.push(module, 'daa809nnc5KgKqhMK4RMJkC', 'miniApp');
// scripts/engines/services/miniGameContent/miniApp.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
exports.VIBRATE_TYPE = exports.analyticsLookVideo = exports.analyticsBase = exports.SHARE_VIDEO_SORT_TYPE = void 0;
//分享视频排序类型
var SHARE_VIDEO_SORT_TYPE;
(function (SHARE_VIDEO_SORT_TYPE) {
    SHARE_VIDEO_SORT_TYPE[SHARE_VIDEO_SORT_TYPE["HOT"] = 0] = "HOT";
    SHARE_VIDEO_SORT_TYPE[SHARE_VIDEO_SORT_TYPE["TIME"] = 1] = "TIME"; //发布时间
})(SHARE_VIDEO_SORT_TYPE = exports.SHARE_VIDEO_SORT_TYPE || (exports.SHARE_VIDEO_SORT_TYPE = {}));
//基本事件
var analyticsBase = /** @class */ (function () {
    function analyticsBase(key) {
        this.key = key;
    }
    analyticsBase.prototype.getKey = function () {
        return this.key;
    };
    analyticsBase.prototype.getObj = function () {
        return this.obj;
    };
    analyticsBase.prototype.setObj = function (obj) {
        this.obj = JSON.parse(JSON.stringify(obj));
    };
    return analyticsBase;
}());
exports.analyticsBase = analyticsBase;
var analyticsLookVideo = /** @class */ (function (_super) {
    __extends(analyticsLookVideo, _super);
    //
    function analyticsLookVideo(src) {
        var _this = _super.call(this, 'lookVideo') || this;
        _this.obj = { src: src };
        return _this;
    }
    return analyticsLookVideo;
}(analyticsBase));
exports.analyticsLookVideo = analyticsLookVideo;
//震动类型
var VIBRATE_TYPE;
(function (VIBRATE_TYPE) {
    VIBRATE_TYPE[VIBRATE_TYPE["LONG"] = 0] = "LONG";
    VIBRATE_TYPE[VIBRATE_TYPE["SHORT"] = 1] = "SHORT";
})(VIBRATE_TYPE = exports.VIBRATE_TYPE || (exports.VIBRATE_TYPE = {}));
var MiniApp = /** @class */ (function () {
    function MiniApp() {
    }
    //是否为正式版本
    MiniApp.isProduction = function () {
        return true;
    };
    return MiniApp;
}());
exports.default = MiniApp;

cc._RF.pop();