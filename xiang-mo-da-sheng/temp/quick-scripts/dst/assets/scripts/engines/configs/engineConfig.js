
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/configs/engineConfig.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ea828nD7IhHr4TMvb12NFRK', 'engineConfig');
// scripts/engines/configs/engineConfig.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameEvent = void 0;
var GameEvent;
(function (GameEvent) {
    //更换场景前
    GameEvent.CHANGE_SCENE_BEFORE = 'GameEvent.CHANGE_SCENE_BEFORE';
    //更换场景后
    GameEvent.CHANGE_SCENE_AFTER = 'GameEvent.CHANGE_SCENE_AFTER';
})(GameEvent = exports.GameEvent || (exports.GameEvent = {}));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29uZmlnc1xcZW5naW5lQ29uZmlnLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQWlCLFNBQVMsQ0FLekI7QUFMRCxXQUFpQixTQUFTO0lBQ3RCLE9BQU87SUFDTSw2QkFBbUIsR0FBVywrQkFBK0IsQ0FBQztJQUMzRSxPQUFPO0lBQ00sNEJBQWtCLEdBQVcsOEJBQThCLENBQUM7QUFDN0UsQ0FBQyxFQUxnQixTQUFTLEdBQVQsaUJBQVMsS0FBVCxpQkFBUyxRQUt6QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBuYW1lc3BhY2UgR2FtZUV2ZW50IHtcbiAgICAvL+abtOaNouWcuuaZr+WJjVxuICAgIGV4cG9ydCBjb25zdCBDSEFOR0VfU0NFTkVfQkVGT1JFOiBzdHJpbmcgPSAnR2FtZUV2ZW50LkNIQU5HRV9TQ0VORV9CRUZPUkUnO1xuICAgIC8v5pu05o2i5Zy65pmv5ZCOXG4gICAgZXhwb3J0IGNvbnN0IENIQU5HRV9TQ0VORV9BRlRFUjogc3RyaW5nID0gJ0dhbWVFdmVudC5DSEFOR0VfU0NFTkVfQUZURVInO1xufSJdfQ==