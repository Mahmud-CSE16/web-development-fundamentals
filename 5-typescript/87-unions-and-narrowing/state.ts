interface Book {
  title: string;
  price: number;
}

type CatalogState =
  | { status: "loading" }
  | { status: "ready"; books: Book[] }
  | { status: "failed"; message: string };

function count(state: CatalogState): number {
  return state.books.length;
}

function describe(state: CatalogState): string {
  switch (state.status) {
    case "loading":
      return "Loading the catalog...";
    case "ready":
      return state.books.length + " books found";
  }
}
