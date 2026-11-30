interface Book {
  title: string;
  author: string;
  price: number;
}

async function loadBooks(url: string): Promise<Book[]> {
  const response = await fetch(url);
  const books: Book[] = await response.json();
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
