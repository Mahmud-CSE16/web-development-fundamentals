const list = document.querySelector("#books");
const statusLine = document.querySelector("#status");

list.addEventListener("click", (event) => {
  const book = event.target.closest(".book");
  if (!book) {
    return;
  }
  book.classList.toggle("featured");
  statusLine.textContent = `You picked ${book.textContent}`;
  console.log("picked", book.textContent);
});
