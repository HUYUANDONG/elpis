<template>
  <SiderContainer>
    <template #menu-content>
      <el-menu mode="vertical" :default-active="activeKey" :ellipsis="false" @select="onMenuSelect">
        <template v-for="item in menuList" :key="item.key">
          <SubMenu v-if="item.subMenu && item.subMenu.length > 0" :menu-item="item"></SubMenu>
          <el-menu-item v-else :index="item.key">{{ item.name }}</el-menu-item>
        </template>
      </el-menu>
    </template>
    <template #main-content>
      <router-view></router-view>
    </template>
  </SiderContainer>
</template>

<script setup>
import SiderContainer from '@elpisWidgets/sider-container/sider-container.vue';
import SubMenu from './complex-view/sub-menu/sub-menu.vue';
import { ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMenuStore } from '@elpisStore/menu';

const route = useRoute();
const router = useRouter();
const menuStore = useMenuStore();

const menuList = ref([]);
/**
 * 设置菜单
 */
const setMenuList = () => {
  const menuItem = menuStore.findMenuItem({
    key: 'key',
    value: route.query.key,
  });
  menuList.value = menuItem?.siderConfig?.menu ?? [];
};
const activeKey = ref('');
/**
 * 设置当前激活菜单
 */
const setActiveKey = () => {
  let menuItem = menuStore.findMenuItem({
    key: 'key',
    value: route.query.sider_key,
  });
  // 如果没有找到菜单（sider_key错误，或者首次加载未旋转左侧菜单），就找第一个菜单
  if (!menuItem) {
    const hMenuItem = menuStore.findMenuItem({
      key: 'key',
      value: route.query.key,
    });
    if (hMenuItem?.siderConfig?.menu) {
      const siderMenuList = hMenuItem?.siderConfig?.menu;
      //找出左侧第一个菜单
      menuItem = menuStore.findFirstMenuItem(siderMenuList);
      if (menuItem) {
        onHandleMenuSelect(menuItem.key);
      }
    }
  }
  activeKey.value = menuItem?.key;
};

watch(
  () => route.query.key,
  () => {
    setMenuList();
    setActiveKey();
  },
);
watch(
  () => menuStore.menuList,
  () => {
    setMenuList();
    setActiveKey();
  },
  { deep: true },
);
onMounted(() => {
  setMenuList();
  setActiveKey();
});
/**
 * 用户点击菜单
 * @param {string} menuKey
 */
const onMenuSelect = (menuKey) => {
  onHandleMenuSelect(menuKey);
};
/**
 * 菜单选择事件公共方法
 * @param {string} menuKey
 */
const onHandleMenuSelect = (menuKey) => {
  const menuItem = menuStore.findMenuItem({
    key: 'key',
    value: menuKey,
  });
  const { key, moduleType, customConfig } = menuItem;
  //如果是当前菜单，不处理
  if (key == route.query.sider_key) {
    return;
  }
  const pathMap = {
    iframe: '/iframe',
    schema: '/schema',
    custom: customConfig?.path,
  };
  router.push({
    path: `/view/dashboard/sider${pathMap[moduleType]}`,
    query: {
      ...route.query,
      sider_key: key,
    },
  });
};
</script>
<style lang="less" scoped></style>
