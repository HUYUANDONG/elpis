import _ from 'lodash';
import { ref, watch, onMounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { useMenuStore } from '@elpisStore/menu';
export const useSchema = () => {
  const route = useRoute();
  const menuStore = useMenuStore();

  const api = ref('');
  const tableSchema = ref({});
  const tableConfig = ref();
  const searchSchema = ref({});
  const searchConfig = ref();
  const components = ref({});

  //构造schemaConfig相关配置，输送给schemaView解析
  const buildData = () => {
    const { key, sider_key: siderKey } = route.query;
    const menuItem = menuStore.findMenuItem({
      key: 'key',
      value: siderKey ?? key,
    });
    if (menuItem && menuItem.schemaConfig) {
      const { schemaConfig: sConfig } = menuItem;
      //深拷贝schema，防止污染数据
      const configSchema = _.cloneDeep(sConfig.schema);
      console.log('🚀 ~ buildData ~ configSchema:', _.cloneDeep(sConfig.schema));
      api.value = sConfig.api ?? '';
      tableSchema.value = {};
      tableConfig.value = undefined;
      searchSchema.value = {};
      searchConfig.value = undefined;
      components.value = {};
      nextTick(() => {
        // 构造 tableSchema tableConfig
        tableSchema.value = buildDtoSchema(configSchema, 'table');
        tableConfig.value = sConfig.tableConfig;
        // 构造 searchSchema searchConfig
        const dtoSearchSchema = buildDtoSchema(configSchema, 'search');
        for (const key in dtoSearchSchema.properties) {
          if (route.query[key]) {
            dtoSearchSchema.properties[key].option.default = route.query[key];
          }
        }
        searchSchema.value = dtoSearchSchema;
        searchConfig.value = sConfig.searchConfig;
        const { componentsConfig } = sConfig;
        // 构造 components {createForm:{schema,config},comA:{schema:{},config:{}}}
        if (componentsConfig && Object.keys(componentsConfig).length) {
          const dtoComponents = {};
          for (const comName in componentsConfig) {
            dtoComponents[comName] = {
              schema: buildDtoSchema(configSchema, comName),
              config: componentsConfig[comName],
            };
          }
          components.value = dtoComponents;
        }
      });
    }
  };
  // 通用构建schema方法，清楚噪音（多余字段）
  const buildDtoSchema = (_schema, comName) => {
    if (!_schema.properties) {
      return {};
    }
    const dtoSchema = {
      type: 'object',
      properties: {},
    };
    //提取有效字段
    for (const key in _schema.properties) {
      const props = _schema.properties[key];
      //tableOption formOption searchOption...
      if (props[`${comName}Option`]) {
        let dtoProps = {};
        for (const pKey in props) {
          // 提取props中非option部分
          if (pKey.indexOf('Option') == -1) {
            dtoProps[pKey] = props[pKey];
          }
        }
        // 处理 comName option部分
        dtoProps = {
          ...dtoProps,
          option: props[`${comName}Option`],
        };

        // 处理required 字段名称
        const { required } = _schema;
        if (required && required.indexOf(key) > -1) {
          dtoProps.option.required = required;
        }
        dtoSchema.properties[key] = dtoProps;
      }
    }
    return dtoSchema;
  };
  watch(
    [() => route.query.key, () => route.query.sider_key, () => menuStore.menuList],
    () => {
      buildData();
    },
    {
      deep: true,
    },
  );
  onMounted(() => {
    buildData();
  });
  return {
    api,
    tableSchema,
    tableConfig,
    searchSchema,
    searchConfig,
    components,
  };
};
