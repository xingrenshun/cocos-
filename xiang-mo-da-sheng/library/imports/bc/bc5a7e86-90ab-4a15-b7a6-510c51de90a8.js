"use strict";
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