const book = { title: "Dune", price: 12.99 };
const sameBook = book;
const otherBook = { title: "Dune", price: 12.99 };

sameBook.price = 5;

console.log(book.price);
console.log(otherBook.price);
console.log(book === sameBook);
console.log(book === otherBook);
