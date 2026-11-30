const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];
let total = 0;

for (const price of prices) {
  total += price;
}

console.log(`${prices.length} books, $${total.toFixed(2)}`);
