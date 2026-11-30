const http = require("node:http");

const books = [
  { title: "Dune", price: 12.99 },
  { title: "Moby-Dick", price: 11.25 },
];

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "application/json");
  if (request.url !== "/api/books") {
    response.statusCode = 404;
    response.end(JSON.stringify({ error: "Not found" }) + "\n");
  } else if (request.method === "POST") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      books.push(JSON.parse(body));
      response.statusCode = 201;
      response.end(JSON.stringify({ saved: books.length }) + "\n");
    });
  } else {
    response.end(JSON.stringify(books, null, 2) + "\n");
  }
});

server.listen(9002);
