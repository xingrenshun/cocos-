
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/miniParam.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '610cbP2IV5IpLCGWct8fXSG', 'miniParam');
// scripts/engines/services/miniGameContent/miniParam.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVideoFailLoadOrShow = exports.getAddShortcutReportData = exports.getLookVideoFailShareReportData = exports.getShareGameRecordReportData = exports.getLookVideoReportData = exports.getBeforeCloseVideoReportData = exports.getShowVideoReportData = exports.getLoadVideoReportData = exports.ADD_SHORTCUT = exports.VIDEO_FAIL_LOAD_OR_SHOW = exports.LOOK_VIDEO_FAIL_TO_SHARE = exports.SHARE_GAME_RECORD = exports.LOOK_VIDEO = exports.BEFORE_CLOSE_VIDEO = exports.SHOW_VIDEO = exports.LOAD_VIDEO = void 0;
//拉取激励视频请求
exports.LOAD_VIDEO = {
    key: 'loadVideo',
    data: ['source'],
};
//成功爆光激励视频
exports.SHOW_VIDEO = {
    key: 'showVideo',
    data: ['source'],
};
//提前关闭激励视频
exports.BEFORE_CLOSE_VIDEO = {
    key: 'beforeCloseVideo',
    data: ['source'],
};
//成功观看激励视频
exports.LOOK_VIDEO = {
    key: 'lookVideo',
    data: ['source'],
};
//分享录屏
exports.SHARE_GAME_RECORD = {
    key: 'shareGameRecord',
    data: ['explain'],
};
//激励视频派发失败 拉取分享获得奖励
exports.LOOK_VIDEO_FAIL_TO_SHARE = {
    key: 'lookVideoFailToShare',
    data: ['explain']
};
//激励视频错误
exports.VIDEO_FAIL_LOAD_OR_SHOW = {
    key: 'videoFailLoadOrShow',
    data: ['code', 'msg'],
};
//添加桌面事件
exports.ADD_SHORTCUT = {
    key: 'addShortcut',
    data: ['explain']
};
//获取 拉取广告 上报对象
function getLoadVideoReportData(properties) {
    return getReportObjectData(exports.LOAD_VIDEO, properties);
}
exports.getLoadVideoReportData = getLoadVideoReportData;
//获取 展示广告 上报对象
function getShowVideoReportData(properties) {
    return getReportObjectData(exports.SHOW_VIDEO, properties);
}
exports.getShowVideoReportData = getShowVideoReportData;
//获取 提前关闭 上报对象
function getBeforeCloseVideoReportData(properties) {
    return getReportObjectData(exports.BEFORE_CLOSE_VIDEO, properties);
}
exports.getBeforeCloseVideoReportData = getBeforeCloseVideoReportData;
//获取 成功观看激励视频 上报对象
function getLookVideoReportData(properties) {
    return getReportObjectData(exports.LOOK_VIDEO, properties);
}
exports.getLookVideoReportData = getLookVideoReportData;
//获取 分享录屏 上报对象
function getShareGameRecordReportData(properties) {
    return getReportObjectData(exports.SHARE_GAME_RECORD, properties);
}
exports.getShareGameRecordReportData = getShareGameRecordReportData;
//获取 激励失败派发失败拉取分享获得奖励
function getLookVideoFailShareReportData(properties) {
    return getReportObjectData(exports.LOOK_VIDEO_FAIL_TO_SHARE, properties);
}
exports.getLookVideoFailShareReportData = getLookVideoFailShareReportData;
//获取 添加桌面
function getAddShortcutReportData(properties) {
    return getReportObjectData(exports.ADD_SHORTCUT, properties);
}
exports.getAddShortcutReportData = getAddShortcutReportData;
//获取 加载或展示激励视频失败
function getVideoFailLoadOrShow(properties) {
    return getReportObjectData(exports.VIDEO_FAIL_LOAD_OR_SHOW, properties);
}
exports.getVideoFailLoadOrShow = getVideoFailLoadOrShow;
function getReportObjectData(srcType, properties) {
    var strings = [];
    if (typeof properties == 'string') {
        strings = [properties];
    }
    else {
        strings = [].concat(properties);
    }
    var obj = {};
    //key
    obj.key = srcType.key;
    obj.obj = {};
    //data
    for (var k in srcType.data) {
        var key = srcType.data[k];
        obj.obj[key] = strings.shift();
    }
    return obj;
}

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcbWluaVBhcmFtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQVlBLFVBQVU7QUFDRyxRQUFBLFVBQVUsR0FBb0I7SUFDdkMsR0FBRyxFQUFFLFdBQVc7SUFDaEIsSUFBSSxFQUFFLENBQUMsUUFBUSxDQUFDO0NBQ25CLENBQUE7QUFFRCxVQUFVO0FBQ0csUUFBQSxVQUFVLEdBQW9CO0lBQ3ZDLEdBQUcsRUFBRSxXQUFXO0lBQ2hCLElBQUksRUFBRSxDQUFDLFFBQVEsQ0FBQztDQUNuQixDQUFBO0FBRUQsVUFBVTtBQUNHLFFBQUEsa0JBQWtCLEdBQW9CO0lBQy9DLEdBQUcsRUFBRSxrQkFBa0I7SUFDdkIsSUFBSSxFQUFFLENBQUMsUUFBUSxDQUFDO0NBQ25CLENBQUE7QUFFRCxVQUFVO0FBQ0csUUFBQSxVQUFVLEdBQW9CO0lBQ3ZDLEdBQUcsRUFBRSxXQUFXO0lBQ2hCLElBQUksRUFBRSxDQUFDLFFBQVEsQ0FBQztDQUNuQixDQUFBO0FBRUQsTUFBTTtBQUNPLFFBQUEsaUJBQWlCLEdBQW9CO0lBQzlDLEdBQUcsRUFBRSxpQkFBaUI7SUFDdEIsSUFBSSxFQUFFLENBQUMsU0FBUyxDQUFDO0NBQ3BCLENBQUE7QUFFRCxtQkFBbUI7QUFDTixRQUFBLHdCQUF3QixHQUFvQjtJQUNyRCxHQUFHLEVBQUUsc0JBQXNCO0lBQzNCLElBQUksRUFBRSxDQUFDLFNBQVMsQ0FBQztDQUNwQixDQUFBO0FBRUQsUUFBUTtBQUNLLFFBQUEsdUJBQXVCLEdBQW9CO0lBQ3BELEdBQUcsRUFBRSxxQkFBcUI7SUFDMUIsSUFBSSxFQUFFLENBQUMsTUFBTSxFQUFFLEtBQUssQ0FBQztDQUN4QixDQUFBO0FBRUQsUUFBUTtBQUNLLFFBQUEsWUFBWSxHQUFvQjtJQUN6QyxHQUFHLEVBQUUsYUFBYTtJQUNsQixJQUFJLEVBQUUsQ0FBQyxTQUFTLENBQUM7Q0FDcEIsQ0FBQTtBQUVELGNBQWM7QUFDZCxTQUFnQixzQkFBc0IsQ0FBQyxVQUE2QjtJQUNoRSxPQUFPLG1CQUFtQixDQUFDLGtCQUFVLEVBQUUsVUFBVSxDQUFDLENBQUM7QUFDdkQsQ0FBQztBQUZELHdEQUVDO0FBRUQsY0FBYztBQUNkLFNBQWdCLHNCQUFzQixDQUFDLFVBQTZCO0lBQ2hFLE9BQU8sbUJBQW1CLENBQUMsa0JBQVUsRUFBRSxVQUFVLENBQUMsQ0FBQztBQUN2RCxDQUFDO0FBRkQsd0RBRUM7QUFFRCxjQUFjO0FBQ2QsU0FBZ0IsNkJBQTZCLENBQUMsVUFBNkI7SUFDdkUsT0FBTyxtQkFBbUIsQ0FBQywwQkFBa0IsRUFBRSxVQUFVLENBQUMsQ0FBQztBQUMvRCxDQUFDO0FBRkQsc0VBRUM7QUFFRCxrQkFBa0I7QUFDbEIsU0FBZ0Isc0JBQXNCLENBQUMsVUFBNkI7SUFDaEUsT0FBTyxtQkFBbUIsQ0FBQyxrQkFBVSxFQUFFLFVBQVUsQ0FBQyxDQUFDO0FBQ3ZELENBQUM7QUFGRCx3REFFQztBQUVELGNBQWM7QUFDZCxTQUFnQiw0QkFBNEIsQ0FBQyxVQUE2QjtJQUN0RSxPQUFPLG1CQUFtQixDQUFDLHlCQUFpQixFQUFFLFVBQVUsQ0FBQyxDQUFDO0FBQzlELENBQUM7QUFGRCxvRUFFQztBQUVELHFCQUFxQjtBQUNyQixTQUFnQiwrQkFBK0IsQ0FBQyxVQUE2QjtJQUN6RSxPQUFPLG1CQUFtQixDQUFDLGdDQUF3QixFQUFFLFVBQVUsQ0FBQyxDQUFDO0FBQ3JFLENBQUM7QUFGRCwwRUFFQztBQUVELFNBQVM7QUFDVCxTQUFnQix3QkFBd0IsQ0FBQyxVQUE2QjtJQUNsRSxPQUFPLG1CQUFtQixDQUFDLG9CQUFZLEVBQUUsVUFBVSxDQUFDLENBQUM7QUFDekQsQ0FBQztBQUZELDREQUVDO0FBRUQsZ0JBQWdCO0FBQ2hCLFNBQWdCLHNCQUFzQixDQUFDLFVBQTZCO0lBQ2hFLE9BQU8sbUJBQW1CLENBQUMsK0JBQXVCLEVBQUUsVUFBVSxDQUFDLENBQUM7QUFDcEUsQ0FBQztBQUZELHdEQUVDO0FBRUQsU0FBUyxtQkFBbUIsQ0FBQyxPQUF3QixFQUFFLFVBQTZCO0lBQ2hGLElBQUksT0FBTyxHQUFhLEVBQUUsQ0FBQztJQUMzQixJQUFJLE9BQU8sVUFBVSxJQUFJLFFBQVEsRUFBRTtRQUMvQixPQUFPLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQztLQUMxQjtTQUFNO1FBQ0gsT0FBTyxHQUFHLEVBQUUsQ0FBQyxNQUFNLENBQUMsVUFBVSxDQUFDLENBQUM7S0FDbkM7SUFDRCxJQUFJLEdBQUcsR0FBcUIsRUFBRSxDQUFDO0lBQy9CLEtBQUs7SUFDTCxHQUFHLENBQUMsR0FBRyxHQUFHLE9BQU8sQ0FBQyxHQUFHLENBQUM7SUFDdEIsR0FBRyxDQUFDLEdBQUcsR0FBRyxFQUFFLENBQUM7SUFDYixNQUFNO0lBQ04sS0FBSyxJQUFJLENBQUMsSUFBSSxPQUFPLENBQUMsSUFBSSxFQUFFO1FBQ3hCLElBQUksR0FBRyxHQUFHLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDMUIsR0FBRyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxPQUFPLENBQUMsS0FBSyxFQUFFLENBQUM7S0FDbEM7SUFDRCxPQUFPLEdBQUcsQ0FBQztBQUNmLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvL1xuZXhwb3J0IGludGVyZmFjZSByZXBvcnRPYmplY3REYXRhIHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBvYmo6IG9iamVjdDtcbn1cblxuLy9cbmV4cG9ydCBpbnRlcmZhY2UgQ29uc3RSZXBvcnRUeXBlIHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBkYXRhOiBzdHJpbmdbXTtcbn1cblxuLy/mi4nlj5bmv4DlirHop4bpopHor7fmsYJcbmV4cG9ydCBjb25zdCBMT0FEX1ZJREVPOiBDb25zdFJlcG9ydFR5cGUgPSB7XG4gICAga2V5OiAnbG9hZFZpZGVvJyxcbiAgICBkYXRhOiBbJ3NvdXJjZSddLFxufVxuXG4vL+aIkOWKn+eIhuWFiea/gOWKseinhumikVxuZXhwb3J0IGNvbnN0IFNIT1dfVklERU86IENvbnN0UmVwb3J0VHlwZSA9IHtcbiAgICBrZXk6ICdzaG93VmlkZW8nLFxuICAgIGRhdGE6IFsnc291cmNlJ10sXG59XG5cbi8v5o+Q5YmN5YWz6Zet5r+A5Yqx6KeG6aKRXG5leHBvcnQgY29uc3QgQkVGT1JFX0NMT1NFX1ZJREVPOiBDb25zdFJlcG9ydFR5cGUgPSB7XG4gICAga2V5OiAnYmVmb3JlQ2xvc2VWaWRlbycsXG4gICAgZGF0YTogWydzb3VyY2UnXSxcbn1cblxuLy/miJDlip/op4LnnIvmv4DlirHop4bpopFcbmV4cG9ydCBjb25zdCBMT09LX1ZJREVPOiBDb25zdFJlcG9ydFR5cGUgPSB7XG4gICAga2V5OiAnbG9va1ZpZGVvJyxcbiAgICBkYXRhOiBbJ3NvdXJjZSddLFxufVxuXG4vL+WIhuS6q+W9leWxj1xuZXhwb3J0IGNvbnN0IFNIQVJFX0dBTUVfUkVDT1JEOiBDb25zdFJlcG9ydFR5cGUgPSB7XG4gICAga2V5OiAnc2hhcmVHYW1lUmVjb3JkJyxcbiAgICBkYXRhOiBbJ2V4cGxhaW4nXSxcbn1cblxuLy/mv4DlirHop4bpopHmtL7lj5HlpLHotKUg5ouJ5Y+W5YiG5Lqr6I635b6X5aWW5YqxXG5leHBvcnQgY29uc3QgTE9PS19WSURFT19GQUlMX1RPX1NIQVJFOiBDb25zdFJlcG9ydFR5cGUgPSB7XG4gICAga2V5OiAnbG9va1ZpZGVvRmFpbFRvU2hhcmUnLFxuICAgIGRhdGE6IFsnZXhwbGFpbiddXG59XG5cbi8v5r+A5Yqx6KeG6aKR6ZSZ6K+vXG5leHBvcnQgY29uc3QgVklERU9fRkFJTF9MT0FEX09SX1NIT1c6IENvbnN0UmVwb3J0VHlwZSA9IHtcbiAgICBrZXk6ICd2aWRlb0ZhaWxMb2FkT3JTaG93JyxcbiAgICBkYXRhOiBbJ2NvZGUnLCAnbXNnJ10sXG59XG5cbi8v5re75Yqg5qGM6Z2i5LqL5Lu2XG5leHBvcnQgY29uc3QgQUREX1NIT1JUQ1VUOiBDb25zdFJlcG9ydFR5cGUgPSB7XG4gICAga2V5OiAnYWRkU2hvcnRjdXQnLFxuICAgIGRhdGE6IFsnZXhwbGFpbiddXG59XG5cbi8v6I635Y+WIOaLieWPluW5v+WRiiDkuIrmiqXlr7nosaFcbmV4cG9ydCBmdW5jdGlvbiBnZXRMb2FkVmlkZW9SZXBvcnREYXRhKHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgcmV0dXJuIGdldFJlcG9ydE9iamVjdERhdGEoTE9BRF9WSURFTywgcHJvcGVydGllcyk7XG59XG5cbi8v6I635Y+WIOWxleekuuW5v+WRiiDkuIrmiqXlr7nosaFcbmV4cG9ydCBmdW5jdGlvbiBnZXRTaG93VmlkZW9SZXBvcnREYXRhKHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgcmV0dXJuIGdldFJlcG9ydE9iamVjdERhdGEoU0hPV19WSURFTywgcHJvcGVydGllcyk7XG59XG5cbi8v6I635Y+WIOaPkOWJjeWFs+mXrSDkuIrmiqXlr7nosaFcbmV4cG9ydCBmdW5jdGlvbiBnZXRCZWZvcmVDbG9zZVZpZGVvUmVwb3J0RGF0YShwcm9wZXJ0aWVzOiBzdHJpbmdbXSB8IHN0cmluZyk6IHJlcG9ydE9iamVjdERhdGEge1xuICAgIHJldHVybiBnZXRSZXBvcnRPYmplY3REYXRhKEJFRk9SRV9DTE9TRV9WSURFTywgcHJvcGVydGllcyk7XG59XG5cbi8v6I635Y+WIOaIkOWKn+ingueci+a/gOWKseinhumikSDkuIrmiqXlr7nosaFcbmV4cG9ydCBmdW5jdGlvbiBnZXRMb29rVmlkZW9SZXBvcnREYXRhKHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgcmV0dXJuIGdldFJlcG9ydE9iamVjdERhdGEoTE9PS19WSURFTywgcHJvcGVydGllcyk7XG59XG5cbi8v6I635Y+WIOWIhuS6q+W9leWxjyDkuIrmiqXlr7nosaFcbmV4cG9ydCBmdW5jdGlvbiBnZXRTaGFyZUdhbWVSZWNvcmRSZXBvcnREYXRhKHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgcmV0dXJuIGdldFJlcG9ydE9iamVjdERhdGEoU0hBUkVfR0FNRV9SRUNPUkQsIHByb3BlcnRpZXMpO1xufVxuXG4vL+iOt+WPliDmv4DlirHlpLHotKXmtL7lj5HlpLHotKXmi4nlj5bliIbkuqvojrflvpflpZblirFcbmV4cG9ydCBmdW5jdGlvbiBnZXRMb29rVmlkZW9GYWlsU2hhcmVSZXBvcnREYXRhKHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgcmV0dXJuIGdldFJlcG9ydE9iamVjdERhdGEoTE9PS19WSURFT19GQUlMX1RPX1NIQVJFLCBwcm9wZXJ0aWVzKTtcbn1cblxuLy/ojrflj5Yg5re75Yqg5qGM6Z2iXG5leHBvcnQgZnVuY3Rpb24gZ2V0QWRkU2hvcnRjdXRSZXBvcnREYXRhKHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgcmV0dXJuIGdldFJlcG9ydE9iamVjdERhdGEoQUREX1NIT1JUQ1VULCBwcm9wZXJ0aWVzKTtcbn1cblxuLy/ojrflj5Yg5Yqg6L295oiW5bGV56S65r+A5Yqx6KeG6aKR5aSx6LSlXG5leHBvcnQgZnVuY3Rpb24gZ2V0VmlkZW9GYWlsTG9hZE9yU2hvdyhwcm9wZXJ0aWVzOiBzdHJpbmdbXSB8IHN0cmluZyk6IHJlcG9ydE9iamVjdERhdGEge1xuICAgIHJldHVybiBnZXRSZXBvcnRPYmplY3REYXRhKFZJREVPX0ZBSUxfTE9BRF9PUl9TSE9XLCBwcm9wZXJ0aWVzKTtcbn1cblxuZnVuY3Rpb24gZ2V0UmVwb3J0T2JqZWN0RGF0YShzcmNUeXBlOiBDb25zdFJlcG9ydFR5cGUsIHByb3BlcnRpZXM6IHN0cmluZ1tdIHwgc3RyaW5nKTogcmVwb3J0T2JqZWN0RGF0YSB7XG4gICAgbGV0IHN0cmluZ3M6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHR5cGVvZiBwcm9wZXJ0aWVzID09ICdzdHJpbmcnKSB7XG4gICAgICAgIHN0cmluZ3MgPSBbcHJvcGVydGllc107XG4gICAgfSBlbHNlIHtcbiAgICAgICAgc3RyaW5ncyA9IFtdLmNvbmNhdChwcm9wZXJ0aWVzKTtcbiAgICB9XG4gICAgbGV0IG9iaiA9IDxyZXBvcnRPYmplY3REYXRhPnt9O1xuICAgIC8va2V5XG4gICAgb2JqLmtleSA9IHNyY1R5cGUua2V5O1xuICAgIG9iai5vYmogPSB7fTtcbiAgICAvL2RhdGFcbiAgICBmb3IgKGxldCBrIGluIHNyY1R5cGUuZGF0YSkge1xuICAgICAgICBsZXQga2V5ID0gc3JjVHlwZS5kYXRhW2tdO1xuICAgICAgICBvYmoub2JqW2tleV0gPSBzdHJpbmdzLnNoaWZ0KCk7XG4gICAgfVxuICAgIHJldHVybiBvYmo7XG59XG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cbiJdfQ==