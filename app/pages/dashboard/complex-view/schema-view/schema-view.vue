<template>
  <el-row class="schema-view">
    <SearchPanel></SearchPanel>
    <TablePanel></TablePanel>
  </el-row>
</template>

<script setup>
import { provide } from 'vue';
import SearchPanel from './complex-view/search-panel/search-panel.vue';
import TablePanel from './complex-view/table-panel/table-panel.vue';
import { useSchema } from './hook/schema';

const { api, tableSchema, tableConfig } = useSchema();
provide('schemeViewData', {
  api,
  tableSchema,
  tableConfig
})

</script>
<style lang="less" scoped>
.schema-view {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}
</style>
