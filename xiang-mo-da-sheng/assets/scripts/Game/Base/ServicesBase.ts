export default abstract class ServicesBase{
    abstract serviceName:string;
    ServiceInit():Promise<any>{
        // this.Log("----服务初始化",this.serviceName);
        return ;
    };

    Log(...prams){
        console.log(`${this.serviceName}:---{\n`,...prams,"\n}");
    }
}