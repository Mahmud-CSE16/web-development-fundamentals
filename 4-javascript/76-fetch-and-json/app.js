const status = document.querySelector("#status");
const list = document.querySelector("#books");

async function loadBooks() {
  try {
    const response = await fetch("books.json");
    console.log("Status:", response.status);
    if (!response.ok) {
      throw new Error(`The server answered ${response.status}`);
    }
    const books = await response.json();
    for (const book of books) {
      const item = document.createElement("li");
      item.textContent = `${book.title} by ${book.author}`;
      list.append(item);
    }
    status.textContent = `${books.length} books in the catalog`;
  } catch (error) {
    console.error(error.message);
    status.textContent = "Sorry, the catalog could not be loaded";
  }
}

loadBooks();
