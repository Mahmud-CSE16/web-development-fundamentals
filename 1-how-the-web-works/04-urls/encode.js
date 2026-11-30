const title = "War & Peace";
console.log(encodeURIComponent(title));

const url = new URL("https://shop.example.com/books/search");
url.searchParams.set("q", title);
url.searchParams.set("sort", "price");
console.log(url.href);
console.log(url.searchParams.get("q"));
