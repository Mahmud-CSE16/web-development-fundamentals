function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

interface Book {
  id: string;
  title: string;
}

interface Review {
  id: string;
  stars: number;
}

const books: Book[] = [
  { id: "dune", title: "Dune" },
  { id: "moby-dick", title: "Moby-Dick" },
];
const reviews: Review[] = [
  { id: "r1", stars: 5 },
  { id: "r2", stars: 4 },
];

const book = findById(books, "moby-dick");
const review = findById(reviews, "r2");
const missing = findById(books, "emma");

if (book !== undefined && review !== undefined) {
  console.log(book.title, review.stars);
}
console.log(missing);
