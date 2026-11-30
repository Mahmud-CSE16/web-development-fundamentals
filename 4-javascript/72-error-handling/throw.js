function totalPrice(price, quantity) {
  if (quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }
  return price * quantity;
}

function printReceipt(title, price, quantity) {
  const total = totalPrice(price, quantity);
  console.log(title, "x", quantity, "=", total);
}

try {
  printReceipt("Dune", 12.99, 2);
  printReceipt("Frankenstein", 8.75, 0);
  printReceipt("Moby-Dick", 11.25, 1);
} catch (error) {
  console.log("Order stopped:", error.message);
}
