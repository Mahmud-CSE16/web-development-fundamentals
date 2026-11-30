interface Book {
  readonly id: string;
  title: string;
  price: number;
  subtitle?: string;
}

const dune: Book = { id: "dune", title: "Dune", price: 12.99 };

dune.price = 11.99;
dune.id = "dune-2";
console.log(dune.subtitle.toUpperCase());
