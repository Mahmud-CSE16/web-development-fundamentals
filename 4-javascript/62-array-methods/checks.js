const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

console.log(prices.some((price) => price < 9));
console.log(prices.every((price) => price < 9));
console.log(prices.every((price) => price > 0));
