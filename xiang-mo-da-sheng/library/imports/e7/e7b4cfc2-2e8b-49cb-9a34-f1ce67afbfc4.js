"use strict";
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