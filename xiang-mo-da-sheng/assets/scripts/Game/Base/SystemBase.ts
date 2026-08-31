export default abstract class SystemBase{
    abstract systemName:string;
    SystemInit(...pram:any){
        // this.Log("----系统初始化",this.systemName);
    }

    protected Log(...prams){
        console.warn(`${this.systemName}:---{\n`,...prams,"\n}");
    }
    protected Warn(...prams){
        console.warn(`${this.systemName}:---{\n`,...prams,"\n}");
    }
}