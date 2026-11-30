const first = document.querySelector(".book");

const list = first.parentElement;
console.log(list.tagName, list.children.length);

const second = first.nextElementSibling;
second.classList.add("featured");
console.log(second.textContent);

list.lastElementChild.remove();
console.log(list.children.length);
console.log(first.closest("body").tagName);
