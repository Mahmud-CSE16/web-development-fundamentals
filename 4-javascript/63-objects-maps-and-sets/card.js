const book = {
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

console.log(Object.keys(book));
document.querySelector("#title").textContent = book.title;
document.querySelector("#author").textContent = `by ${book.author}`;
document.querySelector("#price").textContent = `$${book.price.toFixed(2)}`;
