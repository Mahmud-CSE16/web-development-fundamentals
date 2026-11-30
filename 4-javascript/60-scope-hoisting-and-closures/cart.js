function setUpCart() {
  let count = 0;
  const cart = document.querySelector("#cart");
  const button = document.querySelector("#add");
  button.addEventListener("click", () => {
    count++;
    cart.textContent = `Books in cart: ${count}`;
    console.log(`Click ${count}`);
  });
}
setUpCart();
console.log(`Outside, count is ${typeof count}`);
