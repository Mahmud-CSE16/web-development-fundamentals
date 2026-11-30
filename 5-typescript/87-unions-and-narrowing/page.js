const container = document.querySelector("#states");
for (const state of states) {
  const line = document.createElement("p");
  line.className = state.status;
  line.textContent = describe(state);
  container.append(line);
}
