const path = require('path');
const glob = require('glob');
const { sep } = path;
const KoaRouter = require('koa-router');
/**
 * router
 * @param {Object} app koa实例
 *
 * 解析所以的app/router下的文件，加载到koarouter下
 */
module.exports = (app) => {
  //实例化koarouter
  const router = new KoaRouter();
  //找到elpis路由文件
  const elpisRouterPath = path.resolve(__dirname, `..${sep}..${sep}app${sep}router`);
  //注册路由
  const elpisFileList = glob.sync(path.resolve(elpisRouterPath, `.${sep}**${sep}*.js`));
  elpisFileList.forEach((file) => {
    require(path.resolve(file))(app, router);
  });
  //找到业务路由文件
  const businessRouterPath = path.resolve(app.bussinessPath, `.${sep}router`);
  //注册路由
  const businessFileList = glob.sync(path.resolve(businessRouterPath, `.${sep}**${sep}*.js`));
  businessFileList.forEach((file) => {
    require(path.resolve(file))(app, router);
  });

  //路由兜底（健壮性考虑）
  router.get('*', async (ctx, next) => {
    ctx.status = 302; //重定向
    ctx.redirect(`${app?.options?.homePage ?? '/'}`);
  });
  //路由注册到app上
  app.use(router.routes());
  app.use(router.allowedMethods());
};
