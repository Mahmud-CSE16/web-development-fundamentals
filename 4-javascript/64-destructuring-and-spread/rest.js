const titles = ["Dune", "War and Peace", "Pride and Prejudice", "Moby-Dick"];
const [featured, ...others] = titles;
console.log(featured);
console.log(others);

const book = { title: "Dune", price: 12.99, genre: "Science fiction" };
const { price, ...details } = book;
console.log(details);

function total(...amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
console.log(total(5, 10, 20));
