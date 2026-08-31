const { ccclass, property } = cc._decorator;
import douyin from './douyin'
import O1HD from './engines/gameEngine';

@ccclass
export default class NewClass extends cc.Component {

    @property(cc.Node)
    Modal: cc.Node = null
    start() {

    }
    // 关闭弹窗
    closeModal() {
        this.Modal.active = false
    }

    // 打开弹窗
    openModal() {
        this.Modal.active = true
    }
    // 打开排行榜
    openBankModal() {
        // 发生排行榜打开消息
        // douyin.postMessage()
        // this.openModal()
        // 获取通关数量
        douyin.setBankData(O1HD.getManagers().peopleArcheryManager.getData().curInfinityLevel)
        douyin.openBank({ rankTitle: "通关总榜", suffix: "关" })
    }
    // 打开侧边栏
    openScene() {
        douyin.openScene()
    }
    share(){
        douyin.shareAppMessage()
    }

    // update (dt) {}
}