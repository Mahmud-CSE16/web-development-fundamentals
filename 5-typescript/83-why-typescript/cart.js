function total(price, shipping) {
  return price + shipping;
}

const fromForm = "12.99";

console.log("Total:", total(Number(fromForm), 2.5));
