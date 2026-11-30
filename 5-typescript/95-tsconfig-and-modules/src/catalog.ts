export interface Book {
  title: string;
  price: number;
}

export const books: Book[] = [
  { title: "War and Peace", price: 14.5 },
  { title: "Moby-Dick", price: 11.25 },
  { title: "Frankenstein", price: 8.75 },
];

export function totalPrice(list: Book[]): number {
  let total = 0;
  for (const book of list) {
    total = total + book.price;
  }
  return total;
}
