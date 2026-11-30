function firstOr<T>(items: T[], fallback: T): T {
  if (items.length === 0) {
    return fallback;
  }
  return items[0];
}

const price = firstOr([12.99, 14.5], "none");
const title = firstOr(["Dune"], "Untitled");
console.log(title.toFixed(2));
