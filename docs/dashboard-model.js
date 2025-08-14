const { default: def } = require('ajv/dist/vocabularies/discriminator');

const dashboardConfig = {
  mode: 'dashboard', //模板类型,不同类型对应不同的模板数据结构
  name: '', //名称
  desc: '', //描述
  icon: '', //图标
  homePage: '', //首页（项目配置）
  //头部菜单
  menu: [
    {
      key: '', //菜单唯一描述
      name: '', //菜单名称
      menuType: '', // 枚举值 group/module
      //当menuType为group时
      subMenu: [
        {
          //可递归menuItem
        },
      ],
      //当menuType为module时
      moduleType: '', //枚举值 sider/iframe/custom/schema
      //当moduleType为sider时
      siderConfig: {
        menu: [
          {
            //可递归menuItem（除 moduleType 为 sider 时）
          },
        ],
      },
      //当moduleType为iframe时
      iframeConfig: {
        path: '', //iframe路径
      },
      //当moduleType为custom时
      customConfig: {
        path: '', // 自定义路由路径
      },
      // 当moduleType为schema时
      schemaConfig: {
        api: '', // 数据源API(遵循restful 规范)
        schema: {
          type: 'object',
          properties: {
            key: {
              ...schema, //标准schema配置
              type: '', //字段类型
              label: '', // 字段名称
              // 字段在table配置
              tableOption: {
                ...elTableColumnConfig, // 标准el-table-column配置
                visible: true, // 是否显示 (默认true)
                toFixed: 2, // 保留几位小数
              },
              // 字段在search-bar配置
              searchOption: {
                ...elComponentConfig, // 标准el-component-column配置
                comType: '', // 组件类型 input/select/datepicker/...
                default: '', // 默认值
                //  当comType == select
                enumList: [], // 枚举值
                //  当comType == dynamic select
                api: '', //接口地址
              },
              // 字段在不同componentsConfig配置 例如create-form
              createFormOption: {
                ...elTableColumnConfig, // 标准el-table-column配置
                comType: '', // 组件类型 input/select/datepicker/
                visible: true, // 是否显示 (默认true)
                disabled: false, // 是否禁用
                default: '', // 默认值
                //  当comType == select
                enumList: [], // 枚举值
              },
              editFormOption: {
                ...elTableColumnConfig, // 标准el-table-column配置
                comType: '', // 组件类型 input/select/datepicker/
                visible: true, // 是否显示 (默认true)
                disabled: false, // 是否禁用
                default: '', // 默认值
                //  当comType == select
                enumList: [], // 枚举值
              },
              detailPanelOption: {
                ...elTableColumnConfig, // 标准el-table-column配置
              },

              linkages: [
                {
                  action: 'show' | 'hide' | 'enable' | 'disable' | 'updateOptions' | 'custom',
                  condition: ((value, formData) => boolean).toString(), //触发条件
                  options: [] | ((targetField, formData) => []).toString(), //select、radio等的数据源
                  customAction: ((targetField, formData) => undefined).toString(), // 自定义动作
                },
              ],
            },
            // ...
          },
          required: [], // 必填字段
        },

        tableConfig: {
          headerButton: [
            {
              label: '', // 按钮名称
              eventKey: '', // 事件名
              eventOption: {
                // 当eventKey为showComponent时
                comName: '', // 组件名称
                //
              }, // 按钮事件配置
              ...elButtonConfig, // 标准el-button配置
            },
          ],
          rowButtons: [
            {
              label: '', // 按钮名称
              eventKey: '', // 事件名
              eventOption: {
                // 当eventKey为remove时
                params: {
                  // paramKey 参数的健值
                  // rowValueKey 参数值（当格式为schema::tableKey的时候，到table中找响应字段 => user_id::schema::user_id）
                  paramKey: rowValueKey,
                },
                // 当eventKey为showComponent时
                comName: '', // 组件名称
              }, // 按钮事件配置
              ...elButtonConfig, // 标准el-button配置
            },
          ],
        }, // table配置
        searchConfig: {}, // search-bar配置
        componentsConfig: {
          // create-form  表单相关配置
          createForm: {
            title: '', // 表单标题
            saveBtnText: '', // 保存按钮名称
          },
          // edit-form  表单相关配置
          editForm: {
            mainKey: '', // 表单主键 （userId，id）唯一标识要修改的对象
            title: '', // 表单标题
            saveBtnText: '', // 保存按钮名称
          },
          // detail-panel  详情面板相关配置
          detailPanel: {
            mainKey: '', // 主键 （userId，id）
            title: '', // 标题
          },
          // ...支持用户自定义拓展
        },
        // 动态组件相关配置
      },
    },
  ],
};
