<template>
  <el-config-provider :locale="zhCn">
    <HeaderView :proj-name="projName" @menu-select="onMenuSelect">
      <template #main-content>
        <router-view />
      </template>
    </HeaderView>
  </el-config-provider>
</template>
<script setup>
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import HeaderView from './complex-view/header-view/header-view.vue';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import $curl from '@elpisCommon/curl';
import { useMenuStore } from '@elpisStore/menu';
import { useProjectStore } from '@elpisStore/project';

const route = useRoute();
const router = useRouter();
const menuStore = useMenuStore();
const projectStore = useProjectStore();

onMounted(async () => {
  getProjectList();
  getProjectConfig();
});
const projName = ref('');

//请求 /api/project/list 接口, 缓存到project-store中
async function getProjectList() {
  const res = await $curl({
    url: '/api/project/list',
    method: 'get',
    query: {
      proj_key: route.query.proj_key,
    },
    errorMessage: '获取项目列表失败',
  });
  if (!res || !res.data || !res.success) {
    return;
  }
  projectStore.setProjectList(res.data);
}
//请求 /api/project 接口, 缓存到menu-store中
async function getProjectConfig() {
  const res = await $curl({
    url: '/api/project',
    method: 'get',
    query: {
      proj_key: route.query.proj_key,
    },
    errorMessage: '获取项目配置失败',
  });
  if (!res || !res.data || !res.success) {
    return;
  }
  const { name, menu = [] } = res.data;
  projName.value = name;
  menuStore.setMenuList(menu);
}
// 菜单点击回调事件
const onMenuSelect = (menuItem) => {
  const { key, moduleType, customConfig } = menuItem;
  //如果是当前页面不处理
  if (key == route.query.key) {
    return;
  }
  const pathMap = {
    iframe: '/iframe',
    sider: '/sider',
    schema: '/schema',
    custom: customConfig?.path,
  };
  router.push({
    path: '/view/dashboard' + pathMap[moduleType],
    query: {
      proj_key: route.query.proj_key,
      key,
    },
  });
};
</script>
<style lang="less" scoped>
:deep(.el-main) {
  padding: 0;
}
</style>
