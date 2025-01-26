import { createRouter, createWebHistory } from 'vue-router';
export const setupRouter = (routes) => {
  return createRouter({
    history: createWebHistory(),
    routes: routes,
  });
};
