
export default class SuperManager   {

    protected className: string = '父管理';

    constructor() {
    }

    async loadManager(): Promise<void> {
        // console.log('加载管理', this.className,Date.now());
        return Promise.resolve();
    }

    async onLoadedManager(): Promise<void> {
        // console.log('加载完毕', this.className,Date.now());
        return Promise.resolve();
    }
}