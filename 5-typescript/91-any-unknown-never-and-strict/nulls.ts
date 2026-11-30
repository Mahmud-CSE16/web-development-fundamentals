interface Book {
  id: string;
  title: string;
  price: number;
}

const catalog: Book[] = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

function shout(text) {
  return text.toUpperCase();
}

const book = catalog.find((item) => item.id === "emma");
console.log(shout(book.title));
