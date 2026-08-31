//友盟
declare namespace uma {
    //初始化
    export function init(options: {
        appKey: string,
        useOpenid: boolean,// default true
        autoGetOpenid: boolean,
        debug: boolean,
        uploadUserInfo: boolean// 上传用户信息，上传后可以看到有用户头像和昵称的分享信息
    });
    //提交埋点
    export function trackEvent(eventId: string, data: object | string);
}


