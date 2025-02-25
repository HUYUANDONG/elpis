<template>
  <el-drawer v-model="isShow" direction="rtl" :size="550" />
</template>
<script setup>
import { ref, inject } from 'vue';

const name = ref('createForm');

const isShow = ref(false);
const show = (rowData) => {
  isShow.value = true;
};
// 接受的属性
const { components } = inject('schemeViewData');

defineExpose({
  name,
  show,
});
</script>
<style scoped lang="less"></style>
