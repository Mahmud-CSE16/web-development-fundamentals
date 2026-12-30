# Choosing a frontend framework

Lesson 101 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/101-choosing-a-frontend-framework)

[![Watch the video: Choosing a frontend framework](figures/video.jpg)](https://www.youtube.com/watch?v=zKPkDz4iCaQ)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=zKPkDz4iCaQ)** · 12 min · available from 11 March 2027, 00:00 UTC

> In this lesson you'll understand what React, Vue, Svelte, and Angular solve, and how to pick one without regret.

## What you'll learn

- Explain the problem that every frontend framework solves
- Describe what state and components are
- Compare React, Vue, Svelte, and Angular by how they work
- Say what a meta-framework adds
- Choose a first framework with a clear reason

## Concept

In plain JavaScript, your data and your page are two separate things, and you keep them in step by hand. When a number changes, you find every element that shows it and update each one. With one element that is easy. With twenty, the day comes when you forget one, and the page shows something that is no longer true.

```mermaid
flowchart TD
  A[The data changes] --> B[You update the first element]
  B --> C[You update the second element]
  C --> D{Forgot one?}
  D -- no --> E([Page matches the data])
  D -- yes --> F([Page shows old data])
```

*By hand, every change is a list of updates to remember.*

A `framework` takes over that job. You keep the data in one place, called `state`. You describe what the page should look like for any state. When the state changes, the framework works out which parts of the page are now different and updates them for you.

```mermaid
flowchart LR
  A[State] --> B[Your description of the page]
  B --> C[Framework updates the DOM]
  C --> D([What the visitor sees])
  D -- a click --> A
```

*You change the state. The framework changes the page.*

Frameworks also give you `components`. A component is a piece of a page, with its own markup, style, and behavior, that you write once and use many times. A page becomes a tree of them, the way a bookshop page is a header, a catalog, and a card for each book.

```mermaid
flowchart TD
  A[App] --> B[Header]
  A --> C[Catalog]
  C --> D[BookCard: Dune]
  C --> E[BookCard: Moby-Dick]
  C --> F[BookCard: Frankenstein]
```

*One BookCard component, written once, used three times.*

Four names come up most often. All four solve the problem you just saw, and all four are free and open source. They differ in who maintains them and in how you write a component.

| Framework | Maintained by | How you write a component |
|---|---|---|
| React | Meta and a community | A JavaScript function that returns markup |
| Vue | An independent community team | One file with a template, a script, and styles |
| Svelte | An independent community team | One file of HTML with script and style added |
| Angular | Google | A TypeScript class with a separate template |

Each has a character of its own. None of these is a ranking; they are different trades between how much the tool decides for you and how much you assemble yourself.

| Framework | What stands out |
|---|---|
| React | A small core; you choose the other pieces |
| Vue | Templates that stay close to plain HTML |
| Svelte | A compiler: much of the work happens at build time |
| Angular | A complete kit: routing, forms, and HTTP included |

What they share matters more than what separates them. Every one is built on the HTML, CSS, JavaScript, and TypeScript you already know, is installed with `npm`, and is built with a tool like the one you used in the tooling lesson. That is why the second framework you learn takes a fraction of the time of the first.

```mermaid
flowchart LR
  A[HTML and CSS] --> E([Any framework])
  B[JavaScript and TypeScript] --> E
  C[npm and a build tool] --> E
  D[State and components] --> E
```

*Four things you carry from one framework to the next.*

A framework draws pages in the browser. A `meta-framework` is a larger tool built on top of one, adding the parts a whole site needs: several pages with their own addresses, pages prepared on the server so they load fast, and loading data. Angular includes most of this itself.

| Framework | Its common meta-framework |
|---|---|
| React | Next.js |
| Vue | Nuxt |
| Svelte | SvelteKit |
| Angular | Built into Angular |

Choosing is less risky than it feels, because the ideas transfer. Start from the practical question, and only then follow taste.

```mermaid
flowchart TD
  A{A team or job you want uses one?} -- yes --> B([Learn that one])
  A -- no --> C{A course or friend can guide you in one?}
  C -- yes --> D([Learn that one])
  C -- no --> E[Build the same small app in two]
  E --> F([Keep the one that reads naturally])
```

*A way to choose. Any of the four is a sound first framework.*

## Code

No framework is installed in this lesson. The example is the baseline that all four improve on: a basket counter in plain JavaScript, with the count shown in two places.

```html
<!-- counter.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Basket</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 1.5rem; }
      button { font-size: 1.25rem; padding: 0.25rem 0.9rem; }
      #count { display: inline-block; min-width: 2rem; text-align: center; font-size: 1.5rem; }
    </style>
    <script src="counter.js" defer></script>
  </head>
  <body>
    <h1>Basket</h1>
    <button id="less">-</button>
    <span id="count">0</span>
    <button id="more">+</button>
    <p id="summary">Books in your basket: 0</p>
  </body>
</html>
```

**What the code does**

- **Lines 1-10**: The head, with a little styling and the script.
- **Lines 13-15**: Two buttons with the count between them.
- **Line 16**: A summary line that repeats the count in a sentence. That is the second place the number appears.

The first version updates the page inside each click handler. Read the two handlers and compare them.

```javascript
// counter.js
let count = 0;
const countText = document.querySelector("#count");
const summary = document.querySelector("#summary");

document.querySelector("#more").addEventListener("click", () => {
  count = count + 1;
  countText.textContent = count;
  summary.textContent = `Books in your basket: ${count}`;
});

document.querySelector("#less").addEventListener("click", () => {
  count = count - 1;
  countText.textContent = count;
});
```

**What the code does**

- **Line 1**: The state: one number.
- **Lines 2-3**: The two elements that show it.
- **Lines 5-9**: The plus handler. It changes the number, then updates the count, then updates the summary. Three steps.
- **Lines 11-14**: The minus handler. It changes the number and updates the count. The summary line was forgotten.

Here is the page after three clicks on plus and one on minus. The count says 2 and the summary still says 3.

![Two places show the count, and they disagree.](figures/fig-06.jpg)

*Two places show the count, and they disagree.*

The repair is a pattern, not a patch. Put every page update in one function, `render`, that draws the whole view from the state. Handlers change the state and call `render`, and nothing else.

```javascript
// counter.js
let count = 0;
const countText = document.querySelector("#count");
const summary = document.querySelector("#summary");

function render() {
  countText.textContent = count;
  summary.textContent = `Books in your basket: ${count}`;
}

document.querySelector("#more").addEventListener("click", () => {
  count = count + 1;
  render();
});

document.querySelector("#less").addEventListener("click", () => {
  count = count - 1;
  render();
});
```

**What the code does**

- **Lines 1-3**: The state and the two elements, as before.
- **Lines 5-8**: Render. The one place that knows how the page should look for a given count.
- **Lines 10-13**: The plus handler changes the state and calls render.
- **Lines 15-18**: The minus handler does the same. Neither handler touches the page directly, so neither can forget a part of it.

The same four clicks. Both places say 2.

![One render function, and the page always matches the state.](figures/fig-07.jpg)

*One render function, and the page always matches the state.*

A framework goes one step further: you do not call `render` at all. This small program shows the idea with nothing but a function. Changing the state through `set` triggers the redraw on its own.

```javascript
// state.js
function createState(value, onChange) {
  return {
    get() {
      return value;
    },
    set(next) {
      value = next;
      onChange(value);
    },
  };
}

const count = createState(0, (value) => {
  console.log(`render: Books in your basket: ${value}`);
});

count.set(count.get() + 1);
count.set(count.get() + 1);
count.set(count.get() - 1);
```

**What the code does**

- **Line 1**: A function that wraps a value and remembers what to do when it changes.
- **Lines 3-5**: Get returns the current value.
- **Lines 6-9**: Set stores the new value, then calls the change function. That call is the automatic part.
- **Lines 13-15**: Create a count that starts at zero. Its change function stands in for drawing the page.
- **Lines 17-19**: Three changes: up, up, down. There is no call to render anywhere in these lines.
- **Output**: Three lines, one for each change: one, two, then one again. Every change redrew the view, and the code that made the change never asked for it.

**Output**

```text
render: Books in your basket: 1
render: Books in your basket: 2
render: Books in your basket: 1
```

## Try it yourself

Add a third place that shows the count to the fixed version: put the number in the page title, so the browser tab reads "Basket (2)". Notice that you only had to change `render`. Then add a "Clear" button that sets the count to zero.

## Common mistakes

- Starting a framework before the DOM makes sense. A framework hides `querySelector` and `addEventListener`; it does not replace knowing them, and the error messages assume you do.
- Switching frameworks every few weeks because of an article. Depth in one teaches you more than a tour of four.
- Reaching for a framework on a site that is mostly content. A portfolio or a shop's opening hours page is faster and simpler as plain HTML and CSS.

## What's next

- A framework keeps the page in step with the state, so you stop updating elements by hand.
- React, Vue, Svelte, and Angular share the same ideas, state and components, and differ in style and in how much they include.
- Pick the one your team, job target, or teacher uses; the ideas carry over to the others.

Everything so far runs in the visitor's browser. The last lesson of the course looks at the other half, the backend, and lays out an ordered plan for what to learn from here.

---

The code from this lesson is in this folder: [`counter.html`](counter.html), [`counter.js`](counter.js), [`state.js`](state.js).

← [Web security basics](../../6-going-pro/100-web-security-basics) · [Contents](../../README.md) · [Backend paths and your roadmap](../../6-going-pro/102-backend-paths-and-roadmap) →
