module.exports = (app, router) => {
    const {
        view: ViewController
    } = app.controller
    //当用户输入http:ip:port/view/page时，渲染对应的页面
    router.get('/view/:page', ViewController.renderPage.bind(ViewController))
}