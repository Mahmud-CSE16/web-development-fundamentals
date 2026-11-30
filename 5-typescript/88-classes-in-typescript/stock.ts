class StockItem {
  readonly id: string;
  title: string;
  private count: number = 0;

  constructor(id: string, title: string) {
    this.id = id;
    this.title = title;
  }

  receive(amount: number): void {
    this.count += amount;
  }

  sell(amount: number): boolean {
    if (amount > this.count) {
      return false;
    }
    this.count -= amount;
    return true;
  }

  inStock(): number {
    return this.count;
  }
}

const dune = new StockItem("dune", "Dune");
dune.receive(5);
console.log(dune.sell(2), dune.inStock());
console.log(dune.sell(9), dune.inStock());
