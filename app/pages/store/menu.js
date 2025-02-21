import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMenuStore = defineStore('menu', () => {
  //菜单列表
  const menuList = ref([]);
  //设置菜单列表
  const setMenuList = (list) => {
    menuList.value = list;
  };
  /**
   * 找出菜单目录
   * @param {{key:string,value:string}} {key,value}  搜索字段 搜索值
   * @param {Array} mList 菜单列表
   * @returns 返回找到的菜单目录
   */
  const findMenuItem = ({ key, value }, mList = menuList.value) => {
    for (let i = 0; i < mList.length; i++) {
      const menuItem = mList[i];
      const { menuType, moduleType } = menuItem;
      if (menuItem[key] === value) {
        return menuItem;
      }
      if (menuType === 'group' && menuItem.subMenu) {
        const subMenuItem = findMenuItem({ key, value }, menuItem.subMenu);
        if (subMenuItem) {
          return subMenuItem;
        }
      }
      if (moduleType === 'sider' && menuItem.siderConfig?.menu) {
        const subMenuItem = findMenuItem({ key, value }, menuItem.siderConfig.menu);
        if (subMenuItem) {
          return subMenuItem;
        }
      }
    }
  };
  /**
   * 找出第一个菜单
   * @param {Array} mList
   */
  const findFirstMenuItem = (mList = menuList.value) => {
    if (!mList || !mList.length) return;
    let firstMenuItem = mList[0];
    if (firstMenuItem.subMenu && firstMenuItem.subMenu.length > 0) {
      firstMenuItem = findFirstMenuItem(firstMenuItem.subMenu);
    }
    return firstMenuItem;
  };
  return {
    menuList,
    setMenuList,
    findMenuItem,
    findFirstMenuItem,
  };
});
