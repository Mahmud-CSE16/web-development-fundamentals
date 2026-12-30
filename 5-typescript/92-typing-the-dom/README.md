# Typing the DOM

Lesson 92 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/92-typing-the-dom)

[![Watch the video: Typing the DOM](figures/video.jpg)](https://www.youtube.com/watch?v=zXc01_KfPcs)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=zXc01_KfPcs)** · 13 min · available from 3 March 2027, 12:00 UTC

> In this lesson you'll type elements and events, and handle the case where an element is not on the page.

## What you'll learn

- Name the types TypeScript gives to elements, and say why an input has a `value` and a plain element does not
- Read the type `querySelector` returns, and tell it which element you expect
- Handle the case where the element is not on the page
- Let the compiler type an event from its name, and avoid the trap of `event.target`

## Concept

TypeScript ships with a description of the whole DOM: every kind of element, with its properties and methods. The types form a family tree. `Element` is the most general. `HTMLElement` adds what every HTML element has. Below it, each tag has a type of its own, and that is where the specific properties live: only an `HTMLInputElement` has a `value`.

```mermaid
flowchart TD
  A[Element] --> B[HTMLElement]
  B --> C["HTMLInputElement: has value"]
  B --> D["HTMLFormElement: has reset()"]
  B --> E["HTMLParagraphElement: only the shared members"]
```

*The more specific the type, the more the compiler lets you use.*

What `querySelector` gives back depends on what the compiler can tell from the selector. A tag name is enough: `"input"` can only match an input. An id or a class tells it nothing, because the compiler never reads your HTML, so you get the general `Element`. You can name the type you expect in angle brackets, the generic syntax from three lessons ago.

| Call | Type you get |
|---|---|
| `querySelector("input")` | `HTMLInputElement \| null` |
| `querySelector("#search")` | `Element \| null` |
| `querySelector<HTMLInputElement>("#search")` | `HTMLInputElement \| null` |
| `getElementById("search")` | `HTMLElement \| null` |

Every one of those types ends in `| null`. The selector is a string, and the compiler cannot know whether anything on the page matches it. A typo in an id, or a script loaded on a page that has no search box, and the answer at run time is `null`. Strict mode makes you deal with that before you touch the element.

```mermaid
flowchart LR
  A["querySelector('#serach')"] --> B[No match on the page]
  B --> C[null comes back]
  C --> D[Reading value crashes]
```

*One misspelled id, and the element you expected is not there.*

There are three ways to answer "what if it is null", and they are not equally safe. Check and stop is the honest one. Optional chaining suits things the page can live without. An assertion or an exclamation mark hands the risk back to you.

| Fix | What happens when it is missing | Use it when |
|---|---|---|
| `if (el === null)` then stop | A clear error, right away | The page cannot work without it |
| `el?.focus()` | The step is skipped | The element is a nice extra |
| `el!` or `as HTMLInputElement` | A crash somewhere later | Almost never |

Events are typed too. `addEventListener` reads the event name you pass and gives the handler's parameter the matching type, so you do not annotate it. A handler for `"keydown"` receives a `KeyboardEvent`, which has a `key`. A handler for `"click"` receives a `PointerEvent`, which does not.

| Event name | Type of the event | It knows |
|---|---|---|
| `"click"` | `PointerEvent` | Where the pointer was |
| `"keydown"` | `KeyboardEvent` | Which `key` was pressed |
| `"submit"` | `SubmitEvent` | Which button submitted the form |
| `"input"` | `InputEvent` | What was just typed |

One property surprises everyone: `event.target`. Events bubble, so the target can be any node in the page, and its type is the very general `EventTarget | null`. It has no `value`. The simplest fix is to not use it: you already hold the element in a typed variable, so read from that.

```mermaid
flowchart LR
  A[A handler needs the text in the box] --> B["event.target.value: two compiler errors"]
  A --> C["search.value: typed and checked"]
```

*Read from the element you already have, not from the event.*

## Code

The page for this lesson: a search box for the bookshop catalog, a line that counts the matches, and an empty list.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; }
      h1 { color: darkslateblue; }
      input { font-size: 1rem; padding: 6px 10px; }
      #count { color: dimgray; }
    </style>
  </head>
  <body>
    <h1>Harbor Books</h1>
    <label for="search">Search the catalog</label>
    <input id="search" type="search">
    <p id="count"></p>
    <ul id="results"></ul>
    <script src="app.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 13-15**: A heading, a label, and the search box with the id search.
- **Line 16**: A paragraph with the id count, for the number of matches.
- **Line 17**: An empty list with the id results.
- **Line 18**: The browser loads app.js. It cannot load a TypeScript file.

A first attempt at the script, written the way you would write it in JavaScript.

```typescript
// broken.ts
document.querySelector("#count").textContent = "6 books";

const search = document.querySelector("#search");
const count = document.querySelector("#count");

search.addEventListener("input", () => {
  count.textContent = search.value;
});
```

**What the code does**

- **Line 1**: Find the count paragraph and set its text, in one expression.
- **Lines 3-4**: Find the search box and the count paragraph and keep them in variables.
- **Lines 6-8**: When the user types, copy the text of the box into the paragraph.

```bash
# check-broken.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict broken.ts
```

**Output**

```text
broken.ts(1,1): error TS2531: Object is possibly 'null'.
broken.ts(6,1): error TS18047: 'search' is possibly 'null'.
broken.ts(7,3): error TS18047: 'count' is possibly 'null'.
broken.ts(7,23): error TS18047: 'search' is possibly 'null'.
broken.ts(7,30): error TS2339: Property 'value' does not exist on type 'Element'.
```

Five errors and two causes: four say an element may be `null`, and the last says a plain `Element` has no `value`. This version fixes both with one small generic function.

```typescript
// app.ts
function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`No element matches ${selector}`);
  }
  return element;
}

const titles: string[] = [
  "Dune",
  "War and Peace",
  "Pride and Prejudice",
  "Moby-Dick",
  "Frankenstein",
  "The Odyssey",
];

const search = getElement<HTMLInputElement>("#search");
const count = getElement<HTMLParagraphElement>("#count");
const results = getElement<HTMLUListElement>("#results");

function show(text: string): void {
  const wanted = text.toLowerCase();
  const matches = titles.filter((title) => title.toLowerCase().includes(wanted));
  results.innerHTML = matches.map((title) => `<li>${title}</li>`).join("");
  count.textContent = `${matches.length} of ${titles.length} books`;
}

search.addEventListener("input", () => {
  show(search.value);
});

search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    search.value = "";
    show("");
  }
});

show("");
```

**What the code does**

- **Line 1**: A generic function with a constraint: T is some kind of Element. It takes a selector and returns a T, with no null in the return type.
- **Line 2**: Ask the document, telling querySelector which type is expected. The result is a T or null.
- **Lines 3-5**: If nothing matched, stop with an error that names the selector.
- **Line 6**: After that check the compiler knows the element is not null.
- **Lines 9-16**: The six titles of the catalog.
- **Lines 18-20**: Three lookups. Each names the element type it expects, and each variable is a real element, never null.
- **Lines 22-27**: Filter the titles by the text, write the matches into the list, and write the count into the paragraph. Both textContent and innerHTML are accepted because the types are known.
- **Lines 29-31**: On every input event, read search.value. It exists because search is an HTMLInputElement.
- **Lines 33-38**: The event parameter has no annotation. The name keydown makes it a KeyboardEvent, so event.key is allowed. Escape clears the box.
- **Line 40**: Show the full list when the script loads.

```bash
# check-app.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict app.ts && echo "tsc: no errors"
```

**Output**

```text
tsc: no errors
```

Events can go wrong in two ways. This file reads the text through `event.target`, and asks a click for its key.

```typescript
// events.ts
const search = document.querySelector("input");

if (search !== null) {
  search.addEventListener("input", (event) => {
    console.log(event.target.value);
  });

  search.addEventListener("click", (event) => {
    console.log(event.key);
  });
}
```

**What the code does**

- **Line 1**: A tag name as the selector, so the type is HTMLInputElement or null with no angle brackets.
- **Line 3**: A plain if rules out null for everything inside the block.
- **Lines 4-6**: An input handler that reads the value through the event's target.
- **Lines 8-10**: A click handler that asks which key was pressed.

```bash
# check-events.sh
npx -y -p typescript@7.0.2 tsc --noEmit --strict events.ts
```

**Output**

```text
events.ts(5,17): error TS18047: 'event.target' is possibly 'null'.
events.ts(5,30): error TS2339: Property 'value' does not exist on type 'EventTarget'.
events.ts(9,23): error TS2339: Property 'key' does not exist on type 'PointerEvent'.
```

The browser needs JavaScript, so this is `app.ts` with the types removed by hand. Compare the two: the angle brackets and the annotations are gone, and every line of behavior is still there.

```javascript
// app.js
function getElement(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(`No element matches ${selector}`);
  }
  return element;
}

const titles = [
  "Dune",
  "War and Peace",
  "Pride and Prejudice",
  "Moby-Dick",
  "Frankenstein",
  "The Odyssey",
];

const search = getElement("#search");
const count = getElement("#count");
const results = getElement("#results");

function show(text) {
  const wanted = text.toLowerCase();
  const matches = titles.filter((title) => title.toLowerCase().includes(wanted));
  results.innerHTML = matches.map((title) => `<li>${title}</li>`).join("");
  count.textContent = `${matches.length} of ${titles.length} books`;
}

search.addEventListener("input", () => {
  show(search.value);
});

search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    search.value = "";
    show("");
  }
});

show("");
```

**What the code does**

- **Lines 1-7**: The helper without its type parameter. The null check and the throw remain, because they are code, not types.
- **Lines 9-16**: The titles.
- **Lines 18-20**: The three lookups, without the angle brackets.
- **Lines 22-27**: The show function, unchanged apart from its annotations.
- **Lines 29-38**: The two event handlers, identical to the TypeScript version.
- **Line 40**: The first draw.

The page as it loads. The script found all three elements and listed the six books.

![The search page with nothing typed yet.](figures/fig-04.jpg)

*The search page with nothing typed yet.*

The same page after typing `an` into the search box. The input handler read `search.value` and filtered the list.

![Three of the six titles contain the letters a and n.](figures/fig-05.jpg)

*Three of the six titles contain the letters a and n.*

Now the case the types warned about. This second page loads the same script and has no search box.

```html
<!-- about.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>About Harbor Books</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 24px; }
      h1 { color: darkslateblue; }
    </style>
  </head>
  <body>
    <h1>About us</h1>
    <p>Independent bookshop by the water.</p>
    <script src="app.js"></script>
  </body>
</html>
```

**What the code does**

- **Lines 10-11**: A heading and one paragraph. There is no element with the id search, count, or results.
- **Line 12**: The same script as the search page.

The page still shows its content, and the console under it holds the message from `getElement`. The script stopped at the first missing element and said which one.

![A page without the search box, and the error that names what is missing.](figures/fig-06.jpg)

*A page without the search box, and the error that names what is missing.*

## Try it yourself

Add a button with the id `clear` to `index.html`. In `app.ts`, look it up with `getElement` and the right element type, and add a click handler that empties the search box and shows every book. Run the compiler, then make the same change in `app.js` and open the page. Finally, misspell the id in the script and read what the console tells you.

## Common mistakes

- Writing `document.querySelector("#search")!` to make the null error go away. It works until the id changes or the script runs on another page, and then it crashes with a vague message about `null`. A check that throws your own message costs three lines and tells you what is missing.
- Asserting the wrong element type, as in `getElement<HTMLInputElement>("#count")`. The angle brackets are a promise the compiler cannot verify against your HTML. If the element is really a paragraph, `value` is `undefined` at run time.
- Reading `event.target.value` in a handler. The target is typed as a general `EventTarget` that may be null. Use the element variable you attached the handler to.

## What's next

- Elements have specific types such as `HTMLInputElement`, and `querySelector` returns the general `Element` unless the selector is a tag name or you name the type.
- Every lookup may be `null`. Check once, stop with a clear message, and work with a non-null element from then on.
- `addEventListener` types the event from its name, and the element variable is a better source than `event.target`.

You now have every piece needed to convert a real script. The next lesson takes the portfolio's JavaScript file, renames it, and works through what the compiler finds, one error at a time.

---

The code from this lesson is in this folder: [`about.html`](about.html), [`app.js`](app.js), [`app.ts`](app.ts), [`broken.ts`](broken.ts), [`events.ts`](events.ts), [`index.html`](index.html).

← [any, unknown, never, and strict mode](../../5-typescript/91-any-unknown-never-and-strict) · [Contents](../../README.md) · [Portfolio project: converting to TypeScript](../../5-typescript/93-portfolio-in-typescript) →
