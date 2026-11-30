import { findBook } from "./shop.js";

findBook("dune")
  .then((book) => console.log("Found:", book.title))
  .catch((error) => console.log("Failed:", error.message))
  .finally(() => console.log("Search for dune is over"));

findBook("emma")
  .then((book) => console.log("Found:", book.title))
  .catch((error) => console.log("Failed:", error.message))
  .finally(() => console.log("Search for emma is over"));
