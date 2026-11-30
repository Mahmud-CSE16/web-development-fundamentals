const price = 9.99;
const stock = 2;

console.log(price < 10 && stock > 0);
console.log(price > 20 || stock > 0);
console.log(!(stock > 0));

if (price < 10 && stock > 0) {
  console.log("A bargain you can buy today");
}
