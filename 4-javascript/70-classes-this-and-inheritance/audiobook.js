class Book {
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  label() {
    return `${this.title} by ${this.author}, $${this.price.toFixed(2)}`;
  }

  isBargain() {
    return this.price < 10;
  }
}

class Audiobook extends Book {
  constructor(title, author, price, minutes) {
    super(title, author, price);
    this.minutes = minutes;
  }

  label() {
    return `${super.label()} (audio, ${this.minutes} min)`;
  }
}

const paper = new Book("Dune", "Frank Herbert", 12.99);
const audio = new Audiobook("Frankenstein", "Mary Shelley", 8.75, 520);

console.log(paper.label());
console.log(audio.label());
console.log(audio.isBargain());
console.log(audio instanceof Audiobook, audio instanceof Book);
console.log(paper instanceof Audiobook);
