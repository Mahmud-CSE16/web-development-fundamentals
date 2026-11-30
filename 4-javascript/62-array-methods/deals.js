const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

const deals = prices
  .filter((price) => price < 12)
  .toSorted((a, b) => a - b)
  .map((price) => `$${price.toFixed(2)}`)
  .join(", ");

console.log(deals);
document.querySelector("#deals").textContent = deals;
