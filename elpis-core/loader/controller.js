const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * controller loader
 * @param {Object} app koa实例
 *
 * 加载所有controller,可通过app.controller.${目录}.${文件}访问
 *
 * @example
 * app/controller
 *   |
 *   | -- custom-mudule
 *            |
 *            | -- custom-controlle.js
 *
 *   => app.controller.customMudule.customController
 */
module.exports = (app) => {
  const controller = {};

  //读取 elpis/app/controller/**/*.js 下的所有文件
  const elpisControllerPath = path.resolve(__dirname, `..${sep}..${sep}app${sep}controller`);
  const elpisFileList = glob.sync(path.resolve(elpisControllerPath, `.${sep}**${sep}*.js`));
  elpisFileList.forEach((file) => {
    handleFile(file);
  });

  //读取 业务根目录/app/controller/**/*.js 下的所有文件
  const businessControllerPath = path.resolve(app.bussinessPath, `.${sep}controller`);
  const businessFileList = glob.sync(path.resolve(businessControllerPath, `.${sep}**${sep}*.js`));
  businessFileList.forEach((file) => {
    handleFile(file);
  });
  //将内容加载到app/controller下
  function handleFile(file) {
    //读取文件路径
    let name = path.resolve(file);

    //截取路径，app/controller/custom-mudule/custom-controller.js => custom-mudule/custom-controller
    name = name.substring(name.lastIndexOf(`controller${sep}`) + `controller${sep}`.length, name.lastIndexOf('.'));

    //将 '-' 命名替换成驼峰命名 custom-mudule/custom-controller=> customMudule/customController
    name = name.replace(/[_-][a-z]/gi, (s) => s.substring(1).toUpperCase());

    //挂载controller到内存对象app中
    let tempController = controller;
    const names = name.split(sep);
    names.forEach((item, index) => {
      if (index === names.length - 1) {
        //文件 controller返回的是class类
        const ControllerModule = require(path.resolve(file))(app);
        tempController[item] = new ControllerModule();
      } else {
        // 文件夹 递归  tempController = {a:{b:{c:{d:{}}}
        tempController[item] = tempController[item] ?? {};
        //指向下一层
        tempController = tempController[item];
      }
    });
  }
  app.controller = controller;
};
