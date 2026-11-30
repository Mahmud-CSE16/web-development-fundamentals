const price = 12.99;

for (let copies = 1; copies <= 4; copies++) {
  const total = price * copies;
  console.log(`${copies} x Dune: $${total.toFixed(2)}`);
}
