const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

const book = books.find((item) => item.id === "emma");
console.log("Looking up the price");
console.log(book.price);
console.log("Done");
