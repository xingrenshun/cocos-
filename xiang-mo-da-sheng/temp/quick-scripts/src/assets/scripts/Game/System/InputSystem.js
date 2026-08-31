"use strict";
cc._RF.push(module, 'cc8bfw3SvNHEoa/PmJH8FbE', 'InputSystem');
// scripts/Game/System/InputSystem.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var SystemBase_1 = require("../Base/SystemBase");
var Enum_1 = require("../Enum");
var InputSystem = /** @class */ (function (_super) {
    __extends(InputSystem, _super);
    function InputSystem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.systemName = "输入系统";
        _this.m_inputSwitch = true;
        _this.inputTypeSave = 'input_inputTypeSave';
        _this.m_inputType = Enum_1.INPUT_TYPE.RIGHT;
        return _this;
    }
    Object.defineProperty(InputSystem.prototype, "enableInput", {
        get: function () {
            return this.m_inputSwitch;
        },
        set: function (value) {
            this.m_inputSwitch = value;
            // console.log("修改了输入开关",value);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(InputSystem.prototype, "InputType", {
        get: function () {
            return this.m_inputType;
        },
        set: function (value) {
            this.m_inputType = value;
            this.Log("设置为", value);
            gameEngine_1.services().localStorageSrv.setStorage(this.inputTypeSave, this.m_inputType);
        },
        enumerable: false,
        configurable: true
    });
    InputSystem.prototype.SystemInit = function () {
        _super.prototype.SystemInit.call(this);
        var type = gameEngine_1.services().localStorageSrv.getStorage(this.inputTypeSave);
        if (type) {
            this.m_inputType = Number(type);
        }
        this.Log("初始化完成");
    };
    InputSystem.prototype.OnDirLongDown = function (dir) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    return InputSystem;
}(SystemBase_1.default));
exports.default = InputSystem;

cc._RF.pop();