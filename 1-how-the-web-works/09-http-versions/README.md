# HTTP/1.1, HTTP/2, and HTTP/3

Lesson 9 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/09-http-versions)

[![Watch the video: HTTP/1.1, HTTP/2, and HTTP/3](figures/video.jpg)](https://www.youtube.com/watch?v=9Q19GbP9V6I)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=9Q19GbP9V6I)** · 13 min · available from 7 January 2027, 00:00 UTC

> In this lesson you'll compare the three versions of HTTP in use today and see what each one changed to make pages load faster.

## What you'll learn

- Explain why one slow file can hold up a whole page on HTTP/1.1
- Describe how HTTP/2 sends many files over one connection at once
- Say what HTTP/3 replaced underneath HTTP and why
- Recognize which version a response used
- Know what the version changes for you as a developer, and what it does not

## Concept

A page is many requests, often a hundred or more. The three versions of HTTP in use today agree on what a request means: the same methods, status codes, and headers you have learned. They differ in how those requests share the connection to the server, and that is where the speed comes from.

| Version    | Published | The big change                          |
|------------|-----------|-----------------------------------------|
| `HTTP/1.1` | 1997      | Keeps one connection open for many requests |
| `HTTP/2`   | 2015      | Many requests at the same time on one connection |
| `HTTP/3`   | 2022      | Replaces TCP underneath with QUIC       |

On `HTTP/1.1`, a connection carries one request at a time. The browser sends a request and must wait for the whole response before it can send the next. If the first file is slow, everything queued behind it waits. This is called `head-of-line blocking`, and it is a supermarket with one open checkout.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /photo.jpg
  Note over S: slow, large file
  S-->>B: photo.jpg
  B->>S: GET /styles.css
  S-->>B: styles.css
```

*HTTP/1.1 on one connection. The stylesheet waits behind the photo.*

Browsers worked around this by opening several connections to the same site, usually up to six. That helps, but every connection needs its own TCP and TLS handshakes before it carries anything, and six lanes are still not many for a hundred files.

```mermaid
flowchart LR
  A[Browser] --> B[Connection 1: photo.jpg]
  A --> C[Connection 2: styles.css]
  A --> D[Connection 3: app.js]
  B --> E[Server]
  C --> E
  D --> E
```

*The HTTP/1.1 workaround: more connections, each with its own setup cost.*

`HTTP/2` keeps a single connection and lets every request use it at once. Each request and response becomes a numbered `stream`. The streams are cut into small pieces called frames, and frames from different streams are mixed on the wire and sorted out at the other end. This is `multiplexing`, and it is the packet idea from the internet lesson applied one layer up.

| Feature          | HTTP/1.1                | HTTP/2                    |
|------------------|-------------------------|---------------------------|
| Format on the wire | Readable text         | Compact binary frames     |
| Requests at once | One per connection      | Many on one connection    |
| Repeated headers | Sent in full every time | Compressed                |

One weakness remained. HTTP/2 still runs on TCP, and TCP delivers bytes strictly in order. When a single packet is lost, TCP holds back everything that arrived after it until the missing packet is resent, even data that belongs to other streams. The blocking moved from HTTP down to the layer beneath it.

```mermaid
flowchart TD
  A[One packet is lost] --> B{What carries the streams?}
  B -- TCP --> C[TCP waits for the resend]
  C --> D([Every stream pauses])
  B -- QUIC --> E[QUIC knows which stream the packet was in]
  E --> F([Only that stream pauses])
```

*Why HTTP/3 changed the transport. A diagram, since packet loss cannot be staged here.*

`HTTP/3` fixes that by replacing TCP with a newer transport called `QUIC`. QUIC is built on `UDP`, a bare way to send packets with no ordering and no resending, and it adds reliable delivery back per stream. Encryption is part of QUIC itself, so HTTP/3 is always encrypted.

| Layer      | HTTP/1.1 | HTTP/2 | HTTP/3            |
|------------|----------|--------|-------------------|
| Encryption | TLS      | TLS    | Built into QUIC   |
| Transport  | TCP      | TCP    | QUIC, on UDP      |

Merging the two handshakes also makes a new connection cheaper. TCP needs one round trip to connect and TLS 1.3 needs another before the first request can leave. QUIC does both in one. On a slow mobile network, each round trip saved is time the visitor can feel.

![Counted from the protocol designs, with TLS 1.3. A TCP handshake plus a TLS handshake, against one QUIC handshake.](figures/fig-04.jpg)

*Counted from the protocol designs, with TLS 1.3. A TCP handshake plus a TLS handshake, against one QUIC handshake.*

You do not choose the version in your HTML. The browser and the server pick the newest one they both support, and fall back when a network blocks it. Turning on HTTP/2 or HTTP/3 is a setting on the server or the hosting service, and most hosts have it on already.

```mermaid
flowchart TD
  A[Browser connects to a site] --> B{Both support HTTP/3?}
  B -- yes --> C([Use HTTP/3])
  B -- no --> D{Both support HTTP/2?}
  D -- yes --> E([Use HTTP/2])
  D -- no --> F([Use HTTP/1.1])
```

*Simplified. The page and its code are the same in every case.*

## Code

You are not expected to write this. It is a lab instrument: a server where the photo takes 300 milliseconds, the script 150, and the stylesheet none, plus a client that asks for all three at the same moment over HTTP/1.1. The number given on the command line is how many connections the client may open, and it is one unless you say otherwise.

```javascript
// http1.js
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
```

**What the code does**

- **Line 1**: The HTTP/1.1 tools.
- **Lines 3-6**: Three files and how long the server takes to answer each. The photo is the slow one, and it is listed first.
- **Lines 7-8**: Count every new connection that reaches the server.
- **Lines 10-17**: A helper that requests one path and prints the word arrived when the whole response is in.
- **Lines 19-21**: Once the server is listening, read the connection limit, one by default, and make a client that keeps to it.
- **Line 22**: Ask for all three files at the same moment and wait until all three are back.
- **Lines 23-25**: Print how many connections were used, then shut everything down.
- **Output**: The files arrived in the order they were asked for, slowest first. The stylesheet needed no time at all and still came last, because one connection handles one request at a time.

**Output**

```text
arrived: /photo.jpg
arrived: /app.js
arrived: /styles.css
connections used: 1
```

Now the workaround browsers use. The same program, allowed three connections.

```bash
# three.sh
node http1.js 3
```

**Output**

```text
arrived: /styles.css
arrived: /app.js
arrived: /photo.jpg
connections used: 3
```

This is the same experiment over HTTP/2. The delays, the helper, and the three requests are the same. What differs is line 1, and a client that opens a single connection and sends everything through it.

```javascript
// http2.js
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
```

**What the code does**

- **Line 1**: The HTTP/2 tools this time.
- **Lines 3-8**: The same three delays, the same kind of server, and the same connection counter.
- **Lines 10-16**: The helper now opens a stream on an existing connection. A stream is one request and its response.
- **Lines 18-19**: Connect to the server once.
- **Line 20**: Open three streams at the same moment on that one connection, and wait for all of them.
- **Lines 21-23**: Print the connection count and shut down.
- **Output**: The fast files arrived first and the photo last, exactly like the three-connection run, but the count says one. Three responses shared a single connection and none waited for another.

**Output**

```text
arrived: /styles.css
arrived: /app.js
arrived: /photo.jpg
connections used: 1
```

## Try it yourself

Run `curl -s -I https://example.com` and read the first line of the response. It names the version that was used, such as `HTTP/2 200`. Then run `curl -s -I --http1.1 https://example.com` and compare the first lines and the capital letters in the header names.

## Common mistakes

- Thinking a newer version changes what you write. Methods, status codes, headers, cookies, and caching work the same in all three. Only the delivery changed.
- Assuming HTTP/2 makes the number of requests free. Each file still has to be found, sent, and processed, so a page with five hundred requests is slow on any version.
- Expecting every visitor to get HTTP/3. Some networks block UDP, and the browser quietly falls back to HTTP/2. Your site has to work on all of them, and it does without any effort from you.

## What's next

- HTTP/1.1 handles one request at a time per connection, so a slow response blocks the ones behind it.
- HTTP/2 multiplexes many streams over one connection, and HTTP/3 moves those streams onto QUIC so one lost packet stalls only one stream.
- The version is negotiated by the browser and the server. Your pages do not change.

That is the whole journey of the bytes, from a name to an address to an encrypted, multiplexed response. The next lesson follows what the browser does once the bytes have arrived: how HTML and CSS text becomes the picture on your screen.

---

The code from this lesson is in this folder: [`http1.js`](http1.js), [`http2.js`](http2.js).

← [Headers, cookies, and caching](../../1-how-the-web-works/08-headers-cookies-and-caching) · [Contents](../../README.md) · [How browsers render a page](../../1-how-the-web-works/10-how-browsers-render-a-page) →
