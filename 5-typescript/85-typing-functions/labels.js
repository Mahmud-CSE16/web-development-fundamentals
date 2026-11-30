function priceLabel(price, currency = "usd") {
  return price.toFixed(2) + " " + currency.toUpperCase();
}

function bookLine(title, price, note) {
  const line = title + ": " + priceLabel(price);
  if (note === undefined) {
    return line;
  }
  return line + " (" + note + ")";
}

const lines = [
  bookLine("Dune", 12.99),
  bookLine("Frankenstein", 8.75, "signed copy"),
  priceLabel(10, "eur"),
];

for (const line of lines) {
  console.log(line);
}
