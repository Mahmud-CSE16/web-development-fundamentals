const books = [
  { title: "Dune", author: "Frank Herbert" },
  { title: "War and Peace" },
  { title: "Frankenstein", author: "Mary Shelley" },
];

const list = document.querySelector("#books");
let skipped = 0;

for (const book of books) {
  try {
    const item = document.createElement("li");
    item.textContent = `${book.title} by ${book.author.toUpperCase()}`;
    list.append(item);
  } catch (error) {
    skipped += 1;
    console.error(`Skipped ${book.title}`);
    console.error(error.message);
  }
}

const shown = books.length - skipped;
document.querySelector("#status").textContent = `${shown} books shown, ${skipped} could not be shown`;
