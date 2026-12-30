# Web security basics

Lesson 100 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/100-web-security-basics)

[![Watch the video: Web security basics](figures/video.jpg)](https://www.youtube.com/watch?v=_vCD4OsNJ70)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=_vCD4OsNJ70)** · 14 min · available from 10 March 2027, 12:00 UTC

> In this lesson you'll learn how cross-site scripting and request forgery work, what CORS is, and the habits that prevent them.

## What you'll learn

- Explain why text from outside your code must never be trusted
- Show how cross-site scripting works and prevent it with `textContent`
- Describe how a forged request rides on a cookie
- Say what an origin is and what CORS allows
- Add a Content Security Policy as a second line of defense

## Concept

Every attack in this lesson starts the same way: a site treats text that came from outside as if the site's own developer had written it. So the first habit of security is to sort everything into two piles. Your code is trusted. Anything a person or another computer sends you is `untrusted input`, however harmless it looks.


| Trusted | Untrusted |
|---|---|
| The HTML you wrote | Text typed into a form |
| The scripts you wrote | Anything in the URL |
| Your own stylesheet | Data from an API or a database |

`Cross-site scripting`, written `XSS`, is what happens when untrusted text is inserted into a page as HTML. The browser cannot tell the attacker's markup from yours, so it runs it. The code then acts as the visitor: it can read what they see and send requests in their name.

```mermaid
flowchart LR
  A[A review with code in it] --> B[Site saves it]
  B --> C[Site inserts it as HTML]
  C --> D([Visitors' browsers run it])
```

*Cross-site scripting. The site itself delivers the attack.*

The defense is to insert untrusted text as text. You met both properties when rendering data: `innerHTML` reads its value as markup and builds elements from it, and `textContent` puts the characters on the page exactly as they are.

| Property | Treats the value as | Use it for |
|---|---|---|
| `innerHTML` | HTML to be parsed | Markup you wrote yourself |
| `textContent` | Plain characters | Anything from outside |

`Cross-site request forgery`, or `CSRF`, abuses cookies. A browser attaches a site's cookies to every request for that site, even when a different site caused the request. So a page on another site can submit a hidden form to your bank, and the bank sees your login cookie on it.

```mermaid
sequenceDiagram
  participant V as Visitor's browser
  participant B as bank.example
  participant E as evil.example
  V->>B: Log in
  B-->>V: Session cookie
  V->>E: Open a page
  E-->>V: Page with a hidden form
  V->>B: Form submits, cookie attached
  Note over B: Looks like the visitor
```

*A forged request. The visitor never saw the form.*

Two defenses stop it, and both live on the server. The `SameSite` cookie attribute tells the browser not to send the cookie on requests that start from another site. A `CSRF token` is a secret value the server puts in its own forms and checks on every submission; the other site cannot know it.

| Defense | How it works |
|---|---|
| `SameSite` cookie | The browser withholds the cookie on cross-site requests |
| CSRF token | The server rejects a form without its secret value |

Browsers have a built-in rule that limits all of this, the `same-origin policy`. An `origin` is the scheme, host, and port of a URL together. A script may send a request to another origin, but it may not read the response.

| URL | Same origin as `https://shop.example`? |
|---|---|
| `https://shop.example/books` | Yes, only the path differs |
| `http://shop.example` | No, different scheme |
| `https://api.shop.example` | No, different host |
| `https://shop.example:8443` | No, different port |

`CORS`, cross-origin resource sharing, is how a server relaxes that rule on purpose. The server adds an `Access-Control-Allow-Origin` header naming who may read its responses, and the browser enforces it. A CORS error in your console is this protection working, not a bug in the browser.

```mermaid
sequenceDiagram
  participant P as Page on shop.example
  participant A as api.example
  P->>A: fetch, Origin: shop.example
  A-->>P: Data, Allow-Origin: shop.example
  Note over P: Browser lets the script read it
  P->>A: fetch from another site
  A-->>P: Data, no Allow-Origin header
  Note over P: Browser blocks the read
```

*CORS. The server states who may read; the browser enforces it.*

A `Content Security Policy`, or `CSP`, is a safety net for the day you make a mistake. It is a response header that lists where scripts are allowed to come from. Code from anywhere else, including code written inside an HTML attribute, is refused.

```mermaid
flowchart TD
  A[Browser finds code to run] --> B{From a source the policy allows?}
  B -- yes --> C([Runs])
  B -- no --> D([Blocked and reported in the console])
```

*A Content Security Policy is an allowlist for scripts.*

## Code

This is the reviews section of a Harbor Books page. Everything here runs on your own machine, against a page written for this lesson.

```html
<!-- reviews.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dune reviews</title>
    <script src="reviews.js" defer></script>
  </head>
  <body>
    <h1>Dune</h1>
    <h2>Reviews</h2>
    <ul id="reviews"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The head, which loads reviews dot js.
- **Lines 8-10**: A heading with the book's title, a smaller heading, and an empty list for the script to fill.

The script holds one review, exactly as a visitor submitted it. It is not a review. It is an image tag with a broken address and an `onerror` attribute, which holds JavaScript to run when the image fails to load. The script inserts it with `innerHTML`.

```javascript
// reviews.js
const review = `<img src="x" onerror="document.querySelector('h1').textContent = 'Changed by a review'; console.log('Code from the review ran')">`;

const list = document.querySelector("#reviews");
const item = document.createElement("li");
item.innerHTML = review;
list.append(item);
console.log("Reviews shown:", list.children.length);
```

**What the code does**

- **Line 1**: The untrusted text. An image whose address, x, does not exist, and an onerror attribute carrying two statements: change the heading, and log a message.
- **Lines 3-4**: Find the list and create a list item.
- **Line 5**: The mistake. Assigning to innerHTML tells the browser to parse the review as HTML.
- **Lines 6-7**: Add the item to the page and log how many reviews are shown.

The heading no longer says Dune. Text typed by a stranger rewrote the page, and the console confirms that code from the review ran.

![The review's code ran and changed the heading.](figures/fig-05.jpg)

*The review's code ran and changed the heading.*

First the safety net. One `meta` element gives the page a Content Security Policy: scripts may come only from files on this site. The script with the mistake is unchanged.

```html
<!-- reviews.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="script-src 'self'">
    <title>Dune reviews</title>
    <script src="reviews.js" defer></script>
  </head>
  <body>
    <h1>Dune</h1>
    <h2>Reviews</h2>
    <ul id="reviews"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-3**: Unchanged.
- **Line 4**: The policy. Script-src self means: run scripts only from files served by this same site.
- **Lines 5-13**: Unchanged. Reviews dot js is a file on this site, so it still runs.

The heading is back. The broken image was still inserted, but the browser refused to run the code in its attribute, because that code did not come from a file on this site.

![Same mistake in the script, but the policy blocked the code.](figures/fig-06.jpg)

*Same mistake in the script, but the policy blocked the code.*

The net caught it, but the bug is still there. The real fix is one word: insert the review with `textContent`.

```javascript
// reviews.js
const review = `<img src="x" onerror="document.querySelector('h1').textContent = 'Changed by a review'; console.log('Code from the review ran')">`;

const list = document.querySelector("#reviews");
const item = document.createElement("li");
item.textContent = review;
list.append(item);
console.log("Reviews shown:", list.children.length);
```

**What the code does**

- **Lines 1-4**: Unchanged, including the same hostile review.
- **Line 5**: The fix. textContent places the characters on the page and never parses them.
- **Lines 6-7**: Unchanged.

Now the review appears as what it is, a line of text. No image element was created, so nothing ran.

![With textContent, the markup is shown as text and nothing runs.](figures/fig-07.jpg)

*With textContent, the markup is shown as text and nothing runs.*

On a real site the policy is sent as a response header, so it covers every page. This server adds it to the reviews page.

```javascript
// server.js
const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((request, response) => {
  response.sendDate = false;
  response.setHeader("Content-Type", "text/html");
  response.setHeader("Content-Security-Policy", "script-src 'self'");
  response.end(fs.readFileSync("reviews.html"));
});

server.listen(9000);
```

**What the code does**

- **Lines 1-2**: Node's HTTP and file tools.
- **Lines 4-5**: Create the server and leave out the date header, so the output never changes.
- **Line 6**: Label the answer as HTML.
- **Line 7**: The policy, as a header. The same words as in the meta element.
- **Line 8**: Send the page.
- **Line 11**: Listen on port 9000.

Ask for the headers only. The `-I` option tells `curl` to print the response headers and skip the body.

```bash
# headers.sh
node server.js &
sleep 2
curl -s -I http://localhost:9000/
kill $!
```

**What the code does**

- **Lines 1-2**: Start the server and wait for it.
- **Line 3**: Request the headers of the home page.
- **Line 4**: Stop the server.
- **Output**: The status line, then the headers. The third line is the policy, sent with the page before a single byte of HTML.

**Output**

```text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Security-Policy: script-src 'self'
Connection: keep-alive
Keep-Alive: timeout=5
```

## Try it yourself

Copy `reviews.html` and the first `reviews.js` into a folder and open the page through a local server. Change the review to plain text with a `<b>` tag around one word, and compare what `innerHTML` and `textContent` show. Then put the hostile review back and confirm that `textContent` displays it without running it.

## Common mistakes

- Using `innerHTML` because it is shorter. If any part of the value came from a user, a URL, or an API, use `textContent` or build elements with `createElement`.
- Checking input only in the browser. An attacker does not use your form; they send requests directly. Validation in the page is for helpful messages, and the server must check again.
- Treating a CORS error as something to switch off. Allowing every origin on a server that uses cookies hands its responses to any site that asks.

## What's next

- Text from outside is untrusted; insert it with `textContent`, never as HTML.
- A forged request rides on a cookie, and `SameSite` cookies and CSRF tokens stop it.
- The same-origin policy blocks cross-origin reads, CORS grants exceptions, and a Content Security Policy limits which scripts may run.

You can now build a site, publish it, make it fast, and keep it safe, all by hand. The next lesson looks at the tools most teams add on top of that, frontend frameworks, and how to choose one.

---

The code from this lesson is in this folder: [`reviews.html`](reviews.html), [`reviews.js`](reviews.js), [`server.js`](server.js).

← [Web performance](../../6-going-pro/99-web-performance) · [Contents](../../README.md) · [Choosing a frontend framework](../../6-going-pro/101-choosing-a-frontend-framework) →
