function readTitle(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof value.title === "string"
  ) {
    return value.title;
  }
  return "Untitled";
}

console.log(readTitle(JSON.parse('{"title": "Dune"}')));
console.log(readTitle(JSON.parse('{"titel": "Dune"}')));
console.log(readTitle("Emma"));
console.log(readTitle(42));
