"use strict";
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