const dns = require("node:dns");

dns.lookup("localhost", { family: 4 }, (error, address) => {
  console.log("localhost is at", address);
});
