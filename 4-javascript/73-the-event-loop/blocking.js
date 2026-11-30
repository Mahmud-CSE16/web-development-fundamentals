setTimeout(() => {
  console.log("Timer callback, late");
}, 10);

console.log("Loop starts");
let total = 0;
for (let i = 0; i < 50000000; i++) {
  total += i;
}
console.log("Loop finished");
