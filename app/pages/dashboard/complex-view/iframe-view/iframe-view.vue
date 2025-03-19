<template>
  <iframe src="https://cn.vuejs.org/" width="100%" height="100%" class="iframe"></iframe>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useMenuStore } from '@elpisStore/menu';

const route = useRoute();
const menuStore = useMenuStore();
watch(
  [() => route.query.key, () => route.query.proj_key, () => menuStore.menuList],
  () => {
    setPath();
  },
  { deep: true },
);
onMounted(() => {
  setPath();
});

const path = ref('');
const setPath = () => {
  const { key, sider_key: siderKey } = route.query;
  const menuItem = menuStore.findMenuItem({
    key: 'key',
    value: siderKey ?? key,
  });
  path.value = menuItem?.iframeConfig?.path ?? '';
};
</script>
<style lang="less" scoped>
.frame {
  border: 0;
}
</style>
