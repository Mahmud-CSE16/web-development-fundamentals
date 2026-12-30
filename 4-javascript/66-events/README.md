# Events

Lesson 66 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/66-events)

[![Watch the video: Events](figures/video.jpg)](https://www.youtube.com/watch?v=RucH3H8Acug)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=RucH3H8Acug)** · 14 min · available from 15 February 2027, 00:00 UTC

> In this lesson you'll respond to clicks, key presses, and input, and understand how an event travels through the page.

## What you'll learn

- Run code when a visitor clicks, types, or presses a key, with `addEventListener`
- Read the event object to find out what happened and where
- Explain how an event bubbles from the element up through its parents
- Tell `event.target` from `event.currentTarget`
- Handle a whole list with one listener, using event delegation

## Concept

An `event` is a signal the browser sends when something happens on the page. A visitor clicks, types a character, presses a key, moves the pointer: each one is an event with a name. Your script does not go looking for them. It tells the browser which ones it cares about and waits.

| Event       | Fires when                              |
|-------------|-----------------------------------------|
| `click`     | An element is clicked or tapped         |
| `input`     | The value of a field changes            |
| `keydown`   | A key goes down                         |
| `mouseover` | The pointer moves onto an element       |
| `submit`    | A form is sent                          |

You sign up for an event with `addEventListener`. It takes the event's name and a function, called the `listener` or handler. The browser keeps the function and calls it every time that event happens on that element. It works like a doorbell: you wire it once, and it rings whenever somebody presses the button.

```mermaid
sequenceDiagram
  participant V as Visitor
  participant B as Browser
  participant L as Your listener
  Note over B,L: addEventListener, once
  V->>B: clicks the button
  B->>L: calls it with an event object
  L-->>B: changes the DOM
  V->>B: clicks again
  B->>L: calls it again
```

*You register once. The browser calls your function on every click.*

The listener is a callback, so you hand over the function itself and do not call it. Writing parentheses after the name would run the function immediately, while the page loads, and register its return value instead.

| You write                                  | What happens                        |
|--------------------------------------------|-------------------------------------|
| `addEventListener("click", handleLike)`    | Runs on every click                 |
| `addEventListener("click", handleLike())`  | Runs once, now, and never on a click |

When the browser calls your listener it passes one argument, the `event object`. It describes what happened: which kind of event, which element it happened on, which key was pressed.

| Property             | Tells you                               |
|----------------------|-----------------------------------------|
| `event.type`         | The event's name, such as `"click"`     |
| `event.target`       | The element the event happened on       |
| `event.target.value` | The text in a field, for `input`        |
| `event.key`          | The key, for `keydown`                  |

An event does not stay on the element where it happened. After that element's listeners run, the event moves to the parent, then to the parent's parent, up to the top of the tree. This is `bubbling`, like a bubble rising through water. A click on a list item is also a click on the list and on the body, because the item is inside them.

```mermaid
flowchart LR
  A([Click on an li]) --> B[li listeners]
  B --> C[ul listeners]
  C --> D[body listeners]
  D --> E[document]
```

*Bubbling: from the element that was clicked, up through every parent.*

Because of bubbling, a listener can hear an event that happened on one of its children. Two properties tell the two elements apart. A listener can also call `event.stopPropagation()` to stop the event from rising further, which is rarely needed.

| Property              | Which element                          |
|-----------------------|----------------------------------------|
| `event.target`        | Where the event started                |
| `event.currentTarget` | The element whose listener is running  |

Bubbling makes `event delegation` possible. Rather than one listener on every item in a list, you put a single listener on the list and ask `event.target` which item was clicked. It is less code, and it keeps working for items that are added to the list later.

```mermaid
flowchart LR
  A[li: Dune] --> D[One listener on the ul]
  B[li: War and Peace] --> D
  C[li: Frankenstein] --> D
  D --> E(["event.target says which li"])
```

*Delegation: the parent listens for all of its children.*

## Code

One page for the whole lesson: a button, a search field, a status paragraph, and a list of three books.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <button id="like">Like this shop</button>
    <input id="search" aria-label="Search titles" placeholder="Search titles">
    <p id="status">Nothing has happened yet.</p>
    <ul id="books">
      <li class="book">Dune</li>
      <li class="book">War and Peace</li>
      <li class="book">Frankenstein</li>
    </ul>
  </body>
</html>
```

**What the code does**

- **Lines 4-5**: The stylesheet and the script, loaded with defer.
- **Lines 9-10**: A button with the id like and a text field with the id search.
- **Line 11**: A paragraph the scripts will write to.
- **Lines 12-16**: A list with the id books, holding three items with the class book.

The stylesheet has the same two helper classes as in the DOM lesson, `featured` and `hidden`.

```css
/* styles.css */
body { font-family: system-ui, sans-serif; margin: 16px; }
button, input { font: inherit; padding: 4px 8px; }
.book { padding: 4px 8px; cursor: pointer; }
.featured { background: darkslateblue; color: white; }
.hidden { display: none; }
```

**What the code does**

- **Lines 1-3**: A font, some padding, and a pointer cursor on each book.
- **Line 4**: The featured class: dark blue background, white text.
- **Line 5**: The hidden class: not displayed.

The first listener. `handleLike` adds one to a counter and writes it to the page. The last two lines register it for clicks on the button and log that the setup is done.

```javascript
// app.js
const button = document.querySelector("#like");
const statusLine = document.querySelector("#status");
let likes = 0;

function handleLike() {
  likes = likes + 1;
  statusLine.textContent = `Liked ${likes} times`;
  console.log("click number", likes);
}

button.addEventListener("click", handleLike);
console.log("Listener added");
```

**What the code does**

- **Lines 1-3**: Find the button and the paragraph, and start a counter at zero.
- **Lines 5-9**: The listener. It raises the counter, writes the new count to the page, and logs it.
- **Line 11**: Register it: the event name as a string, then the function's name with no parentheses.
- **Line 12**: This line runs right away, while the page loads.

Before any click. The script has run to the end, the console says the listener was added, and the page is unchanged, because nobody has called `handleLike` yet.

![Before: the listener is registered and waiting.](figures/fig-04.jpg)

*Before: the listener is registered and waiting.*

The same page after three clicks on the button. The browser called the listener three times, and each call updated the paragraph.

![After: three clicks, three calls.](figures/fig-05.jpg)

*After: three clicks, three calls.*

Typing fires the `input` event after every change to a field. This listener takes the event object as its parameter, reads the field's text from `event.target.value`, and hides every book whose title does not contain it. `toggle` with a second argument adds the class when that argument is `true` and removes it when it is `false`.

```javascript
// app.js
const search = document.querySelector("#search");
const statusLine = document.querySelector("#status");
const books = document.querySelectorAll(".book");

search.addEventListener("input", (event) => {
  const text = event.target.value.toLowerCase();
  for (const book of books) {
    const match = book.textContent.toLowerCase().includes(text);
    book.classList.toggle("hidden", !match);
  }
  statusLine.textContent = `Searching for: ${text}`;
  console.log(event.type, text);
});
```

**What the code does**

- **Lines 1-3**: The field, the paragraph, and the three books.
- **Line 5**: The listener is an arrow function with one parameter, the event object.
- **Line 6**: event.target is the field, and value is what it contains now.
- **Lines 7-10**: For each book, check whether its title includes the text, and hide it when it does not.
- **Lines 11-12**: Report the search on the page and log the event's type.

The letters "an" were typed into the field. Dune is hidden, the two titles that contain those letters remain, and the console shows the event's type and the text.

![After typing: the list is filtered on every input event.](figures/fig-06.jpg)

*After typing: the list is filtered on every input event.*

Keys have their own event. `keydown` fires when a key goes down, and `event.key` names the key. This listener logs every key and clears the field when the key is Escape.

```javascript
// app.js
const search = document.querySelector("#search");
const statusLine = document.querySelector("#status");

search.addEventListener("keydown", (event) => {
  console.log(event.type, event.key);
  if (event.key === "Escape") {
    search.value = "";
    statusLine.textContent = "Search cleared";
  }
});
```

**What the code does**

- **Lines 1-2**: The field and the paragraph.
- **Lines 4-5**: On every key press in the field, log the type and the key.
- **Lines 6-9**: Letters have a one-character name. Special keys have a word, such as Escape or Enter. On Escape, empty the field and say so.

Three keys were pressed in the field: d, u, then Escape. The console lists all three, the field is empty again, and the paragraph reports it.

![After d, u, Escape: three keydown events, and the field is cleared.](figures/fig-07.jpg)

*After d, u, Escape: three keydown events, and the field is cleared.*

Now bubbling. Three listeners for the same event, on three elements nested inside each other: the first list item, the list, and the body. The last one also logs `target` and `currentTarget`.

```javascript
// app.js
const first = document.querySelector(".book");
const list = document.querySelector("#books");

first.addEventListener("click", () => console.log("1. li heard the click"));
list.addEventListener("click", () => console.log("2. ul heard the click"));
document.body.addEventListener("click", (event) => {
  console.log("3. body heard the click");
  console.log("target:", event.target.tagName);
  console.log("currentTarget:", event.currentTarget.tagName);
});
```

**What the code does**

- **Lines 1-2**: The first book and the list around it.
- **Line 4**: A listener on the list item.
- **Line 5**: A listener on its parent.
- **Lines 6-10**: A listener on the body, which also logs where the click started and whose listener is running.

One click on Dune. All three listeners ran, from the inside out. In the body's listener, `target` is the list item that was clicked and `currentTarget` is the body.

![After one click on Dune: the event bubbles through li, ul, and body.](figures/fig-08.jpg)

*After one click on Dune: the event bubbles through li, ul, and body.*

The same script, but the click lands on the heading. The heading is not inside the list, so only the body's listener hears it, and `target` is the heading.

![After one click on the heading: only the body is above it.](figures/fig-09.jpg)

*After one click on the heading: only the body is above it.*

Delegation puts that to work. There is one listener, on the list. It asks `event.target` for the nearest element with the class `book`, and leaves early if the click was not on a book.

```javascript
// app.js
const list = document.querySelector("#books");
const statusLine = document.querySelector("#status");

list.addEventListener("click", (event) => {
  const book = event.target.closest(".book");
  if (!book) {
    return;
  }
  book.classList.toggle("featured");
  statusLine.textContent = `You picked ${book.textContent}`;
  console.log("picked", book.textContent);
});
```

**What the code does**

- **Lines 1-2**: The list and the paragraph. No list item is selected anywhere in this file.
- **Line 4**: One listener, on the parent.
- **Line 5**: closest starts at the element that was clicked and walks up to the nearest element with the class book.
- **Lines 6-8**: A click on the list's own padding finds no book, so the function stops.
- **Lines 9-11**: Toggle the highlight on that book, name it on the page, and log it.

Two clicks, on War and Peace and then on Frankenstein. Both are highlighted, the paragraph names the last one, and a single listener handled both.

![After two clicks: one listener on the list handled both items.](figures/fig-10.jpg)

*After two clicks: one listener on the list handled both items.*

## Try it yourself

On this lesson's page, add a `click` listener to the button that toggles the `hidden` class on the list, so the button shows and hides the books. Then add a `keydown` listener on the search field that writes "You pressed Enter" into the status paragraph when `event.key` is `"Enter"`. Log `event.target.tagName` in both listeners and check what it says.

## Common mistakes

- Writing `addEventListener("click", handleLike())` with parentheses. The function runs once during page load and nothing is registered. Pass the name alone.
- Writing the event name as `"onclick"` or `"Click"`. Names are lowercase with no prefix, and a wrong name fails silently: no error, and no reaction.
- Adding a listener to every item in a loop when one on the parent would do. Items added later get no listener; with delegation they work at once.

## What's next

- `addEventListener` takes an event name and a function, and the browser calls that function each time the event happens.
- The event object says what happened: `type`, `target`, `key`, and for fields `target.value`.
- Events bubble from the target up through its parents, so one listener on a parent can serve all its children.

The search field in this lesson reacted to typing but never sent anything anywhere. The next lesson puts fields inside a form: reading what a visitor typed, checking it before it is sent, and showing a helpful message when something is wrong.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`index.html`](index.html), [`styles.css`](styles.css).

← [The DOM](../../4-javascript/65-the-dom) · [Contents](../../README.md) · [Forms and validation](../../4-javascript/67-forms-and-validation) →
