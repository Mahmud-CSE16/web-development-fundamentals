import { findBook } from "./shop.js";

findBook("dune")
  .then((book) => {
    console.log("Step 1:", book.title);
    return book.price;
  })
  .then((price) => {
    console.log("Step 2: the price is", price);
    return findBook("frankenstein");
  })
  .then((second) => {
    console.log("Step 3:", second.title);
    return findBook("emma");
  })
  .then((third) => {
    console.log("Step 4:", third.title);
  })
  .catch((error) => {
    console.log("Chain stopped:", error.message);
  });
