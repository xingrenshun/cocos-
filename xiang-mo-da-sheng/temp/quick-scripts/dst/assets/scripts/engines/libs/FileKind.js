
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/FileKind.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bc5a76GkKtKFbemUQxR3pCo', 'FileKind');
// scripts/engines/libs/FileKind.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileKind = void 0;
/**
 * 文件类
 */
var FileKind;
(function (FileKind) {
    /** 资源解析 */
    var ResParseType;
    (function (ResParseType) {
        /** 一条数据 */
        ResParseType["ITEM"] = "#";
        /** 一个字段 */
        ResParseType["SUB_ITEM"] = "&";
        ResParseType["SUB_ITEM2"] = "_";
        /** 大段数据 */
        ResParseType["BIG_ITEM"] = "\r\n";
        /** 大段数据 */
        ResParseType["BIG_ITEM2"] = "\n";
    })(ResParseType = FileKind.ResParseType || (FileKind.ResParseType = {}));
})(FileKind = exports.FileKind || (exports.FileKind = {}));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xcRmlsZUtpbmQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7O0dBRUc7QUFDSCxJQUFpQixRQUFRLENBY3hCO0FBZEQsV0FBaUIsUUFBUTtJQUVyQixXQUFXO0lBQ1gsSUFBWSxZQVVYO0lBVkQsV0FBWSxZQUFZO1FBQ3BCLFdBQVc7UUFDWCwwQkFBVSxDQUFBO1FBQ1YsV0FBVztRQUNYLDhCQUFjLENBQUE7UUFDZCwrQkFBZSxDQUFBO1FBQ2YsV0FBVztRQUNYLGlDQUFpQixDQUFBO1FBQ2pCLFdBQVc7UUFDWCxnQ0FBZ0IsQ0FBQTtJQUNwQixDQUFDLEVBVlcsWUFBWSxHQUFaLHFCQUFZLEtBQVoscUJBQVksUUFVdkI7QUFDTCxDQUFDLEVBZGdCLFFBQVEsR0FBUixnQkFBUSxLQUFSLGdCQUFRLFFBY3hCIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiDmlofku7bnsbtcbiAqL1xuZXhwb3J0IG5hbWVzcGFjZSBGaWxlS2luZCB7XG4gICAgXG4gICAgLyoqIOi1hOa6kOino+aekCAqL1xuICAgIGV4cG9ydCBlbnVtIFJlc1BhcnNlVHlwZSB7XG4gICAgICAgIC8qKiDkuIDmnaHmlbDmja4gKi9cbiAgICAgICAgSVRFTSA9ICcjJyxcbiAgICAgICAgLyoqIOS4gOS4quWtl+autSAqL1xuICAgICAgICBTVUJfSVRFTSA9ICcmJyxcbiAgICAgICAgU1VCX0lURU0yID0gJ18nLFxuICAgICAgICAvKiog5aSn5q615pWw5o2uICovXG4gICAgICAgIEJJR19JVEVNID0gJ1xcclxcbicsXG4gICAgICAgIC8qKiDlpKfmrrXmlbDmja4gKi9cbiAgICAgICAgQklHX0lURU0yID0gJ1xcbicsXG4gICAgfVxufSJdfQ==