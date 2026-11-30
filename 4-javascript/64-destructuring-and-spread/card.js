function show({ title, price, rating }) {
  document.querySelector("#title").textContent = title;
  document.querySelector("#price").textContent = `$${price.toFixed(2)}`;
  document.querySelector("#rating").textContent = `Rating: ${rating?.stars ?? "none yet"}`;
  console.log(title, rating?.stars);
}

const dune = { title: "Dune", price: 12.99, rating: { stars: 5 } };
const emma = { ...dune, title: "Emma", price: 7.5, rating: undefined };
show(emma);
