// import { sys } from 'cc';
const sys = cc.sys;
const env: any = window["tt"] || window['wx'] || null;

const adUnitId = {
  interstitialAd: '1l6moa695ma73jk0jr', // 插屏广告ID
  rewardedVideoAd: 'p2qqj13j59ljdkjh1j', // 激励视频广告ID
  bannerAd: 'ifojmpqhimf59npbi3', // banner广告ID
};

// 订阅消息模板ID 最多支持传入三个 tmplId。
const tmplIds = []

const shareOption = {
  title: `一起来玩【降魔大师】吧！！！`, // 分享标题
  imageUrl: '', // 分享图片
}

let openDataContext = null;
let isLogin = false;

const setItem = sys.localStorage.setItem.bind(sys.localStorage);
const getItem = sys.localStorage.getItem.bind(sys.localStorage);
const removeItem = sys.localStorage.removeItem.bind(sys.localStorage);
const clear = sys.localStorage.clear.bind(sys.localStorage);

// 初始化抖音相关接口 自调用
function onLoad() {
  if (!env) return
  openDataContext = env.getOpenDataContext();
  env.onShareAppMessage(() => ({
    ...shareOption,
  }))
}
onLoad();

class createInterstitialAd {
  Ad: any = null;
  interClose: () => void = () => { };
  constructor() {
    if (!env) return
    setItem('oneLoginAdTime', Date.now().toString())
    this.Ad = env.createInterstitialAd({
      adUnitId: adUnitId.interstitialAd,
    });
    this.Ad.onClose(() => this.interClose?.());
    this.Ad.onError((err) => {
      console.log("插屏广告加载失败", err);
    });
  }
  setInterClose(callback: () => void) {
    this.interClose = callback;
  }
  show(callback?: () => void) {
    if (!this.Ad) return
    const lastAdTime = getItem('lastAdTime')
    const oneLoginAdTime = getItem('oneLoginAdTime')
    const now = Date.now()
    if (now - oneLoginAdTime <= 31000) return this.interClose?.()
    if (now - lastAdTime <= 61000) return this.interClose?.()
    this.Ad.load().then(() => this.Ad.show().then(() => {
      setItem('lastAdTime', Date.now().toString())
      callback && callback();
    }))
  }
  destroy() {
    if (!this.Ad) return
    this.Ad.destroy();
    this.Ad = null;
  }
}

class createBannerAd {
  Ad: any = null;
  constructor(left?: number, top?: number, width?: number) {
    if (!env) return
    this.Ad = env.createBannerAd({
      adUnitId: adUnitId.bannerAd,
      style: {
        top: top || window.innerHeight + 100,
        left: left || 0,
        width: width || window.innerWidth,
      },
      adIntervals: 30,
    });
    this.Ad.onError((err) => {
      console.log("banner广告加载失败", err);
    });
  }
  show() {
    this.hide()
    this.Ad && this.Ad.show()
  }
  hide() {
    this.Ad && this.Ad.hide();
  }
  destroy() {
    this.Ad && this.Ad.destroy();
  }
}

class createRewardedVideoAd {
  Ad: any = null;
  num: number = 0;
  callback: (isEnded: boolean) => void = null;
  constructor() {
    if (!env) return
    this.Ad = env.createRewardedVideoAd({
      adUnitId: adUnitId.rewardedVideoAd,
    });
    this.Ad.onClose(({ isEnded, count }) => {
      console.log(`激励视频广告关闭, isEnded（是否看完）: ${isEnded}, count: ${count}`);
      this.callback && this.callback(isEnded);
    });
  }
  show(callback: (isEnded: boolean) => void) {
    this.callback = callback;
    function errFun() {
      !env && callback(true);
      console.log("激励视频广告播放失败");
    }
    if (this.Ad) {
      setItem('lastAdTime', Date.now().toString())
      if (this.num == 0) {
        this.Ad.show().catch(() => errFun());
      } else {
        this.Ad.load().then(() => this.Ad.show().catch(() => {
          this.Ad.load().then(() => this.Ad.show().catch(() => errFun())).catch(() => errFun());
        })).catch(() => errFun());
      }
      this.num++;
    } else {
      errFun()
    }
  }
  destroy() {
    if (this.Ad) {
      this.Ad.destroy();
      this.Ad = null;
    }
  }
}

function setBankData(value: any) {
  function setImRankData() {
    env.setImRankData({
      dataType: 0,  // 数据类型，0表示普通排行
      value: value.toString(),  // 分数
      priority: 0,  // 优先级
      success: (res: any) => console.log(`排行榜设置成功: ${JSON.stringify(res)}`),
      fail: (res: any) => console.log(`排行榜设置失败: ${res.errMsg}`),
    });
  }
  checkLogin(() => setImRankData());
}

function checkLogin(callback?: (res: any) => void) {
  if (!env) return
  if (isLogin) return callback?.(null)
  const func = () => {
    callback?.(null)
    isLogin = true;
  }
  env.checkSession({
    success: () => func(),
    fail: () => env.login({ success: () => func(), fail: (err) => console.log("登录失败", err) }),
  })
}


function openBank({ rankTitle, suffix }: { rankTitle?: string, suffix?: string }) {
  if (!env) return
  checkLogin(() => {
    env.getImRankList({
      rankTitle: rankTitle || "击败总榜",
      suffix: suffix || "分",
      dataType: 0,
      relationType: "default",
      rankType: "month",
      success: (res: any) => console.log(`排行榜获取成功: ${JSON.stringify(res)}`),
      fail: (res: any) => console.log(`排行榜获取失败: ${res.errMsg}`),
    });
  })
}

function Toast(msg: string) {
  if (!env) return
  env.showToast({
    title: msg,
    icon: 'none',
  })
}

function Model(msg: string) {
  if (!env) return
  env.showModal({
    title: '温馨提示',
    content: msg,
    showCancel: false,
  })
}

function postMessage(unit?: string, value?: string) {
  checkLogin(() => {
    openDataContext && openDataContext.postMessage({
      type: value || 'viewport',
      unit: unit || '分', // 单位
    })
  });
}

function openScene() {
  if (!env) return
  env.navigateToScene({
    scene: 'sidebar'
  })
}

function shareAppMessage(callback?: (isEnded: boolean) => void, option?: any) {
  if (!env) return
  env.shareAppMessage({
    ...(option || shareOption),
    success: (res: any) => {
      console.log(`分享成功: ${JSON.stringify(res)}`);
      callback?.(true);
    },
    fail: (res: any) => {
      console.log(`分享失败: ${res.errMsg}`);
      callback?.(false);
    },
  })
}

function addShortcut() {
  if (!env) return
  env.checkShortcut({
    success: (res: any) => (!res.status.exist || res.status.needUpdate) && env.addShortcut()
  })
}


function subscribeMessage(tmplIds: string[]) {
  if (!env) return
  env.requestSubscribeMessage({
    tmplIds
  })
}

function showFavoriteGuide(type?: 'bar' | 'tip' | 'customize', position?: 'boenvom' | 'overtab') {
  if (!env) return
  env.showFavoriteGuide({
    content: '收藏游戏，更方便快捷',
    position: position || 'boenvom',
    type: type || 'tip'
  })
}

function showRevisitGuide() {
  if (!env) return
  env.showRevisitGuide()
}

export default {
  /**
   * 激励视频广告对象
   */
  rewardVideoAd: new createRewardedVideoAd(),
  /**
   * 插屏广告对象
   */
  interstitialAd: new createInterstitialAd(),
  /**
   * banner广告对象
   */
  bannerAd: new createBannerAd(),
  /**
   * 本地存储设置数据
   * @param key 键名
   * @param value 对应键名的值
   */
  setItem,
  /**
   * 从本地存储获取数据
   * @param key 键名
   * @returns 对应键名的值
   */
  getItem,
  /**
   * 从本地存储删除数据
   * @param key 键名
   */
  removeItem,
  /**
   * 清空本地存储
   */
  clear,
  /**
   * 检查登录状态
   */
  checkLogin,
  /**
   * 排行榜数据设置，设置单个数据（中文）进行排行
   */
  setBankData,
  /**
   * 发送消息到子域
   * @param value 消息类型，默认是'viewport'排行榜
   */
  postMessage,
  /**
   * 打开侧边栏
   */
  openScene,
  /**
   * 分享应用消息
   */
  shareAppMessage,
  /**
   * 添加到手机桌面快捷方式
   */
  addShortcut,
  /**
   * 抖音订阅消息 未完善
   */
  subscribeMessage,
  /**
   * 抖音收藏引导
   */
  showFavoriteGuide,
  /**
   * 调起引导用户复访的提示弹窗，目前仅抖音宿主支持。为了更好的玩家体验，建议在按钮的点击回调中使用。
   */
  showRevisitGuide,
  /**
   * 打开排行榜
   */
  openBank,
  /**
   * 提示信息
   */
  Toast,
  /**
   * 弹窗提示
   */
  Model
};