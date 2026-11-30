import { loadBooks, matches, genresOf } from "./js/books.js";
import { loadList, toggleBook } from "./js/reading-list.js";

function getElement(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(`Nothing on the page matches ${selector}`);
  }
  return element;
}

const catalog = getElement("#catalog");
const status = getElement("#status");
const search = getElement("#search");
const genre = getElement("#genre");
const readingList = getElement("#reading-list");
const listTotal = getElement("#list-total");
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let books = [];
let saved = loadList();

function el(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function card(book) {
  const article = el("article", "book-card");
  article.id = book.id;
  const cover = el("img", "book-cover");
  cover.src = book.cover;
  cover.alt = `Cover of ${book.title}`;
  cover.width = 400;
  cover.height = 600;
  cover.loading = "lazy";
  const rating = el("p", "rating", ` ${book.rating} out of 5`);
  const starText = el("span", "", stars(book.rating));
  starText.setAttribute("aria-hidden", "true");
  rating.prepend(starText);
  const foot = el("div", "book-foot");
  const onList = saved.includes(book.id);
  const button = el("button", "button button-small", onList ? "On your list" : "Add to reading list");
  button.type = "button";
  button.setAttribute("aria-pressed", String(onList));
  button.addEventListener("click", () => {
    saved = toggleBook(saved, book.id);
    update();
  });
  foot.append(el("p", "price", money.format(book.price)), button);
  const body = el("div", "book-body");
  body.append(
    el("p", "pill", book.genre),
    el("h2", "book-title", book.title),
    el("p", "book-author", book.author),
    rating,
    el("p", "blurb", book.blurb),
    foot,
  );
  article.append(cover, body);
  return article;
}

function fillGenres() {
  for (const name of genresOf(books)) {
    const option = el("option", "", name);
    option.value = name;
    genre.append(option);
  }
}

function listItem(book) {
  const item = el("li", "", book.title);
  item.append(el("span", "", book.author));
  return item;
}

function update() {
  const visible = books.filter((book) => matches(book, search.value, genre.value));
  catalog.replaceChildren(...visible.map(card));
  status.textContent = `Showing ${visible.length} of ${books.length} books`;
  const mine = books.filter((book) => saved.includes(book.id));
  readingList.replaceChildren(...mine.map(listItem));
  const total = mine.reduce((sum, book) => sum + book.price, 0);
  listTotal.textContent = mine.length === 0
    ? "Nothing saved yet. Add a book and it waits here, even after you close the page."
    : `${mine.length} saved, ${money.format(total)} in total`;
}

try {
  books = await loadBooks();
  fillGenres();
  update();
} catch (error) {
  status.textContent = "The catalog could not be loaded.";
  console.error(error);
}

search.addEventListener("input", update);
genre.addEventListener("change", update);
