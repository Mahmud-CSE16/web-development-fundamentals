function formatPrice(price: number | string): string {
  if (typeof price === "number") {
    return "$" + price.toFixed(2);
  }
  return "$" + Number(price).toFixed(2);
}

console.log(formatPrice(12.99));
console.log(formatPrice("8.5"));
