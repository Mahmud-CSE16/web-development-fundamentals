const page = "https://harborbooks.example/books/dune.html";
const links = [
  "frankenstein.html",
  "../catalog.html",
  "../images/dune.jpg",
  "/index.html",
  "#reviews",
  "https://example.com/",
];

for (const href of links) {
  console.log(href.padEnd(21), new URL(href, page).href);
}
