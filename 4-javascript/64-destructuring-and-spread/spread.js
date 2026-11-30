const classics = ["War and Peace", "Pride and Prejudice"];
const modern = ["Dune"];

const all = [...classics, ...modern, "Moby-Dick"];
console.log(all);

const copy = [...classics];
copy.push("Emma");
console.log(copy.length, classics.length);

const prices = [12.99, 14.5, 9.99];
console.log(Math.max(...prices));
