const Koa = require('koa');
const path = require('path');
const { sep } = path; //不同操作系统的路径斜杠分隔符
const env = require('./env');

//引入loader
const middlewareLoader = require('./loader/middleware');
const extendLoader = require('./loader/extend');
const configLoader = require('./loader/config');
const routerLoader = require('./loader/router');
const serviceLoader = require('./loader/service');
const controllerLoader = require('./loader/controller');
const routerSchemaLoader = require('./loader/router-schema');

module.exports = {
  /**
   * 启动项目
   * @param {Object} options 项目配置
   *
   * options = {
   *    name: string 项目名称
   *    homePage: string 首页
   * }
   */
  start(options = {}) {
    // koa实例
    const app = new Koa();
    // 挂载项目配置
    app.options = options;
    // 基础路径
    app.baseDir = process.cwd();
    // 业务文件路径
    app.bussinessPath = path.resolve(app.baseDir, `.${sep}app`);
    // 挂载环境变量配置
    app.env = env;
    console.log(`env is done env:${app.env.get()}`);
    //加载middleware
    middlewareLoader(app);
    console.log('middlewareLoader is done');
    //加载routerschema
    routerSchemaLoader(app);
    console.log('routerSchemaLoader is done');
    //加载controller
    controllerLoader(app);
    console.log('controllerLoader is done');
    // //加载service
    serviceLoader(app);
    console.log('serviceLoader is done');
    //加载config
    configLoader(app);
    console.log('configLoader is done');
    //加载extend
    extendLoader(app);
    console.log('extendLoader is done');
    //注册全局elpis中间件
    const elpisMiddlewarePath = path.resolve(__dirname, `..${sep}app${sep}middleware.js`);
    const elpisMiddleware = require(elpisMiddlewarePath);
    elpisMiddleware(app);
    console.log('global elpis middleware is done');
    //注册全局业务中间件(app/middleware.js)
    try {
      require(path.resolve(app.bussinessPath, `.${sep}middleware.js`))(app);
      console.log('global business middleware is done');
    } catch (e) {
      console.log('[exception]  global business middleware.js is not find');
    }
    //注册路由(需中间件先处理)
    routerLoader(app);
    console.log('routerLoader is done');
    // 启动服务
    try {
      const port = process.env.PORT || 8080;
      const host = process.env.HOST || '0.0.0.0';
      app.listen(port, host, () => {
        console.log(`elpisCore server is running at http://${host}:${port}`);
      });
    } catch (error) {
      console.log(error);
    }
    return app;
  },
};
