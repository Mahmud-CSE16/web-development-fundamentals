const symbol = "$";

export function formatPrice(amount) {
  return `${symbol}${amount.toFixed(2)}`;
}
