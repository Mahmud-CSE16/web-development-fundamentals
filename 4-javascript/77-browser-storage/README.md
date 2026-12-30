# Browser storage

Lesson 77 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/77-browser-storage)

[![Watch the video: Browser storage](figures/video.jpg)](https://www.youtube.com/watch?v=giBsd6TpITM)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=giBsd6TpITM)** · 14 min · available from 20 February 2027, 12:00 UTC

> In this lesson you'll save data in the browser with local storage, session storage, and cookies, and know which to use when.

## What you'll learn

- Save, read, and remove a value with `localStorage`
- Store a list or an object by turning it into JSON text first
- Choose between `localStorage`, `sessionStorage`, and a cookie for a piece of data
- Read and write a cookie with `document.cookie`
- Name the kinds of data that must never go into browser storage

## Concept

A variable lives in the page's memory, and that memory is thrown away every time the page loads. Reload, and a reading list held in an array is empty again. Browser storage is a notebook the browser keeps for each website: what your script writes there is still there on the next visit.

```mermaid
flowchart LR
  A[A variable] --> B(Page reloads)
  B --> C([Gone])
  D[A stored value] --> E(Page reloads)
  E --> F([Still there])
```

*Memory is wiped on every load. Storage is not.*

The main notebook is `localStorage`. It holds pairs: a `key`, which is the name you file a value under, and the value itself. It has four methods, and they are all you need.

| Method                  | What it does                         |
|-------------------------|--------------------------------------|
| `setItem(key, value)`   | Saves a value under a name           |
| `getItem(key)`          | Reads it back, or gives `null`       |
| `removeItem(key)`       | Deletes one entry                    |
| `clear()`               | Deletes every entry for this site    |

Storage holds text and nothing else. Save the number 5 and you get back the string `"5"`. To keep an array or an object, turn it into JSON text with `JSON.stringify` on the way in, and back into a value with `JSON.parse` on the way out, the same two tools you used on data from `fetch`.

```mermaid
flowchart LR
  A[An array] -->|JSON.stringify| B[Text in storage]
  B -->|JSON.parse| C[An array again]
```

*Anything that is not text makes a round trip through JSON.*

`sessionStorage` has the same four methods and one difference: how long it keeps things. `localStorage` keeps a value until your code or the visitor deletes it. `sessionStorage` belongs to one browser tab and is emptied when that tab closes.

| Question                    | `localStorage`      | `sessionStorage`     |
|-----------------------------|---------------------|----------------------|
| Survives a reload?          | Yes                 | Yes                  |
| Survives closing the tab?   | Yes                 | No                   |
| Shared between tabs?        | Yes                 | No, one per tab      |
| Good for                    | Settings, saved lists | A draft, one visit |

Each site gets its own notebook. The browser files storage under the site's `origin`, which is the scheme, host, and port of its address together. A script on one origin cannot read what another origin saved, so two sites can both use the key `theme` without colliding.

```mermaid
flowchart LR
  A["harborbooks.example"] --> B[Its own storage]
  C["other.example"] --> D[Its own storage]
  C -.->|cannot read| B
```

*One notebook per origin, with a wall between them.*

A `cookie` is older and works differently. It is a small named value that the browser attaches to every request it sends to that site, which is how a server recognizes you, as you saw in the lesson on headers. Nothing in `localStorage` is ever sent anywhere by the browser itself.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: Request, with the cookies
  S-->>B: Response
  Note over B: localStorage stays here
```

*Cookies travel with each request. Storage does not.*

So the choice comes down to who needs the data and for how long. If only your script needs it, use storage. If the server has to see it on every request, it is a cookie.

| Store            | Lives until              | Sent to the server | Room            |
|------------------|--------------------------|--------------------|-----------------|
| `localStorage`   | Deleted                  | Never              | About 5 MB      |
| `sessionStorage` | The tab closes           | Never              | About 5 MB      |
| Cookie           | The expiry you set       | With every request | About 4 KB each |

Nothing in browser storage is private. The visitor can open the developer tools and read or change every entry, and so can any script running on your page. Treat it as a convenience and never as a safe.


| Fine to store            | Never store            |
|--------------------------|------------------------|
| A theme choice           | A password             |
| A reading list           | A card number          |
| A half-written message   | A login token          |

## Code

Start with a page that does nothing visible. It loads one script, and the script does all its work in the console.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <p>Storage demo. The results are in the console.</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-2**: An ordinary page, written in English.
- **Lines 3-6**: The head names one script, app.js, with defer so it runs after the page is built.
- **Lines 7-10**: The body is a heading and one sentence. Everything interesting happens in the script.

The script saves two values, reads them back, asks for a key that was never saved, and then removes one entry.

```javascript
// app.js
localStorage.setItem("theme", "dark");
localStorage.setItem("fontSize", 18);

const size = localStorage.getItem("fontSize");
console.log("theme:", localStorage.getItem("theme"));
console.log("fontSize:", size, "is a", typeof size);
console.log("language:", localStorage.getItem("language"));

localStorage.removeItem("theme");
console.log("entries left:", localStorage.length);
```

**What the code does**

- **Lines 1-2**: Save two entries. The first value is text. The second is the number 18.
- **Line 4**: Read the font size back into a variable.
- **Lines 5-6**: Print the theme, then the font size together with its type.
- **Line 7**: Ask for a key nobody ever saved.
- **Lines 9-10**: Remove the theme entry and print how many entries remain.

Four lines in the console. The font size came back as a string, the missing key gave `null` instead of an error, and one entry is left after the removal.

![Saved, read back, and removed, all in one page load.](figures/fig-05.jpg)

*Saved, read back, and removed, all in one page load.*

Before storing a list, look at the JSON round trip without a browser. This runs in Node: an array becomes text, and the text becomes an array again.

```javascript
// roundtrip.js
const books = ["Dune", "Frankenstein"];

const text = JSON.stringify(books);
console.log(text, "is a", typeof text);

const back = JSON.parse(text);
console.log(back.length, "books, the first is", back[0]);
```

**What the code does**

- **Line 1**: A list of two titles.
- **Lines 3-4**: Turn it into JSON text and print the text with its type.
- **Lines 6-7**: Parse the text and use the result as an array again.
- **Output**: The first line is one string that happens to contain brackets and quotes. The second line proves the parsed value is a real array with a length and a first item.

**Output**

```text
["Dune","Frankenstein"] is a string
2 books, the first is Dune
```

Now a reading list that remembers. The page has two buttons, an empty list, and a link that points at the page itself, so clicking it loads the page from scratch.

```html
<!-- list.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Reading list</title>
    <script src="list.js" defer></script>
  </head>
  <body>
    <h1>My reading list</h1>
    <button id="add-dune">Add Dune</button>
    <button id="add-frankenstein">Add Frankenstein</button>
    <a href="list.html">Reload the page</a>
    <ul id="list"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 3-6**: The head loads list.js.
- **Lines 8-10**: A heading and two buttons, each with an id the script can find.
- **Line 11**: A link to this same file. Following it is a real, fresh page load.
- **Line 12**: An empty list for the script to fill.

The script reads storage first, so the list starts from whatever an earlier visit saved. Every time a book is added, the whole array is saved again.

```javascript
// list.js
const saved = localStorage.getItem("readingList");
const books = saved ? JSON.parse(saved) : [];
console.log("Loaded from storage:", books.length, "books");

function render() {
  const list = document.querySelector("#list");
  list.replaceChildren();
  for (const title of books) {
    const item = document.createElement("li");
    item.textContent = title;
    list.append(item);
  }
}

function add(title) {
  books.push(title);
  localStorage.setItem("readingList", JSON.stringify(books));
  render();
}

document.querySelector("#add-dune").addEventListener("click", () => add("Dune"));
document.querySelector("#add-frankenstein").addEventListener("click", () => add("Frankenstein"));
render();
```

**What the code does**

- **Lines 1-2**: Read the saved text. If there is some, parse it into an array. If the key is missing, getItem gave null, so start with an empty array.
- **Line 3**: Print how many books came out of storage.
- **Lines 5-13**: render empties the list on the page and builds one list item per title.
- **Lines 15-19**: add puts the title in the array, saves the whole array as JSON text, and redraws.
- **Lines 21-22**: Each button calls add with its title.
- **Line 23**: Draw the list once when the page loads.

This is the page on a first visit. Storage is empty, so the console reports zero books and the list is blank.

![First visit, nothing saved yet.](figures/fig-06.jpg)

*First visit, nothing saved yet.*

Here both buttons were clicked, and then the reload link. The page loaded from scratch, and the two books are back, because the script read them out of storage.

![After two clicks and a real reload, the list is still there.](figures/fig-07.jpg)

*After two clicks and a real reload, the list is still there.*

The same idea with `sessionStorage` keeps a half-written message safe from an accidental reload. The page is a text box and the same kind of reload link.

```html
<!-- draft.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Contact</title>
    <script src="draft.js" defer></script>
  </head>
  <body>
    <h1>Write to us</h1>
    <label for="message">Message</label>
    <textarea id="message" rows="2" cols="40"></textarea>
    <a href="draft.html">Reload the page</a>
  </body>
</html>
```

**What the code does**

- **Lines 3-6**: The head loads draft.js.
- **Lines 8-10**: A heading, a label, and the text box the visitor types into.
- **Line 11**: A link back to this page, to reload it.

The script puts any saved draft back into the box, then saves the box again on every keystroke.

```javascript
// draft.js
const box = document.querySelector("#message");
box.value = sessionStorage.getItem("draft") || "";
console.log("Draft restored:", box.value.length, "characters");

box.addEventListener("input", () => {
  sessionStorage.setItem("draft", box.value);
});
```

**What the code does**

- **Line 1**: Find the text box.
- **Line 2**: Fill it with the saved draft. If there is none, getItem gives null, and the empty string after the two bars is used instead.
- **Line 3**: Print how long the restored draft is.
- **Lines 5-7**: Whenever the visitor types, save the current text under the key draft.

A message was typed and the reload link clicked. The text is still in the box. In a new tab the box would be empty, which a single screenshot cannot show: each tab has its own `sessionStorage`.

![The draft survives a reload in the same tab.](figures/fig-08.jpg)

*The draft survives a reload in the same tab.*

Last, cookies. This version of `app.js` replaces the first one and runs in the same `index.html`. Assigning to `document.cookie` adds or changes one cookie, and reading it gives every cookie as one string.

```javascript
// app.js
document.cookie = "theme=dark; max-age=86400; path=/";
document.cookie = "language=en; max-age=86400; path=/";
console.log("after two writes:", document.cookie);

document.cookie = "theme=light; max-age=86400; path=/";
console.log("after a change:", document.cookie);

document.cookie = "language=; max-age=0; path=/";
console.log("after a delete:", document.cookie);
```

**What the code does**

- **Line 1**: Set a cookie named theme. max-age is its lifetime in seconds, here one day. path says which pages of the site it applies to, here all of them.
- **Line 2**: A second assignment does not replace the first cookie. It adds another one.
- **Line 3**: Read them all back.
- **Lines 5-6**: Assigning the same name again changes that one cookie.
- **Lines 8-9**: A max-age of zero tells the browser to delete the cookie.

The first line shows both cookies in one string, names and values only: the lifetime and path cannot be read back. Then the theme changes, and after the delete only one cookie remains.

![Two cookies written, one changed, one deleted.](figures/fig-09.jpg)

*Two cookies written, one changed, one deleted.*

## Try it yourself

Add a third button to the reading list page that empties the list. It should clear the array, remove the `readingList` entry from storage, and redraw. Then reload the page and check the console line: it should report zero books again.

## Common mistakes

- Saving an array or object directly. `setItem` turns it into text by itself, and an object becomes the useless string `[object Object]`. Call `JSON.stringify` first.
- Forgetting that a missing key gives `null`. Passing `null` straight into code that expects an array breaks it on a visitor's first visit, which is the one visit you never test. Give a fallback.
- Keeping a login token or anything secret in storage. Every script on the page can read it, including one an attacker manages to inject.

## What's next

- `localStorage` keeps text under a key until it is deleted; `sessionStorage` does the same for one tab.
- Lists and objects go in through `JSON.stringify` and come out through `JSON.parse`, with a fallback for the first visit.
- Cookies are for data the server must see on every request; storage is for data only your script needs.

Your pages can now remember things between visits. The next lesson returns to two kinds of values you have been using without looking closely: numbers, which have a precision limit that surprises everyone once, and dates.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`draft.html`](draft.html), [`draft.js`](draft.js), [`index.html`](index.html), [`list.html`](list.html), [`list.js`](list.js), [`roundtrip.js`](roundtrip.js).

← [Fetch and JSON](../../4-javascript/76-fetch-and-json) · [Contents](../../README.md) · [Numbers, math, and dates](../../4-javascript/78-numbers-math-and-dates) →
