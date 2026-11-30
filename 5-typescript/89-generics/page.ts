interface Page<T> {
  items: T[];
  page: number;
  pages: number;
}

function paginate<T>(all: T[], page: number, size: number): Page<T> {
  const start = (page - 1) * size;
  return {
    items: all.slice(start, start + size),
    page: page,
    pages: Math.ceil(all.length / size),
  };
}

interface Book {
  title: string;
  price: number;
}

const catalog: Book[] = [
  { title: "Dune", price: 12.99 },
  { title: "War and Peace", price: 14.5 },
  { title: "Pride and Prejudice", price: 9.99 },
  { title: "Moby-Dick", price: 11.25 },
  { title: "Frankenstein", price: 8.75 },
  { title: "The Odyssey", price: 10 },
];

const second: Page<Book> = paginate(catalog, 2, 2);
console.log(`Page ${second.page} of ${second.pages}`);
for (const book of second.items) {
  console.log(book.title, book.price);
}

const genres: Page<string> = paginate(["Classic", "Horror", "Poetry"], 1, 2);
console.log(genres.items);
