// import { propType } from "../../levelBundles/level_goldMiner/const/goldMinerConst";
import O1HD from "../gameEngine";
import { CsvFileKind } from "../libs/CsvFileKind";
import CsvDataManage from "./CsvDataManage";
import SuperManager from "./superManager";

export interface goldMinerData{
    hookLevel:number,
}

export default class goldMinerManager extends SuperManager{

    protected className: string = "";
    
}
