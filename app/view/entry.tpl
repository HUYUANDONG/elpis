<!DOCTYPE html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <link rel="stylesheet" href="/static/normalize.css" />
    <link rel="icon" href="/static/logo.png" ype="image/x-icon" />
    <title>{{ name }}</title>
  </head>
  <body>
    <div id="root"></div>
    <input id="projKey" value="{{ projKey }}"  style="display: none;" />
  </body>
  <script type="text/javascript">
    try {
      window.projKey = document.getElementById("projKey").value;
    } catch (e) {
    }
  </script>
</html>
