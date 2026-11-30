function lineTotal(price: number, quantity: number): number {
  return price * quantity;
}

console.log(lineTotal("12.99", 2));
console.log(lineTotal(12.99));
console.log(lineTotal(12.99, 2, 0.1));
