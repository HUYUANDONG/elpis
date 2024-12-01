const path = require('path');
const glob = require('glob');
const { sep } = path
/**
 * middleware loader
 * @param {object} app koa实例
 * 
 * 加载所有middleware,可通过app.middlewares.${目录}.${文件}访问
 * 
 * @example
 * app/middleware
 *   |
 *   | -- custom-mudule
 *            |
 *            | -- custom-middleware.js
 * 
 *   => app.middlewares.customMudule.customMiddleware
 */
module.exports = (app) => {
    //读取 app/middleware/**/*.js 下的所有文件
    const middlewarePath = path.resolve(app.bussinessPath, `.${sep}middleware`);
    const fileList = glob.sync(path.resolve(middlewarePath, `.${sep}**${sep}*.js`));
    //遍历所有文件，将内容加载到app/middlewares下
    const middlewares = {};
    fileList.forEach((file) => {
        //读取文件路径
        let name  = path.resolve(file);
        
        //截取路径，app/middleware/custom-mudule/custom-middleware.js => custom-mudule/custom-middleware
        name = name.substring(name.lastIndexOf(`middleware${sep}`) + `middleware${sep}`.length,name.lastIndexOf('.'));
        
        //将 '-' 命名替换成驼峰命名 custom-mudule/custom-middleware=> customMudule/customMiddleware
        name = name.replace(/[_-][a-z]/ig,(s)=>s.substring(1).toUpperCase());

        //挂载middlewares到内存对象app中
        let tempMiddleware = middlewares;
        const names = name.split(sep);
        names.forEach((item,index)=>{
            if (index === names.length - 1) {
                //文件
                tempMiddleware[item] = require(path.resolve(file))(app);
            } else {
                // 文件夹 递归  tempMiddleware = {a:{b:{c:{d:{}}}
                tempMiddleware[item] = tempMiddleware[item] ?? {};
                //指向下一层
                tempMiddleware = tempMiddleware[item];
            }
        })
         
    });
    app.middlewares = middlewares;
}