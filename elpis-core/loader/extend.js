const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * extend loader
 * @param {object} app koa实例
 * 
 * 加载所有extend,可通过app.${文件}访问
 * 
 * @example
 * app/extend
 *    |
 *    | -- custom-extend.js
 *   => app.customExtend 访问
 */
module.exports = (app) => {
    //读取 app/extend/*.js 下的所有文件
    const extendPath = path.resolve(app.bussinessPath, `.${sep}extend`);
    const fileList = glob.sync(path.resolve(extendPath, `.${sep}**${sep}*.js`));
    //遍历所有文件，将内容加载到app下
    // const extend = {};
    fileList.forEach((file) => {
        //读取文件路径
        let name  = path.resolve(file);
        //截取路径，app/extend/custom-extend.js => custom-extend
        name = name.substring(name.lastIndexOf(`extend${sep}`) + `extend${sep}`.length,name.lastIndexOf('.'));
        
        //将 '-' 命名替换成驼峰命名 custom-extend=> customExtend
        name = name.replace(/[_-][a-z]/ig, (s) => s.substring(1).toUpperCase());
        //app实例下本身存在一些key 处理重名
        for (const key in app) {
            if (key === name) { 
                console.log(`[exeption] extend load error name:${name} already exist`);
                return 
            }
        }
        //挂载 extend 到 app上
        app[name] = require(path.resolve(file))(app);
    });
}