// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const { ccclass, property } = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    @property({ type: cc.Label, tooltip: "关卡Label" })
    levelLabel: cc.Label = null;

    @property({ type: cc.Node, tooltip: "left按钮Node" })
    leftBtnNode: cc.Node = null;

    @property({ type: cc.Node, tooltip: "right按钮Node" })
    rightBtnNode: cc.Node = null;
    // LIFE-CYCLE CALLBACKS:
    level: number = 1;
    // onLoad () {}
    load(newLevel: number = 0) {
        this.level = newLevel + 1;
        this.levelLabel.string = `第${this.level}关`;
    }

    leftClick(e) {
        if (this.level > 1) {
            this.level--;
            this.levelLabel.string = `第${this.level}关`;
            if (this.level == 1) {
                this.leftBtnNode.active = false;
            }
        }
    }

    rightClick(e) {
        this.level++;
        this.levelLabel.string = `第${this.level}关`;
        this.leftBtnNode.active = true;
    }

    start() {
        // 获取当前关卡
    }

    // update (dt) {}
}
