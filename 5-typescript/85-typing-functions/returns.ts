function stockLabel(stock: number): string {
  if (stock > 0) {
    return "In stock";
  }
}

function formatPrice(price: number): string {
  return price * 100;
}
