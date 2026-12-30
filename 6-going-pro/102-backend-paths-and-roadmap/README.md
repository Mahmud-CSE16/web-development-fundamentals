# Backend paths and your roadmap

Lesson 102 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/102-backend-paths-and-roadmap)

[![Watch the video: Backend paths and your roadmap](figures/video.jpg)](https://www.youtube.com/watch?v=5RDIsj5cgYs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=5RDIsj5cgYs)** · 12 min · available from 11 March 2027, 12:00 UTC

> In this lesson you'll see what a backend adds, compare the common paths, and leave with an ordered plan for what to learn next.

## What you'll learn

- Explain what a backend adds that a browser cannot do alone
- Read an API as a list of methods and paths
- Compare the common backend languages and the two kinds of database
- Describe how a login works from the server's side
- Follow an ordered plan for what to learn after this course

## Concept

Everything you built in this course runs in the visitor's browser. That is the `frontend`. It has limits you have already met: the reading list was saved on one device, and anything in your JavaScript can be read by anyone. A `backend` is a program on a server that does what a browser cannot be trusted or able to do.


| The browser can do alone | Needs a backend |
|---|---|
| Show pages and react to clicks | Share data between visitors |
| Validate a form for helpful messages | Know who is logged in |
| Remember things on one device | Keep a secret, such as a payment key |

A backend has two parts. One is a program that receives HTTP requests and decides how to answer. The other is a `database`, a program built to store data safely and find it again quickly. The browser never talks to the database; it asks the backend, and the backend asks the database.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Backend program
  participant D as Database
  B->>S: GET /api/books
  S->>D: Find all books
  D-->>S: Six books
  S-->>B: 200 OK, the books as JSON
```

*The backend stands between the browser and the data.*

The set of requests a backend accepts is its `API`. You already speak its language: a method and a path going in, a status code and JSON coming out. The same `fetch` you used on a local file works on an API.

| Request | What it does |
|---|---|
| `GET /api/books` | List the books |
| `POST /api/books` | Add a book |
| `PUT /api/books/dune` | Replace one book |
| `DELETE /api/books/dune` | Remove one book |

A backend can be written in many languages, and each has well-known frameworks. They all do the same job: receive a request, talk to a database, send a response. Node lets you keep the language you already know. Python is known for code that reads close to plain English. The others are just as capable.

| Language | Common frameworks |
|---|---|
| JavaScript or TypeScript, on Node | Express, Fastify, NestJS |
| Python | Django, Flask, FastAPI |
| PHP | Laravel |
| Ruby | Ruby on Rails |
| Java | Spring Boot |
| C# | ASP.NET Core |

Databases come in two main kinds. A relational database keeps data in tables and is queried with a language named `SQL`. A document database keeps records that look like the JSON you know. Both are in wide use, and `SQL` is shared by every relational database, so learning it once carries across them.

| Kind | Stores data as | Examples |
|---|---|---|
| Relational | Tables of rows and columns | PostgreSQL, MySQL, SQLite |
| Document | JSON-like documents | MongoDB |

Logging in is a backend job built from pieces you know. The backend checks the password against a scrambled copy called a hash, because real passwords are never stored. Then it sets a cookie, and every later request carries that cookie. Use your framework's tested login tools here; do not write your own.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Backend
  participant D as Database
  B->>S: POST /login, email and password
  S->>D: Get the password hash for this email
  D-->>S: The hash
  Note over S: Password matches the hash
  S-->>B: Set-Cookie: session
  B->>S: GET /account, cookie attached
  S-->>B: 200 OK, your account
```

*A login. The cookie is how a stateless server recognizes you.*

These two halves give the job titles you will see. None is a rank above another; they are different places to stand.

| Role | Works on |
|---|---|
| Frontend developer | What runs in the browser |
| Backend developer | The server program and the database |
| Full-stack developer | Both |

Here is an order to learn in from today. Each step builds on the one before it, and none needs to be finished perfectly before you start the next.

```mermaid
flowchart TD
  A[Build two more sites by hand] --> B[Use Git on every project]
  B --> C[Learn one frontend framework]
  C --> D[Learn one backend language and SQL]
  D --> E[Build one app with a login and a database]
  E --> F([Learn to test what you build])
```

*A roadmap. One thing at a time, in this order.*

And here is where you stand. The first lesson listed what each part of the course would leave you able to do. Read the list again, this time as things you have done.

| Part | You can now |
|---|---|
| How the web works | Explain what happens when a page loads |
| HTML | Build a multi-page site by hand |
| CSS | Style it for phones and wide screens |
| JavaScript | Make pages respond and load data |
| TypeScript | Catch mistakes before the code runs |
| Going pro | Publish, speed up, and secure a site |

## Code

A backend is less mysterious once you have run one. This is a complete API for the Harbor Books catalog. The array stands in for a database: it lives on the server, so every visitor gets the same data.

```javascript
// api.js
const http = require("node:http");

const books = [
  { title: "Dune", price: 12.99 },
  { title: "Moby-Dick", price: 11.25 },
];

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "application/json");
  if (request.url !== "/api/books") {
    response.statusCode = 404;
    response.end(JSON.stringify({ error: "Not found" }) + "\n");
  } else if (request.method === "POST") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      books.push(JSON.parse(body));
      response.statusCode = 201;
      response.end(JSON.stringify({ saved: books.length }) + "\n");
    });
  } else {
    response.end(JSON.stringify(books, null, 2) + "\n");
  }
});

server.listen(9002);
```

**What the code does**

- **Line 1**: Node's HTTP tools, the same ones as in the first part of the course.
- **Lines 3-6**: The data. Two books in an array that lives in the server's memory.
- **Lines 8-10**: For every request, label the answer as JSON.
- **Lines 11-13**: Any path other than slash api slash books gets a 404, also as JSON.
- **Lines 14-23**: A POST. Collect the body as it arrives, turn the JSON text into an object, add it to the array, and answer 201 with the new count. A real backend would check that object first, because it is untrusted input.
- **Lines 24-26**: Anything else is a read: send the whole array as JSON, indented so it is easy to read.
- **Line 29**: Listen on port 9002.

First a visitor reads the catalog.

```bash
# read.sh
node api.js &
sleep 2
curl -s http://localhost:9002/api/books
kill $!
```

**What the code does**

- **Lines 1-2**: Start the API and wait for it.
- **Line 3**: Send a GET to slash api slash books.
- **Line 4**: Stop the API.
- **Output**: JSON: an array with two objects, Dune and Moby-Dick, each with a title and a price. This is exactly what fetch would receive in a page.

**Output**

```text
[
  {
    "title": "Dune",
    "price": 12.99
  },
  {
    "title": "Moby-Dick",
    "price": 11.25
  }
]
```

Now one visitor adds a book, and a second request reads the catalog again.

```bash
# write.sh
node api.js &
sleep 2
curl -s -X POST -d '{"title":"Frankenstein","price":8.75}' http://localhost:9002/api/books
curl -s http://localhost:9002/api/books
kill $!
```

**What the code does**

- **Lines 1-2**: Start the API again. Its memory starts fresh, with two books.
- **Line 3**: Send a POST whose body is one book, written as JSON.
- **Line 4**: Send a GET, as a different visitor would.
- **Line 5**: Stop the API.
- **Output**: The first line is the answer to the POST: saved, three. Under it is the catalog, and Frankenstein is in it. The data was changed on the server, so everyone who asks now sees three books.

**Output**

```text
{"saved":3}
[
  {
    "title": "Dune",
    "price": 12.99
  },
  {
    "title": "Moby-Dick",
    "price": 11.25
  },
  {
    "title": "Frankenstein",
    "price": 8.75
  }
]
```

## Try it yourself

Write your own roadmap on one page. Put down the next site you will build by hand, the framework you will try first and the reason, and the backend language you will start with. Add one project idea that needs a login and a database. Then put a date next to the first item only.

## Common mistakes

- Trying to learn a framework, a backend, and a database in the same month. Each one is learnable; together they blur. Take them in order.
- Putting a secret, such as a payment key, in frontend JavaScript. Everything sent to the browser can be read. Secrets stay on the backend.
- Collecting tutorials and building nothing. A finished small project teaches more than three unfinished courses.

## What's next

- A backend is a program on a server plus a database; it shares data, knows who is logged in, and keeps secrets.
- An API is methods and paths in, status codes and JSON out, in any backend language.
- Learn in order: more sites by hand, Git, one framework, one backend language with SQL, then a full project.

This is the last lesson. You started as someone who visits websites, and you can now build one, style it, make it interactive, type it, publish it, speed it up, and secure it. Pick the first step on your roadmap and start it this week.

---

The code from this lesson is in this folder: [`api.js`](api.js).

← [Choosing a frontend framework](../../6-going-pro/101-choosing-a-frontend-framework) · [Contents](../../README.md)
