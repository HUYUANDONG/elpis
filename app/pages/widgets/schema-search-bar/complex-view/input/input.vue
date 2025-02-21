<template>
  <el-input v-model="dtoValue" class="input" v-bind="schema.option" />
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
.input {
  width: 200px;
}
</style>
