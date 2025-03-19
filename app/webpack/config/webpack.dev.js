const merge = require('webpack-merge');
const path = require('path');
const webpackBaseConfig = require('./webpack.base.js');
const webpack = require('webpack');

//devserver 配置
const DEV_SERVER_CONFIG = {
  HOST: '127.0.0.1',
  PORT: 9002,
  HMR_PATH: '__webpack_hmr', // 官方规定
  TIMEOUT: 20000,
};
//  开发环境的entry配置需要注入 hmr
Object.keys(webpackBaseConfig.entry).forEach((key) => {
  //第三方包不需要热更新
  if (!key.indexOf('vendor') != -1) {
    webpackBaseConfig.entry[key] = [
      webpackBaseConfig.entry[key],
      `${require.resolve('webpack-hot-middleware/client')}?path=http://${DEV_SERVER_CONFIG.HOST}:${
        DEV_SERVER_CONFIG.PORT
      }/${DEV_SERVER_CONFIG.HMR_PATH}&timeout=${DEV_SERVER_CONFIG.TIMEOUT}&reload=true`,
    ];
  }
});

// 开发环境webpack配置
const webpackConfig = merge.smart(webpackBaseConfig, {
  //指定开发环境
  mode: 'development',
  //source-map配置，呈现代码的映射关系，便于开发过程中调试
  devtool: 'eval-cheap-module-source-map',
  // 开发环境产物输出
  output: {
    filename: 'js/[name]_[contenthash:8].bundle.js',
    path: path.resolve(process.cwd(), './app/public/dist/dev/'), //输出文件存储路径

    publicPath: `http://${DEV_SERVER_CONFIG.HOST}:${DEV_SERVER_CONFIG.PORT}/public/dist/dev/`, // 外部资源公共路径
    globalObject: 'this',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [require.resolve('style-loader'), require.resolve('css-loader')],
      },
      {
        test: /\.less$/,
        use: [require.resolve('style-loader'), require.resolve('css-loader'), require.resolve('less-loader')],
      },
    ],
  },
  //开发环境插件配置
  plugins: [
    // 热模块替换插件（HMR）
    // 模块热替换允许在应用程序运行时替换模块
    // 不需要刷新整个页面就能实现代码更新，提高开发效率
    new webpack.HotModuleReplacementPlugin(),
  ],
});
module.exports = {
  //webpack 配置
  webpackConfig,
  //devserver 配置，暴露给dev.js使用
  DEV_SERVER_CONFIG,
};
