const featured = [
  ["Dune", 12.99],
  ["Frankenstein", 8.75],
  ["The Odyssey", 10],
];

const lines = [];
for (const [title, price] of featured) {
  lines.push(title + ": $" + price.toFixed(2));
}

console.log(lines);
