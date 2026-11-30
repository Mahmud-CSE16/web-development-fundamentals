import http from "node:http";

const featured = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "war-and-peace", title: "War and Peace", price: 14.5 },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", price: 9.99 },
];

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "application/json");
  if (request.url === "/api/featured") {
    response.end(JSON.stringify(featured));
  } else {
    response.statusCode = 404;
    response.end(JSON.stringify({ error: "No such address" }));
  }
});

server.listen(8976);
