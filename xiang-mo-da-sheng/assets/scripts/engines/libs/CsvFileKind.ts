

const CSV_PATH = 'config/csv/';
/**
 * csv文件类
 */
export namespace CsvFileKind {

    /** 通用数值 */  
    export enum GeneralValue {
        CSV_TITLE = 'title',
    }
    
    /**
     * csv 文件
     */
    export const CsvFile = {
        peopleArcheryBox:CSV_PATH + "peopleArchery/peopleArcheryBox",
        peopleArcheryOption:CSV_PATH + "peopleArchery/peopleArcheryOption",
        peopleArcheryOptionDoor:CSV_PATH + "peopleArchery/peopleArcheryOptionDoor",
        peopleArcheryTimeLine:CSV_PATH + "peopleArchery/peopleArcheryTimeLine",
        peopleArcheryTimeLineFile0:CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile0",
        peopleArcheryTimeLineFile1:CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile1",
        peopleArcheryTimeLineFile2:CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile2",
        peopleArcheryTimeLineFile3:CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile3",
        peopleArcheryTimeLineFile4:CSV_PATH + "peopleArchery/peopleArcheryTimeLineFile4",
        peopleArcheryInfinityEnemyHp:CSV_PATH + "peopleArchery/peopleArcheryInfinityEnemyHp",
        cardCompositionLevel:CSV_PATH + "cardComposition/cardCompositionLevel",
        bunchbunchbunchLevel:CSV_PATH + "bunchbunchbunch/bunchbunchbunchLevel",
        goldMinerLevel:CSV_PATH + "goldMiner/goldMinerLevel",
        goldMinerHookLevel:CSV_PATH + "goldMiner/goldMinerHookLevel",
        goldMinerHoookGooods:CSV_PATH + "goldMiner/goldMinerGoods",
        goldMinerChats:CSV_PATH + "goldMiner/goldMinerChats",
        goldMinerProp:CSV_PATH + "goldMiner/goldMinerProp",
        peopleArcheryRole:CSV_PATH + "peopleArchery/peopleArcheryRole",
        peopleArcheryTalent:CSV_PATH + "peopleArchery/peopleArcheryTalent",
        peopleArcheryMagicWeapon:CSV_PATH + "peopleArchery/peopleArcheryMagicWeapon",
        peopleArcherySurviveCatastrophe:CSV_PATH + "peopleArchery/peopleArcherySurviveCatastrophe",
    }

}