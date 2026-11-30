import { findBook } from "./shop.js";

const button = document.querySelector("#load");
const status = document.querySelector("#status");
const list = document.querySelector("#books");

async function loadBooks() {
  console.log("1. Click: loading starts");
  button.disabled = true;
  status.textContent = "Loading";
  try {
    const ids = ["dune", "frankenstein", "moby-dick"];
    const books = await Promise.all(ids.map((id) => findBook(id)));
    console.log("2. Books arrived:", books.length);
    for (const book of books) {
      const item = document.createElement("li");
      item.textContent = `${book.title}, ${book.price}`;
      list.append(item);
    }
    status.textContent = `${books.length} books loaded`;
  } catch (error) {
    console.error(error.message);
    status.textContent = "Sorry, the books could not be loaded";
  } finally {
    button.disabled = false;
    console.log("3. Button is back on");
  }
}

button.addEventListener("click", loadBooks);
