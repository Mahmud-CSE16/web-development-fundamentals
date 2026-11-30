function firstOr(
  items: (string | number)[],
  fallback: string | number,
): string | number {
  if (items.length === 0) {
    return fallback;
  }
  return items[0];
}

const title = firstOr(["Dune", "Emma"], "Untitled");
console.log(title.toUpperCase());
