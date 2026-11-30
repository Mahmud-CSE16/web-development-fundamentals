class Book {
  constructor(private title: string, readonly price: number) {}

  label(): string {
    return `${this.title}: ${this.price}`;
  }
}

console.log(new Book("Dune", 12.99).label());
