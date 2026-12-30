# HTTP status codes

Lesson 6 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/06-http-status-codes)

[![Watch the video: HTTP status codes](figures/video.jpg)](https://www.youtube.com/watch?v=f8sE1yQKbA4)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=f8sE1yQKbA4)** · 13 min · available from 5 January 2027, 12:00 UTC

> In this lesson you'll learn the five families of status codes and the dozen you'll meet every week, so a 404 or a 500 tells you where to look.

## What you'll learn

- Read the status line of any response
- Name the five families of status codes by their first digit
- Recognize the twelve codes you will meet every week
- Follow a redirect from the old address to the new one
- Decide from a code whether to look at the request or at the server

## Concept

Every response starts with a status line, and in the middle of it sits a three-digit number: the `status code`. It is the server's one-word verdict on your request, given before anything else. It works like the note a courier leaves: delivered, moved to a new address, nobody by that name, or the van broke down.

| Part          | Example     | What it says                    |
|---------------|-------------|---------------------------------|
| Version       | `HTTP/1.1`  | Which version of HTTP this is   |
| Status code   | `404`       | How the request went            |
| Reason phrase | `Not Found` | The same thing in words         |

You do not need to memorize a long list, because the first digit already tells you most of it. There are five families, and each one answers the same question: who has to do something next?

| Family | Meaning       | Who acts next              |
|--------|---------------|----------------------------|
| `1xx`  | Hold on       | Nobody yet, more is coming |
| `2xx`  | It worked     | Nobody, you are done       |
| `3xx`  | Look elsewhere | The browser, by itself    |
| `4xx`  | Your request is wrong | The client         |
| `5xx`  | The server failed | The server's owner     |

The `2xx` family means success. You saw two of them in the last lesson without stopping on them. The third is for a request that worked but has nothing to send back.

| Code  | Name       | When you see it                   |
|-------|------------|-----------------------------------|
| `200` | OK         | A page or file was sent           |
| `201` | Created    | A `POST` made something new       |
| `204` | No Content | It worked, and there is no body   |

The `3xx` family means the thing you asked for is somewhere else, or you already have it. A response like this carries a header named `Location` holding the new address, and the browser goes there without asking you. That second trip is called a `redirect`.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /old-books
  S-->>B: 301, Location: /books
  Note over B: reads the Location header
  B->>S: GET /books
  S-->>B: 200 OK, the page
```

*A redirect is two requests. The browser makes the second one for you.*

Three codes from this family are worth knowing. The difference between the first two is how long the move lasts, and that matters because browsers and search engines remember a permanent move.

| Code  | Name              | What the browser does              |
|-------|-------------------|------------------------------------|
| `301` | Moved Permanently | Goes to the new address, remembers |
| `302` | Found             | Goes there this time only          |
| `304` | Not Modified      | Reuses the copy it already saved   |

The `4xx` family means the request itself is the problem, so sending it again unchanged will fail again. `401` and `403` are easy to confuse. `401` means the server does not know who you are. `403` means it knows, and the answer is still no.

| Code  | Name         | What went wrong                     |
|-------|--------------|-------------------------------------|
| `400` | Bad Request  | The server could not read it        |
| `401` | Unauthorized | You have not logged in              |
| `403` | Forbidden    | You are logged in but not allowed   |
| `404` | Not Found    | Nothing lives at that path          |

The `5xx` family means the request was fine and the server failed to handle it. Nothing you change in the browser will fix it. If it is your site, this is where you stop looking at the page and open the server's logs.

| Code  | Name                  | What it usually means             |
|-------|-----------------------|-----------------------------------|
| `500` | Internal Server Error | The server's code crashed         |
| `503` | Service Unavailable   | Overloaded or down for repairs    |

That gives you a way to debug before you understand a single line of the site's code. Read the first digit and you know which side of the conversation to inspect.

```mermaid
flowchart TD
  A[Read the first digit] --> B{2 or 3?}
  B -- yes --> C([Nothing is broken])
  B -- no --> D{4?}
  D -- yes --> E([Check the request: address, login, data])
  D -- no --> F([5: check the server and its logs])
```

*The first digit tells you where to look.*

## Code

This is the server from the last lesson with more paths. You are still not expected to write it. Each branch sets a different status code, and anything it does not recognize falls through to the last branch.

```javascript
// server.js
const http = require("node:http");

const server = http.createServer((request, response) => {
  console.log("server got:", request.method, request.url);
  response.sendDate = false;
  response.setHeader("Content-Type", "text/plain");
  if (request.url === "/books") {
    response.end("Here are the books\n");
  } else if (request.url === "/old-books") {
    response.statusCode = 301;
    response.setHeader("Location", "/books");
    response.end("Moved to /books\n");
  } else if (request.url === "/staff") {
    response.statusCode = 403;
    response.end("Staff only\n");
  } else if (request.url === "/report") {
    response.statusCode = 500;
    response.end("Something broke on the server\n");
  } else {
    response.statusCode = 404;
    response.end("No such page\n");
  }
});

server.listen(8906);
```

**What the code does**

- **Lines 1-3**: The same start as before: borrow the HTTP tools and create a server that runs this code for every request.
- **Lines 4-6**: Print what arrived, leave out the date, and label every answer as plain text.
- **Lines 7-8**: The path slash books gets the list. No status is set, so it is 200.
- **Lines 9-12**: The old address answers 301 and adds a Location header that points at the new address.
- **Lines 13-15**: The staff page answers 403: the server understood, and refuses.
- **Lines 16-18**: The report page answers 500, standing in for a page whose code crashed.
- **Lines 19-22**: Every other path answers 404. This is the branch a typo in an address ends up in.
- **Line 25**: Listen on port 8906.

First, ask for the old address and look at the raw response. `curl` does not follow redirects unless you tell it to, so you get to see the `301` itself.

```bash
# redirect.sh
node server.js &
sleep 2
curl -s -i http://localhost:8906/old-books
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server in the background and give it two seconds.
- **Line 3**: Request the old address, and include the response headers.
- **Line 4**: Stop the server.
- **Output**: The status line says 301 Moved Permanently, and the Location header says where to go: slash books. The body is one short line that a browser would never show, because it leaves for the new address straight away.

**Output**

```text
server got: GET /old-books
HTTP/1.1 301 Moved Permanently
Content-Type: text/plain
Location: /books
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 16

Moved to /books
```

Now do what a browser does. The `-L` option tells `curl` to follow the `Location` header and make the second request itself.

```bash
# follow.sh
node server.js &
sleep 2
curl -s -L http://localhost:8906/old-books
kill $!
```

**What the code does**

- **Lines 1-2**: Start the same server and wait for it.
- **Line 3**: Request the old address again, this time following any redirect.
- **Line 4**: Stop the server.
- **Output**: The server logged two requests, the old path and then the new one. You asked once and the redirect caused the second. The last line is the body of the second response.

**Output**

```text
server got: GET /old-books
server got: GET /books
Here are the books
```

To compare the families, this script asks for five paths and prints only the status code of each. The server's own messages are sent to `/dev/null`, which discards them, so the codes are all you see.

```bash
# codes.sh
node server.js > /dev/null &
sleep 2
for path in /books /old-books /staff /nowhere /report; do
  curl -s -o /dev/null -w "%{http_code} $path\n" http://localhost:8906$path
done
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server with its messages thrown away, and wait.
- **Line 3**: Repeat the next line five times, once for each path in the list.
- **Line 4**: Send the request, discard the body, and print the status code followed by the path.
- **Lines 5-6**: End the loop and stop the server.
- **Output**: Five paths, five codes, four families. 200 worked. 301 moved. 403 and 404 are the client's side: a page you may not see and a page that does not exist. 500 is the server's side.

**Output**

```text
200 /books
301 /old-books
403 /staff
404 /nowhere
500 /report
```

A browser shows the body of an error response like any other page. This is a real screenshot of a plain file server answering a request for a file it does not have.

![A real 404 page, as a browser draws it.](figures/fig-03.jpg)

*A real 404 page, as a browser draws it.*

## Try it yourself

Run `curl -s -o /dev/null -w "%{http_code}\n" http://example.com/nothing-here` and write down the code. Then run `curl -s -i http://github.com` and find the status code and the `Location` header. Say out loud which family each answer belongs to and who has to act next.

## Common mistakes

- Blaming the server for a `4xx`. A `404` on your own site nearly always means the link or the file name is wrong, often by one letter or one capital.
- Reloading the page again and again on a `5xx`. The request was fine. The fix is on the server, so read its logs or wait for whoever runs it.
- Using `301` for a move that is temporary. Browsers remember a permanent redirect, and visitors keep being sent to the new address after you remove it.

## What's next

- The first digit of a status code names its family: `2xx` worked, `3xx` look elsewhere, `4xx` the request is wrong, `5xx` the server failed.
- A redirect is a `3xx` response with a `Location` header, and the browser makes the second request by itself.
- A `4xx` sends you to the request and a `5xx` sends you to the server.

Everything you have sent so far crossed the network as readable text, and anyone along the road could read it. The next lesson is about the lock that fixes that: what HTTPS adds to HTTP, and what the padlock in the address bar does and does not promise.

---

The code from this lesson is in this folder: [`server.js`](server.js).

← [HTTP: requests and responses](../../1-how-the-web-works/05-http-requests-and-responses) · [Contents](../../README.md) · [HTTPS and TLS](../../1-how-the-web-works/07-https-and-tls) →
