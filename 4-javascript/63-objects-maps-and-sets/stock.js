const stock = new Map();
stock.set("dune", 4);
stock.set("moby-dick", 0);
stock.set("frankenstein", 7);

console.log(stock.get("dune"));
console.log(stock.has("emma"), stock.get("emma"));

stock.set("dune", stock.get("dune") - 1);
stock.delete("moby-dick");
console.log(stock.size);

for (const id of stock.keys()) {
  console.log(id, stock.get(id));
}
