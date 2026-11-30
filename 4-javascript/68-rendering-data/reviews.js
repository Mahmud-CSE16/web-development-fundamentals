const reviews = [
  "A slow start, then I could not put it down.",
  `Nice book. <img src="x" onerror="document.querySelector('h1').textContent = 'Mallory was here'">`,
];

const list = document.querySelector("#reviews");

const items = reviews.map((review) => {
  const item = document.createElement("li");
  item.textContent = review;
  return item;
});

list.replaceChildren(...items);
