const shop = "Harbor Books";

function receipt(title) {
  const line = `${title}, sold by ${shop}`;
  return line;
}

console.log(receipt("Dune"));
console.log(typeof shop, typeof title, typeof line);
