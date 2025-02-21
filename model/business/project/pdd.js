module.exports = {
  name: '拼多多',
  desc: '拼多多电商系统',
  homePage: '/schema?proj_key=pdd&key=product',
  menu: [
    {
      key: 'product',
      name: '商品管理(PDD)',
    },
    {
      key: 'client',
      name: '客户管理(PDD)',
      moduleType: 'schema',
      schemaConfig: {
        api: '/api/client',
        schema: {},
      },
    },
    {
      key: 'data',
      name: '数据分析',
      menuType: 'module',
      moduleType: 'sider',
      siderConfig: {
        menu: [
          {
            key: 'analysis',
            name: '电商罗盘',
            menuType: 'module',
            moduleType: 'custom',
            customConfig: {
              path: '/todo',
            },
          },
          {
            key: 'sider-search',
            name: '信息查询',
            menuType: 'module',
            moduleType: 'iframe',
            iframeConfig: {
              path: 'https://cn.vuejs.org',
            },
          },
          {
            key: 'categories',
            name: '分类数据',
            menuType: 'group',
            subMenu: [
              {
                key: 'category-1',
                name: '一级分类',
                menuType: 'module',
                moduleType: 'custom',
                customConfig: {
                  path: '/todo',
                },
              },
              {
                key: 'category-2',
                name: '二级分类',
                menuType: 'module',
                moduleType: 'custom',
                customConfig: {
                  path: '/todo',
                },
              },
              {
                key: 'tags',
                name: '标签管理',
                menuType: 'module',
                moduleType: 'schema',
                schemaConfig: {
                  api: '/api/tags',
                  schema: {},
                },
              },
            ],
          },
        ],
      },
    },
    {
      key: 'search',
      name: '信息查询',
      menuType: 'module',

      moduleType: 'iframe',
      iframeConfig: {
        path: 'https://cn.vuejs.org',
      },
    },
  ],
};
