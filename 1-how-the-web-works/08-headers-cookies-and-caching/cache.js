const http = require("node:http");

const server = http.createServer((request, response) => {
  const held = request.headers["if-none-match"] ?? "nothing";
  console.log("server got:", request.url, "| browser holds:", held);
  response.sendDate = false;
  response.setHeader("Cache-Control", "max-age=3600");
  response.setHeader("ETag", '"v1"');
  if (held === '"v1"') {
    response.statusCode = 304;
    response.end();
  } else {
    response.setHeader("Content-Type", "text/css");
    response.end("h1 { color: darkslateblue; }\n");
  }
});

server.listen(8908);
