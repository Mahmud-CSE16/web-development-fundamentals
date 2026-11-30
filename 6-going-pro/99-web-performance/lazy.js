window.addEventListener("load", () => {
  const images = performance
    .getEntriesByType("resource")
    .filter((entry) => entry.initiatorType === "img");
  let bytes = 0;
  for (const image of images) {
    bytes += image.encodedBodySize;
  }
  console.log("Images downloaded:", images.length);
  console.log("Bytes of images:", bytes);
});
