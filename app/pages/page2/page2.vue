<template>
  <h1>page2</h1>
  <input type="text" v-model="content" />
  <div>{{ content }}</div>
</template>
<script setup>
import { ref } from 'vue';
const content = ref('');
console.log('page2 init');
</script>
<style lang="less" scoped></style>
