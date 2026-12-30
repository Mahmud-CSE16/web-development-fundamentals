# Promises

Lesson 74 of 102 in [Web Development Fundamentals](https://hexcursion.com/courses/web-development-fundamentals) · [Read it on hexcursion.com](https://hexcursion.com/courses/web-development-fundamentals/74-promises)

[![Watch the video: Promises](figures/video.jpg)](https://www.youtube.com/watch?v=bOM1iQJj3EI)

**▶ [Watch this lesson on YouTube](https://www.youtube.com/watch?v=bOM1iQJj3EI)** · 14 min · available from 19 February 2027, 00:00 UTC

> In this lesson you'll work with values that arrive later, chain steps, and run several at once.

## What you'll learn

- Explain what a promise is and name its three states
- Use a promise's result with `then`, and its failure with `catch`
- Chain several slow steps so each one waits for the one before
- Create a promise yourself with `new Promise`
- Start several promises at once and wait for all of them with `Promise.all`

## Concept

A slow operation has a problem: it cannot `return` its result, because the result does not exist yet when the function ends. A `promise` solves that. Think of ordering at a busy café. You pay and get a buzzer at once. The buzzer is not your coffee, but it is a real thing you can hold, and it will tell you when the coffee is ready. A promise is that buzzer: an object you get now that stands for a value that arrives later.

```mermaid
flowchart LR
  A[Order a coffee] --> B[Get a buzzer now]
  B --> C[Do other things]
  C --> D([Buzzer goes off])
```

*A promise is the buzzer: something to hold while the real result is on its way.*

A promise is always in one of three states. It starts as `pending`: still waiting. If the work succeeds it becomes `fulfilled` and holds a value. If the work fails it becomes `rejected` and holds an error. It changes once and never again, so a fulfilled promise can never turn into a rejected one.

```mermaid
flowchart TD
  A([pending]) -- success --> B([fulfilled: holds a value])
  A -- failure --> C([rejected: holds an error])
```

*Three states, and only one move.*

You never pull the value out of a promise. You tell the promise what to do when it has one, by handing a callback to one of three methods. The callbacks run later, through the event loop, so the code after them runs first.

| Method    | Its callback runs when   | The callback receives |
|-----------|--------------------------|-----------------------|
| `then`    | The promise is fulfilled | The value             |
| `catch`   | The promise is rejected  | The error             |
| `finally` | Either one has happened  | Nothing               |

`then` returns a new promise, and that is what makes promises better than nested callbacks. Whatever the callback returns becomes the value for the next `then`, so steps line up in a `chain` that reads from top to bottom. If any step fails, the chain skips every remaining `then` and goes to the `catch`.

```mermaid
flowchart TD
  A[findBook] -- book --> B[first then]
  B -- price --> C[second then]
  C -- total --> D[third then]
  B -.->|error| E([catch])
  C -.->|error| E
```

*Values travel along the chain. An error leaves it and lands in catch.*

Most promises are handed to you by something else, such as the `fetch` function two lessons from now. To make one yourself, call `new Promise` with a function that takes two parameters. Both are functions: call the first when the work succeeds and the second when it fails.

| You call         | The promise becomes | Who hears about it      |
|------------------|---------------------|-------------------------|
| `resolve(value)` | fulfilled           | The `then` callbacks    |
| `reject(error)`  | rejected            | The `catch` callback    |

Starting a promise starts the work. So three promises created one after another are all waiting at the same time, like three orders placed at once. `Promise.all` takes an array of promises and gives back one promise for an array of all their values, in the order you asked. If any of them is rejected, the combined promise is rejected too.

```mermaid
flowchart LR
  A[Promise for Dune] --> D[Promise.all]
  B[Promise for Frankenstein] --> D
  C[Promise for Moby-Dick] --> D
  D --> E([One array of three values])
```

*Three waits overlap, and one promise reports when all are done.*

## Code

A first promise, made by hand. The timer stands in for something slow, and after one hundred milliseconds it calls `resolve` with a title. Printing a promise shows its state, so the file prints it twice.

```javascript
// first.js
const order = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Dune");
  }, 100);
});

console.log("Right away:", order);

order.then((title) => {
  console.log("Arrived:", title);
  console.log("Afterwards:", order);
});

console.log("Script ends");
```

**What the code does**

- **Lines 1-5**: Create a promise. The function passed to new Promise starts running at once and sets a timer. When the timer fires, resolve fulfills the promise with the text Dune.
- **Line 7**: Print the promise itself, straight away.
- **Lines 9-12**: Say what to do when the value arrives: print it, then print the promise again.
- **Line 14**: The last line of the script.
- **Output**: Right away the promise is pending. Script ends is printed before the value arrives, because the then callback waits its turn. Then the title, and the same promise printed again now shows the value it holds.

**Output**

```text
Right away: Promise { <pending> }
Script ends
Arrived: Dune
Afterwards: Promise { 'Dune' }
```

The rest of the lesson uses one small module. `findBook` looks up a book by id and takes fifty milliseconds to answer, the way a server would. It fulfills with the book, or rejects with an `Error` when there is no such id.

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

- **Lines 1-5**: Three books from the catalog.
- **Lines 7-8**: findBook returns a new promise. This time the function takes both parameters, resolve and reject.
- **Lines 9-10**: After fifty milliseconds, search the array for the id.
- **Lines 11-12**: If a book was found, fulfill the promise with it.
- **Lines 13-15**: If not, reject the promise with an Error object that names the id.
- **Line 16**: The delay.

Two searches, one for an id that exists and one for an id that does not. Each has a `then`, a `catch` and a `finally`.

```javascript
// search.js
import { findBook } from "./shop.js";

findBook("dune")
  .then((book) => console.log("Found:", book.title))
  .catch((error) => console.log("Failed:", error.message))
  .finally(() => console.log("Search for dune is over"));

findBook("emma")
  .then((book) => console.log("Found:", book.title))
  .catch((error) => console.log("Failed:", error.message))
  .finally(() => console.log("Search for emma is over"));
```

**What the code does**

- **Line 1**: Import findBook from the module.
- **Lines 3-6**: Search for dune. The promise is fulfilled, so then runs, catch is skipped, and finally runs.
- **Lines 8-11**: Search for emma. The promise is rejected, so then is skipped, catch runs, and finally runs.
- **Output**: Four lines. The first search printed Found and its closing line. The second printed Failed with the message from the Error object, and its closing line. Each promise ran one of then or catch, never both.

**Output**

```text
Found: Dune
Search for dune is over
Failed: No book with id emma
Search for emma is over
```

A chain. Each `then` returns something for the next one: first a plain number, then another promise. The last search asks for a book that does not exist.

```javascript
// chain.js
import { findBook } from "./shop.js";

findBook("dune")
  .then((book) => {
    console.log("Step 1:", book.title);
    return book.price;
  })
  .then((price) => {
    console.log("Step 2: the price is", price);
    return findBook("frankenstein");
  })
  .then((second) => {
    console.log("Step 3:", second.title);
    return findBook("emma");
  })
  .then((third) => {
    console.log("Step 4:", third.title);
  })
  .catch((error) => {
    console.log("Chain stopped:", error.message);
  });
```

**What the code does**

- **Lines 3-7**: Find Dune. The first then prints the title and returns the price, a plain number.
- **Lines 8-11**: The second then receives that number. It returns a new promise, a search for Frankenstein.
- **Lines 12-15**: The third then does not receive a promise. The chain waited, and it receives the book. It returns a search that will fail.
- **Lines 16-18**: The fourth then would print the third book.
- **Lines 19-21**: One catch at the end, for a failure in any step.
- **Output**: Steps one, two and three ran in order, each waiting for the one before. The search for emma was rejected, so step four was skipped and the error went straight to the catch at the bottom.

**Output**

```text
Step 1: Dune
Step 2: the price is 12.99
Step 3: Frankenstein
Chain stopped: No book with id emma
```

Three waits at once. Each call starts its own timer with a different delay and prints a line when it finishes. `Promise.all` collects the three prices.

```javascript
// all.js
function priceLater(title, price, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Ready:", title);
      resolve(price);
    }, delay);
  });
}

Promise.all([
  priceLater("Dune", 12.99, 150),
  priceLater("Frankenstein", 8.75, 50),
  priceLater("Moby-Dick", 11.25, 100),
]).then((prices) => {
  console.log(prices);
});

console.log("All three started");
```

**What the code does**

- **Lines 1-8**: priceLater returns a promise that, after the given delay, prints the title and fulfills with the price.
- **Lines 10-13**: Three calls inside an array. All three timers are running before the array is even complete. Dune has the longest delay.
- **Lines 14-16**: When every promise in the array is fulfilled, print the array of results.
- **Line 18**: The last line of the script.
- **Output**: All three started comes first. The books became ready in order of delay, Frankenstein first and Dune last. The array is in the order the promises were listed, with the price of Dune first. Promise.all keeps your order, not the order of arrival.

**Output**

```text
All three started
Ready: Frankenstein
Ready: Moby-Dick
Ready: Dune
[ 12.99, 8.75, 11.25 ]
```

On a page, the three methods map onto three things a visitor needs: the content, an apology when it fails, and the end of the loading state. This page starts with a status line and an empty list, and loads its script as a module.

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
    <p id="status">Loading</p>
    <ul id="books"></ul>
  </body>
</html>
```

**What the code does**

- **Lines 1-6**: The head loads app.js as a module, so the script can import from shop.js.
- **Lines 7-11**: A heading, a status paragraph that starts as Loading, and an empty list.

The script asks for three books and waits for all of them. One of the three ids is wrong.

```javascript
// app.js
import { findBook } from "./shop.js";

const status = document.querySelector("#status");
const list = document.querySelector("#books");

Promise.all([findBook("dune"), findBook("emma"), findBook("moby-dick")])
  .then((found) => {
    for (const book of found) {
      const item = document.createElement("li");
      item.textContent = `${book.title}, ${book.price}`;
      list.append(item);
    }
    status.textContent = `${found.length} books loaded`;
  })
  .catch((error) => {
    console.error(error.message);
    status.textContent = "Sorry, the books could not be loaded";
  })
  .finally(() => {
    console.log("Loading is over");
  });
```

**What the code does**

- **Lines 1-4**: Import findBook and find the two elements the script will change.
- **Line 6**: Start three searches at once and combine them. The middle id, emma, does not exist.
- **Lines 7-14**: If all three are found, add one list item per book and report how many.
- **Lines 15-18**: If any search fails, log the reason for the developer and tell the visitor in plain words.
- **Lines 19-21**: Either way, log that loading is over.

One rejected promise rejects the whole of `Promise.all`, so no books are shown. The visitor gets a sentence, and the console keeps the real reason.

![One failed search, and the catch callback takes over the page.](figures/fig-05.jpg)

*One failed search, and the catch callback takes over the page.*

The same script with the id corrected. Nothing else has changed.

```javascript
// app.js
import { findBook } from "./shop.js";

const status = document.querySelector("#status");
const list = document.querySelector("#books");

Promise.all([findBook("dune"), findBook("frankenstein"), findBook("moby-dick")])
  .then((found) => {
    for (const book of found) {
      const item = document.createElement("li");
      item.textContent = `${book.title}, ${book.price}`;
      list.append(item);
    }
    status.textContent = `${found.length} books loaded`;
  })
  .catch((error) => {
    console.error(error.message);
    status.textContent = "Sorry, the books could not be loaded";
  })
  .finally(() => {
    console.log("Loading is over");
  });
```

**What the code does**

- **Line 6**: The only change: the middle id is now frankenstein, which exists.
- **Lines 7-14**: This time the then callback will run.
- **Lines 15-18**: And the catch callback will be skipped.

All three promises are fulfilled, the `then` callback builds the list, and `finally` runs as it did before.

![Three fulfilled promises, one list.](figures/fig-06.jpg)

*Three fulfilled promises, one list.*

## Try it yourself

Write a function `wait(ms)` that returns a promise which is fulfilled after `ms` milliseconds, using `setTimeout` and `resolve`. Then build a chain: wait 100, print "one", wait 100 again by returning `wait(100)` from the `then`, and print "two". Add a line after the chain that prints "started" and predict where it appears.

## Common mistakes

- Forgetting `return` inside a `then`. The next `then` receives `undefined`, and if the forgotten value was a promise, the chain no longer waits for it.
- Leaving out `catch`. A rejected promise with no `catch` is an uncaught error: Node stops the program, and a browser logs it in red. End every chain with one.
- Trying to use the value on the next line, as in `const book = findBook("dune")`. That variable holds the promise, not the book. The book only exists inside the `then` callback.

## What's next

- A promise stands for a value that arrives later. It is pending, then fulfilled with a value or rejected with an error.
- `then` receives the value, `catch` the error, and each `then` passes what it returns to the next.
- `Promise.all` waits for several promises at once and keeps the results in the order you listed them.

Chains read better than nested callbacks, but they are still callbacks. The next lesson adds two keywords, `async` and `await`, that let you write the same waiting code as ordinary lines, one under another.

---

The code from this lesson is in this folder: [`all.js`](all.js), [`app.js`](app.js), [`chain.js`](chain.js), [`first.js`](first.js), [`index.html`](index.html), [`search.js`](search.js), [`shop.js`](shop.js).

← [The event loop](../../4-javascript/73-the-event-loop) · [Contents](../../README.md) · [Async and await](../../4-javascript/75-async-await) →
