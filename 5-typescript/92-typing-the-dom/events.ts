const search = document.querySelector("input");

if (search !== null) {
  search.addEventListener("input", (event) => {
    console.log(event.target.value);
  });

  search.addEventListener("click", (event) => {
    console.log(event.key);
  });
}
