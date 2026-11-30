const files = ["images/shop-front.jpg", "images/shop-front-small.jpg"];

for (const file of files) {
  const response = await fetch(file);
  const data = await response.blob();
  console.log(file, "is", data.size, "bytes");
}
