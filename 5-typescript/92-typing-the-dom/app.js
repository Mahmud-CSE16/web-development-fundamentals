function getElement(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(`No element matches ${selector}`);
  }
  return element;
}

const titles = [
  "Dune",
  "War and Peace",
  "Pride and Prejudice",
  "Moby-Dick",
  "Frankenstein",
  "The Odyssey",
];

const search = getElement("#search");
const count = getElement("#count");
const results = getElement("#results");

function show(text) {
  const wanted = text.toLowerCase();
  const matches = titles.filter((title) => title.toLowerCase().includes(wanted));
  results.innerHTML = matches.map((title) => `<li>${title}</li>`).join("");
  count.textContent = `${matches.length} of ${titles.length} books`;
}

search.addEventListener("input", () => {
  show(search.value);
});

search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    search.value = "";
    show("");
  }
});

show("");
