const titles = ["Dune", "War and Peace", "Pride and Prejudice", "Moby-Dick", "Frankenstein", "The Odyssey"];
const prices = [12.99, 14.5, 9.99, 11.25, 8.75, 10];

console.log(prices.filter((price) => price < 10));
console.log(titles.filter((title) => title.includes("and")));
console.log(prices.filter((price) => price > 20));

console.log(titles.find((title) => title.length > 10));
console.log(prices.find((price) => price > 20));
