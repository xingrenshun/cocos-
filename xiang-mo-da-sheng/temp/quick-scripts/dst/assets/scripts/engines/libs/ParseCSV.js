
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/ParseCSV.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '76fbeRqsuZHYp7lKYCTSk1b', 'ParseCSV');
// scripts/engines/libs/ParseCSV.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ParseCSV = /** @class */ (function () {
    function ParseCSV() {
    }
    ParseCSV.csvToArray = function (strData, strDelimiter) {
        strDelimiter = (strDelimiter || ",");
        var objPattern = new RegExp(("(\\" + strDelimiter + "|\\r?\\n|\\r|^)" +
            "(?:\"([^\"]*(?:\"\"[^\"]*)*)\"|" +
            "([^\"\\" + strDelimiter + "\\r\\n]*))"), "gi");
        var arrData = [[]];
        var arrMatches = null;
        while (arrMatches = objPattern.exec(strData)) {
            var strMatchedDelimiter = arrMatches[1];
            if (strMatchedDelimiter.length && (strMatchedDelimiter != strDelimiter)) {
                arrData.push([]);
            }
            if (arrMatches[2]) {
                var strMatchedValue = arrMatches[2].replace(new RegExp("\"\"", "g"), "\"");
            }
            else {
                var strMatchedValue = arrMatches[3];
            }
            arrData[arrData.length - 1].push(strMatchedValue);
        }
        if (arrData.length > 0) {
            var popData = arrData[arrData.length - 1];
            if (popData && popData.length <= 1) {
                if (popData[0] == null || popData[0] == '' || popData[0].trim() == '') {
                    arrData.pop();
                }
            }
        }
        return arrData;
    };
    return ParseCSV;
}());
exports.default = ParseCSV;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xcUGFyc2VDU1YudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQTtJQUFBO0lBd0NBLENBQUM7SUF0Q1UsbUJBQVUsR0FBakIsVUFBbUIsT0FBTyxFQUFFLFlBQXFCO1FBQzdDLFlBQVksR0FBRyxDQUFDLFlBQVksSUFBSSxHQUFHLENBQUMsQ0FBQztRQUNyQyxJQUFJLFVBQVUsR0FBRyxJQUFJLE1BQU0sQ0FDM0IsQ0FDQSxLQUFLLEdBQUcsWUFBWSxHQUFHLGlCQUFpQjtZQUN4QyxpQ0FBaUM7WUFDakMsU0FBUyxHQUFHLFlBQVksR0FBRyxZQUFZLENBQ3RDLEVBQ0QsSUFBSSxDQUNILENBQUM7UUFDRixJQUFJLE9BQU8sR0FBRyxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ25CLElBQUksVUFBVSxHQUFHLElBQUksQ0FBQztRQUN0QixPQUFPLFVBQVUsR0FBRyxVQUFVLENBQUMsSUFBSSxDQUFFLE9BQU8sQ0FBRSxFQUFDO1lBQzNDLElBQUksbUJBQW1CLEdBQUcsVUFBVSxDQUFFLENBQUMsQ0FBRSxDQUFDO1lBQzFDLElBQUksbUJBQW1CLENBQUMsTUFBTSxJQUFJLENBQUMsbUJBQW1CLElBQUksWUFBWSxDQUFDLEVBQUM7Z0JBQ3BFLE9BQU8sQ0FBQyxJQUFJLENBQUUsRUFBRSxDQUFFLENBQUM7YUFDdEI7WUFDRCxJQUFJLFVBQVUsQ0FBRSxDQUFDLENBQUUsRUFBQztnQkFDaEIsSUFBSSxlQUFlLEdBQUcsVUFBVSxDQUFFLENBQUMsQ0FBRSxDQUFDLE9BQU8sQ0FDN0MsSUFBSSxNQUFNLENBQUUsTUFBTSxFQUFFLEdBQUcsQ0FBRSxFQUN6QixJQUFJLENBQ1AsQ0FBQzthQUNEO2lCQUFNO2dCQUNILElBQUksZUFBZSxHQUFHLFVBQVUsQ0FBRSxDQUFDLENBQUUsQ0FBQzthQUN6QztZQUNELE9BQU8sQ0FBRSxPQUFPLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBRSxDQUFDLElBQUksQ0FBRSxlQUFlLENBQUUsQ0FBQztTQUN6RDtRQUNELElBQUcsT0FBTyxDQUFDLE1BQU0sR0FBQyxDQUFDLEVBQUM7WUFDaEIsSUFBSSxPQUFPLEdBQUcsT0FBTyxDQUFDLE9BQU8sQ0FBQyxNQUFNLEdBQUMsQ0FBQyxDQUFDLENBQUM7WUFDeEMsSUFBSSxPQUFPLElBQUksT0FBTyxDQUFDLE1BQU0sSUFBSSxDQUFDLEVBQUU7Z0JBQ2hDLElBQUksT0FBTyxDQUFDLENBQUMsQ0FBQyxJQUFJLElBQUksSUFBSSxPQUFPLENBQUMsQ0FBQyxDQUFDLElBQUksRUFBRSxJQUFJLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLEVBQUUsSUFBSSxFQUFFLEVBQUU7b0JBQ25FLE9BQU8sQ0FBQyxHQUFHLEVBQUUsQ0FBQztpQkFDakI7YUFDSjtTQUNKO1FBQ0QsT0FBTyxPQUFPLENBQUM7SUFDbkIsQ0FBQztJQUVMLGVBQUM7QUFBRCxDQXhDQSxBQXdDQyxJQUFBIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQYXJzZUNTViB7XG5cbiAgICBzdGF0aWMgY3N2VG9BcnJheSggc3RyRGF0YSwgc3RyRGVsaW1pdGVyPzogc3RyaW5nKSB7XG4gICAgICAgIHN0ckRlbGltaXRlciA9IChzdHJEZWxpbWl0ZXIgfHwgXCIsXCIpO1xuICAgICAgICB2YXIgb2JqUGF0dGVybiA9IG5ldyBSZWdFeHAoXG4gICAgICAgIChcbiAgICAgICAgXCIoXFxcXFwiICsgc3RyRGVsaW1pdGVyICsgXCJ8XFxcXHI/XFxcXG58XFxcXHJ8XilcIiArXG4gICAgICAgIFwiKD86XFxcIihbXlxcXCJdKig/OlxcXCJcXFwiW15cXFwiXSopKilcXFwifFwiICtcbiAgICAgICAgXCIoW15cXFwiXFxcXFwiICsgc3RyRGVsaW1pdGVyICsgXCJcXFxcclxcXFxuXSopKVwiXG4gICAgICAgICksXG4gICAgICAgIFwiZ2lcIlxuICAgICAgICApO1xuICAgICAgICB2YXIgYXJyRGF0YSA9IFtbXV07XG4gICAgICAgIHZhciBhcnJNYXRjaGVzID0gbnVsbDtcbiAgICAgICAgd2hpbGUgKGFyck1hdGNoZXMgPSBvYmpQYXR0ZXJuLmV4ZWMoIHN0ckRhdGEgKSl7XG4gICAgICAgICAgICB2YXIgc3RyTWF0Y2hlZERlbGltaXRlciA9IGFyck1hdGNoZXNbIDEgXTtcbiAgICAgICAgICAgIGlmIChzdHJNYXRjaGVkRGVsaW1pdGVyLmxlbmd0aCAmJiAoc3RyTWF0Y2hlZERlbGltaXRlciAhPSBzdHJEZWxpbWl0ZXIpKXtcbiAgICAgICAgICAgICAgICBhcnJEYXRhLnB1c2goIFtdICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoYXJyTWF0Y2hlc1sgMiBdKXtcbiAgICAgICAgICAgICAgICB2YXIgc3RyTWF0Y2hlZFZhbHVlID0gYXJyTWF0Y2hlc1sgMiBdLnJlcGxhY2UoXG4gICAgICAgICAgICAgICAgbmV3IFJlZ0V4cCggXCJcXFwiXFxcIlwiLCBcImdcIiApLFxuICAgICAgICAgICAgICAgIFwiXFxcIlwiXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB2YXIgc3RyTWF0Y2hlZFZhbHVlID0gYXJyTWF0Y2hlc1sgMyBdO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYXJyRGF0YVsgYXJyRGF0YS5sZW5ndGggLSAxIF0ucHVzaCggc3RyTWF0Y2hlZFZhbHVlICk7XG4gICAgICAgIH1cbiAgICAgICAgaWYoYXJyRGF0YS5sZW5ndGg+MCl7XG4gICAgICAgICAgICBsZXQgcG9wRGF0YSA9IGFyckRhdGFbYXJyRGF0YS5sZW5ndGgtMV07XG4gICAgICAgICAgICBpZiAocG9wRGF0YSAmJiBwb3BEYXRhLmxlbmd0aCA8PSAxKSB7XG4gICAgICAgICAgICAgICAgaWYgKHBvcERhdGFbMF0gPT0gbnVsbCB8fCBwb3BEYXRhWzBdID09ICcnIHx8IHBvcERhdGFbMF0udHJpbSgpID09ICcnKSB7XG4gICAgICAgICAgICAgICAgICAgIGFyckRhdGEucG9wKCk7XG4gICAgICAgICAgICAgICAgfSBcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gYXJyRGF0YTtcbiAgICB9XG5cbn1cblxuIl19