function describe(state) {
  switch (state.status) {
    case "loading":
      return "Loading the catalog...";
    case "ready":
      return state.books.length + " books found";
    case "failed":
      return "Could not load: " + state.message;
  }
}

const states = [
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
