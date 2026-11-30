const titles = ["Dune", "Moby-Dick", "Frankenstein"];
const prices = [12.99, 11.25, 8.75];

for (let i = 0; i < titles.length; i++) {
  const price = prices[i].toFixed(2);
  console.log(`${i + 1}. ${titles[i]}: $${price}`);
}
