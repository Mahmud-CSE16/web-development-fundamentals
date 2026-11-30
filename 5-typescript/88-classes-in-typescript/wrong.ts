interface Priced {
  price: number;
  label(): string;
}

abstract class Product implements Priced {
  price: number = 0;
  abstract label(): string;
}

class Bookmark extends Product {}

const mystery = new Product();

class Poster implements Priced {
  price: number = 4;
}
