<template>
  <el-drawer
    v-model="isShow"
    direction="rtl"
    :size="550"
  >
    <template #header>
      <span>{{ title }}</span>
    </template>
    <template #default>
      <SchemaForm
        ref="schemaFormRef"
        v-loading="loading"
        :schema="components[name]?.schema"
        :model="dtoValue"
      />
    </template>
    <template #footer>
      <el-button @click="close">
        取消
      </el-button>
      <el-button
        type="primary"
        @click="save"
      >
        {{ saveBtnText }}
      </el-button>
    </template>
  </el-drawer>
</template>
<script setup>
import { ref, inject } from 'vue';
import SchemaForm from '@widgets/schema-form/schema-form.vue';
import $curl from '@common/curl';
import { ElNotification } from 'element-plus';
const { api, components } = inject('schemeViewData');
const emit = defineEmits(['command']);
const name = ref('editForm');

const isShow = ref(false);
const title = ref('');
const saveBtnText = ref('');
const mainKey = ref('');
const mainValue = ref();
const dtoValue = ref({});
const show = (rowData) => {
  const { config } = components.value[name.value];
  title.value = config.title;
  saveBtnText.value = config.saveBtnText;
  mainKey.value = config.mainKey; // 表单主键
  mainValue.value = rowData[mainKey.value]; // 表单主键值
  dtoValue.value = {}; // 表单数据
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

const close = () => {
  isShow.value = false;
};
const schemaFormRef = ref();
const save = async () => {
  if (loading.value) return;

  // 校验
  if (!schemaFormRef.value.validate()) {
    return;
  }
  loading.value = true;
  const res = await $curl({
    url: api.value,
    method: 'put',
    data: { [mainKey.value]: mainValue.value, ...schemaFormRef.value.getValue() },
  });
  loading.value = false;
  if (!res || !res.success) {
    return;
  }
  ElNotification.success({
    title: '成功',
    message: '修改成功',
  });
  close();
  // 刷新表格数据
  emit('command', {
    event: 'loadTableData',
  });
};
defineExpose({
  name,
  show,
});
</script>
<style scoped lang="less"></style>
