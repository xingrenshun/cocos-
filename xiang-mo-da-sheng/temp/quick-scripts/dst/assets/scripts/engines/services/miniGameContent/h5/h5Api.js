
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/h5/h5Api.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8c5b6fpATBMXbIq7jHbcOsG', 'h5Api');
// scripts/engines/services/miniGameContent/h5/h5Api.ts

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
var miniApp_1 = require("../miniApp");
var H5Api = /** @class */ (function (_super) {
    __extends(H5Api, _super);
    function H5Api() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_appId = '';
        _this.m_secret = '';
        _this.m_adUnitId = '';
        return _this;
    }
    H5Api.prototype.commitRank = function (rankId, score) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    H5Api.prototype.showRank = function (rankId) {
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, Promise.resolve(false)];
            });
        });
    };
    H5Api.prototype.LocalInBlockCityList = function () {
        return false;
    };
    H5Api.prototype.vibrate = function (type) {
        console.log('h5 振动');
    };
    H5Api.getRandNameAndUrl = function () {
        var user = {
            nickName: "\u96F6\u4E00\u4FA0",
            avatarUrl: null,
            language: 'ch',
            gender: 0,
            country: '中国',
            province: '',
            city: '',
        };
        return user;
    };
    ;
    H5Api.prototype.validAppId = function () {
    };
    H5Api.prototype.getUserInfo = function (params) {
        params.success && params.success({ userInfo: H5Api.getRandNameAndUrl() });
    };
    H5Api.prototype.showToast = function (params) {
        // O1HD.getManagers().uiMgr.showMessageBox(params.title);
    };
    H5Api.prototype.showLoading = function (params) {
        console.log('h5 显示进度', params);
    };
    H5Api.prototype.hideLoading = function () {
        console.log('h5 隐藏进度');
    };
    H5Api.prototype.preCreateUnits = function () {
        // console.log(DEEP_NEXT_SPLIT, 'h5 预先创建');
    };
    H5Api.prototype.loadAndShowVideoAd = function (successCallback, errorCallback, completeCallback, title) {
        console.log("H5 \u5E7F\u544A\u52A0\u8F7D\u5E76\u663E\u793A,\u53D1\u9001\u57CB\u70B9" + title);
        successCallback && successCallback();
        completeCallback && completeCallback();
    };
    H5Api.prototype.authorize = function (params) {
        params.success && params.success();
    };
    H5Api.prototype.login = function (params) {
        params.success && params.success({ code: null });
    };
    H5Api.prototype.gameRecordStart = function (params, onStart) {
        console.log('h5 录屏start');
        onStart && onStart(null);
    };
    H5Api.prototype.gameRecordStop = function () {
        console.log('h5 录屏stop');
        return true;
    };
    H5Api.prototype.shareGameRecordVideo = function (successCb, failCb) {
        console.log('h5 分享录屏');
        successCb && successCb();
    };
    H5Api.prototype.isProduction = function () {
        return H5Api.isProduction();
    };
    H5Api.prototype.isHaveShareVideo = function () {
        return true;
    };
    H5Api.prototype.reportAnalytics = function (EventKey, data) {
        console.log('h5 发送埋点');
        return;
    };
    H5Api.prototype.clearMemory = function () {
    };
    H5Api.prototype.shareAppMessage = function (args) {
    };
    H5Api.prototype.operateGameLive = function () {
    };
    H5Api.isProduction = function () {
        return true;
    };
    H5Api.prototype.createMoreGameBtn = function () {
    };
    H5Api.prototype.hideBanner = function () {
    };
    H5Api.prototype.showBannerAD = function (node, successCallback, errorCallback) {
    };
    H5Api.prototype.showInterstitialAd = function (onAdClose, onFailed) {
    };
    H5Api.prototype.showNativeAd = function () {
    };
    H5Api.prototype.reportAdClickNativeAd = function () {
    };
    H5Api.prototype.addShortcut = function () {
        console.log('h5 添加桌面');
        //
        return Promise.resolve(true);
    };
    H5Api.prototype.drawUrlImage = function (url, overCb) {
        cc.assetManager.loadRemote(url, function (err, asset) {
            if (err) {
                console.error('#1553937 图片出错', err);
                overCb(null);
                return;
            }
            overCb(new cc.SpriteFrame(asset));
        });
    };
    H5Api.prototype.showVideo = function (videoUrl) {
    };
    H5Api.prototype.getShareVideoRank = function (sortType, successCb) {
        successCb([
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
            {
                cover_url: "https://p6.toutiaoimg.com/img/tos-cn-i-0022/21042eee9d1a44cda8835b0586cf1d90~noop.jpeg?from=shortvideo",
                create_time: "2021-04-07 21:15:12",
                digg_count: "0",
                rank: 7,
                source: 13,
                user_name: "Visitor",
                video_id: "131047150d294037025515410e7d436501502b42017e4c605757404d01734560505247440973",
                video_tag: ""
            },
        ]);
    };
    H5Api.prototype.subscribeMessage = function () {
    };
    H5Api.prototype.showAddFavoriteGuide = function (successCallback, failCallback, completeCallback) {
    };
    H5Api.prototype.PlayLastRecordSound = function (scale, successCb, errorCb) {
        setTimeout(function () {
            successCb && successCb();
        }, 1000);
    };
    H5Api.prototype.StartRecordSound = function () {
    };
    H5Api.prototype.StopRecordSound = function (successCallback) {
        setTimeout(function () {
            successCallback && successCallback();
        }, 1000);
    };
    H5Api.prototype.showModal = function (params) {
        console.log('h5 对话框', params);
    };
    H5Api.prototype.navigateToMiniGame = function (appId, successCallback, failCallback) {
        console.log('h5 跳转到其他小游戏', appId);
        successCallback && successCallback();
    };
    H5Api.prototype.WidgetfullScreen = function () {
        console.log("H5适配");
        cc.director.getScene().getChildByName("Canvas").getComponent(cc.Canvas).fitHeight = true;
    };
    return H5Api;
}(miniApp_1.default));
exports.default = H5Api;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcaDVcXGg1QXBpLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHNDQVNvQjtBQUdwQjtJQUFtQyx5QkFBTztJQUExQztRQUFBLHFFQXVTQztRQXBSYSxhQUFPLEdBQVcsRUFBRSxDQUFDO1FBQ3JCLGNBQVEsR0FBVyxFQUFFLENBQUM7UUFDdEIsZ0JBQVUsR0FBVyxFQUFFLENBQUM7O0lBa1J0QyxDQUFDO0lBdFNTLDBCQUFVLEdBQWhCLFVBQWlCLE1BQXlCLEVBQUUsS0FBYTt1Q0FBRyxPQUFPOztnQkFDL0Qsc0JBQU8sT0FBTyxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsRUFBQzs7O0tBRWpDO0lBRUssd0JBQVEsR0FBZCxVQUFlLE1BQXlCO3VDQUFHLE9BQU87O2dCQUM5QyxzQkFBTyxPQUFPLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxFQUFDOzs7S0FFakM7SUFFRCxvQ0FBb0IsR0FBcEI7UUFDSSxPQUFPLEtBQUssQ0FBQztJQUNqQixDQUFDO0lBRUQsdUJBQU8sR0FBUCxVQUFRLElBQUk7UUFDUixPQUFPLENBQUMsR0FBRyxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQ3pCLENBQUM7SUFNTSx1QkFBaUIsR0FBeEI7UUFDSSxJQUFJLElBQUksR0FBYTtZQUNqQixRQUFRLEVBQUUsb0JBQUs7WUFDZixTQUFTLEVBQUUsSUFBSTtZQUNmLFFBQVEsRUFBRSxJQUFJO1lBQ2QsTUFBTSxFQUFFLENBQUM7WUFDVCxPQUFPLEVBQUUsSUFBSTtZQUNiLFFBQVEsRUFBRSxFQUFFO1lBQ1osSUFBSSxFQUFFLEVBQUU7U0FDWCxDQUFDO1FBRUYsT0FBTyxJQUFJLENBQUM7SUFDaEIsQ0FBQztJQUFBLENBQUM7SUFFRiwwQkFBVSxHQUFWO0lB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Q3pDLENBQUMsRUFBRSxJQUFJLENBQUMsQ0FBQztJQUNiLENBQUM7SUFFRCx5QkFBUyxHQUFULFVBQVUsTUFBbUI7UUFDekIsT0FBTyxDQUFDLEdBQUcsQ0FBQyxRQUFRLEVBQUUsTUFBTSxDQUFDLENBQUM7SUFDbEMsQ0FBQztJQUVELGtDQUFrQixHQUFsQixVQUFtQixLQUFhLEVBQUUsZUFBNEIsRUFBRSxZQUF5QjtRQUNyRixPQUFPLENBQUMsR0FBRyxDQUFDLGFBQWEsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUNsQyxlQUFlLElBQUksZUFBZSxFQUFFLENBQUM7SUFDekMsQ0FBQztJQUVELGdDQUFnQixHQUFoQjtRQUNJLE9BQU8sQ0FBQyxHQUFHLENBQUMsTUFBTSxDQUFDLENBQUE7UUFDbkIsRUFBRSxDQUFDLFFBQVEsQ0FBQyxRQUFRLEVBQUUsQ0FBQyxjQUFjLENBQUMsUUFBUSxDQUFDLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxTQUFTLEdBQUksSUFBSSxDQUFBO0lBQzdGLENBQUM7SUFDTCxZQUFDO0FBQUQsQ0F2U0EsQUF1U0MsQ0F2U2tDLGlCQUFPLEdBdVN6QyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtaW5pQXBwLCB7XG4gICAgYW5hbHl0aWNzQmFzZSxcbiAgICBhdXRob3JpemVQYXJhbXMsXG4gICAgZ2FtZVJlY29yZGVyU3RhcnRQYXJhbXMsXG4gICAgZ2V0VXNlckluZm9QYXJhbXMsXG4gICAgbG9hZFBhcmFtcyxcbiAgICBsb2dpblBhcmFtcywgTW9kYWxQYXJhbXMsIFNIQVJFX1ZJREVPX1NPUlRfVFlQRSwgU2hhcmVWaWRlb1JhbmtEZXRhaWwsXG4gICAgdG9hc3RQYXJhbXMsXG4gICAgVXNlckluZm9cbn0gZnJvbSBcIi4uL21pbmlBcHBcIjtcbmltcG9ydCB7ZGF0YUZpZWxkfSBmcm9tIFwiLi4vZGF0YUZpZWxkXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEg1QXBpIGV4dGVuZHMgbWluaUFwcCB7XG4gICAgYXN5bmMgY29tbWl0UmFuayhyYW5rSWQ6IGRhdGFGaWVsZC5SQU5LX0lELCBzY29yZTogbnVtYmVyKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgICAgICAvLyB0aHJvdyBuZXcgRXJyb3IoXCJNZXRob2Qgbm90IGltcGxlbWVudGVkLlwiKTtcbiAgICB9XG5cbiAgICBhc3luYyBzaG93UmFuayhyYW5rSWQ6IGRhdGFGaWVsZC5SQU5LX0lEKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoZmFsc2UpO1xuICAgICAgICAvLyB0aHJvdyBuZXcgRXJyb3IoXCJNZXRob2Qgbm90IGltcGxlbWVudGVkLlwiKTtcbiAgICB9XG5cbiAgICBMb2NhbEluQmxvY2tDaXR5TGlzdCgpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIHZpYnJhdGUodHlwZSk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5oyv5YqoJyk7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG1fYXBwSWQ6IHN0cmluZyA9ICcnO1xuICAgIHByb3RlY3RlZCBtX3NlY3JldDogc3RyaW5nID0gJyc7XG4gICAgcHJvdGVjdGVkIG1fYWRVbml0SWQ6IHN0cmluZyA9ICcnO1xuXG4gICAgc3RhdGljIGdldFJhbmROYW1lQW5kVXJsKCk6IFVzZXJJbmZvIHtcbiAgICAgICAgbGV0IHVzZXI6IFVzZXJJbmZvID0ge1xuICAgICAgICAgICAgbmlja05hbWU6IGDpm7bkuIDkvqBgLC8v5L6g5a6iJHtkYXRhX2NvbnRyb2wuZ2V0UmFuZElkKDYpfVxuICAgICAgICAgICAgYXZhdGFyVXJsOiBudWxsLFxuICAgICAgICAgICAgbGFuZ3VhZ2U6ICdjaCcsXG4gICAgICAgICAgICBnZW5kZXI6IDAsXG4gICAgICAgICAgICBjb3VudHJ5OiAn5Lit5Zu9JywgICAgICAgIC8v55So5oi35omA5Zyo5Zu95a62XG4gICAgICAgICAgICBwcm92aW5jZTogJycsICAgICAgICAvL+eUqOaIt+aJgOWcqOecgeS7vVxuICAgICAgICAgICAgY2l0eTogJycsICAgICAgICAgICAgLy/nlKjmiLfmiYDlnKjln47luIJcbiAgICAgICAgfTtcblxuICAgICAgICByZXR1cm4gdXNlcjtcbiAgICB9O1xuXG4gICAgdmFsaWRBcHBJZCgpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBnZXRVc2VySW5mbyhwYXJhbXM6IGdldFVzZXJJbmZvUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHBhcmFtcy5zdWNjZXNzICYmIHBhcmFtcy5zdWNjZXNzKHt1c2VySW5mbzogSDVBcGkuZ2V0UmFuZE5hbWVBbmRVcmwoKX0pO1xuICAgIH1cblxuICAgIHNob3dUb2FzdChwYXJhbXM6IHRvYXN0UGFyYW1zKTogdm9pZCB7XG4gICAgICAgIC8vIE8xSEQuZ2V0TWFuYWdlcnMoKS51aU1nci5zaG93TWVzc2FnZUJveChwYXJhbXMudGl0bGUpO1xuICAgIH1cblxuICAgIHNob3dMb2FkaW5nKHBhcmFtczogbG9hZFBhcmFtcyk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5pi+56S66L+b5bqmJywgcGFyYW1zKTtcbiAgICB9XG5cbiAgICBoaWRlTG9hZGluZygpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5sb2coJ2g1IOmakOiXj+i/m+W6picpO1xuICAgIH1cblxuICAgIHByZUNyZWF0ZVVuaXRzKCk6IHZvaWQge1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhERUVQX05FWFRfU1BMSVQsICdoNSDpooTlhYjliJvlu7onKTtcbiAgICB9XG5cbiAgICBsb2FkQW5kU2hvd1ZpZGVvQWQoc3VjY2Vzc0NhbGxiYWNrOiAoKSA9PiB2b2lkLCBlcnJvckNhbGxiYWNrOiAoZXJyb3I6IGFueSkgPT4gdm9pZCwgY29tcGxldGVDYWxsYmFjaz86ICgpID0+IHZvaWQsdGl0bGU/OnN0cmluZyk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZyhgSDUg5bm/5ZGK5Yqg6L295bm25pi+56S6LOWPkemAgeWfi+eCuSR7dGl0bGV9YCk7XG4gICAgICAgIHN1Y2Nlc3NDYWxsYmFjayAmJiBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgY29tcGxldGVDYWxsYmFjayAmJiBjb21wbGV0ZUNhbGxiYWNrKCk7XG4gICAgfVxuXG4gICAgYXV0aG9yaXplKHBhcmFtczogYXV0aG9yaXplUGFyYW1zKTogdm9pZCB7XG4gICAgICAgIHBhcmFtcy5zdWNjZXNzICYmIHBhcmFtcy5zdWNjZXNzKCk7XG4gICAgfVxuXG4gICAgbG9naW4ocGFyYW1zOiBsb2dpblBhcmFtcyk6IHZvaWQge1xuICAgICAgICBwYXJhbXMuc3VjY2VzcyAmJiBwYXJhbXMuc3VjY2Vzcyh7Y29kZTogbnVsbH0pO1xuICAgIH1cblxuICAgIGdhbWVSZWNvcmRTdGFydChwYXJhbXM6IGdhbWVSZWNvcmRlclN0YXJ0UGFyYW1zLCBvblN0YXJ0PzogKHJlcykgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5b2V5bGPc3RhcnQnKTtcbiAgICAgICAgb25TdGFydCAmJiBvblN0YXJ0KG51bGwpO1xuICAgIH1cblxuICAgIGdhbWVSZWNvcmRTdG9wKCk6IGJvb2xlYW4ge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5b2V5bGPc3RvcCcpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBzaGFyZUdhbWVSZWNvcmRWaWRlbyhzdWNjZXNzQ2I/OiAoKSA9PiB2b2lkLCBmYWlsQ2I/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgICAgIGNvbnNvbGUubG9nKCdoNSDliIbkuqvlvZXlsY8nKTtcbiAgICAgICAgc3VjY2Vzc0NiICYmIHN1Y2Nlc3NDYigpO1xuICAgIH1cblxuICAgIGlzUHJvZHVjdGlvbigpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIEg1QXBpLmlzUHJvZHVjdGlvbigpO1xuICAgIH1cblxuXG4gICAgaXNIYXZlU2hhcmVWaWRlbygpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmVwb3J0QW5hbHl0aWNzKEV2ZW50S2V5OiBzdHJpbmcsIGRhdGE6IGFueSk6IHZvaWQge1xuICAgICAgICBjb25zb2xlLmxvZygnaDUg5Y+R6YCB5Z+L54K5Jyk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjbGVhck1lbW9yeSgpOiB2b2lkIHtcblxuICAgIH1cblxuICAgIHNoYXJlQXBwTWVzc2FnZShhcmdzOiBhbnkpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBvcGVyYXRlR2FtZUxpdmUoKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc3RhdGljIGlzUHJvZHVjdGlvbigpOiBib29sZWFuIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgY3JlYXRlTW9yZUdhbWVCdG4oKTogdm9pZCB7XG4gICAgfVxuXG4gICAgaGlkZUJhbm5lcigpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBzaG93QmFubmVyQUQobm9kZTogY2MuTm9kZSwgc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCwgZXJyb3JDYWxsYmFjaz86IChlcnJvcjogYW55KSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgc2hvd0ludGVyc3RpdGlhbEFkKG9uQWRDbG9zZTogKCkgPT4gdm9pZCwgb25GYWlsZWQ6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBzaG93TmF0aXZlQWQoKTogdm9pZCB7XG4gICAgfVxuXG4gICAgcmVwb3J0QWRDbGlja05hdGl2ZUFkKCk6IHZvaWQge1xuXG4gICAgfVxuXG4gICAgYWRkU2hvcnRjdXQoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgICAgIGNvbnNvbGUubG9nKCdoNSDmt7vliqDmoYzpnaInKTtcbiAgICAgICAgLy9cbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSh0cnVlKTtcbiAgICB9XG5cbiAgICBkcmF3VXJsSW1hZ2UodXJsOiBzdHJpbmcsIG92ZXJDYjogKHNwZjogY2MuU3ByaXRlRnJhbWUpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgY2MuYXNzZXRNYW5hZ2VyLmxvYWRSZW1vdGUodXJsLCAoZXJyLCBhc3NldDogY2MuVGV4dHVyZTJEKSA9PiB7XG4gICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignIzE1NTM5Mzcg5Zu+54mH5Ye66ZSZJywgZXJyKTtcbiAgICAgICAgICAgICAgICBvdmVyQ2IobnVsbCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgb3ZlckNiKG5ldyBjYy5TcHJpdGVGcmFtZShhc3NldCkpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBzaG93VmlkZW8odmlkZW9Vcmw6IHN0cmluZyk6IHZvaWQge1xuICAgIH1cblxuICAgIGdldFNoYXJlVmlkZW9SYW5rKHNvcnRUeXBlOiBTSEFSRV9WSURFT19TT1JUX1RZUEUsIHN1Y2Nlc3NDYjogKGRhdGE6IFNoYXJlVmlkZW9SYW5rRGV0YWlsW10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgc3VjY2Vzc0NiKFtcbiAgICAgICAgICAgIDxTaGFyZVZpZGVvUmFua0RldGFpbD57XG4gICAgICAgICAgICAgICAgY292ZXJfdXJsOiBcImh0dHBzOi8vcDYudG91dGlhb2ltZy5jb20vaW1nL3Rvcy1jbi1pLTAwMjIvMjEwNDJlZWU5ZDFhNDRjZGE4ODM1YjA1ODZjZjFkOTB+bm9vcC5qcGVnP2Zyb209c2hvcnR2aWRlb1wiLFxuICAgICAgICAgICAgICAgIGNyZWF0ZV90aW1lOiBcIjIwMjEtMDQtMDcgMjE6MTU6MTJcIixcbiAgICAgICAgICAgICAgICBkaWdnX2NvdW50OiBcIjBcIixcbiAgICAgICAgICAgICAgICByYW5rOiA3LFxuICAgICAgICAgICAgICAgIHNvdXJjZTogMTMsXG4gICAgICAgICAgICAgICAgdXNlcl9uYW1lOiBcIlZpc2l0b3JcIixcbiAgICAgICAgICAgICAgICB2aWRlb19pZDogXCIxMzEwNDcxNTBkMjk0MDM3MDI1NTE1NDEwZTdkNDM2NTAxNTAyYjQyMDE3ZTRjNjA1NzU3NDA0ZDAxNzM0NTYwNTA1MjQ3NDQwOTczXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9fdGFnOiBcIlwiXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgPFNoYXJlVmlkZW9SYW5rRGV0YWlsPntcbiAgICAgICAgICAgICAgICBjb3Zlcl91cmw6IFwiaHR0cHM6Ly9wNi50b3V0aWFvaW1nLmNvbS9pbWcvdG9zLWNuLWktMDAyMi8yMTA0MmVlZTlkMWE0NGNkYTg4MzViMDU4NmNmMWQ5MH5ub29wLmpwZWc/ZnJvbT1zaG9ydHZpZGVvXCIsXG4gICAgICAgICAgICAgICAgY3JlYXRlX3RpbWU6IFwiMjAyMS0wNC0wNyAyMToxNToxMlwiLFxuICAgICAgICAgICAgICAgIGRpZ2dfY291bnQ6IFwiMFwiLFxuICAgICAgICAgICAgICAgIHJhbms6IDcsXG4gICAgICAgICAgICAgICAgc291cmNlOiAxMyxcbiAgICAgICAgICAgICAgICB1c2VyX25hbWU6IFwiVmlzaXRvclwiLFxuICAgICAgICAgICAgICAgIHZpZGVvX2lkOiBcIjEzMTA0NzE1MGQyOTQwMzcwMjU1MTU0MTBlN2Q0MzY1MDE1MDJiNDIwMTdlNGM2MDU3NTc0MDRkMDE3MzQ1NjA1MDUyNDc0NDA5NzNcIixcbiAgICAgICAgICAgICAgICB2aWRlb190YWc6IFwiXCJcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICA8U2hhcmVWaWRlb1JhbmtEZXRhaWw+e1xuICAgICAgICAgICAgICAgIGNvdmVyX3VybDogXCJodHRwczovL3A2LnRvdXRpYW9pbWcuY29tL2ltZy90b3MtY24taS0wMDIyLzIxMDQyZWVlOWQxYTQ0Y2RhODgzNWIwNTg2Y2YxZDkwfm5vb3AuanBlZz9mcm9tPXNob3J0dmlkZW9cIixcbiAgICAgICAgICAgICAgICBjcmVhdGVfdGltZTogXCIyMDIxLTA0LTA3IDIxOjE1OjEyXCIsXG4gICAgICAgICAgICAgICAgZGlnZ19jb3VudDogXCIwXCIsXG4gICAgICAgICAgICAgICAgcmFuazogNyxcbiAgICAgICAgICAgICAgICBzb3VyY2U6IDEzLFxuICAgICAgICAgICAgICAgIHVzZXJfbmFtZTogXCJWaXNpdG9yXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9faWQ6IFwiMTMxMDQ3MTUwZDI5NDAzNzAyNTUxNTQxMGU3ZDQzNjUwMTUwMmI0MjAxN2U0YzYwNTc1NzQwNGQwMTczNDU2MDUwNTI0NzQ0MDk3M1wiLFxuICAgICAgICAgICAgICAgIHZpZGVvX3RhZzogXCJcIlxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIDxTaGFyZVZpZGVvUmFua0RldGFpbD57XG4gICAgICAgICAgICAgICAgY292ZXJfdXJsOiBcImh0dHBzOi8vcDYudG91dGlhb2ltZy5jb20vaW1nL3Rvcy1jbi1pLTAwMjIvMjEwNDJlZWU5ZDFhNDRjZGE4ODM1YjA1ODZjZjFkOTB+bm9vcC5qcGVnP2Zyb209c2hvcnR2aWRlb1wiLFxuICAgICAgICAgICAgICAgIGNyZWF0ZV90aW1lOiBcIjIwMjEtMDQtMDcgMjE6MTU6MTJcIixcbiAgICAgICAgICAgICAgICBkaWdnX2NvdW50OiBcIjBcIixcbiAgICAgICAgICAgICAgICByYW5rOiA3LFxuICAgICAgICAgICAgICAgIHNvdXJjZTogMTMsXG4gICAgICAgICAgICAgICAgdXNlcl9uYW1lOiBcIlZpc2l0b3JcIixcbiAgICAgICAgICAgICAgICB2aWRlb19pZDogXCIxMzEwNDcxNTBkMjk0MDM3MDI1NTE1NDEwZTdkNDM2NTAxNTAyYjQyMDE3ZTRjNjA1NzU3NDA0ZDAxNzM0NTYwNTA1MjQ3NDQwOTczXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9fdGFnOiBcIlwiXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgPFNoYXJlVmlkZW9SYW5rRGV0YWlsPntcbiAgICAgICAgICAgICAgICBjb3Zlcl91cmw6IFwiaHR0cHM6Ly9wNi50b3V0aWFvaW1nLmNvbS9pbWcvdG9zLWNuLWktMDAyMi8yMTA0MmVlZTlkMWE0NGNkYTg4MzViMDU4NmNmMWQ5MH5ub29wLmpwZWc/ZnJvbT1zaG9ydHZpZGVvXCIsXG4gICAgICAgICAgICAgICAgY3JlYXRlX3RpbWU6IFwiMjAyMS0wNC0wNyAyMToxNToxMlwiLFxuICAgICAgICAgICAgICAgIGRpZ2dfY291bnQ6IFwiMFwiLFxuICAgICAgICAgICAgICAgIHJhbms6IDcsXG4gICAgICAgICAgICAgICAgc291cmNlOiAxMyxcbiAgICAgICAgICAgICAgICB1c2VyX25hbWU6IFwiVmlzaXRvclwiLFxuICAgICAgICAgICAgICAgIHZpZGVvX2lkOiBcIjEzMTA0NzE1MGQyOTQwMzcwMjU1MTU0MTBlN2Q0MzY1MDE1MDJiNDIwMTdlNGM2MDU3NTc0MDRkMDE3MzQ1NjA1MDUyNDc0NDA5NzNcIixcbiAgICAgICAgICAgICAgICB2aWRlb190YWc6IFwiXCJcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICA8U2hhcmVWaWRlb1JhbmtEZXRhaWw+e1xuICAgICAgICAgICAgICAgIGNvdmVyX3VybDogXCJodHRwczovL3A2LnRvdXRpYW9pbWcuY29tL2ltZy90b3MtY24taS0wMDIyLzIxMDQyZWVlOWQxYTQ0Y2RhODgzNWIwNTg2Y2YxZDkwfm5vb3AuanBlZz9mcm9tPXNob3J0dmlkZW9cIixcbiAgICAgICAgICAgICAgICBjcmVhdGVfdGltZTogXCIyMDIxLTA0LTA3IDIxOjE1OjEyXCIsXG4gICAgICAgICAgICAgICAgZGlnZ19jb3VudDogXCIwXCIsXG4gICAgICAgICAgICAgICAgcmFuazogNyxcbiAgICAgICAgICAgICAgICBzb3VyY2U6IDEzLFxuICAgICAgICAgICAgICAgIHVzZXJfbmFtZTogXCJWaXNpdG9yXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9faWQ6IFwiMTMxMDQ3MTUwZDI5NDAzNzAyNTUxNTQxMGU3ZDQzNjUwMTUwMmI0MjAxN2U0YzYwNTc1NzQwNGQwMTczNDU2MDUwNTI0NzQ0MDk3M1wiLFxuICAgICAgICAgICAgICAgIHZpZGVvX3RhZzogXCJcIlxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIDxTaGFyZVZpZGVvUmFua0RldGFpbD57XG4gICAgICAgICAgICAgICAgY292ZXJfdXJsOiBcImh0dHBzOi8vcDYudG91dGlhb2ltZy5jb20vaW1nL3Rvcy1jbi1pLTAwMjIvMjEwNDJlZWU5ZDFhNDRjZGE4ODM1YjA1ODZjZjFkOTB+bm9vcC5qcGVnP2Zyb209c2hvcnR2aWRlb1wiLFxuICAgICAgICAgICAgICAgIGNyZWF0ZV90aW1lOiBcIjIwMjEtMDQtMDcgMjE6MTU6MTJcIixcbiAgICAgICAgICAgICAgICBkaWdnX2NvdW50OiBcIjBcIixcbiAgICAgICAgICAgICAgICByYW5rOiA3LFxuICAgICAgICAgICAgICAgIHNvdXJjZTogMTMsXG4gICAgICAgICAgICAgICAgdXNlcl9uYW1lOiBcIlZpc2l0b3JcIixcbiAgICAgICAgICAgICAgICB2aWRlb19pZDogXCIxMzEwNDcxNTBkMjk0MDM3MDI1NTE1NDEwZTdkNDM2NTAxNTAyYjQyMDE3ZTRjNjA1NzU3NDA0ZDAxNzM0NTYwNTA1MjQ3NDQwOTczXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9fdGFnOiBcIlwiXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgPFNoYXJlVmlkZW9SYW5rRGV0YWlsPntcbiAgICAgICAgICAgICAgICBjb3Zlcl91cmw6IFwiaHR0cHM6Ly9wNi50b3V0aWFvaW1nLmNvbS9pbWcvdG9zLWNuLWktMDAyMi8yMTA0MmVlZTlkMWE0NGNkYTg4MzViMDU4NmNmMWQ5MH5ub29wLmpwZWc/ZnJvbT1zaG9ydHZpZGVvXCIsXG4gICAgICAgICAgICAgICAgY3JlYXRlX3RpbWU6IFwiMjAyMS0wNC0wNyAyMToxNToxMlwiLFxuICAgICAgICAgICAgICAgIGRpZ2dfY291bnQ6IFwiMFwiLFxuICAgICAgICAgICAgICAgIHJhbms6IDcsXG4gICAgICAgICAgICAgICAgc291cmNlOiAxMyxcbiAgICAgICAgICAgICAgICB1c2VyX25hbWU6IFwiVmlzaXRvclwiLFxuICAgICAgICAgICAgICAgIHZpZGVvX2lkOiBcIjEzMTA0NzE1MGQyOTQwMzcwMjU1MTU0MTBlN2Q0MzY1MDE1MDJiNDIwMTdlNGM2MDU3NTc0MDRkMDE3MzQ1NjA1MDUyNDc0NDA5NzNcIixcbiAgICAgICAgICAgICAgICB2aWRlb190YWc6IFwiXCJcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICA8U2hhcmVWaWRlb1JhbmtEZXRhaWw+e1xuICAgICAgICAgICAgICAgIGNvdmVyX3VybDogXCJodHRwczovL3A2LnRvdXRpYW9pbWcuY29tL2ltZy90b3MtY24taS0wMDIyLzIxMDQyZWVlOWQxYTQ0Y2RhODgzNWIwNTg2Y2YxZDkwfm5vb3AuanBlZz9mcm9tPXNob3J0dmlkZW9cIixcbiAgICAgICAgICAgICAgICBjcmVhdGVfdGltZTogXCIyMDIxLTA0LTA3IDIxOjE1OjEyXCIsXG4gICAgICAgICAgICAgICAgZGlnZ19jb3VudDogXCIwXCIsXG4gICAgICAgICAgICAgICAgcmFuazogNyxcbiAgICAgICAgICAgICAgICBzb3VyY2U6IDEzLFxuICAgICAgICAgICAgICAgIHVzZXJfbmFtZTogXCJWaXNpdG9yXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9faWQ6IFwiMTMxMDQ3MTUwZDI5NDAzNzAyNTUxNTQxMGU3ZDQzNjUwMTUwMmI0MjAxN2U0YzYwNTc1NzQwNGQwMTczNDU2MDUwNTI0NzQ0MDk3M1wiLFxuICAgICAgICAgICAgICAgIHZpZGVvX3RhZzogXCJcIlxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIDxTaGFyZVZpZGVvUmFua0RldGFpbD57XG4gICAgICAgICAgICAgICAgY292ZXJfdXJsOiBcImh0dHBzOi8vcDYudG91dGlhb2ltZy5jb20vaW1nL3Rvcy1jbi1pLTAwMjIvMjEwNDJlZWU5ZDFhNDRjZGE4ODM1YjA1ODZjZjFkOTB+bm9vcC5qcGVnP2Zyb209c2hvcnR2aWRlb1wiLFxuICAgICAgICAgICAgICAgIGNyZWF0ZV90aW1lOiBcIjIwMjEtMDQtMDcgMjE6MTU6MTJcIixcbiAgICAgICAgICAgICAgICBkaWdnX2NvdW50OiBcIjBcIixcbiAgICAgICAgICAgICAgICByYW5rOiA3LFxuICAgICAgICAgICAgICAgIHNvdXJjZTogMTMsXG4gICAgICAgICAgICAgICAgdXNlcl9uYW1lOiBcIlZpc2l0b3JcIixcbiAgICAgICAgICAgICAgICB2aWRlb19pZDogXCIxMzEwNDcxNTBkMjk0MDM3MDI1NTE1NDEwZTdkNDM2NTAxNTAyYjQyMDE3ZTRjNjA1NzU3NDA0ZDAxNzM0NTYwNTA1MjQ3NDQwOTczXCIsXG4gICAgICAgICAgICAgICAgdmlkZW9fdGFnOiBcIlwiXG4gICAgICAgICAgICB9LFxuICAgICAgICBdKTtcbiAgICB9XG5cbiAgICBzdWJzY3JpYmVNZXNzYWdlKCk6IHZvaWQge1xuICAgIH1cblxuICAgIHNob3dBZGRGYXZvcml0ZUd1aWRlKHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQsIGZhaWxDYWxsYmFjaz86ICgpID0+IHZvaWQsIGNvbXBsZXRlQ2FsbGJhY2s/OiAoKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgfVxuXG4gICAgUGxheUxhc3RSZWNvcmRTb3VuZChzY2FsZT86IG51bWJlciwgc3VjY2Vzc0NiPzogKCkgPT4gdm9pZCwgZXJyb3JDYj86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICBzdWNjZXNzQ2IgJiYgc3VjY2Vzc0NiKCk7XG4gICAgICAgIH0sIDEwMDApXG4gICAgfVxuXG4gICAgU3RhcnRSZWNvcmRTb3VuZCgpOiB2b2lkIHtcbiAgICB9XG5cbiAgICBTdG9wUmVjb3JkU291bmQoc3VjY2Vzc0NhbGxiYWNrPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgIHN1Y2Nlc3NDYWxsYmFjayAmJiBzdWNjZXNzQ2FsbGJhY2soKTtcbiAgICAgICAgfSwgMTAwMCk7XG4gICAgfVxuXG4gICAgc2hvd01vZGFsKHBhcmFtczogTW9kYWxQYXJhbXMpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5sb2coJ2g1IOWvueivneahhicsIHBhcmFtcyk7XG4gICAgfVxuXG4gICAgbmF2aWdhdGVUb01pbmlHYW1lKGFwcElkOiBzdHJpbmcsIHN1Y2Nlc3NDYWxsYmFjaz86ICgpID0+IHZvaWQsIGZhaWxDYWxsYmFjaz86ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICAgICAgY29uc29sZS5sb2coJ2g1IOi3s+i9rOWIsOWFtuS7luWwj+a4uOaIjycsIGFwcElkKTtcbiAgICAgICAgc3VjY2Vzc0NhbGxiYWNrICYmIHN1Y2Nlc3NDYWxsYmFjaygpO1xuICAgIH1cblxuICAgIFdpZGdldGZ1bGxTY3JlZW4oKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiSDXpgILphY1cIilcbiAgICAgICAgY2MuZGlyZWN0b3IuZ2V0U2NlbmUoKS5nZXRDaGlsZEJ5TmFtZShcIkNhbnZhc1wiKS5nZXRDb21wb25lbnQoY2MuQ2FudmFzKS5maXRIZWlnaHQgID0gdHJ1ZVxuICAgIH1cbn1cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==