
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Const.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'db95edyQ3RJbJ+k4R15vjrG', 'Const');
// scripts/Game/Const.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dirList = exports.HALF_HEIGHT = exports.HALF_WIDTH = exports.MODE_NAME_MAP = exports.ANGLE_TO_RADIAN = exports.RADIAN_TO_ANGLE = void 0;
exports.RADIAN_TO_ANGLE = 57.29577951308232;
exports.ANGLE_TO_RADIAN = 0.017453292519943295;
exports.MODE_NAME_MAP = {
    0: '普通模式',
    1: '最新关卡模式',
    3: '神奇汉字',
    4: '玩梗消除',
    5: '连线达人',
    6: '普通模式',
    7: '普通模式',
    8: '普通模式',
};
function HALF_WIDTH() {
    return cc.winSize.width * 0.5;
}
exports.HALF_WIDTH = HALF_WIDTH;
function HALF_HEIGHT() {
    return cc.winSize.height * 0.5;
}
exports.HALF_HEIGHT = HALF_HEIGHT;
exports.dirList = [
    { x: 0, y: -1 },
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 }
];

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcQ29uc3QudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRWEsUUFBQSxlQUFlLEdBQVcsaUJBQWlCLENBQUM7QUFDNUMsUUFBQSxlQUFlLEdBQVcsb0JBQW9CLENBQUM7QUFFL0MsUUFBQSxhQUFhLEdBQWlCO0lBQ3ZDLENBQUMsRUFBRSxNQUFNO0lBQ1QsQ0FBQyxFQUFFLFFBQVE7SUFDWCxDQUFDLEVBQUUsTUFBTTtJQUNULENBQUMsRUFBRSxNQUFNO0lBQ1QsQ0FBQyxFQUFFLE1BQU07SUFDVCxDQUFDLEVBQUUsTUFBTTtJQUNULENBQUMsRUFBRSxNQUFNO0lBQ1QsQ0FBQyxFQUFFLE1BQU07Q0FHWixDQUFDO0FBRUYsU0FBZ0IsVUFBVTtJQUN0QixPQUFPLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQztBQUNsQyxDQUFDO0FBRkQsZ0NBRUM7QUFDRCxTQUFnQixXQUFXO0lBQ3ZCLE9BQU8sRUFBRSxDQUFDLE9BQU8sQ0FBQyxNQUFNLEdBQUcsR0FBRyxDQUFDO0FBQ25DLENBQUM7QUFGRCxrQ0FFQztBQUVZLFFBQUEsT0FBTyxHQUFHO0lBQ25CLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUU7SUFDZixFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRTtJQUNkLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUU7SUFDZixFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRTtDQUNqQixDQUFBIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgSU1vZGVOYW1lTWFwIH0gZnJvbSBcIi4vSW50ZXJmYWNlXCI7XG5cbmV4cG9ydCBjb25zdCBSQURJQU5fVE9fQU5HTEU6IG51bWJlciA9IDU3LjI5NTc3OTUxMzA4MjMyO1xuZXhwb3J0IGNvbnN0IEFOR0xFX1RPX1JBRElBTjogbnVtYmVyID0gMC4wMTc0NTMyOTI1MTk5NDMyOTU7XG5cbmV4cG9ydCBjb25zdCBNT0RFX05BTUVfTUFQOiBJTW9kZU5hbWVNYXAgPSB7XG4gICAgMDogJ+aZrumAmuaooeW8jycsXG4gICAgMTogJ+acgOaWsOWFs+WNoeaooeW8jycsXG4gICAgMzogJ+elnuWlh+axieWtlycsXG4gICAgNDogJ+eOqeail+a2iOmZpCcsXG4gICAgNTogJ+i/nue6v+i+vuS6uicsXG4gICAgNjogJ+aZrumAmuaooeW8jycsXG4gICAgNzogJ+aZrumAmuaooeW8jycsXG4gICAgODogJ+aZrumAmuaooeW8jycsXG5cbiAgICAvL1RPRE8g5paw5qih5byP6K+355yL6L+Z6YeMXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gSEFMRl9XSURUSCgpOiBudW1iZXIge1xuICAgIHJldHVybiBjYy53aW5TaXplLndpZHRoICogMC41O1xufVxuZXhwb3J0IGZ1bmN0aW9uIEhBTEZfSEVJR0hUKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIGNjLndpblNpemUuaGVpZ2h0ICogMC41O1xufVxuXG5leHBvcnQgY29uc3QgZGlyTGlzdCA9IFtcbiAgICB7IHg6IDAsIHk6IC0xIH0sXG4gICAgeyB4OiAxLCB5OiAwIH0sXG4gICAgeyB4OiAtMSwgeTogMCB9LFxuICAgIHsgeDogMCwgeTogMSB9XG5dIl19