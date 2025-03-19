const path = require('path');
const glob = require('glob');
const { sep } = path;
/**
 * router schema loader
 * @param {Object} app koa实例
 *
 * 通过json-schema&ajv数据校验对API规则进行约束，配合api-params-verity中间件使用
 *
 * @example
 *
 * app/router-schema/*.js
 * 输出
 * app.routerSchema ={
 *    '${api1}':${jsonSchema},
 *    '${api2}':${jsonSchema}
 * }
 */
module.exports = (app) => {
  let routerSchema = {};

  //获取elpis/app/router-schema下的所有文件
  const elpisRouterSchemaPath = path.resolve(__dirname, `..${sep}..${sep}app${sep}router-schema`);
  const elpisFileList = glob.sync(path.resolve(elpisRouterSchemaPath, `.${sep}**${sep}*.js`));
  elpisFileList.forEach((file) => {
    handleFile(file);
  });
  //获取业务根目录/app/router-schema下的所有文件
  const businessRouterSchemaPath = path.resolve(app.bussinessPath, `.${sep}router-schema`);
  const businessFileList = glob.sync(path.resolve(businessRouterSchemaPath, `.${sep}**${sep}*.js`));
  businessFileList.forEach((file) => {
    handleFile(file);
  });
  // 注册所有routeSchema ,可以通过app.routerSchema访问
  function handleFile(file) {
    routerSchema = {
      ...routerSchema,
      ...require(path.resolve(file)),
    };
  }
  app.routerSchema = routerSchema;
};
