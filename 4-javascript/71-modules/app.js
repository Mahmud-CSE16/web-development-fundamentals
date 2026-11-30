import shop from "./shop.js";
import { books } from "./books.js";
import { formatPrice } from "./format.js";

document.querySelector("#shop-name").textContent = shop.name;
document.querySelector("#hours").textContent = shop.hours;

const items = books.map((book) => {
  const item = document.createElement("li");
  item.textContent = `${book.title}: ${formatPrice(book.price)}`;
  return item;
});

document.querySelector("#books").replaceChildren(...items);
console.log(`Rendered ${items.length} books`);
