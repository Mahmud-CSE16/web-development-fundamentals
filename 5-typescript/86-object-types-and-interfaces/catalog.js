function describe(book) {
  let name = book.title;
  if (book.subtitle !== undefined) {
    name = name + ": " + book.subtitle;
  }
  return name + " by " + book.author + ", $" + book.price.toFixed(2);
}

const dune = {
  id: "dune",
  title: "Dune",
  author: "Frank Herbert",
  price: 12.99,
};

const frankenstein = {
  id: "frankenstein",
  title: "Frankenstein",
  author: "Mary Shelley",
  price: 8.75,
  subtitle: "The Modern Prometheus",
};

const odyssey = {
  id: "the-odyssey",
  title: "The Odyssey",
  author: "Homer",
  price: 10,
  sizeMb: 2,
};

const catalog = [dune, frankenstein, odyssey];
const lines = catalog.map((book) => describe(book));

for (const line of lines) {
  console.log(line);
}
