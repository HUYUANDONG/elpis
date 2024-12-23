import { createRouter, createWebHashHistory } from 'vue-router';
export const setupRouter = (routes) => {
  return createRouter({
    history: createWebHashHistory(),
    routes: routes,
  });
};
