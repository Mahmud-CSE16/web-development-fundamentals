const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
  { id: "moby-dick", title: "Moby-Dick", price: 11.25 },
];

export function findBook(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = books.find((item) => item.id === id);
      if (book) {
        resolve(book);
      } else {
        reject(new Error(`No book with id ${id}`));
      }
    }, 50);
  });
}
