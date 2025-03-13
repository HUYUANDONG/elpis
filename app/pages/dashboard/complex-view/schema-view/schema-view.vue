<template>
  <el-row class="schema-view">
    <SearchPanel v-if="searchSchema?.properties && Object.keys(searchSchema.properties).length" @search="onSearch" />
    <TablePanel ref="tablePanelRef" @operate="onTableOperate" />
    <component
      :is="ComponentsConfig[key]?.component"
      v-for="(item, key) in components"
      :key="key"
      ref="comListRef"
      @command="onComponentCommand"
    />
  </el-row>
</template>

<script setup>
import { ref, provide } from 'vue';
import SearchPanel from './complex-view/search-panel/search-panel.vue';
import TablePanel from './complex-view/table-panel/table-panel.vue';
import ComponentsConfig from './components/components-config.js';
import { useSchema } from './hook/schema';

const { api, tableSchema, tableConfig, searchSchema, searchConfig, components } = useSchema();
const apiParams = ref({});
provide('schemeViewData', {
  api,
  tableSchema,
  tableConfig,
  searchSchema,
  searchConfig,
  apiParams,
  components,
});
const tablePanelRef = ref(null);
const comListRef = ref([]);

const onSearch = (searchValObj) => {
  apiParams.value = searchValObj;
};
// 动态展示组建组件
const showComponent = ({ btnConfig, rowData }) => {
  const { comName } = btnConfig.eventOption;
  if (!comName) {
    return;
  }
  const comRef = comListRef.value.find((item) => item.name == comName);
  if (!comRef || typeof comRef.show !== 'function') {
    return;
  }
  comRef.show(rowData);
};
// table 事件映射
const EventHanderMap = {
  showComponent: showComponent,
};
const onTableOperate = ({ btnConfig, rowData }) => {
  const { eventKey } = btnConfig;
  if (EventHanderMap[eventKey]) {
    EventHanderMap[eventKey]({ btnConfig, rowData });
  }
};
// 响应组件事件
const onComponentCommand = (data) => {
  const { event } = data;
  if (event == 'loadTableData') {
    tablePanelRef.value.loadTableData();
  }
};
</script>
<style lang="less" scoped>
.schema-view {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}
</style>
