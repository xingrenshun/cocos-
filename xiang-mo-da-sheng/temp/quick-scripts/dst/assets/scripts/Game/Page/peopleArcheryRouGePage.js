
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Game/Page/peopleArcheryRouGePage.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ddea7AZZvtCdqRon/6zq/Qr', 'peopleArcheryRouGePage');
// scripts/Game/Page/peopleArcheryRouGePage.ts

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
var gameEngine_1 = require("../../engines/gameEngine");
var CsvFileKind_1 = require("../../engines/libs/CsvFileKind");
var data_control_1 = require("../../engines/libs/data_control");
var PageBase_1 = require("../Base/PageBase");
var MainRoot_1 = require("../MainRoot");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var peopleArcheryRouGePage = /** @class */ (function (_super) {
    __extends(peopleArcheryRouGePage, _super);
    function peopleArcheryRouGePage() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.item = null;
        _this.itemContent = null;
        _this.canSyncSpf = null;
        _this.noSyncSpf = null;
        _this.datas = [];
        _this.ariseIds = [];
        _this.oldAriseIds = [];
        _this.maxCount = 3;
        _this.level = null;
        _this.selectId = "";
        return _this;
    }
    peopleArcheryRouGePage.prototype.OnPageOpen = function (prams) {
        return __awaiter(this, void 0, Promise, function () {
            var ids, ariseDataAry, _i, ids_1, id, data;
            return __generator(this, function (_a) {
                _super.prototype.OnPageOpen.call(this, prams);
                ids = gameEngine_1.default.getManagers().csvDataManager.getCsvIds(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon);
                ariseDataAry = [];
                for (_i = 0, ids_1 = ids; _i < ids_1.length; _i++) {
                    id = ids_1[_i];
                    data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, id);
                    if (data["arise_flag"] == "1") {
                        ariseDataAry.push(data);
                    }
                }
                this.datas = ariseDataAry;
                return [2 /*return*/];
            });
        });
    };
    peopleArcheryRouGePage.prototype.bindLevel = function (level) {
        this.level = level;
        this.loadPage();
        this.level.gamePauseFlag = true;
    };
    peopleArcheryRouGePage.prototype.loadPage = function () {
        var _this = this;
        var needCreateCount = this.maxCount - this.itemContent.childrenCount;
        if (needCreateCount > 0) {
            for (var i = 0; i < needCreateCount; i++) {
                var item = cc.instantiate(this.item);
                item.active = true;
                item.setParent(this.itemContent);
                item.on('touchend', this.onSelectItem, this);
            }
        }
        var ariseIds = this.oldAriseIds.concat();
        this.ariseIds = [];
        this.itemContent.children.forEach(function (n) {
            var randData = data_control_1.default.getRandItemOfArray(_this.datas);
            var randId = randData["id"];
            while (ariseIds.includes(randId)) {
                randData = data_control_1.default.getRandItemOfArray(_this.datas);
                randId = randData["id"];
            }
            ariseIds.push(randId);
            _this.ariseIds.push(randId);
            var id = randId;
            _this.refrenshItem(n, randData);
            var sp = n.getChildByName("icon").getComponent(cc.Sprite);
            var syncLb = n.getChildByName("lbSynsic");
            var lbParam = n.getChildByName("lbParam").getComponent(cc.Label);
            // 加载icon
            var iconPath = randData["icon_path"];
            MainRoot_1.default.LevelSystem.getOneTypeBundle(_this.level.getLevelInfo().levelType).load("selectWeapon/" + iconPath, cc.SpriteFrame, function (err, spf) {
                if (err) {
                    console.log("加载道具icon失败", err);
                    return;
                }
                sp.spriteFrame = spf;
            });
            var roleWeapons = _this.level.role.getWeapons();
            var syncFlag = false;
            for (var _i = 0, roleWeapons_1 = roleWeapons; _i < roleWeapons_1.length; _i++) {
                var weaponId = roleWeapons_1[_i];
                var data = gameEngine_1.default.getManagers().csvDataManager.getCsvDataItem(CsvFileKind_1.CsvFileKind.CsvFile.peopleArcheryMagicWeapon, weaponId);
                var can_synthesis_id = data["can_synthesis_id"];
                if (can_synthesis_id == id) {
                    syncFlag = true;
                }
            }
            var bgSp = n.getChildByName("bg").getComponent(cc.Sprite);
            syncFlag = syncFlag && !_this.level.role.synthesisFlag;
            if (syncFlag) {
                bgSp.spriteFrame = _this.canSyncSpf;
            }
            else {
                bgSp.spriteFrame = _this.noSyncSpf;
            }
            syncLb.active = syncFlag;
            var param = randData["param"];
            lbParam.string = "";
            var pAry = param.split("&");
            var typeAry = [];
            var paramAry = [];
            pAry.forEach(function (p) {
                var strAry = p.split("|");
                typeAry.push(strAry["0"]);
                paramAry.push(Number(strAry["1"]));
            });
            for (var i = 0; i < pAry.length; i++) {
                var data = { param_type: typeAry[i], option_param: paramAry[i] };
                var chat = gameEngine_1.default.getManagers().peopleArcheryManager.getOptionText(data);
                lbParam.string += chat + (i == 0 ? "\n" : "");
            }
        });
        this.oldAriseIds = this.ariseIds.concat();
    };
    peopleArcheryRouGePage.prototype.refrenshItem = function (item, data) {
        var name = data["name"];
        var lbName = item.getChildByName("lbName").getComponent(cc.Label);
        lbName.string = name;
        return;
        var iconPath = data["icon_path"];
        MainRoot_1.default.LevelSystem.getOneTypeBundle(this.level.getLevelInfo().levelType).load("");
    };
    peopleArcheryRouGePage.prototype.onSelectItem = function (e) {
        var node = e.target;
        var sliblingIndex = node.getSiblingIndex();
        var id = this.ariseIds[sliblingIndex];
        this.selectId = id;
        this.allNodeNotSelect();
        this.onBtnComit();
        // 将节点设置为选中状态
    };
    peopleArcheryRouGePage.prototype.allNodeNotSelect = function () {
        // 将所有节点设置为未选中状态
    };
    peopleArcheryRouGePage.prototype.onBtnComit = function () {
        if (!this.selectId) {
            gameEngine_1.default.getModules().uiControlModule.showMessageBox("请先选择法宝");
            return;
        }
        this.level.roleAddWeapon(this.selectId);
        this.level.gamePauseFlag = false;
        this.level.role.showTitle("2");
        this.ClosePage();
    };
    peopleArcheryRouGePage.prototype.onBtnRefrensh = function () {
        var _this = this;
        if (gameEngine_1.default.getServices().userSrv.getCoins() > 0) {
            // 有广告币
            this.loadPage();
            gameEngine_1.default.getServices().userSrv.setCoins(-1, true);
        }
        else {
            gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().loadAndShowVideoAd(function () {
                _this.loadPage();
            }, function () { }, null, "箭箭箭看广告刷新法宝");
        }
    };
    peopleArcheryRouGePage.prototype.update = function (dt) {
        this.level.gamePauseFlag = true;
    };
    peopleArcheryRouGePage.prototype.onDestroy = function () {
        this.level.gamePauseFlag = false;
    };
    __decorate([
        property({ type: cc.Node, tooltip: "item节点" })
    ], peopleArcheryRouGePage.prototype, "item", void 0);
    __decorate([
        property({ type: cc.Node, tooltip: "itemContent" })
    ], peopleArcheryRouGePage.prototype, "itemContent", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "有可合成的显示图片" })
    ], peopleArcheryRouGePage.prototype, "canSyncSpf", void 0);
    __decorate([
        property({ type: cc.SpriteFrame, tooltip: "没有可合成的显示图片" })
    ], peopleArcheryRouGePage.prototype, "noSyncSpf", void 0);
    peopleArcheryRouGePage = __decorate([
        ccclass
    ], peopleArcheryRouGePage);
    return peopleArcheryRouGePage;
}(PageBase_1.default));
exports.default = peopleArcheryRouGePage;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZVxcUGFnZVxccGVvcGxlQXJjaGVyeVJvdUdlUGFnZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSx1REFBNEM7QUFDNUMsOERBQTZEO0FBQzdELGdFQUEyRDtBQUUzRCw2Q0FBd0M7QUFFeEMsd0NBQW1DO0FBRTdCLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQW9ELDBDQUFRO0lBQTVEO1FBQUEscUVBeUtDO1FBdEtHLFVBQUksR0FBVyxJQUFJLENBQUM7UUFHcEIsaUJBQVcsR0FBVyxJQUFJLENBQUM7UUFHM0IsZ0JBQVUsR0FBa0IsSUFBSSxDQUFDO1FBRWpDLGVBQVMsR0FBa0IsSUFBSSxDQUFDO1FBRWhDLFdBQUssR0FBUyxFQUFFLENBQUM7UUFFakIsY0FBUSxHQUFZLEVBQUUsQ0FBQztRQUV2QixpQkFBVyxHQUFZLEVBQUUsQ0FBQztRQUUxQixjQUFRLEdBQVUsQ0FBQyxDQUFDO1FBRXBCLFdBQUssR0FBdUIsSUFBSSxDQUFDO1FBRWpDLGNBQVEsR0FBVSxFQUFFLENBQUM7O0lBa0p6QixDQUFDO0lBaEpTLDJDQUFVLEdBQWhCLFVBQWlCLEtBQXFCO3VDQUFHLE9BQU87OztnQkFDNUMsaUJBQU0sVUFBVSxZQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUNwQixHQUFHLEdBQUcsb0JBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxjQUFjLENBQUMsU0FBUyxDQUFDLHlCQUFXLENBQUMsT0FBTyxDQUFDLHdCQUF3QixDQUFDLENBQUM7Z0JBQ2hHLFlBQVksR0FBUyxFQUFFLENBQUM7Z0JBQzVCLFdBQWlCLEVBQUgsV0FBRyxFQUFILGlCQUFHLEVBQUgsSUFBRyxFQUFDO29CQUFWLEVBQUU7b0JBQ0Ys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O0lBR3BCO1FBREMsUUFBUSxDQUFDLEVBQUMsSUFBSSxFQUFDLEVBQUUsQ0FBQyxJQUFJLEVBQUMsT0FBTyxFQUFDLGFBQWEsRUFBQyxDQUFDOytEQUNwQjtJQUczQjtRQURDLFFBQVEsQ0FBQyxFQUFDLElBQUksRUFBQyxFQUFFLENBQUMsV0FBVyxFQUFDLE9BQU8sRUFBQyxXQUFXLEVBQUMsQ0FBQzs4REFDbkI7SUFFakM7UUFEQyxRQUFRLENBQUMsRUFBQyxJQUFJLEVBQUMsRUFBRSxDQUFDLFdBQVcsRUFBQyxPQUFPLEVBQUMsWUFBWSxFQUFDLENBQUM7NkRBQ3JCO0lBWGYsc0JBQXNCO1FBRDFDLE9BQU87T0FDYSxzQkFBc0IsQ0F5SzFDO0lBQUQsNkJBQUM7Q0F6S0QsQUF5S0MsQ0F6S21ELGtCQUFRLEdBeUszRDtrQkF6S29CLHNCQUFzQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBPMUhEIGZyb20gXCIuLi8uLi9lbmdpbmVzL2dhbWVFbmdpbmVcIjtcbmltcG9ydCB7IENzdkZpbGVLaW5kIH0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbGlicy9Dc3ZGaWxlS2luZFwiO1xuaW1wb3J0IGRhdGFfY29udHJvbCBmcm9tIFwiLi4vLi4vZW5naW5lcy9saWJzL2RhdGFfY29udHJvbFwiO1xuaW1wb3J0IGxldmVsX3Blb3BsZUFyY2hlcnkgZnJvbSBcIi4uLy4uL2xldmVsQnVuZGxlcy9sZXZlbF9QZW9wbGVBcmNoZXJ5L2xldmVsX3Blb3BsZUFyY2hlcnlcIjtcbmltcG9ydCBQYWdlQmFzZSBmcm9tIFwiLi4vQmFzZS9QYWdlQmFzZVwiO1xuaW1wb3J0IHsgSVBhZ2VQcmFtc0Jhc2UgfSBmcm9tIFwiLi4vSW50ZXJmYWNlXCI7XG5pbXBvcnQgbWFpblJvb3QgZnJvbSBcIi4uL01haW5Sb290XCI7XG5cbmNvbnN0IHtjY2NsYXNzLCBwcm9wZXJ0eX0gPSBjYy5fZGVjb3JhdG9yO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgcGVvcGxlQXJjaGVyeVJvdUdlUGFnZSBleHRlbmRzIFBhZ2VCYXNlIHtcblxuICAgIEBwcm9wZXJ0eSh7dHlwZTpjYy5Ob2RlLHRvb2x0aXA6XCJpdGVt6IqC54K5XCJ9KVxuICAgIGl0ZW06Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuTm9kZSx0b29sdGlwOlwiaXRlbUNvbnRlbnRcIn0pXG4gICAgaXRlbUNvbnRlbnQ6Y2MuTm9kZSA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIuacieWPr+WQiOaIkOeahOaYvuekuuWbvueJh1wifSlcbiAgICBjYW5TeW5jU3BmOmNjLlNwcml0ZUZyYW1lID0gbnVsbDtcbiAgICBAcHJvcGVydHkoe3R5cGU6Y2MuU3ByaXRlRnJhbWUsdG9vbHRpcDpcIuayoeacieWPr+WQiOaIkOeahOaYvuekuuWbvueJh1wifSlcbiAgICBub1N5bmNTcGY6Y2MuU3ByaXRlRnJhbWUgPSBudWxsO1xuXG4gICAgZGF0YXM6YW55W10gPSBbXTtcblxuICAgIGFyaXNlSWRzOnN0cmluZ1tdID0gW107XG5cbiAgICBvbGRBcmlzZUlkczpzdHJpbmdbXSA9IFtdO1xuXG4gICAgbWF4Q291bnQ6bnVtYmVyID0gMztcblxuICAgIGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkgPSBudWxsO1xuXG4gICAgc2VsZWN0SWQ6c3RyaW5nID0gXCJcIjtcblxuICAgIGFzeW5jIE9uUGFnZU9wZW4ocHJhbXM6IElQYWdlUHJhbXNCYXNlKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIHN1cGVyLk9uUGFnZU9wZW4ocHJhbXMpO1xuICAgICAgICBsZXQgaWRzID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdklkcyhDc3ZGaWxlS2luZC5Dc3ZGaWxlLnBlb3BsZUFyY2hlcnlNYWdpY1dlYXBvbik7XG4gICAgICAgIGxldCBhcmlzZURhdGFBcnk6YW55W10gPSBbXTtcbiAgICAgICAgZm9yKGxldCBpZCBvZiBpZHMpe1xuICAgICAgICAgICAgbGV0IGRhdGEgPSBPMUhELmdldE1hbmFnZXJzKCkuY3N2RGF0YU1hbmFnZXIuZ2V0Q3N2RGF0YUl0ZW0oQ3N2RmlsZUtpbmQuQ3N2RmlsZS5wZW9wbGVBcmNoZXJ5TWFnaWNXZWFwb24saWQpO1xuICAgICAgICAgICAgaWYoZGF0YVtcImFyaXNlX2ZsYWdcIl0gPT0gXCIxXCIpe1xuICAgICAgICAgICAgICAgIGFyaXNlRGF0YUFyeS5wdXNoKGRhdGEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuZGF0YXMgPSBhcmlzZURhdGFBcnk7XG4gICAgfVxuXG4gICAgYmluZExldmVsKGxldmVsOmxldmVsX3Blb3BsZUFyY2hlcnkpe1xuICAgICAgICB0aGlzLmxldmVsID0gbGV2ZWw7XG4gICAgICAgIHRoaXMubG9hZFBhZ2UoKTtcbiAgICAgICAgdGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBsb2FkUGFnZSgpe1xuICAgICAgICBsZXQgbmVlZENyZWF0ZUNvdW50Om51bWJlciA9IHRoaXMubWF4Q291bnQgLSB0aGlzLml0ZW1Db250ZW50LmNoaWxkcmVuQ291bnQ7XG4gICAgICAgIGlmKG5lZWRDcmVhdGVDb3VudCA+MCl7XG4gICAgICAgICAgICBmb3IobGV0IGkgPSAwOyBpPG5lZWRDcmVhdGVDb3VudDsgaSsrKXtcbiAgICAgICAgICAgICAgICBsZXQgaXRlbTpjYy5Ob2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5pdGVtKTtcbiAgICAgICAgICAgICAgICBpdGVtLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgaXRlbS5zZXRQYXJlbnQodGhpcy5pdGVtQ29udGVudCk7XG4gICAgICAgICAgICAgICAgaXRlbS5vbigndG91Y2hlbmQnLHRoaXMub25TZWxlY3RJdGVtLHRoaXMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGxldCBhcmlzZUlkczpzdHJpbmdbXSA9IHRoaXMub2xkQXJpc2VJZHMuY29uY2F0KCk7XG4gICAgICAgIHRoaXMuYXJpc2VJZHMgPSBbXTtcbiAgICAgICAgdGhpcy5pdGVtQ29udGVudC5jaGlsZHJlbi5mb3JFYWNoKChuOmNjLk5vZGUpPT57XG4gICAgICAgICAgICBsZXQgcmFuZERhdGEgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KHRoaXMuZGF0YXMpO1xuICAgICAgICAgICAgbGV0IHJhbmRJZDpzdHJpbmcgPSByYW5kRGF0YVtcImlkXCJdO1xuICAgICAgICAgICAgd2hpbGUoYXJpc2VJZHMuaW5jbHVkZXMocmFuZElkKSl7XG4gICAgICAgICAgICAgICAgcmFuZERhdGEgPSBkYXRhX2NvbnRyb2wuZ2V0UmFuZEl0ZW1PZkFycmF5KHRoaXMuZGF0YXMpO1xuICAgICAgICAgICAgICAgIHJhbmRJZCA9IHJhbmREYXRhW1wiaWRcIl07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBhcmlzZUlkcy5wdXNoKHJhbmRJZCk7XG4gICAgICAgICAgICB0aGlzLmFyaXNlSWRzLnB1c2gocmFuZElkKTtcbiAgICAgICAgICAgIGxldCBpZCA9IHJhbmRJZDtcbiAgICAgICAgICAgIHRoaXMucmVmcmVuc2hJdGVtKG4scmFuZERhdGEpO1xuICAgICAgICAgICAgbGV0IHNwOmNjLlNwcml0ZSA9IG4uZ2V0Q2hpbGRCeU5hbWUoXCJpY29uXCIpLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICAgICAgbGV0IHN5bmNMYjpjYy5Ob2RlID0gbi5nZXRDaGlsZEJ5TmFtZShcImxiU3luc2ljXCIpO1xuICAgICAgICAgICAgbGV0IGxiUGFyYW06Y2MuTGFiZWwgPSBuLmdldENoaWxkQnlOYW1lKFwibGJQYXJhbVwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICAgICAgLy8g5Yqg6L29aWNvblxuICAgICAgICAgICAgbGV0IGljb25QYXRoOnN0cmluZyA9IHJhbmREYXRhW1wiaWNvbl9wYXRoXCJdO1xuICAgICAgICAgICAgbWFpblJvb3QuTGV2ZWxTeXN0ZW0uZ2V0T25lVHlwZUJ1bmRsZSh0aGlzLmxldmVsLmdldExldmVsSW5mbygpLmxldmVsVHlwZSkubG9hZChgc2VsZWN0V2VhcG9uLyR7aWNvblBhdGh9YCxjYy5TcHJpdGVGcmFtZSwoZXJyLHNwZjpjYy5TcHJpdGVGcmFtZSk9PntcbiAgICAgICAgICAgICAgICBpZihlcnIpe1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWKoOi9vemBk+WFt2ljb27lpLHotKVcIixlcnIpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHNwLnNwcml0ZUZyYW1lID0gc3BmO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBsZXQgcm9sZVdlYXBvbnM6c3RyaW5nW10gPSB0aGlzLmxldmVsLnJvbGUuZ2V0V2VhcG9ucygpO1xuICAgICAgICAgICAgbGV0IHN5bmNGbGFnOmJvb2xlYW4gPSBmYWxzZTtcbiAgICAgICAgICAgIGZvcihsZXQgd2VhcG9uSWQgb2Ygcm9sZVdlYXBvbnMpe1xuICAgICAgICAgICAgICAgIGxldCBkYXRhID0gTzFIRC5nZXRNYW5hZ2VycygpLmNzdkRhdGFNYW5hZ2VyLmdldENzdkRhdGFJdGVtKENzdkZpbGVLaW5kLkNzdkZpbGUucGVvcGxlQXJjaGVyeU1hZ2ljV2VhcG9uLHdlYXBvbklkKTtcbiAgICAgICAgICAgICAgICBsZXQgY2FuX3N5bnRoZXNpc19pZCA9IGRhdGFbXCJjYW5fc3ludGhlc2lzX2lkXCJdO1xuICAgICAgICAgICAgICAgIGlmKGNhbl9zeW50aGVzaXNfaWQgPT0gaWQpe1xuICAgICAgICAgICAgICAgICAgICBzeW5jRmxhZyA9IHRydWU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbGV0IGJnU3A6Y2MuU3ByaXRlID0gbi5nZXRDaGlsZEJ5TmFtZShcImJnXCIpLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICAgICAgc3luY0ZsYWcgPSBzeW5jRmxhZyAmJiAhdGhpcy5sZXZlbC5yb2xlLnN5bnRoZXNpc0ZsYWc7XG4gICAgICAgICAgICBpZihzeW5jRmxhZyl7XG4gICAgICAgICAgICAgICAgYmdTcC5zcHJpdGVGcmFtZSA9IHRoaXMuY2FuU3luY1NwZjtcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIGJnU3Auc3ByaXRlRnJhbWUgPSB0aGlzLm5vU3luY1NwZjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHN5bmNMYi5hY3RpdmUgPSBzeW5jRmxhZztcbiAgICAgICAgICAgIGxldCBwYXJhbSA9IHJhbmREYXRhW1wicGFyYW1cIl07XG4gICAgICAgICAgICBsYlBhcmFtLnN0cmluZyA9IFwiXCI7XG4gICAgICAgICAgICBsZXQgcEFyeTpzdHJpbmdbXSA9IHBhcmFtLnNwbGl0KFwiJlwiKTtcbiAgICAgICAgICAgIGxldCB0eXBlQXJ5OnN0cmluZ1tdID0gW107XG4gICAgICAgICAgICBsZXQgcGFyYW1Bcnk6bnVtYmVyW10gPSBbXTtcbiAgICAgICAgICAgIHBBcnkuZm9yRWFjaCgocDpzdHJpbmcpPT57XG4gICAgICAgICAgICAgICAgbGV0IHN0ckFyeTpzdHJpbmdbXSA9IHAuc3BsaXQoXCJ8XCIpO1xuICAgICAgICAgICAgICAgIHR5cGVBcnkucHVzaChzdHJBcnlbXCIwXCJdKTtcbiAgICAgICAgICAgICAgICBwYXJhbUFyeS5wdXNoKE51bWJlcihzdHJBcnlbXCIxXCJdKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGZvcihsZXQgaSA9MDsgaTxwQXJ5Lmxlbmd0aDtpKyspe1xuICAgICAgICAgICAgICAgIGxldCBkYXRhID0ge3BhcmFtX3R5cGU6dHlwZUFyeVtpXSxvcHRpb25fcGFyYW06cGFyYW1BcnlbaV19O1xuICAgICAgICAgICAgICAgIGxldCBjaGF0ID0gTzFIRC5nZXRNYW5hZ2VycygpLnBlb3BsZUFyY2hlcnlNYW5hZ2VyLmdldE9wdGlvblRleHQoZGF0YSk7XG4gICAgICAgICAgICAgICAgbGJQYXJhbS5zdHJpbmcgKz0gY2hhdCArIChpID09IDAgPyBcIlxcblwiIDpcIlwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMub2xkQXJpc2VJZHMgPSB0aGlzLmFyaXNlSWRzLmNvbmNhdCgpO1xuICAgIH1cblxuICAgIHJlZnJlbnNoSXRlbShpdGVtOmNjLk5vZGUsZGF0YTphbnkpe1xuICAgICAgICBsZXQgbmFtZSA9IGRhdGFbXCJuYW1lXCJdO1xuICAgICAgICBsZXQgbGJOYW1lOmNjLkxhYmVsID0gaXRlbS5nZXRDaGlsZEJ5TmFtZShcImxiTmFtZVwiKS5nZXRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICBsYk5hbWUuc3RyaW5nID0gbmFtZTtcblxuICAgICAgICByZXR1cm47XG4gICAgICAgIGxldCBpY29uUGF0aDpzdHJpbmcgPSBkYXRhW1wiaWNvbl9wYXRoXCJdO1xuICAgICAgICBtYWluUm9vdC5MZXZlbFN5c3RlbS5nZXRPbmVUeXBlQnVuZGxlKHRoaXMubGV2ZWwuZ2V0TGV2ZWxJbmZvKCkubGV2ZWxUeXBlKS5sb2FkKFwiXCIpXG4gICAgfVxuXG4gICAgb25TZWxlY3RJdGVtKGU6Y2MuRXZlbnQuRXZlbnRUb3VjaCl7XG4gICAgICAgIGxldCBub2RlOmNjLk5vZGUgPSBlLnRhcmdldDtcbiAgICAgICAgbGV0IHNsaWJsaW5nSW5kZXg6bnVtYmVyID0gbm9kZS5nZXRTaWJsaW5nSW5kZXgoKTtcbiAgICAgICAgbGV0IGlkID0gdGhpcy5hcmlzZUlkc1tzbGlibGluZ0luZGV4XTtcbiAgICAgICAgdGhpcy5zZWxlY3RJZCA9IGlkO1xuICAgICAgICB0aGlzLmFsbE5vZGVOb3RTZWxlY3QoKTtcbiAgICAgICAgdGhpcy5vbkJ0bkNvbWl0KCk7XG4gICAgICAgIC8vIOWwhuiKgueCueiuvue9ruS4uumAieS4reeKtuaAgVxuICAgIH1cblxuICAgIGFsbE5vZGVOb3RTZWxlY3QoKXtcbiAgICAgICAgLy8g5bCG5omA5pyJ6IqC54K56K6+572u5Li65pyq6YCJ5Lit54q25oCBXG4gICAgfVxuXG4gICAgb25CdG5Db21pdCgpe1xuICAgICAgICBpZighdGhpcy5zZWxlY3RJZCl7XG4gICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goXCLor7flhYjpgInmi6nms5Xlrp1cIik7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5sZXZlbC5yb2xlQWRkV2VhcG9uKHRoaXMuc2VsZWN0SWQpO1xuICAgICAgICB0aGlzLmxldmVsLmdhbWVQYXVzZUZsYWcgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5sZXZlbC5yb2xlLnNob3dUaXRsZShcIjJcIik7XG4gICAgICAgIHRoaXMuQ2xvc2VQYWdlKCk7XG4gICAgfVxuXG4gICAgb25CdG5SZWZyZW5zaCgpe1xuICAgICAgICBpZihPMUhELmdldFNlcnZpY2VzKCkudXNlclNydi5nZXRDb2lucygpID4gMCl7XG4gICAgICAgICAgICAvLyDmnInlub/lkYrluIFcbiAgICAgICAgICAgIHRoaXMubG9hZFBhZ2UoKTtcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS51c2VyU3J2LnNldENvaW5zKC0xLHRydWUpO1xuICAgICAgICB9ZWxzZXtcbiAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmxvYWRBbmRTaG93VmlkZW9BZCgoKT0+e1xuICAgICAgICAgICAgICAgIHRoaXMubG9hZFBhZ2UoKTtcbiAgICAgICAgICAgIH0sKCk9Pnt9LG51bGwsXCLnrq3nrq3nrq3nnIvlub/lkYrliLfmlrDms5Xlrp1cIilcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMubGV2ZWwuZ2FtZVBhdXNlRmxhZyA9IHRydWU7ICAgIFxuICAgIH1cblxuICAgIG9uRGVzdHJveSgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5sZXZlbC5nYW1lUGF1c2VGbGFnID0gZmFsc2U7XG4gICAgfVxufVxuIl19