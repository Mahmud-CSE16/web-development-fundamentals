const heading = document.querySelector("h1");
const note = document.querySelector(".note");
const box = heading.getBoundingClientRect();

console.log("elements in body:", document.body.children.length);
console.log("note is in the DOM:", note !== null);
console.log("heading color:", getComputedStyle(heading).color);
console.log("heading box:", box.width, "wide, starts at", box.x, box.y);
