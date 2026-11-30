function priceLater(title, price, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("  ready:", title);
      resolve(price);
    }, delay);
  });
}

console.log("One at a time");
const dune = await priceLater("Dune", 12.99, 150);
const frankenstein = await priceLater("Frankenstein", 8.75, 50);
const mobyDick = await priceLater("Moby-Dick", 11.25, 100);
console.log(dune + frankenstein + mobyDick);

console.log("Together");
const prices = await Promise.all([
  priceLater("Dune", 12.99, 150),
  priceLater("Frankenstein", 8.75, 50),
  priceLater("Moby-Dick", 11.25, 100),
]);
console.log(prices[0] + prices[1] + prices[2]);
