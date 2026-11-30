let count = 0;

function addToCart() {
  count++;
  console.log(`addToCart ran, count is ${count}`);
  const text = `Books in cart: ${count}`;
  document.querySelector("#cart").textContent = text;
}
