
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/modules/gameWebSocketContent/messageConfig.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '9849bfhgCFAhpGc5oJpPAIP', 'messageConfig');
// scripts/engines/modules/gameWebSocketContent/messageConfig.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messageConf = void 0;
exports.messageConf = {
    //消息分隔
    MESSAGE_SPLIT: '.',
    //消息头
    MESSAGE_HEAD: {
        COME: 'come',
        OUT: 'out',
        TALK: 'talk',
        PEOPLE: 'people',
    },
    //
    packageMessage: function (head, body) {
        return "" + head + this.MESSAGE_SPLIT + body;
    },
    //
    unPackageMessage: function (message) {
        var ary = message.split(this.MESSAGE_SPLIT);
        return { head: ary[0], body: ary[1] };
    },
    talkObject: {
        name: '',
        time: '',
        messageText: '',
    }
};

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbW9kdWxlc1xcZ2FtZVdlYlNvY2tldENvbnRlbnRcXG1lc3NhZ2VDb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQWEsUUFBQSxXQUFXLEdBQUc7SUFDdkIsTUFBTTtJQUNOLGFBQWEsRUFBRSxHQUFHO0lBQ2xCLEtBQUs7SUFDTCxZQUFZLEVBQUU7UUFDVixJQUFJLEVBQUUsTUFBTTtRQUNaLEdBQUcsRUFBRSxLQUFLO1FBQ1YsSUFBSSxFQUFFLE1BQU07UUFDWixNQUFNLEVBQUUsUUFBUTtLQUNuQjtJQUNELEVBQUU7SUFDRixjQUFjLFlBQUMsSUFBSSxFQUFFLElBQUk7UUFDckIsT0FBTyxLQUFHLElBQUksR0FBRyxJQUFJLENBQUMsYUFBYSxHQUFHLElBQU0sQ0FBQztJQUNqRCxDQUFDO0lBQ0QsRUFBRTtJQUNGLGdCQUFnQixZQUFDLE9BQU87UUFDcEIsSUFBSSxHQUFHLEdBQUcsT0FBTyxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUM7UUFDNUMsT0FBTyxFQUFFLElBQUksRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsSUFBSSxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO0lBQzFDLENBQUM7SUFDRCxVQUFVLEVBQUU7UUFDUixJQUFJLEVBQUUsRUFBRTtRQUNSLElBQUksRUFBRSxFQUFFO1FBQ1IsV0FBVyxFQUFFLEVBQUU7S0FDbEI7Q0FDSixDQUFBIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IG1lc3NhZ2VDb25mID0ge1xuICAgIC8v5raI5oGv5YiG6ZqUXG4gICAgTUVTU0FHRV9TUExJVDogJy4nLFxuICAgIC8v5raI5oGv5aS0XG4gICAgTUVTU0FHRV9IRUFEOiB7XG4gICAgICAgIENPTUU6ICdjb21lJyxcbiAgICAgICAgT1VUOiAnb3V0JyxcbiAgICAgICAgVEFMSzogJ3RhbGsnLFxuICAgICAgICBQRU9QTEU6ICdwZW9wbGUnLFxuICAgIH0sXG4gICAgLy9cbiAgICBwYWNrYWdlTWVzc2FnZShoZWFkLCBib2R5KSB7XG4gICAgICAgIHJldHVybiBgJHtoZWFkfSR7dGhpcy5NRVNTQUdFX1NQTElUfSR7Ym9keX1gO1xuICAgIH0sXG4gICAgLy9cbiAgICB1blBhY2thZ2VNZXNzYWdlKG1lc3NhZ2UpIHtcbiAgICAgICAgbGV0IGFyeSA9IG1lc3NhZ2Uuc3BsaXQodGhpcy5NRVNTQUdFX1NQTElUKTtcbiAgICAgICAgcmV0dXJuIHsgaGVhZDogYXJ5WzBdLCBib2R5OiBhcnlbMV0gfTtcbiAgICB9LFxuICAgIHRhbGtPYmplY3Q6IHtcbiAgICAgICAgbmFtZTogJycsXG4gICAgICAgIHRpbWU6ICcnLFxuICAgICAgICBtZXNzYWdlVGV4dDogJycsXG4gICAgfVxufSJdfQ==