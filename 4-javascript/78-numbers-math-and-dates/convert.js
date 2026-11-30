const good = Number("12.99");
const bad = Number("12.99 dollars");
console.log(good, bad);
console.log(bad + 5);
console.log(Number.isNaN(good), Number.isNaN(bad));
console.log(parseInt("42px", 10));

const prices = [12.99, 14.5, 9.99, 11.25];
console.log(Math.max(...prices), Math.min(...prices));
console.log(Math.round(11.25), Math.floor(12.99), Math.ceil(9.01));
