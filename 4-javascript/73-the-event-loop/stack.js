function totalPrice(price, quantity) {
  console.log("    totalPrice starts");
  const total = price * quantity;
  console.log("    totalPrice returns");
  return total;
}

function printReceipt() {
  console.log("  printReceipt starts");
  const total = totalPrice(12.99, 2);
  console.log("  printReceipt ends with", total);
}

console.log("script starts");
printReceipt();
console.log("script ends");
