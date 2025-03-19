<template>
  <el-drawer v-model="isShow" direction="rtl" :size="550">
    <template #header>
      <span>{{ title }}</span>
    </template>
    <template #default>
      <SchemaForm ref="schemaFormRef" v-loading="loading" :schema="components[name]?.schema" />
    </template>
    <template #footer>
      <el-button @click="close"> 取消 </el-button>
      <el-button type="primary" @click="save">
        {{ saveBtnText }}
      </el-button>
    </template>
  </el-drawer>
</template>
<script setup>
import { ref, inject } from 'vue';
import SchemaForm from '@elpisWidgets/schema-form/schema-form.vue';
import $curl from '@elpisCommon/curl';
import { ElNotification } from 'element-plus';
const { api, components } = inject('schemeViewData');
const emit = defineEmits(['command']);
const name = ref('createForm');

const isShow = ref(false);
const title = ref('');
const saveBtnText = ref('');
const show = () => {
  const { config } = components.value[name.value];
  title.value = config.title;
  saveBtnText.value = config.saveBtnText;
  isShow.value = true;
};
const close = () => {
  isShow.value = false;
};
const schemaFormRef = ref();
const loading = ref(false);
const save = async () => {
  if (loading.value) return;
  // 校验
  if (!schemaFormRef.value.validate()) {
    return;
  }
  loading.value = true;
  const res = await $curl({
    url: api.value,
    method: 'post',
    data: { ...schemaFormRef.value.getValue() },
  });
  loading.value = false;
  if (!res || !res.success) {
    return;
  }
  ElNotification.success({
    title: '成功',
    message: '创建成功',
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
