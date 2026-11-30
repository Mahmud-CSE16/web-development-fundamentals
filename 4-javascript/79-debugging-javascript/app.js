const cart = [
  { title: "Dune", price: "12.99" },
  { title: "War and Peace", price: "14.50" },
  { title: "Frankenstein", price: "8.75" },
];

let cents = 0;
for (const item of cart) {
  cents = cents + Math.round(Number(item.price) * 100);
}

const total = (cents / 100).toFixed(2);
document.querySelector("#total").textContent = `Total: ${total} dollars`;
