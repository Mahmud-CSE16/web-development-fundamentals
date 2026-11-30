interface Priced {
  price: number;
  label(): string;
}

abstract class Product implements Priced {
  readonly price: number;
  protected name: string;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  abstract label(): string;
}

class Book extends Product {
  private author: string;

  constructor(name: string, author: string, price: number) {
    super(name, price);
    this.author = author;
  }

  label(): string {
    return `${this.name} by ${this.author}`;
  }
}

class GiftCard extends Product {
  label(): string {
    return `Gift card: ${this.name}`;
  }
}

const shelf: Priced[] = [
  new Book("Dune", "Frank Herbert", 12.99),
  new GiftCard("Birthday", 25),
];

for (const item of shelf) {
  console.log(item.label(), "-", item.price);
}
