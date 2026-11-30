const titles = ["Dune", "War and Peace", "Pride and Prejudice", "Moby-Dick", "Frankenstein", "The Odyssey"];
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

const labels = prices.map((price) => `$${price.toFixed(2)}`);
console.log(labels);

const lines = titles.map((title, i) => `${title}: ${labels[i]}`);
console.log(lines[0]);
console.log(lines[5]);
console.log(prices);
