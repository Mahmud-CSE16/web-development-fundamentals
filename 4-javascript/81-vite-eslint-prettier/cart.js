const cart = [
  { title: "Dune", cents: 1299 },
  { title: "Frankenstein", cents: 875 },
];
function total(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.cents;
  }
  if (sum === 0) return "empty";
  return sum;
}
console.log(total(cart));
