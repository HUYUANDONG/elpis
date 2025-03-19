<template>
  <el-card class="table-panel">
    <!-- operation panel -->
    <el-row v-if="tableConfig?.headerButtons?.length" justify="end" class="operation-panel">
      <el-button
        v-for="item in tableConfig.headerButtons"
        :key="item.label"
        v-bind="item"
        @click="onOperateHandle({ btnConfig: item, rowData: null })"
        >{{ item.label }}</el-button
      >
    </el-row>
    <!-- schema table (widgets 组件) -->
    <SchemaTable
      ref="schemaTableRef"
      :schema="tableSchema"
      :api="api"
      :apiParams="apiParams"
      :buttons="tableConfig?.rowButtons ?? []"
      @operate="onOperateHandle"
    ></SchemaTable>
  </el-card>
</template>

<script setup>
import { ref, inject } from 'vue';
import { ElMessageBox, ElNotification } from 'element-plus';
import $curl from '@elpisCommon/curl';
import SchemaTable from '@elpisWidgets/schema-table/schema-table.vue';

const emit = defineEmits(['operate']);
const { api, tableSchema, tableConfig, apiParams } = inject('schemeViewData');
const schemaTableRef = ref(null);
const EventHandleMap = {
  remove: removeData,
};
/**
 * 操作事件处理
 * btnConfig 按钮配置 rowData 行数据
 */
const onOperateHandle = ({ btnConfig, rowData }) => {
  const { eventKey } = btnConfig;
  if (EventHandleMap[eventKey]) {
    EventHandleMap[eventKey]({ btnConfig, rowData });
  } else {
    emit('operate', { btnConfig, rowData });
  }
};
/**
 * 删除数据
 */
function removeData({ btnConfig, rowData }) {
  const { eventOption } = btnConfig;
  if (!eventOption?.params) {
    return;
  }
  const removeKey = Object.keys(eventOption.params)[0];
  let removeValue = eventOption.params[removeKey];
  const removeValueList = removeValue.split('::');
  if (removeValueList[0] == 'schema' && removeValueList[1]) {
    removeValue = rowData[removeValueList[1]];
  }
  ElMessageBox.confirm('确认要删除吗', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    schemaTableRef.value.showLoading();
    const res = await $curl({
      url: api.value,
      method: 'delete',
      data: {
        [removeKey]: removeValue,
      },
      errorMessage: '删除失败',
    });
    schemaTableRef.value.hideLoading();
    if (!res || !res.success || !res.data) {
      return;
    }
    ElNotification({
      title: '删除成功',
      message: '删除成功',
      type: 'success',
    });

    initTableData();
  });
}
const loadTableData = async () => {
  await schemaTableRef.value.loadTableData();
};
const initTableData = async () => {
  await schemaTableRef.value.initData();
};
defineExpose({
  loadTableData,
});
</script>

<style lang="less" scoped>
.table-panel {
  flex: 1;
  margin: 10px;

  .operation-panel {
    margin-bottom: 10px;
  }
}

:deep(.el-card__body) {
  height: 500px;
  display: flex;
  flex-direction: column;
}
</style>
