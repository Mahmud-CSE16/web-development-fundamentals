function stockMessage(stock) {
  if (stock === 0) {
    return "Sold out";
  }
  if (stock < 3) {
    return `Only ${stock} left`;
  }
  return "In stock";
}
for (let stock = 0; stock <= 4; stock += 2) {
  console.log(stock, stockMessage(stock));
}
