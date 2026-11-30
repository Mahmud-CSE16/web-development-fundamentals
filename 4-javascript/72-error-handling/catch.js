const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
];

const book = books.find((item) => item.id === "emma");

try {
  console.log("Looking up the price");
  console.log(book.price);
  console.log("Price printed");
} catch (error) {
  console.log("Something went wrong");
  console.log("name:", error.name);
  console.log("message:", error.message);
}

console.log("Done");
