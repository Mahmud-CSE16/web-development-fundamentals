function priceLater(title, price, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Ready:", title);
      resolve(price);
    }, delay);
  });
}

Promise.all([
  priceLater("Dune", 12.99, 150),
  priceLater("Frankenstein", 8.75, 50),
  priceLater("Moby-Dick", 11.25, 100),
]).then((prices) => {
  console.log(prices);
});

console.log("All three started");
