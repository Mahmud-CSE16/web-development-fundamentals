let count = 0;

const id = setInterval(() => {
  count += 1;
  console.log("Tick", count);
  if (count === 3) {
    clearInterval(id);
    console.log("Stopped");
  }
}, 50);

console.log("Interval started");
