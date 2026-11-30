const field = document.querySelector("#price");
const result = document.querySelector("#total");
result.textContent = "Total: " + total(Number(field.value), 2.5);
