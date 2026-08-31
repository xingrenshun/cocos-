import { ziDi } from "../managers/ziManager";


const ziDiJsonWT: ziDi[] = [{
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
        },{
            start: 1,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 1,
            end: 7
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 1,
            end: 3
        },{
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
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 7,
            end: 4
        },{
            start: 4,
            end: 4
        }],
    },{
        z: '东',
        b: '㇏ ㇀',
        zbPoss: [{
            start: 1,
            end: 1
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 7,
            end: 4
        },{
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
        },{
            start: 1,
            end: 2
        },{
            start: 2,
            end: 2
        },{
                     start: 0,
                     end: 0
        },{
            start: 3,
            end: 3
        },{
            start: 3,
            end: 2
        },{
            start: 2,
            end: 2
        }],
    },{
        z: '字',
        b: '㇏ 丿',
        zbPoss: [{
            start: 1,
            end: 1
        },{
            start: 1,
            end: 2
        },{
            start: 2,
            end: 2
        },{
                     start: 0,
                     end: 0
        },{
            start: 3,
            end: 3
        },{
            start: 3,
            end: 2
        },{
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
        },{
            start: 1,
            end: 7
        },{
            start: 4,
            end: 4
        },{
            start: 4,
            end: 7
        },{
                     start: 0,
                     end: 0
        },{
            start: 4,
            end: 4
        },{
            start: 4,
            end: 5
        },{
            start: 4,
            end: 7
        }],
    },{
        z: '欠',
        b: '𠃍 ㇏',
        zbPoss: [{
            start: 1,
            end: 4
        },{
            start: 1,
            end: 7
        },{
            start: 4,
            end: 4
        },{
            start: 4,
            end: 7
        },{
                     start: 0,
                     end: 0
        },{
            start: 4,
            end: 4
        },{
            start: 4,
            end: 5
        },{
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
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 7,
            end: 4
        },{
            start: 7,
            end: 5
        },{
            start: 4,
            end: 4
        }],
    },{
        z: '欠',
        b: '㇏ ㇀',
        zbPoss: [{
            start: 1,
            end: 1
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 7,
            end: 4
        },{
            start: 7,
            end: 5
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 8
        },{
                     start: 0,
                     end: 0
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 6
        },{
            start: 5,
            end: 8
        }],
    },{
        z: '门',
        b: '丿 ㇏',
        zbPoss: [{
            start: 5,
            end: 4
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 8
        },{
                     start: 0,
                     end: 0
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 6
        },{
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
        },{
            start: 2,
            end: 4
        },{
                     start: 0,
                     end: 0
        }, {
            start: 2,
            end: 3
        }, {
            start: 2,
            end: 6
        }],
    },{
        z: '云',
        b: '丿 ㇏',
        zbPoss: [{
            start: 2,
            end: 1
        },{
            start: 2,
            end: 4
        },{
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
        },{
            start: 3,
            end: 1
        },{
            start: 3,
            end: 2
        },{
            start: 2,
            end: 2
        },{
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
        },{
            start: 3,
            end: 1
        },{
            start: 3,
            end: 2
        },{
            start: 2,
            end: 2
        },{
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
        },{
            start: 7,
            end: 9
        },{
            start: 8,
            end: 9
        },{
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
        },{
                     start: 0,
                     end: 0
        }, {
            start: 7,
            end: 8
        },{
            start: 7,
            end: 9
        },{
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
        },{
            start: 2,
            end: 2
        },{
            start: 2,
            end: 3
        },{
            start: 1,
            end: 3
        },{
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
        },{
                     start: 0,
                     end: 0
        }, {
            start: 1,
            end: 2
        },{
            start: 2,
            end: 2
        },{
            start: 2,
            end: 3
        },{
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
        },{
            start: 2,
            end: 3
        },{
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
    },{
        z: '儿',
        b: '𠃊 ㇏',
        zbPoss: [{
            start: 2,
            end: 2
        },{
            start: 2,
            end: 3
        },{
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
        },{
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
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 7,
            end: 4
        },{
            start: 4,
            end: 4
        }],
    },{
        z: '中',
        b: '㇏ ㇀',
        zbPoss: [{
            start: 1,
            end: 1
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 4
        },{
                     start: 0,
                     end: 0
        },{
            start: 7,
            end: 4
        },{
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
        },{
            start: 3,
            end: 3
        },{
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
        },{
            start: 1,
            end: 3
        },{
            start: 4,
            end: 2
        },{
            start: 4,
            end: 3
        },{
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
        },{
                     start: 0,
                     end: 0
        }, {
            start: 1,
            end: 2
        },{
            start: 1,
            end: 3
        },{
            start: 4,
            end: 2
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 3
        },{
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
        },{
            start: 1,
            end: 3
        },{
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
        },{
            start: 1,
            end: 3
        },{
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
        },{
            start: 1,
            end: 3
        },{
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
        },{
            start: 4,
            end: 7
        },{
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
        },{
            start: 4,
            end: 7
        },{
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
        },{
            start: 1,
            end: 5
        },{
            start: 2,
            end: 5
        },{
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
        },{
            start: 5,
            end: 8
        },{
                     start: 0,
                     end: 0
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 5
        },{
            start: 2,
            end: 5
        }],
    }, {
        z: '力',
        b: '㇏ ㇏',
        zbPoss: [{
            start: 1,
            end: 2
        },{
            start: 1,
            end: 5
        },{
            start: 2,
            end: 5
        },{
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
        },{
            start: 5,
            end: 8
        },{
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
        },{
            start: 1,
            end: 5
        },{
            start: 2,
            end: 5
        },{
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
        },{
            start: 5,
            end: 8
        },{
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
        },{
            start: 4,
            end: 7
        },{
            start: 5,
            end: 4
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 7
        },{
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
        },{
            start: 4,
            end: 7
        },{
            start: 5,
            end: 4
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 7
        },{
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
        },{
            start: 5,
            end: 8
        },{
            start: 8,
            end: 7
        },{
            start: 8,
            end: 8
        },{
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
        },{
            start: 5,
            end: 8
        },{
            start: 8,
            end: 7
        },{
            start: 8,
            end: 8
        },{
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
        },{
            start: 1,
            end: 2
        },{
            start: 1,
            end: 4
        },{
            start: 2,
            end: 5
        },{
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
        },{
            start: 1,
            end: 2
        },{
            start: 1,
            end: 4
        },{
            start: 2,
            end: 5
        },{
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
        },{
            start: 5,
            end: 8
        },{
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
        },{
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
        },{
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
        },{
            start: 2,
            end: 2
        },{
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
        },{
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
        },{
            start: 6,
            end: 6
        },{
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
        },{
            start: 2,
            end: 2
        },{
            start: 1,
            end: 3
        },{
            start: 2,
            end: 3
        },{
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
        },{
                     start: 0,
                     end: 0
        }, {
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    },{
        z: '上',
        b: '丨 ㇏',
        zbPoss: [{
            start: 8,
            end: 8
        },{
                     start: 0,
                     end: 0
        }, {
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    },{
        z: '上',
        b: '丨 一',
        zbPoss: [{
            start: 8,
            end: 8
        },{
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
        },{
            start: 2,
            end: 3
        },{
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
        },{
            start: 3,
            end: 2
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 1,
            end: 4
        },{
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
        },{
            start: 2,
            end: 8
        },{
            start: 2,
            end: 9
        },{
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


export function ziDi_jsonWT(): ziDi[] {
    return ziDiJsonWT;
}

