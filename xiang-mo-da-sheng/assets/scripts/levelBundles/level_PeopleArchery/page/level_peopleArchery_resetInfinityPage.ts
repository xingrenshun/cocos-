import PageBase from "../../../Game/Base/PageBase";
import level_peopleArchery_ResultPage from "./level_peopleArchery_ResultPage";

const {ccclass, property} = cc._decorator;

@ccclass
export default class level_peopleArchery_resetInfinityPage extends PageBase {

    page:level_peopleArchery_ResultPage = null;

    bindPage(page:level_peopleArchery_ResultPage){
        this.page = page;
    }

    onBtnComit(){
        this.page.onResetInfinity();
        this.ClosePage();
    }

    onBtnNot(){
        this.ClosePage();
    }

}
