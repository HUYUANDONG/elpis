<template>
  <el-select v-model="dtoValue" v-bind="schema.option" class="select">
    <el-option v-for="item in emunList" :key="item.value" :label="item.label" :value="item.value" />
  </el-select>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import $curl from '@elpisCommon/curl';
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
onMounted(async () => {
  await fetchEmunList();
  reset();
  emit('loaded');
});
const emunList = ref([]);
const fetchEmunList = async () => {
  const res = await $curl({
    url: schema.option.api,
    method: 'get',
    data: {},
  });
  if (res?.data?.length) {
    emunList.value = res.data;
  }
};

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
