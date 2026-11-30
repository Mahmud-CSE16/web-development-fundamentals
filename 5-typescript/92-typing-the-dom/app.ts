function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`No element matches ${selector}`);
  }
  return element;
}

const titles: string[] = [
  "Dune",
  "War and Peace",
  "Pride and Prejudice",
  "Moby-Dick",
  "Frankenstein",
  "The Odyssey",
];

const search = getElement<HTMLInputElement>("#search");
const count = getElement<HTMLParagraphElement>("#count");
const results = getElement<HTMLUListElement>("#results");

function show(text: string): void {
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
