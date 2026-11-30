const books = ["Dune", "Frankenstein"];

const text = JSON.stringify(books);
console.log(text, "is a", typeof text);

const back = JSON.parse(text);
console.log(back.length, "books, the first is", back[0]);
