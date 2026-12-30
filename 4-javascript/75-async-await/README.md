# Async and await

Lesson 75 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/75-async-await)

[![Watch the video: Async and await](figures/video.jpg)](https://www.youtube.com/watch?v=RAenQtEpFco)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=RAenQtEpFco)** · 13 min · available from 19 February 2027, 12:00 UTC

> In this lesson you'll write waiting code that reads top to bottom, and handle its errors.

## What you'll learn

- Wait for a promise with `await` and store its value in a variable
- Write an `async` function and say what it returns
- Explain why `await` pauses one function and not the whole page
- Handle a rejected promise with `try` and `catch`
- Choose between waiting for steps one at a time and waiting for them together

## Concept

`await` is a keyword you put in front of a promise. It means "pause here until this promise is settled, then give me its value". The value lands in an ordinary variable, and the next line can use it. The promise is still there underneath; `await` is a second, shorter way to write what `then` does.

| Job               | With `then`                   | With `await`                |
|-------------------|-------------------------------|-----------------------------|
| Get the value     | `findBook(id).then(...)`      | `book = await findBook(id)` |
| Use it            | Inside the callback           | On the next line            |
| Handle a failure  | `.catch(...)`                 | `try` and `catch`           |

`await` is only allowed in two places: inside a function marked with the keyword `async`, and at the top level of a module. An `async` function always returns a promise. Whatever you `return` from it becomes the value that promise is fulfilled with, so the caller can `await` your function in turn.

```mermaid
flowchart LR
  A[Call an async function] --> B[It returns a promise at once]
  B --> C[The body runs and waits]
  C --> D([return fulfills the promise])
```

*An async function hands back a promise, then fills it in when the body is done.*

Pausing sounds like the frozen page from the event loop lesson, and it is the opposite. `await` pauses one function. That function steps off the call stack, the code that called it carries on, and the page stays free for clicks. When the promise settles, the function is put back on the stack and continues from the line where it stopped.

```mermaid
sequenceDiagram
  participant M as Main script
  participant F as Async function
  participant P as Promise
  M->>F: calls it
  F->>P: await
  F-->>M: steps aside
  M->>M: keeps running
  P-->>F: value arrives
  F->>F: continues after await
```

*await pauses the function, and nothing else.*

Errors come back to the tools you already know. When the promise behind an `await` is rejected, `await` throws the error on that line, as if the line itself had failed. So a rejected promise is caught with `try` and `catch`, and `finally` works as it always has.

```mermaid
flowchart TD
  A[await a promise] --> B{Fulfilled?}
  B -- yes --> C[The value is returned]
  C --> D([Next line runs])
  B -- no --> E[The error is thrown here]
  E --> F([catch block runs])
```

*A rejection at an await becomes an ordinary thrown error.*

One habit to watch. Two `await` lines in a row wait one after the other: the second search does not start until the first has finished. That is right when the second step needs the first one's result. When the steps are independent, start them all and `await` a single `Promise.all`.

| Pattern                  | The waits         | Use it when                      |
|--------------------------|-------------------|----------------------------------|
| One `await` per line     | Add up            | A step needs the one before      |
| `await Promise.all(...)` | Overlap           | The steps are independent        |

## Code

The same pretend server as in the promises lesson: `findBook` answers after fifty milliseconds with a book, or rejects when the id is unknown.

```javascript
// shop.js
const books = [
  { id: "dune", title: "Dune", price: 12.99 },
  { id: "frankenstein", title: "Frankenstein", price: 8.75 },
  { id: "moby-dick", title: "Moby-Dick", price: 11.25 },
];

export function findBook(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = books.find((item) => item.id === id);
      if (book) {
        resolve(book);
      } else {
        reject(new Error(`No book with id ${id}`));
      }
    }, 50);
  });
}
```

**What the code does**

- **Lines 1-5**: Three books.
- **Lines 7-8**: findBook returns a promise.
- **Lines 9-15**: After the delay it fulfills the promise with the book, or rejects it with an Error.
- **Line 16**: The delay, fifty milliseconds.

A first `async` function. It waits for a book and prints the title. The line after the call shows what the rest of the program does in the meantime.

```javascript
// await.js
import { findBook } from "./shop.js";

async function showBook(id) {
  console.log("1. Looking for", id);
  const book = await findBook(id);
  console.log("3. Found:", book.title);
}

showBook("dune");
console.log("2. The script carries on");
```

**What the code does**

- **Line 1**: Import the pretend server.
- **Line 3**: The keyword async in front of function allows await inside it.
- **Line 4**: This line runs as soon as the function is called.
- **Line 5**: Wait for the promise from findBook. The book itself, not a promise, goes into the variable.
- **Line 6**: This line runs after the wait.
- **Lines 9-10**: Call the function, then print one more line.
- **Output**: Line two printed between line one and line three. At the await, showBook stepped aside and the script continued to its end. Fifty milliseconds later the function picked up where it had stopped.

**Output**

```text
1. Looking for dune
2. The script carries on
3. Found: Dune
```

An `async` function returns a promise, even when the `return` statement holds a plain number. This file prints what the call gives back, then waits for it. The `await` on the last line is at the top level of a module, outside any function.

```javascript
// returns.js
import { findBook } from "./shop.js";

async function priceOf(id) {
  const book = await findBook(id);
  return book.price;
}

const result = priceOf("dune");
console.log("Without await:", result);
console.log("With await:", await result);
```

**What the code does**

- **Lines 3-6**: priceOf waits for a book and returns its price, a number.
- **Line 8**: Call it without await and keep what comes back.
- **Line 9**: Print that. It is a promise, still pending.
- **Line 10**: Wait for the same promise and print its value.
- **Output**: The call gave back a pending promise, not 12.99. With await in front, the number appears. Forgetting that one word is the most common mistake with async functions.

**Output**

```text
Without await: Promise { <pending> }
With await: 12.99
```

Errors. The loop asks for two books, and the second id does not exist. The `try`, `catch` and `finally` are the ones from the error handling lesson, with nothing new added.

```javascript
// errors.js
import { findBook } from "./shop.js";

async function showPrice(id) {
  try {
    const book = await findBook(id);
    console.log(book.title, "costs", book.price);
  } catch (error) {
    console.log("Could not show the price:", error.message);
  } finally {
    console.log("Finished with", id);
  }
}

await showPrice("dune");
await showPrice("emma");
```

**What the code does**

- **Lines 3-4**: An async function with a try block.
- **Line 5**: The await. If the promise is rejected, this line throws.
- **Line 6**: Runs only when the book arrived.
- **Lines 7-8**: The catch block receives the Error object that findBook rejected with.
- **Lines 9-11**: The finally block runs on both routes.
- **Lines 14-15**: Two calls, each awaited, so the second starts after the first is finished.
- **Output**: For dune, the price and then the closing line. For emma, line five threw, line six was skipped, and the catch block printed the message from the rejection. Finally ran both times.

**Output**

```text
Dune costs 12.99
Finished with dune
Could not show the price: No book with id emma
Finished with emma
```

One at a time, or together. `priceLater` prints a line when its timer fires, so the output shows when each wait ended. The file collects the same three prices twice.

```javascript
// together.js
function priceLater(title, price, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("  ready:", title);
      resolve(price);
    }, delay);
  });
}

console.log("One at a time");
const dune = await priceLater("Dune", 12.99, 150);
const frankenstein = await priceLater("Frankenstein", 8.75, 50);
const mobyDick = await priceLater("Moby-Dick", 11.25, 100);
console.log(dune + frankenstein + mobyDick);

console.log("Together");
const prices = await Promise.all([
  priceLater("Dune", 12.99, 150),
  priceLater("Frankenstein", 8.75, 50),
  priceLater("Moby-Dick", 11.25, 100),
]);
console.log(prices[0] + prices[1] + prices[2]);
```

**What the code does**

- **Lines 1-8**: priceLater fulfills with a price after the given delay, and prints the title when it does.
- **Lines 10-13**: Three awaits in a row. Each timer starts only after the one before has finished, so the waits add up to three hundred milliseconds.
- **Line 14**: Add the three prices.
- **Lines 16-21**: The same three calls inside Promise.all, with one await. All three timers start together, so the whole wait is as long as the slowest one, one hundred and fifty milliseconds.
- **Line 22**: Add the prices again, this time from the array.
- **Output**: In the first half the books are ready in the order of the lines, Dune first. In the second half they are ready in the order of the delays, Frankenstein first, because all three were waiting at once. Both halves reach the same total.

**Output**

```text
One at a time
  ready: Dune
  ready: Frankenstein
  ready: Moby-Dick
32.99
Together
  ready: Frankenstein
  ready: Moby-Dick
  ready: Dune
32.99
```

On a page, `async` functions are most often event listeners. This page has a button, a status line, and an empty list.

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>Harbor Books</title>
    <script type="module" src="app.js"></script>
  </head>
  <body>
    <h1>Featured books</h1>
    <button id="load">Load books</button>
    <p id="status">Nothing loaded yet</p>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The head loads app.js as a module.
- **Lines 7-12**: A heading, a button with the id load, a status paragraph, and an empty list.

The listener is an `async` function. It switches the button off while it waits, fills the list, and switches the button back on in `finally`, whatever happened.

```javascript
// app.js
import { findBook } from "./shop.js";

const button = document.querySelector("#load");
const status = document.querySelector("#status");
const list = document.querySelector("#books");

async function loadBooks() {
  console.log("1. Click: loading starts");
  button.disabled = true;
  status.textContent = "Loading";
  try {
    const ids = ["dune", "frankenstein", "moby-dick"];
    const books = await Promise.all(ids.map((id) => findBook(id)));
    console.log("2. Books arrived:", books.length);
    for (const book of books) {
      const item = document.createElement("li");
      item.textContent = `${book.title}, ${book.price}`;
      list.append(item);
    }
    status.textContent = `${books.length} books loaded`;
  } catch (error) {
    console.error(error.message);
    status.textContent = "Sorry, the books could not be loaded";
  } finally {
    button.disabled = false;
    console.log("3. Button is back on");
  }
}

button.addEventListener("click", loadBooks);
```

**What the code does**

- **Lines 1-5**: Import findBook and find the button, the status paragraph and the list.
- **Lines 7-10**: The listener starts by logging, switching the button off so it cannot be clicked twice, and showing Loading.
- **Lines 11-13**: Turn three ids into three promises with map, and wait for all of them with one await.
- **Lines 14-20**: Back from the wait: log, add one list item per book, and report the count.
- **Lines 21-23**: If any search was rejected, log the reason and tell the visitor.
- **Lines 24-27**: On both routes, switch the button back on.
- **Line 30**: Register the async function as the click listener, like any other function.

Before the click, the script has only registered its listener. Nothing inside `loadBooks` has run.

![The page is waiting for a click.](figures/fig-04.jpg)

*The page is waiting for a click.*

After one click and a short wait, the list is filled. The console shows the function's three stages, with the wait between the first and the second.

![One click, one await, three books.](figures/fig-05.jpg)

*One click, one await, three books.*

## Try it yourself

Write a function `wait(ms)` that returns a promise fulfilled after `ms` milliseconds. Then write an `async` function `countdown()` that prints 3, waits 100 milliseconds, prints 2, waits again, prints 1, waits again, and prints "Go". Call it, and put one `console.log` after the call. Predict where that line appears.

## Common mistakes

- Forgetting `await`. The variable then holds a pending promise, and `book.title` is `undefined`. If a value prints as `Promise { <pending> }`, an `await` is missing.
- Using `await` in a function that is not marked `async`. JavaScript refuses to run the file and reports a `SyntaxError`. Add `async` in front of the function.
- Awaiting independent steps one per line. It works, and it is slower than it needs to be, because each step waits for the one before. Start them together with `Promise.all`.

## What's next

- `await` pauses an `async` function until a promise settles and hands you its value; the rest of the program keeps running.
- An `async` function always returns a promise, so its caller needs `await` as well.
- A rejected promise at an `await` is a thrown error, handled with `try`, `catch` and `finally`.

So far the slow thing has been a timer pretending to be a server. The next lesson replaces it with the real one: `fetch` sends an HTTP request and returns a promise, and the data comes back in a text format called JSON.

---

The code from this lesson is in this folder: [`app.js`](app.js), [`await.js`](await.js), [`errors.js`](errors.js), [`index.html`](index.html), [`returns.js`](returns.js), [`shop.js`](shop.js), [`together.js`](together.js).

← [Promises](../../4-javascript/74-promises) · [Contents](../../README.md) · [Fetch and JSON](../../4-javascript/76-fetch-and-json) →
