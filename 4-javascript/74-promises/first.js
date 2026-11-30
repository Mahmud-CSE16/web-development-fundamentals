const order = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Dune");
  }, 100);
});

console.log("Right away:", order);

order.then((title) => {
  console.log("Arrived:", title);
  console.log("Afterwards:", order);
});

console.log("Script ends");
