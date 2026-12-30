# HTTP: requests and responses

Lesson 5 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/05-http-requests-and-responses)

[![Watch the video: HTTP: requests and responses](figures/video.jpg)](https://www.youtube.com/watch?v=L5aEma4JTOE)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=L5aEma4JTOE)** · 12 min · available from 5 January 2027, 00:00 UTC

> In this lesson you'll see the conversation every web page starts with, a request and a response, and read the methods, headers, and body that make it up.

## What you'll learn

- Describe the request and response that every page load starts with
- Read the three parts of a request and the three parts of a response
- Choose between the common HTTP methods
- Explain what a header is and name a few you will see daily
- Send a request yourself with `curl`

## Concept

`HTTP` is the set of rules a browser and a server use to talk about web pages. The rules are simple: the client sends one request, the server sends one response, and that exchange is complete. Everything you do on the web is built from that single pattern, repeated.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: Request: GET /books
  Note over S: finds the list of books
  S-->>B: Response: 200 OK, the page
```

*One request, one response. That is the whole pattern.*

A request is plain text with three parts. The first line says what the client wants. The headers add details about the request. The body carries data, and many requests have no body at all.

| Part         | Example                    | What it says                  |
|--------------|----------------------------|-------------------------------|
| Request line | `GET /books HTTP/1.1`      | The action and the path       |
| Headers      | `Host: shop.example.com`   | Details, one per line         |
| Body         | `title=Dune`               | Data being sent, if any       |

The first word of a request is the `method`. It tells the server what kind of action this is. Four of them cover almost everything a website does.

| Method   | Meaning              | Everyday example           |
|----------|----------------------|----------------------------|
| `GET`    | Give me this         | Opening a page             |
| `POST`   | Here is something new | Submitting a sign-up form |
| `PUT`    | Replace this         | Saving an edited profile   |
| `DELETE` | Remove this          | Deleting a comment         |

`GET` and `POST` are the two you will use from the first HTML form onward, and the difference matters. A `GET` only reads, so repeating it is harmless. A `POST` changes something on the server, so repeating it can create a second order or a second comment.

```mermaid
flowchart TD
  A[What does the request do?] --> B{Only reads?}
  B -- yes --> C([GET: safe to repeat])
  B -- no --> D{Creates something new?}
  D -- yes --> E([POST: repeating may duplicate])
  D -- no --> F([PUT or DELETE])
```

*Choosing a method starts with one question: does it change anything?*

The response has the same three-part shape. Its first line carries a number, the `status code`, that says how the request went. Then come headers describing the answer, then the body: the page, image, or data you asked for.

| Part        | Example                   | What it says                 |
|-------------|---------------------------|------------------------------|
| Status line | `HTTP/1.1 200 OK`         | How the request went         |
| Headers     | `Content-Type: text/html` | Details about the answer     |
| Body        | The HTML of the page      | The thing you asked for      |

`Headers` are the labels on the package. Each one is a name, a colon, and a value. There are dozens, but a handful appear in nearly every exchange.

| Header           | Sent by | What it tells the other side      |
|------------------|---------|-----------------------------------|
| `Host`           | Client  | Which site on this server         |
| `User-Agent`     | Client  | Which browser or tool is asking   |
| `Content-Type`   | Both    | What kind of data the body is     |
| `Content-Length` | Both    | How many bytes the body has       |

One page is not one request. The first response is the HTML, and while reading it the browser discovers what else the page needs: a stylesheet, a script, images, fonts. It sends a separate request for each one.

```mermaid
flowchart TD
  A[Request the page] --> B[HTML arrives]
  B --> C[Request the CSS]
  B --> D[Request the JavaScript]
  B --> E[Request each image]
  C --> F([Page complete])
  D --> F
  E --> F
```

*One page, many requests. The HTML tells the browser what to fetch next.*

HTTP has no memory. Each request is handled as if the server had never heard from you before. This is called being `stateless`, and it keeps servers simple. It also raises a question you may already be asking: how does a site keep you logged in? That is the job of cookies, a few lessons from here.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /books
  S-->>B: 200 OK
  Note over S: forgets everything
  B->>S: GET /books/dune
  S-->>B: 200 OK
```

*Two requests, and the server sees no connection between them.*

## Code

To watch real HTTP you need a server to talk to. This one is a dozen lines of JavaScript and you are not expected to write it yet. Notice what it does with each request: it prints what it received, then answers one way for `POST` and another way for everything else.

```javascript
// server.js
const http = require("node:http");

const server = http.createServer((request, response) => {
  console.log("server got:", request.method, request.url);
  response.sendDate = false;
  response.setHeader("Content-Type", "text/plain");
  if (request.method === "POST") {
    response.statusCode = 201;
    response.end("Book added\n");
  } else {
    response.end("Here are the books\n");
  }
});

server.listen(8905);
```

**What the code does**

- **Line 1**: Borrow the HTTP tools that come with Node.
- **Line 3**: Create a server. Everything inside the braces runs once for every request that arrives.
- **Line 4**: Print the method and the path of the request, so we can see the server's side of the conversation.
- **Lines 5-6**: Leave out the date so the output is the same every time, and label the answer as plain text.
- **Lines 7-9**: If the method is POST, answer with status 201 and the words Book added.
- **Lines 10-12**: For any other method, answer with the list of books. The status is 200 unless we say otherwise.
- **Line 15**: Start listening on port 8905 of this machine.

Now the client. `curl` is a command-line tool that sends an HTTP request and prints what comes back, and it is already installed on Windows, macOS, and Linux. The `-i` option asks it to include the response headers.

```bash
# get.sh
node server.js &
sleep 2
curl -s -i http://localhost:8905/books
kill $!
```

**What the code does**

- **Line 1**: Start the server in the background, so the next commands can run while it waits.
- **Line 2**: Give it two seconds to start.
- **Line 3**: Send a GET request to the path slash books on our own machine, port 8905, and show the headers.
- **Line 4**: Stop the server.
- **Output**: The first line is the server talking: it received a GET for slash books. Everything after that is the response as curl received it. The status line, two hundred OK. Four headers, including the content type we set and a content length of nineteen bytes. A blank line. Then the body.

**Output**

```text
server got: GET /books
HTTP/1.1 200 OK
Content-Type: text/plain
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 19

Here are the books
```

Same server, same path, different method. The `-X POST` option changes the method, and `-d` attaches a body to the request.

```bash
# post.sh
node server.js &
sleep 2
curl -s -i -X POST -d "title=Dune" http://localhost:8905/books
kill $!
```

**What the code does**

- **Lines 1-2**: Start the same server and wait for it.
- **Line 3**: Send a POST to the same path, with a body that says title equals Dune.
- **Line 4**: Stop the server.
- **Output**: The server saw a POST this time, and the status line changed to two hundred one Created. Same address, different method, different result. The method is part of what you are asking for.

**Output**

```text
server got: POST /books
HTTP/1.1 201 Created
Content-Type: text/plain
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 11

Book added
```

## Try it yourself

Open a terminal and run `curl -i https://example.com`. Find the status line, count the headers, and find the blank line that separates the headers from the body. Then find the `Content-Type` header and say what kind of data came back.

## Common mistakes

- Using `GET` for something that changes data. Browsers, search engines, and caches all assume a `GET` is safe to repeat, and they will repeat it.
- Thinking one page means one request. A slow page is often slow because it makes a hundred requests, not because one of them is large.
- Expecting the server to remember the previous request. It does not. Anything it needs to know must arrive with each request.

## What's next

- HTTP is one request and one response, both plain text with a first line, headers, and an optional body.
- The method says what kind of action the request is: `GET` reads, `POST` creates, `PUT` replaces, `DELETE` removes.
- HTTP is stateless, and one page is built from many separate requests.

Every response you saw began with a three-digit number. The next lesson is about those numbers: what each family means, and which ones tell you that something is wrong and where.

---

The code from this lesson is in this folder: [`server.js`](server.js).

← [URLs: the anatomy of a web address](../../1-how-the-web-works/04-urls) · [Contents](../../README.md) · [HTTP status codes](../../1-how-the-web-works/06-http-status-codes) →
