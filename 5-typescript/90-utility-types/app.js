const headings = {
  id: "ID",
  title: "Title",
  author: "Author",
  price: "Price",
};

function sortBy(books, field) {
  return [...books].sort((a, b) => (a[field] < b[field] ? -1 : 1));
}

const catalog = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75 },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10 },
];

const columns = ["title", "author", "price"];
const head = columns.map((field) => `<th>${headings[field]}</th>`).join("");
const rows = sortBy(catalog, "price").map(
  (book) => `<tr>${columns.map((field) => `<td>${book[field]}</td>`).join("")}</tr>`,
);

document.querySelector("#books").innerHTML = `<tr>${head}</tr>${rows.join("")}`;
