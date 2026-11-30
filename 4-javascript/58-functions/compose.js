function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function orderLine(title, price, copies) {
  const label = formatPrice(price * copies);
  return `${copies} x ${title}: ${label}`;
}

console.log(orderLine("Dune", 12.99, 3));
console.log(orderLine("Frankenstein", 8.75, 2));
