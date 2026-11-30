const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((request, response) => {
  const file = request.url === "/" ? "/index.html" : request.url;
  const found = fs.existsSync("." + file);
  console.log(request.method, request.url, found ? 200 : 404);
  response.sendDate = false;
  if (found) {
    response.setHeader("Content-Type", "text/html");
    response.end(fs.readFileSync("." + file));
  } else {
    response.statusCode = 404;
    response.end("Not found\n");
  }
});

server.listen(8911, () => console.log("Serving on http://localhost:8911"));
