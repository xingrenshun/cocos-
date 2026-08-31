import O1HD from "../../engines/gameEngine";

const {ccclass, property} = cc._decorator;

@ccclass
export default class settingBtn extends cc.Component {

    onBtnMe(){
        O1HD.getManagers().soundMgr.playSound("mainSound/anNiu");
        O1HD.getManagers().soundMgr.playVibrate();
        O1HD.getModules().uiControlModule.showFramePrefab("preload/control/gameSetting");
    }
}
