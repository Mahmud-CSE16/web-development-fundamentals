interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

type BookCard = Pick<Book, "titel" | "price">;

type NewBook = Omit<Book, "id">;
const draft: NewBook = { id: "emma", title: "Emma", author: "Jane Austen", price: 7 };

const headings: Record<keyof Book, string> = {
  id: "ID",
  title: "Title",
  price: "Price",
};

function sortBy(books: Book[], field: keyof Book): Book[] {
  return books;
}
sortBy([], "pages");
