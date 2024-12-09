const superagent = require('superagent');
module.exports = (app) => {
  return class BaseService {
    /**
     * service 基类
     * 统一收拢一些公共方法
     */
    constructor() {
      this.app = app;
      this.curl = superagent;
    }
  };
};
