<template>
  <el-row class="schema-view">
    <SearchPanel v-if="searchSchema?.properties && Object.keys(searchSchema.properties).length" @search="onSearch">
    </SearchPanel>
    <TablePanel @operate="onTableOperate"></TablePanel>
  </el-row>
</template>

<script setup>
import { ref, provide } from 'vue';
import SearchPanel from './complex-view/search-panel/search-panel.vue';
import TablePanel from './complex-view/table-panel/table-panel.vue';
import { useSchema } from './hook/schema';

const { api, tableSchema, tableConfig, searchSchema, searchConfig } = useSchema();
const apiParams = ref({})
provide('schemeViewData', {
  api,
  tableSchema,
  tableConfig,
  searchSchema,
  searchConfig,
  apiParams,
})
const onSearch = (searchValObj) => {
  apiParams.value = searchValObj
}
const onTableOperate = () => {
}

</script>
<style lang="less" scoped>
.schema-view {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}
</style>
