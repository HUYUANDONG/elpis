/**
 * 项目相关处理
 * @param {Object} app 
 */
module.exports = (app) => {
    return async (ctx, next) => {
        //只对业务 api 进行处理
        if (ctx.path.indexOf('/api/proj/') == -1) {
            return await next();
        }
        // 获取projKey
        const { proj_key: projKey } = ctx.request.headers;
        if (!projKey) {
            ctx.status = 200
            ctx.body = {
                code: 446,
                message: 'proj_key is not found',
                success: false
            }
            return
            // this.fail(ctx,'获取项目异常',50000);
            // return;
        }
        ctx.projKey = projKey;
        await next();
    }


};