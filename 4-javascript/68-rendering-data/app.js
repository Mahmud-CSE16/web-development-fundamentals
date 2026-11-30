const books = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99, genre: "Science fiction" },
  { id: "war-and-peace", title: "War and Peace", author: "Leo Tolstoy", price: 14.5, genre: "Classic" },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", author: "Jane Austen", price: 9.99, genre: "Classic" },
  { id: "moby-dick", title: "Moby-Dick", author: "Herman Melville", price: 11.25, genre: "Adventure" },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75, genre: "Horror" },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10, genre: "Poetry" },
];

const list = document.querySelector("#books");
const count = document.querySelector("#count");

function createBookCard(book) {
  const cover = document.createElement("img");
  cover.src = `images/${book.id}.jpg`;
  cover.alt = `Cover of ${book.title}`;

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = `$${book.price.toFixed(2)}`;

  const text = document.createElement("div");
  text.append(title, author, price);

  const item = document.createElement("li");
  item.className = "book";
  item.append(cover, text);
  return item;
}

function render(shown) {
  const cards = shown.map(createBookCard);
  list.replaceChildren(...cards);
  count.textContent = `Showing ${shown.length} of ${books.length} books`;
}

render(books);

document.querySelector("#all").addEventListener("click", () => {
  render(books);
});

document.querySelector("#classics").addEventListener("click", () => {
  render(books.filter((book) => book.genre === "Classic"));
});

document.querySelector("#cheapest").addEventListener("click", () => {
  render([...books].sort((a, b) => a.price - b.price));
});
