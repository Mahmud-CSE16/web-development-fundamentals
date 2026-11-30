const price = 12.99;
const list = document.querySelector("#prices");

for (let copies = 1; copies <= 6; copies++) {
  const total = (price * copies).toFixed(2);
  list.innerHTML += `<li>${copies} x Dune: $${total}</li>`;
  console.log(`Added row ${copies}`);
}
