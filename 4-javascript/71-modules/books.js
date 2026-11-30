export const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
  { id: "the-odyssey", title: "The Odyssey", price: 10 },
];

export function findBook(id) {
  return books.find((book) => book.id === id);
}
