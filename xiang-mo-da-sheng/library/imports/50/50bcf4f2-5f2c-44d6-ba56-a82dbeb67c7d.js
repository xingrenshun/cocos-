"use strict";
cc._RF.push(module, '50bcfTyXyxE1rpWqC2+tnx9', 'Enum');
// scripts/Game/Enum.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INPUT_TYPE = exports.BTNTYPE = exports.NODE_TYPE = exports.GAME_EVENT = exports.SWITCH_TYPE = exports.TOUCH_TYPE = exports.PAGE = void 0;
var PAGE;
(function (PAGE) {
    PAGE["INGAMEPAGE"] = "InGamePage";
    PAGE["WINPAGE"] = "WinPage";
    PAGE["LOSEPAGE"] = "LosePage";
    PAGE["LEVELMENU"] = "LevelMenu";
    PAGE["PAUSEPAGE"] = "PausePage";
    PAGE["TIPSPAGE"] = "TipsShowPage";
    PAGE["MODEMENU"] = "ModeMenu";
    PAGE["LEVELSKINMENU"] = "LevelSkinMenu";
    PAGE["APPLESNAKE"] = "AppleSnakePage";
    PAGE["UNLOCKPAGE"] = "UnLockPage";
    PAGE["UNLOCKALLPAGE"] = "UnLockAllPage";
    PAGE["DAILYBONUSPAGE"] = "dailyBonusPage";
    PAGE["LEVEL_PEOPLE_ARCHERY_RESULTPAGE"] = "level_peopleArchery_ResultPage";
    PAGE["PEOPLE_ARCHERY_INGAME_PAGE"] = "PeopleInGamePage";
    PAGE["CARD_COMPOSITION_INGAME_PAGE"] = "CardCompositionInGamePage";
    PAGE["PEOPLE_ARCHERY_EXIT_PAGE"] = "level_peopleArchery_ExitDialog";
    PAGE["BUNCH_INGAME_PAGE"] = "bunchInGamePage";
    PAGE["EXTRA_AD_PAGE"] = "extraAdPage";
    PAGE["GOLD_MINER_INGAME_PAGE"] = "goldMinerInGamePage";
    PAGE["LEVEL_PEOPLE_ARCHERY_RESETINFINITYPAGE"] = "level_peopleArchery_resetInfinityPage";
    PAGE["LEVEL_GOLD_MINER_SHOPPAGE"] = "goldMinerShopPage";
    PAGE["CARD_INTRODUCTION"] = "cardIntroduction";
    PAGE["PEOPLE_ARCHERY_ROUGE"] = "peopleArcheryRougePage";
    PAGE["PEOPLE_ARCHERY_SELECT_ROLE_PAGE"] = "peopleArcherySelectRolePage";
    PAGE["PEOPLE_ARCHERY_SYNTH_PAGE"] = "PeopleArcherySynthPage";
    PAGE["PEOPEL_ARCHERY_GET_MONEY_PAGE"] = "PeopleArcheryGetMoneyPage";
    PAGE["PEOPLE_ARCHERY_START_PAGE"] = "peopleArcheryStartPage";
})(PAGE = exports.PAGE || (exports.PAGE = {}));
var TOUCH_TYPE;
(function (TOUCH_TYPE) {
    TOUCH_TYPE[TOUCH_TYPE["SINGLE"] = 0] = "SINGLE";
    TOUCH_TYPE[TOUCH_TYPE["DOUBLE_SLIDER"] = 1] = "DOUBLE_SLIDER";
    TOUCH_TYPE[TOUCH_TYPE["DOUBLE_ZOOM"] = 2] = "DOUBLE_ZOOM";
    TOUCH_TYPE[TOUCH_TYPE["DOUBLE_ROT"] = 3] = "DOUBLE_ROT";
})(TOUCH_TYPE = exports.TOUCH_TYPE || (exports.TOUCH_TYPE = {}));
var SWITCH_TYPE;
(function (SWITCH_TYPE) {
    SWITCH_TYPE["SOUND"] = "SoundSwitch";
    SWITCH_TYPE["VIBRATE"] = "VirSwitch";
})(SWITCH_TYPE = exports.SWITCH_TYPE || (exports.SWITCH_TYPE = {}));
var GAME_EVENT;
(function (GAME_EVENT) {
    GAME_EVENT["SELECTED_PUZZLE"] = "selected_puzzle";
    GAME_EVENT["CHECK_PUZZLE"] = "check_puzzle";
    GAME_EVENT["REFRESH_PUZZLE"] = "refresh_puzzle";
    GAME_EVENT["DRAWLINE_GAME_RUN"] = "drawLine_Game_Run";
    GAME_EVENT["DRAWLINE_GAME_OVER"] = "drawLine_Game_Over";
    GAME_EVENT["DRAWLINE_LOSE"] = "drawLine_Lose";
    GAME_EVENT["DRAWLINE_WIN"] = "drawLine_Win";
    GAME_EVENT["DRAWLINE_BTN"] = "drawLine_Btn";
    GAME_EVENT["DONOTMOVE_LOSE"] = "donotMoveLose";
    GAME_EVENT["ON_BTN_TIPS"] = "onBtnTips";
    GAME_EVENT["ON_BTN_ANSWER"] = "onBtnAnswer";
    GAME_EVENT["ON_TIPS_GOT"] = "onTipsGot";
    GAME_EVENT["ON_ANSWER_GOT"] = "onAnswerGot";
    /**游戏恢复 */
    GAME_EVENT["GAME_RESUME"] = "gameResume";
    /**游戏暂停 */
    GAME_EVENT["GAME_PAUSE"] = "gamePause";
    //-----
    GAME_EVENT["ON_STEP_RUN"] = "onStepRun";
    GAME_EVENT["ON_NODE_DEATH"] = "onNodeDeath";
    GAME_EVENT["ON_ALL_NODE_DEATH"] = "onAllNodeDeath";
    GAME_EVENT["ON_GROW_COUNT_ADD"] = "onGrowCountAdd";
    GAME_EVENT["ON_BODY_ENTER"] = "onBodyEnter";
    GAME_EVENT["ON_SKINBTN_CLICK"] = "onskinBtn";
    GAME_EVENT["ON_TIPS_OPEN"] = "onTipsOpen";
    GAME_EVENT["ON_EXPLODE_END"] = "onExplodeEnd";
    GAME_EVENT["ON_HIDE_INGAME"] = "onHideIngame";
    GAME_EVENT["ON_GAME_END"] = "onGameOver";
    //----
    GAME_EVENT["FINDMODE_CAN_TIPS"] = "findWordModeTips";
    GAME_EVENT["STOP_ATT"] = "STOP_ATT";
    GAME_EVENT["SHOW_COUNT"] = "SHOW_COUNT";
})(GAME_EVENT = exports.GAME_EVENT || (exports.GAME_EVENT = {}));
var NODE_TYPE;
(function (NODE_TYPE) {
    NODE_TYPE[NODE_TYPE["BODY"] = 0] = "BODY";
    NODE_TYPE[NODE_TYPE["HEAD"] = 1] = "HEAD";
    NODE_TYPE[NODE_TYPE["ROCK"] = 2] = "ROCK";
    NODE_TYPE[NODE_TYPE["GROUND"] = 3] = "GROUND";
    NODE_TYPE[NODE_TYPE["FOOD"] = 4] = "FOOD";
    NODE_TYPE[NODE_TYPE["END"] = 5] = "END";
    NODE_TYPE[NODE_TYPE["STAB"] = 6] = "STAB";
})(NODE_TYPE = exports.NODE_TYPE || (exports.NODE_TYPE = {}));
var BTNTYPE;
(function (BTNTYPE) {
    BTNTYPE["UP"] = "UpBtn";
    BTNTYPE["DOWN"] = "DownBtn";
    BTNTYPE["LEFT"] = "LeftBtn";
    BTNTYPE["RIGHT"] = "RightBtn";
    BTNTYPE["RESTART"] = "RestartBtn";
})(BTNTYPE = exports.BTNTYPE || (exports.BTNTYPE = {}));
var INPUT_TYPE;
(function (INPUT_TYPE) {
    INPUT_TYPE[INPUT_TYPE["RIGHT"] = 0] = "RIGHT";
    INPUT_TYPE[INPUT_TYPE["LEFT"] = 1] = "LEFT";
})(INPUT_TYPE = exports.INPUT_TYPE || (exports.INPUT_TYPE = {}));

cc._RF.pop();