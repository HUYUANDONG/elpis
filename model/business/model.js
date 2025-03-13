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
            id: {
              type: 'string',
              label: 'ID',
              tableOption: {
                width: 100,
                'show-overflow-tooltip': true,
              },
            },
            name: {
              type: 'string',
              label: '商品名称',
              minLength: 2,
              maxLength: 10,
              tableOption: {
                width: 100,
                'show-overflow-tooltip': true,
              },
              searchOption: {
                comType: 'dynamicSelect',
                api: '/api/proj/product_enum/list',
              },
              createFormOption: {
                comType: 'input',
                default: '哲哥牛逼!!!!!!',
              },
              editFormOption: {
                comType: 'input',
              },
              detailPanelOption: {},
            },
            price: {
              type: 'number',
              label: '价格',
              tableOption: {
                width: 100,
              },
              searchOption: {
                comType: 'select',
                emunList: [
                  { label: '100', value: 100 },
                  { label: '200', value: 200 },
                ],
              },
              createFormOption: {
                comType: 'inputNumber',
              },
              editFormOption: {
                comType: 'inputNumber',
              },
              detailPanelOption: {},
            },
            stock: {
              type: 'number',
              label: '库存',
              tableOption: {
                width: 100,
              },
              searchOption: {
                comType: 'input',
              },
              createFormOption: {
                comType: 'select',
                emunList: [
                  { label: '100', value: 100 },
                  { label: '200', value: 200 },
                ],
              },
              editFormOption: {
                comType: 'select',
                emunList: [
                  { label: '100', value: 100 },
                  { label: '200', value: 200 },
                ],
              },
              detailPanelOption: {},
            },
            create_time: {
              type: 'string',
              label: '创建时间',
              tableOption: {},
              searchOption: {
                comType: 'dateRange',
              },
              detailPanelOption: {},
            },
          },
          required: ['name'],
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
              label: '详情',
              eventKey: 'showComponent',
              eventOption: {
                comName: 'detailPanel',
              },
            },
            {
              label: '编辑',
              eventKey: 'showComponent',
              type: 'primary',
              eventOption: {
                comName: 'editForm',
              },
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
          editForm: {
            mainKey: 'id',
            title: '编辑商品',
            saveBtnText: '编辑商品',
          },
          detailPanel: {
            mainKey: 'id',
            title: '商品详情',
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
