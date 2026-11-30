function makeDiscount(percent) {
  return (price) => price * (1 - percent / 100);
}

const tenOff = makeDiscount(10);
const halfOff = makeDiscount(50);

console.log(tenOff(20));
console.log(halfOff(20));
