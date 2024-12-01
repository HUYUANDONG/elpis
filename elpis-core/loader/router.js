const path = require('path');
const glob = require('glob');
const { sep } = path
const KoaRouter = require('koa-router');
/**
 * router
 * @param {object} app koa实例 
 * 
 * 解析所以的app/routers下的文件，加载到koarouter下
 */
module.exports = (app) => {
    //找到路由文件
    const routerPath = path.resolve(app.bussinessPath, `.${sep}routers`);
    //实例化koarouter
    const router = new KoaRouter();
    //注册路由
    const fileList = glob.sync(path.resolve(routerPath, `.${sep}**${sep}*.js`));
    fileList.forEach((file) => {
        //module.exports = (app,router) => {
        //    router.get('xx',xxController)
        // }
        require(path.resolve(file))(app,router);
    })
    app.use(router.routes());
    //路由兜底（健壮性考虑）

    router.get('*', async (ctx, next) => {
        ctx.body = '302'; //重定向
        ctx.redirect(`${app?.options?.homePath ?? '/'}`);
    })
    //路由注册到app上
    app.use(router.routes());
    app.use(router.allowedMethods());
}