export async function loadBooks() {
  const response = await fetch("books.json");
  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }
  return response.json();
}

export function matches(book, query, chosenGenre) {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

export function genresOf(books) {
  return [...new Set(books.map((book) => book.genre))].sort();
}
