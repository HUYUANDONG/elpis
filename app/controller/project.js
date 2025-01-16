module.exports = (app) => {
  const BaseController = require('./base')(app);
  return class ProjectController extends BaseController {
    /**
     * 获取当前projectkey获取项目配置
     * @param {object} ctx ctx上下文
     */
    async get(ctx) {
      const { proj_key: projKey } = ctx.request.query;
      const { project: ProjectService } = app.service;
      const projectConfig = await ProjectService.get({ projKey });
      if (!projectConfig) {
        this.fail(ctx, '获取项目异常', 50000);
        return;
      }
      this.success(ctx, projectConfig);
    }
    /**
     * 获取当前projectkey对应模型下的项目列表，若无则全量获取
     * @param {object} ctx ctx上下文
     */
    async getList(ctx) {
      const { proj_key: projKey } = ctx.request.query;
      const { project: ProjectService } = app.service;
      const projectList = await ProjectService.getList({ projKey });
      console.log('🚀 ~ ProjectController ~ getList ~ projectList:', projectList);
      //构造关键数据
      const dtoProjectList = projectList.map((item) => {
        const { modelKey, key, name, desc, homePage } = item;
        return { modelKey, key, name, desc, homePage };
      });
      this.success(ctx, dtoProjectList);
    }
    /**
     * 获取所有模型与项目的结构化数据
     * @param {object} ctx ctx上下文
     */
    async getModelList(ctx) {
      const { project: ProjectService } = app.service;
      const modelList = await ProjectService.getModelList();
      //构造返回结构,只返回关键数据
      const dtoModelList = modelList.reduce((preList, item) => {
        const { model, project } = item;
        //构造model关键数据
        const { key, name, desc } = model;
        const dtoModel = {
          key,
          name,
          desc,
        };
        //构造project关键数据
        const dtoProject = Object.keys(project).reduce((preObj, projectKey) => {
          const { key, name, desc, homePage } = project[projectKey];
          preObj[projectKey] = { key, name, desc, homePage };
          return preObj;
        }, {});
        // 整合返回结构
        preList.push({ model: dtoModel, project: dtoProject });
        return preList;
      }, []);
      this.success(ctx, dtoModelList);
    }
  };
};
