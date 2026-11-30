const list = document.querySelector("#labels");
for (const line of lines) {
  const item = document.createElement("li");
  item.textContent = line;
  list.append(item);
}
