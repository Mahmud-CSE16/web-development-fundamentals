class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}

class Book extends Product {
  constructor(name, author, price) {
    super(name, price);
    this.author = author;
  }

  label() {
    return `${this.name} by ${this.author}`;
  }
}

class GiftCard extends Product {
  label() {
    return `Gift card: ${this.name}`;
  }
}

const shelf = [
  new Book("Dune", "Frank Herbert", 12.99),
  new GiftCard("Birthday", 25),
];

const list = document.querySelector("#shelf");
for (const item of shelf) {
  const li = document.createElement("li");
  li.textContent = `${item.label()} - $${item.price.toFixed(2)}`;
  list.append(li);
}
