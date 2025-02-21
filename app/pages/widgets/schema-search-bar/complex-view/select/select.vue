<template>
  <el-select v-model="dtoValue" v-bind="schema.option" class="select">
    <el-option v-for="item in schema.option?.emunList" :key="item.value" :label="item.label" :value="item.value" />
  </el-select>
</template>
<script setup>
import { ref, onMounted } from 'vue';
const { schemaKey, schema } = defineProps({
  schemaKey: String,
  schema: Object,
});
const emit = defineEmits(['loaded']);
const dtoValue = ref();
const getValue = () => {
  return dtoValue.value != undefined
    ? {
        [schemaKey]: dtoValue.value,
      }
    : {};
};
const reset = () => {
  dtoValue.value = schema?.option?.default;
};
onMounted(() => {
  reset();
  emit('loaded');
});
defineExpose({
  getValue,
  reset,
});
</script>
<style scoped lang="less">
.select {
  width: 200px;
}
</style>
