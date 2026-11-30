const http = require("node:http");

const server = http.createServer((request, response) => {
  console.log("server got:", request.method, request.url);
  response.sendDate = false;
  response.setHeader("Content-Type", "text/plain");
  if (request.url === "/books") {
    response.end("Here are the books\n");
  } else if (request.url === "/old-books") {
    response.statusCode = 301;
    response.setHeader("Location", "/books");
    response.end("Moved to /books\n");
  } else if (request.url === "/staff") {
    response.statusCode = 403;
    response.end("Staff only\n");
  } else if (request.url === "/report") {
    response.statusCode = 500;
    response.end("Something broke on the server\n");
  } else {
    response.statusCode = 404;
    response.end("No such page\n");
  }
});

server.listen(8906);
