class OutOfStockError extends Error {
  constructor(title) {
    super(`${title} is out of stock`);
    this.name = "OutOfStockError";
  }
}

const stock = { Dune: { count: 3 }, Frankenstein: { count: 0 } };

function reserve(title) {
  if (stock[title].count === 0) {
    throw new OutOfStockError(title);
  }
  stock[title].count -= 1;
  return `${title} reserved`;
}

for (const title of ["Dune", "Frankenstein", "Emma"]) {
  try {
    console.log(reserve(title));
  } catch (error) {
    if (error instanceof OutOfStockError) {
      console.log("Sorry:", error.message);
    } else {
      console.log("Bug:", error.name, error.message);
    }
  }
}
