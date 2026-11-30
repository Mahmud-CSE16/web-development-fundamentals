export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  genre: string;
  rating: number;
  cover: string;
  blurb: string;
}

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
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

export async function loadBooks(): Promise<Book[]> {
  const response = await fetch("books.json");
  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("books.json should hold a list");
  }
  const books = data.filter(isBook);
  if (books.length < data.length) {
    console.warn(`Entries skipped in books.json: ${data.length - books.length}`);
  }
  return books;
}

export function matches(book: Book, query: string, chosenGenre: string): boolean {
  const text = `${book.title} ${book.author}`.toLowerCase();
  const genreOk = chosenGenre === "" || book.genre === chosenGenre;
  return genreOk && text.includes(query.trim().toLowerCase());
}

export function genresOf(books: Book[]): string[] {
  return [...new Set(books.map((book) => book.genre))].sort();
}
