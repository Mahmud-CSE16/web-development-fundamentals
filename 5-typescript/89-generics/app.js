function paginate(all, page, size) {
  const start = (page - 1) * size;
  return {
    items: all.slice(start, start + size),
    page: page,
    pages: Math.ceil(all.length / size),
  };
}

const catalog = [
  { title: "Dune", price: 12.99 },
  { title: "War and Peace", price: 14.5 },
  { title: "Pride and Prejudice", price: 9.99 },
  { title: "Moby-Dick", price: 11.25 },
  { title: "Frankenstein", price: 8.75 },
  { title: "The Odyssey", price: 10 },
];

let current = 1;

function show() {
  const result = paginate(catalog, current, 2);
  document.querySelector("#status").textContent =
    `Page ${result.page} of ${result.pages}`;
  document.querySelector("#books").innerHTML = result.items
    .map((book) => `<li>${book.title}</li>`)
    .join("");
}

document.querySelector("#next").addEventListener("click", () => {
  current = current + 1;
  show();
});
show();
