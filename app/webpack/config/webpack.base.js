const path = require('path');
const glob = require('glob');
const { VueLoaderPlugin } = require('vue-loader');
const webpack = require('webpack');
const HtmlWebPackPlugin = require('html-webpack-plugin');
const merge = require('webpack-merge');
const fs = require('fs');

/**
 * webpack 基础配置
 */
//动态构建elpis入口和最终渲染页面
const elpisPageEntries = {};
const elpisHtmlWebPackPluginList = [];
//获取elpis/app/pages下面的所有入口文件（entry.xxx.js）
const elpisEntryPathList = path.resolve(__dirname, '../../pages/**/entry.*.js');
glob.sync(elpisEntryPathList).forEach((file) => {
  hanleFile(file, elpisPageEntries, elpisHtmlWebPackPluginList);
});
//获取业务/app/pages下面的所有入口文件（entry.xxx.js）
const businessPageEntries = {};
const businessHtmlWebPackPluginList = [];
const businessEntryPathList = path.resolve(process.cwd(), './app/pages/**/entry.*.js');
glob.sync(businessEntryPathList).forEach((file) => {
  hanleFile(file, businessPageEntries, businessHtmlWebPackPluginList);
});

function hanleFile(file, pageEntries = {}, htmlWebPackPluginList = []) {
  const entryName = path.basename(file, '.js');
  pageEntries[entryName] = file;
  htmlWebPackPluginList.push(
    new HtmlWebPackPlugin({
      // 产物（最终模板）输出路径
      filename: path.resolve(process.cwd(), './app/public/dist/', `${entryName}.tpl`),
      //指定要使用的模板文件
      template: path.resolve(__dirname, '../../view/entry.tpl'),
      // 要注入的代码块
      chunks: [entryName],
    }),
  );
}

// 业务webpack配置
let businessConfig = {};
try {
  businessConfig = require(`${process.cwd()}/app/webpack/webpack.config.js`);
} catch (e) {
  console.error('加载业务webpack配置失败', e);
}
// elpis webpack基础配置
const elpisConfig = {
  //入口配置
  entry: Object.assign({}, elpisPageEntries, businessPageEntries),
  //产物输出，开发和生产输出不一致，由各自的环境独立配置
  output: {},
  // 模块解析配置（决定了要加载解析哪些模块，以及用什么方式去解析）
  module: {
    rules: [
      {
        test: /\.vue$/,
        use: {
          loader: require.resolve('vue-loader'),
        },
      },
      //仅对elpis和业务下的业务代码进行 babel 处理，加快打包速度
      {
        test: /\.js$/,
        // elpis 目录和业务目录
        include: [path.resolve(__dirname, '../../pages'), path.resolve(process.cwd(), './app/pages')],
        use: {
          loader: require.resolve('babel-loader'),
        },
      },

      {
        test: /\.(png|jpe?g|gif|svg)(\?.+)?$/,
        use: [
          {
            loader: require.resolve('url-loader'),
            options: {
              limit: 8 * 1024, // 8KB 以下的图片会转为 base64，小于8kb嵌入代码,减少http请求，也可使用webpack5内置的asset模块处理资源文件
              fallback: require.resolve('file-loader'), // 超过限制后由 file-loader 处理
              name: '[name]_[contenthash:8].bundle.[ext]', // 输出文件的命名规则
              outputPath: 'images/', // 输出到 images 目录
              esModule: false,
            },
          },
        ],
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)(\?\S*)?$/,
        loader: require.resolve('file-loader'),
        options: {
          name: '[name]_[contenthash:8].bundle.[ext]', // 输出文件的命名规则
          outputPath: 'fonts/', // 输出到 fonts 目录
        },
      },
    ],
  },
  //配置模块解析的具体行为（定义webpack在打包时如何找到并解析模块的路径）
  resolve: {
    extensions: ['.js', '.vue', '.less', '.css'],
    alias: (() => {
      const aliasMap = {};
      const blackLibsPath = path.resolve(__dirname, '../libs/blank.js');
      // dashboard 路由拓展配置
      const businessDashboardRouterConfig = path.resolve(process.cwd(), './app/pages/dashboard/router.js');
      aliasMap['@businessDashboardRouterConfig'] = fs.existsSync(businessDashboardRouterConfig)
        ? businessDashboardRouterConfig
        : blackLibsPath;

      // schema-view拓展组件配置
      const businessComponentsConfig = path.resolve(
        process.cwd(),
        './app/pages/dashboard/complex-view/schema-view/components/components-config.js',
      );
      aliasMap['@businessComponentsConfig'] = fs.existsSync(businessComponentsConfig) ? businessComponentsConfig : {};

      // schema-form拓展组件配置
      const businessFormItemConfig = path.resolve(process.cwd(), './app/pages/widgets/schema-form/form-item-config.js');
      aliasMap['@businessFormItemConfig'] = fs.existsSync(businessFormItemConfig) ? businessFormItemConfig : {};

      // schema-search-bar拓展组件配置
      const businessSearchItemConfig = path.resolve(
        process.cwd(),
        './app/pages/widgets/schema-search-bar/search-item-config.js',
      );
      aliasMap['@businessSearchItemConfig'] = fs.existsSync(businessSearchItemConfig) ? businessSearchItemConfig : {};

      return {
        vue: require.resolve('vue'),
        '@babel/runtime/helpers/asyncToGenerator': require.resolve('@babel/runtime/helpers/asyncToGenerator'),
        '@babel/runtime/regenerator': require.resolve('@babel/runtime/regenerator'),

        '@elpisPages': path.resolve(__dirname, '../../pages'), //路径别名
        '@elpisCommon': path.resolve(__dirname, '../../pages/common'),
        '@elpisCurl': path.resolve(__dirname, '../../pages/common/curl.js'),
        '@elpisUtil': path.resolve(__dirname, '../../pages/common/util.js'),

        '@elpisWidgets': path.resolve(__dirname, '../../pages/widgets'),
        '@elpisHeaderContainer': path.resolve(__dirname, '../../pages/widgets/header-container/header-container.vue'),
        '@elpisSiderContainer': path.resolve(__dirname, '../../pages/widgets/sider-container/sider-container.vue'),
        '@elpisSchemaTable': path.resolve(__dirname, '../../pages/widgets/schema-table/schema-table.vue'),
        '@elpisSchemaForm': path.resolve(__dirname, '../../pages/widgets/schema-form/schema-form.vue'),
        '@elpisSchemaSearchBar': path.resolve(__dirname, '../../pages/widgets/schema-search-bar/schema-search-bar.vue'),

        '@elpisStore': path.resolve(__dirname, '../../pages/store'),
        '@elpisPlugins': path.resolve(__dirname, '../../pages/plugins'),
        '@elpisRouter': path.resolve(__dirname, '../../pages/router'),
        '@elpisBoot': path.resolve(__dirname, '../../pages/boot.js'),
        ...aliasMap,
      };
    })(),
  },
  //配置插件
  plugins: [
    //处理.vue文件，
    //讲定义过的其他规则复制并应用到.vue文件
    //例如 如果有一条规则 /\.js$/,那么它将应用到.vue文件中的script
    new VueLoaderPlugin(),
    //将第三方库暴露到window context上，以便直接使用
    new webpack.ProvidePlugin({
      Vue: 'vue',
      axios: 'axios',
      _: 'lodash-es',
    }),
    // 定义全局常量
    new webpack.DefinePlugin({
      _VUE_OPTIONS_API_: 'true', //支持vue 解析 optionApi
      _VUE_PROD_DEVTOOLS_: 'false', // 关闭 vue-devtools 调试工具
      _VUE_PROD_HYDRATION_MISMATCH_DETAILS_: 'false', // 禁用生产环境显示水合信息
    }),
    // 构造最终渲染的页面
    ...elpisHtmlWebPackPluginList,
    ...businessHtmlWebPackPluginList,
  ],
  // webpack打包配置优化（分包、压缩、合并、tree-shaking）
  optimization: {
    /**
     * 把js文件打包成3种类型
     * 1.vendor:第三方lib库,基本不改动，除非版本升级
     * 2.common:业务组件代码的公共部分，改动较少
     * 3.entry.{page}:不同entry页面里面的业务代码的差异部分，改动频繁
     * 目的：把改动和引用频率不一样的js区分出来，以达到更好的利用浏览的缓存的效果
     */
    splitChunks: {
      chunks: 'all', //对同步和异步模块都进行分割
      maxAsyncRequests: 10, //每次异步加载的最大并行请求数
      maxInitialRequests: 10, //每次初始化加载的最大并行请求数
      cacheGroups: {
        vendor: {
          //第三方库
          test: /[\\/]node_modules[\\/]/, //打包node_modules下的文件
          name: 'vendor', // 模块名称
          priority: 20, //优先级 数字越大越高
          enforce: true, //强制执行 会无视规则
          reuseExistingChunk: true, //复用已有的公共chunk
        },
        common: {
          //公共模块
          test: /[\\/]common|widgets[\\/]/,
          name: 'common',
          minChunks: 2, //被引用2次及2次以上的模块
          minSize: 1, //最小文件分割大小1 byte
          priority: 10,
          reuseExistingChunk: true,
        },
      },
    },
  },
};

module.exports = merge.smart(elpisConfig, businessConfig);
