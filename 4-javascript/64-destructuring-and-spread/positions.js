const titles = ["Dune", "War and Peace", "Pride and Prejudice"];

const [first, second] = titles;
console.log(first, second);

const [, , third] = titles;
console.log(third);

let cheap = "Frankenstein";
let pricey = "War and Peace";
[cheap, pricey] = [pricey, cheap];
console.log(cheap, pricey);

const book = { title: "Dune", price: 12.99 };
for (const [key, value] of Object.entries(book)) {
  console.log(key, value);
}
