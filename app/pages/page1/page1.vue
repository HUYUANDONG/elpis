<template>
  <h1>page1</h1>
  <input type="text" v-model="content" />
  <img src="./test.png" />
  <div>{{ content }}</div>
  333
</template>
<script setup>
import { ref } from 'vue';
const content = ref('');
console.log('page1 init');
</script>
<style lang="less" scoped></style>
