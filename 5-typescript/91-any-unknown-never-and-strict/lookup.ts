interface Book {
  id: string;
  title: string;
  price: number;
}

const catalog: Book[] = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

function shout(text: string): string {
  return text.toUpperCase();
}

function titleOf(id: string): string {
  const book = catalog.find((item) => item.id === id);
  if (book === undefined) {
    return "No book with that id";
  }
  return shout(book.title);
}

console.log(titleOf("dune"));
console.log(titleOf("emma"));

const missing = catalog.find((item) => item.id === "emma");
console.log(missing?.price);
console.log(missing?.price ?? 0);
