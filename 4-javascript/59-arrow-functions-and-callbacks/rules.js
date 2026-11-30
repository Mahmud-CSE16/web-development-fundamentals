function applyRule(price, rule) {
  const reduced = rule(price);
  return `$${reduced.toFixed(2)}`;
}

const tenPercentOff = (price) => price * 0.9;
const twoDollarsOff = (price) => price - 2;

console.log(applyRule(14.5, tenPercentOff));
console.log(applyRule(14.5, twoDollarsOff));
console.log(applyRule(14.5, (price) => price / 2));
