import { createPinia } from 'pinia';
const pinia = createPinia();
export default pinia;
// 全局注册 store
export function setupStore(app) {
  app.use(pinia);
}
