const box = document.querySelector("#message");
box.value = sessionStorage.getItem("draft") || "";
console.log("Draft restored:", box.value.length, "characters");

box.addEventListener("input", () => {
  sessionStorage.setItem("draft", box.value);
});
