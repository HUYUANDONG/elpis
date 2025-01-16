const glob = require('glob');
const path = require('path');
const { sep } = path;
const _ = require('lodash');
/**
 * project 继承 model 方法
 * @param {*} model model数据
 * @param {*} project project数据
 */
const projectExtendModel = (model, project) => {
  return _.mergeWith({}, model, project, (modelValue, projectValue) => {
    //处理数组合并的特殊情况
    if (Array.isArray(modelValue) && Array.isArray(projectValue)) {
      let result = [];
      // 因为project继承model,所以需要基于model处理新增、修改的情况
      // project 有值，model也有 => 修改(重载)
      // project 有值，model没有 => 新增(拓展)
      // project 没有值，model有 => 保留(继承)
      //处理修改和保留
      for (let i = 0; i < modelValue.length; ++i) {
        let modelItem = modelValue[i];
        let projectItem = projectValue.find((item) => item.key === modelItem.key);
        //project model 都有值，进行递归调用projectExtendModel进行修改
        result.push(projectItem ? projectExtendModel(modelItem, projectItem) : modelItem);
      }
      //处理新增
      for (let i = 0; i < projectValue.length; ++i) {
        let projectItem = projectValue[i];
        let modelItem = modelValue.find((item) => item.key === projectItem.key);
        if (!modelItem) {
          result.push(projectItem);
        }
      }
      return result;
    }
  });
};
/**
 * 解析 model配置，并返回组织且继承后的数据结构
 * @param {*} app
 * @returns {Object} 组织后的数据结构
 *  [{
 *      model:${model}
 *      project:{
 *          project1:${project1},
 *          project2:${project2}
 *      }
 *   }]
 */
module.exports = (app) => {
  const modelList = [];
  //遍历当前文件夹，构造模型数据结构，挂载到modelList
  const modelParh = path.resolve(app.baseDir, `.${sep}model`);
  const fileList = glob.sync(path.resolve(modelParh, `.${sep}**${sep}**.js`));
  fileList.forEach((file) => {
    if (file.indexOf('index.js') > -1) {
      return;
    }
    //区分配置类型 project model
    const type = file.indexOf(`${sep}project${sep}`) > -1 ? 'project' : 'model';
    if (type === 'project') {
      const modelKey = file.match(/\/model\/(.*?)\/project/)?.[1];
      const projectKey = file.match(/\/project\/(.*?)\.js/)?.[1];
      let modelItem = modelList.find((item) => item.model?.key === modelKey);
      if (!modelItem) {
        //初始化model数据结构
        modelItem = {};
        modelList.push(modelItem);
      }
      if (!modelItem.project) {
        // 初始化project数据结构
        modelItem.project = {};
      }
      modelItem.project[projectKey] = require(path.resolve(file));
      modelItem.project[projectKey].key = projectKey; // 注入projectKey
      modelItem.project[projectKey].modelKey = modelKey; // 注入modelKey
    }
    if (type == 'model') {
      const modelKey = file.match(/\/model\/(.*?)\/model\.js/)?.[1];
      let modelItem = modelList.find((item) => item.model?.key === modelKey);
      if (!modelItem) {
        //初始化model数据结构
        modelItem = {};
        modelList.push(modelItem);
      }
      modelItem.model = require(path.resolve(file));
      modelItem.model.key = modelKey; // 注入modelKey
    }
    // 数据的进一步处理：project 继承 model
    modelList.forEach((item) => {
      const { model, project } = item;
      if (!project) {
        return;
      }
      Object.keys(project).forEach((projectKey) => {
        project[projectKey] = projectExtendModel(model, project[projectKey]);
      });
    });
  });
  return modelList;
};
