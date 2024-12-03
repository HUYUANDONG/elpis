const Ajv = require('ajv');
const ajv = new Ajv({ coerceTypes: true }); //更改数据的数据类型以匹配 type 关键字
/**
 * 检查参数的非法性
 * @param {object} app koa实例
 * @returns
 */
module.exports = (app) => {
  return async (ctx, next) => {
    const $schema = 'http://json-schema.org/draft-07/schema#';
    //只处理api接口参数校验
    if (ctx.path.indexOf('/api') == -1) {
      return await next();
    }
    //获取请求参数
    const { path, method, params } = ctx;
    const { headers, body, query } = ctx.request;

    app.logger.info(`[${method} ${path}] body: ${JSON.stringify(body)}`);
    app.logger.info(`[${method} ${path}] query: ${JSON.stringify(query)}`);
    app.logger.info(`[${method} ${path}] params: ${JSON.stringify(params)}`);
    app.logger.info(`[${method} ${path}] headers: ${JSON.stringify(headers)}`);

    const schema = app.routerSchema[path]?.[method.toLowerCase()];
    if (!schema) {
      return await next();
    }
    let valid = true;
    //检验 headers
    if (valid && headers && schema.headers) {
      schema.headers.$schema = $schema;
      valid = ajv.validate(schema.headers, headers);
    }
    //ajv检验 body
    if (valid && body && schema.body) {
      schema.body.$schema = $schema;
      valid = ajv.validate(schema.body, body);
    }
    //检验 query
    if (valid && query && schema.query) {
      schema.query.$schema = $schema;
      valid = ajv.validate(schema.query, query);
    }
    //检验 params
    if (valid && params && schema.params) {
      schema.params.$schema = $schema;
      valid = ajv.validate(schema.params, params);
    }
    if (!valid) {
      ctx.status = 200;
      ctx.body = {
        success: false,
        message: `request validate fail:${ajv.errorsText()}`,
        code: 442,
      };
      return;
    }
    await next();
  };
};
