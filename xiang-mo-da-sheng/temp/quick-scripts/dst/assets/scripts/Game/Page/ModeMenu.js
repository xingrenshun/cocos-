
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/ModeMenu.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b598cl1M8FMYqK4IIG+1iwG', 'ModeMenu');
// scripts/Game/Page/ModeMenu.ts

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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var gameConfig_1 = require("../../engines/configs/gameConfig");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var PageBase_1 = require("../Base/PageBase");
var ModeBtn_1 = require("../Obj/ModeBtn");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property, menu = _a.menu, disallowMultiple = _a.disallowMultiple;
var ModeMenu = /** @class */ (function (_super) {
    __extends(ModeMenu, _super);
    function ModeMenu() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_mainView = null;
        _this.m_modeBtnPrfab = null;
        return _this;
    }
    ModeMenu.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, void 0, function () {
            var array, index, element, node, com;
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                array = gameConfig_1.default.MENU_SHOW_MODE;
                // let array =[17,14,8,7,1,2,3,11,20]
                for (index = 0; index < array.length; index++) {
                    element = array[index];
                    if (Object.values(gameMode_json_1.GAME_MODE).includes(element)) {
                        console.debug('more mode', element);
                        node = cc.instantiate(this.m_modeBtnPrfab);
                        com = node.getComponent(ModeBtn_1.default);
                        com.BtnInit(element);
                        this.m_mainView.content.addChild(node);
                    }
                }
                return [2 /*return*/];
            });
        });
    };
    __decorate([
        property({ type: cc.ScrollView, displayName: "按钮卷动页" })
    ], ModeMenu.prototype, "m_mainView", void 0);
    __decorate([
        property({ type: cc.Prefab, displayName: "模式选择按钮的预制体" })
    ], ModeMenu.prototype, "m_modeBtnPrfab", void 0);
    ModeMenu = __decorate([
        ccclass,
        disallowMultiple,
        menu('游戏页面/模式选择页')
    ], ModeMenu);
    return ModeMenu;
}(PageBase_1.default));
exports.default = ModeMenu;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxcTW9kZU1lbnUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsK0RBQTBEO0FBQzFELGtGQUE2RTtBQUM3RSw2Q0FBd0M7QUFFeEMsMENBQXFDO0FBRS9CLElBQUEsS0FBZ0QsRUFBRSxDQUFDLFVBQVUsRUFBM0QsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFBLEVBQUUsSUFBSSxVQUFBLEVBQUUsZ0JBQWdCLHNCQUFrQixDQUFDO0FBS3BFO0lBQXNDLDRCQUFRO0lBQTlDO1FBQUEscUVBcUJDO1FBbkJXLGdCQUFVLEdBQWtCLElBQUksQ0FBQztRQUVqQyxvQkFBYyxHQUFjLElBQUksQ0FBQzs7SUFpQjdDLENBQUM7SUFmUyw2QkFBVSxHQUFoQixVQUFpQixLQUFxQjs7OztnQkFDbEMsaUJBQU0sVUFBVSxZQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUNwQixLQUFLLEdBQUcsb0JBQVUsQ0FBQyxjQUFjLENBQUM7Z0JBQ3RDLHFDQUFxQztnQkFDckMsS0FBUyxLQUFLLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxLQUFLLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxFQUFFO29CQUN6QyxPQUFPLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQyxDQUFDO29CQUM3QixJQUFJLE1BQU0sQ0FBQyxNQUFNLENBQUMseUJBQVMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsRUFBRTt3QkFDNUMsT0FBTyxDQUFDLEtBQUssQ0FBQyxXQUFXLEVBQUUsT0FBTyxDQUFDLENBQUM7d0JBQ2hDLElBQUksR0FBRyxFQUFFLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQzt3QkFDM0MsR0FBRyxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsaUJBQU8sQ0FBQyxDQUFDO3dCQUNyQyxHQUFHLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxDQUFDO3dCQUNyQixJQUFJLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7cUJBQzFDO2lCQUNKOzs7O0tBQ0o7SUFsQkQ7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLFVBQVUsRUFBRSxXQUFXLEVBQUUsT0FBTyxFQUFFLENBQUM7Z0RBQ2Y7SUFFekM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLE1BQU0sRUFBRSxXQUFXLEVBQUUsWUFBWSxFQUFFLENBQUM7b0RBQ2hCO0lBSnhCLFFBQVE7UUFINUIsT0FBTztRQUNQLGdCQUFnQjtRQUNoQixJQUFJLENBQUMsWUFBWSxDQUFDO09BQ0UsUUFBUSxDQXFCNUI7SUFBRCxlQUFDO0NBckJELEFBcUJDLENBckJxQyxrQkFBUSxHQXFCN0M7a0JBckJvQixRQUFRIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGdhbWVDb25maWcgZnJvbSAnLi4vLi4vZW5naW5lcy9jb25maWdzL2dhbWVDb25maWcnO1xuaW1wb3J0IHsgR0FNRV9NT0RFIH0gZnJvbSAnLi4vLi4vZW5naW5lcy9tYW5hZ2Vycy9nYW1lQ29udGVudC9nYW1lTW9kZV9qc29uJztcbmltcG9ydCBQYWdlQmFzZSBmcm9tICcuLi9CYXNlL1BhZ2VCYXNlJztcbmltcG9ydCB7IElQYWdlUHJhbXNCYXNlIH0gZnJvbSAnLi4vSW50ZXJmYWNlJztcbmltcG9ydCBNb2RlQnRuIGZyb20gJy4uL09iai9Nb2RlQnRuJztcblxuY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSwgbWVudSwgZGlzYWxsb3dNdWx0aXBsZSB9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbkBkaXNhbGxvd011bHRpcGxlXG5AbWVudSgn5ri45oiP6aG16Z2iL+aooeW8j+mAieaLqemhtScpXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNb2RlTWVudSBleHRlbmRzIFBhZ2VCYXNlIHtcbiAgICBAcHJvcGVydHkoeyB0eXBlOiBjYy5TY3JvbGxWaWV3LCBkaXNwbGF5TmFtZTogXCLmjInpkq7ljbfliqjpobVcIiB9KVxuICAgIHByaXZhdGUgbV9tYWluVmlldzogY2MuU2Nyb2xsVmlldyA9IG51bGw7XG4gICAgQHByb3BlcnR5KHsgdHlwZTogY2MuUHJlZmFiLCBkaXNwbGF5TmFtZTogXCLmqKHlvI/pgInmi6nmjInpkq7nmoTpooTliLbkvZNcIiB9KVxuICAgIHByaXZhdGUgbV9tb2RlQnRuUHJmYWI6IGNjLlByZWZhYiA9IG51bGw7XG5cbiAgICBhc3luYyBPblBhZ2VPcGVuKHByYW1zOiBJUGFnZVByYW1zQmFzZSkge1xuICAgICAgICBzdXBlci5PblBhZ2VPcGVuKHByYW1zKTtcbiAgICAgICAgbGV0IGFycmF5ID0gZ2FtZUNvbmZpZy5NRU5VX1NIT1dfTU9ERTsvL+aaguaXtuWFs+aOiemFjee9rlxuICAgICAgICAvLyBsZXQgYXJyYXkgPVsxNywxNCw4LDcsMSwyLDMsMTEsMjBdXG4gICAgICAgIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheS5sZW5ndGg7IGluZGV4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG4gICAgICAgICAgICBpZiAoT2JqZWN0LnZhbHVlcyhHQU1FX01PREUpLmluY2x1ZGVzKGVsZW1lbnQpKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS5kZWJ1ZygnbW9yZSBtb2RlJywgZWxlbWVudCk7XG4gICAgICAgICAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLm1fbW9kZUJ0blByZmFiKTtcbiAgICAgICAgICAgICAgICBsZXQgY29tID0gbm9kZS5nZXRDb21wb25lbnQoTW9kZUJ0bik7XG4gICAgICAgICAgICAgICAgY29tLkJ0bkluaXQoZWxlbWVudCk7XG4gICAgICAgICAgICAgICAgdGhpcy5tX21haW5WaWV3LmNvbnRlbnQuYWRkQ2hpbGQobm9kZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59Il19