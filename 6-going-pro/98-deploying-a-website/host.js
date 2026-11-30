const http = require("node:http");
const fs = require("node:fs");

const files = {
  "/": ["index.html", "text/html"],
  "/styles.css": ["styles.css", "text/css"],
};

const server = http.createServer((request, response) => {
  const found = files[request.url];
  response.sendDate = false;
  if (found) {
    response.setHeader("Content-Type", found[1]);
    response.end(fs.readFileSync(found[0]));
  } else {
    response.statusCode = 404;
    response.setHeader("Content-Type", "text/plain");
    response.end("Not found\n");
  }
});

server.listen(8998);
