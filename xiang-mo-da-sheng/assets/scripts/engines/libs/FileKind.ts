/**
 * 文件类
 */
export namespace FileKind {
    
    /** 资源解析 */
    export enum ResParseType {
        /** 一条数据 */
        ITEM = '#',
        /** 一个字段 */
        SUB_ITEM = '&',
        SUB_ITEM2 = '_',
        /** 大段数据 */
        BIG_ITEM = '\r\n',
        /** 大段数据 */
        BIG_ITEM2 = '\n',
    }
}