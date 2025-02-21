<template>
  <el-container class="sider-container">
    <el-aside class="aside" width="200px">
      <slot name="menu-content"></slot>
    </el-aside>
    <el-main class="main">
      <slot name="main-content"></slot>
    </el-main>
  </el-container>
</template>

<script setup></script>

<style lang="less" scoped>
.sider-container {
  height: 100%;
  .aside {
    border-right: 1px solid #e8e8e8;
  }
  .main {
    overflow: auto;
  }
}
:deep(.el-menu) {
  border-right: 0;
}
</style>
