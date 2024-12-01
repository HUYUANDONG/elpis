const path = require('path');
const { sep } = path
/**
 * config loader
 * 
 * @param {object} app  koa实例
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
    //获取config目录，config在根目录下
    const configPath = path.resolve(app.baseDir, `.${sep}config`);
    //读取config.default
    let defaultConfig = {}
    try {
        defaultConfig = require(path.resolve(configPath, `.${sep}config.default.js`));
    } catch (error) {
        console.log('[exeption] config.default.js not found')
    }
    //获取config.env
    let envConfig = {}
    try {
        if (app.env.isLocal()) {
            //本地
            envConfig = require(path.resolve(configPath, `.${sep}config.local.js`));
        } else if (app.env.isBeta()) {
            //测试
            envConfig = require(path.resolve(configPath, `.${sep}config.beta.js`));
        } else if (app.env.isProduction()) {
            //生产
            envConfig = require(path.resolve(configPath, `.${sep}config.prod.js`));
        }

    } catch (error) {
        console.log('[exeption] config.env.js not found')
    }

    //覆盖config.default,并加载到app.config
    app.config = Object.assign({},defaultConfig, envConfig);

}