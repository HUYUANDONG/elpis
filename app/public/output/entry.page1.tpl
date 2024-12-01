<!DOCTYPE html>
<html lang="en">
<head>
    <title>{{name}}</title>
    <link rel="stylesheet" href="/static/normalize.css">
</head>
<body>
    <h1>page1</h1>
    <input id="env"  value="{{ env }}"/>
    <div id="options" >{{options}}</div>
    <button onclick="onHandleClick()">发送请求</button>
</body>
    <script src="https://cdn.bootcss.com/axios/0.18.0/axios.min.js"></script>
    <script type="text/javascript">
        const onHandleClick = () => {
            axios.get('/api/project/list').then(res => {
                console.log(res)
            })
        }
    </script>

</html>