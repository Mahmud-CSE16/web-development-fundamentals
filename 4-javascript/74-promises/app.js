import { findBook } from "./shop.js";

const status = document.querySelector("#status");
const list = document.querySelector("#books");

Promise.all([findBook("dune"), findBook("frankenstein"), findBook("moby-dick")])
  .then((found) => {
    for (const book of found) {
      const item = document.createElement("li");
      item.textContent = `${book.title}, ${book.price}`;
      list.append(item);
    }
    status.textContent = `${found.length} books loaded`;
  })
  .catch((error) => {
    console.error(error.message);
    status.textContent = "Sorry, the books could not be loaded";
  })
  .finally(() => {
    console.log("Loading is over");
  });
