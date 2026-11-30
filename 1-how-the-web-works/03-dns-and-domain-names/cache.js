const records = { "example.com": "192.0.2.10", "shop.example.com": "192.0.2.25" };
const cache = {};

function lookup(name) {
  if (cache[name]) {
    return `${name} -> ${cache[name]} (from cache)`;
  }
  cache[name] = records[name];
  return `${name} -> ${cache[name]} (asked the name servers)`;
}

console.log(lookup("example.com"));
console.log(lookup("shop.example.com"));
console.log(lookup("example.com"));
