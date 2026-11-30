function formatPrice(amount, sign = "$") {
  return `${sign}${amount.toFixed(2)}`;
}

console.log(formatPrice(14.5));
console.log(formatPrice(14.5, "€"));
