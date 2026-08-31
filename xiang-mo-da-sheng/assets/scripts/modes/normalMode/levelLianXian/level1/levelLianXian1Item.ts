import LevelLianXian_1Item from "../base/LevelLianXian_1Item";

const {ccclass, property} = cc._decorator;

@ccclass
export default class levelLianXian1Item extends LevelLianXian_1Item {

    @property({type:cc.String,displayName:"结果文本"})
    winStr:string[] = [];

    bingoAni(tag:number,index:number){
        this.level1Script.binGoAni(tag,this.winStr[index]);
    }
    
}
