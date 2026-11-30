const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");

function find(pattern) {
  const match = html.match(pattern);
  return match ? match[1] : "(missing)";
}

console.log("Tab:        ", find(/<title>(.*?)<\/title>/));
console.log("Search:     ", find(/name="description" content="(.*?)"/));
console.log("Card title: ", find(/property="og:title" content="(.*?)"/));
console.log("Card text:  ", find(/property="og:description" content="(.*?)"/));
console.log("Card image: ", find(/property="og:image" content="(.*?)"/));
console.log("Icon:       ", find(/rel="icon" href="(.*?)"/));
