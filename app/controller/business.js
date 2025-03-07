module.exports = (app) => {
  const BaseController = require('./base')(app);
  return class BusinessController extends BaseController {
    /**
     * 获取商品列表
     * @param {Object} ctx 上下文
     */
    async getList(ctx) {
      // const { product: BusinessService } = app.service;
      // const productList = await BusinessService.getList();
      const { page, size } = ctx.request.query;
      this.success(
        ctx,
        [
          {
            id: '1',
            name: `${ctx.projKey}-商品1`,
            price: 100,
            stock: 100,
            create_time: '2020-01-01 01:00:00',
          },
          {
            id: '2',
            name: '商品2',
            price: 200,
            stock: 200,
            create_time: '2020-01-01 02:00:00',
          },
          {
            id: '3',
            name: '商品3',
            price: 300,
            stock: 300,
            create_time: '2020-01-01 03:00:00',
          },
        ],
        { total: 3, page, size },
      );
    }
    /**
     * 删除商品
     * @param {Object} ctx 上下文
     */
    remove(ctx) {
      const { id } = ctx.request.body;
      this.success(ctx, { id });
    }
    /**
     * 创建商品
     * @param {Object} ctx
     */
    create(ctx) {
      const { name, price, stock } = ctx.request.body;
      this.success(ctx, { id: Date.now(), name, price, stock });
    }
    /**
     * 更新商品
     * @param {Object} ctx
     */
    update(ctx) {
      const { id, name, price, stock } = ctx.request.body;
      this.success(ctx, { id, name, price, stock });
    }
    /**
     * 获取商品
     * @param {Object} ctx
     */
    get(ctx) {
      const { id } = ctx.request.query;
      this.success(ctx, { id, name: `${ctx.projKey}-商品1`, price: 100, stock: 100 });
    }

    getProductEnumList(ctx) {
      this.success(ctx, [
        {
          value: '1',
          label: `${ctx.projKey}-商品1`,
        },
        {
          value: '2',
          label: '商品2',
        },
        {
          value: '3',
          label: '商品3',
        },
      ]);
    }
  };
};
