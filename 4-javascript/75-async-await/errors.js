import { findBook } from "./shop.js";

async function showPrice(id) {
  try {
    const book = await findBook(id);
    console.log(book.title, "costs", book.price);
  } catch (error) {
    console.log("Could not show the price:", error.message);
  } finally {
    console.log("Finished with", id);
  }
}

await showPrice("dune");
await showPrice("emma");
