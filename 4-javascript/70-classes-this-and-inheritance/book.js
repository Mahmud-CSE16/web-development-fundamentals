class Book {
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  label() {
    return `${this.title} by ${this.author}, $${this.price.toFixed(2)}`;
  }
}

const dune = new Book("Dune", "Frank Herbert", 12.99);
const frankenstein = new Book("Frankenstein", "Mary Shelley", 8.75);

console.log(dune.label());
console.log(frankenstein.label());
console.log(dune);
console.log(dune instanceof Book);
