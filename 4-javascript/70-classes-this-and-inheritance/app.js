class ReadingList {
  constructor(output) {
    this.count = 0;
    this.output = output;
  }

  add() {
    this.count += 1;
    this.output.textContent = `Books on your list: ${this.count}`;
  }
}

const list = new ReadingList(document.querySelector("#count"));
const button = document.querySelector("#add");

button.addEventListener("click", () => list.add());
