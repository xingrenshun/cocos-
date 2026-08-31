export interface GHpNormData {
    code: number;
    msg: string;
    data: object;
}

//获取本地信息
export interface GHpLocalPropertyInfo {
    //IP地址
    clientIp: string;
    //所在省份
    province: string;
    //所在城市
    city: string;
}