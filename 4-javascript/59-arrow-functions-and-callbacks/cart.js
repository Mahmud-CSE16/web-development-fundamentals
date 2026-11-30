let count = 0;
const button = document.querySelector("#add");
const cart = document.querySelector("#cart");

button.addEventListener("click", () => {
  count++;
  console.log(`Callback ran, count is ${count}`);
  cart.textContent = `Books in cart: ${count}`;
});

console.log("Script finished");
