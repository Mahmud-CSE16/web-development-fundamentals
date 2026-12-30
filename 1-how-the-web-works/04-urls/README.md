# URLs: the anatomy of a web address

Lesson 4 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/04-urls)

[![Watch the video: URLs: the anatomy of a web address](figures/video.jpg)](https://www.youtube.com/watch?v=7TrIRuw0o58)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=7TrIRuw0o58)** · 11 min · available from 4 January 2027, 12:00 UTC

> In this lesson you'll take a web address apart into scheme, host, port, path, query, and fragment, so you can read any link and know exactly what it asks for.

## What you'll learn

- Name the six parts of a URL and say what each one is for
- Explain which parts are sent to the server and which stay in the browser
- Read a query string as a list of names and values
- Recognize URL encoding and know why it exists

## Concept

A `URL` is the full address of one thing on the web: a page, an image, a file. Every link you click and every address you type is one. It looks like a single string, but it is built from separate parts, and each part answers a different question.

| Part     | In the example      | Question it answers        |
|----------|---------------------|----------------------------|
| Scheme   | `https`             | How do we talk?            |
| Host     | `shop.example.com`  | Which computer?            |
| Port     | `8443`              | Which door on it?          |
| Path     | `/books/search`     | Which thing on it?         |
| Query    | `?q=dune&sort=price`| With which options?        |
| Fragment | `#reviews`          | Which spot on the page?    |

The parts always come in that order. Reading a URL from left to right narrows things down: first the method of talking, then the machine, then the item on that machine, then the details.

```mermaid
flowchart LR
  A[Scheme] --> B[Host]
  B --> C[Port]
  C --> D[Path]
  D --> E[Query]
  E --> F[Fragment]
```

*The fixed order of the parts, from general to specific.*

The `scheme` comes first and ends with a colon. It names the rules for the conversation. On the web it is almost always `https`, but a link can use other schemes to do other things.

| Scheme   | What it does                         |
|----------|--------------------------------------|
| `https`  | Loads a page over a secure connection |
| `http`   | Loads a page with no protection      |
| `mailto` | Opens a new email                    |
| `file`   | Opens a file on your own computer    |

The `host` is the domain name from the previous lesson, and DNS turns it into an IP address. The `port` is a number that picks one program on that machine, like a door number in a building. You rarely see it, because each scheme has a default and the browser leaves the default out.

| Scheme  | Default port | So you can write          |
|---------|--------------|---------------------------|
| `http`  | 80           | `http://example.com`      |
| `https` | 443          | `https://example.com`     |

The `path` says which thing you want on that server. It is written like folders on a computer, with a slash between levels. A path of a single slash means the home page.

```mermaid
flowchart TD
  A["/ (home page)"] --> B["/books"]
  A --> C["/about"]
  B --> D["/books/search"]
  B --> E["/books/dune"]
```

*Paths are arranged like folders inside folders.*

The `query` starts at the question mark and carries extra options. It is a list of pairs, a name and a value joined by an equals sign, with an ampersand between pairs. A search page uses it to say what you searched for and how to sort the results.

| Name   | Value   | Meaning                 |
|--------|---------|-------------------------|
| `q`    | `dune`  | The words searched for  |
| `sort` | `price` | Order the results by price |

The `fragment` starts at the hash sign and points at a spot inside the page, such as a heading. It is the one part that never leaves your browser. The browser sends everything up to the fragment, receives the page, and then scrolls to the spot by itself.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  Note over B: URL ends with #reviews
  B->>S: /books/search?q=dune&sort=price
  S-->>B: The page
  Note over B: scrolls to "reviews"
```

*Path and query are sent. The fragment stays behind.*

Putting it together, each part is used by a different piece of the system. This picture is worth keeping in mind, because the rest of this part of the course follows it step by step.

```mermaid
flowchart LR
  A[Host] --> B(DNS finds the machine)
  C[Scheme and port] --> D(Browser opens a connection)
  E[Path and query] --> F(Server picks the response)
  G[Fragment] --> H(Browser scrolls)
```

*Who uses which part of the URL.*

Some characters have a job inside a URL: the slash, the question mark, the ampersand, the hash sign, and the space is not allowed at all. When one of them has to appear as ordinary text, it is replaced by a percent sign and a code. This is `URL encoding`, and it is why addresses sometimes fill up with percent signs.

| Character | Encoded as | Why                         |
|-----------|------------|-----------------------------|
| space     | `%20`      | Spaces are not allowed      |
| `&`       | `%26`      | It separates query pairs    |
| `?`       | `%3F`      | It starts the query         |
| `/`       | `%2F`      | It separates path levels    |

## Code

You are not expected to write this yet. It hands one long address to the URL tool that is built into JavaScript and asks for each part back by name.

```javascript
// parts.js
const address = "https://shop.example.com:8443/books/search?q=dune&sort=price#reviews";
const url = new URL(address);

console.log("scheme:  ", url.protocol);
console.log("host:    ", url.hostname);
console.log("port:    ", url.port);
console.log("path:    ", url.pathname);
console.log("query:   ", url.search);
console.log("fragment:", url.hash);
```

**What the code does**

- **Line 1**: The full address, as one piece of text.
- **Line 2**: Hand it to the URL tool, which splits it into its parts.
- **Lines 4-9**: Print each part with a label. The tool uses slightly different words for some of them: protocol for scheme, and hash for fragment.
- **Output**: Six lines, six parts, in the same order as they appear in the address. Notice that the scheme keeps its colon, the query keeps its question mark, and the fragment keeps its hash sign.

**Output**

```text
scheme:   https:
host:     shop.example.com
port:     8443
path:     /books/search
query:    ?q=dune&sort=price
fragment: #reviews
```

Now the encoding. The book title here contains a space and an ampersand, two characters that mean something in a URL. Watch what happens when it is placed into a query.

```javascript
// encode.js
const title = "War & Peace";
console.log(encodeURIComponent(title));

const url = new URL("https://shop.example.com/books/search");
url.searchParams.set("q", title);
url.searchParams.set("sort", "price");
console.log(url.href);
console.log(url.searchParams.get("q"));
```

**What the code does**

- **Lines 1-2**: Take a title with a space and an ampersand, and print its encoded form.
- **Line 4**: Start from an address with no query.
- **Lines 5-6**: Add two query pairs, the title and a sort order.
- **Line 7**: Print the finished address.
- **Line 8**: Ask for the value of q back.
- **Output**: In the first line the spaces became percent twenty and the ampersand became percent twenty-six. In the full address a plus sign stands for the space, which is an older spelling allowed only inside a query. The last line shows the server would read the original title back, unchanged.

**Output**

```text
War%20%26%20Peace
https://shop.example.com/books/search?q=War+%26+Peace&sort=price
War & Peace
```

## Try it yourself

Search for something on any website, then look at the address bar. Find the question mark and write down each name and value in the query. Change one value by hand, press Enter, and see what the page does.

## Common mistakes

- Thinking the fragment is sent to the server. It never is. A server cannot see which heading you jumped to.
- Typing a space or an ampersand straight into a query value. The ampersand ends the value early, so the server receives half of what you meant. Encode the value.
- Confusing the host with the path. Everything before the first single slash is the machine; everything after it is a location on that machine.

## What's next

- A URL has up to six parts, always in the same order: scheme, host, port, path, query, fragment.
- The host finds the machine, the path and query are sent to it, and the fragment stays in the browser.
- Characters with a special meaning are percent-encoded when they appear as plain text.

You can now read an address and say which machine it reaches and what it asks for. The next lesson looks at the request itself: what the browser sends to that machine, and what comes back.

---

The code from this lesson is in this folder: [`encode.js`](encode.js), [`parts.js`](parts.js).

← [DNS and domain names](../../1-how-the-web-works/03-dns-and-domain-names) · [Contents](../../README.md) · [HTTP: requests and responses](../../1-how-the-web-works/05-http-requests-and-responses) →
