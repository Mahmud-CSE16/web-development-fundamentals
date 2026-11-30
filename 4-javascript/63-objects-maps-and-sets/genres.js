const genres = ["Science fiction", "Classic", "Classic", "Adventure", "Horror", "Poetry"];
const unique = new Set(genres);

console.log(genres.length, unique.size);
console.log(unique.has("Horror"));

unique.add("Classic");
unique.add("Travel");
console.log(unique.size);
console.log(Array.from(unique).toSorted().join(", "));
