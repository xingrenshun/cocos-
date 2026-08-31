
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/services/miniGameContent/dataField.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '51c4cIS8PlJaocQGe8RykYE', 'dataField');
// scripts/engines/services/miniGameContent/dataField.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dataField = void 0;
var dataField;
(function (dataField) {
    //分组类型
    var RANK_GROUP;
    (function (RANK_GROUP) {
        RANK_GROUP["TT_USER"] = "ttUser";
    })(RANK_GROUP = dataField.RANK_GROUP || (dataField.RANK_GROUP = {}));
    //操作类型
    var OPERA_TYPE;
    (function (OPERA_TYPE) {
        OPERA_TYPE[OPERA_TYPE["COMMIT_SCORE"] = 0] = "COMMIT_SCORE";
        OPERA_TYPE[OPERA_TYPE["SHOW_SCORE"] = 1] = "SHOW_SCORE";
    })(OPERA_TYPE = dataField.OPERA_TYPE || (dataField.OPERA_TYPE = {}));
    //排行ID
    var RANK_ID;
    (function (RANK_ID) {
        RANK_ID["TRIPLE_JUMP"] = "triple";
        RANK_ID["JAVELIN"] = "javelin";
    })(RANK_ID = dataField.RANK_ID || (dataField.RANK_ID = {}));
})(dataField = exports.dataField || (exports.dataField = {}));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcc2VydmljZXNcXG1pbmlHYW1lQ29udGVudFxcZGF0YUZpZWxkLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQWlCLFNBQVMsQ0EyQnpCO0FBM0JELFdBQWlCLFNBQVM7SUFDdEIsTUFBTTtJQUNOLElBQVksVUFFWDtJQUZELFdBQVksVUFBVTtRQUNsQixnQ0FBa0IsQ0FBQTtJQUN0QixDQUFDLEVBRlcsVUFBVSxHQUFWLG9CQUFVLEtBQVYsb0JBQVUsUUFFckI7SUFFRCxNQUFNO0lBQ04sSUFBWSxVQUdYO0lBSEQsV0FBWSxVQUFVO1FBQ2xCLDJEQUFZLENBQUE7UUFDWix1REFBVSxDQUFBO0lBQ2QsQ0FBQyxFQUhXLFVBQVUsR0FBVixvQkFBVSxLQUFWLG9CQUFVLFFBR3JCO0lBRUQsTUFBTTtJQUNOLElBQVksT0FHWDtJQUhELFdBQVksT0FBTztRQUNmLGlDQUFzQixDQUFBO1FBQ3RCLDhCQUFtQixDQUFBO0lBQ3ZCLENBQUMsRUFIVyxPQUFPLEdBQVAsaUJBQU8sS0FBUCxpQkFBTyxRQUdsQjtBQVdMLENBQUMsRUEzQmdCLFNBQVMsR0FBVCxpQkFBUyxLQUFULGlCQUFTLFFBMkJ6QiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBuYW1lc3BhY2UgZGF0YUZpZWxkIHtcbiAgICAvL+WIhue7hOexu+Wei1xuICAgIGV4cG9ydCBlbnVtIFJBTktfR1JPVVAge1xuICAgICAgICBUVF9VU0VSID0gJ3R0VXNlcidcbiAgICB9XG5cbiAgICAvL+aTjeS9nOexu+Wei1xuICAgIGV4cG9ydCBlbnVtIE9QRVJBX1RZUEUge1xuICAgICAgICBDT01NSVRfU0NPUkUsXG4gICAgICAgIFNIT1dfU0NPUkUsXG4gICAgfVxuXG4gICAgLy/mjpLooYxJRFxuICAgIGV4cG9ydCBlbnVtIFJBTktfSUQge1xuICAgICAgICBUUklQTEVfSlVNUCA9ICd0cmlwbGUnLCAgICAgLy/kuInnuqfot7NcbiAgICAgICAgSkFWRUxJTiA9ICdqYXZlbGluJywgICAgICAgIC8v5qCH5p6qXG4gICAgfVxuXG4gICAgLy/mjpLooYzphY3nva5cbiAgICBleHBvcnQgaW50ZXJmYWNlIFJhbmtJbnRlcmZhY2Uge1xuICAgICAgICAvL+aTjeS9nOexu+Wei1xuICAgICAgICBvcGVyYVR5cGU6IE9QRVJBX1RZUEU7XG4gICAgICAgIC8v5YiG57uESURcbiAgICAgICAgcmFua0lkOiBSQU5LX0lEO1xuICAgICAgICAvL+WIhuaVsFxuICAgICAgICBzY29yZT86IG51bWJlcjtcbiAgICB9XG59Il19