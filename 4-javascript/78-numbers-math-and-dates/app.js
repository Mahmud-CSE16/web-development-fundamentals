const books = [
  { title: "Dune", cents: 1299 },
  { title: "War and Peace", cents: 1450 },
  { title: "Frankenstein", cents: 875 },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const list = document.querySelector("#prices");
let total = 0;
for (const book of books) {
  const item = document.createElement("li");
  item.textContent = `${book.title}: ${money.format(book.cents / 100)}`;
  list.append(item);
  total += book.cents;
}

const night = new Date("2026-03-14T18:00:00Z");
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
document.querySelector("#event").textContent =
  `All three: ${money.format(total / 100)}. Reading night: ${day.format(night)}.`;
