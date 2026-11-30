const titles = ["Dune", "War and Peace", "Pride and Prejudice"];
titles.push("Moby-Dick", "Frankenstein", "The Odyssey");
const list = document.querySelector("#books");

for (const title of titles) {
  list.innerHTML += `<li>${title}</li>`;
}

console.log(`${titles.length} books shown`);
