import CreateForm from './create-form/create-form.vue';
import EditForm from './edit-form/edit-form.vue';
import DetailPanel from './detail-panel/detail-panel.vue';
// 业务拓展组件配置
import BusinessComponentsConfig from '@businessComponentsConfig';
console.log('🚀 ~ BusinessComponentsConfig:', BusinessComponentsConfig);
const ComponentsConfig = {
  createForm: {
    component: CreateForm,
  },
  editForm: {
    component: EditForm,
  },
  detailPanel: {
    component: DetailPanel,
  },
};
export default {
  ...ComponentsConfig,
  ...BusinessComponentsConfig,
};
