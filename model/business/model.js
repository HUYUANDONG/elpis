module.exports = {
  mode: 'dashboard',
  name: '电商系统',
  menu: [
    {
      key: 'product',
      name: '商品管理',
      menuType: 'module',
      moduleType: 'schema',
      schemaConfig: {
        api: '/api/proj/product',
        schema: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              label: '商品名称',
              tableOption: {
                width: 100,
                'show-overflow-tooltip': true,
              },
              searchOption: {
                comtype: 'dynamicSelect',
                api: '/api/proj/product_enum/list',
              },
            },
            price: {
              type: 'number',
              label: '价格',
              tableOption: {
                width: 100,
              },
              searchOption: {
                comtype: 'select',
                emunList: [
                  { label: '100', value: 100 },
                  { label: '200', value: 200 },
                ],
              },
            },
            stock: {
              type: 'number',
              label: '库存',
              tableOption: {
                width: 100,
              },
              searchOption: {
                comtype: 'input',
              },
            },
            create_time: {
              type: 'string',
              label: '创建时间',
              tableOption: {},
              searchOption: {
                comtype: 'dateRange',
              },
            },
          },
        },
        tableConfig: {
          headerButtons: [
            {
              label: '添加商品',
              eventKey: 'showComponent',
              eventOption: {
                comName: 'createForm',
              },
              type: 'primary',
              plain: true,
            },
          ],
          rowButtons: [
            {
              label: '编辑',
              eventKey: 'showComponent',
              type: 'primary',
            },
            {
              label: '删除',
              eventKey: 'remove',
              type: 'danger',
              eventOption: {
                params: {
                  id: 'schema::id',
                },
              },
            },
          ],
        },
        componentsConfig: {
          createForm: {
            title: '添加商品',
            saveBtnText: '添加商品',
          },
        },
      },
    },
    {
      key: 'order',
      name: '订单管理',
      menuType: 'module',
      moduleType: 'custom',
      customConfig: {
        path: '/todo',
      },
    },
    {
      key: 'client',
      name: '客户管理',
      menuType: 'module',
      moduleType: 'custom',
      customConfig: {
        path: '/todo',
      },
    },
  ],
};
