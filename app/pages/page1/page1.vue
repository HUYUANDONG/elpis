<template>
  <h1>page1</h1>
  <el-input type="text" v-model="content"></el-input>
  <el-table :data="tableData">
    <el-table-column prop="name" label="name" width="150"></el-table-column>
  </el-table>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import $curl from '@common/curl';
const content = ref('');
const tableData = ref([]);
onMounted(async () => {
  const res = await $curl({
    url: '/api/project/list',
    method: 'get',
    query: {
      page: 1,
      pageSize: 10,
    },
  });
  tableData.value = res.data || [];
});
console.log('page1 init');
</script>
<style lang="less" scoped></style>
