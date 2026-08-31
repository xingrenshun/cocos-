
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/CsvFileKind.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '592dc3xvbhAorblP2uXgwOx', 'CsvFileKind');
// scripts/engines/libs/CsvFileKind.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CsvFileKind = void 0;
var CSV_PATH = 'config/csv/';
/**
 * csv文件类
 */
var CsvFileKind;
(function (CsvFileKind) {
    /** 通用数值 */
    var GeneralValue;
    (function (GeneralValue) {
        GeneralValue["CSV_TITLE"] = "title";
    })(GeneralValue = CsvFileKind.GeneralValue || (CsvFileKind.GeneralValue = {}));
    /**
     * csv 文件
     */
    CsvFileKind.CsvFile = {
        peopleArcheryBox: CSV_PATH + "peopleArchery/peopleArcheryBox",
        peopleArcheryOption: CSV_PATH + "peopleArchery/peopleArcheryOption",
        peopleArcheryOptionDoor: CSV_PATH + "peopleArchery/peopleArcheryOptionDoor",
        peopleArcheryTimeLine: CSV_PATH + "peopleArchery/peopleArcheryTimeLine",
        peopleArcheryTimeLineFile0: CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile0",
        peopleArcheryTimeLineFile1: CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile1",
        peopleArcheryTimeLineFile2: CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile2",
        peopleArcheryTimeLineFile3: CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile3",
        peopleArcheryTimeLineFile4: CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile4",
        peopleArcheryInfinityEnemyHp: CSV_PATH + "peopleArchery/peopleArcheryInfinityEnemyHp",
        cardCompositionLevel: CSV_PATH + "cardComposition/cardCompositionLevel",
        bunchbunchbunchLevel: CSV_PATH + "bunchbunchbunch/bunchbunchbunchLevel",
        goldMinerLevel: CSV_PATH + "goldMiner/goldMinerLevel",
        goldMinerHookLevel: CSV_PATH + "goldMiner/goldMinerHookLevel",
        goldMinerHoookGooods: CSV_PATH + "goldMiner/goldMinerGoods",
        goldMinerChats: CSV_PATH + "goldMiner/goldMinerChats",
        goldMinerProp: CSV_PATH + "goldMiner/goldMinerProp",
        peopleArcheryRole: CSV_PATH + "peopleArchery/peopleArcheryRole",
        peopleArcheryTalent: CSV_PATH + "peopleArchery/peopleArcheryTalent",
        peopleArcheryMagicWeapon: CSV_PATH + "peopleArchery/peopleArcheryMagicWeapon",
        peopleArcherySurviveCatastrophe: CSV_PATH + "peopleArchery/peopleArcherySurviveCatastrophe",
    };
})(CsvFileKind = exports.CsvFileKind || (exports.CsvFileKind = {}));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xcQ3N2RmlsZUtpbmQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRUEsSUFBTSxRQUFRLEdBQUcsYUFBYSxDQUFDO0FBQy9COztHQUVHO0FBQ0gsSUFBaUIsV0FBVyxDQWtDM0I7QUFsQ0QsV0FBaUIsV0FBVztJQUV4QixXQUFXO0lBQ1gsSUFBWSxZQUVYO0lBRkQsV0FBWSxZQUFZO1FBQ3BCLG1DQUFtQixDQUFBO0lBQ3ZCLENBQUMsRUFGVyxZQUFZLEdBQVosd0JBQVksS0FBWix3QkFBWSxRQUV2QjtJQUVEOztPQUVHO0lBQ1UsbUJBQU8sR0FBRztRQUNuQixnQkFBZ0IsRUFBQyxRQUFRLEdBQUcsZ0NBQWdDO1FBQzVELG1CQUFtQixFQUFDLFFBQVEsR0FBRyxtQ0FBbUM7UUFDbEUsdUJBQXVCLEVBQUMsUUFBUSxHQUFHLHVDQUF1QztRQUMxRSxxQkFBcUIsRUFBQyxRQUFRLEdBQUcscUNBQXFDO1FBQ3RFLDBCQUEwQixFQUFDLFFBQVEsR0FBRywwQ0FBMEM7UUFDaEYsMEJBQTBCLEVBQUMsUUFBUSxHQUFHLDBDQUEwQztRQUNoRiwwQkFBMEIsRUFBQyxRQUFRLEdBQUcsMENBQTBDO1FBQ2hGLDBCQUEwQixFQUFDLFFBQVEsR0FBRywwQ0FBMEM7UUFDaEYsMEJBQTBCLEVBQUMsUUFBUSxHQUFHLDBDQUEwQztRQUNoRiw0QkFBNEIsRUFBQyxRQUFRLEdBQUcsNENBQTRDO1FBQ3BGLG9CQUFvQixFQUFDLFFBQVEsR0FBRyxzQ0FBc0M7UUFDdEUsb0JBQW9CLEVBQUMsUUFBUSxHQUFHLHNDQUFzQztRQUN0RSxjQUFjLEVBQUMsUUFBUSxHQUFHLDBCQUEwQjtRQUNwRCxrQkFBa0IsRUFBQyxRQUFRLEdBQUcsOEJBQThCO1FBQzVELG9CQUFvQixFQUFDLFFBQVEsR0FBRywwQkFBMEI7UUFDMUQsY0FBYyxFQUFDLFFBQVEsR0FBRywwQkFBMEI7UUFDcEQsYUFBYSxFQUFDLFFBQVEsR0FBRyx5QkFBeUI7UUFDbEQsaUJBQWlCLEVBQUMsUUFBUSxHQUFHLGlDQUFpQztRQUM5RCxtQkFBbUIsRUFBQyxRQUFRLEdBQUcsbUNBQW1DO1FBQ2xFLHdCQUF3QixFQUFDLFFBQVEsR0FBRyx3Q0FBd0M7UUFDNUUsK0JBQStCLEVBQUMsUUFBUSxHQUFHLCtDQUErQztLQUM3RixDQUFBO0FBRUwsQ0FBQyxFQWxDZ0IsV0FBVyxHQUFYLG1CQUFXLEtBQVgsbUJBQVcsUUFrQzNCIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiXG5cbmNvbnN0IENTVl9QQVRIID0gJ2NvbmZpZy9jc3YvJztcbi8qKlxuICogY3N25paH5Lu257G7XG4gKi9cbmV4cG9ydCBuYW1lc3BhY2UgQ3N2RmlsZUtpbmQge1xuXG4gICAgLyoqIOmAmueUqOaVsOWAvCAqLyAgXG4gICAgZXhwb3J0IGVudW0gR2VuZXJhbFZhbHVlIHtcbiAgICAgICAgQ1NWX1RJVExFID0gJ3RpdGxlJyxcbiAgICB9XG4gICAgXG4gICAgLyoqXG4gICAgICogY3N2IOaWh+S7tlxuICAgICAqL1xuICAgIGV4cG9ydCBjb25zdCBDc3ZGaWxlID0ge1xuICAgICAgICBwZW9wbGVBcmNoZXJ5Qm94OkNTVl9QQVRIICsgXCJwZW9wbGVBcmNoZXJ5L3Blb3BsZUFyY2hlcnlCb3hcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeU9wdGlvbjpDU1ZfUEFUSCArIFwicGVvcGxlQXJjaGVyeS9wZW9wbGVBcmNoZXJ5T3B0aW9uXCIsXG4gICAgICAgIHBlb3BsZUFyY2hlcnlPcHRpb25Eb29yOkNTVl9QQVRIICsgXCJwZW9wbGVBcmNoZXJ5L3Blb3BsZUFyY2hlcnlPcHRpb25Eb29yXCIsXG4gICAgICAgIHBlb3BsZUFyY2hlcnlUaW1lTGluZTpDU1ZfUEFUSCArIFwicGVvcGxlQXJjaGVyeS9wZW9wbGVBcmNoZXJ5VGltZUxpbmVcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTA6Q1NWX1BBVEggKyBcInBlb3BsZUFyY2hlcnkvcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTBcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTE6Q1NWX1BBVEggKyBcInBlb3BsZUFyY2hlcnkvcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTFcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTI6Q1NWX1BBVEggKyBcInBlb3BsZUFyY2hlcnkvcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTJcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTM6Q1NWX1BBVEggKyBcInBlb3BsZUFyY2hlcnkvcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTNcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTQ6Q1NWX1BBVEggKyBcInBlb3BsZUFyY2hlcnkvcGVvcGxlQXJjaGVyeVRpbWVMaW5lRmlsZTRcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeUluZmluaXR5RW5lbXlIcDpDU1ZfUEFUSCArIFwicGVvcGxlQXJjaGVyeS9wZW9wbGVBcmNoZXJ5SW5maW5pdHlFbmVteUhwXCIsXG4gICAgICAgIGNhcmRDb21wb3NpdGlvbkxldmVsOkNTVl9QQVRIICsgXCJjYXJkQ29tcG9zaXRpb24vY2FyZENvbXBvc2l0aW9uTGV2ZWxcIixcbiAgICAgICAgYnVuY2hidW5jaGJ1bmNoTGV2ZWw6Q1NWX1BBVEggKyBcImJ1bmNoYnVuY2hidW5jaC9idW5jaGJ1bmNoYnVuY2hMZXZlbFwiLFxuICAgICAgICBnb2xkTWluZXJMZXZlbDpDU1ZfUEFUSCArIFwiZ29sZE1pbmVyL2dvbGRNaW5lckxldmVsXCIsXG4gICAgICAgIGdvbGRNaW5lckhvb2tMZXZlbDpDU1ZfUEFUSCArIFwiZ29sZE1pbmVyL2dvbGRNaW5lckhvb2tMZXZlbFwiLFxuICAgICAgICBnb2xkTWluZXJIb29va0dvb29kczpDU1ZfUEFUSCArIFwiZ29sZE1pbmVyL2dvbGRNaW5lckdvb2RzXCIsXG4gICAgICAgIGdvbGRNaW5lckNoYXRzOkNTVl9QQVRIICsgXCJnb2xkTWluZXIvZ29sZE1pbmVyQ2hhdHNcIixcbiAgICAgICAgZ29sZE1pbmVyUHJvcDpDU1ZfUEFUSCArIFwiZ29sZE1pbmVyL2dvbGRNaW5lclByb3BcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVJvbGU6Q1NWX1BBVEggKyBcInBlb3BsZUFyY2hlcnkvcGVvcGxlQXJjaGVyeVJvbGVcIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVRhbGVudDpDU1ZfUEFUSCArIFwicGVvcGxlQXJjaGVyeS9wZW9wbGVBcmNoZXJ5VGFsZW50XCIsXG4gICAgICAgIHBlb3BsZUFyY2hlcnlNYWdpY1dlYXBvbjpDU1ZfUEFUSCArIFwicGVvcGxlQXJjaGVyeS9wZW9wbGVBcmNoZXJ5TWFnaWNXZWFwb25cIixcbiAgICAgICAgcGVvcGxlQXJjaGVyeVN1cnZpdmVDYXRhc3Ryb3BoZTpDU1ZfUEFUSCArIFwicGVvcGxlQXJjaGVyeS9wZW9wbGVBcmNoZXJ5U3Vydml2ZUNhdGFzdHJvcGhlXCIsXG4gICAgfVxuXG59Il19