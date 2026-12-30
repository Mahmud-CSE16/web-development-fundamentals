# Headers, cookies, and caching

Lesson 8 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/08-headers-cookies-and-caching)

[![Watch the video: Headers, cookies, and caching](figures/video.jpg)](https://www.youtube.com/watch?v=svpyh--L7HU)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=svpyh--L7HU)** · 15 min · available from 6 January 2027, 12:00 UTC

> In this lesson you'll learn how a forgetful protocol remembers who you are with cookies, and how caching headers keep a site fast.

## What you'll learn

- Explain how a cookie lets a stateless server recognize you
- Tell apart a cookie and the session it points to
- Read the settings that keep a cookie safe
- Describe how a browser decides whether to reuse a saved file
- Read the `Cache-Control` and `ETag` headers on a response

## Concept

HTTP forgets you after every request, yet sites keep you logged in and repeat visits load faster than first ones. Both tricks are done with headers, the name and value lines you met two lessons ago. One pair of headers gives the server a memory, and another pair lets the browser skip downloads.

| Job                     | Response header | Request header   |
|-------------------------|-----------------|------------------|
| Remember the visitor    | `Set-Cookie`    | `Cookie`         |
| Reuse a saved file      | `Cache-Control` | none needed      |
| Check a saved file      | `ETag`          | `If-None-Match`  |

A `cookie` is a short piece of text the server asks the browser to keep. The server sends it once in a `Set-Cookie` header. From then on the browser attaches it, in a `Cookie` header, to every request it makes to that site. It works like a cloakroom ticket: the attendant does not remember your face, only the number you hand back.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: POST /login
  S-->>B: 200 OK, Set-Cookie: session=abc123
  Note over B: saves the cookie
  B->>S: GET /account, Cookie: session=abc123
  S-->>B: 200 OK, Hello again, Alex
```

*The server stays forgetful. The browser reminds it on every request.*

The cookie usually holds only an id, not your details. The details stay on the server in a record called a `session`, and the id in the cookie is how the server finds the right one. That is why a stolen cookie is as good as a stolen password while it lasts: whoever sends the id is treated as you.

| Thing        | Where it lives | Example                          |
|--------------|----------------|----------------------------------|
| Session id   | In the browser, as a cookie | `abc123`            |
| Session data | On the server  | Alex, logged in, one book in cart |

Because a cookie can stand in for a login, the server adds settings to it after a semicolon. Each one closes a different way of losing it. You will see these four on nearly every login cookie.

| Setting    | What it does                               |
|------------|--------------------------------------------|
| `HttpOnly` | Hides the cookie from JavaScript on the page |
| `Secure`   | Sends it over HTTPS only                   |
| `SameSite` | Limits sending it on requests from other sites |
| `Max-Age`  | Seconds to keep it before deleting         |

The second trick is the `cache`: a store of files the browser has already downloaded. A logo or a stylesheet rarely changes, so fetching it again on every page is wasted time. The server says how long a copy stays good with `Cache-Control`, and while the copy is fresh the browser uses it without sending any request at all.

```mermaid
flowchart TD
  A[Page needs styles.css] --> B{Copy in the cache?}
  B -- no --> C[Request it: 200 and the file]
  B -- yes --> D{Still fresh?}
  D -- yes --> E([Use the copy, no request])
  D -- no --> F[Ask the server if it changed]
  F --> G([304: keep the copy])
  F --> H([200: here is a new file])
```

*The fastest request is the one that is never sent.*

When a copy is too old, the browser does not throw it away. The first response carried an `ETag`, a short fingerprint of the file. The browser sends that fingerprint back in `If-None-Match`, and if the file is the same the server answers `304 Not Modified` with no body.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /styles.css
  S-->>B: 200 OK, ETag v1, the file
  Note over B: an hour later, the copy is stale
  B->>S: GET /styles.css, If-None-Match v1
  S-->>B: 304 Not Modified, no body
```

*Checking a copy costs a few hundred bytes, not the whole file.*

`Cache-Control` takes a few values, and choosing one is a decision about how wrong a stale copy would be. A logo that is an hour old harms nobody. A bank balance that is an hour old does.

| Value          | What the browser does                  | Good for            |
|----------------|----------------------------------------|---------------------|
| `max-age=3600` | Reuses the copy for an hour, no request | Images, styles, scripts |
| `no-cache`     | Keeps a copy but checks it every time  | Pages that change   |
| `no-store`     | Never keeps a copy                     | Private data        |

## Code

This server has a login. The path `/login` hands out a cookie, and `/account` only answers if the cookie comes back. It also prints the `Cookie` header of every request, so you can see when the browser reminded it.

```javascript
// cookies.js
const http = require("node:http");

const server = http.createServer((request, response) => {
  const cookie = request.headers.cookie ?? "none";
  console.log("server got:", request.url, "| cookie:", cookie);
  response.sendDate = false;
  response.setHeader("Content-Type", "text/plain");
  if (request.url === "/login") {
    response.setHeader("Set-Cookie", "visitor=alex; HttpOnly; Max-Age=3600");
    response.end("Welcome, Alex\n");
  } else if (cookie.includes("visitor=alex")) {
    response.end("Hello again, Alex\n");
  } else {
    response.statusCode = 401;
    response.end("Who are you?\n");
  }
});

server.listen(8908);
```

**What the code does**

- **Lines 1-3**: The usual start: the HTTP tools, and a server that runs this code for every request.
- **Lines 4-5**: Read the Cookie header of the request, or the word none if there is no such header, and print it.
- **Lines 6-7**: Leave out the date and answer in plain text.
- **Lines 8-10**: The login path sends a Set-Cookie header: the cookie visitor equals alex, hidden from JavaScript, kept for an hour.
- **Lines 11-12**: Any other path, if the cookie came with the request, greets Alex by name.
- **Lines 13-15**: Without the cookie, the answer is 401: the server does not know who is asking.
- **Line 19**: Listen on port 8908.

First visit the account page as a stranger, with no cookie.

```bash
# stranger.sh
node cookies.js &
sleep 2
curl -s -i http://localhost:8908/account
kill $!
```

**Output**

```text
server got: /account | cookie: none
HTTP/1.1 401 Unauthorized
Content-Type: text/plain
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 13

Who are you?
```

Now log in and come back. A browser stores cookies by itself. `curl` needs to be told: `-c` saves the cookies it receives to a file, and `-b` sends them back from that file.

```bash
# login.sh
node cookies.js &
sleep 2
curl -s -i -c jar.txt http://localhost:8908/login
curl -s -b jar.txt http://localhost:8908/account
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server and wait.
- **Line 3**: Request the login path, show the headers, and save any cookie to the file jar dot txt.
- **Line 4**: Request the account page, sending the cookies from that file.
- **Line 5**: Stop the server.
- **Output**: The login request arrived with no cookie, and the response carries Set-Cookie with all three parts. The second request arrived with visitor equals alex, and the server greeted Alex. It did not remember anything. It was told.

**Output**

```text
server got: /login | cookie: none
HTTP/1.1 200 OK
Content-Type: text/plain
Set-Cookie: visitor=alex; HttpOnly; Max-Age=3600
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Welcome, Alex
server got: /account | cookie: visitor=alex
Hello again, Alex
```

A second small server shows caching. It serves one stylesheet with a lifetime and a fingerprint, and it answers `304` when the request proves the browser already holds that version.

```javascript
// cache.js
const http = require("node:http");

const server = http.createServer((request, response) => {
  const held = request.headers["if-none-match"] ?? "nothing";
  console.log("server got:", request.url, "| browser holds:", held);
  response.sendDate = false;
  response.setHeader("Cache-Control", "max-age=3600");
  response.setHeader("ETag", '"v1"');
  if (held === '"v1"') {
    response.statusCode = 304;
    response.end();
  } else {
    response.setHeader("Content-Type", "text/css");
    response.end("h1 { color: darkslateblue; }\n");
  }
});

server.listen(8908);
```

**What the code does**

- **Lines 1-3**: The same start as every server so far.
- **Lines 4-5**: Read the If-None-Match header, which holds the fingerprint of the copy the browser has, and print it.
- **Lines 6-8**: Every answer says the file stays fresh for 3600 seconds, and that its fingerprint is v1.
- **Lines 9-11**: If the browser already holds v1, answer 304 and send no body.
- **Lines 12-14**: Otherwise send the stylesheet itself.
- **Line 18**: Listen on port 8908.

Two requests for the same file. The first is a first visit. The second sends the fingerprint back, the way a browser does once its copy has gone stale.

```bash
# cache.sh
node cache.js &
sleep 2
curl -s -i http://localhost:8908/styles.css
curl -s -i -H 'If-None-Match: "v1"' http://localhost:8908/styles.css
kill $!
```

**What the code does**

- **Lines 1-2**: Start the cache server and wait.
- **Line 3**: Ask for the stylesheet with nothing saved.
- **Line 4**: Ask again, adding a header that says which version is already held.
- **Line 5**: Stop the server.
- **Output**: The first response is 200 with the cache lifetime, the fingerprint, and 29 bytes of CSS. The second is 304 Not Modified: the same two cache headers, no Content-Length, and nothing after the blank line. The file did not travel a second time.

**Output**

```text
server got: /styles.css | browser holds: nothing
HTTP/1.1 200 OK
Cache-Control: max-age=3600
ETag: "v1"
Content-Type: text/css
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 29

h1 { color: darkslateblue; }
server got: /styles.css | browser holds: "v1"
HTTP/1.1 304 Not Modified
Cache-Control: max-age=3600
ETag: "v1"
Connection: keep-alive
Keep-Alive: timeout=5
```

A real browser keeps cookies the same way. This page uses two lines of JavaScript, which you will learn much later, to store two cookies and then print every cookie the page is allowed to read.

```html
<!-- cookie.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p id="note"></p>
    <script>
      document.cookie = "visitor=alex";
      document.cookie = "theme=dark";
      document.querySelector("#note").textContent =
        "Cookies this page can read: " + document.cookie;
    </script>
  </body>
</html>
```

**What the code does**

- **Lines 1-5**: The start of an HTML page, with a title for the browser tab.
- **Lines 7-8**: A heading, and an empty paragraph for the result.
- **Lines 10-11**: Ask the browser to store two cookies for this site.
- **Lines 12-13**: Read back all the cookies the page can see, and put that text into the empty paragraph.

The browser stored both and handed them back as one line, in the same `name=value; name=value` shape the `Cookie` header uses.

![Two cookies, stored and read back by a real browser.](figures/fig-04.jpg)

*Two cookies, stored and read back by a real browser.*

## Try it yourself

Run `curl -s -I https://example.com` and look through the response for `cache-control` and `etag`, which may be printed in lowercase. The `-I` option asks for the headers only. If you find a `max-age`, work out how long a browser may reuse that page without asking again.

## Common mistakes

- Thinking the server remembers you. It remembers nothing between requests. The browser sends the cookie every time, and deleting the cookie logs you out.
- Putting private data in the cookie itself. A cookie is stored on the visitor's machine and can be read and edited there, so it should hold an id and the server should hold the data.
- Editing a file and not seeing the change. The browser is often showing its cached copy. A hard reload, Ctrl+Shift+R or Cmd+Shift+R, fetches everything again.

## What's next

- A cookie is text the server sets once with `Set-Cookie` and the browser returns on every request in `Cookie`.
- The cookie holds an id, and the session data stays on the server.
- `Cache-Control` says how long a copy stays fresh, and `ETag` lets the browser check a stale copy for the price of a `304`.

Cookies and caches both reduce what has to cross the network. HTTP itself has been redesigned twice with the same goal, and the next lesson compares the three versions in use today and what each one changed.

---

The code from this lesson is in this folder: [`cache.js`](cache.js), [`cookie.html`](cookie.html), [`cookies.js`](cookies.js).

← [HTTPS and TLS](../../1-how-the-web-works/07-https-and-tls) · [Contents](../../README.md) · [HTTP/1.1, HTTP/2, and HTTP/3](../../1-how-the-web-works/09-http-versions) →
