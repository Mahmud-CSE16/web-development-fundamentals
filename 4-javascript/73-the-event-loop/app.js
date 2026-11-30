const status = document.querySelector("#status");

document.querySelector("#save").addEventListener("click", () => {
  console.log("2. Click task runs");
  status.textContent = "Saving";

  setTimeout(() => {
    console.log("4. Timer task runs");
    status.textContent = "Dune saved";
  }, 100);

  console.log("3. Click task ends");
});

console.log("1. Script ends, stack is empty");
