interface Book {
  title: string;
  price: number;
}

type CatalogState =
  | { status: "loading" }
  | { status: "ready"; books: Book[] }
  | { status: "failed"; message: string };

function describe(state: CatalogState): string {
  switch (state.status) {
    case "loading":
      return "Loading the catalog...";
    case "ready":
      return state.books.length + " books found";
    case "failed":
      return "Could not load: " + state.message;
  }
}

const states: CatalogState[] = [
  { status: "loading" },
  {
    status: "ready",
    books: [
      { title: "Dune", price: 12.99 },
      { title: "Frankenstein", price: 8.75 },
    ],
  },
  { status: "failed", message: "the server did not answer" },
];

for (const state of states) {
  console.log(state.status + ": " + describe(state));
}
