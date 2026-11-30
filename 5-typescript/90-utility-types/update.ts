interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

function updateBook(book: Book, changes: Partial<Book>): Book {
  return { ...book, ...changes };
}

const dune: Book = {
  id: "dune",
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

const onSale = updateBook(dune, { price: 9.99 });
console.log(onSale.title, onSale.price);
console.log(dune.price);
