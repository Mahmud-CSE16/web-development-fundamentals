function total(price: number, shipping: number): number {
  return price + shipping;
}

const fromForm = "12.99";

console.log("Total:", total(Number(fromForm), 2.5));
