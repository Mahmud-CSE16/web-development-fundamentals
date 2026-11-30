const net = require("node:net");

const tap = net.createServer((socket) => {
  let seen = "";
  socket.on("data", (bytes) => (seen += bytes));
  setTimeout(() => {
    console.log(seen.replaceAll("\r", "").trim());
    socket.end("HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n");
  }, 500);
});

tap.listen(8907);
