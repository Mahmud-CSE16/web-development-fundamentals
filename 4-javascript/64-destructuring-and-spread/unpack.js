const book = { title: "Dune", author: "Frank Herbert", price: 12.99 };

const { title, price } = book;
console.log(title, price);

const { author: writer, pages = 0, genre } = book;
console.log(writer, pages, genre);
