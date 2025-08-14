module.exports = (app) => {
  const BaseService = require('./base')(app);
  const modelList = require('../../model/index.js')(app);
  return class ProjectService extends BaseService {
    /**
     * 根据projKey获取项目配置
     * @param {Object}  projKey 项目key
     */
    async get({ projKey }) {
      const projectConfig = modelList.find((item) => item.project[projKey])?.project[projKey];
      console.log('🚀 ~ get ~ projectConfig:', projectConfig);
      return projectConfig;
    }
    /**
     * 获取当前projectkey对应模型下的项目列表，若无则全量获取
     * @param {Object} projKey 项目key
     */
    async getList({ projKey }) {
      const projectList = modelList.reduce((preList, item) => {
        const { project } = item;
        //若存在projKey,则只返回同模型下的项目,否则返回所有项目
        if (projKey && !project[projKey]) {
          return preList;
        }
        for (const pKey in project) {
          preList.push(project[pKey]);
        }
        return preList;
      }, []);
      return projectList;
    }
    /**
     * 获取所有模型与项目的结构化数据
     */
    async getModelList() {
      return modelList;
    }
  };
};
