const cart = ["Dune"];

cart.push("Frankenstein");
cart.unshift("Moby-Dick");
console.log(cart);

const last = cart.pop();
const first = cart.shift();
console.log(last, first);
console.log(cart, cart.length);
