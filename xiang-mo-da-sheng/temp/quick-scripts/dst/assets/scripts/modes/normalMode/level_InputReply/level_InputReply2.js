
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/modes/normalMode/level_InputReply/level_InputReply2.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e7b4c/CLotJy5o08c5nr7/E', 'level_InputReply2');
// scripts/modes/normalMode/level_InputReply/level_InputReply2.ts

"use strict";
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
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
var level_InputReply_1 = require("./level_InputReply");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Level_InputReply2 = /** @class */ (function (_super) {
    __extends(Level_InputReply2, _super);
    function Level_InputReply2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.Reply = ['那你绝对是真爱', '你可真是个好人', '泪目', '你是懂爱情的'];
        return _this;
        // update (dt) {}
    }
    Level_InputReply2 = __decorate([
        ccclass
    ], Level_InputReply2);
    return Level_InputReply2;
}(level_InputReply_1.default));
exports.default = Level_InputReply2;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbW9kZXNcXG5vcm1hbE1vZGVcXGxldmVsX0lucHV0UmVwbHlcXGxldmVsX0lucHV0UmVwbHkyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxvQkFBb0I7QUFDcEIsd0VBQXdFO0FBQ3hFLG1CQUFtQjtBQUNuQixrRkFBa0Y7QUFDbEYsOEJBQThCO0FBQzlCLGtGQUFrRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBT2xGLHVEQUFrRDtBQUc1QyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUErQyxxQ0FBZ0I7SUFBL0Q7UUFBQSxxRUFPQztRQUxhLFdBQUssR0FBVSxDQUFDLFNBQVMsRUFBQyxTQUFTLEVBQUMsSUFBSSxFQUFDLFFBQVEsQ0FBQyxDQUFBOztRQUk1RCxpQkFBaUI7SUFDckIsQ0FBQztJQVBvQixpQkFBaUI7UUFEckMsT0FBTztPQUNhLGlCQUFpQixDQU9yQztJQUFELHdCQUFDO0NBUEQsQUFPQyxDQVA4QywwQkFBZ0IsR0FPOUQ7a0JBUG9CLGlCQUFpQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8vIExlYXJuIFR5cGVTY3JpcHQ6XG4vLyAgLSBodHRwczovL2RvY3MuY29jb3MuY29tL2NyZWF0b3IvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci9tYW51YWwvZW4vc2NyaXB0aW5nL3JlZmVyZW5jZS9hdHRyaWJ1dGVzLmh0bWxcbi8vIExlYXJuIGxpZmUtY3ljbGUgY2FsbGJhY2tzOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yL21hbnVhbC9lbi9zY3JpcHRpbmcvbGlmZS1jeWNsZS1jYWxsYmFja3MuaHRtbFxuXG5pbXBvcnQgTzFIRCwgeyBtYW5hZ2VycyB9IGZyb20gXCIuLi8uLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBOb3JtYWxMZXZlbEJhc2UgZnJvbSBcIi4uLy4uLy4uL0dhbWUvQmFzZS9MZXZlbEJhc2VcIjtcbmltcG9ydCB7IFBBR0UgfSBmcm9tIFwiLi4vLi4vLi4vR2FtZS9FbnVtXCI7XG5pbXBvcnQgeyBJV2luUGFnZVByYW1zIH0gZnJvbSBcIi4uLy4uLy4uL0dhbWUvSW50ZXJmYWNlXCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uLy4uLy4uL0dhbWUvTWFpblJvb3RcIjtcbmltcG9ydCBMZXZlbF9JbnB1dFJlcGx5IGZyb20gXCIuL2xldmVsX0lucHV0UmVwbHlcIjtcblxuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIExldmVsX0lucHV0UmVwbHkyIGV4dGVuZHMgTGV2ZWxfSW5wdXRSZXBseSB7XG5cbiAgICBwcm90ZWN0ZWQgUmVwbHk6c3RyaW5nW109WyfpgqPkvaDnu53lr7nmmK/nnJ/niLEnLCfkvaDlj6/nnJ/mmK/kuKrlpb3kuronLCfms6rnm64nLCfkvaDmmK/mh4LniLHmg4XnmoQnXVxuXG5cbiAgIFxuICAgIC8vIHVwZGF0ZSAoZHQpIHt9XG59XG4iXX0=