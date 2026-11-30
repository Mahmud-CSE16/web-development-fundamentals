const stock = 0;
const total = 38.97;

const label = stock > 0 ? "In stock" : "Sold out";
const shipping = total >= 35 ? 0 : 4.99;

console.log(label);
console.log(shipping);
