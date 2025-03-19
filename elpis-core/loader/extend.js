const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * extend loader
 * @param {Object} app koa实例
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
  //读取 elpis/app/extend下的所有文件
  const elpisExtendPath = path.resolve(__dirname, `..${sep}..${sep}app${sep}extend`);
  const elpisFileList = glob.sync(path.resolve(elpisExtendPath, `.${sep}**${sep}*.js`));
  elpisFileList.forEach((file) => {
    handleFile(file);
  });
  //读取 业务/app/extend下的所有文件
  const businessExtendPath = path.resolve(app.bussinessPath, `.${sep}extend`);
  const businessFileList = glob.sync(path.resolve(businessExtendPath, `.${sep}**${sep}*.js`));
  businessFileList.forEach((file) => {
    handleFile(file);
  });

  //将内容加载到app下
  function handleFile(file) {
    //读取文件路径
    let name = path.resolve(file);
    //截取路径，app/extend/custom-extend.js => custom-extend
    name = name.substring(name.lastIndexOf(`extend${sep}`) + `extend${sep}`.length, name.lastIndexOf('.'));

    //将 '-' 命名替换成驼峰命名 custom-extend=> customExtend
    name = name.replace(/[_-][a-z]/gi, (s) => s.substring(1).toUpperCase());
    //app实例下本身存在一些key 处理重名
    if (app.hasOwnProperty(name)) {
      console.log(`[exception] extend load error name:${name} already exist`);
      return;
    }
    //挂载 extend 到 app上
    app[name] = require(path.resolve(file))(app);
  }
};
