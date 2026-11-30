import { books, totalPrice } from "./catalog.ts";
import type { Book } from "./catalog.ts";

const cheapest: Book = books[2];

console.log(`${books.length} books, total ${totalPrice(books)}`);
console.log(`Cheapest: ${cheapest.title}`);
