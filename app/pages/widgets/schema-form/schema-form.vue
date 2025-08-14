<template>
  <el-row v-if="schema && schema.properties" class="schema-form">
    <template v-for="(scheamItem, key) in schema.properties" :key="key">
      <component
        :is="FormItemConfig[scheamItem.option?.comType]?.component"
        v-show="scheamItem.option.visible !== false"
        ref="formComListRef"
        class="schema-form-item"
        :schema="scheamItem"
        :model="model ? model[key] : undefined"
        :schema-key="key"
        @field-change="handleFieldChange"
      />
    </template>
  </el-row>
</template>
<script setup>
import { ref, toRefs, provide } from 'vue';
import FormItemConfig from './form-item-config.js';
import Ajv from 'ajv';
const ajv = new Ajv();
provide('ajv', ajv);
const emit = defineEmits(['update-form-field']);
const props = defineProps({
  /**
     * schema 结构
     * {
     *  type: 'object',
          properties: {
            key: {
              ...schema, //标准schema配置
              type: '', //字段类型
              label: '', // 字段名称
              option: {
                ...elTableColumnConfig, // 标准el-table-column配置
                comType: '', // 组件类型 input/select/datepicker/
                visible: true, // 是否显示 (默认true)
                required: false, // 是否必填
                disabled: false, // 是否禁用
                default: '', // 默认值
                //  当comType == select
                enumList: [], // 枚举值
              },
            },
            // ...
          },
        }
     */
  schema: {
    type: Object,
  },
  /**
   * 表单数据
   */
  model: {
    type: Object,
  },
});
const { schema } = toRefs(props);
// const schema = ref({ ...propSchema.value });

const formComListRef = ref([]);
/**
 * 表单校验
 */
const validate = () => {
  return formComListRef.value.every((item) => {
    return item.validate();
  });
};
/**
 * 获取表单数据
 */
const getValue = () => {
  return formComListRef.value.reduce((prev, item) => {
    return { ...prev, ...item.getValue() };
  }, {});
};

/**
 *  字段联动变化处理
 * @param {fieldName} fieldName 字段名称
 * @param {value} value 字段值
 */
const handleFieldChange = ({ fieldName, value }) => {
  console.log('🚀 ~ handleFieldChange ~ fieldName:', schema.value);
  // 处理联动
  if (schema.value.properties[fieldName]?.linkages?.length) {
    emit('update-form-field', { linkages: schema.value.properties[fieldName].linkages, currentValue: value });
  }
};

defineExpose({
  validate,
  getValue,
});
</script>
<style lang="less">
.schema-form {
  .schema-form-item {
    margin-bottom: 20px;
    min-width: 500px;
    .item-label {
      margin-right: 15px;
      min-width: 70px;
      text-align: right;
      font-size: 14px;
      color: #fff;
      word-break: keep-all;
      .required {
        color: #f56c6c;
        padding-left: 4px;
        font-size: 14px;
      }
    }
    .item-value {
      .component {
        width: 320px;
      }
      .valid-border {
        .el-input__wrapper {
          border: 1px solid #f93f3f;
          box-shadow: 0 0 0 0;
        }
        .el-select__wrapper {
          border: 1px solid #f93f3f;
          box-shadow: 0 0 0 0;
        }
      }
    }
    .valid-tips {
      margin-left: 10px;
      height: 36px;
      line-height: 36px;
      overflow: hidden;
      font-size: 12px;
      color: #f93f3f;
    }
  }
}
</style>
