# Fetch and JSON

Lesson 76 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/76-fetch-and-json)

[![Watch the video: Fetch and JSON](figures/video.jpg)](https://www.youtube.com/watch?v=mbS4lqzrd4s)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=mbS4lqzrd4s)** · 15 min · available from 20 February 2027, 00:00 UTC

> In this lesson you'll learn what an API is, request data from one with fetch, read JSON, and handle a failed request.

## What you'll learn

- Explain what an API is and how it differs from a web page
- Read and write JSON, and convert it with `JSON.parse` and `JSON.stringify`
- Request data with `fetch` and read the response body with `response.json()`
- Check `response.ok`, because `fetch` does not treat a 404 as a failure
- Recognize the older ways of doing the same job when you meet them

## Concept

A web page is an answer made for people: HTML to look at. An `API` is an address that answers with data made for programs. Think of a restaurant. You do not walk into the kitchen; you order from the menu and a dish comes back. An API is the menu for a server: a list of addresses your code may ask, and each one returns data and nothing else. The request and the response are the HTTP you already know.

```mermaid
sequenceDiagram
  participant P as Your script
  participant S as Server
  P->>S: GET /api/featured
  Note over S: looks up the books
  S-->>P: 200 OK, with JSON text
  P->>P: turns the text into objects
  P->>P: builds the page from them
```

*An API call is an ordinary HTTP request whose answer is data.*

The data travels as text, and the usual format is `JSON`. It looks like the object and array literals you write in JavaScript, with stricter rules, because programs in every language have to read it.

| In JavaScript               | In JSON                         |
|-----------------------------|---------------------------------|
| `title: "Dune"`             | `"title": "Dune"`, key in quotes |
| Single or double quotes     | Double quotes only              |
| Functions, `undefined`      | Not allowed                     |
| Comments, trailing commas   | Not allowed                     |

JSON is text, so a program cannot ask it for `book.title`. Two built-in functions convert in each direction. `JSON.stringify` turns a JavaScript value into JSON text, ready to send or save. `JSON.parse` turns JSON text back into objects and arrays you can use.

```mermaid
flowchart TD
  A[Object on the server] -- JSON.stringify --> B[JSON text]
  B -- HTTP response --> C[JSON text in your script]
  C -- JSON.parse --> D[Object you can use]
```

*Objects cannot travel. Text can.*

`fetch` is the function that sends the request. You give it an address and it returns a promise. That promise is fulfilled with a `Response` object as soon as the status line and headers arrive. The body may still be on its way, so reading it is a second step with a second promise: `response.json()` waits for the whole body and parses it. Two waits, so two `await`s.

| Step                          | What you have afterwards          |
|-------------------------------|-----------------------------------|
| `await fetch(url)`            | A `Response`: status and headers  |
| `response.status`             | The number, such as 200 or 404    |
| `response.ok`                 | `true` for 200 to 299             |
| `await response.json()`       | The body, parsed into objects     |

Here is the trap in `fetch`. Its promise is rejected only when no response arrived at all: the network is down or the server is not running. A 404 or a 500 is still a response, so the promise is fulfilled and no error is thrown. You have to check `response.ok` yourself, every time.

```mermaid
flowchart TD
  A[await fetch] --> B{Did a response arrive?}
  B -- no --> C([Rejected: catch runs])
  B -- yes --> D{Is response.ok true?}
  D -- no --> E([404 or 500: throw it yourself])
  D -- yes --> F[await response.json]
  F --> G([Your data])
```

*Two different failures, and fetch only reports the first one.*

`fetch` has been in every browser since 2017. Code written before that, and plenty of code still running today, does the same job in other ways. You do not need to write these, only to recognize them: when you see one, read it as "this is a fetch".

| You see in old code      | What it is                          |
|--------------------------|-------------------------------------|
| `new XMLHttpRequest()`   | The original browser API, called XHR |
| `$.ajax` or `$.getJSON`  | The jQuery library's wrapper around XHR |
| `axios.get`              | A popular library, still in wide use |

## Code

JSON first, with no network. This file turns an object into text and back, then tries to parse text that breaks the rules.

```javascript
// json.js
const book = { id: "dune", title: "Dune", price: 12.99, inStock: true };

const text = JSON.stringify(book);
console.log(text);
console.log(typeof text);

const copy = JSON.parse(text);
console.log(copy.title, copy.price);

try {
  JSON.parse("{ title: 'Dune' }");
} catch (error) {
  console.log(error.name + ":", error.message);
}
```

**What the code does**

- **Line 1**: An ordinary JavaScript object. The keys have no quotes.
- **Lines 3-5**: Turn it into JSON text, print the text, and print its type.
- **Lines 7-8**: Parse the text back into an object and read two properties from it.
- **Lines 10-14**: Parse text that is valid JavaScript but not valid JSON: the key has no quotes and the string uses single quotes. JSON.parse throws, so it sits in a try block.
- **Output**: The first line is JSON: every key is in double quotes. Its type is string. After parsing, the properties are back. The last line is the SyntaxError that JSON.parse throws for broken text, and it says where it gave up.

**Output**

```text
{"id":"dune","title":"Dune","price":12.99,"inStock":true}
string
Dune 12.99
SyntaxError: Expected property name or '}' in JSON at position 2 (line 1 column 3)
```

Now a real API. This is a small server like the one from the HTTP lesson. It answers one address with three featured books as JSON, and every other address with a 404 and a JSON error message.

```javascript
// server.js
import http from "node:http";

const featured = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "war-and-peace", title: "War and Peace", price: 14.5 },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", price: 9.99 },
];

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "application/json");
  if (request.url === "/api/featured") {
    response.end(JSON.stringify(featured));
  } else {
    response.statusCode = 404;
    response.end(JSON.stringify({ error: "No such address" }));
  }
});

server.listen(8976);
```

**What the code does**

- **Line 1**: Import the HTTP tools that come with Node.
- **Lines 3-7**: The data: an array of three book objects.
- **Lines 9-11**: For every request, label the answer as JSON with the Content-Type header.
- **Lines 12-13**: For the address slash api slash featured, send the array as JSON text.
- **Lines 14-17**: For anything else, set the status to 404 and send a small JSON object that says why.
- **Line 20**: Listen on port 8976 of this machine.

The client. It fetches the featured books, prints what the response says about itself, then reads the body.

```javascript
// get.js
const response = await fetch("http://localhost:8976/api/featured");
console.log("Status:", response.status);
console.log("OK:", response.ok);
console.log("Type:", response.headers.get("content-type"));

const books = await response.json();
console.log("Books:", books.length);
for (const book of books) {
  console.log(book.title, book.price);
}
```

**What the code does**

- **Line 1**: Send the request and wait for the response to start arriving.
- **Lines 2-4**: The status code, whether it counts as a success, and the Content-Type header the server set.
- **Line 6**: Wait for the body and parse it as JSON. The result is a real array.
- **Lines 7-10**: Use it like any array: count it and loop over it.

In practice the server runs in one terminal and the client in another. This script does both in order: start the server, give it two seconds, run the client, stop the server.

```bash
# get.sh
node server.js &
sleep 2
node get.js
kill $!
```

**Output**

```text
Status: 200
OK: true
Type: application/json
Books: 3
Dune 12.99
War and Peace 14.5
Pride and Prejudice 9.99
```

The same client code, pointed at an address the server does not have. The first half asks without checking. The second half uses the pattern you should write every time: check `ok`, and throw if it is false.

```javascript
// missing.js
const response = await fetch("http://localhost:8976/api/bestsellers");
console.log("Status:", response.status);
console.log("OK:", response.ok);
console.log("Body:", await response.json());

async function getJson(path) {
  const response = await fetch(`http://localhost:8976${path}`);
  if (!response.ok) {
    throw new Error(`Request for ${path} failed with status ${response.status}`);
  }
  return response.json();
}

try {
  const books = await getJson("/api/bestsellers");
  console.log("Books:", books.length);
} catch (error) {
  console.log("Caught:", error.message);
}
```

**What the code does**

- **Line 1**: Fetch an address that does not exist. There is no try block, and none is needed: this line does not throw.
- **Lines 2-4**: Print the status, the ok flag, and the body the server sent with its 404.
- **Lines 6-7**: A helper that fetches a path on our server.
- **Lines 8-10**: The check. If ok is false, throw an Error that names the path and the status.
- **Line 11**: Otherwise return the promise for the parsed body.
- **Lines 14-16**: Call the helper inside a try block.
- **Lines 17-19**: The 404 arrives here, as an ordinary error.

```bash
# missing.sh
node server.js &
sleep 2
node missing.js
kill $!
```

**Output**

```text
Status: 404
OK: false
Body: { error: 'No such address' }
Caught: Request for /api/bestsellers failed with status 404
```

The other kind of failure. Nothing is listening on the port now, because the last script stopped the server, so no response can arrive.

```javascript
// offline.js
try {
  const response = await fetch("http://localhost:8976/api/featured");
  console.log("Status:", response.status);
} catch (error) {
  console.log("No response arrived");
  console.log(error.name + ":", error.message);
}
```

**What the code does**

- **Lines 1-3**: The same request as the first client, inside a try block.
- **Lines 4-7**: With no server, the promise from fetch is rejected, and await throws.
- **Output**: This time fetch itself failed. There is no status to print, because there was no response. Node reports a TypeError with the message fetch failed; a browser words it differently and means the same.

**Output**

```text
No response arrived
TypeError: fetch failed
```

In the browser, `fetch` accepts a relative address, the same way a link does. This page will ask for a file named `books.json` that sits next to it.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Catalog</h1>
    <p id="status">Loading</p>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The usual start, with a deferred script.
- **Lines 7-11**: A heading, a status paragraph that starts as Loading, and an empty list.

The script is the pattern from the terminal, plus the DOM code that builds the list.

```javascript
// app.js
const status = document.querySelector("#status");
const list = document.querySelector("#books");

async function loadBooks() {
  try {
    const response = await fetch("books.json");
    console.log("Status:", response.status);
    if (!response.ok) {
      throw new Error(`The server answered ${response.status}`);
    }
    const books = await response.json();
    for (const book of books) {
      const item = document.createElement("li");
      item.textContent = `${book.title} by ${book.author}`;
      list.append(item);
    }
    status.textContent = `${books.length} books in the catalog`;
  } catch (error) {
    console.error(error.message);
    status.textContent = "Sorry, the catalog could not be loaded";
  }
}

loadBooks();
```

**What the code does**

- **Lines 1-2**: Find the status paragraph and the list.
- **Lines 4-7**: Inside a try block, fetch books.json from the same folder as the page and log the status.
- **Lines 8-10**: The check: anything outside 200 to 299 becomes a thrown error.
- **Line 11**: Read the body as JSON.
- **Lines 12-16**: One list item per book, with its title and author.
- **Line 17**: Report how many books arrived.
- **Lines 18-21**: Both kinds of failure end up here: log the reason and tell the visitor.
- **Line 24**: Call the function when the page loads.

The file `books.json` has not been created yet, so the server answers 404. The first red line in the console is the browser's own report of that. The `ok` check turned the 404 into an error, and the visitor sees a sentence.

![A 404 from fetch, caught and shown as a message.](figures/fig-04.jpg)

*A 404 from fetch, caught and shown as a message.*

Here is the missing file: the six books of the shop as a JSON array. The first line names the file for this lesson and is not part of it; a real JSON file cannot contain a comment.

```json
// books.json
[
  { "id": "dune", "title": "Dune", "author": "Frank Herbert", "price": 12.99 },
  { "id": "war-and-peace", "title": "War and Peace", "author": "Leo Tolstoy", "price": 14.5 },
  { "id": "pride-and-prejudice", "title": "Pride and Prejudice", "author": "Jane Austen", "price": 9.99 },
  { "id": "moby-dick", "title": "Moby-Dick", "author": "Herman Melville", "price": 11.25 },
  { "id": "frankenstein", "title": "Frankenstein", "author": "Mary Shelley", "price": 8.75 },
  { "id": "the-odyssey", "title": "The Odyssey", "author": "Homer", "price": 10 }
]
```

**What the code does**

- **Line 1**: A square bracket opens an array, as in JavaScript.
- **Lines 2-7**: Six objects, one per book. Every key and every piece of text is in double quotes; the prices are plain numbers.
- **Line 7**: No comma after the last object. A trailing comma is an error in JSON.
- **Line 8**: The array closes.

With the file in place and no change to the script, the same page loads all six books.

![The catalog, fetched from books.json and rendered into the page.](figures/fig-05.jpg)

*The catalog, fetched from books.json and rendered into the page.*

## Try it yourself

Create a file `shop.json` holding one object with the keys `name`, `address` and `opens`, using the details of a shop you know. Next to it, make a page whose script fetches the file, checks `response.ok`, and writes the three values into three paragraphs. Open the page through a local server, not by double-clicking the file. Then rename the file and confirm that your error message appears.

## Common mistakes

- Skipping the `response.ok` check. A 404 then flows on into `response.json()`, and you get a confusing error about the body, or worse, an error page treated as data.
- Forgetting the second `await`. `response.json()` returns a promise, so without `await` the variable holds a pending promise and the loop over it fails.
- Opening the page by double-clicking the HTML file. The address then starts with `file:`, and the browser blocks `fetch` for safety. Serve the folder with a local server, as in the setup lesson.

## What's next

- An API answers an HTTP request with data, usually JSON; `JSON.parse` and `JSON.stringify` convert between that text and JavaScript values.
- `fetch` needs two awaits: one for the response, one for `response.json()`.
- `fetch` rejects only when no response arrives. Check `response.ok` for a 404 or a 500.

The catalog now comes from a file, and it is gone from the page's memory on every reload. The next lesson is about data that stays: what the browser can store for a site between visits, and which kind of storage to use for what.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`books.json`](books.json), [`get.js`](get.js), [`index.html`](index.html), [`json.js`](json.js), [`missing.js`](missing.js), [`offline.js`](offline.js), [`server.js`](server.js).

← [Async and await](../../4-javascript/75-async-await) · [Contents](../../README.md) · [Browser storage](../../4-javascript/77-browser-storage) →
