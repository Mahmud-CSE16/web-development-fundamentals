interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

type BookCard = Pick<Book, "title" | "price">;
type NewBook = Omit<Book, "id">;

function toCard(book: Book): BookCard {
  return { title: book.title, price: book.price };
}

function addBook(input: NewBook): Book {
  const id = input.title.toLowerCase().replaceAll(" ", "-");
  return { id: id, ...input };
}

const added = addBook({
  title: "Treasure Island",
  author: "Robert Louis Stevenson",
  price: 7.5,
});
console.log(added.id);
console.log(toCard(added));
