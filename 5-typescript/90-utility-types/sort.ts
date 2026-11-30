interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

type BookField = keyof Book;

const headings: Record<BookField, string> = {
  id: "ID",
  title: "Title",
  author: "Author",
  price: "Price",
};

function sortBy(books: Book[], field: BookField): Book[] {
  return [...books].sort((a, b) => (a[field] < b[field] ? -1 : 1));
}

const catalog: Book[] = [
  { id: "dune", title: "Dune", author: "Frank Herbert", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", author: "Mary Shelley", price: 8.75 },
  { id: "the-odyssey", title: "The Odyssey", author: "Homer", price: 10 },
];

function report(field: BookField): void {
  console.log(`Sorted by ${headings[field]}:`);
  for (const book of sortBy(catalog, field)) {
    console.log(" ", book[field], "-", book.title);
  }
}

report("price");
report("author");
