function priceLabel(price: number, currency = "usd"): string {
  return price.toFixed(2) + " " + currency.toUpperCase();
}

function bookLine(title: string, price: number, note?: string): string {
  const line = title + ": " + priceLabel(price);
  if (note === undefined) {
    return line;
  }
  return line + " (" + note + ")";
}

const lines: string[] = [
  bookLine("Dune", 12.99),
  bookLine("Frankenstein", 8.75, "signed copy"),
  priceLabel(10, "eur"),
];

for (const line of lines) {
  console.log(line);
}
