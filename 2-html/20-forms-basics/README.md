# Forms: the basics

Lesson 20 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/20-forms-basics)

[![Watch the video: Forms: the basics](figures/video.jpg)](https://www.youtube.com/watch?v=XIlRcpMzaQY)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=XIlRcpMzaQY)** · 14 min · available from 16 January 2027, 00:00 UTC

> In this lesson you'll build a form with labeled inputs and a submit button, and watch it turn into an HTTP request.

## What you'll learn

- Build a form with `form`, `label`, `input`, and `button`
- Connect every label to its input with `for` and `id`
- Explain why an input needs a `name` before its data is sent
- Choose where and how a form sends its data with `action` and `method`
- Read the HTTP request a form turns into, for both `get` and `post`

## Concept

Every page so far has only spoken to the visitor. A `form` lets the visitor answer. It works like a paper form at a counter: boxes to fill in, a label beside each box, and one place to hand the sheet over. On the web, handing it over means sending an HTTP request.

```mermaid
sequenceDiagram
  participant V as Visitor
  participant B as Browser
  participant S as Server
  V->>B: Types dune, presses Search
  B->>S: GET /search?q=dune
  S-->>B: 200 OK, the results page
```

*A form is a way to build an HTTP request without writing one.*

Four elements make a basic form. One wraps everything, and the other three go inside it.

| Element  | Its job                               | On a paper form       |
|----------|---------------------------------------|-----------------------|
| `form`   | Wraps the fields and knows where to send them | The sheet itself |
| `label`  | Names one field                       | The printed question  |
| `input`  | A box the visitor types into          | The blank line        |
| `button` | Sends the form                        | Handing it over       |

A label must be connected to its input, and nearness on the page is not a connection. The label's `for` attribute holds the `id` of the input it names. Once they match, clicking the label puts the cursor in the box, and a screen reader says the label when its user reaches the box.

```mermaid
flowchart LR
  A["label for = email"] --> B["input id = email"]
  B --> C([Click the label: the box is selected])
  B --> D([Screen reader reads the label aloud])
```

*for on the label and id on the input must hold the same word.*

An input needs one more attribute, `name`. When the form is sent, each input becomes a pair: its `name`, an equals sign, and what the visitor typed. An input without a `name` is left out completely. The `id` is for the page; the `name` is for the server.

| Attribute | Who reads it         | Example         |
|-----------|----------------------|-----------------|
| `id`      | The label, and links | `id="email"`    |
| `name`    | The server           | `name="email"`  |

The `form` element itself carries two attributes that decide what the request looks like. The `action` attribute is the address the data goes to. The `method` attribute is the HTTP method, written `get` or `post`.

| Attribute | It answers       | If you leave it out          |
|-----------|------------------|------------------------------|
| `action`  | Where to send it | The address of the page itself |
| `method`  | How to send it   | `get`                        |

The two methods put the data in different places. With `get`, the pairs are added to the address as a query string, the part after the question mark. With `post`, they travel in the body of the request and the address stays clean. The rule from the HTTP lesson decides between them: reading is `get`, changing something is `post`.

```mermaid
flowchart TD
  A[What does submitting do?] --> B{Only looks something up?}
  B -- yes --> C([get: data in the address])
  B -- no --> D([post: data in the body])
  C --> E[Can be bookmarked and shared]
  D --> F[Not saved in history or bookmarks]
```

*A search is a get. A message, an order, or a password is a post.*

## Code

Here is a search box for the Harbor Books catalog. It is the smallest useful form: one label, one input, one button.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Books</title>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <form action="results.html" method="get">
      <label for="q">Search the catalog</label>
      <input type="text" id="q" name="q">
      <button type="submit">Search</button>
    </form>
  </body>
</html>
```

**What the code does**

- **Line 9**: The form opens. Action says the data goes to results dot html, and method says to send it with get.
- **Line 10**: The label. Its for attribute says q, the id of the input it names.
- **Line 11**: The input. Type text makes it a one-line text box. The id q is for the label, and the name q is what the server will see.
- **Line 12**: A button of type submit. Pressing it sends the form.
- **Line 13**: The form closes. Only fields between the opening and closing tag are sent.

A label, a text box, and a button, drawn by the browser with no styling. The word dune was typed into the box before the screenshot was taken.

![The search form, with dune typed into it.](figures/fig-04.jpg)

*The search form, with dune typed into it.*

The form sends its data to `results.html`, so that page has to exist. This one does a single thing: it prints the address it was opened with. The `script` part is JavaScript, which comes later in the course; here it is a measuring instrument.

```html
<!-- results.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Results - Harbor Books</title>
  </head>
  <body>
    <h1>Results</h1>
    <p>This page was opened with the address:</p>
    <p><strong id="address"></strong></p>
    <script>
      const address = location.pathname + location.search;
      document.querySelector("#address").textContent = address;
    </script>
  </body>
</html>
```

**What the code does**

- **Lines 8-9**: A heading and a sentence.
- **Line 10**: An empty strong element with the id address. The script fills it in.
- **Lines 11-14**: Two lines of JavaScript. The first reads the path and the query string of the current address. The second writes them into the empty element.

This screenshot was taken after typing dune and pressing Search. The browser left the form page and requested a new address: the `action`, a question mark, then the input's `name`, an equals sign, and the typed text.

![After pressing Search. The form became the address /results.html?q=dune.](figures/fig-05.jpg)

*After pressing Search. The form became the address /results.html?q=dune.*

A contact form has more fields. Each label and input pair sits in its own paragraph so the fields stack. It uses `get` for a moment, only so the result can be read in the address.

```html
<!-- contact.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Contact - Harbor Books</title>
  </head>
  <body>
    <h1>Contact us</h1>
    <form action="results.html" method="get">
      <p>
        <label for="name">Your name</label>
        <input type="text" id="name" name="name">
      </p>
      <p>
        <label for="email">Your email</label>
        <input type="text" id="email" name="email">
      </p>
      <p>
        <label for="note">Note to self</label>
        <input type="text" id="note">
      </p>
      <button type="submit">Send</button>
    </form>
  </body>
</html>
```

**What the code does**

- **Line 9**: The same form element as before: send to results dot html with get.
- **Lines 10-13**: The first field. The label's for and the input's id both say name, and the input's name is also name.
- **Lines 14-17**: The second field follows the same pattern with the word email.
- **Lines 18-21**: The third field has an id, so its label works, but no name attribute.
- **Line 22**: The submit button.

Here is the form with all three boxes filled in, before Send is pressed. Each field is on its own line because each one sits in its own paragraph.

![The contact form, filled in and not yet sent.](figures/fig-06.jpg)

*The contact form, filled in and not yet sent.*

After Send, two pairs arrived, joined by an ampersand. The space became a plus sign and the at sign became `%40`, the URL encoding from the lesson on addresses. The note is missing, because that input has no `name`.

![Two named fields arrived as two pairs. The field without a name did not.](figures/fig-07.jpg)

*Two named fields arrived as two pairs. The field without a name did not.*

A name and an email address do not belong in an address bar, where they are saved in the browser history. A real contact form uses `method="post"`. To see what that sends, you need a server that prints the requests it receives. You are not expected to write this one yet.

```javascript
// server.js
const http = require("node:http");

const server = http.createServer((request, response) => {
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    console.log(request.method, request.url);
    console.log("  body:", body || "(empty)");
    response.end("received\n");
  });
});

server.listen(8920);
```

**What the code does**

- **Line 1**: Borrow the HTTP tools that come with Node.
- **Line 3**: Create a server. The code inside runs once for every request.
- **Lines 4-5**: Collect the body of the request as it arrives, piece by piece.
- **Lines 6-10**: When the whole request is in, print its method and address, then its body, and send a short answer.
- **Line 13**: Listen on port 8920 of this machine.

Now the same data is sent both ways. `curl` plays the part of the browser, because it builds exactly the request a form would. The option `--data-urlencode` adds a field to the body and makes the request a `POST`.

```bash
# submit.sh
node server.js &
sleep 2
curl -s -o /dev/null "http://localhost:8920/search?q=dune"
curl -s -o /dev/null http://localhost:8920/contact \
  --data-urlencode "name=Alex Morgan" \
  --data-urlencode "email=alex@example.com"
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server in the background and give it two seconds.
- **Line 3**: The search form's request: a get, with the pair q equals dune in the address.
- **Lines 4-6**: The contact form's request as a post: the same two fields, sent in the body. The answer from the server is thrown away, because the server's own printout is what matters.
- **Line 7**: Stop the server.
- **Output**: Two requests. The get has everything in its address and an empty body. The post has a clean address, slash contact, and the two pairs in the body, encoded the same way as before.

**Output**

```text
GET /search?q=dune
  body: (empty)
POST /contact
  body: name=Alex+Morgan&email=alex%40example.com
```

## Try it yourself

Write a page with a form that asks for a favorite book and its author, with a label for each input and a submit button. Use `method="get"` and no `action`, so the form sends to its own page. Submit it and read the query string in your browser's address bar. Then remove the `name` from one input, submit again, and see what disappears.

## Common mistakes

- Leaving out `name`. The field looks fine and accepts typing, and its data is never sent. If a value is missing on the server, check `name` first.
- Putting text next to an input instead of using a `label` with `for`. It looks the same, but clicking the text does nothing and a screen reader announces an unnamed box.
- Sending private data with `get`. The address is saved in the history, in bookmarks, and in server logs. `post` keeps the data out of the address; only HTTPS keeps it secret on the way.

## What's next

- A form is `label`, `input`, and `button` inside a `form`; `for` on the label matches `id` on the input.
- Each input with a `name` is sent as a `name=value` pair. No `name`, no data.
- `action` is where the request goes and `method` is how: `get` puts the pairs in the address, `post` puts them in the body.

A plain text box accepts anything, including an email address with no at sign. The next lesson covers the other kinds of input, from dates to checkboxes, and the attributes that make the browser check what was typed before the form is sent.

---

The code from this lesson is in this folder: [`contact.html`](contact.html), [`index.html`](index.html), [`results.html`](results.html), [`server.js`](server.js).

← [Tables](../../2-html/19-tables) · [Contents](../../README.md) · [Form controls and validation](../../2-html/21-form-controls-and-validation) →
