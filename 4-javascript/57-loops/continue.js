const id = "war-and-peace";
let letters = 0;

for (const character of id) {
  if (character === "-") {
    continue;
  }
  letters++;
}
console.log(`${id.length} characters, ${letters} letters`);
