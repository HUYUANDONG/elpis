<template>
  <div class="schema-table">
    <el-table class="table" v-if="schema && schema.properties" :data="tableData" :loading="loading">
      <template v-for="(schemaItem, key) in schema.properties" :key="key">
        <el-table-column
          v-if="schemaItem.option.visible !== false"
          :prop="key"
          :label="schemaItem.label"
          :v-bind="schemaItem.option"
        >
        </el-table-column>
      </template>
      <el-table-column v-if="buttons?.length" label="操作" fixed="right" :width="operationWidth">
        <template #default="scoped">
          <el-button
            v-for="item in buttons"
            link
            v-bind="item"
            :key="item.label"
            @click="operationHandle({ btnConfig: item, rowData: scoped.row })"
          >
            {{ item.label }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-row justify="end">
      <el-pagination
        class="pagination"
        :page-sizes="[10, 20, 50, 100, 200]"
        :page-size="pageSize"
        :current-page="currentPage"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="onSizeChange"
        @current-change="onCurrentChange"
      ></el-pagination>
    </el-row>
  </div>
</template>
<script setup>
import { toRefs, ref, onMounted, watch, computed } from 'vue';
import $curl from '@elpisCommon/curl';

const props = defineProps({
  /**
   * schema 配置
   * @example
   * {
        type: 'object',
        properties: {
        key: {
          ...schema, //标准schema配置
          type: '', //字段类型
          label: '', // 字段名称
          // 字段在table配置
          option: {
             ...elTableColumnConfig, // 标准el-table-column配置
             visible: true, // 是否显示 (默认true)
            }
          },
          // ...
        }
      },
   * 
   */
  schema: {
    type: Object,
  },
  /**
   * api地址
   */
  api: {
    type: String,
  },
  /**
   * api参数
   */
  apiParams: {
    type: Object,
  },
  /**
   * 按钮配置
   * @example
   * [
   *  {
        label:'',// 按钮名称
        ventKey:'',// 事件名
        eventOption: {},// 按钮事件配置
        ...elButtonConfig // 标准el-button配置
       }
   * ]
   */
  buttons: {
    type: Array,
  },
});
const { schema, api, buttons, apiParams } = toRefs(props);
const emit = defineEmits(['operate']);
//计算操作拦宽度
const operationWidth = computed(() => {
  return buttons.value?.length
    ? buttons.value.reduce((pre, cur) => {
        return pre + cur.label.length * 18;
      }, 50)
    : 50;
});
const loading = ref(false);
const tableData = ref([]);
const currentPage = ref(1);
const total = ref(0);
const pageSize = ref(50);
onMounted(() => {
  initData();
});
watch(
  [api, schema, apiParams],
  () => {
    initData();
  },
  { deep: true },
);
const initData = async () => {
  currentPage.value = 1;
  pageSize.value = 50;
  total.value = 0;
  await loadTableData();
};
let timerId = null;
const loadTableData = () => {
  clearTimeout(timerId);
  timerId = setTimeout(async () => {
    await fetchTableData();
    timerId = null;
  }, 100);
};
const fetchTableData = async () => {
  if (!api.value) {
    return;
  }
  showLoading();
  const res = await $curl({
    url: api.value + '/list',
    method: 'get',
    query: {
      page: currentPage.value,
      size: pageSize.value,
      ...apiParams.value,
    },
    errorMessage: '获取数据失败',
  });
  hideLoading();
  if (!res || !res.success || !Array.isArray(res.data)) {
    return;
  }
  tableData.value = buildTableData(res.data);
  total.value = res.metadata.total;
};
/**
 * 处理接口返回的table数据
 * @param {Array} listData
 */
const buildTableData = (listData) => {
  if (!schema.value?.properties) {
    return listData;
  }
  return listData.map((rowData) => {
    for (const rowKey in rowData) {
      const schemaItem = schema.value.properties[rowKey];
      // 处理toFixed 后续还会有很多拓展
      if (schemaItem?.option?.toFixed) {
        rowData[rowKey] = rowData[rowKey].toFixed && rowData[rowKey].toFixed(schemaItem.option.toFixed);
      }
    }
    return rowData;
  });
};
/**
 * 显示loading
 */
const showLoading = () => {
  loading.value = true;
};
/**
 * 隐藏loading
 */
const hideLoading = () => {
  loading.value = false;
};
/**
 * 操作按钮点击事件
 * @param {Object} btnConfig 按钮配置
 * @param {Object} rowData 行数据
 */
const operationHandle = ({ btnConfig, rowData }) => {
  emit('operate', { btnConfig, rowData });
};
/**
 * 每页展示数量改变
 * @param {Number} val
 */
const onSizeChange = (val) => {
  pageSize.value = val;
  loadTableData();
};
/**
 * 当前页改变
 * @param {Number} val
 */
const onCurrentChange = (val) => {
  currentPage.value = val;
  loadTableData();
};

defineExpose({
  initData,
  loadTableData,
  showLoading,
  hideLoading,
});
</script>
<style lang="less" scoped>
.schema-table {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;

  .table {
    flex: 1;
  }

  .pagination {
    margin: 10px 0;
    text-align: right;
  }
}
</style>
