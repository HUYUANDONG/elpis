const path = require('path');
const glob = require('glob');
const { sep } = path
/**
 * router schema loader
 * @param {object} app koa实例 
 * 
 * 通过json-schema&ajv数据校验对API规则进行约束，配合api-params-verity中间件使用
 * 
 * @example
 * 
 * app/router-schema/*.js 约定好都放在一级目录下
 * 输出
 * app.routerSchema ={
 *    '${api1}':${jsonSchema},
 *    '${api2}':${jsonSchema}
 * }
 */
module.exports = (app) => {
    //获取app/router-schema下的所有文件
    const routerSchemaPath = path.resolve(app.bussinessPath, `.${sep}router-schema`);
    const fileList = glob.sync(path.resolve(routerSchemaPath, `.${sep}**${sep}*.js`));
    // 注册所有routeSchema ,可以通过app.routerSchema访问
    let routerSchema = {};
    fileList.forEach((file) => {
        routerSchema = {
            ...routerSchema,
            ...require(path.resolve(file))
        }
    })
    app.routerSchema = routerSchema
}