const http = require("node:http");

const server = http.createServer((request, response) => {
  console.log("server got:", request.method, request.url);
  response.sendDate = false;
  response.setHeader("Content-Type", "text/plain");
  if (request.method === "POST") {
    response.statusCode = 201;
    response.end("Book added\n");
  } else {
    response.end("Here are the books\n");
  }
});

server.listen(8905);
