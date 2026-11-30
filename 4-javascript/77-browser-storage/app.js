document.cookie = "theme=dark; max-age=86400; path=/";
document.cookie = "language=en; max-age=86400; path=/";
console.log("after two writes:", document.cookie);

document.cookie = "theme=light; max-age=86400; path=/";
console.log("after a change:", document.cookie);

document.cookie = "language=; max-age=0; path=/";
console.log("after a delete:", document.cookie);
