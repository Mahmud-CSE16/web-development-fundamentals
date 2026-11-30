console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);

const prices = [12.99, 14.5, 9.99];
let total = 0;
for (const price of prices) {
  total += price;
}
console.log("in dollars:", total);

let cents = 0;
for (const price of prices) {
  cents += Math.round(price * 100);
}
console.log("in cents:", cents);
console.log("shown:", (cents / 100).toFixed(2));
