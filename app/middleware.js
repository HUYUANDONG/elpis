const path = require('path');
const { sep } = path;
module.exports = (app) => {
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