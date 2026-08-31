
(function () {
var scripts = [{"deps":{"./assets/scripts/engines/components/comSpSkeleton":1,"./assets/scripts/engines/managers/gameContent/gameMode_json":2,"./assets/scripts/engines/services/miniGameContent/native/native":3,"./assets/scripts/engines/modules/gameWebSocketContent/messageConfig":4,"./assets/scripts/modes/base/Bezier":5,"./assets/scripts/scenes/hall/disItem":6,"./assets/scripts/O1ModuleRes/control/addUserProp":7,"./assets/scripts/levelBundles/level_PeopleArchery/base/level_PeopleArcheryUnitBase":8,"./assets/scripts/modes/normalMode/levelAvoid/level32/level32":9,"./assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteClickObj":10,"./assets/scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1":11,"./assets/scripts/douyin":12,"./assets/scripts/engines/superInterface":13,"./assets/scripts/engines/configs/engineConfig":14,"./assets/scripts/engines/libs/node_component":15,"./assets/scripts/engines/modules/uiModule/o1MessageBox":16,"./assets/scripts/engines/modules/httpContent/gameHttpContent":17,"./assets/scripts/engines/services/userContent/userInterface":18,"./assets/scripts/engines/services/miniGameContent/miniApp":19,"./assets/scripts/engines/services/miniGameContent/oppo/oppoApi":20,"./assets/scripts/engines/services/miniGameContent/ks/KSAPI":21,"./assets/scripts/engines/services/miniGameContent/wx/wxApi":22,"./assets/scripts/engines/services/miniGameContent/tt/ttApi":23,"./assets/scripts/engines/services/miniGameContent/vivo/vivoApi":24,"./assets/scripts/res/nineSpace":25,"./assets/scripts/scenes/loading/loadConfig_json":26,"./assets/scripts/scenes/test/filterWord":27,"./assets/scripts/scenes/start/realNameATT":28,"./assets/scripts/O1ModuleRes/preload/dialogMiniGameJump":29,"./assets/scripts/O1ModuleRes/frame/logScreen":30,"./assets/scripts/O1ModuleRes/public/cellMiniGameJump":31,"./assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_ResultPage":32,"./assets/scripts/levelBundles/level_PeopleArchery/level_peopleArchery":33,"./assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryEnemy":34,"./assets/scripts/modes/normalMode/levelAvoid/base/levelAvoidEnemy":35,"./assets/scripts/modes/normalMode/level_InputReply/level_InputReply":36,"./assets/scripts/modes/normalMode/baseScript/Drag":37,"./assets/scripts/modes/normalMode/levelAvoid/levelAvoidBase":38,"./assets/scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20Item":39,"./assets/scripts/modes/normalMode/levelLianXian/level1/levelLianXian1Item":40,"./assets/scripts/engines/components/nodeBreath":41,"./assets/scripts/engines/components/comFirstPlayerProtect":42,"./assets/scripts/engines/components/slider":43,"./assets/scripts/engines/configs/logConfig":44,"./assets/scripts/engines/components/level":45,"./assets/scripts/engines/components/ChangeImgUtil":46,"./assets/scripts/engines/gameEngine":47,"./assets/scripts/engines/components/nodeLight":48,"./assets/scripts/engines/configs/copy":49,"./assets/scripts/engines/libs/ParseCSV":50,"./assets/scripts/engines/libs/FileKind":51,"./assets/scripts/engines/configs/gameConfig":52,"./assets/scripts/engines/libs/utilsModel":53,"./assets/scripts/engines/configs/zi_jsonTwo":54,"./assets/scripts/engines/configs/ziBi_json":55,"./assets/scripts/engines/libs/data_control":56,"./assets/scripts/engines/managers/goldMinerManager":57,"./assets/scripts/engines/managers/gameManager":58,"./assets/scripts/engines/libs/physics_tool":59,"./assets/scripts/engines/managers/ziManager":60,"./assets/scripts/engines/managers/soundManager":61,"./assets/scripts/engines/managers/superManager":62,"./assets/scripts/engines/modules/superModule":63,"./assets/scripts/engines/configs/zi_json":64,"./assets/scripts/engines/modules/uiModule":65,"./assets/scripts/engines/services/logService":66,"./assets/scripts/engines/modules/gameWebSocketModule":67,"./assets/scripts/engines/managers/CsvDataManage":68,"./assets/scripts/engines/managers/peopleArcheryManage":69,"./assets/scripts/engines/services/userService":70,"./assets/scripts/engines/modules/uiModule/o1DialogBox":71,"./assets/scripts/engines/modules/gameHttpModule":72,"./assets/scripts/engines/services/miniGameService":73,"./assets/scripts/engines/libs/CsvFileKind":74,"./assets/scripts/engines/services/ossService":75,"./assets/scripts/engines/services/superService":76,"./assets/scripts/engines/services/localStorageService":77,"./assets/scripts/engines/services/miniGameContent/miniParam":78,"./assets/scripts/modes/normalMode":79,"./assets/scripts/engines/services/miniGameContent/dataField":80,"./assets/scripts/engines/modules/uiModule/o1Loading":81,"./assets/scripts/res/shouShi_database":82,"./assets/scripts/res/infinitypower":83,"./assets/scripts/scenes/loading":84,"./assets/scripts/scenes/hall/disPlayItem":85,"./assets/scripts/scenes/hall":86,"./assets/scripts/scenes/hall/disPlayLayer":87,"./assets/scripts/scenes/hall/disPlayConfig":88,"./assets/scripts/res/skill_map_pos_json":89,"./assets/scripts/scenes/hall/disFindItem":90,"./assets/scripts/O1ModuleRes/control/attention":91,"./assets/scripts/scenes/start/codeHead":92,"./assets/scripts/O1ModuleRes/control/gameSetting":93,"./assets/scripts/O1ModuleRes/control/btButton":94,"./assets/scripts/O1ModuleRes/control/recordVoiceChange":95,"./assets/scripts/O1ModuleRes/frame/versionNotice":96,"./assets/scripts/O1ModuleRes/control/coin":97,"./assets/scripts/O1ModuleRes/control/loadingAni":98,"./assets/scripts/O1ModuleRes/preload/scrollMiniGameJump":99,"./assets/scripts/O1ModuleRes/preload/cellLayerMiniGameJump":100,"./assets/scripts/O1ModuleRes/control/Ipha_SimpleAni_icon":101,"./assets/scripts/modal":102,"./assets/scripts/O1ModuleRes/control/RewardView":103,"./assets/scripts/scenes/start":104,"./assets/scripts/O1ModuleRes/control/power":105,"./assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryMap":106,"./assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryOption":107,"./assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBullet":108,"./assets/scripts/modes/normalMode/level_InputReply/level_InputReply2":109,"./assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryPeople":110,"./assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteBase":111,"./assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBox":112,"./assets/scripts/modes/normalMode/levelLianXian/level1/LevelLianXian1":113,"./assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteItemBase":114,"./assets/scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20":115,"./assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteAnswerNode":116,"./assets/scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1Item":117,"./assets/scripts/Game/Base/DragBase":118,"./assets/o1SceneBundles/hall/test/testConfig":119,"./assets/scripts/config/nomal/WordConfig":120,"./assets/scripts/Game/Obj/LevelBtn":121,"./assets/scripts/Game/Page/LevelPage":122,"./assets/scripts/Game/Services/ConfigService":123,"./assets/scripts/Game/System/UISystem":124,"./assets/scripts/sdk/uma/src/umaConfig":125,"./assets/scripts/engines/services/miniGameContent/h5/h5Api":126,"./assets/scripts/levelBundles/level_PeopleArchery/pageItem/level_peopleArchery_boxDialogItem":127,"./assets/scripts/levelBundles/level_PeopleArchery/const/peopleArcheryConst":128,"./assets/scripts/levelBundles/level_PeopleArchery/other/level_peopleArcheryMapMove":129,"./assets/scripts/modes/normalMode/levelAvoid/level29/level29":130,"./assets/scripts/Game/Base/GuassianBlur":131,"./assets/scripts/Game/Base/PageBase":132,"./assets/scripts/Game/Interface":133,"./assets/scripts/Game/Const":134,"./assets/scripts/Game/Enum":135,"./assets/scripts/Game/AccelerometerMgr":136,"./assets/scripts/Game/Obj/Follow":137,"./assets/scripts/Game/GyroscopeMgr":138,"./assets/scripts/Game/Base/SystemBase":139,"./assets/scripts/Game/Base/LevelBase":140,"./assets/scripts/Game/Obj/ModeBtn":141,"./assets/scripts/Game/Base/ServicesBase":142,"./assets/scripts/Game/MainRoot":143,"./assets/scripts/Game/Base/ClickBase":144,"./assets/scripts/Game/Obj/tipsPageSpNode":145,"./assets/scripts/Game/Obj/TweenAnim":146,"./assets/scripts/Game/Obj/DragonBtn":147,"./assets/scripts/Game/Obj/peopleArcheryRoleItem":148,"./assets/scripts/Game/Obj/settingBtn":149,"./assets/scripts/Game/Page/ModeMenu":150,"./assets/scripts/Game/Page/LevelMeun":151,"./assets/scripts/Game/Obj/Mass":152,"./assets/scripts/Game/Page/PeopleArcheryGetMoneyPage":153,"./assets/scripts/Game/Obj/videoBtn":154,"./assets/scripts/config/inteface":155,"./assets/scripts/Game/Page/PausePage":156,"./assets/scripts/Game/Page/LosePage":157,"./assets/scripts/Game/Page/peopleArcheryStartPage":158,"./assets/scripts/Game/Page/peopleArcheryInGamePage":159,"./assets/scripts/Game/Page/peopleArcheryRouGePage":160,"./assets/scripts/Game/Page/peopleArcherySynthPage":161,"./assets/scripts/Game/Page/TipsPage":162,"./assets/scripts/engines/components/cloudFloat":163,"./assets/scripts/Game/Page/InGamePage":164,"./assets/scripts/Game/System/LevelSystem":165,"./assets/scripts/Game/Page/WinPage":166,"./assets/scripts/Game/System/InputSystem":167,"./assets/scripts/Game/Page/peopleArcherySelectRolePage":168,"./assets/scripts/engines/components/addDestok":169,"./assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_resetInfinityPage":170,"./assets/scripts/modes/normalMode/levelAvoid/base/ScheduleCom":171,"./assets/scripts/modes/normalMode/levelAvoid/base/levelAvoidPlayer":172,"./assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_openBoxPage":173,"./assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_exitPage":174,"./assets/scripts/modes/normalMode/levelAvoid/level32/levelAviodGA":175,"./assets/o1SceneBundles/hall/test/test":176},"path":"preview-scripts/__qc_index__.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/components/comSpSkeleton.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/managers/gameContent/gameMode_json.js"},{"deps":{"../miniApp":19},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/native/native.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/modules/gameWebSocketContent/messageConfig.js"},{"deps":{},"path":"preview-scripts/assets/scripts/modes/base/Bezier.js"},{"deps":{"./disPlayConfig":88,"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/scenes/hall/disItem.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/services/userContent/userInterface":18,"../../engines/libs/data_control":56,"../../engines/configs/gameConfig":52,"../../Game/Obj/videoBtn":154,"../../Game/MainRoot":143,"../../Game/Enum":135},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/addUserProp.js"},{"deps":{"../../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/base/level_PeopleArcheryUnitBase.js"},{"deps":{"../../../../engines/gameEngine":47,"../../../../engines/libs/data_control":56,"../base/levelAvoidEnemy":35,"../base/levelAvoidPlayer":172,"../levelAvoidBase":38},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/level32/level32.js"},{"deps":{"../../../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteClickObj.js"},{"deps":{"../../../../engines/components/comSpSkeleton":1,"../../../../engines/gameEngine":47,"../../../../Game/Base/LevelBase":140,"./LevelLianXian_1Item":117},"path":"preview-scripts/assets/scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1.js"},{"deps":{},"path":"preview-scripts/assets/scripts/douyin.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/superInterface.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/engineConfig.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/libs/node_component.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/modules/uiModule/o1MessageBox.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/modules/httpContent/gameHttpContent.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/services/userContent/userInterface.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/miniApp.js"},{"deps":{"../miniApp":19,"../../../configs/gameConfig":52,"../../../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/oppo/oppoApi.js"},{"deps":{"../miniApp":19,"../../../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/ks/KSAPI.js"},{"deps":{"../miniApp":19,"../../../../sdk/uma/src/umaConfig":125},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/wx/wxApi.js"},{"deps":{"../miniApp":19,"../../../configs/gameConfig":52,"../miniParam":78,"../../../libs/data_control":56,"../../../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/tt/ttApi.js"},{"deps":{"../miniApp":19,"../../../configs/gameConfig":52,"../../../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/vivo/vivoApi.js"},{"deps":{"../engines/gameEngine":47,"./shouShi_database":82},"path":"preview-scripts/assets/scripts/res/nineSpace.js"},{"deps":{},"path":"preview-scripts/assets/scripts/scenes/loading/loadConfig_json.js"},{"deps":{},"path":"preview-scripts/assets/scripts/scenes/test/filterWord.js"},{"deps":{"../../engines/gameEngine":47,"./codeHead":92},"path":"preview-scripts/assets/scripts/scenes/start/realNameATT.js"},{"deps":{"../../engines/configs/gameConfig":52,"../public/cellMiniGameJump":31},"path":"preview-scripts/assets/scripts/O1ModuleRes/preload/dialogMiniGameJump.js"},{"deps":{"../control/btButton":94},"path":"preview-scripts/assets/scripts/O1ModuleRes/frame/logScreen.js"},{"deps":{"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/O1ModuleRes/public/cellMiniGameJump.js"},{"deps":{"../../../Game/Base/PageBase":132,"../../../Game/Enum":135,"../../../Game/MainRoot":143,"../../../engines/configs/gameConfig":52,"../../../engines/gameEngine":47,"../../../engines/services/userContent/userInterface":18},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_ResultPage.js"},{"deps":{"../../Game/Base/LevelBase":140,"../../engines/gameEngine":47,"../../engines/libs/CsvFileKind":74,"../../engines/libs/data_control":56,"./base/level_PeopleArcheryUnitBase":8,"./unit/level_peopleArcheryOption":107,"./unit/level_peopleArcheryPeople":110,"./unit/level_peopleArcheryEnemy":34,"./unit/level_peopleArcheryBox":112,"./page/level_peopleArchery_openBoxPage":173,"./unit/level_peopleArcheryBullet":108,"../../Game/MainRoot":143,"../../Game/Enum":135},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/level_peopleArchery.js"},{"deps":{"../../../engines/gameEngine":47,"../../../engines/libs/CsvFileKind":74,"../../../engines/libs/data_control":56,"../base/level_PeopleArcheryUnitBase":8},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryEnemy.js"},{"deps":{"../../../../engines/libs/data_control":56},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/base/levelAvoidEnemy.js"},{"deps":{"../../../engines/gameEngine":47,"../../../Game/Base/LevelBase":140,"../../../Game/Enum":135,"../../../Game/MainRoot":143},"path":"preview-scripts/assets/scripts/modes/normalMode/level_InputReply/level_InputReply.js"},{"deps":{},"path":"preview-scripts/assets/scripts/modes/normalMode/baseScript/Drag.js"},{"deps":{"../../../engines/configs/gameConfig":52,"../../../engines/gameEngine":47,"../../../engines/services/userContent/userInterface":18,"../../../Game/Base/LevelBase":140,"../../../Game/Enum":135,"../../../Game/MainRoot":143,"./base/levelAvoidEnemy":35,"./base/ScheduleCom":171},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/levelAvoidBase.js"},{"deps":{"../../../../engines/gameEngine":47,"../base/LevelLianXian_1Item":117},"path":"preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20Item.js"},{"deps":{"../base/LevelLianXian_1Item":117},"path":"preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level1/levelLianXian1Item.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/components/nodeBreath.js"},{"deps":{"../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/components/comFirstPlayerProtect.js"},{"deps":{"../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/components/slider.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/logConfig.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/components/level.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/components/ChangeImgUtil.js"},{"deps":{"./services/localStorageService":77,"./managers/soundManager":61,"./services/ossService":75,"./services/miniGameService":73,"./services/userService":70,"./managers/gameManager":58,"./modules/uiModule":65,"./modules/gameHttpModule":72,"./modules/gameWebSocketModule":67,"./services/logService":66,"./configs/engineConfig":14,"../Game/MainRoot":143,"./managers/ziManager":60,"./managers/peopleArcheryManage":69,"./managers/CsvDataManage":68,"./managers/goldMinerManager":57},"path":"preview-scripts/assets/scripts/engines/gameEngine.js"},{"deps":{"../libs/data_control":56},"path":"preview-scripts/assets/scripts/engines/components/nodeLight.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/copy.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/libs/ParseCSV.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/libs/FileKind.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/gameConfig.js"},{"deps":{"../gameEngine":47,"./FileKind":51,"./ParseCSV":50},"path":"preview-scripts/assets/scripts/engines/libs/utilsModel.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/zi_jsonTwo.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/ziBi_json.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/libs/data_control.js"},{"deps":{"./superManager":62},"path":"preview-scripts/assets/scripts/engines/managers/goldMinerManager.js"},{"deps":{"./superManager":62,"./gameContent/gameMode_json":2,"../gameEngine":47,"../libs/data_control":56,"../configs/gameConfig":52,"../../O1ModuleRes/frame/versionNotice":96},"path":"preview-scripts/assets/scripts/engines/managers/gameManager.js"},{"deps":{"./node_component":15},"path":"preview-scripts/assets/scripts/engines/libs/physics_tool.js"},{"deps":{"../configs/ziBi_json":55,"../configs/zi_json":64,"../configs/zi_jsonTwo":54,"./superManager":62},"path":"preview-scripts/assets/scripts/engines/managers/ziManager.js"},{"deps":{"./superManager":62,"../gameEngine":47,"../services/miniGameContent/miniApp":19},"path":"preview-scripts/assets/scripts/engines/managers/soundManager.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/managers/superManager.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/modules/superModule.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/configs/zi_json.js"},{"deps":{"./superModule":63,"./uiModule/o1MessageBox":16,"./uiModule/o1DialogBox":71,"./uiModule/o1Loading":81,"../gameEngine":47,"../../O1ModuleRes/control/RewardView":103,"../../O1ModuleRes/control/addUserProp":7,"../../Game/MainRoot":143,"../libs/data_control":56,"../configs/gameConfig":52},"path":"preview-scripts/assets/scripts/engines/modules/uiModule.js"},{"deps":{"./superService":76,"../configs/gameConfig":52},"path":"preview-scripts/assets/scripts/engines/services/logService.js"},{"deps":{"./gameWebSocketContent/messageConfig":4,"./superModule":63},"path":"preview-scripts/assets/scripts/engines/modules/gameWebSocketModule.js"},{"deps":{"../gameEngine":47,"../libs/CsvFileKind":74,"../libs/data_control":56,"../libs/utilsModel":53,"./superManager":62},"path":"preview-scripts/assets/scripts/engines/managers/CsvDataManage.js"},{"deps":{"../gameEngine":47,"../libs/CsvFileKind":74,"./superManager":62},"path":"preview-scripts/assets/scripts/engines/managers/peopleArcheryManage.js"},{"deps":{"./superService":76,"../gameEngine":47,"../configs/gameConfig":52,"../libs/data_control":56},"path":"preview-scripts/assets/scripts/engines/services/userService.js"},{"deps":{"../../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/modules/uiModule/o1DialogBox.js"},{"deps":{"./superModule":63},"path":"preview-scripts/assets/scripts/engines/modules/gameHttpModule.js"},{"deps":{"./superService":76,"./miniGameContent/h5/h5Api":126,"./miniGameContent/tt/ttApi":23,"./miniGameContent/native/native":3,"./miniGameContent/ks/KSAPI":21,"./miniGameContent/vivo/vivoApi":24,"./miniGameContent/oppo/oppoApi":20},"path":"preview-scripts/assets/scripts/engines/services/miniGameService.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/libs/CsvFileKind.js"},{"deps":{"./superService":76,"../configs/gameConfig":52,"./miniGameService":73,"../configs/logConfig":44,"../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/services/ossService.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/services/superService.js"},{"deps":{"./superService":76},"path":"preview-scripts/assets/scripts/engines/services/localStorageService.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/miniParam.js"},{"deps":{},"path":"preview-scripts/assets/scripts/modes/normalMode.js"},{"deps":{},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/dataField.js"},{"deps":{"../../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/modules/uiModule/o1Loading.js"},{"deps":{"./skill_map_pos_json":89},"path":"preview-scripts/assets/scripts/res/shouShi_database.js"},{"deps":{"../engines/gameEngine":47,"../engines/services/userContent/userInterface":18,"../engines/configs/gameConfig":52,"../engines/libs/data_control":56},"path":"preview-scripts/assets/scripts/res/infinitypower.js"},{"deps":{"../engines/gameEngine":47,"./loading/loadConfig_json":26,"../engines/configs/gameConfig":52,"../O1ModuleRes/frame/logScreen":30,"../Game/MainRoot":143,"../Game/Enum":135,"../engines/managers/CsvDataManage":68},"path":"preview-scripts/assets/scripts/scenes/loading.js"},{"deps":{"./disItem":6},"path":"preview-scripts/assets/scripts/scenes/hall/disPlayItem.js"},{"deps":{"../engines/configs/gameConfig":52,"../engines/gameEngine":47,"../engines/managers/gameContent/gameMode_json":2,"../engines/services/userContent/userInterface":18,"../Game/Enum":135,"../Game/MainRoot":143},"path":"preview-scripts/assets/scripts/scenes/hall.js"},{"deps":{"./disPlayConfig":88,"./disPlayItem":85,"./disFindItem":90},"path":"preview-scripts/assets/scripts/scenes/hall/disPlayLayer.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/miniGameContent/miniApp":19,"../test/filterWord":27,"../../engines/services/miniGameContent/dataField":80},"path":"preview-scripts/assets/scripts/scenes/hall/disPlayConfig.js"},{"deps":{},"path":"preview-scripts/assets/scripts/res/skill_map_pos_json.js"},{"deps":{"./disPlayConfig":88,"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/scenes/hall/disFindItem.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../Game/MainRoot":143},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/attention.js"},{"deps":{},"path":"preview-scripts/assets/scripts/scenes/start/codeHead.js"},{"deps":{"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/gameSetting.js"},{"deps":{"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/btButton.js"},{"deps":{"./btButton":94,"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/recordVoiceChange.js"},{"deps":{"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/O1ModuleRes/frame/versionNotice.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/services/userContent/userInterface":18,"../../engines/libs/data_control":56,"../../engines/configs/gameConfig":52},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/coin.js"},{"deps":{},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/loadingAni.js"},{"deps":{"../../engines/configs/gameConfig":52,"../public/cellMiniGameJump":31},"path":"preview-scripts/assets/scripts/O1ModuleRes/preload/scrollMiniGameJump.js"},{"deps":{"../../engines/configs/gameConfig":52,"../public/cellMiniGameJump":31},"path":"preview-scripts/assets/scripts/O1ModuleRes/preload/cellLayerMiniGameJump.js"},{"deps":{},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/Ipha_SimpleAni_icon.js"},{"deps":{"./douyin":12,"./engines/gameEngine":47},"path":"preview-scripts/assets/scripts/modal.js"},{"deps":{"../../engines/services/userContent/userInterface":18},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/RewardView.js"},{"deps":{"../engines/gameEngine":47,"../engines/configs/gameConfig":52,"../Game/MainRoot":143,"../engines/libs/physics_tool":59},"path":"preview-scripts/assets/scripts/scenes/start.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/configs/gameConfig":52,"../../engines/services/userContent/userInterface":18,"../../engines/libs/data_control":56},"path":"preview-scripts/assets/scripts/O1ModuleRes/control/power.js"},{"deps":{"../base/level_PeopleArcheryUnitBase":8,"../level_peopleArchery":33},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryMap.js"},{"deps":{"../../../engines/gameEngine":47,"../base/level_PeopleArcheryUnitBase":8,"../const/peopleArcheryConst":128},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryOption.js"},{"deps":{"../base/level_PeopleArcheryUnitBase":8,"../const/peopleArcheryConst":128},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBullet.js"},{"deps":{"./level_InputReply":36},"path":"preview-scripts/assets/scripts/modes/normalMode/level_InputReply/level_InputReply2.js"},{"deps":{"../base/level_PeopleArcheryUnitBase":8,"../const/peopleArcheryConst":128,"./level_peopleArcheryOption":107,"./level_peopleArcheryBullet":108,"./level_peopleArcheryEnemy":34,"../../../engines/gameEngine":47,"../../../engines/libs/CsvFileKind":74,"../../../Game/MainRoot":143},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryPeople.js"},{"deps":{"../../../../engines/gameEngine":47,"../../../../Game/Base/LevelBase":140},"path":"preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteBase.js"},{"deps":{"../../../engines/gameEngine":47,"../../../engines/libs/CsvFileKind":74,"../base/level_PeopleArcheryUnitBase":8,"../const/peopleArcheryConst":128},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/unit/level_peopleArcheryBox.js"},{"deps":{"../base/LevelLianXian_1":11},"path":"preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level1/LevelLianXian1.js"},{"deps":{},"path":"preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteItemBase.js"},{"deps":{"../../../../engines/gameEngine":47,"../base/LevelLianXian_1":11,"../base/LevelLianXian_1Item":117},"path":"preview-scripts/assets/scripts/modes/normalMode/levelLianXian/level20/LevelLianXian20.js"},{"deps":{"../../../../engines/gameEngine":47,"../../baseScript/Drag":37,"./levelFindSpriteBase":111},"path":"preview-scripts/assets/scripts/modes/normalMode/levelFindSprite/base/levelFindSpriteAnswerNode.js"},{"deps":{"../../../../engines/gameEngine":47,"../../../../Game/MainRoot":143,"./LevelLianXian_1":11},"path":"preview-scripts/assets/scripts/modes/normalMode/levelLianXian/base/LevelLianXian_1Item.js"},{"deps":{"../../engines/libs/data_control":56},"path":"preview-scripts/assets/scripts/Game/Base/DragBase.js"},{"deps":{},"path":"preview-scripts/assets/o1SceneBundles/hall/test/testConfig.js"},{"deps":{},"path":"preview-scripts/assets/scripts/config/nomal/WordConfig.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/userContent/userInterface":18,"../Base/ClickBase":144,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Obj/LevelBtn.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Page/LevelPage.js"},{"deps":{"../../engines/managers/gameContent/gameMode_json":2,"../Base/ServicesBase":142},"path":"preview-scripts/assets/scripts/Game/Services/ConfigService.js"},{"deps":{"../Base/PageBase":132,"../Base/SystemBase":139,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/System/UISystem.js"},{"deps":{},"path":"preview-scripts/assets/scripts/sdk/uma/src/umaConfig.js"},{"deps":{"../miniApp":19},"path":"preview-scripts/assets/scripts/engines/services/miniGameContent/h5/h5Api.js"},{"deps":{"../../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/pageItem/level_peopleArchery_boxDialogItem.js"},{"deps":{},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/const/peopleArcheryConst.js"},{"deps":{},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/other/level_peopleArcheryMapMove.js"},{"deps":{"../../../../engines/gameEngine":47,"../../../../engines/libs/data_control":56,"../base/levelAvoidPlayer":172,"../levelAvoidBase":38},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/level29/level29.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Base/GuassianBlur.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Base/PageBase.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Interface.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Const.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Enum.js"},{"deps":{"../scenes/hall":86},"path":"preview-scripts/assets/scripts/Game/AccelerometerMgr.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Obj/Follow.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/GyroscopeMgr.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Base/SystemBase.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/userContent/userInterface":18,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Base/LevelBase.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/libs/node_component":15,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/userContent/userInterface":18,"../Const":134,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Obj/ModeBtn.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Base/ServicesBase.js"},{"deps":{"../engines/gameEngine":47,"../engines/libs/data_control":56,"./Enum":135,"./Services/ConfigService":123,"./System/LevelSystem":165,"./System/UISystem":124},"path":"preview-scripts/assets/scripts/Game/MainRoot.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Base/ClickBase.js"},{"deps":{"../Page/TipsPage":162},"path":"preview-scripts/assets/scripts/Game/Obj/tipsPageSpNode.js"},{"deps":{},"path":"preview-scripts/assets/scripts/Game/Obj/TweenAnim.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/userContent/userInterface":18,"../Const":134},"path":"preview-scripts/assets/scripts/Game/Obj/DragonBtn.js"},{"deps":{"../../engines/gameEngine":47,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Obj/peopleArcheryRoleItem.js"},{"deps":{"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/Game/Obj/settingBtn.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/managers/gameContent/gameMode_json":2,"../Base/PageBase":132,"../Obj/ModeBtn":141},"path":"preview-scripts/assets/scripts/Game/Page/ModeMenu.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/libs/data_control":56,"../../engines/managers/gameContent/gameMode_json":2,"../Base/PageBase":132,"../Enum":135,"../MainRoot":143,"../Obj/LevelBtn":121},"path":"preview-scripts/assets/scripts/Game/Page/LevelMeun.js"},{"deps":{"../../engines/libs/data_control":56},"path":"preview-scripts/assets/scripts/Game/Obj/Mass.js"},{"deps":{"../../engines/gameEngine":47,"../Base/PageBase":132},"path":"preview-scripts/assets/scripts/Game/Page/PeopleArcheryGetMoneyPage.js"},{"deps":{"../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/Game/Obj/videoBtn.js"},{"deps":{},"path":"preview-scripts/assets/scripts/config/inteface.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/libs/node_component":15,"../Base/PageBase":132,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/PausePage.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/services/userContent/userInterface":18,"../Base/PageBase":132,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/LosePage.js"},{"deps":{"../../engines/components/level":45,"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/libs/CsvFileKind":74,"../../engines/libs/data_control":56,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/userContent/userInterface":18,"../Base/PageBase":132,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/peopleArcheryStartPage.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/libs/CsvFileKind":74,"../Enum":135,"../MainRoot":143,"./InGamePage":164},"path":"preview-scripts/assets/scripts/Game/Page/peopleArcheryInGamePage.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/libs/CsvFileKind":74,"../../engines/libs/data_control":56,"../Base/PageBase":132,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/peopleArcheryRouGePage.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/libs/CsvFileKind":74,"../Base/PageBase":132,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/peopleArcherySynthPage.js"},{"deps":{"../../engines/gameEngine":47,"../Base/PageBase":132,"../Enum":135,"../MainRoot":143,"../Obj/tipsPageSpNode":145},"path":"preview-scripts/assets/scripts/Game/Page/TipsPage.js"},{"deps":{"../libs/data_control":56},"path":"preview-scripts/assets/scripts/engines/components/cloudFloat.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/services/userContent/userInterface":18,"../Base/PageBase":132,"../Enum":135,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/InGamePage.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../Base/LevelBase":140,"../Base/SystemBase":139,"../Const":134,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/System/LevelSystem.js"},{"deps":{"../../engines/configs/gameConfig":52,"../../engines/gameEngine":47,"../../engines/managers/gameContent/gameMode_json":2,"../../engines/services/userContent/userInterface":18,"../Base/PageBase":132,"../MainRoot":143},"path":"preview-scripts/assets/scripts/Game/Page/WinPage.js"},{"deps":{"../../engines/gameEngine":47,"../Base/SystemBase":139,"../Enum":135},"path":"preview-scripts/assets/scripts/Game/System/InputSystem.js"},{"deps":{"../../engines/gameEngine":47,"../../engines/libs/CsvFileKind":74,"../Base/PageBase":132,"../Obj/peopleArcheryRoleItem":148},"path":"preview-scripts/assets/scripts/Game/Page/peopleArcherySelectRolePage.js"},{"deps":{"../../Game/MainRoot":143,"../gameEngine":47},"path":"preview-scripts/assets/scripts/engines/components/addDestok.js"},{"deps":{"../../../Game/Base/PageBase":132},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_resetInfinityPage.js"},{"deps":{},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/base/ScheduleCom.js"},{"deps":{"../../../../engines/gameEngine":47,"../levelAvoidBase":38},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/base/levelAvoidPlayer.js"},{"deps":{"../../../Game/MainRoot":143,"../../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_openBoxPage.js"},{"deps":{"../../../Game/Base/PageBase":132,"../../../Game/Enum":135,"../../../Game/MainRoot":143,"../../../engines/gameEngine":47},"path":"preview-scripts/assets/scripts/levelBundles/level_PeopleArchery/page/level_peopleArchery_exitPage.js"},{"deps":{"../base/levelAvoidEnemy":35},"path":"preview-scripts/assets/scripts/modes/normalMode/levelAvoid/level32/levelAviodGA.js"},{"deps":{"./testConfig":119},"path":"preview-scripts/assets/o1SceneBundles/hall/test/test.js"}];
var entries = ["preview-scripts/__qc_index__.js"];
var bundleScript = 'preview-scripts/__qc_bundle__.js';

/**
 * Notice: This file can not use ES6 (for IE 11)
 */
var modules = {};
var name2path = {};

// Will generated by module.js plugin
// var scripts = ${scripts};
// var entries = ${entries};
// var bundleScript = ${bundleScript};

if (typeof global === 'undefined') {
    window.global = window;
}

var isJSB = typeof jsb !== 'undefined';

function getXMLHttpRequest () {
    return window.XMLHttpRequest ? new window.XMLHttpRequest() : new ActiveXObject('MSXML2.XMLHTTP');
}

function downloadText(url, callback) {
    if (isJSB) {
        var result = jsb.fileUtils.getStringFromFile(url);
        callback(null, result);
        return;
    }

    var xhr = getXMLHttpRequest(),
        errInfo = 'Load text file failed: ' + url;
    xhr.open('GET', url, true);
    if (xhr.overrideMimeType) xhr.overrideMimeType('text\/plain; charset=utf-8');
    xhr.onload = function () {
        if (xhr.readyState === 4) {
            if (xhr.status === 200 || xhr.status === 0) {
                callback(null, xhr.responseText);
            }
            else {
                callback({status:xhr.status, errorMessage:errInfo + ', status: ' + xhr.status});
            }
        }
        else {
            callback({status:xhr.status, errorMessage:errInfo + '(wrong readyState)'});
        }
    };
    xhr.onerror = function(){
        callback({status:xhr.status, errorMessage:errInfo + '(error)'});
    };
    xhr.ontimeout = function(){
        callback({status:xhr.status, errorMessage:errInfo + '(time out)'});
    };
    xhr.send(null);
};

function loadScript (src, cb) {
    if (typeof require !== 'undefined') {
        require(src);
        return cb();
    }

    // var timer = 'load ' + src;
    // console.time(timer);

    var scriptElement = document.createElement('script');

    function done() {
        // console.timeEnd(timer);
        // deallocation immediate whatever
        scriptElement.remove();
    }

    scriptElement.onload = function () {
        done();
        cb();
    };
    scriptElement.onerror = function () {
        done();
        var error = 'Failed to load ' + src;
        console.error(error);
        cb(new Error(error));
    };
    scriptElement.setAttribute('type','text/javascript');
    scriptElement.setAttribute('charset', 'utf-8');
    scriptElement.setAttribute('src', src);

    document.head.appendChild(scriptElement);
}

function loadScripts (srcs, cb) {
    var n = srcs.length;

    srcs.forEach(function (src) {
        loadScript(src, function () {
            n--;
            if (n === 0) {
                cb();
            }
        });
    })
}

function formatPath (path) {
    let destPath = window.__quick_compile_project__.destPath;
    if (destPath) {
        let prefix = 'preview-scripts';
        if (destPath[destPath.length - 1] === '/') {
            prefix += '/';
        }
        path = path.replace(prefix, destPath);
    }
    return path;
}

window.__quick_compile_project__ = {
    destPath: '',

    registerModule: function (path, module) {
        path = formatPath(path);
        modules[path].module = module;
    },

    registerModuleFunc: function (path, func) {
        path = formatPath(path);
        modules[path].func = func;

        var sections = path.split('/');
        var name = sections[sections.length - 1];
        name = name.replace(/\.(?:js|ts|json)$/i, '');
        name2path[name] = path;
    },

    require: function (request, path) {
        var m, requestScript;

        path = formatPath(path);
        if (path) {
            m = modules[path];
            if (!m) {
                console.warn('Can not find module for path : ' + path);
                return null;
            }
        }

        if (m) {
            let depIndex = m.deps[request];
            // dependence script was excluded
            if (depIndex === -1) {
                return null;
            }
            else {
                requestScript = scripts[ m.deps[request] ];
            }
        }
        
        let requestPath = '';
        if (!requestScript) {
            // search from name2path when request is a dynamic module name
            if (/^[\w- .]*$/.test(request)) {
                requestPath = name2path[request];
            }

            if (!requestPath) {
                if (CC_JSB) {
                    return require(request);
                }
                else {
                    console.warn('Can not find deps [' + request + '] for path : ' + path);
                    return null;
                }
            }
        }
        else {
            requestPath = formatPath(requestScript.path);
        }

        let requestModule = modules[requestPath];
        if (!requestModule) {
            console.warn('Can not find request module for path : ' + requestPath);
            return null;
        }

        if (!requestModule.module && requestModule.func) {
            requestModule.func();
        }

        if (!requestModule.module) {
            console.warn('Can not find requestModule.module for path : ' + path);
            return null;
        }

        return requestModule.module.exports;
    },

    run: function () {
        entries.forEach(function (entry) {
            entry = formatPath(entry);
            var module = modules[entry];
            if (!module.module) {
                module.func();
            }
        });
    },

    load: function (cb) {
        var self = this;

        var srcs = scripts.map(function (script) {
            var path = formatPath(script.path);
            modules[path] = script;

            if (script.mtime) {
                path += ("?mtime=" + script.mtime);
            }
            return path;
        });

        console.time && console.time('load __quick_compile_project__');
        // jsb can not analysis sourcemap, so keep separate files.
        if (bundleScript && !isJSB) {
            downloadText(formatPath(bundleScript), function (err, bundleSource) {
                console.timeEnd && console.timeEnd('load __quick_compile_project__');
                if (err) {
                    console.error(err);
                    return;
                }

                let evalTime = 'eval __quick_compile_project__ : ' + srcs.length + ' files';
                console.time && console.time(evalTime);
                var sources = bundleSource.split('\n//------QC-SOURCE-SPLIT------\n');
                for (var i = 0; i < sources.length; i++) {
                    if (sources[i]) {
                        window.eval(sources[i]);
                        // not sure why new Function cannot set breakpoints precisely
                        // new Function(sources[i])()
                    }
                }
                self.run();
                console.timeEnd && console.timeEnd(evalTime);
                cb();
            })
        }
        else {
            loadScripts(srcs, function () {
                self.run();
                console.timeEnd && console.timeEnd('load __quick_compile_project__');
                cb();
            });
        }
    }
};

// Polyfill for IE 11
if (!('remove' in Element.prototype)) {
    Element.prototype.remove = function () {
        if (this.parentNode) {
            this.parentNode.removeChild(this);
        }
    };
}
})();
    