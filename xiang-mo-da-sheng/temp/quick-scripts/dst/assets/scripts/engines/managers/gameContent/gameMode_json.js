
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/managers/gameContent/gameMode_json.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '82b55TxVEtEYbSZfd6tVnMG', 'gameMode_json');
// scripts/engines/managers/gameContent/gameMode_json.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SCENE_MODE = exports.GAME_MODE = void 0;
//
var GAME_MODE;
(function (GAME_MODE) {
    GAME_MODE[GAME_MODE["NORMAL"] = 0] = "NORMAL";
    GAME_MODE[GAME_MODE["CARD_COMPOSITION"] = 1] = "CARD_COMPOSITION";
    GAME_MODE[GAME_MODE["SHENQIHANZI"] = 3] = "SHENQIHANZI";
    GAME_MODE[GAME_MODE["WANGENG"] = 4] = "WANGENG";
    GAME_MODE[GAME_MODE["LIANXIAN"] = 5] = "LIANXIAN";
    GAME_MODE[GAME_MODE["FIGHTMDOE"] = 6] = "FIGHTMDOE";
    GAME_MODE[GAME_MODE["ONE_CHAR"] = 7] = "ONE_CHAR";
    GAME_MODE[GAME_MODE["RED_BLOCK"] = 8] = "RED_BLOCK";
})(GAME_MODE = exports.GAME_MODE || (exports.GAME_MODE = {}));
//场景类别
var SCENE_MODE;
(function (SCENE_MODE) {
    SCENE_MODE[SCENE_MODE["NORMAL"] = 0] = "NORMAL";
    //场景
    SCENE_MODE[SCENE_MODE["FIRE"] = 0] = "FIRE";
    //预制体
    SCENE_MODE[SCENE_MODE["PREFAB"] = 1] = "PREFAB";
})(SCENE_MODE = exports.SCENE_MODE || (exports.SCENE_MODE = {}));
//模式配置
var MODES = [
    {
        type: GAME_MODE.NORMAL,
        name: "normalMode",
        sceneName: "normalMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "射箭大师",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.CARD_COMPOSITION,
        name: "normalMode",
        sceneName: "normalMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "解压扑克",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.SHENQIHANZI,
        name: "normalMode",
        sceneName: "normalMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "神奇文字",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.WANGENG,
        name: "normalMode",
        sceneName: "normalMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "救救动物",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.LIANXIAN,
        name: "normalMode",
        sceneName: "normalMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "黄金矿工",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.FIGHTMDOE,
        name: "fightMode",
        sceneName: "fightMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "闯关模式",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.ONE_CHAR,
        name: "oneCharMode",
        sceneName: "oneCharMode",
        sceneMode: SCENE_MODE.FIRE,
        explain: "闯关模式",
        lookVideCount: 0,
    },
    {
        type: GAME_MODE.RED_BLOCK,
        name: "redBlock",
        sceneName: "redBlock",
        sceneMode: SCENE_MODE.FIRE,
        explain: "红木模式",
        lookVideCount: 0,
    }
];
var map = {};
var mapInit = function () {
    for (var index = 0; index < MODES.length; index++) {
        var element = MODES[index];
        map[element.type] = element;
    }
};
mapInit();
function default_1() {
    //
    return map;
}
exports.default = default_1;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbWFuYWdlcnNcXGdhbWVDb250ZW50XFxnYW1lTW9kZV9qc29uLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVBLEVBQUU7QUFDRixJQUFZLFNBU1g7QUFURCxXQUFZLFNBQVM7SUFDbkIsNkNBQVUsQ0FBQTtJQUNWLGlFQUFvQixDQUFBO0lBQ3BCLHVEQUFlLENBQUE7SUFDZiwrQ0FBVyxDQUFBO0lBQ1gsaURBQVksQ0FBQTtJQUNaLG1EQUFTLENBQUE7SUFDVCxpREFBUSxDQUFBO0lBQ1IsbURBQVMsQ0FBQTtBQUNYLENBQUMsRUFUVyxTQUFTLEdBQVQsaUJBQVMsS0FBVCxpQkFBUyxRQVNwQjtBQUVELE1BQU07QUFDTixJQUFZLFVBTVg7QUFORCxXQUFZLFVBQVU7SUFDcEIsK0NBQU0sQ0FBQTtJQUNOLElBQUk7SUFDSiwyQ0FBUSxDQUFBO0lBQ1IsS0FBSztJQUNMLCtDQUFNLENBQUE7QUFDUixDQUFDLEVBTlcsVUFBVSxHQUFWLGtCQUFVLEtBQVYsa0JBQVUsUUFNckI7QUFFRCxNQUFNO0FBQ04sSUFBTSxLQUFLLEdBQXFCO0lBQzlCO1FBQ0UsSUFBSSxFQUFFLFNBQVMsQ0FBQyxNQUFNO1FBQ3RCLElBQUksRUFBRSxZQUFZO1FBQ2xCLFNBQVMsRUFBRSxZQUFZO1FBQ3ZCLFNBQVMsRUFBRSxVQUFVLENBQUMsSUFBSTtRQUMxQixPQUFPLEVBQUUsTUFBTTtRQUNmLGFBQWEsRUFBRSxDQUFDO0tBQ2pCO0lBQ0Q7UUFDRSxJQUFJLEVBQUUsU0FBUyxDQUFDLGdCQUFnQjtRQUNoQyxJQUFJLEVBQUUsWUFBWTtRQUNsQixTQUFTLEVBQUUsWUFBWTtRQUN2QixTQUFTLEVBQUUsVUFBVSxDQUFDLElBQUk7UUFDMUIsT0FBTyxFQUFFLE1BQU07UUFDZixhQUFhLEVBQUUsQ0FBQztLQUNqQjtJQUNEO1FBQ0UsSUFBSSxFQUFFLFNBQVMsQ0FBQyxXQUFXO1FBQzNCLElBQUksRUFBRSxZQUFZO1FBQ2xCLFNBQVMsRUFBRSxZQUFZO1FBQ3ZCLFNBQVMsRUFBRSxVQUFVLENBQUMsSUFBSTtRQUMxQixPQUFPLEVBQUUsTUFBTTtRQUNmLGFBQWEsRUFBRSxDQUFDO0tBQ2pCO0lBQ0Q7UUFDRSxJQUFJLEVBQUUsU0FBUyxDQUFDLE9BQU87UUFDdkIsSUFBSSxFQUFFLFlBQVk7UUFDbEIsU0FBUyxFQUFFLFlBQVk7UUFDdkIsU0FBUyxFQUFFLFVBQVUsQ0FBQyxJQUFJO1FBQzFCLE9BQU8sRUFBRSxNQUFNO1FBQ2YsYUFBYSxFQUFFLENBQUM7S0FDakI7SUFDRDtRQUNFLElBQUksRUFBRSxTQUFTLENBQUMsUUFBUTtRQUN4QixJQUFJLEVBQUUsWUFBWTtRQUNsQixTQUFTLEVBQUUsWUFBWTtRQUN2QixTQUFTLEVBQUUsVUFBVSxDQUFDLElBQUk7UUFDMUIsT0FBTyxFQUFFLE1BQU07UUFDZixhQUFhLEVBQUUsQ0FBQztLQUNqQjtJQUNEO1FBQ0UsSUFBSSxFQUFFLFNBQVMsQ0FBQyxTQUFTO1FBQ3pCLElBQUksRUFBRSxXQUFXO1FBQ2pCLFNBQVMsRUFBRSxXQUFXO1FBQ3RCLFNBQVMsRUFBRSxVQUFVLENBQUMsSUFBSTtRQUMxQixPQUFPLEVBQUUsTUFBTTtRQUNmLGFBQWEsRUFBRSxDQUFDO0tBQ2pCO0lBQ0Q7UUFDRSxJQUFJLEVBQUUsU0FBUyxDQUFDLFFBQVE7UUFDeEIsSUFBSSxFQUFFLGFBQWE7UUFDbkIsU0FBUyxFQUFFLGFBQWE7UUFDeEIsU0FBUyxFQUFFLFVBQVUsQ0FBQyxJQUFJO1FBQzFCLE9BQU8sRUFBRSxNQUFNO1FBQ2YsYUFBYSxFQUFFLENBQUM7S0FDakI7SUFDRDtRQUNFLElBQUksRUFBRSxTQUFTLENBQUMsU0FBUztRQUN6QixJQUFJLEVBQUUsVUFBVTtRQUNoQixTQUFTLEVBQUUsVUFBVTtRQUNyQixTQUFTLEVBQUUsVUFBVSxDQUFDLElBQUk7UUFDMUIsT0FBTyxFQUFFLE1BQU07UUFDZixhQUFhLEVBQUUsQ0FBQztLQUNqQjtDQUNGLENBQUM7QUFNRixJQUFJLEdBQUcsR0FBdUIsRUFBRSxDQUFDO0FBQ2pDLElBQUksT0FBTyxHQUFHO0lBQ1osS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLEVBQUUsS0FBSyxHQUFHLEtBQUssQ0FBQyxNQUFNLEVBQUUsS0FBSyxFQUFFLEVBQUU7UUFDakQsSUFBTSxPQUFPLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQzdCLEdBQUcsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLEdBQUcsT0FBTyxDQUFDO0tBQzdCO0FBQ0gsQ0FBQyxDQUFDO0FBQ0YsT0FBTyxFQUFFLENBQUM7QUFDVjtJQUNFLEVBQUU7SUFDRixPQUFPLEdBQUcsQ0FBQztBQUNiLENBQUM7QUFIRCw0QkFHQyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEdhbWVNb2RlRGV0YWlsIH0gZnJvbSBcIi4uL2dhbWVNYW5hZ2VyXCI7XG5cbi8vXG5leHBvcnQgZW51bSBHQU1FX01PREUge1xuICBOT1JNQUwgPSAwLCAvL+mXr+WFs+aooeW8j1xuICBDQVJEX0NPTVBPU0lUSU9OID0gMSwgIC8v5pyA5paw5YWz5Y2h5qih5byPXG4gIFNIRU5RSUhBTlpJID0gMywgLy/npZ7lpYfmsYnlrZfmqKHlvI9cbiAgV0FOR0VORyA9IDQsIC8v546p5qKX5raI6Zmk5qih5byPXG4gIExJQU5YSUFOID0gNSwgLy/ov57nur/ovr7kurrmqKHlvI9cbiAgRklHSFRNRE9FLFxuICBPTkVfQ0hBUixcbiAgUkVEX0JMT0NLXG59XG5cbi8v5Zy65pmv57G75YirXG5leHBvcnQgZW51bSBTQ0VORV9NT0RFIHtcbiAgTk9STUFMLFxuICAvL+WcuuaZr1xuICBGSVJFID0gMCxcbiAgLy/pooTliLbkvZNcbiAgUFJFRkFCLFxufVxuXG4vL+aooeW8j+mFjee9rlxuY29uc3QgTU9ERVM6IEdhbWVNb2RlRGV0YWlsW10gPSBbXG4gIHtcbiAgICB0eXBlOiBHQU1FX01PREUuTk9STUFMLFxuICAgIG5hbWU6IFwibm9ybWFsTW9kZVwiLFxuICAgIHNjZW5lTmFtZTogXCJub3JtYWxNb2RlXCIsXG4gICAgc2NlbmVNb2RlOiBTQ0VORV9NT0RFLkZJUkUsXG4gICAgZXhwbGFpbjogXCLlsITnrq3lpKfluIhcIixcbiAgICBsb29rVmlkZUNvdW50OiAwLFxuICB9LFxuICB7XG4gICAgdHlwZTogR0FNRV9NT0RFLkNBUkRfQ09NUE9TSVRJT04sXG4gICAgbmFtZTogXCJub3JtYWxNb2RlXCIsXG4gICAgc2NlbmVOYW1lOiBcIm5vcm1hbE1vZGVcIixcbiAgICBzY2VuZU1vZGU6IFNDRU5FX01PREUuRklSRSxcbiAgICBleHBsYWluOiBcIuino+WOi+aJkeWFi1wiLFxuICAgIGxvb2tWaWRlQ291bnQ6IDAsXG4gIH0sXG4gIHtcbiAgICB0eXBlOiBHQU1FX01PREUuU0hFTlFJSEFOWkksXG4gICAgbmFtZTogXCJub3JtYWxNb2RlXCIsXG4gICAgc2NlbmVOYW1lOiBcIm5vcm1hbE1vZGVcIixcbiAgICBzY2VuZU1vZGU6IFNDRU5FX01PREUuRklSRSxcbiAgICBleHBsYWluOiBcIuelnuWlh+aWh+Wtl1wiLFxuICAgIGxvb2tWaWRlQ291bnQ6IDAsXG4gIH0sXG4gIHtcbiAgICB0eXBlOiBHQU1FX01PREUuV0FOR0VORyxcbiAgICBuYW1lOiBcIm5vcm1hbE1vZGVcIixcbiAgICBzY2VuZU5hbWU6IFwibm9ybWFsTW9kZVwiLFxuICAgIHNjZW5lTW9kZTogU0NFTkVfTU9ERS5GSVJFLFxuICAgIGV4cGxhaW46IFwi5pWR5pWR5Yqo54mpXCIsXG4gICAgbG9va1ZpZGVDb3VudDogMCxcbiAgfSxcbiAge1xuICAgIHR5cGU6IEdBTUVfTU9ERS5MSUFOWElBTixcbiAgICBuYW1lOiBcIm5vcm1hbE1vZGVcIixcbiAgICBzY2VuZU5hbWU6IFwibm9ybWFsTW9kZVwiLFxuICAgIHNjZW5lTW9kZTogU0NFTkVfTU9ERS5GSVJFLFxuICAgIGV4cGxhaW46IFwi6buE6YeR55+/5belXCIsXG4gICAgbG9va1ZpZGVDb3VudDogMCxcbiAgfSxcbiAge1xuICAgIHR5cGU6IEdBTUVfTU9ERS5GSUdIVE1ET0UsXG4gICAgbmFtZTogXCJmaWdodE1vZGVcIixcbiAgICBzY2VuZU5hbWU6IFwiZmlnaHRNb2RlXCIsXG4gICAgc2NlbmVNb2RlOiBTQ0VORV9NT0RFLkZJUkUsXG4gICAgZXhwbGFpbjogXCLpl6/lhbPmqKHlvI9cIixcbiAgICBsb29rVmlkZUNvdW50OiAwLFxuICB9LFxuICB7XG4gICAgdHlwZTogR0FNRV9NT0RFLk9ORV9DSEFSLFxuICAgIG5hbWU6IFwib25lQ2hhck1vZGVcIixcbiAgICBzY2VuZU5hbWU6IFwib25lQ2hhck1vZGVcIixcbiAgICBzY2VuZU1vZGU6IFNDRU5FX01PREUuRklSRSxcbiAgICBleHBsYWluOiBcIumXr+WFs+aooeW8j1wiLFxuICAgIGxvb2tWaWRlQ291bnQ6IDAsXG4gIH0sXG4gIHtcbiAgICB0eXBlOiBHQU1FX01PREUuUkVEX0JMT0NLLFxuICAgIG5hbWU6IFwicmVkQmxvY2tcIixcbiAgICBzY2VuZU5hbWU6IFwicmVkQmxvY2tcIixcbiAgICBzY2VuZU1vZGU6IFNDRU5FX01PREUuRklSRSxcbiAgICBleHBsYWluOiBcIue6ouacqOaooeW8j1wiLFxuICAgIGxvb2tWaWRlQ291bnQ6IDAsXG4gIH1cbl07XG4vL1RPRE8g5paw5qih5byP55yL6L+Z6YeMXG50eXBlIElNb2RlTWFwID0ge1xuICBbbW9kZSBpbiBHQU1FX01PREVdOiBHYW1lTW9kZURldGFpbDtcbn07XG5cbmxldCBtYXA6IElNb2RlTWFwID0gPElNb2RlTWFwPnt9O1xubGV0IG1hcEluaXQgPSAoKSA9PiB7XG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBNT0RFUy5sZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gTU9ERVNbaW5kZXhdO1xuICAgIG1hcFtlbGVtZW50LnR5cGVdID0gZWxlbWVudDtcbiAgfVxufTtcbm1hcEluaXQoKTtcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uICgpIHtcbiAgLy9cbiAgcmV0dXJuIG1hcDtcbn1cbiJdfQ==