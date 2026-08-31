
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/scenes/hall/disPlayConfig.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '2bb85YeDU1OlbE7/luAs9wt', 'disPlayConfig');
// scripts/scenes/hall/disPlayConfig.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Desk = void 0;
var gameEngine_1 = require("../../engines/gameEngine");
var gameMode_json_1 = require("../../engines/managers/gameContent/gameMode_json");
var miniApp_1 = require("../../engines/services/miniGameContent/miniApp");
var filterWord_1 = require("../test/filterWord");
var dataField_1 = require("../../engines/services/miniGameContent/dataField");
var Desk;
(function (Desk) {
    //单个操作
    var RANK_ID = dataField_1.dataField.RANK_ID;
    function searchIdsOfName(searchStr) {
        var ids = [];
        //
        constItems.forEach(function (value) {
            if (value.name.includes(searchStr) || value.id.includes(searchStr)) {
                ids.push(value.id);
            }
        });
        return ids;
    }
    Desk.searchIdsOfName = searchIdsOfName;
    function getDisPlayItemList(findId) {
        //
        if (!findId) {
            return constItems;
        }
        //
        for (var _i = 0, constItems_1 = constItems; _i < constItems_1.length; _i++) {
            var item = constItems_1[_i];
            if (item.id == findId)
                return item;
        }
        return null;
    }
    Desk.getDisPlayItemList = getDisPlayItemList;
    function getDeskDisplayListInfo() {
        return [
            {
                id: 'display001',
                name: 'UI操作',
                disItemIdList: ['item001', 'item002', 'item003', 'item004', 'item005', 'item013', 'item020',
                    'item021', 'item022', 'item028'],
            },
            {
                id: 'display002',
                name: '平台相关',
                disItemIdList: ['item005', 'item006', 'item007', 'item008', 'item005', 'item011', 'item014', 'item015',
                    'item016', 'item017', 'item018', 'item019', 'item023', 'item025', 'item026', 'item029', 'item030',
                    'item031', 'item032', 'item033', 'item034', 'item035', 'item036', 'item037', 'item038'],
            },
            {
                id: 'display003',
                name: '框架内容',
                disItemIdList: ['item039'],
            },
            {
                id: 'display004',
                name: '内置模式',
                disItemIdList: ['item012', 'item024', 'item027'],
            }
        ];
    }
    Desk.getDeskDisplayListInfo = getDeskDisplayListInfo;
    //
    var constItems = [
        {
            id: 'item001',
            name: '确认框',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showDialogBox('温馨提示', '告诉你一个消息', false, null, null, '我知道了');
            }
        },
        {
            id: 'item002',
            name: '确定取消框',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showDialogBox('温馨提示', '你需要选择一个选项', true, function (isOk) {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox(isOk ? '确认了' : '取消了');
                }, null, 'A、确认', 'B、取消');
            }
        },
        {
            id: 'item003',
            name: '看一次视频',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showDialogBox('温馨提示', '你需要观看一个视频来得到一个东西', true, function (isOk) {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox(isOk ? '看完' : '没看完');
                }, null, '看吧', '忍痛不看', 1);
            }
        },
        {
            id: 'item004',
            name: '看多次视频',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showDialogBox('温馨提示', '你需要观看多个视频来得到一个东西', true, function (isOk) {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox(isOk ? '看完' : '没看完');
                }, null, '看吧', '忍痛不看', 2 + Math.floor(Math.random() * 3));
            }
        },
        {
            id: 'item005',
            name: '3秒加载完',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showLoading();
                gameEngine_1.default.Component().scheduleOnce(function () {
                    gameEngine_1.default.getModules().uiControlModule.hideLoading();
                }, 3);
            }
        },
        {
            id: 'item006',
            name: '开始直播',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().operateGameLive();
            }
        },
        {
            id: 'item007',
            name: 'banner广告',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showDialogBox_Banner_MC("疯狂砸金蛋", function () {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox('点完');
                }, null);
            }
        },
        {
            id: 'item008',
            name: 'native广告',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showDialogBox_Banner_MC("疯狂砸金蛋", function () {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox('点完');
                }, null);
            }
        },
        {
            id: 'item011',
            name: '添加桌面',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().addShortcut().then();
            }
        },
        {
            id: 'item012',
            name: '迷宫',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getManagers().gameMgr.selectMode(gameMode_json_1.GAME_MODE.DFS);
            }
        },
        {
            id: 'item013',
            name: '画板预制',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showFramePrefab('preload/control/o1DrawBoard', null);
            }
        },
        {
            id: 'item014',
            name: '视频列表',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showFramePrefab('preload/control/shareVideoRank', null);
            }
        },
        {
            id: 'item015',
            name: '订阅消息',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().subscribeMessage();
            }
        },
        {
            id: 'item016',
            name: '添加到收藏',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().showAddFavoriteGuide();
            }
        },
        {
            id: 'item017',
            name: '互跳1',
            onClickEvent: function (event, custom) {
                window['tt'] &&
                    window['tt'].setMoreGamesInfo({
                        appLaunchOptions: [
                            {
                                appId: "tt3a5c4ce1a56771f4",
                                query: "foo=bar&baz=qux",
                                extraData: {}
                            },
                            {
                                appId: "tt1fed695080d61c40",
                                query: "foo=bar&baz=qux",
                                extraData: {}
                            }
                        ],
                    });
            }
        },
        {
            id: 'item018',
            name: '互跳2',
            onClickEvent: function (event, custom) {
                if (window['tt'] == null) {
                    return;
                }
                var banner = window['tt'].createMoreGamesBanner({
                    style: {
                        left: 20,
                        top: 40,
                        width: 150,
                        height: 40,
                    },
                    appLaunchOptions: [
                        {
                            appId: "tt3a5c4ce1a56771f4",
                            query: "foo=bar&baz=qux",
                            extraData: {}
                        },
                        {
                            appId: "tt1fed695080d61c40",
                            query: "foo=bar&baz=qux",
                            extraData: {}
                        }
                    ],
                });
                banner.show();
                banner.onTap(function () {
                    console.log("点击跳转游戏盒子");
                });
            }
        },
        {
            id: 'item019',
            name: '互跳3',
            onClickEvent: function (event, custom) {
                if (window['tt'] == null) {
                    return;
                }
                var btn = window['tt'].createMoreGamesButton({
                    type: "image",
                    image: "images/more_games_btn.png",
                    actionType: "box",
                    style: {
                        left: 20,
                        top: 40,
                        width: 150,
                        height: 40,
                        lineHeight: 40,
                        backgroundColor: "#ff0000",
                        textColor: "#ffffff",
                        textAlign: "center",
                        fontSize: 16,
                        borderRadius: 4,
                        borderWidth: 1,
                        borderColor: "#ff0000"
                    },
                    appLaunchOptions: [
                        {
                            appId: "tt3a5c4ce1a56771f4",
                            query: "foo=bar&baz=qux",
                            extraData: {}
                        },
                        {
                            appId: "tt1fed695080d61c40",
                            query: "foo=bar&baz=qux",
                            extraData: {}
                        }
                        // {...}
                    ],
                    onNavigateToMiniGame: function (res) {
                        console.log("跳转其他小游戏", res);
                    }
                });
                btn.onTap(function () {
                    console.log("点击更多游戏");
                });
            }
        },
        {
            id: 'item020',
            name: '新手手势',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showFramePrefab('public/prefab/GuideFinger');
            }
        },
        {
            id: 'item021',
            name: '星星粒子',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showFramePrefab('public/prefab/ef_Star');
            }
        },
        {
            id: 'item022',
            name: '彩带粒子',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showFramePrefab('public/prefab/ef_Confetti');
            }
        },
        {
            id: 'item023',
            name: '录音变声',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getModules().uiControlModule.showFramePrefab('preload/control/recordVoiceChange');
            }
        },
        {
            id: 'item024',
            name: '炫彩粒子',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getManagers().gameMgr.selectMode(gameMode_json_1.GAME_MODE.NORMAL);
            }
        },
        {
            id: 'item025',
            name: '短振动',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().vibrate(miniApp_1.VIBRATE_TYPE.SHORT);
            }
        },
        {
            id: 'item026',
            name: '长振动',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().vibrate(miniApp_1.VIBRATE_TYPE.LONG);
            }
        },
        {
            id: 'item027',
            name: '内网聊天',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getManagers().gameMgr.selectMode(gameMode_json_1.GAME_MODE.TALK_ROOM);
            }
        },
        {
            id: 'item028',
            name: '版本公告',
            icon: '1',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getManagers().gameMgr.showVersionNotice();
            }
        },
        {
            id: 'item029',
            name: '敏感词汇',
            onClickEvent: function (event, custom) {
                var t = Date.now();
                console.log(filterWord_1.textFilter('我说逢九必乱，电击枪'));
                console.log(Date.now() - t);
            }
        },
        {
            id: 'item030',
            name: '开始录屏',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().gameRecordStart({ duration: 60 });
            }
        },
        {
            id: 'item031',
            name: '停止录屏',
            onClickEvent: function (event, custom) {
                var ok = gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().gameRecordStop();
                if (!ok) {
                    gameEngine_1.default.getModules().uiControlModule.showMessageBox('停止失败 录屏时间过短');
                }
            }
        },
        {
            id: 'item032',
            name: '分享录屏',
            onClickEvent: function (event, custom) {
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().shareGameRecordVideo();
            }
        },
        {
            id: 'item033',
            name: '提交排行榜',
            onClickEvent: function (event, custom) {
                console.log('发送数据域');
                gameEngine_1.services().miniGameSrv.getAppApiInstance().commitRank(RANK_ID.TRIPLE_JUMP, 100).then(function (value) {
                    if (!value) {
                        gameEngine_1.modules().uiControlModule.showMessageBox('提交分数到排行榜失败');
                    }
                });
            }
        },
        {
            id: 'item034',
            name: '展示排行榜',
            onClickEvent: function (event, custom) {
                console.log('展示数据域');
                gameEngine_1.default.emit('hall.onRankShow');
                gameEngine_1.services().miniGameSrv.getAppApiInstance().showRank(RANK_ID.TRIPLE_JUMP).then(function (value) {
                    if (!value) {
                        gameEngine_1.modules().uiControlModule.showMessageBox('获取排行榜数据失败');
                    }
                });
            }
        },
        {
            id: 'item035',
            name: '发送埋点',
            onClickEvent: function (event, custom) {
                console.log('发送埋点');
                gameEngine_1.default.getServices().miniGameSrv.getAppApiInstance().reportAnalytics('0', 1);
            }
        },
        {
            id: 'item036',
            name: '格子跳转',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showFramePrefab('preload/cellLayerMiniGameJump', null, false, function (node) {
                    //可设置位置
                    // node.getComponent(cellLayerMiniGameJump).setPosition([cc.v2(x,y), cc.v2(x,y)]);
                });
            }
        },
        {
            id: 'item037',
            name: '轮播弹窗跳转',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showFramePrefab('preload/scrollMiniGameJump');
            }
        },
        {
            id: 'item038',
            name: '侧拉栏跳转',
            icon: '2',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showFramePrefab('preload/dialogMiniGameJump');
            }
        },
        {
            id: 'item039',
            icon: 'Option',
            name: '游戏设置',
            onClickEvent: function (event, custom) {
                gameEngine_1.modules().uiControlModule.showFramePrefab('preload/control/gameSetting');
            }
        }
    ];
})(Desk = exports.Desk || (exports.Desk = {}));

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcc2NlbmVzXFxoYWxsXFxkaXNQbGF5Q29uZmlnLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHVEQUFpRTtBQUNqRSxrRkFBMkU7QUFDM0UsMEVBQTRFO0FBQzVFLGlEQUE4QztBQUM5Qyw4RUFBMkU7QUFHM0UsSUFBaUIsSUFBSSxDQTBjcEI7QUExY0QsV0FBaUIsSUFBSTtJQUNqQixNQUFNO0lBQ04sSUFBTyxPQUFPLEdBQUcscUJBQVMsQ0FBQyxPQUFPLENBQUM7SUFrQm5DLFNBQWdCLGVBQWUsQ0FBQyxTQUFpQjtRQUM3QyxJQUFJLEdBQUcsR0FBYSxFQUFFLENBQUM7UUFDdkIsRUFBRTtRQUNGLFVBQVUsQ0FBQyxPQUFPLENBQUMsVUFBQSxLQUFLO1lBQ3BCLElBQUksS0FBSyxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLElBQUksS0FBSyxDQUFDLEVBQUUsQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLEVBQUU7Z0JBQ2hFLEdBQUcsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDO2FBQ3RCO1FBQ0wsQ0FBQyxDQUFDLENBQUM7UUFDSCxPQUFPLEdBQUcsQ0FBQztJQUNmLENBQUM7SUFUZSxvQkFBZSxrQkFTOUIsQ0FBQTtJQUVELFNBQWdCLGtCQUFrQixDQUFDLE1BQWU7UUFDOUMsRUFBRTtRQUNGLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDVCxPQUFPLFVBQVUsQ0FBQztTQUNyQjtRQUNELEVBQUU7UUFDRixLQUFpQixVQUFVLEVBQVYseUJBQVUsRUFBVix3QkFBVSxFQUFWLElBQVUsRUFBRTtZQUF4QixJQUFJLElBQUksbUJBQUE7WUFDVCxJQUFJLElBQUksQ0FBQyxFQUFFLElBQUksTUFBTTtnQkFBRSxPQUFPLElBQUksQ0FBQztTQUN0QztRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2hCLENBQUM7SUFWZSx1QkFBa0IscUJBVWpDLENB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LFFBQVE7WUFDZCxZQUFZLEVBQUUsVUFBQyxLQUFLLEVBQUUsTUFBTTtnQkFDeEIsb0JBQU8sRUFBRSxDQUFDLGVBQWUsQ0FBQyxlQUFlLENBQUMsNEJBQTRCLENBQUMsQ0FBQztZQUM1RSxDQUFDO1NBQ0o7UUFDRDtZQUNJLEVBQUUsRUFBRSxTQUFTO1lBQ2IsSUFBSSxFQUFFLE9BQU87WUFDYixJQUFJLEVBQUUsR0FBRztZQUNULFlBQVksRUFBRSxVQUFDLEtBQUssRUFBRSxNQUFNO2dCQUN4QixvQkFBTyxFQUFFLENBQUMsZUFBZSxDQUFDLGVBQWUsQ0FBQyw0QkFBNEIsQ0FBQyxDQUFDO1lBQzVFLENBQUM7U0FDSjtRQUNEO1lBQ0ksRUFBRSxFQUFFLFNBQVM7WUFDYixJQUFJLEVBQUUsUUFBUTtZQUNkLElBQUksRUFBRSxNQUFNO1lBQ1osWUFBWSxFQUFFLFVBQUMsS0FBSyxFQUFFLE1BQU07Z0JBQ3hCLG9CQUFPLEVBQUUsQ0FBQyxlQUFlLENBQUMsZUFBZSxDQUFDLDZCQUE2QixDQUFDLENBQUM7WUFDN0UsQ0FBQztTQUNKO0tBQ0osQ0FBQztBQUNOLENBQUMsRUExY2dCLElBQUksR0FBSixZQUFJLEtBQUosWUFBSSxRQTBjcEIiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTzFIRCwge21vZHVsZXMsIHNlcnZpY2VzfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9nYW1lRW5naW5lXCI7XG5pbXBvcnQge0dBTUVfTU9ERX0gZnJvbSBcIi4uLy4uL2VuZ2luZXMvbWFuYWdlcnMvZ2FtZUNvbnRlbnQvZ2FtZU1vZGVfanNvblwiO1xuaW1wb3J0IHtWSUJSQVRFX1RZUEV9IGZyb20gXCIuLi8uLi9lbmdpbmVzL3NlcnZpY2VzL21pbmlHYW1lQ29udGVudC9taW5pQXBwXCI7XG5pbXBvcnQge3RleHRGaWx0ZXJ9IGZyb20gXCIuLi90ZXN0L2ZpbHRlcldvcmRcIjtcbmltcG9ydCB7ZGF0YUZpZWxkfSBmcm9tIFwiLi4vLi4vZW5naW5lcy9zZXJ2aWNlcy9taW5pR2FtZUNvbnRlbnQvZGF0YUZpZWxkXCI7XG5pbXBvcnQgY2VsbExheWVyTWluaUdhbWVKdW1wIGZyb20gXCIuLi8uLi9PMU1vZHVsZVJlcy9wcmVsb2FkL2NlbGxMYXllck1pbmlHYW1lSnVtcFwiO1xuXG5leHBvcnQgbmFtZXNwYWNlIERlc2sge1xuICAgIC8v5Y2V5Liq5pON5L2cXG4gICAgaW1wb3J0IFJBTktfSUQgPSBkYXRhRmllbGQuUkFOS19JRDtcblxuICAgIGV4cG9ydCBpbnRlcmZhY2UgRGlzcGxheUl0ZW0ge1xuICAgICAgICBpZDogc3RyaW5nO1xuICAgICAgICBuYW1lOiBzdHJpbmc7XG4gICAgICAgIC8v5Zu+5qCHXG4gICAgICAgIGljb24/OiBzdHJpbmc7XG4gICAgICAgIC8v54K55Ye75LqL5Lu2XG4gICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50PzogYW55LCBjdXN0b20/OiBzdHJpbmcpID0+IHZvaWQ7XG4gICAgfVxuXG4gICAgLy/liIbnu4Tkv6Hmga9cbiAgICBleHBvcnQgaW50ZXJmYWNlIERpc0dyb3VwIHtcbiAgICAgICAgaWQ6IHN0cmluZztcbiAgICAgICAgbmFtZTogc3RyaW5nO1xuICAgICAgICBkaXNJdGVtSWRMaXN0OiBzdHJpbmdbXTtcbiAgICB9XG5cbiAgICBleHBvcnQgZnVuY3Rpb24gc2VhcmNoSWRzT2ZOYW1lKHNlYXJjaFN0cjogc3RyaW5nKTogc3RyaW5nW10ge1xuICAgICAgICBsZXQgaWRzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICAvL1xuICAgICAgICBjb25zdEl0ZW1zLmZvckVhY2godmFsdWUgPT4ge1xuICAgICAgICAgICAgaWYgKHZhbHVlLm5hbWUuaW5jbHVkZXMoc2VhcmNoU3RyKSB8fCB2YWx1ZS5pZC5pbmNsdWRlcyhzZWFyY2hTdHIpKSB7XG4gICAgICAgICAgICAgICAgaWRzLnB1c2godmFsdWUuaWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIGlkcztcbiAgICB9XG5cbiAgICBleHBvcnQgZnVuY3Rpb24gZ2V0RGlzUGxheUl0ZW1MaXN0KGZpbmRJZD86IHN0cmluZyk6IERpc3BsYXlJdGVtW10gfCBEaXNwbGF5SXRlbSB7XG4gICAgICAgIC8vXG4gICAgICAgIGlmICghZmluZElkKSB7XG4gICAgICAgICAgICByZXR1cm4gY29uc3RJdGVtcztcbiAgICAgICAgfVxuICAgICAgICAvL1xuICAgICAgICBmb3IgKGxldCBpdGVtIG9mIGNvbnN0SXRlbXMpIHtcbiAgICAgICAgICAgIGlmIChpdGVtLmlkID09IGZpbmRJZCkgcmV0dXJuIGl0ZW07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuXG4gICAgZXhwb3J0IGZ1bmN0aW9uIGdldERlc2tEaXNwbGF5TGlzdEluZm8oKTogRGlzR3JvdXBbXSB7XG4gICAgICAgIHJldHVybiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgaWQ6ICdkaXNwbGF5MDAxJyxcbiAgICAgICAgICAgICAgICBuYW1lOiAnVUnmk43kvZwnLFxuICAgICAgICAgICAgICAgIGRpc0l0ZW1JZExpc3Q6IFsnaXRlbTAwMScsICdpdGVtMDAyJywgJ2l0ZW0wMDMnLCAnaXRlbTAwNCcsICdpdGVtMDA1JywgJ2l0ZW0wMTMnLCAnaXRlbTAyMCcsXG4gICAgICAgICAgICAgICAgICAgICdpdGVtMDIxJywgJ2l0ZW0wMjInLCAnaXRlbTAyOCddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBpZDogJ2Rpc3BsYXkwMDInLFxuICAgICAgICAgICAgICAgIG5hbWU6ICflubPlj7Dnm7jlhbMnLFxuICAgICAgICAgICAgICAgIGRpc0l0ZW1JZExpc3Q6IFsnaXRlbTAwNScsICdpdGVtMDA2JywgJ2l0ZW0wMDcnLCAnaXRlbTAwOCcsICdpdGVtMDA1JywgJ2l0ZW0wMTEnLCAnaXRlbTAxNCcsICdpdGVtMDE1JyxcbiAgICAgICAgICAgICAgICAgICAgJ2l0ZW0wMTYnLCAnaXRlbTAxNycsICdpdGVtMDE4JywgJ2l0ZW0wMTknLCAnaXRlbTAyMycsICdpdGVtMDI1JywgJ2l0ZW0wMjYnLCAnaXRlbTAyOScsICdpdGVtMDMwJyxcbiAgICAgICAgICAgICAgICAgICAgJ2l0ZW0wMzEnLCAnaXRlbTAzMicsICdpdGVtMDMzJywgJ2l0ZW0wMzQnLCAnaXRlbTAzNScsICdpdGVtMDM2JywgJ2l0ZW0wMzcnLCAnaXRlbTAzOCddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBpZDogJ2Rpc3BsYXkwMDMnLFxuICAgICAgICAgICAgICAgIG5hbWU6ICfmoYbmnrblhoXlrrknLFxuICAgICAgICAgICAgICAgIGRpc0l0ZW1JZExpc3Q6IFsnaXRlbTAzOSddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICBpZDogJ2Rpc3BsYXkwMDQnLFxuICAgICAgICAgICAgICAgIG5hbWU6ICflhoXnva7mqKHlvI8nLFxuICAgICAgICAgICAgICAgIGRpc0l0ZW1JZExpc3Q6IFsnaXRlbTAxMicsICdpdGVtMDI0JywgJ2l0ZW0wMjcnXSxcbiAgICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgIH1cblxuICAgIC8vXG4gICAgY29uc3QgY29uc3RJdGVtczogRGlzcGxheUl0ZW1bXSA9IFtcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDAxJyxcbiAgICAgICAgICAgIG5hbWU6ICfnoa7orqTmoYYnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0RpYWxvZ0JveChcbiAgICAgICAgICAgICAgICAgICAgJ+a4qemmqOaPkOekuicsXG4gICAgICAgICAgICAgICAgICAgICflkYror4nkvaDkuIDkuKrmtojmga8nLFxuICAgICAgICAgICAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgJ+aIkeefpemBk+S6hicpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMDInLFxuICAgICAgICAgICAgbmFtZTogJ+ehruWumuWPlua2iOahhicsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dEaWFsb2dCb3goJ+a4qemmqOaPkOekuicsICfkvaDpnIDopoHpgInmi6nkuIDkuKrpgInpobknLCB0cnVlLCAoaXNPaykgPT4ge1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goaXNPayA/ICfnoa7orqTkuoYnIDogJ+WPlua2iOS6hicpO1xuICAgICAgICAgICAgICAgIH0sIG51bGwsICdB44CB56Gu6K6kJywgJ0LjgIHlj5bmtognKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDAzJyxcbiAgICAgICAgICAgIG5hbWU6ICfnnIvkuIDmrKHop4bpopEnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93RGlhbG9nQm94KCfmuKnppqjmj5DnpLonLCAn5L2g6ZyA6KaB6KeC55yL5LiA5Liq6KeG6aKR5p2l5b6X5Yiw5LiA5Liq5Lic6KW/JywgdHJ1ZSwgKGlzT2spID0+IHtcbiAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KGlzT2sgPyAn55yL5a6MJyA6ICfmsqHnnIvlrownKTtcbiAgICAgICAgICAgICAgICB9LCBudWxsLCAn55yL5ZCnJywgJ+W/jeeXm+S4jeeciycsIDEpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMDQnLFxuICAgICAgICAgICAgbmFtZTogJ+eci+WkmuasoeinhumikScsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dEaWFsb2dCb3goJ+a4qemmqOaPkOekuicsICfkvaDpnIDopoHop4LnnIvlpJrkuKrop4bpopHmnaXlvpfliLDkuIDkuKrkuJzopb8nLCB0cnVlLCAoaXNPaykgPT4ge1xuICAgICAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd01lc3NhZ2VCb3goaXNPayA/ICfnnIvlrownIDogJ+ayoeeci+WujCcpO1xuICAgICAgICAgICAgICAgIH0sIG51bGwsICfnnIvlkKcnLCAn5b+N55eb5LiN55yLJywgMiArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDMpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDA1JyxcbiAgICAgICAgICAgIG5hbWU6ICcz56eS5Yqg6L295a6MJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0xvYWRpbmcoKTtcbiAgICAgICAgICAgICAgICBPMUhELkNvbXBvbmVudCgpLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5oaWRlTG9hZGluZygpO1xuICAgICAgICAgICAgICAgIH0sIDMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMDYnLFxuICAgICAgICAgICAgbmFtZTogJ+W8gOWni+ebtOaSrScsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkub3BlcmF0ZUdhbWVMaXZlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAwNycsXG4gICAgICAgICAgICBuYW1lOiAnYmFubmVy5bm/5ZGKJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0RpYWxvZ0JveF9CYW5uZXJfTUMoXCLnlq/ni4LnoLjph5Hom4tcIixcbiAgICAgICAgICAgICAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KCfngrnlrownKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgbnVsbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAwOCcsXG4gICAgICAgICAgICBuYW1lOiAnbmF0aXZl5bm/5ZGKJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0RpYWxvZ0JveF9CYW5uZXJfTUMoXCLnlq/ni4LnoLjph5Hom4tcIixcbiAgICAgICAgICAgICAgICAgICAgKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dNZXNzYWdlQm94KCfngrnlrownKTtcbiAgICAgICAgICAgICAgICAgICAgfSwgbnVsbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAxMScsXG4gICAgICAgICAgICBuYW1lOiAn5re75Yqg5qGM6Z2iJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5hZGRTaG9ydGN1dCgpLnRoZW4oKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDEyJyxcbiAgICAgICAgICAgIG5hbWU6ICfov7flrqsnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5nYW1lTWdyLnNlbGVjdE1vZGUoR0FNRV9NT0RFLkRGUyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAxMycsXG4gICAgICAgICAgICBuYW1lOiAn55S75p2/6aKE5Yi2JyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9jb250cm9sL28xRHJhd0JvYXJkJywgbnVsbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAxNCcsXG4gICAgICAgICAgICBuYW1lOiAn6KeG6aKR5YiX6KGoJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9jb250cm9sL3NoYXJlVmlkZW9SYW5rJywgbnVsbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAxNScsXG4gICAgICAgICAgICBuYW1lOiAn6K6i6ZiF5raI5oGvJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5zdWJzY3JpYmVNZXNzYWdlKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAxNicsXG4gICAgICAgICAgICBuYW1lOiAn5re75Yqg5Yiw5pS26JePJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5zaG93QWRkRmF2b3JpdGVHdWlkZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMTcnLFxuICAgICAgICAgICAgbmFtZTogJ+S6kui3szEnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIHdpbmRvd1sndHQnXSAmJlxuICAgICAgICAgICAgICAgIHdpbmRvd1sndHQnXS5zZXRNb3JlR2FtZXNJbmZvKHtcbiAgICAgICAgICAgICAgICAgICAgYXBwTGF1bmNoT3B0aW9uczogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFwcElkOiBcInR0M2E1YzRjZTFhNTY3NzFmNFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiBcImZvbz1iYXImYmF6PXF1eFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV4dHJhRGF0YToge31cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYXBwSWQ6IFwidHQxZmVkNjk1MDgwZDYxYzQwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVlcnk6IFwiZm9vPWJhciZiYXo9cXV4XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZXh0cmFEYXRhOiB7fVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAxOCcsXG4gICAgICAgICAgICBuYW1lOiAn5LqS6LezMicsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHdpbmRvd1sndHQnXSA9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgY29uc3QgYmFubmVyID0gd2luZG93Wyd0dCddLmNyZWF0ZU1vcmVHYW1lc0Jhbm5lcih7XG4gICAgICAgICAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZWZ0OiAyMCxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRvcDogNDAsXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTUwLFxuICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiA0MCxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgYXBwTGF1bmNoT3B0aW9uczogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFwcElkOiBcInR0M2E1YzRjZTFhNTY3NzFmNFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiBcImZvbz1iYXImYmF6PXF1eFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV4dHJhRGF0YToge31cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYXBwSWQ6IFwidHQxZmVkNjk1MDgwZDYxYzQwXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVlcnk6IFwiZm9vPWJhciZiYXo9cXV4XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZXh0cmFEYXRhOiB7fVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgYmFubmVyLnNob3coKTtcbiAgICAgICAgICAgICAgICBiYW5uZXIub25UYXAoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIueCueWHu+i3s+i9rOa4uOaIj+ebkuWtkFwiKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDE5JyxcbiAgICAgICAgICAgIG5hbWU6ICfkupLot7MzJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBpZiAod2luZG93Wyd0dCddID09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjb25zdCBidG4gPSB3aW5kb3dbJ3R0J10uY3JlYXRlTW9yZUdhbWVzQnV0dG9uKHtcbiAgICAgICAgICAgICAgICAgICAgdHlwZTogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZTogXCJpbWFnZXMvbW9yZV9nYW1lc19idG4ucG5nXCIsXG4gICAgICAgICAgICAgICAgICAgIGFjdGlvblR5cGU6IFwiYm94XCIsXG4gICAgICAgICAgICAgICAgICAgIHN0eWxlOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZWZ0OiAyMCxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRvcDogNDAsXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aDogMTUwLFxuICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiA0MCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVIZWlnaHQ6IDQwLFxuICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiBcIiNmZjAwMDBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHRDb2xvcjogXCIjZmZmZmZmXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0QWxpZ246IFwiY2VudGVyXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBmb250U2l6ZTogMTYsXG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXJSYWRpdXM6IDQsXG4gICAgICAgICAgICAgICAgICAgICAgICBib3JkZXJXaWR0aDogMSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGJvcmRlckNvbG9yOiBcIiNmZjAwMDBcIlxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICBhcHBMYXVuY2hPcHRpb25zOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYXBwSWQ6IFwidHQzYTVjNGNlMWE1Njc3MWY0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVlcnk6IFwiZm9vPWJhciZiYXo9cXV4XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZXh0cmFEYXRhOiB7fVxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhcHBJZDogXCJ0dDFmZWQ2OTUwODBkNjFjNDBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWVyeTogXCJmb289YmFyJmJhej1xdXhcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBleHRyYURhdGE6IHt9XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAvLyB7Li4ufVxuICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICBvbk5hdmlnYXRlVG9NaW5pR2FtZShyZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi6Lez6L2s5YW25LuW5bCP5ri45oiPXCIsIHJlcyk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgICAgIGJ0bi5vblRhcCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKFwi54K55Ye75pu05aSa5ri45oiPXCIpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMjAnLFxuICAgICAgICAgICAgbmFtZTogJ+aWsOaJi+aJi+WKvycsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHVibGljL3ByZWZhYi9HdWlkZUZpbmdlcicpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMjEnLFxuICAgICAgICAgICAgbmFtZTogJ+aYn+aYn+eykuWtkCcsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgTzFIRC5nZXRNb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHVibGljL3ByZWZhYi9lZl9TdGFyJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAyMicsXG4gICAgICAgICAgICBuYW1lOiAn5b2p5bim57KS5a2QJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0ZyYW1lUHJlZmFiKCdwdWJsaWMvcHJlZmFiL2VmX0NvbmZldHRpJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAyMycsXG4gICAgICAgICAgICBuYW1lOiAn5b2V6Z+z5Y+Y5aOwJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0ZyYW1lUHJlZmFiKCdwcmVsb2FkL2NvbnRyb2wvcmVjb3JkVm9pY2VDaGFuZ2UnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDI0JyxcbiAgICAgICAgICAgIG5hbWU6ICfngqvlvannspLlrZAnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5nYW1lTWdyLnNlbGVjdE1vZGUoR0FNRV9NT0RFLk5PUk1BTCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAyNScsXG4gICAgICAgICAgICBuYW1lOiAn55+t5oyv5YqoJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS52aWJyYXRlKFZJQlJBVEVfVFlQRS5TSE9SVCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAyNicsXG4gICAgICAgICAgICBuYW1lOiAn6ZW/5oyv5YqoJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS52aWJyYXRlKFZJQlJBVEVfVFlQRS5MT05HKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDI3JyxcbiAgICAgICAgICAgIG5hbWU6ICflhoXnvZHogYrlpKknLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0TWFuYWdlcnMoKS5nYW1lTWdyLnNlbGVjdE1vZGUoR0FNRV9NT0RFLlRBTEtfUk9PTSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAyOCcsXG4gICAgICAgICAgICBuYW1lOiAn54mI5pys5YWs5ZGKJyxcbiAgICAgICAgICAgIGljb246ICcxJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldE1hbmFnZXJzKCkuZ2FtZU1nci5zaG93VmVyc2lvbk5vdGljZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMjknLFxuICAgICAgICAgICAgbmFtZTogJ+aVj+aEn+ivjeaxhycsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IHQgPSBEYXRlLm5vdygpO1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKHRleHRGaWx0ZXIoJ+aIkeivtOmAouS5neW/heS5se+8jOeUteWHu+aeqicpKTtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhEYXRlLm5vdygpIC0gdCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAzMCcsXG4gICAgICAgICAgICBuYW1lOiAn5byA5aeL5b2V5bGPJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5nYW1lUmVjb3JkU3RhcnQoe2R1cmF0aW9uOiA2MH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMzEnLFxuICAgICAgICAgICAgbmFtZTogJ+WBnOatouW9leWxjycsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IG9rID0gTzFIRC5nZXRTZXJ2aWNlcygpLm1pbmlHYW1lU3J2LmdldEFwcEFwaUluc3RhbmNlKCkuZ2FtZVJlY29yZFN0b3AoKTtcbiAgICAgICAgICAgICAgICBpZiAoIW9rKSB7XG4gICAgICAgICAgICAgICAgICAgIE8xSEQuZ2V0TW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn5YGc5q2i5aSx6LSlIOW9leWxj+aXtumXtOi/h+efrScpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDMyJyxcbiAgICAgICAgICAgIG5hbWU6ICfliIbkuqvlvZXlsY8nLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIE8xSEQuZ2V0U2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLnNoYXJlR2FtZVJlY29yZFZpZGVvKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAzMycsXG4gICAgICAgICAgICBuYW1lOiAn5o+Q5Lqk5o6S6KGM5qacJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygn5Y+R6YCB5pWw5o2u5Z+fJyk7XG4gICAgICAgICAgICAgICAgc2VydmljZXMoKS5taW5pR2FtZVNydi5nZXRBcHBBcGlJbnN0YW5jZSgpLmNvbW1pdFJhbmsoUkFOS19JRC5UUklQTEVfSlVNUCwgMTAwKS50aGVuKHZhbHVlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCF2YWx1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn5o+Q5Lqk5YiG5pWw5Yiw5o6S6KGM5qac5aSx6LSlJyk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDM0JyxcbiAgICAgICAgICAgIG5hbWU6ICflsZXnpLrmjpLooYzmppwnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCflsZXnpLrmlbDmja7ln58nKTtcbiAgICAgICAgICAgICAgICBPMUhELmVtaXQoJ2hhbGwub25SYW5rU2hvdycpO1xuICAgICAgICAgICAgICAgIHNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5zaG93UmFuayhSQU5LX0lELlRSSVBMRV9KVU1QKS50aGVuKHZhbHVlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCF2YWx1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93TWVzc2FnZUJveCgn6I635Y+W5o6S6KGM5qac5pWw5o2u5aSx6LSlJyk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDM1JyxcbiAgICAgICAgICAgIG5hbWU6ICflj5HpgIHln4vngrknLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCflj5HpgIHln4vngrknKTtcbiAgICAgICAgICAgICAgICBPMUhELmdldFNlcnZpY2VzKCkubWluaUdhbWVTcnYuZ2V0QXBwQXBpSW5zdGFuY2UoKS5yZXBvcnRBbmFseXRpY3MoJzAnLCAxKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDM2JyxcbiAgICAgICAgICAgIG5hbWU6ICfmoLzlrZDot7PovawnLFxuICAgICAgICAgICAgb25DbGlja0V2ZW50OiAoZXZlbnQsIGN1c3RvbSkgPT4ge1xuICAgICAgICAgICAgICAgIG1vZHVsZXMoKS51aUNvbnRyb2xNb2R1bGUuc2hvd0ZyYW1lUHJlZmFiKCdwcmVsb2FkL2NlbGxMYXllck1pbmlHYW1lSnVtcCcsIG51bGwsIGZhbHNlLCBub2RlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgLy/lj6/orr7nva7kvY3nva5cbiAgICAgICAgICAgICAgICAgICAgLy8gbm9kZS5nZXRDb21wb25lbnQoY2VsbExheWVyTWluaUdhbWVKdW1wKS5zZXRQb3NpdGlvbihbY2MudjIoeCx5KSwgY2MudjIoeCx5KV0pO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpZDogJ2l0ZW0wMzcnLFxuICAgICAgICAgICAgbmFtZTogJ+i9ruaSreW8ueeql+i3s+i9rCcsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93RnJhbWVQcmVmYWIoJ3ByZWxvYWQvc2Nyb2xsTWluaUdhbWVKdW1wJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIGlkOiAnaXRlbTAzOCcsXG4gICAgICAgICAgICBuYW1lOiAn5L6n5ouJ5qCP6Lez6L2sJyxcbiAgICAgICAgICAgIGljb246ICcyJyxcbiAgICAgICAgICAgIG9uQ2xpY2tFdmVudDogKGV2ZW50LCBjdXN0b20pID0+IHtcbiAgICAgICAgICAgICAgICBtb2R1bGVzKCkudWlDb250cm9sTW9kdWxlLnNob3dGcmFtZVByZWZhYigncHJlbG9hZC9kaWFsb2dNaW5pR2FtZUp1bXAnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWQ6ICdpdGVtMDM5JyxcbiAgICAgICAgICAgIGljb246ICdPcHRpb24nLFxuICAgICAgICAgICAgbmFtZTogJ+a4uOaIj+iuvue9ricsXG4gICAgICAgICAgICBvbkNsaWNrRXZlbnQ6IChldmVudCwgY3VzdG9tKSA9PiB7XG4gICAgICAgICAgICAgICAgbW9kdWxlcygpLnVpQ29udHJvbE1vZHVsZS5zaG93RnJhbWVQcmVmYWIoJ3ByZWxvYWQvY29udHJvbC9nYW1lU2V0dGluZycpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgXTtcbn1cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG4iXX0=