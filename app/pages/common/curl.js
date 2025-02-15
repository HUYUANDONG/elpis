const md5 = require('md5');
import { ElMessage } from 'element-plus';
/**
 * 前端请求封装
 */
const curl = ({
  url, //请求地址
  method = 'post', //请求方法
  headers = {}, //请求头
  query = {}, //url query
  data = {}, //post body
  responseType = 'json', //返回数据类型
  timeout = 60000, //超时时间
  errorMessage = '网络异常',
}) => {
  //接口签名处理
  const signKey = 'defc1cce0ca94a2cbcb34637bb3cbbe5';
  const st = Date.now();
  const signature = md5(`${signKey}_${st}`);
  const dtoHeaders = {
    ...headers,
    s_t: st,
    s_sign: signature,

  }
  if (url.indexOf('/api/proj/') > -1 && window.projKey) {
    dtoHeaders.proj_key = window.projKey
  }
  //构造请求参数
  const ajaxSetting = {
    url,
    method,
    headers: dtoHeaders,
    params: query,
    data,
    responseType,
    timeout,
  };
  return axios
    .request(ajaxSetting)
    .then((response) => {
      const resData = response.data || {};
      // 后端api返回格式
      const { success } = resData;

      //失败
      if (!success) {
        const { message, code } = resData;

        if (code == 442) {
          ElMessage.error('请求参数异常');
        } else if (code == 445) {
          ElMessage.error('请求不合法');
        } else if (code == 445) {
          ElMessage.error('请求不合法');
        } else if (code == 446) {
          ElMessage.error('缺少项目必要参数');
        } else {
          ElMessage.error(errorMessage);
        }
        return Promise.resolve({ success, message, code });
      }
      //成功
      const { data, metadata } = resData;
      return Promise.resolve({ success, data, metadata });
    })
    .catch((error) => {
      const { message } = error;
      if (message && message.indexOf('timeout') > -1) {
        return Promise.resolve({ message: 'Request Timeout', code: 504 });
      }
      return Promise.resolve(error);
    });
};

export default curl;
