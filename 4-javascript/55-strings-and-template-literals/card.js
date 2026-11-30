const title = "War and Peace";
const author = "Leo Tolstoy";
const price = 14.50;

const byline = `by ${author}`;
const label = `$${price.toFixed(2)}`;
console.log(label);

document.querySelector("#title").textContent = title;
document.querySelector("#byline").textContent = byline;
document.querySelector("#price").textContent = label;
