// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import O1HD, { managers } from "../../../engines/gameEngine";
import NormalLevelBase from "../../../Game/Base/LevelBase";
import { PAGE } from "../../../Game/Enum";
import { IWinPagePrams } from "../../../Game/Interface";
import mainRoot from "../../../Game/MainRoot";
import Level_InputReply from "./level_InputReply";


const {ccclass, property} = cc._decorator;

@ccclass
export default class Level_InputReply2 extends Level_InputReply {

    protected Reply:string[]=['那你绝对是真爱','你可真是个好人','泪目','你是懂爱情的']


   
    // update (dt) {}
}
