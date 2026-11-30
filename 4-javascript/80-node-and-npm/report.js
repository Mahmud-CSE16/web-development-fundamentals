import { readFileSync, writeFileSync } from "node:fs";

const books = JSON.parse(readFileSync("books.json", "utf8"));

let cents = 0;
const lines = [];
for (const book of books) {
  cents += Math.round(book.price * 100);
  lines.push(`${book.title} by ${book.author}`);
}

writeFileSync("titles.txt", lines.join("\n") + "\n");
console.log("Books read:", books.length);
console.log("Stock value:", (cents / 100).toFixed(2));
console.log("Wrote titles.txt");
