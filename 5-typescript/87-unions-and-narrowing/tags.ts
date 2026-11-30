type Tag = "HTML" | "CSS" | "JavaScript";

function badge(tag: Tag): string {
  if (tag === "Javascript") {
    return "[JS]";
  }
  return "[" + tag + "]";
}

console.log(badge("css"));
