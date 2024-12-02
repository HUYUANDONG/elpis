<!DOCTYPE html>
<html lang="en">
  <head>
    <title>{{ name }}</title>
    <link rel="stylesheet" href="/static/normalize.css" />
    <link rel="icon" href="/static/logo.png" ype="image/x-icon" />
  </head>
  <body>
    <h1>page1</h1>
    <input id="env" value="{{ env }}" />
    <div id="options">{{ options }}</div>
    <button onclick="onHandleClick()">发送请求</button>
  </body>
  <script src="https://cdn.bootcss.com/axios/0.18.0/axios.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/js-md5@0.8.3/src/md5.min.js"></script>
  <script type="text/javascript">
    const onHandleClick = () => {
      const s_t = Date.now();
      axios.request({
        method: 'get',
        url: '/api/project/list',
        params: { page: 1, pageSize: 10, name: '' },
        headers: {
          s_sign: md5(`defc1cce0ca94a2cbcb34637bb3cbbe5_${s_t}`),
          s_t,
        },
      });
    };
  </script>
</html>
