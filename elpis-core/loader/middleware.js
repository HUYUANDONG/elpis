const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * middleware loader
 * @param {Object} app koa实例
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
  const middlewares = {};

  //读取elpis/app/middleware/**/*.js 下的所有文件
  const elpisMiddlewarePath = path.resolve(__dirname, `..${sep}..${sep}app${sep}middleware`);
  const elpisFileList = glob.sync(path.resolve(elpisMiddlewarePath, `.${sep}**${sep}*.js`));
  elpisFileList.forEach((file) => {
    handleFile(file);
  });

  //读取业务根目录/app/middleware/**/*.js 下的所有文件
  const businessMiddlewarePath = path.resolve(app.bussinessPath, `.${sep}middleware`);
  const businessFileList = glob.sync(path.resolve(businessMiddlewarePath, `.${sep}**${sep}*.js`));
  businessFileList.forEach((file) => {
    handleFile(file);
  });
  //将内容加载到app/middlewares下
  function handleFile(file) {
    let name = path.resolve(file);

    //截取路径，app/middleware/custom-mudule/custom-middleware.js => custom-mudule/custom-middleware
    name = name.substring(name.lastIndexOf(`middleware${sep}`) + `middleware${sep}`.length, name.lastIndexOf('.'));

    //将 '-' 命名替换成驼峰命名 custom-mudule/custom-middleware=> customMudule/customMiddleware
    name = name.replace(/[_-][a-z]/gi, (s) => s.substring(1).toUpperCase());

    //挂载middlewares到内存对象app中
    let tempMiddleware = middlewares;
    const names = name.split(sep);
    names.forEach((item, index) => {
      if (index === names.length - 1) {
        //文件
        tempMiddleware[item] = require(path.resolve(file))(app);
      } else {
        // 文件夹 递归  tempMiddleware = {a:{b:{c:{d:{}}}
        tempMiddleware[item] = tempMiddleware[item] ?? {};
        //指向下一层
        tempMiddleware = tempMiddleware[item];
      }
    });
  }

  app.middlewares = middlewares;
};
