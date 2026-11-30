const books = [
  { title: "Dune", price: 12.99, genre: "Science fiction" },
  { title: "War and Peace", price: 14.5, genre: "Classic" },
  { title: "Pride and Prejudice", price: 9.99, genre: "Classic" },
  { title: "Moby-Dick", price: 11.25, genre: "Adventure" },
  { title: "Frankenstein", price: 8.75, genre: "Horror" },
  { title: "The Odyssey", price: 10, genre: "Poetry" },
];

console.log(books[3].title);
console.log(books.filter((book) => book.genre === "Classic").map((book) => book.title));
console.log(books.find((book) => book.price < 9));

const cheapest = books.toSorted((a, b) => a.price - b.price);
console.log(cheapest[0].title, cheapest[0].price);
