const price = 12.99;
let saved = 0;
let weeks = 0;

while (saved < price) {
  saved += 5;
  weeks++;
  console.log(`Week ${weeks}: saved $${saved}`);
}
console.log(`You can buy it after ${weeks} weeks`);
