function label({ title, price, currency = "$" }) {
  return `${title}: ${currency}${price.toFixed(2)}`;
}

const books = [
  { title: "Dune", price: 12.99 },
  { price: 8.75, title: "Frankenstein", genre: "Horror" },
];

console.log(label(books[0]));
console.log(label(books[1]));
console.log(books.map(({ title }) => title.toUpperCase()));
