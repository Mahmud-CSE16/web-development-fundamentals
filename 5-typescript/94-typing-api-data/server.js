const http = require("node:http");

const books = [
  { title: "War and Peace", author: "Leo Tolstoy", price: 14.5 },
  { title: "Moby-Dick", author: "Herman Melville", price: 11.25 },
  { title: "Frankenstein", author: "Mary Shelley", price: 8.75 },
];

const changed = [
  { title: "War and Peace", author: "Leo Tolstoy", price: 14.5 },
  { title: "Moby-Dick", author: "Herman Melville", price: "11.25" },
  { title: "Frankenstein", writer: "Mary Shelley", price: 8.75 },
];

const data = process.argv.includes("changed") ? changed : books;

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(data));
});

server.listen(8994);
