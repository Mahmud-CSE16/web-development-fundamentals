const fs = require("node:fs");

function report(file) {
  const html = fs.readFileSync(file, "utf8");
  const pick = (pattern) => (html.match(pattern) || [])[1] || "";
  const title = pick(/<title>(.*?)<\/title>/);
  const description = pick(/name="description" content="(.*?)"/);

  console.log(file);
  console.log("  title:      ", title.length, "characters:", title);
  console.log("  description:", description.length, "characters");
  console.log("  canonical:  ", pick(/rel="canonical" href="(.*?)"/) || "none");
  for (const [, level, text] of html.matchAll(/<h([1-6]).*?>(.*?)<\/h\1>/g)) {
    console.log("  " + "  ".repeat(level) + "h" + level, text);
  }
  const data = html.match(/ld\+json">(.*?)<\/script>/s);
  if (data) {
    const book = JSON.parse(data[1]);
    console.log("  data:       ", book["@type"], "/", book.name, "/", book.author.name, "/", book.offers.price);
  }
}

report("before.html");
report("book.html");
