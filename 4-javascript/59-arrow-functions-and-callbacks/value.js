function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

const label = formatPrice;
console.log(label(9.99));
console.log(typeof formatPrice, typeof formatPrice(9.99));
