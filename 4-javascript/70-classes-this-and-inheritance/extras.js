class Book {
  #price;
  static shop = "Harbor Books";

  constructor(title, price) {
    this.title = title;
    this.price = price;
  }

  get price() {
    return this.#price;
  }

  set price(value) {
    if (value < 0) {
      console.log(`Refused: ${value} is not a price`);
      return;
    }
    this.#price = value;
  }

  get label() {
    return `${this.title}, $${this.#price.toFixed(2)}`;
  }

  static cheaper(a, b) {
    return a.price <= b.price ? a : b;
  }
}

const dune = new Book("Dune", 12.99);
const frankenstein = new Book("Frankenstein", 8.75);

console.log(dune.label);
dune.price = 10;
console.log(dune.label);
dune.price = -5;
console.log(dune.price);

console.log(Book.shop);
console.log(Book.cheaper(dune, frankenstein).title);
console.log(dune.shop);
