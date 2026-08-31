import level_peopleArchery from "../level_peopleArchery";

const {ccclass, property} = cc._decorator;

@ccclass
export default class level_peopleArcheryMap extends cc.Component {

    level:level_peopleArchery = null;

    bindLevel(level:level_peopleArchery){
        this.level = level;
    }

    startMapMove(){

    }

    stopMapMove(){

    }
    
}
