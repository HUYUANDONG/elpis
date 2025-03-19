// 引入elpis-core
const ElpisCore = require('./elpis-core');
// 引入前端构建
const FEBuildDev = require('./app/webpack/dev');
const FEBuildProd = require('./app/webpack/prod');

module.exports = {
  /**
   * 前端构建
   * @param {string} env 环境变量 local: 开发环境 production: 生产环境
   */
  frontEndBuild(env) {
    if (env === 'local') {
      FEBuildDev();
    } else if (env === 'production') {
      FEBuildProd();
    }
  },
  // 启动elpis服务
  serverStart(options) {
    const app = ElpisCore.start(options);
    return app;
  },
};
