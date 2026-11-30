interface Book {
  readonly id: string;
  title: string;
  author: string;
  price: number;
  subtitle?: string;
}

interface Ebook extends Book {
  sizeMb: number;
}

function describe(book: Book): string {
  let name = book.title;
  if (book.subtitle !== undefined) {
    name = name + ": " + book.subtitle;
  }
  return name + " by " + book.author + ", $" + book.price.toFixed(2);
}

const dune: Book = {
  id: "dune",
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

const frankenstein: Book = {
  id: "frankenstein",
  title: "Frankenstein",
  author: "Mary Shelley",
  price: 8.75,
  subtitle: "The Modern Prometheus",
};

const odyssey: Ebook = {
  id: "the-odyssey",
  title: "The Odyssey",
  author: "Homer",
  price: 10,
  sizeMb: 2,
};

const catalog: Book[] = [dune, frankenstein, odyssey];
const lines = catalog.map((book) => describe(book));

for (const line of lines) {
  console.log(line);
}
