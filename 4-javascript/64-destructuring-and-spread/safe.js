const dune = { title: "Dune", rating: { stars: 5 }, stock: 0 };
const emma = { title: "Emma" };

console.log(dune.rating?.stars);
console.log(emma.rating?.stars);
console.log(emma.rating?.stars ?? "No ratings yet");

console.log(dune.stock ?? "unknown");
console.log(dune.stock || "unknown");
console.log(emma.stock ?? "unknown");
