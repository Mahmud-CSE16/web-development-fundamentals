type Stock = { [id: string]: number };

const stock: Stock = { dune: 4, frankenstein: 0 };

stock["moby-dick"] = 2;
stock.dune = 3;

console.log(stock);
console.log(stock["the-odyssey"]);
