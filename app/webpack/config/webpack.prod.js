const merge = require('webpack-merge');
const path = require('path');
const os = require('os');
const webpackBaseConfig = require('./webpack.base.js');
const CleanWebpackPlugin = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const HtmlWebpackInjectAttributesPlugin = require('html-webpack-inject-attributes-plugin');
const CompressionPlugin = require('compression-webpack-plugin');

/**
 * 生产环境配置
 */

const webpackConfig = merge.smart(webpackBaseConfig, {
  mode: 'production', //生产环境
  //产物输出配置
  output: {
    filename: 'js/[name]_[chunkhash:8].bundle.js',
    path: path.resolve(process.cwd(), './app/public/dist/prod/'),
    publicPath: '/dist/prod/',
    crossOriginLoading: 'anonymous',
  },
  module: {
    rules: [
      // 使用 thread-loader多线程打包 提升构建性能
      {
        test: /\.js$/,
        // elpis 目录和业务目录
        include: [path.resolve(__dirname, '../../pages'), path.resolve(process.cwd(), './app/pages')],
        use: [
          {
            loader: require.resolve('thread-loader'), //thread-loader 放置在其他 loader 之前。放置在此 loader 之后的 loader 会在一个独立的 worker 池中运行。
            options: {
              workers: os.cpus().length, // 设置线程数（cpu 核心数）
            },
          },
          {
            loader: require.resolve('babel-loader'),
            options: {
              presets: [require.resolve('@babel/preset-env')],
              plugins: [require.resolve('@babel/plugin-transform-runtime')],
            },
          },
        ],
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, require.resolve('css-loader')],
      },
      {
        test: /\.less$/,
        use: [
          MiniCssExtractPlugin.loader,
          require.resolve('css-loader'),
          {
            loader: require.resolve('thread-loader'),
            options: {
              workers: os.cpus().length, // 设置线程数（cpu 核心数）
            },
          },
          require.resolve('less-loader'),
        ],
      },
    ],
  },
  performance: {
    hints: false, // webpack 不会有大量的性能信息
  },
  plugins: [
    //每次build前，清空pubilc/dist目录，也可以用内置的clear属性清理目录
    new CleanWebpackPlugin(['public/dist'], {
      root: path.resolve(process.cwd(), './app/'),
      exclude: [],
      verbose: false, //控制台是否输出清理日志
      dry: false,
    }),
    //提取css公共部分，有效利用缓存
    new MiniCssExtractPlugin({
      filename: 'css/[name]_[contenthash:8].bundle.css',
    }),
    //浏览器请求资源时不发送用户的身份凭证
    new HtmlWebpackInjectAttributesPlugin({
      crossorigin: 'anonymous',
    }),
  ],
  optimization: {
    minimize: true,
    minimizer: [
      //css 压缩
      new CssMinimizerPlugin(),
      // js 压缩
      new TerserPlugin({
        cache: true, //启用缓存加快构建过程
        parallel: true, //利用多核cpu的优势加快优势速度
        terserOptions: {
          compress: {
            drop_console: true, // 删除 console.* 语句
            drop_debugger: true, // 删除 debugger 语句
          },
          format: {
            comments: false, // 移除注释
          },
        },
      }),
      // 生成 gzip 压缩文件,后续放nginx上设置gzip
      new CompressionPlugin({
        test: /\.(js|css|svg)$/, // 压缩的文件类型
        algorithm: 'gzip', // 使用 gzip 压缩算法
        threshold: 10240, // 只处理大于 10KB 的文件
        minRatio: 0.8, // 只有压缩率小于 0.8 的文件才会生成
        //是否删除原有静态资源文件，即只保留压缩后的.gz文件，建置为false，还保留源文件。以防.gz文件访问不到的时候，还可以访问源文件双重保障
        deleteOriginalAssets: false,
      }),
    ],
    runtimeChunk: true, //将运行时代码抽离到单独的文件，提升缓存利用率
  },
});

module.exports = webpackConfig;
