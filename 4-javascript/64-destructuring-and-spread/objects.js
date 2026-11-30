const book = { title: "Dune", price: 12.99 };

const onSale = { ...book, price: 9.99, sale: true };
console.log(onSale);
console.log(book);
console.log(onSale === book);

const defaults = { theme: "light", fontSize: 16 };
const saved = { theme: "dark" };
console.log({ ...defaults, ...saved });
