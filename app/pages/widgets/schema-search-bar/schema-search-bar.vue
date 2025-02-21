<template>
  <el-form v-if="schema && schema.properties" inline class="schema-search-bar">
    <!-- 动态组件区域 -->
    <el-form-item v-for="(schemaItem, key) in schema.properties" :key="key" :label="schemaItem.label">
      <component :ref="handleSearchComList" :is="SearchItemConfig[schemaItem.option?.comtype]?.component"
        :schema="schemaItem" :schemaKey="key" @load="handleChildLoad" />
    </el-form-item>
    <!-- 操作区域 -->
    <el-form-item>
      <el-button type="primary" @click="search" class="search-btn">搜索</el-button>
      <el-button @click="reset" class="reset-btn">重置</el-button>
    </el-form-item>
  </el-form>
</template>
<script setup>
import { ref, toRefs } from 'vue';
import SearchItemConfig from './search-item-config';
const props = defineProps({
  /**
   * schema 结构
   * 
   *  {
        type: 'object',
        properties: {
          key: {
            ...schema, //标准schema配置
            type: '', //字段类型
            label: '', // 字段名称
            option: {
              ...elComponentConfig, // 标准el-component-column配置
              comtype:'', // 组件类型 input/select/datepicker/
              default:'',// 默认值
            },
          },
          // ...
        }
      },
   */
  schema: {
    type: Object,
  }
})

const { schema } = toRefs(props);
const emit = defineEmits(['load', 'search', 'reset']);
const searchComList = ref([])
const handleSearchComList = (el) => {
  searchComList.value.push(el)
}
/**
 * 获取表单数据
 */
const getValue = () => {
  let dtoValue = {}
  searchComList.value.forEach((component) => {
    dtoValue = {
      ...dtoValue,
      ...component.getValue()
    }
  })
  return dtoValue
}
/**
 * 子组件加载计数
 */
const childComLoadCount = ref(0)
const handleChildLoad = () => {
  childComLoadCount.value++
  if (childComLoadCount.value >= Object.keys(schema?.value?.properties ?? {}).length) {
    emit('load', getValue())
  }
}
const search = () => {
  emit('search', getValue());

}
const reset = () => {
  searchComList.value.forEach((component) => {
    component.reset()
  })
  emit('reset');
}

defineExpose({
  search,
  reset,
  getValue
})

</script>
<style lang="less" scoped>
.schema-search-bar {
  min-width: 500px;

  .search-btn {
    width: 100px;
  }

  .reset-btn {
    width: 100px;
  }
}
</style>