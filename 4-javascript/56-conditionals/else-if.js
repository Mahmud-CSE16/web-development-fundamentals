const stock = 2;

if (stock === 0) {
  console.log("Sold out");
} else if (stock < 3) {
  console.log(`Only ${stock} left`);
} else {
  console.log("In stock");
}
