
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/configs/zi_jsonTwo.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '07e7f+K5UVNLb1D8KzSidQD', 'zi_jsonTwo');
// scripts/engines/configs/zi_jsonTwo.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ziDi_jsonWT = void 0;
var ziDiJsonWT = [{
        id: "本",
        name: "本",
        py: "běn",
        explain: "书本、本来、本领",
        biCount: 5,
    }, {
        id: "与",
        name: "与",
        py: "yǔ",
        explain: "与其、参与、与会",
        biCount: 3,
    }, {
        id: "东",
        name: "东",
        py: "dōng",
        explain: "东方",
        biCount: 5,
    }, {
        id: "字",
        name: "字",
        py: "zì",
        explain: "汉字",
        biCount: 6,
    }, {
        id: "欠",
        name: "欠",
        py: "qiàn",
        explain: "拖欠",
        biCount: 4,
    }, {
        id: "门",
        name: "门",
        py: "mén",
        explain: "门口",
        biCount: 3,
    }, {
        id: "云",
        name: "云",
        py: "yún",
        explain: "云彩、云朵、风云",
        biCount: 4
    }, {
        id: "杏",
        name: "杏",
        py: "xìng",
        explain: "杏树、杏花、杏仁",
        biCount: 7
    }, {
        id: "儿",
        name: "儿",
        py: "ér",
        explain: "儿孙",
        biCount: 2,
    }, {
        id: "中",
        name: "中",
        py: "zhōng",
        explain: "中国、中央、集中",
        biCount: 4,
    }, {
        id: "火",
        name: "火",
        py: "huǒ",
        explain: "火苗、火山、火光",
        biCount: 4
    }, {
        id: "力",
        name: "力",
        py: "lì",
        explain: "力气、力量",
        biCount: 2,
    }, {
        id: "六",
        name: "六",
        py: "liù",
        explain: "六月",
        biCount: 4,
    }, {
        id: "贝",
        name: "贝",
        py: "bèi",
        explain: "宝贝、贝壳、分贝",
        biCount: 4,
    }, {
        id: "上",
        name: "上",
        py: "shàng",
        explain: "上方、早上、跟上",
        biCount: 3,
    }, {
        id: "体",
        name: "体",
        py: "tǐ",
        explain: "身体、体育、体操",
        biCount: 7,
        makeList: [{
                z: '本',
                b: '丿 丨',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 7
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "写",
        name: "写",
        py: "xiě",
        explain: "写字、写信、书写",
        biCount: 5,
        makeList: [{
                z: '与',
                b: '丨 𠃍',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 1,
                        end: 6
                    }],
            }],
    }, {
        id: "冻",
        name: "冻",
        py: "dòng",
        explain: "冰冻、冷冻、冻伤",
        biCount: 7,
        makeList: [{
                z: '东',
                b: '丶 ㇀',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }],
            }, {
                z: '东',
                b: '㇏ ㇀',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }],
            }],
    }, {
        id: "学",
        name: "学",
        py: "xué",
        explain: "上学、学习、自学",
        biCount: 8,
        makeList: [{
                z: '字',
                b: '丶 丿',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 3,
                        end: 3
                    }, {
                        start: 3,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }],
            }, {
                z: '字',
                b: '㇏ 丿',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 3,
                        end: 3
                    }, {
                        start: 3,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }],
            }],
    }, {
        id: "欢",
        name: "欢",
        py: "huān",
        explain: "欢乐、喜欢、欢快",
        biCount: 6,
        makeList: [{
                z: '欠',
                b: '𠃍 丶',
                zbPoss: [{
                        start: 1,
                        end: 4
                    }, {
                        start: 1,
                        end: 7
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '欠',
                b: '𠃍 ㇏',
                zbPoss: [{
                        start: 1,
                        end: 4
                    }, {
                        start: 1,
                        end: 7
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "次",
        name: "次",
        py: "cì",
        explain: "名次、次级、每次",
        biCount: 6,
        makeList: [{
                z: '欠',
                b: '丶 ㇀',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 4
                    }, {
                        start: 7,
                        end: 5
                    }, {
                        start: 4,
                        end: 4
                    }],
            }, {
                z: '欠',
                b: '㇏ ㇀',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 4
                    }, {
                        start: 7,
                        end: 5
                    }, {
                        start: 4,
                        end: 4
                    }],
            }],
    }, {
        id: "们",
        name: "们",
        py: "men",
        explain: "咱们、我们、你们",
        biCount: 5,
        makeList: [{
                z: '门',
                b: '丿 丨',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 7
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "闪",
        name: "闪",
        py: "shǎn",
        explain: "闪光、闪开、闪烁",
        biCount: 5,
        makeList: [{
                z: '门',
                b: '丿 丶',
                zbPoss: [{
                        start: 5,
                        end: 4
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 6
                    }, {
                        start: 5,
                        end: 8
                    }],
            }, {
                z: '门',
                b: '丿 ㇏',
                zbPoss: [{
                        start: 5,
                        end: 4
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 6
                    }, {
                        start: 5,
                        end: 8
                    }],
            }],
    }, {
        id: "会",
        name: "会",
        py: "huì",
        explain: "开会、会议",
        biCount: 6,
        makeList: [{
                z: '云',
                b: '丿 丶',
                zbPoss: [{
                        start: 2,
                        end: 1
                    }, {
                        start: 2,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 2,
                        end: 6
                    }],
            }, {
                z: '云',
                b: '丿 ㇏',
                zbPoss: [{
                        start: 2,
                        end: 1
                    }, {
                        start: 2,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 2,
                        end: 6
                    }],
            }],
    }, {
        id: "丢",
        name: "丢",
        py: "diū",
        explain: "丢弃、丢掉",
        biCount: 6,
        makeList: [{
                z: '云',
                b: '丿 丨',
                zbPoss: [{
                        start: 2,
                        end: 1
                    }, {
                        start: 3,
                        end: 1
                    }, {
                        start: 3,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 5
                    }],
            }],
    }, {
        id: "香",
        name: "香",
        py: "xiāng",
        explain: "香味",
        biCount: 9,
        makeList: [{
                z: '杏',
                b: '丿 一',
                zbPoss: [{
                        start: 2,
                        end: 1
                    }, {
                        start: 3,
                        end: 1
                    }, {
                        start: 3,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 5
                    }],
            }],
    }, {
        id: "查",
        name: "查",
        py: "chá",
        explain: "检查",
        biCount: 9,
        makeList: [{
                z: '杏',
                b: '一 一',
                zbPoss: [{
                        start: 7,
                        end: 8
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 5
                    }],
            }, {
                z: '杏',
                b: '一 一',
                zbPoss: [{
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 5
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 8
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }],
            }],
    }, {
        id: "元",
        name: "元",
        py: "yuán",
        explain: "元老、单元",
        biCount: 4,
        makeList: [{
                z: '儿',
                b: '一 一',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }],
            }, {
                z: '儿',
                b: '一 一',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 1,
                        end: 3
                    }],
            }],
    }, {
        id: "允",
        name: "允",
        py: "yǔn",
        explain: "允许、允诺",
        biCount: 4,
        makeList: [{
                z: '儿',
                b: '𠃊 丶',
                zbPoss: [{
                        start: 2,
                        end: 2
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 3,
                        end: 3
                    }, {
                        start: 3,
                        end: 6
                    }, {
                        start: 2,
                        end: 6
                    }],
            }, {
                z: '儿',
                b: '𠃊 ㇏',
                zbPoss: [{
                        start: 2,
                        end: 2
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 3,
                        end: 3
                    }, {
                        start: 3,
                        end: 6
                    }, {
                        start: 2,
                        end: 6
                    }],
            }],
    }, {
        id: "匹",
        name: "匹",
        py: "pǐ",
        explain: "匹敌、匹配",
        biCount: 4,
        makeList: [{
                z: '儿',
                b: '一 𠃊',
                zbPoss: [{
                        start: 1,
                        end: 3
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 8
                    }, {
                        start: 1,
                        end: 9
                    }],
            }],
    }, {
        id: "凡",
        name: "凡",
        py: "fán",
        explain: "凡是、平凡",
        biCount: 4,
        makeList: [{
                z: '儿',
                b: '一 丶',
                zbPoss: [{
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }],
            }, {
                z: '儿',
                b: '一 ㇏',
                zbPoss: [{
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }],
            }],
    }, {
        id: "虫",
        name: "虫",
        py: "chóng",
        explain: "昆虫、虫子",
        biCount: 6,
        makeList: [{
                z: '中',
                b: '一 丶',
                zbPoss: [{
                        start: 7,
                        end: 8
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 6,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 9,
                        end: 9
                    }],
            }, {
                z: '中',
                b: '一 ㇏',
                zbPoss: [{
                        start: 7,
                        end: 8
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 6,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 9,
                        end: 9
                    }],
            }, {
                z: '中',
                b: '一 丨',
                zbPoss: [{
                        start: 7,
                        end: 8
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 6,
                        end: 9
                    }, {
                        start: 8,
                        end: 9
                    }, {
                        start: 9,
                        end: 9
                    }],
            }],
    }, {
        id: "仲",
        name: "仲",
        py: "zhòng",
        explain: "仲裁、伯仲",
        biCount: 6,
        makeList: [{
                z: '中',
                b: '丿 丨',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 7
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "冲",
        name: "冲",
        py: "chōng",
        explain: "冲锋、冲刺",
        biCount: 6,
        makeList: [{
                z: '中',
                b: '丶 ㇀',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }],
            }, {
                z: '中',
                b: '㇏ ㇀',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 7,
                        end: 4
                    }, {
                        start: 4,
                        end: 4
                    }],
            }],
    }, {
        id: "灯",
        name: "灯",
        py: "dēng",
        explain: "灯光、电灯",
        biCount: 6,
        makeList: [{
                z: '火',
                b: '一 亅',
                zbPoss: [{
                        start: 2,
                        end: 3
                    }, {
                        start: 3,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 3,
                        end: 5
                    }, {
                        start: 3,
                        end: 6
                    }, {
                        start: 3,
                        end: 9
                    }],
            }],
    }, {
        id: "夹",
        name: "夹",
        py: "jiá",
        explain: "夹击、夹子",
        biCount: 6,
        makeList: [{
                z: '火',
                b: '一 一',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 4,
                        end: 2
                    }, {
                        start: 4,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 6
                    }],
            }, {
                z: '火',
                b: '一 一',
                zbPoss: [{
                        start: 4,
                        end: 6
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 4,
                        end: 2
                    }, {
                        start: 4,
                        end: 3
                    }],
            }],
    }, {
        id: "伙",
        name: "伙",
        py: "huǒ",
        explain: "同伙、伙伴",
        biCount: 6,
        makeList: [{
                z: '火',
                b: '丿 丨',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 7
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "灰",
        name: "灰",
        py: "huī",
        explain: "灰暗、灰尘",
        biCount: 6,
        makeList: [{
                z: '火',
                b: '一 丿',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 1,
                        end: 7
                    }],
            }, {
                z: '火',
                b: '一 丨',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 1,
                        end: 7
                    }],
            }],
    }, {
        id: "历",
        name: "历",
        py: "lì",
        explain: "历史、日历",
        biCount: 4,
        makeList: [{
                z: '力',
                b: '一 丿',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 1,
                        end: 7
                    }],
            }, {
                z: '力',
                b: '一 丨',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 1,
                        end: 7
                    }],
            }],
    }, {
        id: "劝",
        name: "劝",
        py: "quàn",
        explain: "劝说、劝解",
        biCount: 4,
        makeList: [{
                z: '力',
                b: '𠃍 丶',
                zbPoss: [{
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '力',
                b: '𠃍 ㇏',
                zbPoss: [{
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "为",
        name: "为",
        py: "wéi",
        explain: "为何、因为",
        biCount: 4,
        makeList: [{
                z: '力',
                b: '丶 丶',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 5
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }],
            }, {
                z: '力',
                b: '丶 丶',
                zbPoss: [{
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 5
                    }, {
                        start: 2,
                        end: 5
                    }],
            }, {
                z: '力',
                b: '㇏ ㇏',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 5
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }],
            }, {
                z: '力',
                b: '㇏ ㇏',
                zbPoss: [{
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 5
                    }, {
                        start: 2,
                        end: 5
                    }],
            }, {
                z: '力',
                b: '㇏ 丶',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 5
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }],
            }, {
                z: '力',
                b: '丶 ㇏',
                zbPoss: [{
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 5
                    }, {
                        start: 5,
                        end: 5
                    }],
            }],
    }, {
        id: "办",
        name: "办",
        py: "bàn",
        explain: "办事、办法",
        biCount: 4,
        makeList: [{
                z: '力',
                b: '丿 丶',
                zbPoss: [{
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 5,
                        end: 4
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 7
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 6,
                        end: 6
                    }, {
                        start: 6,
                        end: 9
                    }],
            }, {
                z: '力',
                b: '丿 ㇏',
                zbPoss: [{
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 5,
                        end: 4
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 7
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 6,
                        end: 6
                    }, {
                        start: 6,
                        end: 9
                    }],
            }],
    }, {
        id: "交",
        name: "交",
        py: "jiāo",
        explain: "交叉、交通",
        biCount: 6,
        makeList: [{
                z: '六',
                b: '丿 丶',
                zbPoss: [{
                        start: 5,
                        end: 7
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 8,
                        end: 7
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 5,
                        end: 9
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 9
                    }],
            }, {
                z: '六',
                b: '丿 ㇏',
                zbPoss: [{
                        start: 5,
                        end: 7
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 8,
                        end: 7
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 5,
                        end: 9
                    }, {
                        start: 7,
                        end: 9
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 9
                    }],
            }],
    }, {
        id: "兴",
        name: "兴",
        py: "xìng",
        explain: "高兴、兴趣",
        biCount: 6,
        makeList: [{
                z: '六',
                b: '丶 丿',
                zbPoss: [{
                        start: 1,
                        end: 5
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 3,
                        end: 5
                    }, {
                        start: 3,
                        end: 6
                    }, {
                        start: 3,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }],
            }, {
                z: '六',
                b: '㇏ 丿',
                zbPoss: [{
                        start: 1,
                        end: 5
                    }, {
                        start: 1,
                        end: 2
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 5
                    }, {
                        start: 3,
                        end: 5
                    }, {
                        start: 3,
                        end: 6
                    }],
            }],
    }, {
        id: "亦",
        name: "亦",
        py: "yì",
        explain: "亦然",
        biCount: 6,
        makeList: [{
                z: '六',
                b: '丿 亅',
                zbPoss: [{
                        start: 5,
                        end: 7
                    }, {
                        start: 5,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 8
                    }],
            }],
    }, {
        id: "穴",
        name: "穴",
        py: "xué",
        explain: "穴道、穴居",
        biCount: 6,
        makeList: [{
                z: '六',
                b: '丨 丨',
                zbPoss: [{
                        start: 4,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 6,
                        end: 6
                    }],
            }, {
                z: '六',
                b: '丨 丨',
                zbPoss: [{
                        start: 6,
                        end: 6
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }],
            }],
    }, {
        id: "负",
        name: "负",
        py: "fù",
        explain: "负责、负数",
        biCount: 6,
        makeList: [{
                z: '贝',
                b: '丿 𠃍',
                zbPoss: [{
                        start: 2,
                        end: 1
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 2
                    }],
            }],
    }, {
        id: "贞",
        name: "贞",
        py: "zhēn",
        explain: "贞洁、忠贞",
        biCount: 6,
        makeList: [{
                z: '贝',
                b: '丨 一',
                zbPoss: [{
                        start: 2,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 2,
                        end: 3
                    }],
            }],
    }, {
        id: "则",
        name: "则",
        py: "zé",
        explain: "否则、法则",
        biCount: 6,
        makeList: [{
                z: '贝',
                b: '丨 亅',
                zbPoss: [{
                        start: 3,
                        end: 6
                    }, {
                        start: 6,
                        end: 6
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 3,
                        end: 6
                    }, {
                        start: 3,
                        end: 9
                    }],
            }],
    }, {
        id: "页",
        name: "页",
        py: "yè",
        explain: "书页、页面",
        biCount: 6,
        makeList: [{
                z: '贝',
                b: '一 丿',
                zbPoss: [{
                        start: 1,
                        end: 2
                    }, {
                        start: 2,
                        end: 2
                    }, {
                        start: 1,
                        end: 3
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 2
                    }],
            }],
    }, {
        id: "卡",
        name: "卡",
        py: "kǎ",
        explain: "卡车、卡片",
        biCount: 5,
        makeList: [{
                z: '上',
                b: '丨 丶',
                zbPoss: [{
                        start: 8,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 9
                    }],
            }, {
                z: '上',
                b: '丨 ㇏',
                zbPoss: [{
                        start: 8,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 9
                    }],
            }, {
                z: '上',
                b: '丨 一',
                zbPoss: [{
                        start: 8,
                        end: 8
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 8,
                        end: 8
                    }, {
                        start: 8,
                        end: 9
                    }],
            }],
    }, {
        id: "正",
        name: "正",
        py: "kǎ",
        explain: "正面、正确",
        biCount: 5,
        makeList: [{
                z: '上',
                b: '一 丨',
                zbPoss: [{
                        start: 1,
                        end: 3
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 7
                    }, {
                        start: 4,
                        end: 8
                    }, {
                        start: 5,
                        end: 7
                    }, {
                        start: 5,
                        end: 8
                    }],
            }],
    }, {
        id: "丘",
        name: "丘",
        py: "qiū",
        explain: "山丘、丘陵",
        biCount: 5,
        makeList: [{
                z: '上',
                b: '丿 丨',
                zbPoss: [{
                        start: 2,
                        end: 2
                    }, {
                        start: 3,
                        end: 2
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 8
                    }],
            }],
    }, {
        id: "让",
        name: "让",
        py: "ràng",
        explain: "礼让、谦让",
        biCount: 5,
        makeList: [{
                z: '上',
                b: '丶 𠃍',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '丶 𠃊',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '丶 亅',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '丶 乚',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '丶 丨',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '㇏ 𠃍',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '㇏ 𠃊',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '㇏ 亅',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '㇏ 乚',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }, {
                z: '上',
                b: '㇏ 丨',
                zbPoss: [{
                        start: 1,
                        end: 1
                    }, {
                        start: 1,
                        end: 4
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 4,
                        end: 4
                    }, {
                        start: 4,
                        end: 5
                    }, {
                        start: 4,
                        end: 7
                    }],
            }],
    }, {
        id: "且",
        name: "且",
        py: "qiě",
        explain: "而且、并且",
        biCount: 5,
        makeList: [{
                z: '上',
                b: '𠃍 一',
                zbPoss: [{
                        start: 2,
                        end: 6
                    }, {
                        start: 2,
                        end: 8
                    }, {
                        start: 2,
                        end: 9
                    }, {
                        start: 0,
                        end: 0
                    }, {
                        start: 2,
                        end: 3
                    }, {
                        start: 5,
                        end: 2
                    }, {
                        start: 5,
                        end: 3
                    }, {
                        start: 5,
                        end: 5
                    }, {
                        start: 5,
                        end: 6
                    }],
            }],
    }];
function ziDi_jsonWT() {
    return ziDiJsonWT;
}
exports.ziDi_jsonWT = ziDi_jsonWT;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcY29uZmlnc1xcemlfanNvblR3by50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFHQSxJQUFNLFVBQVUsR0FBVyxDQUFDO1FBQ3hCLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsS0FBSztRQUNULE9BQU8sRUFBRSxVQUFVO1FBQ25CLE9BQU8sRUFBRSxDQUFDO0tBQ2IsRUFBRTtRQUNDLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsSUFBSTtRQUNSLE9BQU8sRUFBRSxVQUFVO1FBQ25CLE9BQU8sRUFBRSxDQUFDO0tBQ2IsRUFBRTtRQUNDLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsTUFBTTtRQUNWLE9BQU8sRUFBRSxJQUFJO1FBQ2IsT0FBTyxFQUFFLENBQUM7S0FDYixFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxJQUFJO1FBQ1IsT0FBTyxFQUFFLElBQUk7UUFDYixPQUFPLEVBQUUsQ0FBQztLQUNiLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLE1BQU07UUFDVixPQUFPLEVBQUUsSUFBSTtRQUNiLE9BQU8sRUFBRSxDQUFDO0tBQ2IsRUFBRTtRQUNDLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsS0FBSztRQUNULE9BQU8sRUFBRSxJQUFJO1FBQ2IsT0FBTyxFQUFFLENBQUM7S0FDYixFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLFVBQVU7UUFDbkIsT0FBTyxFQUFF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QUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsQ0FBQztLQUVMLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLE1BQU07UUFDVixPQUFPLEVBQUUsVUFBVTtRQUNuQixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxNQUFNO2dCQUNULE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFDO2dCQUNFLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxNQUFNO2dCQUNULE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxDQUFDO0tBRUwsRUFBRTtRQUNDLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsSUFBSTtRQUNSLE9BQU8sRUFBRSxVQUFVO1FBQ25CLE9BQU8sRUFBRSxDQUFDO1FBQ1YsUUFBUSxFQUFFLENBQUM7Z0JBQ1AsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFDO2dCQUNFLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsQ0FBQztLQUVMLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLEtBQUs7UUFDVCxPQUFPLEVBQUUsVUFBVTtRQUNuQixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxNQUFNO1FBQ1YsT0FBTyxFQUFFLFVBQVU7UUFDbkIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUM7Z0JBQ0UsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUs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TixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLElBQUk7UUFDYixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUU7Z0JBQ0MsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsQ0FBQztLQUVMLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLE1BQU07UUFDVixPQUFPLEVBQUUsT0FBTztRQUNoQixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsRUFBRTtnQkFDQyxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsTUFBTTtnQkFDVCxNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUM7Z0JBQ0UsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLE1BQU07Z0JBQ1QsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxDQUFDO0tBRUwsRUFBRTtRQUNDLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsSUFBSTtRQUNSLE9BQU8sRUFBRSxPQUFPO1FBQ2hCLE9BQU8sRUFBRSxDQUFDO1FBQ1YsUUFBUSxFQUFFLENBQUM7Z0JBQ1AsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLE1BQU07Z0JBQ1QsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNVLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVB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QUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxNQUFNO1FBQ1YsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsTUFBTTtnQkFDVCxNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxNQUFNO2dCQUNULE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUU7Z0JBQ0MsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsRUFBRTtnQkFDQyxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUU7Z0JBQ0MsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsQ0FBQztLQUVMLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLEtBQUs7UUFDVCxPQUFPLEVBQUUsT0FBTztRQUNoQixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxDQUFDO0tBRUwsRUFBRTtRQUNDLEVBQUUsRUFBRSxHQUFHO1FBQ1AsSUFBSSxFQUFFLEdBQUc7UUFDVCxFQUFFLEVBQUUsTUFBTTtRQUNWLE9BQU8sRUFBRSxPQUFPO1FBQ2hCLE9BQU8sRUFBRSxDQUFDO1FBQ1YsUUFBUSxFQUFFLENBQUM7Z0JBQ1AsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsQ0FBQztLQUVMLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLE1BQU07UUFDVixPQUFPLEVBQUUsT0FBTztRQUNoQixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsRUFBRTtnQkFDQyxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FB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QUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxJQUFJO1FBQ1IsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsQ0FBQztLQUVMLEVBQUU7UUFDQyxFQUFFLEVBQUUsR0FBRztRQUNQLElBQUksRUFBRSxHQUFHO1FBQ1QsRUFBRSxFQUFFLE1BQU07UUFDVixPQUFPLEVBQUUsT0FBTztRQUNoQixPQUFPLEVBQUUsQ0FBQztRQUNWLFFBQVEsRUFBRSxDQUFDO2dCQUNQLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxNQUFNO2dCQUNULE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUU7Z0JBQ0MsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLE1BQU07Z0JBQ1QsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsRUFBRTtnQkFDQyxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUU7Z0JBQ0MsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsRUFBRTtnQkFDQyxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsTUFBTTtnQkFDVCxNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxNQUFNO2dCQUNULE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLEVBQUU7Z0JBQ0MsQ0FBQyxFQUFFLEdBQUc7Z0JBQ04sQ0FBQyxFQUFFLEtBQUs7Z0JBQ1IsTUFBTSxFQUFFLENBQUM7d0JBQ0wsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDRSxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNXLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNsQixFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxDQUFDO2FBQ0wsRUFBRTtnQkFDQyxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsS0FBSztnQkFDUixNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ1csS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ2xCLEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxFQUFFO2dCQUNDLENBQUMsRUFBRSxHQUFHO2dCQUNOLENBQUMsRUFBRSxLQUFLO2dCQUNSLE1BQU0sRUFBRSxDQUFDO3dCQUNMLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsQ0FBQzthQUNMLENBQUM7S0FFTCxFQUFFO1FBQ0MsRUFBRSxFQUFFLEdBQUc7UUFDUCxJQUFJLEVBQUUsR0FBRztRQUNULEVBQUUsRUFBRSxLQUFLO1FBQ1QsT0FBTyxFQUFFLE9BQU87UUFDaEIsT0FBTyxFQUFFLENBQUM7UUFDVixRQUFRLEVBQUUsQ0FBQztnQkFDUCxDQUFDLEVBQUUsR0FBRztnQkFDTixDQUFDLEVBQUUsTUFBTTtnQkFDVCxNQUFNLEVBQUUsQ0FBQzt3QkFDTCxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFDO3dCQUNFLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUM7d0JBQ0UsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBQzt3QkFDVyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDbEIsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULEVBQUU7d0JBQ0MsS0FBSyxFQUFFLENBQUM7d0JBQ1IsR0FBRyxFQUFFLENBQUM7cUJBQ1QsRUFBRTt3QkFDQyxLQUFLLEVBQUUsQ0FBQzt3QkFDUixHQUFHLEVBQUUsQ0FBQztxQkFDVCxFQUFFO3dCQUNDLEtBQUssRUFBRSxDQUFDO3dCQUNSLEdBQUcsRUFBRSxDQUFDO3FCQUNULENBQUM7YUFDTCxDQUFDO0tBRUwsQ0FBQyxDQUFDO0FBR0gsU0FBZ0IsV0FBVztJQUN2QixPQUFPLFVBQVUsQ0FBQztBQUN0QixDQUFDO0FBRkQsa0NBRUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyB6aURpIH0gZnJvbSBcIi4uL21hbmFnZXJzL3ppTWFuYWdlclwiO1xuXG5cbmNvbnN0IHppRGlKc29uV1Q6IHppRGlbXSA9IFt7XG4gICAgaWQ6IFwi5pysXCIsXG4gICAgbmFtZTogXCLmnKxcIixcbiAgICBweTogXCJixJtuXCIsXG4gICAgZXhwbGFpbjogXCLkuabmnKzjgIHmnKzmnaXjgIHmnKzpooZcIixcbiAgICBiaUNvdW50OiA1LFxufSwge1xuICAgIGlkOiBcIuS4jlwiLFxuICAgIG5hbWU6IFwi5LiOXCIsXG4gICAgcHk6IFwieceUXCIsXG4gICAgZXhwbGFpbjogXCLkuI7lhbbjgIHlj4LkuI7jgIHkuI7kvJpcIixcbiAgICBiaUNvdW50OiAzLFxufSwgeyBcbiAgICBpZDogXCLkuJxcIixcbiAgICBuYW1lOiBcIuS4nFwiLFxuICAgIHB5OiBcImTFjW5nXCIsXG4gICAgZXhwbGFpbjogXCLkuJzmlrlcIixcbiAgICBiaUNvdW50OiA1LFxufSwge1xuICAgIGlkOiBcIuWtl1wiLFxuICAgIG5hbWU6IFwi5a2XXCIsXG4gICAgcHk6IFwiesOsXCIsXG4gICAgZXhwbGFpbjogXCLmsYnlrZdcIixcbiAgICBiaUNvdW50OiA2LFxufSwge1xuICAgIGlkOiBcIuasoFwiLFxuICAgIG5hbWU6IFwi5qygXCIsXG4gICAgcHk6IFwicWnDoG5cIixcbiAgICBleHBsYWluOiBcIuaLluasoFwiLFxuICAgIGJpQ291bnQ6IDQsXG59LCB7XG4gICAgaWQ6IFwi6ZeoXCIsXG4gICAgbmFtZTogXCLpl6hcIixcbiAgICBweTogXCJtw6luXCIsXG4gICAgZXhwbGFpbjogXCLpl6jlj6NcIixcbiAgICBiaUNvdW50OiAzLFxufSwge1xuICAgIGlkOiBcIuS6kVwiLFxuICAgIG5hbWU6IFwi5LqRXCIsXG4gICAgcHk6IFwiecO6blwiLFxuICAgIGV4cGxhaW46IFwi5LqR5b2p44CB5LqR5py144CB6aOO5LqRXCIsXG4gICAgYmlDb3VudDogNFxufSwge1xuICAgIGlkOiBcIuadj1wiLFxuICAgIG5hbWU6IFwi5p2PXCIsXG4gICAgcHk6IFwieMOsbmdcIixcbiAgICBleHBsYWluOiBcIuadj+agkeOAgeadj+iKseOAgeadj+S7gVwiLFxuICAgIGJpQ291bnQ6IDdcbn0sIHtcbiAgICBpZDogXCLlhL9cIixcbiAgICBuYW1lOiBcIuWEv1wiLFxuICAgIHB5OiBcIsOpclwiLFxuICAgIGV4cGxhaW46IFwi5YS/5a2ZXCIsXG4gICAgYmlDb3VudDogMixcbn0sIHtcbiAgICBpZDogXCLkuK1cIixcbiAgICBuYW1lOiBcIuS4rVwiLFxuICAgIHB5OiBcInpoxY1uZ1wiLFxuICAgIGV4cGxhaW46IFwi5Lit5Zu944CB5Lit5aSu44CB6ZuG5LitXCIsXG4gICAgYmlDb3VudDogNCxcbn0sIHsgXG4gICAgaWQ6IFwi54GrXCIsXG4gICAgbmFtZTogXCLngatcIixcbiAgICBweTogXCJodceSXCIsXG4gICAgZXhwbGFpbjogXCLngavoi5fjgIHngavlsbHjgIHngavlhYlcIixcbiAgICBiaUNvdW50OiA0XG59LCB7XG4gICAgaWQ6IFwi5YqbXCIsXG4gICAgbmFtZTogXCLliptcIixcbiAgICBweTogXCJsw6xcIixcbiAgICBleHBsYWluOiBcIuWKm+awlOOAgeWKm+mHj1wiLFxuICAgIGJpQ291bnQ6IDIsXG59LCB7XG4gICAgaWQ6IFwi5YWtXCIsXG4gICAgbmFtZTogXCLlha1cIixcbiAgICBweTogXCJsacO5XCIsXG4gICAgZXhwbGFpbjogXCLlha3mnIhcIixcbiAgICBiaUNvdW50OiA0LFxufSwgeyAgXG4gICAgaWQ6IFwi6LSdXCIsXG4gICAgbmFtZTogXCLotJ1cIixcbiAgICBweTogXCJiw6hpXCIsXG4gICAgZXhwbGFpbjogXCLlrp3otJ3jgIHotJ3lo7PjgIHliIbotJ1cIixcbiAgICBiaUNvdW50OiA0LFxufSwge1xuICAgIGlkOiBcIuS4ilwiLFxuICAgIG5hbWU6IFwi5LiKXCIsXG4gICAgcHk6IFwic2jDoG5nXCIsXG4gICAgZXhwbGFpbjogXCLkuIrmlrnjgIHml6nkuIrjgIHot5/kuIpcIixcbiAgICBiaUNvdW50OiAzLFxufSwgeyAgXG5cblxuXG5cblxuICAgIGlkOiBcIuS9k1wiLFxuICAgIG5hbWU6IFwi5L2TXCIsXG4gICAgcHk6IFwidMeQXCIsXG4gICAgZXhwbGFpbjogXCLouqvkvZPjgIHkvZPogrLjgIHkvZPmk41cIixcbiAgICBiaUNvdW50OiA3LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5pysJyxcbiAgICAgICAgYjogJ+S4vyDkuKgnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLlhplcIixcbiAgICBuYW1lOiBcIuWGmVwiLFxuICAgIHB5OiBcInhpxJtcIixcbiAgICBleHBsYWluOiBcIuWGmeWtl+OAgeWGmeS/oeOAgeS5puWGmVwiLFxuICAgIGJpQ291bnQ6IDUsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfkuI4nLFxuICAgICAgICBiOiAn5LioIPCgg40nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5Ya7XCIsXG4gICAgbmFtZTogXCLlhrtcIixcbiAgICBweTogXCJkw7JuZ1wiLFxuICAgIGV4cGxhaW46IFwi5Yaw5Ya744CB5Ya35Ya744CB5Ya75LykXCIsXG4gICAgYmlDb3VudDogNyxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+S4nCcsXG4gICAgICAgIGI6ICfkuLYg44eAJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH1dLFxuICAgIH0se1xuICAgICAgICB6OiAn5LicJyxcbiAgICAgICAgYjogJ+OHjyDjh4AnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLlraZcIixcbiAgICBuYW1lOiBcIuWtplwiLFxuICAgIHB5OiBcInh1w6lcIixcbiAgICBleHBsYWluOiBcIuS4iuWtpuOAgeWtpuS5oOOAgeiHquWtplwiLFxuICAgIGJpQ291bnQ6IDgsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICflrZcnLFxuICAgICAgICBiOiAn5Li2IOS4vycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAxXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMyxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH1dLFxuICAgIH0se1xuICAgICAgICB6OiAn5a2XJyxcbiAgICAgICAgYjogJ+OHjyDkuL8nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuasolwiLFxuICAgIG5hbWU6IFwi5qyiXCIsXG4gICAgcHk6IFwiaHXEgW5cIixcbiAgICBleHBsYWluOiBcIuasouS5kOOAgeWWnOasouOAgeasouW/q1wiLFxuICAgIGJpQ291bnQ6IDYsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfmrKAnLFxuICAgICAgICBiOiAn8KCDjSDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH0se1xuICAgICAgICB6OiAn5qygJyxcbiAgICAgICAgYjogJ/Cgg40g44ePJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuasoVwiLFxuICAgIG5hbWU6IFwi5qyhXCIsXG4gICAgcHk6IFwiY8OsXCIsXG4gICAgZXhwbGFpbjogXCLlkI3mrKHjgIHmrKHnuqfjgIHmr4/mrKFcIixcbiAgICBiaUNvdW50OiA2LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5qygJyxcbiAgICAgICAgYjogJ+S4tiDjh4AnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDcsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9XSxcbiAgICB9LHtcbiAgICAgICAgejogJ+asoCcsXG4gICAgICAgIGI6ICfjh48g44eAJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLku6xcIixcbiAgICBuYW1lOiBcIuS7rFwiLFxuICAgIHB5OiBcIm1lblwiLFxuICAgIGV4cGxhaW46IFwi5ZKx5Lus44CB5oiR5Lus44CB5L2g5LusXCIsXG4gICAgYmlDb3VudDogNSxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+mXqCcsXG4gICAgICAgIGI6ICfkuL8g5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi6ZeqXCIsXG4gICAgbmFtZTogXCLpl6pcIixcbiAgICBweTogXCJzaMeOblwiLFxuICAgIGV4cGxhaW46IFwi6Zeq5YWJ44CB6Zeq5byA44CB6Zeq54OBXCIsXG4gICAgYmlDb3VudDogNSxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+mXqCcsXG4gICAgICAgIGI6ICfkuL8g5Li2JyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfV0sXG4gICAgfSx7XG4gICAgICAgIHo6ICfpl6gnLFxuICAgICAgICBiOiAn5Li/IOOHjycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5LyaXCIsXG4gICAgbmFtZTogXCLkvJpcIixcbiAgICBweTogXCJodcOsXCIsXG4gICAgZXhwbGFpbjogXCLlvIDkvJrjgIHkvJrorq5cIixcbiAgICBiaUNvdW50OiA2LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5LqRJyxcbiAgICAgICAgYjogJ+S4vyDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfV0sXG4gICAgfSx7XG4gICAgICAgIHo6ICfkupEnLFxuICAgICAgICBiOiAn5Li/IOOHjycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAxXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNlxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuS4olwiLFxuICAgIG5hbWU6IFwi5LiiXCIsXG4gICAgcHk6IFwiZGnFq1wiLFxuICAgIGV4cGxhaW46IFwi5Lii5byD44CB5Lii5o6JXCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+S6kScsXG4gICAgICAgIGI6ICfkuL8g5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMyxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIummmVwiLFxuICAgIG5hbWU6IFwi6aaZXCIsXG4gICAgcHk6IFwieGnEgW5nXCIsXG4gICAgZXhwbGFpbjogXCLpppnlkbNcIixcbiAgICBiaUNvdW50OiA5LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5p2PJyxcbiAgICAgICAgYjogJ+S4vyDkuIAnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiAxXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5p+lXCIsXG4gICAgbmFtZTogXCLmn6VcIixcbiAgICBweTogXCJjaMOhXCIsXG4gICAgZXhwbGFpbjogXCLmo4Dmn6VcIixcbiAgICBiaUNvdW50OiA5LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5p2PJyxcbiAgICAgICAgYjogJ+S4gCDkuIAnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICfmnY8nLFxuICAgICAgICBiOiAn5LiAIOS4gCcsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDcsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5YWDXCIsXG4gICAgbmFtZTogXCLlhYNcIixcbiAgICBweTogXCJ5dcOhblwiLFxuICAgIGV4cGxhaW46IFwi5YWD6ICB44CB5Y2V5YWDXCIsXG4gICAgYmlDb3VudDogNCxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+WEvycsXG4gICAgICAgIGI6ICfkuIAg5LiAJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICflhL8nLFxuICAgICAgICBiOiAn5LiAIOS4gCcsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLlhYFcIixcbiAgICBuYW1lOiBcIuWFgVwiLFxuICAgIHB5OiBcInnHlG5cIixcbiAgICBleHBsYWluOiBcIuWFgeiuuOOAgeWFgeivulwiLFxuICAgIGJpQ291bnQ6IDQsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICflhL8nLFxuICAgICAgICBiOiAn8KCDiiDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfV0sXG4gICAgfSx7XG4gICAgICAgIHo6ICflhL8nLFxuICAgICAgICBiOiAn8KCDiiDjh48nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLljLlcIixcbiAgICBuYW1lOiBcIuWMuVwiLFxuICAgIHB5OiBcInDHkFwiLFxuICAgIGV4cGxhaW46IFwi5Yy55pWM44CB5Yy56YWNXCIsXG4gICAgYmlDb3VudDogNCxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+WEvycsXG4gICAgICAgIGI6ICfkuIAg8KCDiicsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5YehXCIsXG4gICAgbmFtZTogXCLlh6FcIixcbiAgICBweTogXCJmw6FuXCIsXG4gICAgZXhwbGFpbjogXCLlh6HmmK/jgIHlubPlh6FcIixcbiAgICBiaUNvdW50OiA0LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5YS/JyxcbiAgICAgICAgYjogJ+S4gCDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+WEvycsXG4gICAgICAgIGI6ICfkuIAg44ePJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuiZq1wiLFxuICAgIG5hbWU6IFwi6JmrXCIsXG4gICAgcHk6IFwiY2jDs25nXCIsXG4gICAgZXhwbGFpbjogXCLmmIbomavjgIHomavlrZBcIixcbiAgICBiaUNvdW50OiA2LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5LitJyxcbiAgICAgICAgYjogJ+S4gCDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNixcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOSxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICfkuK0nLFxuICAgICAgICBiOiAn5LiAIOOHjycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA2LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA5LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+S4rScsXG4gICAgICAgIGI6ICfkuIAg5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDcsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDcsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDYsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDksXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfV0sXG4gICAgfV0sXG4gICAgXG5cbn0sIHtcbiAgICBpZDogXCLku7JcIixcbiAgICBuYW1lOiBcIuS7slwiLFxuICAgIHB5OiBcInpow7JuZ1wiLFxuICAgIGV4cGxhaW46IFwi5Luy6KOB44CB5Lyv5LuyXCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+S4rScsXG4gICAgICAgIGI6ICfkuL8g5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5YayXCIsXG4gICAgbmFtZTogXCLlhrJcIixcbiAgICBweTogXCJjaMWNbmdcIixcbiAgICBleHBsYWluOiBcIuWGsumUi+OAgeWGsuWIulwiLFxuICAgIGJpQ291bnQ6IDYsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfkuK0nLFxuICAgICAgICBiOiAn5Li2IOOHgCcsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAxXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDcsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9XSxcbiAgICB9LHtcbiAgICAgICAgejogJ+S4rScsXG4gICAgICAgIGI6ICfjh48g44eAJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi54GvXCIsXG4gICAgbmFtZTogXCLnga9cIixcbiAgICBweTogXCJkxJNuZ1wiLFxuICAgIGV4cGxhaW46IFwi54Gv5YWJ44CB55S154GvXCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+eBqycsXG4gICAgICAgIGI6ICfkuIAg5LqFJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMyxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5aS5XCIsXG4gICAgbmFtZTogXCLlpLlcIixcbiAgICBweTogXCJqacOhXCIsXG4gICAgZXhwbGFpbjogXCLlpLnlh7vjgIHlpLnlrZBcIixcbiAgICBiaUNvdW50OiA2LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn54GrJyxcbiAgICAgICAgYjogJ+S4gCDkuIAnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+eBqycsXG4gICAgICAgIGI6ICfkuIAg5LiAJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuS8mVwiLFxuICAgIG5hbWU6IFwi5LyZXCIsXG4gICAgcHk6IFwiaHXHklwiLFxuICAgIGV4cGxhaW46IFwi5ZCM5LyZ44CB5LyZ5Ly0XCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+eBqycsXG4gICAgICAgIGI6ICfkuL8g5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi54GwXCIsXG4gICAgbmFtZTogXCLngbBcIixcbiAgICBweTogXCJodcSrXCIsXG4gICAgZXhwbGFpbjogXCLngbDmmpfjgIHngbDlsJhcIixcbiAgICBiaUNvdW50OiA2LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn54GrJyxcbiAgICAgICAgYjogJ+S4gCDkuL8nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn54GrJyxcbiAgICAgICAgYjogJ+S4gCDkuKgnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLljoZcIixcbiAgICBuYW1lOiBcIuWOhlwiLFxuICAgIHB5OiBcImzDrFwiLFxuICAgIGV4cGxhaW46IFwi5Y6G5Y+y44CB5pel5Y6GXCIsXG4gICAgYmlDb3VudDogNCxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+WKmycsXG4gICAgICAgIGI6ICfkuIAg5Li/JyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+WKmycsXG4gICAgICAgIGI6ICfkuIAg5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5YqdXCIsXG4gICAgbmFtZTogXCLlip1cIixcbiAgICBweTogXCJxdcOgblwiLFxuICAgIGV4cGxhaW46IFwi5Yqd6K+044CB5Yqd6KejXCIsXG4gICAgYmlDb3VudDogNCxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+WKmycsXG4gICAgICAgIGI6ICfwoIONIOS4ticsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICflipsnLFxuICAgICAgICBiOiAn8KCDjSDjh48nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLkuLpcIixcbiAgICBuYW1lOiBcIuS4ulwiLFxuICAgIHB5OiBcInfDqWlcIixcbiAgICBleHBsYWluOiBcIuS4uuS9leOAgeWboOS4ulwiLFxuICAgIGJpQ291bnQ6IDQsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICflipsnLFxuICAgICAgICBiOiAn5Li2IOS4ticsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+WKmycsXG4gICAgICAgIGI6ICfkuLYg5Li2JyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5YqbJyxcbiAgICAgICAgYjogJ+OHjyDjh48nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICflipsnLFxuICAgICAgICBiOiAn44ePIOOHjycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICflipsnLFxuICAgICAgICBiOiAn44ePIOS4ticsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+WKmycsXG4gICAgICAgIGI6ICfkuLYg44ePJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5YqeXCIsXG4gICAgbmFtZTogXCLlip5cIixcbiAgICBweTogXCJiw6BuXCIsXG4gICAgZXhwbGFpbjogXCLlip7kuovjgIHlip7ms5VcIixcbiAgICBiaUNvdW50OiA0LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5YqbJyxcbiAgICAgICAgYjogJ+S4vyDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDYsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDYsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5YqbJyxcbiAgICAgICAgYjogJ+S4vyDjh48nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDYsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDYsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLkuqRcIixcbiAgICBuYW1lOiBcIuS6pFwiLFxuICAgIHB5OiBcImppxIFvXCIsXG4gICAgZXhwbGFpbjogXCLkuqTlj4njgIHkuqTpgJpcIixcbiAgICBiaUNvdW50OiA2LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5YWtJyxcbiAgICAgICAgYjogJ+S4vyDkuLYnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA3LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+WFrScsXG4gICAgICAgIGI6ICfkuL8g44ePJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiA4LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNyxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuWFtFwiLFxuICAgIG5hbWU6IFwi5YW0XCIsXG4gICAgcHk6IFwieMOsbmdcIixcbiAgICBleHBsYWluOiBcIumrmOWFtOOAgeWFtOi2o1wiLFxuICAgIGJpQ291bnQ6IDYsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICflha0nLFxuICAgICAgICBiOiAn5Li2IOS4vycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5YWtJyxcbiAgICAgICAgYjogJ+OHjyDkuL8nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi5LqmXCIsXG4gICAgbmFtZTogXCLkuqZcIixcbiAgICBweTogXCJ5w6xcIixcbiAgICBleHBsYWluOiBcIuS6pueEtlwiLFxuICAgIGJpQ291bnQ6IDYsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICflha0nLFxuICAgICAgICBiOiAn5Li/IOS6hScsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA1LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIueptFwiLFxuICAgIG5hbWU6IFwi56m0XCIsXG4gICAgcHk6IFwieHXDqVwiLFxuICAgIGV4cGxhaW46IFwi56m06YGT44CB56m05bGFXCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+WFrScsXG4gICAgICAgIGI6ICfkuKgg5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNixcbiAgICAgICAgICAgIGVuZDogNlxuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICflha0nLFxuICAgICAgICBiOiAn5LioIOS4qCcsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiA2LFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLotJ9cIixcbiAgICBuYW1lOiBcIui0n1wiLFxuICAgIHB5OiBcImbDuVwiLFxuICAgIGV4cGxhaW46IFwi6LSf6LSj44CB6LSf5pWwXCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+i0nScsXG4gICAgICAgIGI6ICfkuL8g8KCDjScsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAxXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIui0nlwiLFxuICAgIG5hbWU6IFwi6LSeXCIsXG4gICAgcHk6IFwiemjEk25cIixcbiAgICBleHBsYWluOiBcIui0nua0geOAgeW/oOi0nlwiLFxuICAgIGJpQ291bnQ6IDYsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfotJ0nLFxuICAgICAgICBiOiAn5LioIOS4gCcsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDNcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLliJlcIixcbiAgICBuYW1lOiBcIuWImVwiLFxuICAgIHB5OiBcInrDqVwiLFxuICAgIGV4cGxhaW46IFwi5ZCm5YiZ44CB5rOV5YiZXCIsXG4gICAgYmlDb3VudDogNixcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+i0nScsXG4gICAgICAgIGI6ICfkuKgg5LqFJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDZcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogNixcbiAgICAgICAgICAgIGVuZDogNlxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA2XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiAzLFxuICAgICAgICAgICAgZW5kOiA5XG4gICAgICAgIH1dLFxuICAgIH1dLFxuXG59LCB7XG4gICAgaWQ6IFwi6aG1XCIsXG4gICAgbmFtZTogXCLpobVcIixcbiAgICBweTogXCJ5w6hcIixcbiAgICBleHBsYWluOiBcIuS5pumhteOAgemhtemdolwiLFxuICAgIGJpQ291bnQ6IDYsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfotJ0nLFxuICAgICAgICBiOiAn5LiAIOS4vycsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLljaFcIixcbiAgICBuYW1lOiBcIuWNoVwiLFxuICAgIHB5OiBcImvHjlwiLFxuICAgIGV4cGxhaW46IFwi5Y2h6L2m44CB5Y2h54mHXCIsXG4gICAgYmlDb3VudDogNSxcbiAgICBtYWtlTGlzdDogW3tcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfkuKgg5Li2JyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9XSxcbiAgICB9LHtcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfkuKgg44ePJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9XSxcbiAgICB9LHtcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfkuKgg5LiAJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDgsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogOCxcbiAgICAgICAgICAgIGVuZDogOVxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuato1wiLFxuICAgIG5hbWU6IFwi5q2jXCIsXG4gICAgcHk6IFwia8eOXCIsXG4gICAgZXhwbGFpbjogXCLmraPpnaLjgIHmraPnoa5cIixcbiAgICBiaUNvdW50OiA1LFxuICAgIG1ha2VMaXN0OiBbe1xuICAgICAgICB6OiAn5LiKJyxcbiAgICAgICAgYjogJ+S4gCDkuKgnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAzXG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDUsXG4gICAgICAgICAgICBlbmQ6IDhcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLkuJhcIixcbiAgICBuYW1lOiBcIuS4mFwiLFxuICAgIHB5OiBcInFpxatcIixcbiAgICBleHBsYWluOiBcIuWxseS4mOOAgeS4mOmZtVwiLFxuICAgIGJpQ291bnQ6IDUsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfkuIonLFxuICAgICAgICBiOiAn5Li/IOS4qCcsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiAyXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDMsXG4gICAgICAgICAgICBlbmQ6IDJcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogOFxuICAgICAgICB9XSxcbiAgICB9XSxcblxufSwge1xuICAgIGlkOiBcIuiuqVwiLFxuICAgIG5hbWU6IFwi6K6pXCIsXG4gICAgcHk6IFwicsOgbmdcIixcbiAgICBleHBsYWluOiBcIuekvOiuqeOAgeiwpuiuqVwiLFxuICAgIGJpQ291bnQ6IDUsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfkuIonLFxuICAgICAgICBiOiAn5Li2IPCgg40nLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5LiKJyxcbiAgICAgICAgYjogJ+S4tiDwoIOKJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfkuLYg5LqFJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfkuLYg5LmaJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfkuLYg5LioJyxcbiAgICAgICAgemJQb3NzOiBbe1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDFcbiAgICAgICAgfSx7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LHtcbiAgICAgICAgICAgICAgICAgICAgIHN0YXJ0OiAwLFxuICAgICAgICAgICAgICAgICAgICAgZW5kOiAwXG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA1XG4gICAgICAgIH0sIHtcbiAgICAgICAgICAgIHN0YXJ0OiA0LFxuICAgICAgICAgICAgZW5kOiA3XG4gICAgICAgIH1dLFxuICAgIH0sIHtcbiAgICAgICAgejogJ+S4iicsXG4gICAgICAgIGI6ICfjh48g8KCDjScsXG4gICAgICAgIHpiUG9zczogW3tcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiAxXG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDEsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNCxcbiAgICAgICAgICAgIGVuZDogN1xuICAgICAgICB9XSxcbiAgICB9LCB7XG4gICAgICAgIHo6ICfkuIonLFxuICAgICAgICBiOiAn44ePIPCgg4onLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5LiKJyxcbiAgICAgICAgYjogJ+OHjyDkuoUnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5LiKJyxcbiAgICAgICAgYjogJ+OHjyDkuZonLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfSwge1xuICAgICAgICB6OiAn5LiKJyxcbiAgICAgICAgYjogJ+OHjyDkuKgnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMSxcbiAgICAgICAgICAgIGVuZDogMVxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAxLFxuICAgICAgICAgICAgZW5kOiA0XG4gICAgICAgIH0se1xuICAgICAgICAgICAgICAgICAgICAgc3RhcnQ6IDAsXG4gICAgICAgICAgICAgICAgICAgICBlbmQ6IDBcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDRcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDVcbiAgICAgICAgfSwge1xuICAgICAgICAgICAgc3RhcnQ6IDQsXG4gICAgICAgICAgICBlbmQ6IDdcbiAgICAgICAgfV0sXG4gICAgfV0sXG5cbn0sIHtcbiAgICBpZDogXCLkuJRcIixcbiAgICBuYW1lOiBcIuS4lFwiLFxuICAgIHB5OiBcInFpxJtcIixcbiAgICBleHBsYWluOiBcIuiAjOS4lOOAgeW5tuS4lFwiLFxuICAgIGJpQ291bnQ6IDUsXG4gICAgbWFrZUxpc3Q6IFt7XG4gICAgICAgIHo6ICfkuIonLFxuICAgICAgICBiOiAn8KCDjSDkuIAnLFxuICAgICAgICB6YlBvc3M6IFt7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogNlxuICAgICAgICB9LHtcbiAgICAgICAgICAgIHN0YXJ0OiAyLFxuICAgICAgICAgICAgZW5kOiA4XG4gICAgICAgIH0se1xuICAgICAgICAgICAgc3RhcnQ6IDIsXG4gICAgICAgICAgICBlbmQ6IDlcbiAgICAgICAgfSx7XG4gICAgICAgICAgICAgICAgICAgICBzdGFydDogMCxcbiAgICAgICAgICAgICAgICAgICAgIGVuZDogMFxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogMixcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogMlxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogM1xuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNVxuICAgICAgICB9LCB7XG4gICAgICAgICAgICBzdGFydDogNSxcbiAgICAgICAgICAgIGVuZDogNlxuICAgICAgICB9XSxcbiAgICB9XSxcblxufV07XG5cblxuZXhwb3J0IGZ1bmN0aW9uIHppRGlfanNvbldUKCk6IHppRGlbXSB7XG4gICAgcmV0dXJuIHppRGlKc29uV1Q7XG59XG5cbiJdfQ==