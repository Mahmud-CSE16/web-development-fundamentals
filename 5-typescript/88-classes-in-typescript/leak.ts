class StockItem {
  readonly id: string;
  private count: number = 0;

  constructor(id: string) {
    this.id = id;
  }
}

const dune = new StockItem("dune");
dune.count = 500;
dune.id = "emma";
console.log(dune);
