const book = { title: "Dune", price: 12.99 };

book.price = 10.99;
book.genre = "Science fiction";
delete book.title;

console.log(book);
console.log(Object.keys(book));
console.log("price" in book, "title" in book);
