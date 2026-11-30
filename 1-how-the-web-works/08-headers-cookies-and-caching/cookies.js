const http = require("node:http");

const server = http.createServer((request, response) => {
  const cookie = request.headers.cookie ?? "none";
  console.log("server got:", request.url, "| cookie:", cookie);
  response.sendDate = false;
  response.setHeader("Content-Type", "text/plain");
  if (request.url === "/login") {
    response.setHeader("Set-Cookie", "visitor=alex; HttpOnly; Max-Age=3600");
    response.end("Welcome, Alex\n");
  } else if (cookie.includes("visitor=alex")) {
    response.end("Hello again, Alex\n");
  } else {
    response.statusCode = 401;
    response.end("Who are you?\n");
  }
});

server.listen(8908);
