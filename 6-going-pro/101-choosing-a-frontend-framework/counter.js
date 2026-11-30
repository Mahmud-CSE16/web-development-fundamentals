let count = 0;
const countText = document.querySelector("#count");
const summary = document.querySelector("#summary");

function render() {
  countText.textContent = count;
  summary.textContent = `Books in your basket: ${count}`;
}

document.querySelector("#more").addEventListener("click", () => {
  count = count + 1;
  render();
});

document.querySelector("#less").addEventListener("click", () => {
  count = count - 1;
  render();
});
