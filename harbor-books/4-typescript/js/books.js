function isBook(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    typeof item.price === "number" &&
    typeof item.genre === "string" &&
    typeof item.rating === "number" &&
    typeof item.cover === "string" &&
    typeof item.blurb === "string"
  );
}

export async function loadBooks() {
  const response = await fetch("books.json");
  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("books.json should hold a list");
  }
  const books = data.filter(isBook);
  if (books.length < data.length) {
    console.warn(`Entries skipped in books.json: ${data.length - books.length}`);
  }
  return books;
}

export function matches(book, query, chosenGenre) {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

export function genresOf(books) {
  return [...new Set(books.map((book) => book.genre))].sort();
}
