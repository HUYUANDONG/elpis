import { setupStore } from '@elpisStore/index';
import ElementPlus from 'element-plus';

export default {
  install(app, { libs = [] } = {}) {
    // 注册ElementPlus
    app.use(ElementPlus);
    // 注册状态管理(pinia store)
    setupStore(app);
    // 引入第三方包
    if (libs.length) {
      for (let i = 0; i < libs.length; ++i) {
        app.use(libs[i]);
      }
    }
  },
};
