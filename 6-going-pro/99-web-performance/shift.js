const banner = document.querySelector("#banner");
const hours = document.querySelector("#hours");

function textTop() {
  return Math.round(hours.getBoundingClientRect().top);
}

console.log("Before the image: text is", textTop(), "px from the top");
banner.src = "images/shop-front-small.jpg";
banner.addEventListener("load", () => {
  console.log("After the image: text is", textTop(), "px from the top");
});
