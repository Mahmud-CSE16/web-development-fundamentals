document.querySelector("#count").textContent = "6 books";

const search = document.querySelector("#search");
const count = document.querySelector("#count");

search.addEventListener("input", () => {
  count.textContent = search.value;
});
