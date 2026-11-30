const http2 = require("node:http2");

const delays = { "/photo.jpg": 300, "/app.js": 150, "/styles.css": 0 };
const server = http2.createServer((request, response) => {
  setTimeout(() => response.end("ok"), delays[request.url]);
});
let connections = 0;
server.on("connection", () => (connections += 1));

function get(path, client) {
  return new Promise((done) => {
    const stream = client.request({ ":path": path });
    stream.resume();
    stream.on("end", () => done(console.log("arrived:", path)));
  });
}

server.listen(8909, async () => {
  const client = http2.connect("http://localhost:8909");
  await Promise.all(Object.keys(delays).map((path) => get(path, client)));
  console.log("connections used:", connections);
  client.close();
  server.close();
});
