const review = `<img src="x" onerror="document.querySelector('h1').textContent = 'Changed by a review'; console.log('Code from the review ran')">`;

const list = document.querySelector("#reviews");
const item = document.createElement("li");
item.textContent = review;
list.append(item);
console.log("Reviews shown:", list.children.length);
