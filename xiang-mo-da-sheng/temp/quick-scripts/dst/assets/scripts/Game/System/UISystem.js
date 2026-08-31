
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/System/UISystem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3098c6TKDtJqbW0xn3jRFaN', 'UISystem');
// scripts/Game/System/UISystem.ts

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
var PageBase_1 = require("../Base/PageBase");
var SystemBase_1 = require("../Base/SystemBase");
var MainRoot_1 = require("../MainRoot");
var UISystem = /** @class */ (function (_super) {
    __extends(UISystem, _super);
    function UISystem() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.m_BundleName = 'gameBundle';
        _this.m_loadingPage = [];
        _this.systemName = "页面系统";
        _this.pageMap = {};
        return _this;
    }
    Object.defineProperty(UISystem.prototype, "Bundle", {
        get: function () {
            return cc.assetManager.getBundle(this.m_BundleName);
        },
        enumerable: false,
        configurable: true
    });
    UISystem.prototype.SystemInit = function () {
        _super.prototype.SystemInit.call(this);
    };
    UISystem.prototype.OpenPage = function (pageName, prams) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                // this.Log("尝试打开", pageName);
                if (this.pageMap[pageName]) {
                    // this.Log("从隐藏打开", pageName);
                    this.pageMap[pageName].node.active = true;
                    // this.pageMap[pageName].node.zIndex = this.pageMap[pageName].node.parent.childrenCount;
                    this.pageMap[pageName].OnPageOpen(prams);
                    return [2 /*return*/];
                }
                this.m_loadingPage.push(pageName);
                return [2 /*return*/, new Promise(function (resolve, reject) {
                        MainRoot_1.default.frameBundle.load("Page/" + pageName, function (err, prefab) { return __awaiter(_this, void 0, void 0, function () {
                            var page, com, index;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (err) {
                                            reject(err);
                                            console.error("页面加载错误", err);
                                            return [2 /*return*/];
                                        }
                                        PageBase_1.default.isPlaySound = false;
                                        page = cc.instantiate(prefab);
                                        com = page.getComponent(PageBase_1.default);
                                        if (!com) {
                                            this.Warn("页面没有挂载脚本!!!", pageName);
                                            resolve(null);
                                            return [2 /*return*/];
                                        }
                                        this.pageMap[pageName] = com;
                                        com.pageName = pageName;
                                        // let name : string = 'UILayer';
                                        MainRoot_1.default.UIRoot.addChild(page);
                                        return [4 /*yield*/, com.OnPageOpen(prams)];
                                    case 1:
                                        _a.sent();
                                        index = this.m_loadingPage.indexOf(pageName);
                                        if (index > -1) {
                                            this.m_loadingPage.splice(index);
                                        }
                                        resolve(com);
                                        return [2 /*return*/];
                                }
                            });
                        }); });
                    })];
            });
        });
    };
    UISystem.prototype.HidePage = function (pageName) {
        if (this.pageMap[pageName]) {
            this.pageMap[pageName].HidePage();
            // this.pageMap[pageName].OnPageClose();
        }
    };
    UISystem.prototype.ShowPage = function (pageName) {
        if (this.pageMap[pageName]) {
            this.pageMap[pageName].ShowPage();
            // this.pageMap[pageName].OnPageClose();
        }
    };
    UISystem.prototype.ClosePage = function (pageName) {
        if (this.pageMap[pageName]) {
            this.pageMap[pageName].OnPageClose();
            this.pageMap[pageName] = null;
        }
    };
    UISystem.prototype.CloseAllPage = function () {
        for (var key in this.pageMap) {
            if (Object.prototype.hasOwnProperty.call(this.pageMap, key)) {
                var element = this.pageMap[key];
                if (element) {
                    element.OnPageClose();
                }
            }
        }
        this.pageMap = {};
    };
    return UISystem;
}(SystemBase_1.default));
exports.default = UISystem;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcU3lzdGVtXFxVSVN5c3RlbS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSw2Q0FBd0M7QUFDeEMsaURBQTRDO0FBRzVDLHdDQUFtQztBQUVuQztJQUFzQyw0QkFBVTtJQUFoRDtRQUFBLHFFQW1GQztRQWxGb0Isa0JBQVksR0FBVyxZQUFZLENBQUM7UUFDN0MsbUJBQWEsR0FBVyxFQUFFLENBQUM7UUFJbkMsZ0JBQVUsR0FBVyxNQUFNLENBQUM7UUFFcEIsYUFBTyxHQUF1QixFQUFFLENBQUM7O0lBMkU3QyxDQUFDO0lBaEZHLHNCQUFZLDRCQUFNO2FBQWxCO1lBQ0ksT0FBTyxFQUFFLENBQUMsWUFBWSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDeEQsQ0FBQzs7O09BQUE7SUFLRCw2QkFBVSxHQUFWO1FBQ0ksaUJBQU0sVUFBVSxXQUFFLENBQUM7SUFDdkIsQ0FBQztJQUVLLDJCQUFRLEdBQWQsVUFBZSxRQUFjLEVBQUUsS0FBc0I7Ozs7Z0JBQ2pELDhCQUE4QjtnQkFDOUIsSUFBSSxJQUFJLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQyxFQUFFO29CQUN4QiwrQkFBK0I7b0JBQy9CLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUM7b0JBQzFDLHlGQUF5RjtvQkFDekYsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxVQUFVLENBQUMsS0FBSyxDQUFDLENBQUM7b0JBQ3pDLHNCQUFPO2lCQUNWO2dCQUNELElBQUksQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO2dCQUNsQyxzQkFBTyxJQUFJLE9BQU8sQ0FBVyxVQUFDLE9BQU8sRUFBRSxNQUFNO3dCQUN6QyxrQkFBUSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsVUFBUSxRQUFVLEVBQUUsVUFBTyxHQUFHLEVBQUUsTUFBaUI7Ozs7O3dDQUN2RSxJQUFJLEdBQUcsRUFBRTs0Q0FDTCxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUM7NENBQ1osT0FBTyxDQUFDLEtBQUssQ0FBQyxRQUFRLEVBQUUsR0FBRyxDQUFDLENBQUM7NENBQzdCLHNCQUFPO3lDQUNWO3dDQUNELGtCQUFRLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQzt3Q0FFekIsSUFBSSxHQUFHLEVBQUUsQ0FBQyxXQUFXLENBQUMsTUFBTSxDQUFDLENBQUM7d0NBQzlCLEdBQUcsR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLGtCQUFRLENBQUMsQ0FBQzt3Q0FDdEMsSUFBSSxDQUFDLEdBQUcsRUFBRTs0Q0FBRSxJQUFJLENBQUMsSUFBSSxDQUFDLGFBQWEsRUFBRSxRQUFRLENBQUMsQ0FBQzs0Q0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLENBQUM7NENBQUMsc0JBQU87eUNBQUU7d0NBQ3hFLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLEdBQUcsR0FBRyxDQUFDO3dDQUM3QixHQUFHLENBQUMsUUFBUSxHQUFHLFFBQVEsQ0FBQzt3Q0FDeEIsaUNBQWlDO3dDQUNqQyxrQkFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7d0NBQy9CLHFCQUFNLEdBQUcsQ0FBQyxVQUFVLENBQUMsS0FBSyxDQUFDLEVBQUE7O3dDQUEzQixTQUEyQixDQUFDO3dDQUN4QixLQUFLLEdBQUcsSUFBSSxDQUFDLGFBQWEsQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUM7d0NBQ2pELElBQUksS0FBSyxHQUFHLENBQUMsQ0FBQyxFQUFFOzRDQUNaLElBQUksQ0FBQyxhQUFhLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO3lDQUNwQzt3Q0FFRCxPQUFPLENBQUMsR0FBRyxDQUFDLENBQUM7Ozs7NkJBQ2hCLENBQUMsQ0FBQztvQkFDUCxDQUFDLENBQUMsRUFBQzs7O0tBQ047SUFFRCwyQkFBUSxHQUFSLFVBQVMsUUFBYztRQUNuQixJQUFJLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLEVBQUU7WUFDeEIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxRQUFRLEVBQUUsQ0FBQztZQUNsQyx3Q0FBd0M7U0FDM0M7SUFDTCxDQUFDO0lBQ0QsMkJBQVEsR0FBUixVQUFTLFFBQVE7UUFDYixJQUFJLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLEVBQUU7WUFDeEIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxRQUFRLEVBQUUsQ0FBQztZQUNsQyx3Q0FBd0M7U0FDM0M7SUFDTCxDQUFDO0lBRUQsNEJBQVMsR0FBVCxVQUFVLFFBQWM7UUFDcEIsSUFBSSxJQUFJLENBQUMsT0FBTyxDQUFDLFFBQVEsQ0FBQyxFQUFFO1lBQ3hCLElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUMsV0FBVyxFQUFFLENBQUM7WUFDckMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsR0FBRyxJQUFJLENBQUM7U0FDakM7SUFDTCxDQUFDO0lBRUQsK0JBQVksR0FBWjtRQUNJLEtBQUssSUFBTSxHQUFHLElBQUksSUFBSSxDQUFDLE9BQU8sRUFBRTtZQUM1QixJQUFJLE1BQU0sQ0FBQyxTQUFTLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxFQUFFLEdBQUcsQ0FBQyxFQUFFO2dCQUN6RCxJQUFNLE9BQU8sR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO2dCQUVsQyxJQUFJLE9BQU8sRUFBRTtvQkFDVCxPQUFPLENBQUMsV0FBVyxFQUFFLENBQUM7aUJBQ3pCO2FBQ0o7U0FDSjtRQUNELElBQUksQ0FBQyxPQUFPLEdBQUcsRUFBRSxDQUFDO0lBQ3RCLENBQUM7SUFDTCxlQUFDO0FBQUQsQ0FuRkEsQUFtRkMsQ0FuRnFDLG9CQUFVLEdBbUYvQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBQYWdlQmFzZSBmcm9tIFwiLi4vQmFzZS9QYWdlQmFzZVwiO1xuaW1wb3J0IFN5c3RlbUJhc2UgZnJvbSBcIi4uL0Jhc2UvU3lzdGVtQmFzZVwiO1xuaW1wb3J0IHsgUEFHRSB9IGZyb20gXCIuLi9FbnVtXCI7XG5pbXBvcnQgeyBJUGFnZU1hcCwgSVBhZ2VQcmFtc0Jhc2UgfSBmcm9tIFwiLi4vSW50ZXJmYWNlXCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uL01haW5Sb290XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFVJU3lzdGVtIGV4dGVuZHMgU3lzdGVtQmFzZSB7XG4gICAgcHJpdmF0ZSByZWFkb25seSBtX0J1bmRsZU5hbWU6IHN0cmluZyA9ICdnYW1lQnVuZGxlJztcbiAgICBwcml2YXRlIG1fbG9hZGluZ1BhZ2U6IFBBR0VbXSA9IFtdO1xuICAgIHByaXZhdGUgZ2V0IEJ1bmRsZSgpIHtcbiAgICAgICAgcmV0dXJuIGNjLmFzc2V0TWFuYWdlci5nZXRCdW5kbGUodGhpcy5tX0J1bmRsZU5hbWUpO1xuICAgIH1cbiAgICBzeXN0ZW1OYW1lOiBzdHJpbmcgPSBcIumhtemdouezu+e7n1wiO1xuXG4gICAgcHJpdmF0ZSBwYWdlTWFwOiBJUGFnZU1hcCA9IDxJUGFnZU1hcD57fTtcblxuICAgIFN5c3RlbUluaXQoKSB7XG4gICAgICAgIHN1cGVyLlN5c3RlbUluaXQoKTtcbiAgICB9XG5cbiAgICBhc3luYyBPcGVuUGFnZShwYWdlTmFtZTogUEFHRSwgcHJhbXM/OiBJUGFnZVByYW1zQmFzZSkge1xuICAgICAgICAvLyB0aGlzLkxvZyhcIuWwneivleaJk+W8gFwiLCBwYWdlTmFtZSk7XG4gICAgICAgIGlmICh0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdKSB7XG4gICAgICAgICAgICAvLyB0aGlzLkxvZyhcIuS7jumakOiXj+aJk+W8gFwiLCBwYWdlTmFtZSk7XG4gICAgICAgICAgICB0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdLm5vZGUuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIC8vIHRoaXMucGFnZU1hcFtwYWdlTmFtZV0ubm9kZS56SW5kZXggPSB0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdLm5vZGUucGFyZW50LmNoaWxkcmVuQ291bnQ7XG4gICAgICAgICAgICB0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubV9sb2FkaW5nUGFnZS5wdXNoKHBhZ2VOYW1lKTtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPFBhZ2VCYXNlPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBtYWluUm9vdC5mcmFtZUJ1bmRsZS5sb2FkKGBQYWdlLyR7cGFnZU5hbWV9YCwgYXN5bmMgKGVyciwgcHJlZmFiOiBjYy5QcmVmYWIpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXJyKSB7XG4gICAgICAgICAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKFwi6aG16Z2i5Yqg6L296ZSZ6K+vXCIsIGVycik7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgUGFnZUJhc2UuaXNQbGF5U291bmQgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAvLyB0aGlzLkxvZyhcIuWKoOi9veWujOaIkFwiLCBwYWdlTmFtZSk7XG4gICAgICAgICAgICAgICAgbGV0IHBhZ2UgPSBjYy5pbnN0YW50aWF0ZShwcmVmYWIpO1xuICAgICAgICAgICAgICAgIGxldCBjb20gPSBwYWdlLmdldENvbXBvbmVudChQYWdlQmFzZSk7XG4gICAgICAgICAgICAgICAgaWYgKCFjb20pIHsgdGhpcy5XYXJuKFwi6aG16Z2i5rKh5pyJ5oyC6L296ISa5pysISEhXCIsIHBhZ2VOYW1lKTsgcmVzb2x2ZShudWxsKTsgcmV0dXJuOyB9XG4gICAgICAgICAgICAgICAgdGhpcy5wYWdlTWFwW3BhZ2VOYW1lXSA9IGNvbTtcbiAgICAgICAgICAgICAgICBjb20ucGFnZU5hbWUgPSBwYWdlTmFtZTtcbiAgICAgICAgICAgICAgICAvLyBsZXQgbmFtZSA6IHN0cmluZyA9ICdVSUxheWVyJztcbiAgICAgICAgICAgICAgICBtYWluUm9vdC5VSVJvb3QuYWRkQ2hpbGQocGFnZSk7XG4gICAgICAgICAgICAgICAgYXdhaXQgY29tLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICAgICAgICAgIGxldCBpbmRleCA9IHRoaXMubV9sb2FkaW5nUGFnZS5pbmRleE9mKHBhZ2VOYW1lKTtcbiAgICAgICAgICAgICAgICBpZiAoaW5kZXggPiAtMSkge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLm1fbG9hZGluZ1BhZ2Uuc3BsaWNlKGluZGV4KTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICByZXNvbHZlKGNvbSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgSGlkZVBhZ2UocGFnZU5hbWU6IFBBR0UpIHtcbiAgICAgICAgaWYgKHRoaXMucGFnZU1hcFtwYWdlTmFtZV0pIHtcbiAgICAgICAgICAgIHRoaXMucGFnZU1hcFtwYWdlTmFtZV0uSGlkZVBhZ2UoKTtcbiAgICAgICAgICAgIC8vIHRoaXMucGFnZU1hcFtwYWdlTmFtZV0uT25QYWdlQ2xvc2UoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBTaG93UGFnZShwYWdlTmFtZSkge1xuICAgICAgICBpZiAodGhpcy5wYWdlTWFwW3BhZ2VOYW1lXSkge1xuICAgICAgICAgICAgdGhpcy5wYWdlTWFwW3BhZ2VOYW1lXS5TaG93UGFnZSgpO1xuICAgICAgICAgICAgLy8gdGhpcy5wYWdlTWFwW3BhZ2VOYW1lXS5PblBhZ2VDbG9zZSgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgQ2xvc2VQYWdlKHBhZ2VOYW1lOiBQQUdFKSB7XG4gICAgICAgIGlmICh0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdKSB7XG4gICAgICAgICAgICB0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdLk9uUGFnZUNsb3NlKCk7XG4gICAgICAgICAgICB0aGlzLnBhZ2VNYXBbcGFnZU5hbWVdID0gbnVsbDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIENsb3NlQWxsUGFnZSgpIHtcbiAgICAgICAgZm9yIChjb25zdCBrZXkgaW4gdGhpcy5wYWdlTWFwKSB7XG4gICAgICAgICAgICBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKHRoaXMucGFnZU1hcCwga2V5KSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGVsZW1lbnQgPSB0aGlzLnBhZ2VNYXBba2V5XTtcblxuICAgICAgICAgICAgICAgIGlmIChlbGVtZW50KSB7XG4gICAgICAgICAgICAgICAgICAgIGVsZW1lbnQuT25QYWdlQ2xvc2UoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5wYWdlTWFwID0ge307XG4gICAgfVxufSJdfQ==