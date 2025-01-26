/**
 * 运行错误时兜底异常
 * @param {Object} app koa 实例
 */
module.exports = (app) => {
  return async (ctx, next) => {
    try {
      await next();
    } catch (error) {
      //处理异常
      const { status, message, detail } = error;
      app.logger.info(JSON.stringify(error));
      app.logger.error('-- exception --:', error);
      app.logger.error('-- exception --:', status, message, detail);

      if (message && message.indexOf('template not found') > -1) {
        //页面临时重定向
        ctx.status = 302;
        ctx.redirect(`${app?.options?.homePage ?? '/'}`);
        return;
      }
      const resBody = {
        status,
        message: '网络异常，请稍后重试',
        code: 50000,
      };
      ctx.status = 200;
      ctx.body = resBody;
    }
  };
};
