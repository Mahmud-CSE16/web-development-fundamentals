function firstOr<T>(items: T[], fallback: T): T {
  if (items.length === 0) {
    return fallback;
  }
  return items[0];
}

const title = firstOr(["Dune", "Emma"], "Untitled");
const price = firstOr([12.99, 14.5], 0);
const empty = firstOr([], "Untitled");

console.log(title.toUpperCase());
console.log(price.toFixed(1));
console.log(empty);
