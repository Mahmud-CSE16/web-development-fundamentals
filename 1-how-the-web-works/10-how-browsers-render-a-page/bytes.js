const fs = require("node:fs");

const bytes = fs.readFileSync("index.html");
console.log("bytes received:", bytes.length);
console.log("first five bytes:", [...bytes.subarray(0, 5)].join(" "));
console.log("as characters:", bytes.subarray(0, 5).toString());
