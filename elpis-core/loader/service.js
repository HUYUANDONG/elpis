const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * service loader
 * @param {Object} app koa实例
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
  const service = {};
  //读取 elpis/app/service/**/*.js 下的所有文件
  const elpisServicePath = path.resolve(__dirname, `..${sep}..${sep}app${sep}service`);
  const elpisFileList = glob.sync(path.resolve(elpisServicePath, `.${sep}**${sep}*.js`));
  elpisFileList.forEach((file) => {
    handleFile(file);
  });
  //读取 业务根目录/app/service/**/*.js 下的所有文件
  const businessServicePath = path.resolve(app.bussinessPath, `.${sep}service`);
  const businessFileList = glob.sync(path.resolve(businessServicePath, `.${sep}**${sep}*.js`));
  businessFileList.forEach((file) => {
    handleFile(file);
  });
  //将内容加载到app/service下
  function handleFile(file) {
    //读取文件路径
    let name = path.resolve(file);
    //截取路径，app/service/custom-mudule/custom-service.js => custom-mudule/custom-service
    name = name.substring(name.lastIndexOf(`service${sep}`) + `service${sep}`.length, name.lastIndexOf('.'));
    //将 '-' 命名替换成驼峰命名 custom-mudule/custom-service=> customMudule/customService
    name = name.replace(/[_-][a-z]/gi, (s) => s.substring(1).toUpperCase());
    //挂载service到内存对象app中
    let tempService = service;
    const names = name.split(sep);
    names.forEach((item, index) => {
      if (index === names.length - 1) {
        //文件 service里面都是class类
        const ServiceModule = require(path.resolve(file))(app);
        tempService[item] = new ServiceModule();
      } else {
        // 文件夹 递归  tempService = {a:{b:{c:{d:{}}}
        tempService[item] = tempService[item] ?? {};
        //指向下一层
        tempService = tempService[item];
      }
    });
  }
  app.service = service;
};
