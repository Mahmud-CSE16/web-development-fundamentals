const book = {
  title: "Dune",
  price: 12.99,
  label() {
    return `${this.title}: $${this.price.toFixed(2)}`;
  },
};

console.log(book.label());
book.price = 10;
console.log(book.label());
