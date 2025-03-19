<template>
  <el-drawer v-model="isShow" direction="rtl" :size="550">
    <template #header>
      <span>{{ title }}</span>
    </template>
    <template #default>
      <el-card v-loading="loading" shadow="always" class="detail-panel">
        <el-row v-for="(item, key) in components[name]?.schema?.properties" :key="key" class="row-item">
          <el-col :span="8">
            <span>{{ item.label }}:</span>
          </el-col>
          <el-col :span="16">
            <span>{{ dtoValue[key] }}</span>
          </el-col>
        </el-row>
      </el-card>
    </template>
  </el-drawer>
</template>

<script setup>
import { ref, inject } from 'vue';
import $curl from '@elpisCommon/curl';

const { api, components } = inject('schemeViewData');
const name = ref('detailPanel');
const isShow = ref(false);
const title = ref('');
const mainKey = ref('');
const mainValue = ref();
const dtoValue = ref({});
const show = (rowData) => {
  const { config } = components.value[name.value];
  title.value = config.title;
  mainKey.value = config.mainKey; // 主键
  mainValue.value = rowData[mainKey.value]; // 主键值
  dtoValue.value = {}; // 数据
  isShow.value = true;
  fetchFormData();
};
const loading = ref(false);
// 获取表单数据
const fetchFormData = async () => {
  if (loading.value) return;
  loading.value = true;
  const res = await $curl({
    url: api.value,
    method: 'get',
    query: {
      [mainKey.value]: mainValue.value,
    },
  });
  loading.value = false;
  if (!res || !res.success || !res.data) {
    return;
  }
  dtoValue.value = res.data;
};

defineExpose({
  show,
  name,
});
</script>

<style scoped lang="less">
.detail-panel {
  padding: 20px;
  .row-item {
    margin-bottom: 10px;
    font-size: 16px;
    color: #fff;
  }
}
</style>
