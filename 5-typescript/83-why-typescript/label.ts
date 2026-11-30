const book = { title: "Dune", author: "Frank Herbert", price: 12.99 };

function withTax(price: number, rate: number): number {
  return price + price * rate;
}

console.log(book.titel.toUpperCase());
console.log(withTax(book.price));
