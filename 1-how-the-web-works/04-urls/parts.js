const address = "https://shop.example.com:8443/books/search?q=dune&sort=price#reviews";
const url = new URL(address);

console.log("scheme:  ", url.protocol);
console.log("host:    ", url.hostname);
console.log("port:    ", url.port);
console.log("path:    ", url.pathname);
console.log("query:   ", url.search);
console.log("fragment:", url.hash);
