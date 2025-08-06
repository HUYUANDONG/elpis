//本地开发启动 devserver
const path = require('path');
const consoler = require('consoler');
const express = require('express');
const webpack = require('webpack');
const devMiddleware = require('webpack-dev-middleware');
const hotMiddleware = require('webpack-hot-middleware');

//从webpack.dev.js中获取webpack配置和devserver配置
const { webpackConfig, DEV_SERVER_CONFIG } = require('./config/webpack.dev.js');

module.exports = () => {
  const app = express();
  const compiler = webpack(webpackConfig); //初始化配置
  //指定静态目录
  app.use(express.static(path.resolve(process.cwd(), './app/public/dist/')));
  // 引入 webpack-dev-middleware 中间件 （监控文件改动）
  app.use(
    devMiddleware(compiler, {
      //落地文件
      writeToDisk: (filePath) => filePath.endsWith('.tpl'),
      //资源路径
      publicPath: webpackConfig.output.publicPath,

      //headers配置
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'X-Request-With,content-type,Authorization',
      },
      stats: {
        colors: true, //在控制台显输出色彩信息
      },
    }),
  );

  // 引入 webpack-hot-middleware 中间件（实现热更新通讯）
  app.use(
    hotMiddleware(compiler, {
      //热更新的路径
      path: '/' + DEV_SERVER_CONFIG.HMR_PATH,
      log: () => {},
    }),
  );

  consoler.info('请等待webpack初次构建完成提示...');
  const port = DEV_SERVER_CONFIG.PORT;
  // 启动devserver
  app.listen(port, () => {
    console.log(`dev server listening on port ${port}`);
  });
};
