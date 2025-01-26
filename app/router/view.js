module.exports = (app, router) => {
  const { view: viewController } = app.controller;
  //当用户输入http:ip:port/view/page时，渲染对应的页面
  router.get('/view/:page', viewController.renderPage.bind(viewController));
    //当用户输入http:ip:port/view/page/xx/xx/*时，渲染对应的页面
  router.get('/view/:page/*', viewController.renderPage.bind(viewController));
};
