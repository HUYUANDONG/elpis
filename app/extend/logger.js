const log4js = require('log4js');
const path = require('path');
const { sep } = path;
module.exports = (app) => {
  let logger;
  /**
   * 配置日志
   * 通过app.logger调用
   */
  if (app.env.get() === 'local') {
    //本地环境打印控制台
    logger = console;
  } else {
    //日志储存在磁盘
    log4js.configure({
      appenders: {
        console: { type: 'console' },
        //日志文件切分
        dateFile: { type: 'dateFile', filename: `.${sep}logs${sep}application.log`, pattern: '.yyyy-MM-dd' },
      },
      categories: { default: { appenders: ['console', 'dateFile'], level: 'trace' } },
    });
    logger = log4js.getLogger();
  }
  return logger;
};
