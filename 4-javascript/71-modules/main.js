import shop from "./shop.js";
import { books, findBook } from "./books.js";
import { formatPrice } from "./format.js";

console.log(shop.name);
console.log(shop.hours);

for (const book of books) {
  console.log(`${book.title}: ${formatPrice(book.price)}`);
}

const wanted = findBook("frankenstein");
console.log(`You asked for ${wanted.title}.`);
