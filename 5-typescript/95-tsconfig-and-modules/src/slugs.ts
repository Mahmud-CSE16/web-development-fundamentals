import { slugify } from "tiny-slug";
import { books } from "./catalog.ts";

for (const book of books) {
  console.log(slugify(book.title));
}
