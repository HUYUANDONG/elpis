<template>
  <el-date-picker
    v-model="dtoValue"
    v-bind="schema.option"
    type="daterange"
    range-separator="至"
    start-placeholder="开始日期"
    end-placeholder="结束日期"
    class="data-range"
  />
</template>

<script setup>
import { ref, onMounted } from 'vue';
import moment from 'moment';
const { schemaKey, schema } = defineProps({
  schemaKey: String,
  schema: Object,
});

const emit = defineEmits(['loaded']);

// 日期值
const dtoValue = ref([]);
// 获取组件值
const getValue = () => {
  return dtoValue?.value?.length == 2
    ? {
        [`${schemaKey}_start`]: moment(dtoValue.value[0]).format('YYYY-MM-DD'),
        [`${schemaKey}_end`]: moment(dtoValue.value[1]).format('YYYY-MM-DD'),
      }
    : {};
};
// 重置
const reset = () => {
  dtoValue.value = schema?.option?.default ?? [];
};

onMounted(() => {
  reset();
  emit('loaded');
});
// 暴露方法
defineExpose({
  getValue,
  reset,
});
</script>
