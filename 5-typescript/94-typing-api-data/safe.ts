interface Book {
  title: string;
  author: string;
  price: number;
}

function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    typeof item.price === "number"
  );
}

async function loadBooks(url: string): Promise<Book[]> {
  const response = await fetch(url);
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Expected a list of books");
  }
  const books: Book[] = [];
  for (const item of data) {
    if (isBook(item)) {
      books.push(item);
    } else {
      console.log("Skipped:", JSON.stringify(item));
    }
  }
  return books;
}

async function main(): Promise<void> {
  const books = await loadBooks("http://localhost:8994/books");
  let total = 0;
  for (const book of books) {
    console.log(`${book.title} by ${book.author}`);
    total = total + book.price;
  }
  console.log(`Total: ${total}`);
}

main();
