class Book {
  constructor(title) {
    this.title = title;
  }

  label() {
    return this.title;
  }
}

class Audiobook extends Book {}

const dune = new Book("Dune");
const frankenstein = new Book("Frankenstein");

console.log(typeof Book);
console.log(Object.hasOwn(dune, "title"), Object.hasOwn(dune, "label"));
console.log(dune.label === frankenstein.label);
console.log(Object.getPrototypeOf(dune) === Book.prototype);
console.log(Object.getPrototypeOf(Audiobook.prototype) === Book.prototype);
