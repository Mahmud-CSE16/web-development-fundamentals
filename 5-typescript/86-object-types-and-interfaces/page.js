const container = document.querySelector("#catalog");
for (const book of catalog) {
  const card = document.createElement("article");
  card.className = "book";
  card.textContent = describe(book);
  container.append(card);
}
