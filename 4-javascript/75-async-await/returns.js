import { findBook } from "./shop.js";

async function priceOf(id) {
  const book = await findBook(id);
  return book.price;
}

const result = priceOf("dune");
console.log("Without await:", result);
console.log("With await:", await result);
