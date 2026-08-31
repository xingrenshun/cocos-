
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/peopleArcheryManage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '7aca9l0679G3Ylrv84ZnwlL', 'peopleArcheryManage');
// scripts/engines/managers/peopleArcheryManage.ts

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
var gameEngine_1 = require("../gameEngine");
var CsvFileKind_1 = require("../libs/CsvFileKind");
var superManager_1 = require("./superManager");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcheryManage = /** @class */ (function (_super) {
    __extends(peopleArcheryManage, _super);
    function peopleArcheryManage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.normalPeopleData = {
            id: "1",
            level: 1,
        };
        /**数据 */
        _this._data = {
            atkAddition: 0,
            revitAlize: 0,
            infinityLevel: 0,
            unlockRole: [_this.normalPeopleData],
            money: 0,
            adNum: {},
            curUseRoleId: "1",
            curInfinityLevel: 0,
        };
        /**初始数据 用于还原 */
        _this._initData = "";
        /**缓存的key */
        _this.save_data_key = "user-data-peopleArchery-save-key";
        /**配置表是否加载完 */
        _this.configLoadFlag = false;
        return _this;
    }
    peopleArcheryManage.prototype.loadManager = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.loadData();
                return [2 /*return*/];
            });
        });
    };
    peopleArcheryManage.prototype.getConfigComplete = function () {
        return this.configLoadFlag;
    };
    /**加载数据 */
    peopleArcheryManage.prototype.loadData = function () {
        this._initData = JSON.stringify(this._data);
        var dataStr = gameEngine_1.default.getServices().localStorageSrv.getStorage(this.save_data_key) || this._initData;
        var data = JSON.parse(dataStr);
        this.setData(data, false);
        var peoples = this.getData().unlockRole;
        for (var _i = 0, peoples_1 = peoples; _i < peoples_1.length; _i++) {
            var people = peoples_1[_i];
            for (var key in this.normalPeopleData) {
                if (people[key] == null) {
                    if (this.normalPeopleData[key] instanceof Array) {
                        people[key] = this.normalPeopleData[key].concat();
                    }
                    else if (this.normalPeopleData[key] instanceof Object) {
                        people[key] = JSON.parse(JSON.stringify(this.normalPeopleData[key]));
                    }
                    else {
                        people[key] = this.normalPeopleData;
                    }
                }
            }
        }
        this.writeData();
    };
    /**获取数据 */
    peopleArcheryManage.prototype.getData = function () {
        return this._data;
    };
    /**
     * 设置数据
     * @param data
     * @param isPlus
     */
    peopleArcheryManage.prototype.setData = function (data, isPlus) {
        if (isPlus === void 0) { isPlus = true; }
        for (var key in data) {
            var d = data[key];
            if (isPlus) {
                if (d instanceof Array) {
                    this._data[key] = this._data[key].concat(d);
                }
                else if (typeof d == "number") {
                    this._data[key] += d;
                }
                else {
                    this._data[key] = d;
                }
            }
            else {
                this._data[key] = d;
            }
        }
        this.writeData();
    };
    /**写入数据 */
    peopleArcheryManage.prototype.writeData = function () {
        gameEngine_1.default.getServices().localStorageSrv.setStorage(this.save_data_key, JSON.stringify(this._data));
    };
    /**重置manager */
    peopleArcheryManage.prototype.resetManager = function () {
        this._data = JSON.parse(this._initData);
        this.writeData();
    };
    peopleArcheryManage.prototype.loadConfig = function () {
        return __awaiter(this, void 0, void 0, function () {
            var roleIds, roles, _i, roleIds_1, id, file, fileName, talentIds, talents, _a, talentIds_1, id, file, fileName, roleComplete, roleCount, talentComplete, talentCount, fun;
            var _this = this;
            return __generator(this, function (_b) {
                roleIds = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole);
                roles = [];
                for (_i = 0, roleIds_1 = roleIds; _i < roleIds_1.length; _i++) {
                    id = roleIds_1[_i];
                    file = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole, id);
                    fileName = file["role_file"];
                    roles.push(fileName);
                }
                talentIds = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTalent);
                talents = [];
                for (_a = 0, talentIds_1 = talentIds; _a < talentIds_1.length; _a++) {
                    id = talentIds_1[_a];
                    file = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryTalent, id);
                    fileName = file["talent_file"];
                    talents.push(fileName);
                }
                roleComplete = 0;
                roleCount = roleIds.length;
                talentComplete = 0;
                talentCount = talentIds.length;
                fun = function () {
                    var isTrue = roleComplete >= roleCount && talentComplete >= talentCount;
                    return isTrue;
                };
                return [2 /*return*/, new Promise(function (resolve) {
                        for (var _i = 0, roles_1 = roles; _i < roles_1.length; _i++) {
                            var role = roles_1[_i];
                            gameEngine_1.default.getManagers().csvDataManager.loadCsvFile("config/csv/peopleArchery/role/" + role, false, function () {
                                roleComplete++;
                                _this.configLoadFlag = fun();
                                if (_this.configLoadFlag) {
                                    _this.loadUnlockRole();
                                    resolve();
                                }
                            });
                        }
                        for (var _a = 0, talents_1 = talents; _a < talents_1.length; _a++) {
                            var talent = talents_1[_a];
                            gameEngine_1.default.getManagers().csvDataManager.loadCsvFile("config/csv/peopleArchery/talent/" + talent, false, function () {
                                talentComplete++;
                                _this.configLoadFlag = fun();
                                if (_this.configLoadFlag) {
                                    _this.loadUnlockRole();
                                    resolve();
                                }
                            });
                        }
                    })];
            });
        });
    };
    peopleArcheryManage.prototype.addOneRole = function (roleId) {
        var hasFlag = this.getRoleData(roleId) != null;
        if (hasFlag) {
            return;
        }
        var data = {};
        for (var key in this.normalPeopleData) {
            var d = this.normalPeopleData[key];
            if (d instanceof Array) {
                data[key] = d.concat();
            }
            else {
                data[key] = JSON.parse(JSON.stringify(d));
            }
        }
        data.id = roleId;
        this.setData({ unlockRole: [data] }, true);
    };
    peopleArcheryManage.prototype.getNormalPeopleData = function () {
        return this.normalPeopleData;
    };
    peopleArcheryManage.prototype.getRoleData = function (roleId) {
        var data = this.getData().unlockRole.find(function (people) {
            return people.id == roleId;
        });
        // if(data)
        return data;
        // let pData:peopleArcheryRole = <peopleArcheryRole>{};
        // for(let key in this.normalPeopleData){
        //     if(this.normalPeopleData[key] instanceof Array){
        //         pData[key] = this.normalPeopleData[key].concat();
        //     }else{
        //         pData[key] = this.normalPeopleData[key];
        //     }
        // }
        // pData["id"] = roleId;
        // return pData;
    };
    peopleArcheryManage.prototype.loadUnlockRole = function () {
        var ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole);
        for (var _i = 0, ids_1 = ids; _i < ids_1.length; _i++) {
            var id = ids_1[_i];
            var pData = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryRole, id);
            var pUnlockType = pData.role_unlock_type;
            if (pUnlockType == "0") {
                this.addOneRole(id);
            }
        }
    };
    peopleArcheryManage.prototype.parseDataAsParam = function (data) {
        var param = Number(data === null || data === void 0 ? void 0 : data.option_param);
        if (isNaN(param)) {
            param = 0;
        }
        return param;
    };
    peopleArcheryManage.prototype.parseDataAsParamText = function (data) {
        var type = Number(data.param_type);
        var param = data.option_param;
        var str = "";
        if (type == 2 || type == 8 || type == 9 || type == 12 || type == 13 || type == 14 || type == 15 || type == 16 || type == 17 || type == 18 || type == 19 || type == 20 || type == 21 || type == 22) {
            var num = Number((param * 100).toFixed(2));
            str = num > 0 ? "+" + num + "%" : num + "%";
        }
        else {
            str = "" + (param >= 0 ? "+" + param : param);
        }
        return str;
    };
    peopleArcheryManage.prototype.parseDataAsOptionText = function (data) {
        var type = Number(data.param_type);
        var paramTextAry = [
            "生命",
            "攻击",
            "攻速",
            "射程",
            "子弹",
            "移速",
            "永久攻击",
            "回血",
            "射击伤害",
            "血量收益",
            "撞击吸血",
            "永久回血",
            "伤害减免",
            "暴击率",
            "暴击伤害",
            "血量上限",
            "回血增强",
            "BOSS降低血量",
            "五秒回复",
            "射击吸血",
            "关卡修为",
            "击败BOSS回血",
            "子弹伤害",
        ];
        var text = paramTextAry[type];
        return text;
    };
    peopleArcheryManage.prototype.getOptionText = function (data) {
        return this.parseDataAsOptionText(data) + this.parseDataAsParamText(data);
    };
    peopleArcheryManage = __decorate([
        ccclass
    ], peopleArcheryManage);
    return peopleArcheryManage;
}(superManager_1.default));
exports.default = peopleArcheryManage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXHBlb3BsZUFyY2hlcnlNYW5hZ2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsNENBQWlDO0FBQ2pDLG1EQUFrRDtBQUNsRCwrQ0FBMEM7QUFFcEMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUE4QjFDO0lBQWlELHVDQUFZO0lBQTdEO1FBQUEscUVBa1FDO1FBNVBHLHNCQUFnQixHQUFxQjtZQUNqQyxFQUFFLEVBQUMsR0FBRztZQUNOLEtBQUssRUFBQyxDQUFDO1NBQ1YsQ0FBQTtRQUVELFFBQVE7UUFDQSxXQUFLLEdBQXFCO1lBQzlCLFdBQVcsRUFBQyxDQUFDO1lBQ2IsVUFBVSxFQUFDLENBQUM7WUFDWixhQUFhLEVBQUMsQ0FBQztZQUNmLFVBQVUsRUFBQyxDQUFDLEtBQUksQ0FBQyxnQkFBZ0IsQ0FBQztZQUNsQyxLQUFLLEVBQUMsQ0FBQztZQUNQLEtBQUssRUFBQyxFQUFFO1lBQ1IsWUFBWSxFQUFDLEdBQUc7WUFDaEIsZ0JBQWdCLEVBQUMsQ0FBQztTQUNyQixDQUFBO1FBRUQsZUFBZTtRQUNQLGVBQVMsR0FBVSxFQUFFLENBQUM7UUFFOUIsWUFBWTtRQUNKLG1CQUFhLEdBQUcsa0NBQWtDLENBQUM7UUFFM0QsY0FBYztRQUNOLG9CQUFjLEdBQVcsS0FBSyxDQUFDOztJQW9PM0MsQ0FBQztJQWhRUyx5Q0FBVyxHQUFqQjs7O2dCQUNJLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQzs7OztLQUNuQjtJQTRCRCwrQ0FBaUIsR0FBakI7UUFDSSxPQUFPLElBQUksQ0FBQyxjQUFjLENBQUM7SUFDL0IsQ0FBQztJQUVELFVBQVU7SUFDVixzQ0FBUSxHQUFSO1FBQ0ksSUFBSSxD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LE1BQU07WUFDTixNQUFNO1lBQ04sTUFBTTtZQUNOLE1BQU07WUFDTixNQUFNO1lBQ04sS0FBSztZQUNMLE1BQU07WUFDTixNQUFNO1lBQ04sTUFBTTtZQUNOLFVBQVU7WUFDVixNQUFNO1lBQ04sTUFBTTtZQUNOLE1BQU07WUFDTixVQUFVO1lBQ1YsTUFBTTtTQUNULENBQUM7UUFDRixJQUFJLElBQUksR0FBRyxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDOUIsT0FBTyxJQUFJLENBQUM7SUFDaEIsQ0FBQztJQUVELDJDQUFhLEdBQWIsVUFBYyxJQUFRO1FBQ2xCLE9BQU8sSUFBSSxDQUFDLHFCQUFxQixDQUFDLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUM5RSxDQUFDO0lBaFFnQixtQkFBbUI7UUFEdkMsT0FBTztPQUNhLG1CQUFtQixDQWtRdkM7SUFBRCwwQkFBQztDQWxRRCxBQWtRQyxDQWxRZ0Qsc0JBQVksR0FrUTVEO2tCQWxRb0IsbUJBQW1CIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IE8xSEQgZnJvbSBcIi4uL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uL2xpYnMvQ3N2RmlsZUtpbmRcIjtcbmltcG9ydCBTdXBlck1hbmFnZXIgZnJvbSBcIi4vc3VwZXJNYW5hZ2VyXCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG4vKirop5LoibIgKi9cbmV4cG9ydCBpbnRlcmZhY2UgcGVvcGxlQXJjaGVyeVJvbGV7XG4gICAgLyoq6KeS6ImyaWQgKi9cbiAgICBpZDpzdHJpbmcsXG4gICAgLyoq6KeS6Imy562J57qnICovXG4gICAgbGV2ZWw6bnVtYmVyLFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIHBlb3BsZUFyY2hlcnlEYXRhe1xuICAgIC8qKiDmsLjkuYXmlLvlh7vliqDmiJAgKi9cbiAgICBhdGtBZGRpdGlvbj86bnVtYmVyLFxuICAgIC8qKiDmsLjkuYXlm57ooYDliqDmiJAgKi9cbiAgICByZXZpdEFsaXplPzpudW1iZXIsXG4gICAgLyoqIOaXoOWwveaooeW8j+WFs+WNoeaVsCAqL1xuICAgIGluZmluaXR5TGV2ZWw/Om51bWJlcixcbiAgICAvKiog5bey57uP6Kej6ZSB55qE6KeS6ImyICovXG4gICAgdW5sb2NrUm9sZT86cGVvcGxlQXJjaGVyeVJvbGVbXSxcbiAgICAvKirlvZPliY3mqKHlvI/nmoTotKfluIEgKi9cbiAgICBtb25leT86bnVtYmVyLFxuICAgIC8qKuavj+S4quinkuiJsueci+W5v+WRiueahOasoeaVsCAqL1xuICAgIGFkTnVtPzp7W2tleTpzdHJpbmddOm51bWJlcn0sXG4gICAgLyoq5b2T5YmN5L2/55So55qE6KeS6ImyaWQgKi9cbiAgICBjdXJVc2VSb2xlSWQ/OnN0cmluZyxcbiAgICAvKirlvZPliY3nmoTml6DlsL3lhbPljaEgKi9cbiAgICBjdXJJbmZpbml0eUxldmVsPzpudW1iZXIsXG59XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBwZW9wbGVBcmNoZXJ5TWFuYWdlIGV4dGVuZHMgU3VwZXJNYW5hZ2VyIHtcblxuICAgIGFzeW5jIGxvYWRNYW5hZ2VyKCl7XG4gICAgICAgIHRoaXMubG9hZERhdGEoKTtcbiAgICB9XG5cbiAgICBub3JtYWxQZW9wbGVEYXRhOnBlb3BsZUFyY2hlcnlSb2xlID0ge1xuICAgICAgICBpZDpcIjFcIixcbiAgICAgICAgbGV2ZWw6MSxcbiAgICB9XG5cbiAgICAvKirmlbDmja4gKi9cbiAgICBwcml2YXRlIF9kYXRhOnBlb3BsZUFyY2hlcnlEYXRhID0ge1xuICAgICAgICBhdGtBZGRpdGlvbjowLFxuICAgICAgICByZXZpdEFsaXplOjAsXG4gICAgICAgIGluZmluaXR5TGV2ZWw6MCxcbiAgICAgICAgdW5sb2NrUm9sZTpbdGhpcy5ub3JtYWxQZW9wbGVEYXRhXSxcbiAgICAgICAgbW9uZXk6MCxcbiAgICAgICAgYWROdW06e30sXG4gICAgICAgIGN1clVzZVJvbGVJZDpcIjFcIixcbiAgICAgICAgY3VySW5maW5pdHlMZXZlbDowLFxuICAgIH1cblxuICAgIC8qKuWIneWni+aVsOaNriDnlKjkuo7ov5jljp8gKi9cbiAgICBwcml2YXRlIF9pbml0RGF0YTpzdHJpbmcgPSBcIlwiO1xuXG4gICAgLyoq57yT5a2Y55qEa2V5ICovXG4gICAgcHJpdmF0ZSBzYXZlX2RhdGFfa2V5ID0gXCJ1c2VyLWRhdGEtcGVvcGxlQXJjaGVyeS1zYXZlLWtleVwiO1xuXG4gICAgLyoq6YWN572u6KGo5piv5ZCm5Yqg6L295a6MICovXG4gICAgcHJpdmF0ZSBjb25maWdMb2FkRmxhZzpib29sZWFuID0gZmFsc2U7XG5cbiAgICBnZXRDb25maWdDb21wbGV0ZSgpe1xuICAgICAgICByZXR1cm4gdGhpcy5jb25maWdMb2FkRmxhZztcbiAgICB9XG5cbiAgICAvKirliqDovb3mlbDmja4gKi9cbiAgICBsb2FkRGF0YSgpe1xuICAgICAgICB0aGlzLl9pbml0RGF0YSA9IEpTT04uc3RyaW5naWZ5KHRoaXMuX2RhdGEpO1xuICAgICAgICBsZXQgZGF0YVN0ciA9IE8xSEQuZ2V0U2VydmljZXMoKS5sb2NhbFN0b3JhZ2VTcnYuZ2V0U3RvcmFnZSh0aGlzLnNhdmVfZGF0YV9rZXkpIHx8IHRoaXMuX2luaXREYXRhO1xuICAgICAgICBsZXQgZGF0YTpwZW9wbGVBcmNoZXJ5RGF0YSA9IEpTT04ucGFyc2UoZGF0YVN0cik7XG4gICAgICAgIHRoaXMuc2V0RGF0YShkYXRhLGZhbHNlKTtcbiAgICAgICAgbGV0IHBlb3BsZXMgPSB0aGlzLmdldERhdGEoKS51bmxvY2tSb2xlO1xuICAgICAgICBmb3IobGV0IHBlb3BsZSBvZiBwZW9wbGVzKXtcbiAgICAgICAgICAgIGZvcihsZXQga2V5IGluIHRoaXMubm9ybWFsUGVvcGxlRGF0YSl7XG4gICAgICAgICAgICAgICAgaWYocGVvcGxlW2tleV0gPT0gbnVsbCl7XG4gICAgICAgICAgICAgICAgICAgIGlmKHRoaXMubm9ybWFsUGVvcGxlRGF0YVtrZXldIGluc3RhbmNlb2YgQXJyYXkpe1xuICAgICAgICAgICAgICAgICAgICAgICAgcGVvcGxlW2tleV0gPSB0aGlzLm5vcm1hbFBlb3BsZURhdGFba2V5XS5jb25jYXQoKTtcbiAgICAgICAgICAgICAgICAgICAgfWVsc2UgaWYodGhpcy5ub3JtYWxQZW9wbGVEYXRhW2tleV0gaW5zdGFuY2VvZiBPYmplY3Qpe1xuICAgICAgICAgICAgICAgICAgICAgICAgcGVvcGxlW2tleV0gPSBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KHRoaXMubm9ybWFsUGVvcGxlRGF0YVtrZXldKSk7XG4gICAgICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICAgICAgcGVvcGxlW2tleV0gPSB0aGlzLm5vcm1hbFBlb3BsZURhdGE7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy53cml0ZURhdGEoKTtcbiAgICB9XG5cbiAgICAvKirojrflj5bmlbDmja4gKi9cbiAgICBnZXREYXRhKCl7XG4gICAgICAgIHJldHVybiB0aGlzLl9kYXRhO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIOiuvue9ruaVsOaNrlxuICAgICAqIEBwYXJhbSBkYXRhIFxuICAgICAqIEBwYXJhbSBpc1BsdXMgXG4gICAgICovXG4gICAgc2V0RGF0YShkYXRhOnBlb3BsZUFyY2hlcnlEYXRhLGlzUGx1czpib29sZWFuID0gdHJ1ZSl7XG4gICAgICAgIGZvcihsZXQga2V5IGluIGRhdGEpe1xuICAgICAgICAgICAgbGV0IGQgPSBkYXRhW2tleV07XG4gICAgICAgICAgICBpZihpc1BsdXMpe1xuICAgICAgICAgICAgICAgIGlmKCBkIGluc3RhbmNlb2YgQXJyYXkpe1xuICAgICAgICAgICAgICAgICAgICB0aGlzLl9kYXRhW2tleV0gPSB0aGlzLl9kYXRhW2tleV0uY29uY2F0KGQpO1xuICAgICAgICAgICAgICAgIH1lbHNlIGlmKCB0eXBlb2YgZCA9PSBcIm51bWJlclwiKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2RhdGFba2V5XSArPSBkO1xuICAgICAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgICAgICB0aGlzLl9kYXRhW2tleV0gPSBkO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIHRoaXMuX2RhdGFba2V5XSA9IGQ7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy53cml0ZURhdGEoKTtcbiAgICB9XG5cbiAgICAvKirlhpnlhaXmlbDmja4gKi9cbiAgICB3cml0ZURhdGEoKXtcbiAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLmxvY2FsU3RvcmFnZVNydi5zZXRTdG9yYWdlKHRoaXMuc2F2ZV9kYXRhX2tleSwgSlNPTi5zdHJpbmdpZnkodGhpcy5fZGF0YSkpO1xuICAgIH1cblxuICAgIC8qKumHjee9rm1hbmFnZXIgKi9cbiAgICByZXNldE1hbmFnZXIoKXtcbiAgICAgICAgdGhpcy5fZGF0YSA9IEpTT04ucGFyc2UodGhpcy5faW5pdERhdGEpO1xuICAgICAgICB0aGlzLndyaXRlRGF0YSgpO1xuICAgIH1cblxuICAgIGFzeW5jIGxvYWRDb25maWcoKXtcbiAgICAgICAgbGV0IHJvbGVJZHM6c3RyaW5nW10gPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2SWRzKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVJvbGUpO1xuICAgICAgICBsZXQgcm9sZXM6c3RyaW5nW10gPSBbXTtcbiAgICAgICAgZm9yKGxldCBpZCBvZiByb2xlSWRzKXtcbiAgICAgICAgICAgIGxldCBmaWxlID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeVJvbGUsaWQpO1xuICAgICAgICAgICAgbGV0IGZpbGVOYW1lOnN0cmluZyA9IGZpbGVbXCJyb2xlX2ZpbGVcIl07XG4gICAgICAgICAgICByb2xlcy5wdXNoKGZpbGVOYW1lKTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgdGFsZW50SWRzOnN0cmluZ1tdID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdklkcyhDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlUYWxlbnQpO1xuICAgICAgICBsZXQgdGFsZW50czpzdHJpbmdbXSA9IFtdO1xuICAgICAgICBmb3IobGV0IGlkIG9mIHRhbGVudElkcyl7XG4gICAgICAgICAgICBsZXQgZmlsZSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlUYWxlbnQsaWQpO1xuICAgICAgICAgICAgbGV0IGZpbGVOYW1lOnN0cmluZyA9IGZpbGVbXCJ0YWxlbnRfZmlsZVwiXTtcbiAgICAgICAgICAgIHRhbGVudHMucHVzaChmaWxlTmFtZSk7XG4gICAgICAgIH1cblxuICAgICAgICBsZXQgcm9sZUNvbXBsZXRlOm51bWJlciA9IDA7XG4gICAgICAgIGxldCByb2xlQ291bnQ6bnVtYmVyID0gcm9sZUlkcy5sZW5ndGg7XG5cbiAgICAgICAgbGV0IHRhbGVudENvbXBsZXRlOm51bWJlciA9IDA7XG4gICAgICAgIGxldCB0YWxlbnRDb3VudDpudW1iZXIgPSB0YWxlbnRJZHMubGVuZ3RoO1xuXG4gICAgICAgIGxldCBmdW4gPSAoKT0+e1xuICAgICAgICAgICAgbGV0IGlzVHJ1ZTpib29sZWFuID0gcm9sZUNvbXBsZXRlID49IHJvbGVDb3VudCAmJiB0YWxlbnRDb21wbGV0ZSA+PSB0YWxlbnRDb3VudDtcbiAgICAgICAgICAgIHJldHVybiBpc1RydWU7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4ocmVzb2x2ZT0+e1xuICAgICAgICAgICAgZm9yKGxldCByb2xlIG9mIHJvbGVzKXtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIubG9hZENzdkZpbGUoYGNvbmZpZy9jc3YvcGVvcGxlQXJjaGVyeS9yb2xlLyR7cm9sZX1gLGZhbHNlLCgpPT57XG4gICAgICAgICAgICAgICAgICAgIHJvbGVDb21wbGV0ZSArKztcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jb25maWdMb2FkRmxhZyA9IGZ1bigpO1xuICAgICAgICAgICAgICAgICAgICBpZih0aGlzLmNvbmZpZ0xvYWRGbGFnKXtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMubG9hZFVubG9ja1JvbGUoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoKTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZm9yKGxldCB0YWxlbnQgb2YgdGFsZW50cyl7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmxvYWRDc3ZGaWxlKGBjb25maWcvY3N2L3Blb3BsZUFyY2hlcnkvdGFsZW50LyR7dGFsZW50fWAsZmFsc2UsKCk9PntcbiAgICAgICAgICAgICAgICAgICAgdGFsZW50Q29tcGxldGUgKys7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuY29uZmlnTG9hZEZsYWcgPSBmdW4oKTtcbiAgICAgICAgICAgICAgICAgICAgaWYodGhpcy5jb25maWdMb2FkRmxhZyl7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmxvYWRVbmxvY2tSb2xlKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgYWRkT25lUm9sZShyb2xlSWQ6c3RyaW5nKXtcbiAgICAgICAgbGV0IGhhc0ZsYWc6Ym9vbGVhbiA9IHRoaXMuZ2V0Um9sZURhdGEocm9sZUlkKSAhPSBudWxsO1xuICAgICAgICBpZihoYXNGbGFnKXtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBsZXQgZGF0YTpwZW9wbGVBcmNoZXJ5Um9sZSA9IDxwZW9wbGVBcmNoZXJ5Um9sZT57fTtcbiAgICAgICAgZm9yKGxldCBrZXkgaW4gdGhpcy5ub3JtYWxQZW9wbGVEYXRhKXtcbiAgICAgICAgICAgIGxldCBkID0gdGhpcy5ub3JtYWxQZW9wbGVEYXRhW2tleV07XG4gICAgICAgICAgICBpZihkIGluc3RhbmNlb2YgQXJyYXkpe1xuICAgICAgICAgICAgICAgIGRhdGFba2V5XSA9IGQuY29uY2F0KCk7XG4gICAgICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgICAgICBkYXRhW2tleV0gPSBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KGQpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBkYXRhLmlkID0gcm9sZUlkO1xuICAgICAgICB0aGlzLnNldERhdGEoe3VubG9ja1JvbGU6W2RhdGFdfSx0cnVlKTtcbiAgICB9XG5cblxuICAgIGdldE5vcm1hbFBlb3BsZURhdGEoKXtcbiAgICAgICAgcmV0dXJuIHRoaXMubm9ybWFsUGVvcGxlRGF0YTtcbiAgICB9XG5cbiAgICBnZXRSb2xlRGF0YShyb2xlSWQ6c3RyaW5nKXtcbiAgICAgICAgbGV0IGRhdGEgPSB0aGlzLmdldERhdGEoKS51bmxvY2tSb2xlLmZpbmQoKHBlb3BsZSk9PntcbiAgICAgICAgICAgIHJldHVybiBwZW9wbGUuaWQgPT0gcm9sZUlkO1xuICAgICAgICB9KTtcbiAgICAgICAgLy8gaWYoZGF0YSlcbiAgICAgICAgcmV0dXJuIGRhdGE7XG4gICAgICAgIC8vIGxldCBwRGF0YTpwZW9wbGVBcmNoZXJ5Um9sZSA9IDxwZW9wbGVBcmNoZXJ5Um9sZT57fTtcbiAgICAgICAgLy8gZm9yKGxldCBrZXkgaW4gdGhpcy5ub3JtYWxQZW9wbGVEYXRhKXtcbiAgICAgICAgLy8gICAgIGlmKHRoaXMubm9ybWFsUGVvcGxlRGF0YVtrZXldIGluc3RhbmNlb2YgQXJyYXkpe1xuICAgICAgICAvLyAgICAgICAgIHBEYXRhW2tleV0gPSB0aGlzLm5vcm1hbFBlb3BsZURhdGFba2V5XS5jb25jYXQoKTtcbiAgICAgICAgLy8gICAgIH1lbHNle1xuICAgICAgICAvLyAgICAgICAgIHBEYXRhW2tleV0gPSB0aGlzLm5vcm1hbFBlb3BsZURhdGFba2V5XTtcbiAgICAgICAgLy8gICAgIH1cbiAgICAgICAgLy8gfVxuICAgICAgICAvLyBwRGF0YVtcImlkXCJdID0gcm9sZUlkO1xuICAgICAgICAvLyByZXR1cm4gcERhdGE7XG4gICAgfVxuXG4gICAgbG9hZFVubG9ja1JvbGUoKXtcbiAgICAgICAgbGV0IGlkczpzdHJpbmdbXSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZJZHMoQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5Um9sZSk7XG4gICAgICAgIGZvcihsZXQgaWQgb2YgaWRzKXtcbiAgICAgICAgICAgIGxldCBwRGF0YSA9IE8xSEQuZ2V0TWFuYWdlcnMoKS5jc3ZEYXRhTWFuYWdlci5nZXRDc3ZEYXRhSXRlbShDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlSb2xlLGlkKTtcbiAgICAgICAgICAgIGxldCBwVW5sb2NrVHlwZTpzdHJpbmcgPSBwRGF0YS5yb2xlX3VubG9ja190eXBlO1xuICAgICAgICAgICAgaWYocFVubG9ja1R5cGUgPT0gXCIwXCIpe1xuICAgICAgICAgICAgICAgIHRoaXMuYWRkT25lUm9sZShpZCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBcbiAgICBwYXJzZURhdGFBc1BhcmFtKGRhdGE6YW55KXtcbiAgICAgICAgbGV0IHBhcmFtID0gIE51bWJlcihkYXRhPy5vcHRpb25fcGFyYW0pO1xuICAgICAgICBpZihpc05hTihwYXJhbSkpe1xuICAgICAgICAgICAgcGFyYW0gPSAwO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBwYXJhbTtcbiAgICB9XG5cbiAgICBwYXJzZURhdGFBc1BhcmFtVGV4dChkYXRhOmFueSl7XG4gICAgICAgIGxldCB0eXBlOm51bWJlciA9IE51bWJlcihkYXRhLnBhcmFtX3R5cGUpO1xuICAgICAgICBsZXQgcGFyYW06bnVtYmVyID0gZGF0YS5vcHRpb25fcGFyYW07XG4gICAgICAgIGxldCBzdHI6c3RyaW5nID0gXCJcIjtcbiAgICAgICAgaWYodHlwZSA9PSAyIHx8IHR5cGUgPT0gOCB8fCB0eXBlID09IDkgfHwgdHlwZSA9PSAxMiB8fCB0eXBlID09IDEzIHx8IHR5cGUgPT0gMTQgfHwgdHlwZSA9PSAxNSB8fCB0eXBlID09IDE2IHx8IHR5cGUgPT0gMTcgfHwgdHlwZSA9PSAxOCB8fCB0eXBlID09IDE5IHx8IHR5cGUgPT0gMjB8fCB0eXBlID09IDIxIHx8IHR5cGUgPT0gMjIpe1xuICAgICAgICAgICAgbGV0IG51bSA9IE51bWJlcigocGFyYW0gKiAxMDApLnRvRml4ZWQoMikpO1xuICAgICAgICAgICAgc3RyID0gbnVtID4gMCA/IFwiK1wiICsgbnVtICsgXCIlXCIgOiBudW0gKyBcIiVcIjtcbiAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICBzdHIgPSBgJHtwYXJhbSA+PTAgPyBgKyR7cGFyYW19YCA6IHBhcmFtfWA7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG5cbiAgICBwYXJzZURhdGFBc09wdGlvblRleHQoZGF0YTphbnkpe1xuICAgICAgICBsZXQgdHlwZTpudW1iZXIgPSBOdW1iZXIoZGF0YS5wYXJhbV90eXBlKTtcbiAgICAgICAgbGV0IHBhcmFtVGV4dEFyeTpzdHJpbmdbXSA9IFtcbiAgICAgICAgICAgIFwi55Sf5ZG9XCIsXG4gICAgICAgICAgICBcIuaUu+WHu1wiLFxuICAgICAgICAgICAgXCLmlLvpgJ9cIixcbiAgICAgICAgICAgIFwi5bCE56iLXCIsXG4gICAgICAgICAgICBcIuWtkOW8uVwiLFxuICAgICAgICAgICAgXCLnp7vpgJ9cIixcbiAgICAgICAgICAgIFwi5rC45LmF5pS75Ye7XCIsXG4gICAgICAgICAgICBcIuWbnuihgFwiLFxuICAgICAgICAgICAgXCLlsITlh7vkvKTlrrNcIixcbiAgICAgICAgICAgIFwi6KGA6YeP5pS255uKXCIsXG4gICAgICAgICAgICBcIuaSnuWHu+WQuOihgFwiLFxuICAgICAgICAgICAgXCLmsLjkuYXlm57ooYBcIixcbiAgICAgICAgICAgIFwi5Lyk5a6z5YeP5YWNXCIsXG4gICAgICAgICAgICBcIuaatOWHu+eOh1wiLFxuICAgICAgICAgICAgXCLmmrTlh7vkvKTlrrNcIixcbiAgICAgICAgICAgIFwi6KGA6YeP5LiK6ZmQXCIsXG4gICAgICAgICAgICBcIuWbnuihgOWinuW8ulwiLFxuICAgICAgICAgICAgXCJCT1NT6ZmN5L2O6KGA6YePXCIsXG4gICAgICAgICAgICBcIuS6lOenkuWbnuWkjVwiLFxuICAgICAgICAgICAgXCLlsITlh7vlkLjooYBcIixcbiAgICAgICAgICAgIFwi5YWz5Y2h5L+u5Li6XCIsXG4gICAgICAgICAgICBcIuWHu+i0pUJPU1Plm57ooYBcIiwgICAgICAgICAgICBcbiAgICAgICAgICAgIFwi5a2Q5by55Lyk5a6zXCIsXG4gICAgICAgIF07XG4gICAgICAgIGxldCB0ZXh0ID0gcGFyYW1UZXh0QXJ5W3R5cGVdO1xuICAgICAgICByZXR1cm4gdGV4dDtcbiAgICB9XG4gICAgXG4gICAgZ2V0T3B0aW9uVGV4dChkYXRhOmFueSl7XG4gICAgICAgIHJldHVybiB0aGlzLnBhcnNlRGF0YUFzT3B0aW9uVGV4dChkYXRhKSArIHRoaXMucGFyc2VEYXRhQXNQYXJhbVRleHQoZGF0YSk7XG4gICAgfVxuXG59XG4iXX0=