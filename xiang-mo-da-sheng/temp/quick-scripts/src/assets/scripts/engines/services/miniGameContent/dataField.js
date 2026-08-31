"use strict";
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