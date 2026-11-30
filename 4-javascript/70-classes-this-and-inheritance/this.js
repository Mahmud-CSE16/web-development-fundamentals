class Book {
  constructor(title) {
    this.title = title;
  }

  whoAmI() {
    return this;
  }
}

const dune = new Book("Dune");
const frankenstein = new Book("Frankenstein");

console.log(dune.whoAmI() === dune);
console.log(frankenstein.whoAmI() === frankenstein);

const loose = dune.whoAmI;
console.log(loose());
