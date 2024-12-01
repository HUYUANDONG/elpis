const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * service loader
 * @param {object} app koa实例
 * 
 * 加载所有service,可通过app.service.${目录}.${文件}访问
 * 
 * @example
 * app/service
 *   |
 *   | -- custom-mudule
 *            |
 *            | -- custom-controlle.js
 * 
 *   => app.service.customMudule.customService
 */
module.exports = (app) => {
    //读取 app/service/**/*.js 下的所有文件
    const servicePath = path.resolve(app.bussinessPath, `.${sep}service`);
    const fileList = glob.sync(path.resolve(servicePath, `.${sep}**${sep}*.js`));
    //遍历所有文件，将内容加载到app/service下
    const service = {};
    fileList.forEach((file) => {
        //读取文件路径
        let name  = path.resolve(file);
        
        //截取路径，app/service/custom-mudule/custom-service.js => custom-mudule/custom-service
        name = name.substring(name.lastIndexOf(`service${sep}`) + `service${sep}`.length,name.lastIndexOf('.'));
        
        //将 '-' 命名替换成驼峰命名 custom-mudule/custom-service=> customMudule/customService
        name = name.replace(/[_-][a-z]/ig,(s)=>s.substring(1).toUpperCase());

        //挂载service到内存对象app中
        let tempService = service;
        const names = name.split(sep);
        names.forEach((item,index)=>{
            if (index === names.length - 1) {
                //文件 service里面都是class类
                const ServiceModule = require(path.resolve(file))(app);
                tempService[item] =new ServiceModule();
            } else {
                // 文件夹 递归  tempService = {a:{b:{c:{d:{}}}
                tempService[item] = tempService[item] ?? {};
                //指向下一层
                tempService = tempService[item];
            }
        })
         
    });
    app.service = service;
}