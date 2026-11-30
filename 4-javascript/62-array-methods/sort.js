const stock = [10, 9, 100];
console.log(stock.toSorted());
console.log(stock.toSorted((a, b) => a - b));
console.log(stock);

const titles = ["Moby-Dick", "Dune", "Frankenstein"];
titles.sort();
console.log(titles);
