const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "text/html");
  response.setHeader("Content-Security-Policy", "script-src 'self'");
  response.end(fs.readFileSync("reviews.html"));
});

server.listen(9000);
