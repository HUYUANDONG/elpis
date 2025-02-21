const md5 = require('md5');

/**
 * api合法性校验
 * @param {Object} app koa实例
 */
module.exports = (app) => {
  return async (ctx, next) => {
    //只处理api接口签名校验
    if (ctx.path.indexOf('/api/') == -1) {
      return await next();
    }
    const { path, method } = ctx;
    const { headers } = ctx.request;
    const { s_sign: sSign, s_t: st } = headers;
    const signKey = 'defc1cce0ca94a2cbcb34637bb3cbbe5';
    const signature = md5(`${signKey}_${st}`);
    app.logger.info(`[${method} ${path}] signature: ${signature}`);
    if (!sSign || !st || sSign.toLowerCase() !== signature || Date.now() - st > 60000) {
      ctx.status = 200;
      ctx.body = {
        success: false,
        message: '签名校验失败',
        code: 445,
      };
      return;
    }
    await next();
  };
};
