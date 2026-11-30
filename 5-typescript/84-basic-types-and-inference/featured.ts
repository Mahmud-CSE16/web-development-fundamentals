const featured: [string, number][] = [
  ["Dune", 12.99],
  ["Frankenstein", 8.75],
  ["The Odyssey", 10],
];

const lines: string[] = [];
for (const [title, price] of featured) {
  lines.push(title + ": $" + price.toFixed(2));
}

console.log(lines);
