const stock = 0;

let message = "In stock";
if (stock === 0) {
  message = "Sold out";
} else if (stock < 3) {
  message = `Only ${stock} left`;
}
console.log(message);

document.querySelector("#status").textContent = message;
