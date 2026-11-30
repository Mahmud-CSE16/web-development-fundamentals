const response = await fetch("http://localhost:8976/api/featured");
console.log("Status:", response.status);
console.log("OK:", response.ok);
console.log("Type:", response.headers.get("content-type"));

const books = await response.json();
console.log("Books:", books.length);
for (const book of books) {
  console.log(book.title, book.price);
}
