const http = require("node:http");

const delays = { "/photo.jpg": 300, "/app.js": 150, "/styles.css": 0 };
const server = http.createServer((request, response) => {
  setTimeout(() => response.end("ok"), delays[request.url]);
});
let connections = 0;
server.on("connection", () => (connections += 1));

function get(path, agent) {
  return new Promise((done) => {
    http.get({ port: 8909, path, agent }, (response) => {
      response.resume();
      response.on("end", () => done(console.log("arrived:", path)));
    });
  });
}

server.listen(8909, async () => {
  const limit = Number(process.argv[2] ?? 1);
  const agent = new http.Agent({ keepAlive: true, maxSockets: limit });
  await Promise.all(Object.keys(delays).map((path) => get(path, agent)));
  console.log("connections used:", connections);
  agent.destroy();
  server.close();
});
