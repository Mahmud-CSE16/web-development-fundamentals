const title = "Pride and Prejudice";
let firstWord = "";

for (const letter of title) {
  if (letter === " ") {
    break;
  }
  firstWord += letter;
}
console.log(firstWord);
