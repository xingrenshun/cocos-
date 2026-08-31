
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/System/InputSystem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcU3lzdGVtXFxJbnB1dFN5c3RlbS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1REFBMEQ7QUFDMUQsaURBQTRDO0FBQzVDLGdDQUFpRDtBQUdqRDtJQUF5QywrQkFBVTtJQUFuRDtRQUFBLHFFQWtDQztRQWpDRyxnQkFBVSxHQUFXLE1BQU0sQ0FBQztRQUVwQixtQkFBYSxHQUFhLElBQUksQ0FBQztRQVF0QixtQkFBYSxHQUFZLHFCQUFxQixDQUFDO1FBQ3hELGlCQUFXLEdBQWdCLGlCQUFVLENBQUMsS0FBSyxDQUFDOztJQXNCeEQsQ0FBQztJQTlCRyxzQkFBVyxvQ0FBVzthQUl0QjtZQUNJLE9BQU8sSUFBSSxDQUFDLGFBQWEsQ0FBQztRQUM5QixDQUFDO2FBTkQsVUFBdUIsS0FBYTtZQUNoQyxJQUFJLENBQUMsYUFBYSxHQUFHLEtBQUssQ0FBQztZQUMzQixnQ0FBZ0M7UUFDcEMsQ0FBQzs7O09BQUE7SUFNRCxzQkFBVyxrQ0FBUzthQUFwQjtZQUNJLE9BQU8sSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUM1QixDQUFDO2FBQ0QsVUFBcUIsS0FBSztZQUN0QixJQUFJLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQztZQUN6QixJQUFJLENBQUMsR0FBRyxDQUFDLEtBQUssRUFBQyxLQUFLLENBQUMsQ0FBQztZQUN0QixxQkFBUSxFQUFFLENBQUMsZUFBZSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsYUFBYSxFQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQztRQUMvRSxDQUFDOzs7T0FMQTtJQU9NLGdDQUFVLEdBQWpCO1FBQ0ksaUJBQU0sVUFBVSxXQUFFLENBQUM7UUFDbkIsSUFBSSxJQUFJLEdBQUcscUJBQVEsRUFBRSxDQUFDLGVBQWUsQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQ3JFLElBQUcsSUFBSSxFQUFDO1lBQ0osSUFBSSxDQUFDLFdBQVcsR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDbkM7UUFDRCxJQUFJLENBQUMsR0FBRyxDQUFDLE9BQU8sQ0FBQyxDQUFDO0lBQ3RCLENBQUM7SUFFWSxtQ0FBYSxHQUExQixVQUEyQixHQUFXOzs7Ozs7S0FFckM7SUFDTCxrQkFBQztBQUFELENBbENBLEFBa0NDLENBbEN3QyxvQkFBVSxHQWtDbEQiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCwgeyBzZXJ2aWNlcyB9IGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCBTeXN0ZW1CYXNlIGZyb20gXCIuLi9CYXNlL1N5c3RlbUJhc2VcIjtcbmltcG9ydCB7IEdBTUVfRVZFTlQsIElOUFVUX1RZUEUgfSBmcm9tIFwiLi4vRW51bVwiO1xuaW1wb3J0IG1haW5Sb290IGZyb20gXCIuLi9NYWluUm9vdFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbnB1dFN5c3RlbSBleHRlbmRzIFN5c3RlbUJhc2V7XG4gICAgc3lzdGVtTmFtZTogc3RyaW5nID0gXCLovpPlhaXns7vnu59cIjtcblxuICAgIHByaXZhdGUgbV9pbnB1dFN3aXRjaCA6IGJvb2xlYW4gPSB0cnVlO1xuICAgIHB1YmxpYyBzZXQgZW5hYmxlSW5wdXQodmFsdWU6Ym9vbGVhbil7XG4gICAgICAgIHRoaXMubV9pbnB1dFN3aXRjaCA9IHZhbHVlO1xuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIuS/ruaUueS6hui+k+WFpeW8gOWFs1wiLHZhbHVlKTtcbiAgICB9XG4gICAgcHVibGljIGdldCBlbmFibGVJbnB1dCgpe1xuICAgICAgICByZXR1cm4gdGhpcy5tX2lucHV0U3dpdGNoO1xuICAgIH1cbiAgICBwcml2YXRlIHJlYWRvbmx5IGlucHV0VHlwZVNhdmUgOiBzdHJpbmcgPSAnaW5wdXRfaW5wdXRUeXBlU2F2ZSc7XG4gICAgcHJpdmF0ZSBtX2lucHV0VHlwZSA6IElOUFVUX1RZUEUgPSBJTlBVVF9UWVBFLlJJR0hUO1xuICAgIHB1YmxpYyBnZXQgSW5wdXRUeXBlKCl7XG4gICAgICAgIHJldHVybiB0aGlzLm1faW5wdXRUeXBlO1xuICAgIH1cbiAgICBwdWJsaWMgc2V0IElucHV0VHlwZSh2YWx1ZSl7XG4gICAgICAgIHRoaXMubV9pbnB1dFR5cGUgPSB2YWx1ZTtcbiAgICAgICAgdGhpcy5Mb2coXCLorr7nva7kuLpcIix2YWx1ZSk7XG4gICAgICAgIHNlcnZpY2VzKCkubG9jYWxTdG9yYWdlU3J2LnNldFN0b3JhZ2UodGhpcy5pbnB1dFR5cGVTYXZlLHRoaXMubV9pbnB1dFR5cGUpO1xuICAgIH1cblxuICAgIHB1YmxpYyBTeXN0ZW1Jbml0KCl7XG4gICAgICAgIHN1cGVyLlN5c3RlbUluaXQoKTtcbiAgICAgICAgbGV0IHR5cGUgPSBzZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5nZXRTdG9yYWdlKHRoaXMuaW5wdXRUeXBlU2F2ZSk7XG4gICAgICAgIGlmKHR5cGUpe1xuICAgICAgICAgICAgdGhpcy5tX2lucHV0VHlwZSA9IE51bWJlcih0eXBlKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLkxvZyhcIuWIneWni+WMluWujOaIkFwiKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgYXN5bmMgT25EaXJMb25nRG93bihkaXI6Y2MuVmVjMil7XG5cbiAgICB9XG59Il19