module.exports = {
  mode: 'dashboard',
  name: '电商系统',
  menu: [
    {
      key: 'product',
      name: '商品管理',
      menuType: 'module',
      moduleType:'schema',
      schemaConfig:{
        api:'/api/proj/product',
        schema:{
          type:'object',
          properties:{
            name:{
              type:'string',
              label:'商品名称',
              tableOption:{
                width:100,
                'show-overflow-tooltip':true
              }
            },
            price:{
              type:'number',
              label:'价格',
              tableOption:{
                width:100
              }
            },
            stock:{
              type:'number',
              label:'库存',
              tableOption:{
                width:100
              }
            },
            create_time:{
              type:'string',
              label:'创建时间',
              tableOption:{
              }
            }
          }
        },
        tableConfig:{
          headerButtons:[
            {
              label:'添加商品',
              eventKey:'showComponent',
              type:'primary',
              plain:true
            }
          ],
          rowButtons:[
            {
              label:'编辑',
              eventKey:'showComponent',
              type:'primary',
            },
            {
              label:'删除',
              eventKey:'remove',
              type:'danger',
              eventOption:{
                params:{
                  id:'schema::id'
                }
              }
            }
          ],
        }

      }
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
