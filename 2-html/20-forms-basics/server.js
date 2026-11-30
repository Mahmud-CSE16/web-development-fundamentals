const http = require("node:http");

const server = http.createServer((request, response) => {
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    console.log(request.method, request.url);
    console.log("  body:", body || "(empty)");
    response.end("received\n");
  });
});

server.listen(8920);
