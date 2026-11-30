const saved = localStorage.getItem("readingList");
const books = saved ? JSON.parse(saved) : [];
console.log("Loaded from storage:", books.length, "books");

function render() {
  const list = document.querySelector("#list");
  list.replaceChildren();
  for (const title of books) {
    const item = document.createElement("li");
    item.textContent = title;
    list.append(item);
  }
}

function add(title) {
  books.push(title);
  localStorage.setItem("readingList", JSON.stringify(books));
  render();
}

document.querySelector("#add-dune").addEventListener("click", () => add("Dune"));
document.querySelector("#add-frankenstein").addEventListener("click", () => add("Frankenstein"));
render();
