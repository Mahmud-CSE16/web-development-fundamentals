const price = 12.99;
const typed = "3";

const quantity = Number(typed) + 1;
const total = price * quantity;
console.log(quantity, typeof quantity);

document.querySelector("#quantity").textContent = quantity;
document.querySelector("#total").textContent = total;
