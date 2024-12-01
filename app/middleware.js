const path = require('path');
const { sep } = path;
module.exports = (app) => {
    //设置静态资源根目录
    app.use(require('koa-static')(path.resolve(app.baseDir, `.${sep}app${sep}public`)));
    //模板引擎渲染
    const koaNunjucks = require('koa-nunjucks-2');
    app.use(koaNunjucks({
        ext: 'tpl',
        path: path.resolve(app.baseDir, `.${sep}app${sep}public`),
        nunjucksConfig: {
            noCache: true,
            trimBlocks: true
        }
    }))
}