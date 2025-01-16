module.exports = (app) => {
  return class BaseController {
    /**
     * controller 基类
     * 统一收拢一些公共方法
     */
    constructor() {
      this.app = app;
    }
    /**
     * API success返回统一结构
     * @param {object} ctx ctx上下文
     * @param {object} data 数据
     * @param {object} metadata 附加数据
     */
    success(ctx, data = {}, metadata = {}) {
      ctx.status = 200;
      ctx.body = {
        success: true,
        data,
        metadata,
      };
    }

    /**
     * API fail返回统一结构
     * @param {object} ctx ctx上下文
     * @param {object} message 错误信息
     * @param {object} code 错误码
     */
    fail(ctx, message, code) {
      ctx.body = {
        success: false,
        message,
        code,
      };
    }
  };
};
