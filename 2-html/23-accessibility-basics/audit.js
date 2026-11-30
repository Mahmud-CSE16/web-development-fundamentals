const fs = require("node:fs");

function audit(file) {
  const html = fs.readFileSync(file, "utf8");
  const count = (pattern) => (html.match(pattern) || []).length;
  console.log(file);
  console.log("  landmarks:            ", count(/<(header|nav|main|footer)[ >]/g));
  console.log("  images without alt:   ", count(/<img(?![^>]*alt=)/g));
  console.log("  fields without label: ", count(/<input/g) - count(/<label/g));
  console.log("  click here links:     ", count(/>click here</gi));
}

audit("before.html");
audit("index.html");
