const path = require('path');
const { sep } = path;
/**
 * config loader
 *
 * @param {Object} app  koa实例
 *
 * 配置文件 区分环境 本地/测试/生产 ,通过env环境读取不同的env配置文件
 * 通过config.env覆盖默认的config.default 加载到app.config中
 *
 * 目录下对应的config配置
 * config.default.js 默认
 * config.local.js 本地
 * config.beta.js 测试
 * config.prod.js 生产
 */
module.exports = (app) => {
  //elpis config目录以及相关文件
  const elpisConfigPath = path.resolve(__dirname, `..${sep}..${sep}config`);
  let defaultConfig = require(path.resolve(elpisConfigPath, `.${sep}config.default.js`));
  //获取业务config目录，config在根目录下
  const businessConfigPath = path.resolve(process.cwd(), `.${sep}config`);
  try {
    defaultConfig = {
      ...defaultConfig,
      ...require(path.resolve(businessConfigPath, `.${sep}config.default.js`)),
    };
  } catch (error) {
    console.log('[exception] config.default.js not found');
  }
  //获取config.env
  let envConfig = {};
  try {
    envConfig = require(path.resolve(businessConfigPath, `.${sep}config.${app.env.get()}.js`));
  } catch (error) {
    console.log(`[exception] config.${app.env.get()}.js not found`);
  }

  //覆盖config.default,并加载到app.config
  app.config = Object.assign({}, defaultConfig, envConfig);
};
