import { findBook } from "./shop.js";

async function showBook(id) {
  console.log("1. Looking for", id);
  const book = await findBook(id);
  console.log("3. Found:", book.title);
}

showBook("dune");
console.log("2. The script carries on");
