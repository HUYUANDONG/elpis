import { createApp } from 'vue';
import 'element-plus/theme-chalk/index.css';
import 'element-plus/theme-chalk/dark/css-vars.css';
import '@elpisPages/assets/style/custom.css';
import setupPlugins from '@elpisPlugins/index';
import { setupRouter } from '@elpisRouter/index';

/**
 * vue页面主入口 用于启动vue
 * @param {PageComponent} PageComponent 入口组件
 * @param {Array} routes 路由列表
 * @param {Array} libs 页面依赖的第三方包
 *
 */
export default (PageComponent, { routes = [], libs = [] } = {}) => {
  const app = createApp(PageComponent);
  // 注册插件
  app.use(setupPlugins, { libs });
  // 全局注册 router
  if (routes.length) {
    const router = setupRouter(routes);
    app.use(router);
    // 等待路由准备好后再挂载应用
    router.isReady().then(() => {
      app.mount('#root');
    });
  } else {
    app.mount('#root');
  }
};
