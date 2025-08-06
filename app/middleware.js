const path = require('path');
const { sep } = path;
module.exports = (app) => {
  //设置静态资源根目录
  app.use(require('koa-static')(__dirname, `.${sep}public`));
  app.use(require('koa-static')(path.resolve(process.cwd(), `.${sep}app${sep}public`)));
  //模板引擎渲染
  const koaNunjucks = require('koa-nunjucks-2');
  app.use(
    koaNunjucks({
      ext: 'tpl',
      path: path.resolve(process.cwd(), `.${sep}app${sep}public`),
      nunjucksConfig: {
        noCache: true,
        trimBlocks: true,
      },
    }),
  );
  //引入ctx.body解析中间件
  const bodyParser = require('koa-bodyparser');
  app.use(
    bodyParser({
      formList: '1000mb',
      enableTypes: ['json', 'form', 'text'],
    }),
  );

  //引入自定义的异常处理中间件，包裹在最外层
  app.use(app.middlewares.errorHandle);

  //引入api合法性校验中间件
  app.use(app.middlewares.apiSign);

  //引入api参数校验中间件
  app.use(app.middlewares.apiParamsVerify);

  //引入项目相关处理中间件
  app.use(app.middlewares.projectHandle);
};
