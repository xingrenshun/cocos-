import { ziDi } from "../managers/ziManager";


const ziDiJson: ziDi[] = [{
    id: "尤",
    name: "尤",
    py: "yóu",
    explain: "尤其",
    biCount: 4
}, {
    id: "云",
    name: "云",
    py: "yún",
    explain: "云彩、云朵、风云",
    biCount: 4
}, {
    id: "玉",
    name: "玉",
    py: "yù",
    explain: "玉佩、玉石、玉米",
    biCount: 5,
    makeList: [{
        z: '王',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }, {
        z: '王',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],
},
// {
// id: "上",
// name: "上",
// py: "shàng",
// explain: "上方、早上、跟上",
// biCount: 3,
// makeList: [{
//     z: '二',
//     b: '丨',
//     zbPoss: [{
//         start: 1,
//         end: 4
//     }, {
//         start: 1,
//         end: 5
//     }, {
//         start: 2,
//         end: 4
//     }],
// }, {
//     z: '一',
//     b: '丨 一',
//     zbPoss: [{
//         start: 1,
//         end: 4
//     }, {
//         start: 1,
//         end: 5
//     }, {
//         start: 2,
//         end: 4
//     }, {
//         start: 4,
//         end: 7
//     }, {
//         start: 1,
//         end: 7
//     }, {
//         start: 0,
//         end: 0
//     }, {
//         start: 4,
//         end: 2
//     }, {
//         start: 4,
//         end: 3
//     }, {
//         start: 4,
//         end: 5
//     }, {
//         start: 5,
//         end: 5
//     }, {
//         start: 4,
//         end: 6
//     }, {
//         start: 7,
//         end: 8
//     }, {
//         start: 7,
//         end: 9
//     }],
// }],
// },
{
    id: "立",
    name: "立",
    py: "lì",
    explain: "立正、站立、立即",
    biCount: 5
}, {
    id: "头",
    name: "头",
    py: "tóu",
    explain: "头发、头领、点头",
    biCount: 5
}, {
    id: "内",
    name: "内",
    py: "nèi",
    explain: "内容、内部、内外",
    biCount: 4
}, {
    id: "小",
    name: "小",
    py: "xiǎo",
    explain: "小学、小心、小说",
    biCount: 3
}, {
    id: "汗",
    name: "汗",
    py: "hàn",
    explain: "汗水、流汗、出汗",
    biCount: 6
}, {
    id: "江",
    name: "江",
    py: "jiāng",
    explain: "湘江、江河、江东",
    biCount: 6
}, {
    id: "囚",
    name: "囚",
    py: "qiú",
    explain: "囚车、囚犯、囚禁",
    biCount: 5
}, {
    id: "史",
    name: "史",
    py: "shǐ",
    explain: "史诗、历史、史前",
    biCount: 5
}, {
    id: "庆",
    name: "庆",
    py: "qìng",
    explain: "庆祝、欢庆、喜庆",
    biCount: 6
}, {
    id: "厌",
    name: "厌",
    py: "yàn",
    explain: "讨厌、厌恶、厌弃",
    biCount: 6
}, {
    id: "万",
    name: "万",
    py: "wàn",
    explain: "万一、万幸、万众",
    biCount: 3
}, {
    id: "么",
    name: "么",
    py: "me",
    explain: "什么、多么、那么",
    biCount: 3
}, {
    id: "勿",
    name: "勿",
    py: "wù",
    explain: "勿用、请勿、勿念",
    biCount: 4
}, {
    id: "非",
    name: "非",
    py: "fēi",
    explain: "是非、非常、非议",
    biCount: 8
}, {
    id: "兰",
    name: "兰",
    py: "lán",
    explain: "兰花、楼兰、吊兰",
    biCount: 5
}, {
    id: "了",
    name: "了",
    py: "le",
    explain: "为了、罢了、完了",
    biCount: 2
}, {
    id: "皿",
    name: "皿",
    py: "mǐn",
    explain: "器皿、皿金",
    biCount: 5
}, {
    id: "问",
    name: "问",
    py: "wèn",
    explain: "问题、问号、疑问",
    biCount: 6
}, {
    id: "乃",
    name: "乃",
    py: "nǎi",
    explain: "乃翁、何乃、乃若",
    biCount: 2
}, {
    id: "今",
    name: "今",
    py: "jīn",
    explain: "今天、如今、今年",
    biCount: 4
}, {
    id: "休",
    name: "休",
    py: "xiū",
    explain: "休息、休学、休假",
    biCount: 6
}, {
    id: "业",
    name: "业",
    py: "yè",
    explain: "作业、业绩、物业",
    biCount: 5
}, {
    id: "火",
    name: "火",
    py: "huǒ",
    explain: "火苗、火山、火光",
    biCount: 4
}, {
    id: "卜",
    name: "卜",
    py: "bǔ",
    explain: "卜卦、占卜、萝卜",
    biCount: 2
}, {
    id: "心",
    name: "心",
    py: "xīn",
    explain: "心中、放心、诚心",
    biCount: 4
}, {
    id: "弓",
    name: "弓",
    py: "gōng",
    explain: "弓箭、弹弓、挽弓",
    biCount: 3

}, {
    id: "丈",
    name: "丈",
    py: "zhàng",
    explain: "丈量、丈夫、丈人",
    biCount: 3
}, {
    id: "长",
    name: "长",
    py: "cháng",
    explain: "长度、长年、长沙",
    biCount: 4
}, {
    id: "井",
    name: "井",
    py: "jǐng",
    explain: "打井、井水、深井",
    biCount: 4
}, {
    id: "己",
    name: "己",
    py: "jǐ",
    explain: "自己、己方、知己",
    biCount: 3
}, {
    id: "已",
    name: "已",
    py: "yǐ",
    explain: "已经、已然、久已",
    biCount: 3
}, {
    id: "石",
    name: "石",
    py: "shí",
    explain: "石头、沙石、石像",
    biCount: 5
}, {
    id: "右",
    name: "右",
    py: "yòu",
    explain: "右边、右侧、右方",
    biCount: 5

}, {
    id: "牛",
    name: "牛",
    py: "niú",
    explain: "牛奶、蜗牛、牛皮",
    biCount: 5,
    makeList: [{
        z: '午',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 8
        }],
    }],
}, {
    id: "九",
    name: "九",
    py: "jiǔ",
    explain: "九州、九鼎、九霄",
    biCount: 2
}, {
    id: "从",
    name: "从",
    py: "cóng",
    explain: "从前、跟从、从此",
    biCount: 4
}, {
    id: "竞",
    name: "竞",
    py: "jìng",
    explain: "竞赛、竞争、竞技",
    biCount: 10
}, {
    id: "斤",
    name: "斤",
    py: "jīn",
    explain: "公斤、千斤、斤两",
    biCount: 4
}, {
    id: "几",
    name: "几",
    py: "jǐ",
    explain: "几何、茶几、几个",
    biCount: 3,
    makeList: [{
        z: '厂',
        b: '乚',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }, {
        z: '厂',
        b: '㇏',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }, {
        z: '厂',
        b: '𠃊',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }],

}, {
    id: "主",
    name: "主",
    py: "zhǔ",
    explain: "主人、主角、主要",
    biCount: 5,
    makeList: [{
        z: '王',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '王',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '王',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }],
}, {
    id: "和",
    name: "和",
    py: "hé",
    explain: "和气、和好、暖和",
    biCount: 8
}, {
    id: "刀",
    name: "刀",
    py: "dāo",
    explain: "刀剑、开刀、飞刀",
    biCount: 2
}, {
    id: "乌",
    name: "乌",
    py: "wū",
    explain: "乌黑、乌鸦、乌龟",
    biCount: 4
}, {
    id: "米",
    name: "米",
    py: "mǐ",
    explain: "米饭、大米、米酒",
    biCount: 6,
    makeList: [{
        z: '术',
        b: '丶',
        zbPoss: [{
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
        z: '术',
        b: '㇏',
        zbPoss: [{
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
        z: '术',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 5
        }, {
            start: 2,
            end: 5
        }],
    }],

}, {
    id: "夕",
    name: "夕",
    py: "xī",
    explain: "夕阳、朝夕、除夕",
    biCount: 3
}, {
    id: "予",
    name: "予",
    py: "yǔ",
    explain: "给予、赠予、赋予",
    biCount: 4
}, {
    id: "帅",
    name: "帅",
    py: "shuài",
    explain: "帅气、元帅、将帅",
    biCount: 5
}, {
    id: "代",
    name: "代",
    py: "dài",
    explain: "代替、代表、年代",
    biCount: 5
}, {
    id: "司",
    name: "司",
    py: "sī",
    explain: "司机、司仪、公司",
    biCount: 5
}, {
    id: "免",
    name: "免",
    py: "miǎn",
    explain: "免费、免除、避免",
    biCount: 7
}, {
    id: "龙",
    name: "龙",
    py: "lóng",
    explain: "龙舟、龙虾、龙骨",
    biCount: 5,
    makeList: [{
        z: '尤',
        b: '丿',
        zbPoss: [{
            start: 6,
            end: 8
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "申",
    name: "申",
    py: "shēn",
    explain: "申请、申报、重申",
    biCount: 5,
    makeList: [{
        z: '中',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 5
        }],
    }, {
        z: '日',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }],
    }],
}, {
    id: "去",
    name: "去",
    py: "qù",
    explain: "过去、失去、去向",
    biCount: 5,
    makeList: [{
        z: '云',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }],
    }],
}, {
    id: "丢",
    name: "丢",
    py: "diū",
    explain: "丢弃、丢失、丢脸",
    biCount: 6,
    makeList: [{
        z: '去',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 2
        }, {
            start: 3,
            end: 1
        }, {
            start: 3,
            end: 2
        }],
    }],
}, {
    id: "压",
    name: "压",
    py: "yā",
    explain: "压力、压迫、压轴",
    biCount: 6,
    makeList: [{
        z: '玉',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 7
        }, {
            start: 1,
            end: 7
        }],
    }],
}, {
    id: "止",
    name: "止",
    py: "zhǐ",
    explain: "停止、止步、阻止",
    biCount: 4,
    makeList: [{
        z: '上',
        b: '丨',
        zbPoss: [{
            start: 4,
            end: 7
        }, {
            start: 5,
            end: 8
        }, {
            start: 4,
            end: 8
        }, {
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "产",
    name: "产",
    py: "chǎn",
    explain: "生产、产出、产量",
    biCount: 6,
    makeList: [{
        z: '立',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 7
        }, {
            start: 7,
            end: 7
        }],
    }],
}, {
    id: "自",
    name: "自",
    py: "zì",
    explain: "自己、自然、独自",
    biCount: 6,
    makeList: [{
        z: '目',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '白',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 6
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],
}, {
    id: "买",
    name: "买",
    py: "mǎi",
    explain: "购买、收买、买醉",
    biCount: 6,
    makeList: [{
        z: '头',
        b: '𠃍',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 5
        }, {
            start: 1,
            end: 6
        }],
    }],
}, {
    id: "丙",
    name: "丙",
    py: "bǐng",
    explain: "丙丁、付丙",
    biCount: 5,
    makeList: [{
        z: '内',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "少",
    name: "少",
    py: "shǎo",
    explain: "少量、少年、多少",
    biCount: 4,
    makeList: [{
        z: '小',
        b: '丿',
        zbPoss: [{
            start: 5,
            end: 7
        }, {
            start: 6,
            end: 7
        }],
    }],
}, {
    id: "汪",
    name: "汪",
    py: "wāng",
    explain: "汪洋、汪然",
    biCount: 7,
    makeList: [{
        z: '江',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "因",
    name: "因",
    py: "yīn",
    explain: "因为、原因、因果",
    biCount: 6,
    makeList: [{
        z: '囚',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 6
        }],
    }],
}, {
    id: "吏",
    name: "吏",
    py: "lì",
    explain: "官吏、吏治、外吏",
    biCount: 6,
    makeList: [{
        z: '史',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "床",
    name: "床",
    py: "chuáng",
    explain: "床头、起床、病床",
    biCount: 7,
    makeList: [{
        z: '庆',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "方",
    name: "方",
    py: "fāng",
    explain: "方向、方圆、双方",
    biCount: 4,
    makeList: [{
        z: '万',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '万',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '万',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }],
}, {
    id: "四",
    name: "四",
    py: "sì",
    explain: "四季、四方、四周",
    biCount: 5,
    makeList: [{
        z: '匹',
        b: '丨',
        zbPoss: [{
            start: 3,
            end: 9
        }, {
            start: 3,
            end: 6
        }],
    }],
}, {
    id: "公",
    name: "公",
    py: "gōng",
    explain: "公平、公布、公开",
    biCount: 4,
    makeList: [{
        z: '么',
        b: '㇏',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 2,
            end: 6
        }],
    }, {
        z: '么',
        b: '丶',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 2,
            end: 6
        }],
    }],
}, {
    id: "匆",
    name: "匆",
    py: "cōng",
    explain: "匆匆、匆促",
    biCount: 5,
    makeList: [{
        z: '勿',
        b: '丶',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 8
        }],
    }, {
        z: '勿',
        b: '㇏',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 8
        }],
    }, {
        z: '勿',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 8
        }],
    }],
}, {
    id: "韭",
    name: "韭",
    py: "jiǔ",
    explain: "韭菜、韭黄、韭白",
    biCount: 9,
    makeList: [{
        z: '非',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 9
        }],
    }],
}, {
    id: "羊",
    name: "羊",
    py: "yáng",
    explain: "山羊、绵羊、羊毛",
    biCount: 6,
    makeList: [{
        z: '兰',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "子",
    name: "子",
    py: "zǐ",
    explain: "桌子、笛子、杯子",
    biCount: 3,
    makeList: [{
        z: '了',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 6
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],
}, {
    id: "血",
    name: "血",
    py: "xuè",
    explain: "血液、血迹、流血",
    biCount: 6,
    makeList: [{
        z: '皿',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 4
        }, {
            start: 2,
            end: 5
        }],
    }],
}, {
    id: "间",
    name: "间",
    py: "jiān",
    explain: "空间、房间、间隔",
    biCount: 7,
    makeList: [{
        z: '问',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "及",
    name: "及",
    py: "jí",
    explain: "及格、及时、涉及",
    biCount: 3,
    makeList: [{
        z: '乃',
        b: '㇏',
        zbPoss: [{
            start: 4,
            end: 9
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '乃',
        b: '丶',
        zbPoss: [{
            start: 4,
            end: 9
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '乃',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 9
        }, {
            start: 5,
            end: 9
        }],
    }],
}, {
    id: "令",
    name: "令",
    py: "lìng",
    explain: "命令、指令、口令",
    biCount: 5,
    makeList: [{
        z: '今',
        b: '丶',
        zbPoss: [{
            start: 8,
            end: 8
        }],
    }, {
        z: '今',
        b: '㇏',
        zbPoss: [{
            start: 8,
            end: 8
        }],
    }, {
        z: '今',
        b: '一',
        zbPoss: [{
            start: 8,
            end: 8
        }],
    }],
}, {
    id: "体",
    name: "体",
    py: "tǐ",
    explain: "身体、体积、体贴",
    biCount: 7,
    makeList: [{
        z: '休',
        b: '一',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }, {
            start: 8,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 9
        }],
    }],
}, {
    id: "亚",
    name: "亚",
    py: "yà",
    explain: "亚军、亚洲、亚麻",
    biCount: 6,
    makeList: [{
        z: '业',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "灭",
    name: "灭",
    py: "miè",
    explain: "消灭、灭火、熄灭",
    biCount: 5,
    makeList: [{
        z: '火',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "下",
    name: "下",
    py: "xià",
    explain: "下方、下去、下面",
    biCount: 3,
    makeList: [{
        z: '卜',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }],
    }],
}, {
    id: "卞",
    name: "卞",
    py: "biàn",
    explain: "卞姓",
    biCount: 4,
    makeList: [{
        z: '下',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '下',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '下',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }],
}, {
    id: "不",
    name: "不",
    py: "bù",
    explain: "不可、不行、不怕",
    biCount: 4,
    makeList: [{
        z: '下',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 4
        }, {
            start: 5,
            end: 4
        }, {
            start: 2,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "丕",
    name: "丕",
    py: "pī",
    explain: "丕平、丕显、丕大",
    biCount: 5,
    makeList: [{
        z: '不',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 9
        }, {
            start: 7,
            end: 8
        }, {
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }],
}, {
    id: "必",
    name: "必",
    py: "bì",
    explain: "必须、必然、必定",
    biCount: 5,
    makeList: [{
        z: '心',
        b: '丿',
        zbPoss: [{
            start: 5,
            end: 7
        }, {
            start: 3,
            end: 7
        }, {
            start: 2,
            end: 7
        }],
    }],
}, {
    id: "引",
    name: "引",
    py: "yǐn",
    explain: "引起、引进、吸引",
    biCount: 4,
    makeList: [{
        z: '弓',
        b: '丨',
        zbPoss: [{
            start: 3,
            end: 9
        }],
    }],
}, {
    id: "生",
    name: "生",
    py: "shēng",
    explain: "生活、生气、生病",
    biCount: 6,
    makeList: [{
        z: '牛',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 9
        }, {
            start: 8,
            end: 9
        }, {
            start: 7,
            end: 8
        }],
    }],
}, {
    id: "丸",
    name: "丸",
    py: "wán",
    explain: "药丸、丸子、弹丸",
    biCount: 3,
    makeList: [{
        z: '九',
        b: '丶',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 8
        }],
    }, {
        z: '九',
        b: '㇏',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 8
        }],
    }, {
        z: '九',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 8
        }],
    }],
}, {
    id: "丛",
    name: "丛",
    py: "cóng",
    explain: "草丛、花丛、树丛",
    biCount: 5,
    makeList: [{
        z: '从',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 9
        }],
    }],
}, {
    id: "竟",
    name: "竟",
    py: "jìng",
    explain: "竟然、毕竟、竟敢",
    biCount: 11,
    makeList: [{
        z: '竞',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "斥",
    name: "斥",
    py: "chì",
    explain: "呵斥、排斥、斥责",
    biCount: 5,
    makeList: [{
        z: '斤',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '斤',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '斤',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }],
}, {
    id: "凡",
    name: "凡",
    py: "fán",
    explain: "凡人、平凡、凡事",
    biCount: 4,
    makeList: [{
        z: '几',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '几',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '几',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "风",
    name: "风",
    py: "fēng",
    explain: "风雨、风波、狂风",
    biCount: 5,
    makeList: [{
        z: '凡',
        b: '丿',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "凤",
    name: "凤",
    py: "fèng",
    explain: "龙凤、凤凰、凤冠",
    biCount: 6,
    makeList: [{
        z: '风',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "正",
    name: "正",
    py: "zhèng",
    explain: "正确、正面、正常",
    biCount: 5,
    makeList: [{
        z: '止',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "庄",
    name: "庄",
    py: "zhuāng",
    explain: "村庄、庄稼、庄园",
    biCount: 6,
    makeList: [{
        z: '主',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 7
        }, {
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "种",
    name: "种",
    py: "zhòng",
    explain: "种树、播种、种地",
    biCount: 9,
    makeList: [{
        z: '和',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 2,
            end: 9
        }, {
            start: 3,
            end: 8
        }, {
            start: 3,
            end: 9
        }],
    }],
}, {
    id: "刃",
    name: "刃",
    py: "rèn",
    explain: "刀刃、利刃、兵刃",
    biCount: 3,
    makeList: [{
        z: '刀',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 5,
            end: 4
        }],
    }, {
        z: '刀',
        b: '㇀',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 5,
            end: 4
        }],
    }, {
        z: '刀',
        b: '丨',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 5,
            end: 4
        }],
    }],
}, {
    id: "灰",
    name: "灰",
    py: "huī",
    explain: "灰尘、灰心、烟灰",
    biCount: 6,
    makeList: [{
        z: '灭',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 7
        }],
    }, {
        z: '灭',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 7
        }],
    }],
}, {
    id: "鸟",
    name: "鸟",
    py: "niǎo",
    explain: "飞鸟、鸟类、鸟巢",
    biCount: 5,
    makeList: [{
        z: '乌',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '乌',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '乌',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "来",
    name: "来",
    py: "lái",
    explain: "过来、往来、后来",
    biCount: 7,
    makeList: [{
        z: '米',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 3
        }, {
            start: 4,
            end: 3
        }, {
            start: 4,
            end: 2
        }],
    }],
}, {
    id: "歹",
    name: "歹",
    py: "dǎi",
    explain: "歹念、歹徒、好歹",
    biCount: 4,
    makeList: [{
        z: '夕',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "矛",
    name: "矛",
    py: "máo",
    explain: "矛盾、矛头、长矛",
    biCount: 5,
    makeList: [{
        z: '予',
        b: '丿',
        zbPoss: [{
            start: 5,
            end: 4
        }, {
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "师",
    name: "师",
    py: "shī",
    explain: "老师、师长、师傅",
    biCount: 6,
    makeList: [{
        z: '帅',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "伐",
    name: "伐",
    py: "fá",
    explain: "砍伐、伐木、步伐",
    biCount: 6,
    makeList: [{
        z: '代',
        b: '丿',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 6,
            end: 5
        }, {
            start: 5,
            end: 8
        }, {
            start: 6,
            end: 8
        }],
    }],
}, {
    id: "同",
    name: "同",
    py: "tóng",
    explain: "同情、同意、同时",
    biCount: 6,
    makeList: [{
        z: '司',
        b: '丨',
        zbPoss: [{
            start: 1,
            end: 7
        }],
    }],
}, {
    id: "兔",
    name: "兔",
    py: "tù",
    explain: "兔子、白兔、兔唇",
    biCount: 8,
    makeList: [{
        z: '免',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }, {
            start: 6,
            end: 6
        }, {
            start: 6,
            end: 9
        }],
    }, {
        z: '免',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }, {
            start: 6,
            end: 6
        }, {
            start: 6,
            end: 9
        }],
    }, {
        z: '免',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }, {
            start: 6,
            end: 6
        }, {
            start: 6,
            end: 9
        }],
    }],







}, {
    id: "木",
    name: "木",
    py: "mù",
    explain: "木材、木头、木屋",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "未",
    name: "未",
    py: "wèi",
    explain: "未来、未必、未知",
    biCount: 5,
    makeList: [{
        z: '木',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 3
        }, {
            start: 4,
            end: 2
        }, {
            start: 5,
            end: 2
        }],
    }, {
        z: '夫',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 5,
            end: 8
        }],
    }, {
        z: '天',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }],
    }],
}, {
    id: "末",
    name: "末",
    py: "mò",
    explain: "期末、末尾、末日",
    biCount: 5,
    makeList: [{
        z: '木',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
        }, {
            start: 4,
            end: 3
        }],
    }],
}, {
    id: "禾",
    name: "禾",
    py: "hé",
    explain: "禾苗、锄禾、禾草",
    biCount: 5,
    makeList: [{
        z: '木',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 1
        }, {
            start: 3,
            end: 1
        }, {
            start: 3,
            end: 2
        }],
    }, {
        z: '夭',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "术",
    name: "术",
    py: "shù",
    explain: "技术、手术、艺术",
    biCount: 5,
    makeList: [{
        z: '木',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 6
        }],
    }, {
        z: '木',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 6
        }],
    }, {
        z: '木',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 6
        }],
    }, {
        z: '犬',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "本",
    name: "本",
    py: "běn",
    explain: "书本、本来、本领",
    biCount: 5,
    makeList: [{
        z: '木',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 5
        }, {
            start: 7,
            end: 5
        }, {
            start: 4,
            end: 8
        }, {
            start: 5,
            end: 8
        }, {
            start: 7,
            end: 8
        }, {
            start: 8,
            end: 5
        }, {
            start: 8,
            end: 8
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 6
        }, {
            start: 7,
            end: 6
        }, {
            start: 8,
            end: 6
        }],
    }],
}, {
    id: "札",
    name: "札",
    py: "zhá",
    explain: "札记、手札、信札",
    biCount: 5,
    makeList: [{
        z: '木',
        b: '乚',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }],

}, {
    id: "朱",
    name: "朱",
    py: "zhū",
    explain: "朱红、丹朱、朱笔",
    biCount: 6,
    makeList: [{
        z: '未',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 4
        }, {
            start: 2,
            end: 5
        }, {
            start: 5,
            end: 4
        }],
    }, {
        z: '矢',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "耒",
    name: "耒",
    py: "lěi",
    explain: "耒阳",
    biCount: 6,
    makeList: [{
        z: '未',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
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
            start: 5,
            end: 5
        }],
    }, {
        z: '末',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 3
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
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "口",
    name: "口",
    py: "kǒu",
    explain: "口才、开口、门口",
    biCount: 3
}, {
    id: "回",
    name: "回",
    py: "huí",
    explain: "回收、回家、回答",
    biCount: 6
}, {
    id: "吕",
    name: "吕",
    py: "lǚ",
    explain: "吕姓、大吕、吕宋",
    biCount: 6
}, {
    id: "品",
    name: "品",
    py: "pǐn",
    explain: "用品、作品、样品",
    biCount: 9
}, {
    id: "昌",
    name: "昌",
    py: "chāng",
    explain: "昌盛、昌隆",
    biCount: 8
}, {
    id: "吾",
    name: "吾",
    py: "wú",
    explain: "吾辈、支吾",
    biCount: 7
}, {
    id: "唱",
    name: "唱",
    py: "chàng",
    explain: "唱歌、说唱、唱片",
    biCount: 11
}, {
    id: "唔",
    name: "唔",
    py: "wú",
    explain: "咀唔、咿唔",
    biCount: 10
}, {
    id: "晶",
    name: "晶",
    py: "jīng",
    explain: "水晶、结晶、冰晶",
    biCount: 12
}, {
    id: "叱",
    name: "叱",
    py: "chì",
    explain: "叱责、怒叱、叱咤",
    biCount: 5
}, {
    id: "只",
    name: "只",
    py: "zhǐ",
    explain: "只是、只要、只好",
    biCount: 5
}, {
    id: "叭",
    name: "叭",
    py: "bā",
    explain: "喇叭",
    biCount: 5
}, {
    id: "味",
    name: "味",
    py: "wèi",
    explain: "味道、味觉、口味",
    biCount: 8
}, {
    id: "呮",
    name: "呮",
    py: "qì",
    explain: "呮查",
    biCount: 8
}, {
    id: "叴",
    name: "叴",
    py: "qiú",
    explain: "叴叴",
    biCount: 5
}, {
    id: "古",
    name: "古",
    py: "gǔ",
    explain: "古装、古代、远古",
    biCount: 5
}, {
    id: "叶",
    name: "叶",
    py: "yè",
    explain: "树叶、叶子、落叶",
    biCount: 5
}, {
    id: "吉",
    name: "吉",
    py: "jí",
    explain: "吉祥、大吉大利",
    biCount: 6
}, {
    id: "吐",
    name: "吐",
    py: "tǔ",
    explain: "吐出、谈吐、吐字",
    biCount: 6
}, {
    id: "呈",
    name: "呈",
    py: "chéng",
    explain: "呈现、呈文、辞呈",
    biCount: 7
}, {
    id: "杏",
    name: "杏",
    py: "xìng",
    explain: "杏树、杏花、杏仁",
    biCount: 7
}, {
    id: "呆",
    name: "呆",
    py: "dāi",
    explain: "呆住、发呆、呆子",
    biCount: 7
}, {
    id: "困",
    name: "困",
    py: "kùn",
    explain: "围困、困苦、困难",
    biCount: 7
}, {
    id: "枳",
    name: "枳",
    py: "zhǐ",
    explain: "枳落、枳花",
    biCount: 7
}, {
    id: "咟",
    name: "咟",
    py: "huò",
    explain: "语气词，意思是叫呼",
    biCount: 9
}, {
    id: "舌",
    name: "舌",
    py: "shé",
    explain: "舌头、口舌、饶舌",
    biCount: 6
}, {
    id: "吀",
    name: "吀",
    py: "miē",
    explain: "古同“咩”",
    biCount: 6
}, {
    id: "哆",
    name: "哆",
    py: "duō",
    explain: "哆嗦",
    biCount: 9
}, {
    id: "叽",
    name: "叽",
    py: "jī",
    explain: "叽叽喳喳",
    biCount: 5
}, {
    id: "吵",
    name: "吵",
    py: "chǎo",
    explain: "吵闹、争吵",
    biCount: 9

}, {
    id: "中",
    name: "中",
    py: "zhōng",
    explain: "中国、中央、集中",
    biCount: 4,
    makeList: [{
        z: '口',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }],
    }],
}, {
    id: "日",
    name: "日",
    py: "rì",
    explain: "昨日、日月、日常",
    biCount: 4,
    makeList: [{
        z: '口',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "尸",
    name: "尸",
    py: "shī",
    explain: "尸体、验尸",
    biCount: 4,
    makeList: [{
        z: '口',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 7
        }, {
            start: 5,
            end: 7
        }],
    }, {
        z: '口',
        b: '丨',
        zbPoss: [{
            start: 4,
            end: 7
        }, {
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "巳",
    name: "巳",
    py: "sì",
    explain: "巳时",
    biCount: 4,
    makeList: [{
        z: '口',
        b: '乚',
        zbPoss: [{
            start: 4,
            end: 6
        }, {
            start: 4,
            end: 9
        }, {
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 9
        }],
    }],

}, {
    id: "户",
    name: "户",
    py: "hù",
    explain: "窗户、户口、户外",
    biCount: 5,
    makeList: [{
        z: '尸',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '尸',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '尸',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }],
}, {
    id: "尺",
    name: "尺",
    py: "hù",
    explain: "尺子、卷尺、量尺",
    biCount: 5,
    makeList: [{
        z: '尸',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '尸',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '尸',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }],

}, {
    id: "人",
    name: "人",
    py: "rén",
    explain: "人民、人类、好人",
    biCount: 2
}, {
    id: "个",
    name: "个",
    py: "gè",
    explain: "个别、个体、这个",
    biCount: 3,
    makeList: [{
        z: '人',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "大",
    name: "大",
    py: "dà",
    explain: "大象、大树、大量",
    biCount: 3,
    makeList: [{
        z: '人',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],
}, {
    id: "天",
    name: "天",
    py: "tiān",
    explain: "天空、天气、明天",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '一',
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
        }],
    }],
}, {
    id: "矢",
    name: "矢",
    py: "shǐ",
    explain: "矢量、箭矢、矢志",
    biCount: 5,
    makeList: [{
        z: '天',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 4
        }, {
            start: 1,
            end: 4
        }],
    }],
}, {
    id: "夫",
    name: "夫",
    py: "fū",
    explain: "夫人、功夫、大夫",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 2
        }, {
            start: 5,
            end: 2
        }, {
            start: 4,
            end: 6
        }],
    }],
}, {
    id: "犬",
    name: "犬",
    py: "quǎn",
    explain: "犬吠、狼犬、军犬",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 6
        }],
    }, {
        z: '大',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 6
        }],
    }, {
        z: '大',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 6
        }],
    }],
}, {
    id: "太",
    name: "太",
    py: "tài",
    explain: "太阳、太空、太极",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }, {
            start: 8,
            end: 8
        }],
    }, {
        z: '大',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }, {
            start: 8,
            end: 8
        }],
    }, {
        z: '大',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }, {
            start: 8,
            end: 8
        }],
    }],
}, {
    id: "夬",
    name: "夬",
    py: "guài",
    explain: "夬卦",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '𠃍',
        zbPoss: [{
            start: 1,
            end: 5
        }, {
            start: 2,
            end: 5
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "夭",
    name: "夭",
    py: "yāo",
    explain: "桃之夭夭",
    biCount: 4,
    makeList: [{
        z: '大',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 2
        }],
    }],

}, {
    id: "由",
    name: "由",
    py: "yóu",
    explain: "自由、由于、缘由",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }],
    }],
}, {
    id: "甲",
    name: "甲",
    py: "jiǎ",
    explain: "盔甲、甲方、甲乙",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "田",
    name: "田",
    py: "tián",
    explain: "田野、农田、稻田",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "旧",
    name: "旧",
    py: "jiù",
    explain: "破旧、怀旧、守旧",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '丨',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 4
        }, {
            start: 4,
            end: 7
        }, {
            start: 1,
            end: 7
        }],
    }],
}, {
    id: "电",
    name: "电",
    py: "diàn",
    explain: "电线、水电、电工",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '乚',
        zbPoss: [{
            start: 2,
            end: 6
        }, {
            start: 2,
            end: 9
        }, {
            start: 2,
            end: 8
        }],
    }],
}, {
    id: "目",
    name: "目",
    py: "mù",
    explain: "眉目、目光、题目",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "旦",
    name: "旦",
    py: "dàn",
    explain: "元旦、旦夕、旦角",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 8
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
    id: "白",
    name: "白",
    py: "bái",
    explain: "白色、明白、雪白",
    biCount: 5,
    makeList: [{
        z: '日',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 5
        }],
    }],
}, {
    id: "百",
    name: "百",
    py: "bǎi",
    explain: "百万、一百、百姓",
    biCount: 6,
    makeList: [{
        z: '白',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 3
        }, {
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],
}, {
    id: "癿",
    name: "癿",
    py: "bié",
    explain: "癿姓",
    biCount: 6,
    makeList: [{
        z: '白',
        b: '乚',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }],

}, {
    id: "一",
    name: "一",
    py: "yī",
    explain: "一字千金",
    biCount: 1
}, {
    id: "二",
    name: "二",
    py: "èr",
    explain: "二月、二手、二线",
    biCount: 2,
    makeList: [{
        z: '一',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 3
        }, {
            start: 2,
            end: 3
        }, {
            start: 4,
            end: 2
        }, {
            start: 4,
            end: 3
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 7,
            end: 6
        }, {
            start: 7,
            end: 9
        }],
    }],
}, {
    id: "十",
    name: "十",
    py: "shí",
    explain: "十月、十分、十足",
    biCount: 2,
    makeList: [{
        z: '一',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 2,
            end: 5
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "厂",
    name: "厂",
    py: "chǎng",
    explain: "工厂、厂商、厂长",
    biCount: 2,
    makeList: [{
        z: '一',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 7
        }],
    }],

}, {
    id: "匕",
    name: "匕",
    py: "bǐ",
    explain: "匕首、短匕、匕刃",
    biCount: 2,
}, {
    id: "七",
    name: "七",
    py: "qī",
    explain: "七上八下",
    biCount: 2,
    makeList: [{
        z: '一',
        b: '乚',
        zbPoss: [{
            start: 2,
            end: 6
        }, {
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 8
        }, {
            start: 2,
            end: 9
        }, {
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }],
    }],
}, {
    id: "丁",
    name: "丁",
    py: "dīng",
    explain: "白丁、园丁、补丁",
    biCount: 2,
    makeList: [{
        z: '一',
        b: '亅',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "于",
    name: "于",
    py: "yú",
    explain: "于是、对于、终于",
    biCount: 3,
    makeList: [{
        z: '丁',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 6
        }],
    }, {
        z: '二',
        b: '亅',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "手",
    name: "手",
    py: "shǒu",
    explain: "高手、对手、平手",
    biCount: 4,
    makeList: [{
        z: '于',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 3
        }, {
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],
}, {
    id: "乙",
    name: "乙",
    py: "yǐ",
    explain: "乙方、乙烷",
    biCount: 2,
    makeList: [{
        z: '一',
        b: '乚',
        zbPoss: [{
            start: 6,
            end: 9
        }],
    }],

}, {
    id: "午",
    name: "午",
    py: "wǔ",
    explain: "上午、午餐、午间",
    biCount: 4,
    makeList: [{
        z: '干',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 4
        }],
    }],
}, {
    id: "开",
    name: "开",
    py: "kāi",
    explain: "开心、开会、放开",
    biCount: 4,
    makeList: [{
        z: '干',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 7
        }, {
            start: 2,
            end: 7
        }, {
            start: 5,
            end: 7
        }],
    }, {
        z: '干',
        b: '丨',
        zbPoss: [{
            start: 1,
            end: 7
        }, {
            start: 2,
            end: 7
        }, {
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "王",
    name: "王",
    py: "wáng",
    explain: "王者、君王、国王",
    biCount: 4,
    makeList: [{
        z: '干',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 9
        }],
    }, {
        z: '三',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }, {
        z: '土',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 3
        }, {
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }, {
        z: '工',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 6
        }],
    }],
}, {
    id: "丰",
    name: "丰",
    py: "fēng",
    explain: "丰收、丰富、丰碑",
    biCount: 4,
    makeList: [{
        z: '三',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }],
    }],

}, {
    id: "汨",
    name: "汨",
    py: "mì",
    explain: "汨罗",
    biCount: 7
}, {
    id: "油",
    name: "油",
    py: "yóu",
    explain: "油条、加油、奶油",
    biCount: 8,
    makeList: [{
        z: '汨',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 2,
            end: 9
        }],
    }],
}, {
    id: "泪",
    name: "泪",
    py: "lèi",
    explain: "眼泪、泪光、含泪",
    biCount: 8,
    makeList: [{
        z: '汨',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 8,
            end: 9
        }],
    }],
}, {
    id: "泊",
    name: "泊",
    py: "bó",
    explain: "湖泊、淡泊、泊车",
    biCount: 8,
    makeList: [{
        z: '汨',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }, {
            start: 3,
            end: 5
        }],
    }],

}, {
    id: "月",
    name: "月",
    py: "yuè",
    explain: "月份、岁月、月光",
    biCount: 4
}, {
    id: "用",
    name: "用",
    py: "yòng",
    explain: "用途、作用、用品",
    biCount: 5,
    makeList: [{
        z: '月',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "甩",
    name: "甩",
    py: "shuǎi",
    explain: "甩开、甩手、甩卖",
    biCount: 5,
    makeList: [{
        z: '月',
        b: '乚',
        zbPoss: [{
            start: 2,
            end: 9
        }, {
            start: 5,
            end: 9
        }, {
            start: 2,
            end: 6
        }, {
            start: 5,
            end: 6
        }],
    }],

}, {
    id: "杳",
    name: "杳",
    py: "yǎo",
    explain: "杳无音讯",
    biCount: 8,
    makeList: [{
        z: '杏',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }, {
            start: 8,
            end: 5
        }, {
            start: 8,
            end: 8
        }],
    }],
}, {
    id: "香",
    name: "香",
    py: "xiāng",
    explain: "香气、香味、熏香",
    biCount: 9,
    makeList: [{
        z: '杳',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 2
        }, {
            start: 3,
            end: 1
        }, {
            start: 3,
            end: 2
        }],
    }],
}, {
    id: "查",
    name: "查",
    py: "chá",
    explain: "查看、查找、检查",
    biCount: 9,
    makeList: [{
        z: '杳',
        b: '一',
        zbPoss: [{
            start: 7,
            end: 9
        }, {
            start: 7,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }],

}, {
    id: "兀",
    name: "兀",
    py: "wu",
    explain: "兀自、突兀",
    biCount: 3
}, {
    id: "元",
    name: "元",
    py: "yuán",
    explain: "元旦，元音、公元",
    biCount: 4,
    makeList: [{
        z: '兀',
        b: '一',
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
        }],
    }],
}, {
    id: "匹",
    name: "匹",
    py: "pǐ",
    explain: "匹配、马匹、匹敌",
    biCount: 4,
    makeList: [{
        z: '兀',
        b: '𠃊',
        zbPoss: [{
            start: 1,
            end: 9
        }, {
            start: 4,
            end: 9
        }],
    }],

}, {
    id: "三",
    name: "三",
    py: "sān",
    explain: "三楼、三山、三星",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 3
        }, {
            start: 2,
            end: 3
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 6
        }, {
            start: 4,
            end: 6
        }],
    }, {
        z: '一',
        b: '一 一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 3
        }, {
            start: 2,
            end: 3
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 6
        }, {
            start: 4,
            end: 6
        }, {
            start: 0,
            end: 0
        }, {
            start: 5,
            end: 5
        }, {
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 6
        }, {
            start: 4,
            end: 6
        }, {
            start: 8,
            end: 8
        }, {
            start: 7,
            end: 8
        }, {
            start: 8,
            end: 9
        }, {
            start: 7,
            end: 9
        }],
    }],

}, {
    id: "丘",
    name: "丘",
    py: "sān",
    explain: "丘陵、山丘、土丘",
    biCount: 5,
}, {
    id: "乒",
    name: "乒",
    py: "pīng",
    explain: "乒乓球",
    biCount: 6,
    makeList: [{
        z: '丘',
        b: '丿',
        zbPoss: [{
            start: 7,
            end: 7
        }, {
            start: 8,
            end: 7
        }, {
            start: 8,
            end: 8
        }],
    }],
}, {
    id: "乓",
    name: "乓",
    py: "pāng",
    explain: "乒乓球",
    biCount: 6,
    makeList: [{
        z: '丘',
        b: '㇏',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }, {
        z: '丘',
        b: '丶',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }, {
        z: '丘',
        b: '一',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }],

}, {
    id: "失",
    name: "失",
    py: "shī",
    explain: "丢失、失去、遗失",
    biCount: 5,
    makeList: [{
        z: '夫',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 4
        }, {
            start: 5,
            end: 4
        }, {
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "杠",
    name: "杠",
    py: "gàng",
    explain: "单杠、杠杆、抬杠",
    biCount: 7,
}, {
    id: "杆",
    name: "杆",
    py: "yǎo",
    explain: "栏杆、拉杆、旗杆",
    biCount: 7
}, {
    id: "枉",
    name: "枉",
    py: "wǎng",
    explain: "枉费、冤枉、枉法",
    biCount: 8,
    makeList: [{
        z: '杆',
        b: '一',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }, {
        z: '杠',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],

}, {
    id: "柱",
    name: "柱",
    py: "zhù",
    explain: "柱子、立柱、支柱",
    biCount: 9,
    makeList: [{
        z: '枉',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '枉',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '枉',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }],

}, {
    id: "秆",
    name: "秆",
    py: "gǎn",
    explain: "麦秆、秸秆、麻秆",
    biCount: 8,
    makeList: [{
        z: '杆',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }],
    }],
}, {
    id: "杵",
    name: "杵",
    py: "chǔ",
    explain: "杵药、舂杵、杵头",
    biCount: 8,
    makeList: [{
        z: '杆',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 5
        }],
    }, {
        z: '杆',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }],
    }],

}, {
    id: "土",
    name: "土",
    py: "tǔ",
    explain: "泥土、土地、土坡",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }],
    }, {
        z: '一',
        b: '丨 一',
        zbPoss: [{
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 7
        }, {
            start: 2,
            end: 8
        }, {
            start: 0,
            end: 0
        }, {
            start: 7,
            end: 9
        }, {
            start: 7,
            end: 8
        }],
    }],
}, {
    id: "干",
    name: "干",
    py: "gàn",
    explain: "干净、干活、能干",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    },
        // {
        // z: '一',
        // b: '一 丨',
        // zbPoss: [{
        //     start: 4,
        //     end: 5
        // }, {
        //     start: 4,
        //     end: 6
        // }, {
        //     start: 5,
        //     end: 6
        // }, {
        //     start: 5,
        //     end: 5
        // }, {
        //     start: 7,
        //     end: 8
        // }, {
        //     start: 8,
        //     end: 9
        // }, {
        //     start: 8,
        //     end: 8
        // }, {
        //     start: 7,
        //     end: 9
        // }, {
        //     start: 0,
        //     end: 0
        // }, {
        //     start: 5,
        //     end: 8
        // }],
        //     }
    ],
}, {
    id: "工",
    name: "工",
    py: "gōng",
    explain: "工匠、工作、分工",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "匚",
    name: "匚",
    py: "fāng",
    explain: "匚部",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '丨',
        zbPoss: [{
            start: 1,
            end: 7
        },{
            start: 1,
            end: 4
        },{
            start: 4,
            end: 7
        },{
            start: 4,
            end: 4
        },{
            start: 5,
            end: 5
        },{
            start: 5,
            end: 7
        }],
    }],
}, {
    id: "子",
    name: "子",
    py: "zǐ",
    explain: "桌子、笛子、杯子",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '亅',
        zbPoss: [{
            start: 6,
            end: 8
        }, {
            start: 6,
            end: 7
        }, {
            start: 3,
            end: 8
        }, {
            start: 3,
            end: 7
        }],
    }, {
        z: '二',
        b: '丨',
        zbPoss: [{
            start: 6,
            end: 8
        }, {
            start: 6,
            end: 7
        }, {
            start: 3,
            end: 8
        }, {
            start: 3,
            end: 7
        }],
    }],
}, {
    id: "亐",
    name: "亐",
    py: "yú",
    explain: "古同'于'",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '㇉',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "亍",
    name: "亍",
    py: "chù",
    explain: "",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '亅',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 7
        }],
    }],
}, {
    id: "亏",
    name: "亏",
    py: "kuī",
    explain: "亏本、吃亏、亏欠",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '㇉',
        zbPoss: [
            // {
            // start: 5,
            // end: 8
            // },
            {
                start: 8,
                end: 8
            }],
    }],
}, {
    id: "与",
    name: "与",
    py: "yǔ",
    explain: "与其、参与、与会",
    biCount: 3,
    makeList: [{
        z: '二',
        b: '㇉',
        zbPoss: [{
            start: 1,
            end: 8
        }, {
            start: 1,
            end: 9
        }],
    }],

}, {
    id: "早",
    name: "早",
    py: "zǎo",
    explain: "早晨、早上、早餐",
    biCount: 6,
    makeList: [{
        z: '旦',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "亘",
    name: "亘",
    py: "gèn",
    explain: "亘古、连亘、横亘",
    biCount: 6,
    makeList: [{
        z: '旦',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 3
        }, {
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],

}, {
    id: "戈",
    name: "戈",
    py: "gē",
    explain: "干戈、隔壁、探戈",
    biCount: 4,
}, {
    id: "戊",
    name: "戊",
    py: "wù",
    explain: "戊戌变法、戊姓",
    biCount: 5,
    makeList: [{
        z: '戈',
        b: '丿',
        zbPoss: [{
            start: 4,
            end: 7
        }],
    }],
}, {
    id: "戋",
    name: "戋",
    py: "jiān",
    explain: "戋帛、戋余",
    biCount: 5,
    makeList: [{
        z: '戈',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 2
        }, {
            start: 4,
            end: 5
        }, {
            start: 1,
            end: 2
        }],
    }],

}, {
    id: "坏",
    name: "坏",
    py: "huài",
    explain: "破坏、坏事、坏处",
    biCount: 7,
}, {
    id: "环",
    name: "环",
    py: "huán",
    explain: "环绕、环形、环保",
    biCount: 8,
    makeList: [{
        z: '坏',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }],
    }],
}, {
    id: "坯",
    name: "坯",
    py: "pī",
    explain: "毛坯、土坯、坯料",
    biCount: 8,
    makeList: [{
        z: '坏',
        b: '一',
        zbPoss: [{
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }],

}, {
    id: "五",
    name: "五",
    py: "wǔ",
    explain: "五常、五谷、五官",
    biCount: 5,
    makeList: [{
        z: '王',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }],
}, {
    id: "丑",
    name: "丑",
    py: "chǒu",
    explain: "丑陋、丑态、小丑",
    biCount: 5,
    makeList: [{
        z: '王',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 8
        }],
    }],
}, {
    id: "玍",
    name: "玍",
    py: "gǎ",
    explain: "方言，意思是调皮、怪癖",
    biCount: 5,
    makeList: [{
        z: '王',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 4
        }],
    }],
}, {
    id: "玌",
    name: "玌",
    py: "qiú",
    explain: "一种玉的名字",
    biCount: 5,
    makeList: [{
        z: '王',
        b: '乚',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }],

}, {
    id: "毛",
    name: "毛",
    py: "máo",
    explain: "羊毛、羽毛、毛发",
    biCount: 4,
    makeList: [{
        z: '三',
        b: '乚',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 9
        }],
    }],

}, {
    id: "曲",
    name: "曲",
    py: "qǔ",
    explain: "弯曲、曲折、歌曲",
    biCount: 6,
    makeList: [{
        z: '由',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }, {
            start: 2,
            end: 8
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }],

}, {
    id: "又",
    name: "又",
    py: "yòu",
    explain: "又及、又名、复又",
    biCount: 2,
}, {
    id: "叉",
    name: "叉",
    py: "chā",
    explain: "餐叉、叉车、叉子",
    biCount: 3,
    makeList: [{
        z: '又',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '又',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '又',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "刁",
    name: "刁",
    py: "diāo",
    explain: "刁滑、刁难、刁悍",
    biCount: 2,
}, {
    id: "习",
    name: "习",
    py: "xí",
    explain: "学习、复习、练习",
    biCount: 3,
    makeList: [{
        z: '刁',
        b: '丶',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }, {
        z: '刁',
        b: '㇏',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }, {
        z: '刁',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "之",
    name: "之",
    py: "zhī",
    explain: "之前、总之、反之",
    biCount: 3,
}, {
    id: "乏",
    name: "乏",
    py: "fá",
    explain: "困乏、乏力、缺乏",
    biCount: 4,
    makeList: [{
        z: '之',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 2
        }, {
            start: 3,
            end: 1
        }, {
            start: 3,
            end: 2
        }, {
            start: 2,
            end: 4
        }],
    }],

}, {
    id: "兵",
    name: "兵",
    py: "bīng",
    explain: "士兵、官兵、兵器",
    biCount: 7,
    makeList: [{
        z: '乒',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }, {
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }, {
        z: '乒',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
            end: 9
        }, {
            start: 8,
            end: 8
        }, {
            start: 8,
            end: 9
        }],
    }, {
        z: '乒',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 8
        }, {
            start: 5,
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
    id: "串",
    name: "串",
    py: "chuàn",
    explain: "串联、串通、串门",
    biCount: 7,
    makeList: [{
        z: '吕',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 8
        }],
    }],

}, {
    id: "句",
    name: "句",
    py: "jù",
    explain: "句号、句子、造句",
    biCount: 5,
}, {
    id: "旬",
    name: "旬",
    py: "xún",
    explain: "上旬、下旬、一旬",
    biCount: 6,
    makeList: [{
        z: '句',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }],
}, {
    id: "甸",
    name: "甸",
    py: "diàn",
    explain: "缅甸、沉甸甸",
    biCount: 7,
    makeList: [{
        z: '旬',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "故",
    name: "故",
    py: "gù",
    explain: "故事、故乡、故意",
    biCount: 9,
}, {
    id: "敌",
    name: "敌",
    py: "dí",
    explain: "敌人、强敌、敌军",
    biCount: 10,
    makeList: [{
        z: '故',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }],
    }],

}, {
    id: "冶",
    name: "冶",
    py: "yě",
    explain: "冶炼、陶冶",
    biCount: 7,
}, {
    id: "治",
    name: "治",
    py: "zhì",
    explain: "治疗、治病、医治",
    biCount: 8,
    makeList: [{
        z: '冶',
        b: '丶',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 2
        }, {
            start: 4,
            end: 4
        }, {
            start: 4,
            end: 5
        }, {
            start: 1,
            end: 5
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '冶',
        b: '㇏',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 2
        }, {
            start: 4,
            end: 4
        }, {
            start: 4,
            end: 5
        }, {
            start: 1,
            end: 5
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '冶',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }, {
            start: 2,
            end: 2
        }, {
            start: 4,
            end: 4
        }, {
            start: 4,
            end: 5
        }, {
            start: 1,
            end: 5
        }, {
            start: 2,
            end: 5
        }],
    }],

}, {
    id: "戎",
    name: "戎",
    py: "róng",
    explain: "戎装、戎马、从戎",
    biCount: 6,
}, {
    id: "戒",
    name: "戒",
    py: "jiè",
    explain: "戒心、警戒、戒尺",
    biCount: 7,
    makeList: [{
        z: '戎',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }],

}, {
    id: "车",
    name: "车",
    py: "chē",
    explain: "戎装、戎马、从戎",
    biCount: 4,
}, {
    id: "轧",
    name: "轧",
    py: "zhá",
    explain: "倾轧、轧机、挤轧",
    biCount: 5,
    makeList: [{
        z: '车',
        b: '乚',
        zbPoss: [{
            start: 3,
            end: 6
        }, {
            start: 3,
            end: 9
        }],
    }],

}, {
    id: "西",
    name: "西",
    py: "xī",
    explain: "广西、西瓜、巴西",
    biCount: 6,
}, {
    id: "酉",
    name: "酉",
    py: "yǒu",
    explain: "酉时、辛酉",
    biCount: 7,
    makeList: [{
        z: '西',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],

}, {
    id: "刊",
    name: "刊",
    py: "kān",
    explain: "书刊、报刊、刊物",
    biCount: 5,
}, {
    id: "刑",
    name: "刑",
    py: "xíng",
    explain: "入刑、刑法、判刑",
    biCount: 6,
    makeList: [{
        z: '刊',
        b: '丿',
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
        }],
    }, {
        z: '刊',
        b: '丨',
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
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }],

}, {
    id: "折",
    name: "折",
    py: "zhé",
    explain: "、折磨、折叠、折服",
    biCount: 7,
}, {
    id: "拆",
    name: "拆",
    py: "chāi",
    explain: "拆除、拆散、拆卸",
    biCount: 8,
    makeList: [{
        z: '折',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '折',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 9
        }],
    }, {
        z: '折',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 6
        }, {
            start: 5,
            end: 9
        }],
    }],

}, {
    id: "伯",
    name: "伯",
    py: "bó",
    explain: "伯仲、老伯、伯父",
    biCount: 7,
}, {
    id: "佰",
    name: "佰",
    py: "bǎi",
    explain: "仟佰",
    biCount: 8,
    makeList: [{
        z: '伯',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 3
        }],
    }],

}, {
    id: "李",
    name: "李",
    py: "lǐ",
    explain: "李树、李子、李姓",
    biCount: 7,
}, {
    id: "季",
    name: "季",
    py: "jì",
    explain: "四季、季节、旺季",
    biCount: 8,
    makeList: [{
        z: '李',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 2
        }],
    }],

}, {
    id: "闸",
    name: "闸",
    py: "zhá",
    explain: "闸门、跳闸、水闸",
    biCount: 8,
    makeList: [{
        z: '间',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],

}, {
    id: "注",
    name: "注",
    py: "zhù",
    explain: "注意、注目、注释",
    biCount: 8,
    makeList: [{
        z: '汪',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '汪',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }, {
        z: '汪',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }],
    }],

}, {
    id: "攻",
    name: "攻",
    py: "gōng",
    explain: "进攻、攻防、攻击",
    biCount: 7,
}, {
    id: "玫",
    name: "玫",
    py: "méi",
    explain: "玫瑰",
    biCount: 8,
    makeList: [{
        z: '攻',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }],
    }],

}, {
    id: "仿",
    name: "仿",
    py: "jiān",
    explain: "仿造、仿佛、模仿",
    biCount: 6,
}, {
    id: "彷",
    name: "彷",
    py: "páng",
    explain: "彷徨",
    biCount: 7,
    makeList: [{
        z: '仿',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 4
        }],
    }],

}, {
    id: "呢",
    name: "呢",
    py: "ne",
    explain: "句子的末尾，语气词",
    biCount: 8,
}, {
    id: "昵",
    name: "昵",
    py: "nì",
    explain: "昵称、亲昵、昵语",
    biCount: 9,
    makeList: [{
        z: '呢',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 4,
            end: 5
        }],
    }],

}, {
    id: "拔",
    name: "拔",
    py: "bá",
    explain: "拔草、拔牙、挺拔",
    biCount: 8,
}, {
    id: "拨",
    name: "拨",
    py: "bō",
    explain: "拨开、拨弄、挑拨",
    biCount: 9,
    makeList: [{
        z: '拔',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }, {
        z: '拔',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "冼",
    name: "冼",
    py: "xiǎn",
    explain: "冼姓",
    biCount: 8,
}, {
    id: "洗",
    name: "洗",
    py: "xǐ ",
    explain: "洗澡、洗衣、干洗",
    biCount: 9,
    makeList: [{
        z: '冼',
        b: '丶',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 4
        }, {
            start: 1,
            end: 5
        }],
    }, {
        z: '冼',
        b: '㇏',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 4
        }, {
            start: 1,
            end: 5
        }],
    }, {
        z: '冼',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 4
        }, {
            start: 1,
            end: 5
        }],
    }],

}, {
    id: "咋",
    name: "咋",
    py: "zǎ",
    explain: "咋了、咋舌、咋呼",
    biCount: 8,
}, {
    id: "昨",
    name: "昨",
    py: "zuó",
    explain: "昨日、昨天、昨晚",
    biCount: 9,
    makeList: [{
        z: '咋',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 4,
            end: 5
        }],
    }],

}, {
    id: "侍",
    name: "侍",
    py: "shì",
    explain: "侍卫、侍候、侍从",
    biCount: 8,
}, {
    id: "待",
    name: "待",
    py: "dài",
    explain: "等待、待人、对待",
    biCount: 9,
    makeList: [{
        z: '侍',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 4
        }],
    }],

}, {
    id: "沽",
    name: "沽",
    py: "gū",
    explain: "沽名、沽清、沽酒",
    biCount: 8,
}, {
    id: "活",
    name: "活",
    py: "huó",
    explain: "生活、活动、活口",
    biCount: 9,
    makeList: [{
        z: '沽',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 3,
            end: 2
        }],
    }],

}, {
    id: "银",
    name: "银",
    py: "yín",
    explain: "银子、金银、银钱",
    biCount: 11,
}, {
    id: "锒",
    name: "锒",
    py: "láng",
    explain: "锒铛",
    biCount: 12,
    makeList: [{
        z: '银',
        b: '丶',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '银',
        b: '㇏',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }, {
        z: '银',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }],
    }],

}, {
    id: "佯",
    name: "佯",
    py: "yáng",
    explain: "佯装、佯攻、佯言",
    biCount: 8,
}, {
    id: "徉",
    name: "徉",
    py: "yáng",
    explain: "徜徉",
    biCount: 9,
    makeList: [{
        z: '佯',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 4
        }],
    }],

}, {
    id: "坡",
    name: "坡",
    py: "pō",
    explain: "山坡、坡度、陡坡",
    biCount: 8,
}, {
    id: "玻",
    name: "玻",
    py: "bō",
    explain: "玻璃",
    biCount: 9,
    makeList: [{
        z: '坡',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }],
    }],

}, {
    id: "平",
    name: "平",
    py: "píng",
    explain: "平地、平坦、平手",
    biCount: 5,
}, {
    id: "半",
    name: "半",
    py: "bàn",
    explain: "半路、一半、半边",
    biCount: 5,

}, {
    id: "仕",
    name: "仕",
    py: "shì",
    explain: "仕途、出仕、仕官",
    biCount: 5,
}, {
    id: "任",
    name: "任",
    py: "rèn",
    explain: "任性、任何、任意",
    biCount: 6,
    makeList: [{
        z: '仕',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 3,
            end: 2
        }],
    }],

}, {
    id: "耍",
    name: "耍",
    py: "shuǎ",
    explain: "玩耍、耍弄、杂耍",
    biCount: 9,
}, {
    id: "要",
    name: "要",
    py: "yào",
    explain: "要紧、主要、不要",
    biCount: 10,
    makeList: [{
        z: '耍',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 4,
            end: 6
        }, {
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],

}, {
    id: "准",
    name: "准",
    py: "zhǔn",
    explain: "瞄准、准备、标准",
    biCount: 10,
}, {
    id: "淮",
    name: "淮",
    py: "huái",
    explain: "淮河、淮海、淮北",
    biCount: 11,
    makeList: [{
        z: '准',
        b: '丶',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 4
        }, {
            start: 1,
            end: 5
        }],
    }, {
        z: '准',
        b: '㇏',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 4
        }, {
            start: 1,
            end: 5
        }],
    }, {
        z: '准',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 2
        }, {
            start: 1,
            end: 4
        }, {
            start: 1,
            end: 5
        }],
    }],

}, {
    id: "埋",
    name: "埋",
    py: "mái",
    explain: "填埋、掩埋、埋没",
    biCount: 10,
}, {
    id: "理",
    name: "理",
    py: "lǐ",
    explain: "理由、道理、天理",
    biCount: 11,
    makeList: [{
        z: '埋',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }],
    }],

}, {
    id: "侯",
    name: "侯",
    py: "hóu",
    explain: "侯门、诸侯、王侯",
    biCount: 9,
}, {
    id: "候",
    name: "候",
    py: "hòu",
    explain: "等候、时候、问候",
    biCount: 10,
    makeList: [{
        z: '侯',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 8
        }],
    }],

}, {
    id: "苟",
    name: "苟",
    py: "gǒu",
    explain: "苟活、苟且、苟全",
    biCount: 8,
}, {
    id: "荀",
    name: "荀",
    py: "xún",
    explain: "荀草、荀子、孟荀",
    biCount: 9,
    makeList: [{
        z: '苟',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 5
        }, {
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "烂",
    name: "烂",
    py: "làn",
    explain: "破烂、灿烂、腐烂",
    biCount: 8,
}, {
    id: "烊",
    name: "烊",
    py: "yàng",
    explain: "打烊",
    biCount: 9,
    makeList: [{
        z: '烂',
        b: '丨',
        zbPoss: [{
            start: 5,
            end: 8
        }],
    }],

}, {
    id: "沁",
    name: "沁",
    py: "qìn",
    explain: "欢沁、沁人心脾",
    biCount: 7,
}, {
    id: "泌",
    name: "泌",
    py: "mì",
    explain: "分泌、泌渗、幽泌",
    biCount: 8,
    makeList: [{
        z: '沁',
        b: '丿',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 7
        }, {
            start: 5,
            end: 8
        }, {
            start: 6,
            end: 5
        }, {
            start: 6,
            end: 7
        }, {
            start: 6,
            end: 8
        }, {
            start: 3,
            end: 5
        }, {
            start: 3,
            end: 7
        }, {
            start: 3,
            end: 8
        }],
    }],

}, {
    id: "吴",
    name: "吴",
    py: "wú",
    explain: "东吴、吴国、吴语",
    biCount: 7,
}, {
    id: "昊",
    name: "昊",
    py: "hào",
    explain: "昊天、太昊",
    biCount: 8,
    makeList: [{
        z: '吴',
        b: '一',
        zbPoss: [{
            start: 2,
            end: 2
        }, {
            start: 2,
            end: 5
        }, {
            start: 5,
            end: 2
        }],
    }],

}, {
    id: "棵",
    name: "棵",
    py: "kē",
    explain: "一棵树",
    biCount: 12,
}, {
    id: "稞",
    name: "稞",
    py: "kē",
    explain: "青稞、稞麦",
    biCount: 13,
    makeList: [{
        z: '棵',
        b: '丿',
        zbPoss: [{
            start: 2,
            end: 1
        }],
    }],

}, {
    id: "洒",
    name: "洒",
    py: "sǎ",
    explain: "洒水、泼洒、洒脱",
    biCount: 9,
}, {
    id: "酒",
    name: "酒",
    py: "jiǔ",
    explain: "啤酒、酒精、白酒",
    biCount: 10,
    makeList: [{
        z: '洒',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }, {
            start: 5,
            end: 6
        }],
    }],

}, {
    id: "呜",
    name: "呜",
    py: "wū",
    explain: "呜呼",
    biCount: 7,
}, {
    id: "鸣",
    name: "鸣",
    py: "míng",
    explain: "打鸣、鸣叫、轰鸣",
    biCount: 8,
    makeList: [{
        z: '呜',
        b: '丶',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '呜',
        b: '㇏',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }, {
        z: '呜',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "动",
    name: "动",
    py: "dòng",
    explain: "运动、动力、活动",
    biCount: 6,
}, {
    id: "劫",
    name: "劫",
    py: "jié",
    explain: "洗劫、抢劫、劫持",
    biCount: 7,
    makeList: [{
        z: '动',
        b: '丨',
        zbPoss: [{
            start: 2,
            end: 4
        }, {
            start: 2,
            end: 5
        }],
    }],

}, {
    id: "响",
    name: "响",
    py: "xiǎng",
    explain: "影响、响声、音响",
    biCount: 9,
}, {
    id: "晌",
    name: "晌",
    py: "shǎng",
    explain: "晌午、半晌",
    biCount: 10,
    makeList: [{
        z: '响',
        b: '一',
        zbPoss: [{
            start: 4,
            end: 4
        }, {
            start: 4,
            end: 5
        }],
    }],

}, {
    id: "倘",
    name: "倘",
    py: "tǎng",
    explain: "倘若、倘使、倘如",
    biCount: 10,
}, {
    id: "徜",
    name: "徜",
    py: "cháng",
    explain: "徜徉",
    biCount: 11,
    makeList: [{
        z: '倘',
        b: '丿',
        zbPoss: [{
            start: 1,
            end: 1
        }, {
            start: 1,
            end: 4
        }, {
            start: 2,
            end: 1
        }, {
            start: 2,
            end: 4
        }],
    }],

}, {
    id: "坤",
    name: "坤",
    py: "kūn",
    explain: "乾坤、坤角、坤伶",
    biCount: 8,
}, {
    id: "珅",
    name: "珅",
    py: "shēn",
    explain: "和珅（人名）",
    biCount: 9,
    makeList: [{
        z: '坤',
        b: '一',
        zbPoss: [{
            start: 1,
            end: 2
        }],
    }],

}, {
    id: "茶",
    name: "茶",
    py: "kūn",
    explain: "茶叶、红茶、茶壶",
    biCount: 9,
}, {
    id: "荼",
    name: "荼",
    py: "tú",
    explain: "荼毒、荼炭",
    biCount: 10,
    makeList: [{
        z: '茶',
        b: '一',
        zbPoss: [{
            start: 5,
            end: 5
        }],
    }],

}, {
    id: "千",
    name: "千",
    py: "qiān",
    explain: "千万、上千",
    biCount: 3,
}, {
    id: "住",
    name: "住",
    py: "zhù",
    explain: "住宅、住房、居住",
    biCount: 7,
}, {
    id: "往",
    name: "往",
    py: "wǎng",
    explain: "往来、往返、向往",
    biCount: 7,
}, {
    id: "见",
    name: "见",
    py: "jiàn",
    explain: "看见、见识、见面",
    biCount: 4,
}, {
    id: "贝",
    name: "贝",
    py: "bèi",
    explain: "宝贝、贝壳、分贝",
    biCount: 4,
}, {
    id: "幸",
    name: "幸",
    py: "xìng",
    explain: "幸运、有幸、荣幸",
    biCount: 8,
}, {
    id: "辛",
    name: "辛",
    py: "xīn",
    explain: "辛苦、艰辛、辛劳",
    biCount: 7,
}, {
    id: "闺",
    name: "闺",
    py: "guī",
    explain: "闺蜜、闺房、闺女",
    biCount: 9,
}, {
    id: "闰",
    name: "闰",
    py: "rùn",
    explain: "闰年、闰月",
    biCount: 7,
}, {
    id: "晴",
    name: "晴",
    py: "qíng",
    explain: "晴天、晴朗、放晴",
    biCount: 12,
}, {
    id: "睛",
    name: "睛",
    py: "jīng",
    explain: "眼睛、点睛、定睛",
    biCount: 13,
}, {
    id: "春",
    name: "春",
    py: "chūn",
    explain: "春天、春风、春季",
    biCount: 9,
}, {
    id: "舂",
    name: "舂",
    py: "chōng",
    explain: "舂杵、宿舂、舂击",
    biCount: 11,
}, {
    id: "驰",
    name: "驰",
    py: "chí",
    explain: "奔驰、飞驰、驰骋",
    biCount: 6,
}, {
    id: "弛",
    name: "弛",
    py: "chí",
    explain: "松弛、废弛、弛缓",
    biCount: 6,
}, {
    id: "戌",
    name: "戌",
    py: "xū",
    explain: "戊戌、戌时",
    biCount: 6,
}, {
    id: "戍",
    name: "戍",
    py: "shù",
    explain: "戍边、戍卫、戍守",
    biCount: 6,
}, {
    id: "菌",
    name: "菌",
    py: "jūn",
    explain: "细菌、杀菌、霉菌",
    biCount: 11,
}, {
    id: "茵",
    name: "茵",
    py: "yīn",
    explain: "绿茵、如茵",
    biCount: 9,
}, {
    id: "羸",
    name: "羸",
    py: "léi",
    explain: "羸弱、孤羸、羸色",
    biCount: 19,
}, {
    id: "嬴",
    name: "嬴",
    py: "yíng",
    explain: "嬴政（人名）",
    biCount: 16,
}, {
    id: "赢",
    name: "赢",
    py: "yíng",
    explain: "输赢、赢利、赢得",
    biCount: 17,
}, {
    id: "国",
    name: "国",
    py: "guó",
    explain: "中国、国家、国旗",
    biCount: 8,
}, {
    id: "圆",
    name: "圆",
    py: "yuán",
    explain: "圆形、圆润、圆环",
    biCount: 10,
}, {
    id: "彩",
    name: "彩",
    py: "cǎi",
    explain: "彩色、云彩、彩虹",
    biCount: 11,
}, {
    id: "烟",
    name: "烟",
    py: "yān",
    explain: "烟尘、烟灰、烟雾",
    biCount: 10,
}, {
    id: "帜",
    name: "帜",
    py: "zhì",
    explain: "旗帜、易帜",
    biCount: 8,
}, {
    id: "娟",
    name: "娟",
    py: "juān",
    explain: "娟秀、婵娟",
    biCount: 10,
}, {
    id: "芙",
    name: "芙",
    py: "fú",
    explain: "芙蓉、芙蕖",
    biCount: 7,
}, {
    id: "委",
    name: "委",
    py: "wěi",
    explain: "委员、委托、委屈",
    biCount: 7,
}, {
    id: "着",
    name: "着",
    py: "zhe",
    explain: "看着、着急、沉着",
    biCount: 11,
}, {
    id: "歧",
    name: "歧",
    py: "qí",
    explain: "分歧、歧途、歧视",
    biCount: 8,
}, {
    id: "屡",
    name: "屡",
    py: "lǚ",
    explain: "屡屡、屡次",
    biCount: 12,
}, {
    id: "击",
    name: "击",
    py: "jī",
    explain: "攻击、击打、击败",
    biCount: 5,
}, {
    id: "存",
    name: "存",
    py: "cún",
    explain: "保存、存储、生存",
    biCount: 6,
}, {
    id: "诠",
    name: "诠",
    py: "quán",
    explain: "诠释、诠注、诠旨",
    biCount: 8,
}, {
    id: "禹",
    name: "禹",
    py: "yǔ",
    explain: "舜禹、禹鼎、大禹",
    biCount: 9,
}, {
    id: "韩",
    name: "韩",
    py: "hán",
    explain: "韩风、识韩、韩姓",
    biCount: 12,
}, {
    id: "姜",
    name: "姜",
    py: "jiāng",
    explain: "生姜、姜汤、姜黄",
    biCount: 9,
}, {
    id: "鼓",
    name: "鼓",
    py: "gǔ",
    explain: "鼓舞、鼓励、打鼓",
    biCount: 13,
}, {
    id: "姨",
    name: "姨",
    py: "yí",
    explain: "阿姨、姨妈、姨丈",
    biCount: 9,
}, {
    id: "明",
    name: "明",
    py: "míng",
    explain: "明天、明亮、明白",
    biCount: 8,
}, {
    id: "强",
    name: "强",
    py: "qiáng",
    explain: "强大、强壮、坚强",
    biCount: 12,
}, {
    id: "欢",
    name: "欢",
    py: "huān",
    explain: "欢乐、欢迎、欢庆",
    biCount: 6,
}, {
    id: "花",
    name: "花",
    py: "huā",
    explain: "花草、花朵、花瓣",
    biCount: 7,
}, {
    id: "把",
    name: "把",
    py: "bǎ",
    explain: "扫把、握把、把手",
    biCount: 7,
}, {
    id: "楚",
    name: "楚",
    py: "chǔ",
    explain: "楚国、楚辞、苦楚",
    biCount: 13,
}, {
    id: "船",
    name: "船",
    py: "chuán",
    explain: "船舱、乘船、上船",
    biCount: 11,
}, {
    id: "给",
    name: "给",
    py: "gěi",
    explain: "送给、交给、分给",
    biCount: 9,
}, {
    id: "参",
    name: "参",
    py: "cān",
    explain: "参加、参与、参观",
    biCount: 8,
}, {
    id: "厚",
    name: "厚",
    py: "hòu",
    explain: "丰厚、厚度、厚道",
    biCount: 8,
}, {
    id: "单",
    name: "单",
    py: "dān",
    explain: "落单、孤单、单独",
    biCount: 8,


}, {
    id: "垚",
    name: "垚",
    py: "yáo",
    explain: "形容山高，多用于人名",
    biCount: 9,
}, {
    id: "壵",
    name: "壵",
    py: "zhuàng",
    explain: "「壮」的繁体字",
    biCount: 9,
}, {
    id: "姫",
    name: "姫",
    py: "zhěn",
    explain: "谨慎的意思，右边是「臣」字",
    biCount: 9,
}, {
    id: "姬",
    name: "姬",
    py: "jī",
    explain: "多用于姓氏",
    biCount: 10,
}, {
    id: "釆",
    name: "釆",
    py: "biàn",
    explain: "「辨」的古字",
    biCount: 7,
}, {
    id: "采",
    name: "采",
    py: "cǎi",
    explain: "摘取的意思",
    biCount: 8,
}, {
    id: "壶",
    name: "壶",
    py: "hú",
    explain: "茶壶、酒壶",
    biCount: 10,
}, {
    id: "壸",
    name: "壸",
    py: "kǔn",
    explain: "指古代宫中的道路",
    biCount: 11,
}, {
    id: "入",
    name: "入",
    py: "rù",
    explain: "进入、入门、量入为出",
    biCount: 2,
}, {
    id: "凉",
    name: "凉",
    py: "liáng",
    explain: "凉水、冰凉",
    biCount: 10,
}, {
    id: "谅",
    name: "谅",
    py: "liàng",
    explain: "谅解、原谅",
    biCount: 10,
}, {
    id: "士",
    name: "士",
    py: "shì",
    explain: "士兵、壮士、身先士卒",
    biCount: 3,
}, {
    id: "孑",
    name: "孑",
    py: "jié",
    explain: "孑孓",
    biCount: 3,
}, {
    id: "孓",
    name: "孓",
    py: "jué",
    explain: "孑孓",
    biCount: 3,
}, {
    id: "币",
    name: "币",
    py: "bì",
    explain: "货币，币种",
    biCount: 4,
}, {
    id: "帀",
    name: "帀",
    py: "zā",
    explain: "同匝，指环绕一周",
    biCount: 4,
}, {
    id: "汆",
    name: "汆",
    py: "cuān",
    explain: "一种烹饪方法",
    biCount: 4,
}, {
    id: "氽",
    name: "氽",
    py: "tǔn",
    explain: "意思是漂浮",
    biCount: 4,
}, {
    id: "胄",
    name: "胄",
    py: "zhòu",
    explain: "意思是后裔",
    biCount: 9,
}, {
    id: "冑",
    name: "冑",
    py: "zhòu",
    explain: "意思是头盔.",
    biCount: 9,
}, {
    id: "妹",
    name: "妹",
    py: "mèi",
    explain: "妹妹、表妹",
    biCount: 8,
}, {
    id: "妺",
    name: "妺",
    py: "mò",
    explain: "用于人名。",
    biCount: 8,

}, {
    id: "你",
    name: "你",
    py: "nǐ",
    explain: "你好、迷你、你们",
    biCount: 7,
}, {
    id: "他",
    name: "他",
    py: "nǐ",
    explain: "其他、他乡、他人",
    biCount: 5,
}, {
    id: "林",
    name: "林",
    py: "lín",
    explain: "林地、树林、丛林",
    biCount: 8,
}, {
    id: "证",
    name: "证",
    py: "zhèng",
    explain: "证据、证明、铁证",
    biCount: 7,
}, {
    id: "秋",
    name: "秋",
    py: "qiū",
    explain: "秋天、金秋、秋风",
    biCount: 9,
}, {
    id: "陈",
    name: "陈",
    py: "chén",
    explain: "陈旧、陈年、陈列",
    biCount: 7,
}, {
    id: "晒",
    name: "晒",
    py: "shài",
    explain: "晒干、晾晒、暴晒",
    biCount: 10,
}, {
    id: "摇",
    name: "摇",
    py: "yáo",
    explain: "摇摆、飘摇、摇篮",
    biCount: 13,
}, {
    id: "遥",
    name: "遥",
    py: "yáo",
    explain: "遥远、路遥、遥望",
    biCount: 13,
}, {
    id: "笛",
    name: "笛",
    py: "dí",
    explain: "汽笛、鸣笛、笛子",
    biCount: 11,
}, {
    id: "越",
    name: "越",
    py: "yuè",
    explain: "越过、越野、跨越",
    biCount: 12,
}, {
    id: "秒",
    name: "秒",
    py: "miǎo",
    explain: "分秒、秒表、读秒",
    biCount: 9,
}, {
    id: "拉",
    name: "拉",
    py: "lā",
    explain: "拉扯、拉面、拖拉",
    biCount: 8,
}, {
    id: "琼",
    name: "琼",
    py: "qióng",
    explain: "琼海、琼浆",
    biCount: 12,
}, {
    id: "语",
    name: "语",
    py: "yǔ",
    explain: "语言、语气、语文",
    biCount: 9,
}, {
    id: "奕",
    name: "奕",
    py: "yì",
    explain: "神采奕奕",
    biCount: 9,
}, {
    id: "刮",
    name: "刮",
    py: "guā",
    explain: "刮风、刮目、搜刮",
    biCount: 9,
}, {
    id: "悄",
    name: "悄",
    py: "qiāo",
    explain: "悄悄、悄声、悄然",
    biCount: 10,
}, {
    id: "样",
    name: "样",
    py: "yàng",
    explain: "样子、模样、照样",
    biCount: 10,
}, {
    id: "惜",
    name: "惜",
    py: "xī",
    explain: "可惜、珍惜、惜别",
    biCount: 11,
}, {
    id: "持",
    name: "持",
    py: "chí",
    explain: "保持、维持、持有",
    biCount: 9,
}, {
    id: "鹅",
    name: "鹅",
    py: "é",
    explain: "鹅毛、天鹅、企鹅",
    biCount: 12,
}, {
    id: "幕",
    name: "幕",
    py: "mù",
    explain: "帷幕、幕布、幕后",
    biCount: 13,
}, {
    id: "投",
    name: "投",
    py: "tóu",
    explain: "投掷、投降、投入",
    biCount: 7,
}, {
    id: "醉",
    name: "醉",
    py: "zuì",
    explain: "醉酒、喝醉、陶醉",
    biCount: 15,
}, {
    id: "论",
    name: "论",
    py: "lùn",
    explain: "讨论、谈论、无论",
    biCount: 6,
}, {
    id: "谦",
    name: "谦",
    py: "qiān",
    explain: "谦虚、谦让、谦逊",
    biCount: 12,
}, {
    id: "破",
    name: "破",
    py: "pò",
    explain: "打破、破烂、破坏",
    biCount: 10,
}, {
    id: "辩",
    name: "辩",
    py: "biàn",
    explain: "辩论、争辩、辩解",
    biCount: 16,
}, {
    id: "捡",
    name: "捡",
    py: "jiǎn",
    explain: "捡漏、捡起、捡货",
    biCount: 10,
}, {
    id: "卷",
    name: "卷",
    py: "juǎn",
    explain: "卷尺、席卷、卷烟",
    biCount: 8,
}, {
    id: "署",
    name: "署",
    py: "shǔ",
    explain: "部署、签署、署名",
    biCount: 13,
}, {
    id: "烧",
    name: "烧",
    py: "shāo",
    explain: "烧水、燃烧、烧毁",
    biCount: 10,
}, {
    id: "椅",
    name: "椅",
    py: "yǐ",
    explain: "桌椅、椅子、木椅",
    biCount: 12,
}, {
    id: "雾",
    name: "雾",
    py: "wù",
    explain: "烟雾、雾气、雾霭",
    biCount: 13,
}, {
    id: "盲",
    name: "盲",
    py: "máng",
    explain: "盲人、眼盲、脸盲",
    biCount: 8,

}];

export function ziDi_json(): ziDi[] {
    return ziDiJson;
}