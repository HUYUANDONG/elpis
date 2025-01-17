<template>
  <HeaderContainer :title="projName">
    <template #menu-content>
      <!-- 根据 menuStore.menuList 渲染 -->
      <el-menu mode="horizontal" :default-active="activeKey" :ellipsis="false" @select="onMenuSelect">
        <template v-for="item in menuStore.menuList" :key="item.key">
          <SubMenu v-if="item.subMenu && item.subMenu.length > 0" :menu-item="item"></SubMenu>
          <el-menu-item v-else :index="item.key">{{ item.name }}</el-menu-item>
        </template>
      </el-menu>
    </template>
    <template #setting-content>
      <!-- 根据 projectStore.menuList 渲染 -->
      <el-dropdown @command="onHandleProjectCommand">
        <span class="project-list">
          {{ projName }}
          <el-icon v-if="projectStore.projectList.length > 1" class="el-icon--right">
            <ArrowDown />
          </el-icon>
        </span>
        <template v-if="projectStore.projectList.length > 1" #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="item in projectStore.projectList"
              :key="item.key"
              :command="item.key"
              :disabled="item.name === projName"
            >
              {{ item.name }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </template>
    <template #main-content>
      <slot name="main-content"></slot>
    </template>
  </HeaderContainer>
</template>
<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import HeaderContainer from '@widgets/header-container/header-container.vue';
import { ArrowDown } from '@element-plus/icons-vue';
import SubMenu from './complex-view/sub-menu/sub-menu.vue';
import { useMenuStore } from '@store/menu';
import { useProjectStore } from '@store/project';
const route = useRoute();
const menuStore = useMenuStore();
const projectStore = useProjectStore();

defineProps({
  projName: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['menu-select']);

const activeKey = ref('');
/**
 * 设置当前激活菜单
 */
const setActiveKey = () => {
  const menuItem = menuStore.findMenuItem({
    key: 'key',
    value: route.query.key,
  });
  activeKey.value = menuItem?.key;
};
watch(
  () => route.query.key,
  () => {
    setActiveKey();
  },
);
watch(
  () => menuStore.menuList,
  () => {
    setActiveKey();
  },
  { deep: true },
);
onMounted(() => {
  setActiveKey();
});

/**
 * 菜单点击事件
 * @param {string} menuKey 菜单key
 */

const onMenuSelect = (menuKey) => {
  const menuItem = menuStore.findMenuItem({
    key: 'key',
    value: menuKey,
  });
  if (menuItem) {
    emit('menu-select', menuItem);
  }
};
/**
 * 切换项目
 * @param {string} projKey 项目key
 */
const onHandleProjectCommand = (projKey) => {
  const projectItem = projectStore.projectList.find((item) => item.key === projKey);
  if (!projectItem || !projectItem.homePage) return;
  const { origin, pathname } = window.location;
  window.location.replace(`${origin}${pathname}#${projectItem.homePage}`);
  window.location.reload();
};
</script>
<style lang="less" scoped>
.project-list {
  margin-right: 20px;
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
  outline: none;
}
:deep(.el-menu--horizontal.el-menu) {
  border-bottom: 0;
}
</style>
