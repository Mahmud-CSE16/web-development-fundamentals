const quantities = [2, 1, 3];
const count = quantities.reduce((total, quantity) => total + quantity, 0);
console.log(count);

const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];
const sum = prices.reduce((total, price) => total + price, 0);
console.log(sum);
console.log(`Average: $${(sum / prices.length).toFixed(2)}`);
