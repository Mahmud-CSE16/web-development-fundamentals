const catalog = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

function titleOf(id) {
  const book = catalog.find((item) => item.id === id);
  if (book === undefined) {
    return "No book with that id";
  }
  return book.title.toUpperCase();
}

const input = document.querySelector("#book-id");
const result = document.querySelector("#result");

function show() {
  result.textContent = titleOf(input.value);
}

document.querySelector("#find").addEventListener("click", show);
show();
