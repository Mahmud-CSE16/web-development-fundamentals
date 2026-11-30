const book = { id: "dune", title: "Dune", price: 12.99, inStock: true };

const text = JSON.stringify(book);
console.log(text);
console.log(typeof text);

const copy = JSON.parse(text);
console.log(copy.title, copy.price);

try {
  JSON.parse("{ title: 'Dune' }");
} catch (error) {
  console.log(error.name + ":", error.message);
}
